import { Node, mergeAttributes } from '@tiptap/core';
import { ReactNodeViewRenderer } from '@tiptap/react';
import ExecutableCodeBlockView from './ExecutableCodeBlockView';

export const EXECUTABLE_CODE_BLOCK_LANGUAGES = [
  { label: 'JavaScript (Node.js)', value: 'javascript', judge0Id: 71 },
  { label: 'Python', value: 'python', judge0Id: 71 },
  { label: 'Java', value: 'java', judge0Id: 62 },
  { label: 'C++', value: 'cpp', judge0Id: 54 }, 
];

export interface ExecutableCodeBlockOptions {
  defaultLanguage: string;
  availableLanguages: typeof EXECUTABLE_CODE_BLOCK_LANGUAGES; 
  HTMLAttributes: Record<string, any>;
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    executableCodeBlock: {
      insertExecutableCodeBlock: (options?: { language?: string; code?: string }) => ReturnType;
    };
  }
}

export const ExecutableCodeBlock = Node.create<ExecutableCodeBlockOptions>({
  name: 'executableCodeBlock',
  group: 'block',
  atom: true,
  draggable: true,

  addOptions() {
    return {
      defaultLanguage: 'javascript',
      availableLanguages: EXECUTABLE_CODE_BLOCK_LANGUAGES,
      HTMLAttributes: {},
    };
  },

  addAttributes() {
    return {
      language: {
        default: this.options.defaultLanguage,
        parseHTML: (element) => element.getAttribute('data-language'),
        renderHTML: (attributes) => ({ 'data-language': attributes.language }),
      },
      code: {
        default: '',
        parseHTML: (element) => element.querySelector('pre code')?.textContent || '',
        renderHTML: null,
      },
      stdin: {
        default: '',
        renderHTML: (attributes) => ({ 'data-stdin': attributes.stdin }),
        parseHTML: (element) => element.getAttribute('data-stdin'),
      },
      output: {
        default: '',
        renderHTML: () => null,
        parseHTML: () => null,
      },
      isRunning: {
        default: false,
        renderHTML: () => null,
        parseHTML: () => null,
      },
    };
  },

  parseHTML() {
    return [{ tag: `div[data-type="${this.name}"]` }];
  },

  renderHTML({ HTMLAttributes, node }) {
    return [
      `div`,
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, { 'data-type': this.name }),
      ['pre', ['code', node.attrs.code || '']],
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(ExecutableCodeBlockView);
  },

  addCommands() {
    return {
      insertExecutableCodeBlock: (options) => ({ commands }) => {
        return commands.insertContent({
          type: this.name,
          attrs: {
            language: options?.language || this.options.defaultLanguage,
            code: options?.code || '',
            stdin: '',
            output: '',
            isRunning: false,
          },
        });
      },
    };
  },
});