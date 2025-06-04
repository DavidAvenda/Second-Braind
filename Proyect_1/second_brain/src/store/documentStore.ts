import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import type { JSONContent } from '@tiptap/core';
import type { Document } from './../types/document.types';

interface DocumentState {
  documents: Document[];
  selectedDocumentId: string | null;
  addDocument: (title: string) => Document;
  selectDocument: (documentId: string | null) => void;
  updateDocumentTitle: (documentId: string, newTitle: string) => void;
  updateDocumentContent: (documentId: string, newContent: JSONContent) => void;
  deleteDocument: (documentId: string) => void;
}

export const useDocumentStore = create<DocumentState>()(
  persist(
    (set) => ({
      documents: [],
      selectedDocumentId: null,

      addDocument: (title) => {
        const newDocument: Document = {
          id: uuidv4(),
          title,
          content: {
            type: 'doc',
            content: [{ type: 'paragraph' }],
          },
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        set((state) => ({
          documents: [...state.documents, newDocument],
        }));
        return newDocument;
      },

      selectDocument: (documentId) => {
        set({ selectedDocumentId: documentId });
      },

      updateDocumentTitle: (documentId, newTitle) => {
        set((state) => ({
          documents: state.documents.map((doc) =>
            doc.id === documentId
              ? { ...doc, title: newTitle, updatedAt: new Date() }
              : doc
          ),
        }));
      },

      updateDocumentContent: (documentId, newContent) => {
        set((state) => ({
          documents: state.documents.map((doc) =>
            doc.id === documentId
              ? { ...doc, content: newContent, updatedAt: new Date() }
              : doc
          ),
        }));
      },

      deleteDocument: (documentId) => {
        set((state) => ({
          documents: state.documents.filter((doc) => doc.id !== documentId),
          selectedDocumentId: state.selectedDocumentId === documentId
            ? null
            : state.selectedDocumentId,
        }));
      },
    }),
    {
      name: 'second-brain-app-documents',
      storage: createJSONStorage(() => localStorage, {
        reviver: (key, value) => {
          if ((key === 'createdAt' || key === 'updatedAt') && typeof value === 'string') {
            const date = new Date(value);
            return isNaN(date.getTime()) ? value : date;
          }
          return value;
        },
      }),
    }
  )
);