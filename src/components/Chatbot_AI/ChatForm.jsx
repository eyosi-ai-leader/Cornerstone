// src/components/Chatbot_AI/ChatForm.jsx  (REPLACE the whole file)
"use client";

import { useRef, useState } from "react";

export default function ChatForm({
  onSend,
  onAttach,
  onRemoveDoc,
  doc,
  notice,
  uploading,
  disabled,
}) {
  const [value, setValue] = useState("");
  const fileRef = useRef(null);

  const handleSubmit = (event) => {
    event.preventDefault();

    const text = value.trim();
    if (!text || disabled || uploading) return;

    setValue("");
    onSend(text);
  };

  const handleFile = (event) => {
    const file = event.target.files?.[0];
    event.target.value = ""; // lets the same file be chosen again later
    if (file) onAttach(file);
  };

  return (
    <>
      {notice && (
        <p className="cb-notice" role="status">
          {notice}
        </p>
      )}

      {(doc || uploading) && (
        <div className="cb-chip">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 7V3.5L18.5 9H13z" />
          </svg>
          <span className="cb-chip-name">
            {uploading ? "Reading PDF..." : doc.name}
          </span>
          {doc && !uploading && (
            <button
              type="button"
              className="cb-chip-x"
              aria-label="Remove PDF"
              onClick={onRemoveDoc}
            >
              ×
            </button>
          )}
        </div>
      )}

      <form className="cb-form" onSubmit={handleSubmit}>
        <input
          ref={fileRef}
          type="file"
          accept="application/pdf,.pdf"
          hidden
          onChange={handleFile}
        />

        <button
          type="button"
          className="cb-attach"
          aria-label="Attach a PDF"
          title="Attach a PDF (max 4 MB)"
          onClick={() => fileRef.current?.click()}
          disabled={disabled || uploading}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M16.5 6v11.5a4 4 0 0 1-8 0V5a2.5 2.5 0 0 1 5 0v10.5a1 1 0 0 1-2 0V6H10v9.5a2.5 2.5 0 0 0 5 0V5a4 4 0 0 0-8 0v12.5a5.5 5.5 0 0 0 11 0V6h-1.5z" />
          </svg>
        </button>

        <input
          className="cb-input"
          type="text"
          placeholder={doc ? "Ask about your PDF..." : "Type your message..."}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          maxLength={500}
          autoComplete="off"
          aria-label="Message"
        />

        <button
          className="cb-send"
          type="submit"
          disabled={disabled || uploading || !value.trim()}
          aria-label="Send message"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3.4 20.4 21 12 3.4 3.6 3.4 10l12 2-12 2z" />
          </svg>
        </button>
      </form>
    </>
  );
}