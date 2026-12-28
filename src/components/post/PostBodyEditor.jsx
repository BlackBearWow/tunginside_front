import { EditorContent, useEditorState } from "@tiptap/react";
import { fontSizes, textColors } from "./postBodyConfig.mjs";

const formats = [
  ["굵게", "bold", "toggleBold"],
  ["기울임", "italic", "toggleItalic"],
  ["밑줄", "underline", "toggleUnderline"],
  ["취소선", "strike", "toggleStrike"],
  ["글머리표", "bulletList", "toggleBulletList"],
  ["번호 목록", "orderedList", "toggleOrderedList"],
  ["인용", "blockquote", "toggleBlockquote"],
];

export default function PostBodyEditor({ editor }) {
  const style = useEditorState({
    editor,
    selector: ({ editor }) => ({
      ...editor?.getAttributes("textStyle"),
      heading: editor?.getAttributes("heading").level,
      activeFormats: formats
        .filter(([, mark]) => editor?.isActive(mark))
        .map(([, mark]) => mark),
    }),
  });
  if (!editor) return null;

  const color = textColors.find(([value]) => value === style.color)?.[0] ?? "";

  return (
    <div className="mx-1 flex flex-auto flex-col rounded border border-gray-300 dark:border-gray-700">
      <div
        role="group"
        aria-label="본문 서식"
        className="post-body-toolbar flex flex-wrap gap-1 border-b border-gray-300 p-1 dark:border-gray-700"
      >
        <select
          aria-label="문단 스타일"
          value={style.heading ?? ""}
          onChange={(event) => {
            const level = Number(event.target.value);
            const chain = editor.chain().focus();
            (level ? chain.setHeading({ level }) : chain.setParagraph()).run();
          }}
        >
          <option value="">본문</option>
          <option value="2">큰 제목</option>
          <option value="3">작은 제목</option>
        </select>
        <select
          aria-label="글자 크기"
          value={style.fontSize ?? ""}
          onChange={(event) => {
            const size = event.target.value;
            const chain = editor.chain().focus();
            (size ? chain.setFontSize(size) : chain.unsetFontSize()).run();
          }}
        >
          <option value="">기본 크기</option>
          {fontSizes.map((size) => (
            <option key={size}>{size}</option>
          ))}
        </select>
        <select
          aria-label="글자 색"
          value={color}
          onChange={(event) => {
            const value = event.target.value;
            const chain = editor.chain().focus();
            (value ? chain.setColor(value) : chain.unsetColor()).run();
          }}
        >
          <option value="">기본 색</option>
          {textColors.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        {formats.map(([label, mark, command]) => (
          <button
            key={mark}
            type="button"
            aria-pressed={style.activeFormats.includes(mark)}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => editor.chain().focus()[command]().run()}
          >
            {label}
          </button>
        ))}
      </div>
      <EditorContent editor={editor} className="post-body-editor flex-auto" />
    </div>
  );
}
