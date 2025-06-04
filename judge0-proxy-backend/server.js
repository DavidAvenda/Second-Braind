require('dotenv').config();

const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;
const JUDGE0_API_HOST = process.env.JUDGE0_API_HOST;
const JUDGE0_API_KEY = process.env.JUDGE0_API_KEY;

function sendAxiosErrorResponse(error, res, contextMessage) {
  console.error(`${contextMessage} (Axios Error):`, error.response?.data || error.message);
  const statusCode = error.response?.status || 500;
  const errorData = error.response?.data || {};
  let detailMessage = error.message;
  if (errorData && typeof errorData === 'object' && errorData !== null) {
    if (typeof errorData.message === 'string') {
      detailMessage = errorData.message;
    } else if (typeof errorData.detail === 'string') {
      detailMessage = errorData.detail;
    }
  }
  return res.status(statusCode).json({
    message: `${contextMessage}: ${detailMessage}`,
    details: errorData
  });
}

function sendGenericErrorResponse(error, res, contextMessage) {
  console.error(`${contextMessage} (Generic Error):`, error.message);
  return res.status(500).json({
    message: contextMessage,
    details: error.message
  });
}

function sendUnknownErrorResponse(error, res, contextMessage) {
  console.error(`${contextMessage} (Unknown Error):`, error);
  return res.status(500).json({
    message: contextMessage,
    details: 'An unknown error occurred processing the request.'
  });
}

function handleExecutionError(error, res, contextMessage = "Error processing request") {
  if (axios.isAxiosError(error)) {
    sendAxiosErrorResponse(error, res, contextMessage);
  } else if (error instanceof Error) {
    sendGenericErrorResponse(error, res, contextMessage);
  } else {
    sendUnknownErrorResponse(error, res, contextMessage);
  }
}

async function createJudge0Submission(language_id, source_code, stdin) {
  if (!JUDGE0_API_HOST || !JUDGE0_API_KEY) {
    console.error("SERVER CONFIG ERROR: Judge0 API host or key not defined in createJudge0Submission.");
    throw new Error("Server configuration error for Judge0 communication.");
  }
  const submissionOptions = {
    method: 'POST',
    url: `https://${JUDGE0_API_HOST}/submissions`,
    params: { base64_encoded: 'false', wait: 'false' },
    headers: {
      'content-type': 'application/json',
      'Content-Type': 'application/json',
      'X-RapidAPI-Key': JUDGE0_API_KEY,
      'X-RapidAPI-Host': JUDGE0_API_HOST
    },
    data: { language_id, source_code, stdin: stdin || null }
  };
  console.log("Sending submission to Judge0...");
  const submissionResponse = await axios.request(submissionOptions);
  const token = submissionResponse.data.token;
  if (!token) {
    console.error("Judge0 did not return a token:", submissionResponse.data);
    throw new Error("Error creating submission with Judge0: No token received.");
  }
  console.log(`Submission created successfully with Judge0. Token: ${token}`);
  return token;
}

async function getJudge0SubmissionResult(token) {
  let resultData;
  let attempts = 0;
  const maxAttempts = 15;
  const pollInterval = 1000;

  console.log(`Starting polling for token: ${token}`);

  while (attempts < maxAttempts) {
    await new Promise(resolve => setTimeout(resolve, pollInterval));
    attempts++;
    console.log(`Polling attempt ${attempts}/${maxAttempts} for token: ${token}`);

    const resultOptions = {
      method: 'GET',
      url: `https://${JUDGE0_API_HOST}/submissions/${token}`,
      params: {
        base64_encoded: 'false',
        fields: '*'
      },
      headers: {
        'X-RapidAPI-Key': JUDGE0_API_KEY,
        'X-RapidAPI-Host': JUDGE0_API_HOST
      }
    };

    const resultResponse = await axios.request(resultOptions);
    resultData = resultResponse.data;

    if (resultData.status && resultData.status.id > 2) {
      console.log(`Execution finished for token ${token}. Status: ${resultData.status.description}`);
      return resultData;
    }
  }

  console.warn(`Polling timed out for token ${token}. Last received status: ${resultData?.status?.description || 'N/A'}`);
  return { ...resultData, message: "Execution polling timed out.", status: { ...(resultData?.status), description: "Polling Timeout" } };
}

app.get('/', (req, res) => {
  res.send('Judge0 Proxy Server is running correctly!');
});

app.post('/api/execute-code', async (req, res) => {
  const { language_id, source_code, stdin } = req.body;

  if (typeof language_id === 'undefined' || typeof source_code === 'undefined') {
    return res.status(400).json({ message: "Fields 'language_id' and 'source_code' are required." });
  }

  console.log(`Processing /api/execute-code: lang_id=${language_id}`);

  try {
    const token = await createJudge0Submission(language_id, source_code, stdin);
    const executionResult = await getJudge0SubmissionResult(token);
    res.json(executionResult);
  } catch (error) {
    handleExecutionError(error, res, "Error processing code execution");
  }
});

app.listen(PORT, () => {
  console.log(`Proxy server listening at http://localhost:${PORT}`);
  if (!JUDGE0_API_HOST || !JUDGE0_API_KEY) {
    console.warn("WARNING: JUDGE0_API_HOST or JUDGE0_API_KEY are not defined. Proxy will not be able to contact Judge0.");
  } else {
    console.log("Judge0 environment variables seem to be loaded correctly from .env.");
  }
});