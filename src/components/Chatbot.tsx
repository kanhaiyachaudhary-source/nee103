"use client";
import { useState, useRef, useEffect } from "react";

interface ChatMsg {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTIONS = [
  "Tell me about Neeshu's research",
  "What are her publications?",
  "Is she applying for PhD programs?",
  "What is FD-SOI MOSFET research?",
  "What awards has she won?",
  "How do I contact her?",
];

// Simple markdown rendering: **bold**, [text](url), line breaks, bare URLs
function renderMessage(text: string): string {
  let html = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*(.+?)\*/g, "<em>$1</em>");
  html = html.replace(/(https?:\/\/[^\s<]+)/g, (url) => {
    if (url.includes("</a>")) return url;
    return `<a href="${url}" target="_blank" rel="noopener">${url}</a>`;
  });
  html = html.replace(/\n/g, "<br/>");
  return html;
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: "assistant",
      content:
        "👋 Hi! I'm Neeshu's AI assistant powered by a real LLM. Ask me anything about her research — her work on FD-SOI MOSFETs, her IEEE/Springer publications, her PhD plans, awards, or how to reach her!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId] = useState(() => {
    if (typeof window !== "undefined") {
      let s = sessionStorage.getItem("nt_chat_session");
      if (!s) {
        s = "sess_" + Math.random().toString(36).slice(2) + Date.now().toString(36);
        sessionStorage.setItem("nt_chat_session", s);
      }
      return s;
    }
    return "sess_default";
  });
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, loading]);

  const send = async (q?: string) => {
    const message = (q ?? input).trim();
    if (!message || loading) return;

    const newHistory = [...messages, { role: "user" as const, content: message }];
    setMessages(newHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          history: messages,
          session_id: sessionId,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Chat failed");

      setMessages([...newHistory, { role: "assistant", content: data.reply }]);
    } catch (e: any) {
      setMessages([
        ...newHistory,
        {
          role: "assistant",
          content:
            "Sorry, I'm having trouble right now. The AI service may be cold-starting (first request takes 15-20s). Please try again in a moment, or contact Neeshu directly at nishu.tomar103@gmail.com",
        },
      ]);
    } finally {
      setLoading(false);
      if (open) inputRef.current?.focus();
    }
  };

  const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <>
      <button className="chat-toggle" onClick={() => setOpen(!open)} aria-label="Toggle chat">
        {open ? "×" : "💬"}
      </button>

      <div className={`chat-window ${open ? "open" : ""}`}>
        <div className="chat-header">
          <div className="chat-avatar">NT</div>
          <div>
            <div className="chat-title">Ask about Neeshu</div>
            <div className="chat-status">AI Assistant · Powered by LLM</div>
          </div>
          <div className="chat-close" onClick={() => setOpen(false)}>×</div>
        </div>

        <div className="chat-body" ref={bodyRef}>
          {messages.map((m, i) => (
            <div
              key={i}
              className={`chat-msg ${m.role === "user" ? "user" : "bot"}`}
              dangerouslySetInnerHTML={{ __html: renderMessage(m.content) }}
            />
          ))}
          {loading && (
            <div className="chat-typing">
              <span></span>
              <span></span>
              <span></span>
            </div>
          )}
        </div>

        {messages.length <= 2 && !loading && (
          <div className="chat-suggestions">
            {SUGGESTIONS.map((s) => (
              <div key={s} className="chat-chip" onClick={() => send(s)}>
                {s}
              </div>
            ))}
          </div>
        )}

        <div className="chat-input-wrap">
          <input
            ref={inputRef}
            type="text"
            className="chat-input"
            placeholder="Ask anything…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            disabled={loading}
            autoComplete="off"
          />
          <button
            className="chat-send"
            onClick={() => send()}
            disabled={loading || !input.trim()}
            aria-label="Send"
          >
            {loading ? "…" : "→"}
          </button>
        </div>
      </div>
    </>
  );
}
