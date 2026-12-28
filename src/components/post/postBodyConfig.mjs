import { useMemo } from "react";
import { getSchema, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Color, FontSize, TextStyle } from "@tiptap/extension-text-style";

export const fontSizes = [
  "12px",
  "14px",
  "16px",
  "18px",
  "20px",
  "24px",
  "32px",
];
export const textColors = [
  ["#b91c1c", "빨강"],
  ["#c2410c", "주황"],
  ["#15803d", "초록"],
  ["#2563eb", "파랑"],
  ["#9333ea", "보라"],
];

const extensions = [
  StarterKit.configure({
    heading: { levels: [2, 3] },
    link: false,
    code: false,
    codeBlock: false,
    horizontalRule: false,
  }),
  TextStyle,
  restrictTextStyle(Color, "color", isAllowedColor),
  restrictTextStyle(FontSize, "fontSize", (value) => fontSizes.includes(value)),
];
const schema = getSchema(extensions);
const maxRichContentLength = 262_144;

function isAllowedColor(color) {
  return (
    typeof color === "string" &&
    /^(#[0-9a-f]{6}|rgb\(\d{1,3},\s*\d{1,3},\s*\d{1,3}\))$/i.test(color)
  );
}

function restrictTextStyle(extension, name, accepts) {
  return extension.extend({
    addGlobalAttributes() {
      const [group] = this.parent();
      const attribute = group.attributes[name];
      return [
        {
          ...group,
          attributes: {
            [name]: {
              ...attribute,
              parseHTML: (element) => {
                const value = attribute.parseHTML(element);
                return accepts(value) ? value : null;
              },
              renderHTML: (attributes) =>
                accepts(attributes[name])
                  ? attribute.renderHTML(attributes)
                  : {},
            },
          },
        },
      ];
    },
  });
}

function parseRichContent(richContent) {
  if (!richContent || richContent.length > maxRichContentLength) return null;
  try {
    const document = schema.nodeFromJSON(JSON.parse(richContent));
    if (document.type !== schema.topNodeType) return null;
    document.check();
    return document.toJSON();
  } catch {
    return null;
  }
}

export function usePostBodyEditor(content = "", richContent, editable = true) {
  const initialDocument = useMemo(
    () =>
      parseRichContent(richContent) ?? {
        type: "doc",
        content: content.split(/\r\n|\r|\n/).map((line) => ({
          type: "paragraph",
          ...(line && { content: [{ type: "text", text: line }] }),
        })),
      },
    [content, richContent],
  );
  return useEditor({
    extensions,
    editable,
    content: initialDocument,
    editorProps: {
      attributes: {
        class: "post-body break-words whitespace-pre-wrap",
        ...(editable && {
          role: "textbox",
          "aria-multiline": "true",
          "aria-label": "글 내용",
        }),
      },
    },
  });
}

export function getPostBody(editor) {
  const content = editor.getText({ blockSeparator: "\n" });
  const richContent = JSON.stringify(editor.getJSON());
  if (!content.trim()) throw new Error("글 내용을 입력해주세요.");
  if (content.length > 1000) throw new Error("글 내용은 최대 1000자입니다.");
  if (richContent.length > maxRichContentLength) {
    throw new Error("본문 서식 데이터가 너무 큽니다.");
  }
  return { content, richContent };
}
