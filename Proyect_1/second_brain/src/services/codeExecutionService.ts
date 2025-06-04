import axios from 'axios';


export interface ExecutionPayload {
  language_id: number;  
  source_code: string;
  stdin?: string;
}


export interface ExecutionResult {
  stdout?: string | null;
  stderr?: string | null;
  compile_output?: string | null;
  message?: string | null;
  status?: {
    id: number;
    description: string;
  };
}



const API_ENDPOINT = '/api/execute-code'; 

export const executeCodeAPI = async (payload: ExecutionPayload): Promise<ExecutionResult> => {
  try {
    console.log('Enviando a backend proxy:', payload);
    const response = await axios.post<ExecutionResult>(API_ENDPOINT, payload, {
      headers: {
        'Content-Type': 'application/json',
      },

    });
    console.log('Respuesta del backend proxy:', response.data);
    return response.data;
  } catch (error) { 
    let errorMessage = 'Error al ejecutar el código vía API.';

    if (axios.isAxiosError(error)) {
      const errorData = error.response?.data as (ExecutionResult | { message?: string } | undefined); 

      if (errorData && typeof errorData === 'object' && 'message' in errorData && typeof errorData.message === 'string') {
        errorMessage = errorData.message;
      } else if (error.message) {
        errorMessage = error.message;
      }
      console.error('Error de Axios en executeCodeAPI:', errorData || error.message, error.toJSON());
    } else if (error instanceof Error) { 
      console.error('Error inesperado en executeCodeAPI:', error);
      errorMessage = error.message;
    } else { 
      console.error('Error inesperado y de tipo desconocido en executeCodeAPI:', error);
    }
    throw new Error(errorMessage);
  }
};