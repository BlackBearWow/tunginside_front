import { EditorContent } from "@tiptap/react";
import { usePostBodyEditor } from "./postBodyConfig.mjs";

function FormattedBody({ content, richContent }) {
  const editor = usePostBodyEditor(content, richContent, false);
  return <EditorContent editor={editor} />;
}

export default function PostBody({ content, richContent }) {
  if (!richContent) {
    return <div className="break-words whitespace-pre-wrap">{content}</div>;
  }
  return (
    <FormattedBody
      key={richContent}
      content={content}
      richContent={richContent}
    />
  );
}
