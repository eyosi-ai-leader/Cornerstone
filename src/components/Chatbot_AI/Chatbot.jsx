// src/components/Chatbot_AI/Chatbot.jsx  (REPLACE the whole file)
"use client";

import { useEffect, useRef, useState } from "react";

import ChatbotIcon from "./ChatbotIcon";
import ChatMessage from "./ChatMessage";
import ChatForm from "./ChatForm";

import "./Chatbot.css";

const GREETING =
  "Hello! 👋 Welcome to Cornerstone Language & Translation Centre. I can help with Urdu lessons, translation, prices and getting a free quote. You can also attach a small PDF (up to 4 MB) and ask me about it. What would you like to know?";

const ERROR_TEXT =
  "Sorry, something went wrong. Please try again, or email cornerstonelanguagecentre2017@gmail.com.";

const MAX_PDF_BYTES = 4 * 1024 * 1024;

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const [doc, setDoc] = useState(null); // { name, text }
  const [uploading, setUploading] = useState(false);
  const [notice, setNotice] = useState("");

  const bodyRef = useRef(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, loading, open]);

  function newChat() {
    if (loading || uploading) return;
    setMessages([]);
    setDoc(null);
    setNotice("");
  }

  async function attachFile(file) {
    setNotice("");

    const isPdf =
      file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      setNotice("Please choose a PDF file.");
      return;
    }

    if (file.size > MAX_PDF_BYTES) {
      setNotice("That PDF is too large. Please use a file under 4 MB.");
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/extract", {
        method: "POST",
        body: formData,
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(data?.message || "Upload failed.");
      }

      setDoc({ name: data.name, text: data.text });

      setNotice(
        data.truncated
          ? "PDF added. It is long, so I will only read the first part."
          : "PDF added. Ask me anything about it."
      );
    } catch (error) {
      setDoc(null);
      setNotice(error.message || "I couldn't read that PDF.");
    } finally {
      setUploading(false);
    }
  }

  async function sendMessage(text) {
    const next = [...messages, { role: "user", content: text }];

    setMessages(next);
    setNotice("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next
            .filter((m) => !m.isError)
            .map((m) => ({ role: m.role, content: m.content })),
          document: doc ? { name: doc.name, text: doc.text } : null,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(data?.message || "Request failed.");
      }

      const reply = data?.choices?.[0]?.message?.content?.trim();

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: reply || "I couldn't generate a response." },
      ]);
    } catch (error) {
      console.error("Chatbot error:", error);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: ERROR_TEXT, isError: true },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={`cb-root ${open ? "cb-open" : ""}`}>
      <button
        type="button"
        className="cb-toggler"
        aria-label={open ? "Close chat" : "Open chat"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <svg className="cb-ico-chat" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 1-2z" />
        </svg>
        <svg className="cb-ico-close" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6.4 5 12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4 6.4 19 5 17.6 10.6 12 5 6.4z" />
        </svg>
      </button>

      <section className="cb-popup" aria-label="Cornerstone Assistant">
        <header className="cb-header">
          <div className="cb-header-info">
            <ChatbotIcon />
            <h2 className="cb-title">Cornerstone Assistant</h2>
          </div>

          <div className="cb-header-actions">
            <button
              type="button"
              className="cb-new"
              aria-label="Start a new chat"
              title="New chat"
              onClick={newChat}
              disabled={(messages.length === 0 && !doc) || loading || uploading}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
              </svg>
            </button>

            <button
              type="button"
              className="cb-close"
              aria-label="Close chat"
              onClick={() => setOpen(false)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7.4 8.6 12 13.2l4.6-4.6L18 10l-6 6-6-6z" />
              </svg>
            </button>
          </div>
        </header>

        <div ref={bodyRef} className="cb-body">
          <div className="cb-message cb-bot">
            <ChatbotIcon />
            <p className="cb-text">{GREETING}</p>
          </div>

          {messages.map((message, index) => (
            <ChatMessage key={index} message={message} />
          ))}

          {loading && (
            <div className="cb-message cb-bot">
              <ChatbotIcon />
              <p className="cb-text cb-typing" aria-label="Assistant is typing">
                <span />
                <span />
                <span />
              </p>
            </div>
          )}
        </div>

        <footer className="cb-footer">
          <ChatForm
            onSend={sendMessage}
            onAttach={attachFile}
            onRemoveDoc={() => {
              setDoc(null);
              setNotice("");
            }}
            doc={doc}
            notice={notice}
            uploading={uploading}
            disabled={loading}
          />
        </footer>
      </section>
    </div>
  );
}