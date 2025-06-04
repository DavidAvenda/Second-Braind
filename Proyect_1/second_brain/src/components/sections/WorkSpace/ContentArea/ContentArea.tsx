import React, { useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import type { Document } from '../../../../types/document.types';
import { useDocumentStore } from '../../../../store/documentStore';
import BlockActionMenu from '../BlockActionMenu/BlockActionMenu';
import TextFormatBubbleMenu from '../TextFormatBubbleMenu/TextFormatBubbleMenu';
import './ContentArea.scss';
import { useTranslation } from 'react-i18next';
import Placeholder from "@tiptap/extension-placeholder"
import { ExecutableCodeBlock } from './../ExecutableCodeBlock/ExecutableCodeBlock';

interface ContentAreaProps {
  selectedDocument: Document | undefined;
}



export default function ContentArea({ selectedDocument }: ContentAreaProps) {
  const updateDocumentContent = useDocumentStore((state) => state.updateDocumentContent);
  const updateDocumentTitle = useDocumentStore((state) => state.updateDocumentTitle);

    const { t } = useTranslation();



  const editor = useEditor({

    
    extensions: [
      StarterKit.configure({}),
      Placeholder.configure({
        placeholder: t('workspace.editorPlaceholder'),
      }),
      ExecutableCodeBlock,
    ],
    content: selectedDocument?.content || '',
    editable: !!selectedDocument,
    onUpdate: ({ editor: currentEditor }) => {
      if (selectedDocument) {
        const jsonContent = currentEditor.getJSON();
        updateDocumentContent(selectedDocument.id, jsonContent);
      }
    },
  });

  useEffect(() => {
    if (editor && !editor.isDestroyed) {
      if (selectedDocument) {
        const editorContentJSONString = JSON.stringify(editor.getJSON());
        const documentContentJSONString = JSON.stringify(selectedDocument.content);

        if (editorContentJSONString !== documentContentJSONString) {
          editor.commands.setContent(selectedDocument.content, false);
        }
        if (!editor.isEditable) {
            editor.setEditable(true);
        }
      } else {
        editor.commands.clearContent(false);
        editor.setEditable(false);
      }
    }
  }, [selectedDocument, editor]);

  useEffect(() => {
    return () => {
      if (editor) {
        editor.destroy();
      }
    };
  }, [editor]);

  if (!selectedDocument) {
    return (
      <div className="workspace-content-area__placeholder">
        <p>{t("workspace.placeholder")}</p>
      </div>
    );
  }

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (selectedDocument) {
      updateDocumentTitle(selectedDocument.id, e.target.value);
    }
  };

  return (
    <div className="content-editor-wrapper">
      <input
        type="text"
        value={selectedDocument.title}
        onChange={handleTitleChange}
        placeholder={t("workspace.titlePlaceholder")}
        className="content-editor__title-input"
        disabled={!editor?.isEditable}
      />
      {editor && (
        <>
          <BlockActionMenu editor={editor} />
          <TextFormatBubbleMenu editor={editor} />
        </>
      )}
      <EditorContent editor={editor} />
    </div>
  );
}