import { useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const MarkdownEditor = ({ value, onChange }) => {
  const [activeTab, setActiveTab] = useState("write");
  const textareaRef = useRef(null);

  const insertMarkdown = (before, after = "") => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = value.substring(start, end);

    const newText =
      value.substring(0, start) +
      before +
      selectedText +
      after +
      value.substring(end);

    onChange(newText);

    requestAnimationFrame(() => {
      textarea.focus();
      const cursor = start + before.length + selectedText.length;
      textarea.setSelectionRange(cursor, cursor);
    });
  };

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="flex items-center justify-between border-b bg-gray-50 px-4 py-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("write")}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${
              activeTab === "write"
                ? "bg-white text-blue-600 shadow"
                : "text-gray-600"
            }`}
          >
            Write
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("preview")}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${
              activeTab === "preview"
                ? "bg-white text-blue-600 shadow"
                : "text-gray-600"
            }`}
          >
            Preview
          </button>
        </div>

        <span className="text-xs text-gray-500">Markdown supported</span>
      </div>

      {activeTab === "write" ? (
        <>
          <div className="flex flex-wrap gap-2 border-b p-3">
            <button type="button" onClick={() => insertMarkdown("## ")}>
              H2
            </button>
            <button type="button" onClick={() => insertMarkdown("**", "**")}>
              Bold
            </button>
            <button type="button" onClick={() => insertMarkdown("*", "*")}>
              Italic
            </button>
            <button type="button" onClick={() => insertMarkdown("- ")}>
              List
            </button>
            <button type="button" onClick={() => insertMarkdown("`", "`")}>
              Code
            </button>
            <button
              type="button"
              onClick={() => insertMarkdown("```\n", "\n```")}
            >
              Code Block
            </button>
          </div>

          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            required
            rows={18}
            placeholder="Write your article using Markdown..."
            className="w-full resize-y border-0 p-5 font-mono text-sm leading-7 outline-none focus:ring-0"
          />
        </>
      ) : (
        <div className="prose max-w-none min-h-75 p-6">
          {value.trim() ? (
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {value}
            </ReactMarkdown>
          ) : (
            <p className="text-gray-400">Nothing to preview yet.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default MarkdownEditor;