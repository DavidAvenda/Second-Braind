import { Editor, BubbleMenu } from "@tiptap/react";
import "./TextFormatBubbleMenu.scss";
import { useTranslation } from "react-i18next";

interface TextFormatBubbleMenuProps {
  editor: Editor | null;
}

export default function TextFormatBubbleMenu({
  editor,
}: TextFormatBubbleMenuProps) {
  if (!editor) {
    return null;
  }

  const { t } = useTranslation();

  return (
    <BubbleMenu
      editor={editor}
      tippyOptions={{ duration: 100, placement: "top-start" }}
      shouldShow={({ editor: currentEditor, state }) => {
        const { selection } = state;
        const { empty } = selection;
        return currentEditor.isFocused && !empty;
      }}
      className="text-format-bubble-menu"
    >
      <button
        onClick={() => editor.chain().focus().toggleBold().run()}
        className={editor.isActive("bold") ? "is-active" : ""}
      >
        {t("workspace.textformat.blod")}
      </button>
      <button
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className={editor.isActive("italic") ? "is-active" : ""}
      >
        {t("workspace.textformat.italic")}
      </button>
      <button
        onClick={() => editor.chain().focus().toggleStrike().run()}
        className={editor.isActive("strike") ? "is-active" : ""}
      >
        {t("workspace.textformat.strike")}
      </button>
    </BubbleMenu>
  );
}
