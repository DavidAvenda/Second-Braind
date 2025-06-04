import { Editor, FloatingMenu } from '@tiptap/react';
import './BlockActionMenu.scss';
import { useTranslation } from 'react-i18next';

interface BlockActionMenuProps {
  editor: Editor | null;
}

export default function BlockActionMenu({ editor }: BlockActionMenuProps) {
  if (!editor) {
    return null;
  }
  const { t } = useTranslation();

  return (
    <FloatingMenu
      editor={editor}
      tippyOptions={{ duration: 100, placement: 'left-start', zIndex: 10 }}
      shouldShow={({ editor: currentEditor, state }) => {
        const { selection } = state;
        const { $from } = selection;
        const currentNode = $from.node($from.depth);

        return (

          currentEditor.isFocused &&
          selection.empty &&
          currentNode &&
          currentNode.type.name === 'paragraph' &&
          currentNode.content.size === 0
        );
      }}
      className="block-action-menu"
    >
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        className={editor.isActive('heading', { level: 1 }) ? 'is-active' : ''}
        title={t("workspace.actionmenu.title_title")}
      >
       {t("workspace.actionmenu.title")}
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        className={editor.isActive('heading', { level: 2 }) ? 'is-active' : ''}
        title={t("workspace.actionmenu.title_subtitle")}
      >
        {t("workspace.actionmenu.subtitle")}
      </button>
      <button
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className={editor.isActive('bulletList') ? 'is-active' : ''}
        title={t("workspace.actionmenu.title_bulletlist")}
      >
      {t("workspace.actionmenu.bulletlist")}
    
      </button>
      <button
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        className={editor.isActive('orderedList') ? 'is-active' : ''}
        title={t("workspace.actionmenu.title_listnumbers")}
      >
        {t("workspace.actionmenu.listnumbers")}
      </button>
      <button
        onClick={() => editor.chain().focus().toggleCodeBlock().run()}
        className={editor.isActive('codeBlock') ? 'is-active' : ''}
        title={t("workspace.actionmenu.title_blockcode")}
      >
        {t("workspace.actionmenu.codeblock")}
      </button>
      <button
        onClick={() => editor.chain().focus().insertExecutableCodeBlock().run()}
        title={t("workspace.actionmenu.title_executablecode")}
      >
        {t("workspace.actionmenu.executablecode")}
      </button>
    </FloatingMenu>
  );
}