import React, { useState, useEffect, useCallback, type ChangeEvent } from 'react';
import { NodeViewWrapper, type NodeViewProps } from '@tiptap/react';
import { useTranslation } from 'react-i18next';
import { EXECUTABLE_CODE_BLOCK_LANGUAGES } from './ExecutableCodeBlock';
import { executeCodeAPI, type ExecutionPayload } from './../../../../services/codeExecutionService';
import './ExecutableCodeBlockView.scss';

export default function ExecutableCodeBlockView({ node, updateAttributes, editor, getPos }: NodeViewProps) {
  const { t } = useTranslation();
  const availableLanguages = EXECUTABLE_CODE_BLOCK_LANGUAGES;

  const [currentLanguage, setCurrentLanguage] = useState(() => node.attrs.language || availableLanguages[0]?.value || 'javascript');
  const [currentCode, setCurrentCode] = useState(() => node.attrs.code || '');
  const [currentStdin, setCurrentStdin] = useState(() => node.attrs.stdin || '');

  const uniqueNodeId = node.attrs.id || `node-${getPos()}`;
  const isRunning = node.attrs.isRunning;
  const isEditable = editor.isEditable;

  useEffect(() => {
    setCurrentCode(node.attrs.code || '');
  }, [node.attrs.code]);

  useEffect(() => {
    setCurrentStdin(node.attrs.stdin || '');
  }, [node.attrs.stdin]);

  useEffect(() => {
    const langIsValid = availableLanguages.some(lang => lang.value === node.attrs.language);
    setCurrentLanguage(langIsValid ? node.attrs.language : availableLanguages[0]?.value || 'javascript');
  }, [node.attrs.language]);

  const updateAttr = (key: string, value: any) => updateAttributes({ [key]: value });

  const handleChange = useCallback(
    (setter: React.Dispatch<React.SetStateAction<string>>, attr: string) =>
      (e: ChangeEvent<HTMLTextAreaElement | HTMLSelectElement>) => {
        const val = e.target.value;
        setter(val);
        updateAttr(attr, val);
      },
    [updateAttributes]
  );

  const handleExecute = async () => {
    if (!isEditable || isRunning) return;

    const lang = availableLanguages.find(l => l.value === currentLanguage);
    if (!lang?.judge0Id) {
      updateAttributes({ output: t('workspace.codeexecution.errorLanguage'), isRunning: false });
      return;
    }

    updateAttributes({ isRunning: true, output: t('workspace.codeexecution.executing', { language: lang.label }) });

    try {
      const payload: ExecutionPayload = {
        language_id: lang.judge0Id,
        source_code: currentCode,
        stdin: currentStdin,
      };

      const result = await executeCodeAPI(payload);
      const { status, stdout, stderr, compile_output, message } = result;

      const output = [
        status?.description && `${t('workspace.codeexecution.status')}: ${status.description}`,
        stdout && `${t('workspace.codeexecution.output')}:\n${stdout}`,
        stderr && `${t('workspace.codeexecution.errors')}:\n${stderr}`,
        compile_output && `${t('workspace.codeexecution.compile')}:\n${compile_output}`,
        message && !stdout && !stderr && !compile_output && `${t('workspace.codeexecution.message')}: ${message}`
      ].filter(Boolean).join('\n\n');

      updateAttributes({
        output: output || t('workspace.codeexecution.empty'),
        isRunning: false,
      });
    } catch (err) {
      console.error("Error ejecutando código:", err);
      const msg = err instanceof Error ? err.message : t('workspace.codeexecution.unknownError');
      updateAttributes({ output: `${t('workspace.codeexecution.executionError')}: ${msg}`, isRunning: false });
    }
  };

  return (
    <NodeViewWrapper className="executable-code-block">
      <div className="executable-code-block__controls">
        <select
          value={currentLanguage}
          onChange={handleChange(setCurrentLanguage, 'language')}
          disabled={!isEditable || isRunning}
        >
          {availableLanguages.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>

        <button onClick={handleExecute} disabled={isRunning || !isEditable}>
          {isRunning ? t('workspace.codeexecution.running') : t('workspace.codeexecution.run')}
        </button>
      </div>

      <label htmlFor={`code-input-${uniqueNodeId}`}>{t('workspace.codeexecution.source')}</label>
      <textarea
        id={`code-input-${uniqueNodeId}`}
        value={currentCode}
        onChange={handleChange(setCurrentCode, 'code')}
        placeholder={t('workspace.codeexecution.sourcePlaceholder')}
        className="executable-code-block__code-input"
        readOnly={!isEditable}
        rows={10}
      />

      <label htmlFor={`stdin-input-${uniqueNodeId}`}>{t('workspace.codeexecution.stdin')}</label>
      <textarea
        id={`stdin-input-${uniqueNodeId}`}
        value={currentStdin}
        onChange={handleChange(setCurrentStdin, 'stdin')}
        placeholder={t('workspace.codeexecution.stdinPlaceholder')}
        className="executable-code-block__stdin-input"
        readOnly={!isEditable}
        rows={3}
      />

      <label>{t('workspace.codeexecution.outputLabel')}</label>
      <pre className="executable-code-block__output">
        {isRunning ? t('workspace.codeexecution.processing') : (node.attrs.output || t('workspace.codeexecution.defaultOutput'))}
      </pre>
    </NodeViewWrapper>
  );
}
