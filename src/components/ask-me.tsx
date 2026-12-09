"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";

const suggestions = [
  "What has Rajat worked on professionally?",
  "Which projects should I look at first?",
  "What are his strongest technical skills?",
  "Tell me about his volunteer leadership at Waterloo.",
];

export function AskMe() {
  const { messages, sendMessage, setMessages, status, error } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const busy = status === "submitted" || status === "streaming";
  const showPanel = open && (messages.length > 0 || input === "" || error);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight });
  }, [messages, status]);

  useEffect(() => {
    const focus = () => {
      if (window.location.hash === "#ask") {
        inputRef.current?.focus();
        setOpen(true);
      }
    };
    window.addEventListener("hashchange", focus);
    return () => window.removeEventListener("hashchange", focus);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function send(text: string) {
    const t = text.trim();
    if (!t || busy) return;
    sendMessage({ text: t });
    setInput("");
    setOpen(true);
  }

  return (
    <div id="ask" className="mx-auto w-full max-w-2xl px-4 pb-3">
      <div className="rounded-2xl border border-border bg-card/95 shadow-2xl shadow-black/50 ring-1 ring-accent/20 backdrop-blur">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-center gap-2 p-2"
        >
          <span aria-hidden className="pl-3 text-accent">
            ✦
          </span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onFocus={() => setOpen(true)}
            maxLength={600}
            placeholder="Ask me anything about Rajat…"
            aria-label="Ask a question about Rajat"
            className="min-w-0 flex-1 bg-transparent px-2 py-2.5 text-sm outline-none placeholder:text-muted"
          />
          <kbd className="hidden rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted sm:block">
            ⌘K
          </kbd>
          {messages.length > 0 && (
            <button
              type="button"
              onClick={() => setMessages([])}
              className="px-2 text-xs text-muted hover:text-foreground"
            >
              Clear
            </button>
          )}
          <button
            type="submit"
            disabled={busy || !input.trim()}
            className="rounded-xl bg-accent px-4 py-2 text-sm font-medium text-black disabled:opacity-40"
          >
            Ask
          </button>
        </form>

        {showPanel && (
          <div
            ref={scroller}
            className="max-h-[50vh] space-y-4 overflow-y-auto border-t border-border p-4"
            aria-live="polite"
          >
            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="rounded-full border border-border px-3.5 py-1.5 text-left text-sm text-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            {messages.map((m) => (
              <div key={m.id} className={m.role === "user" ? "flex justify-end" : "flex"}>
                <div
                  className={
                    m.role === "user"
                      ? "max-w-[85%] rounded-2xl bg-accent px-4 py-2 text-sm text-black"
                      : "max-w-[95%] space-y-2 text-sm leading-relaxed [&_a]:text-accent [&_a]:underline [&_li]:ml-4 [&_li]:list-disc"
                  }
                >
                  {m.parts.map((p, i) =>
                    p.type === "text" ? (
                      m.role === "user" ? (
                        <span key={i}>{p.text}</span>
                      ) : (
                        <ReactMarkdown key={i}>{p.text}</ReactMarkdown>
                      )
                    ) : null,
                  )}
                </div>
              </div>
            ))}
            {status === "submitted" && <p className="text-sm text-muted">Thinking…</p>}
            {error && (
              <p className="text-sm text-red-400">
                Sorry, the assistant is unavailable right now. You can use the contact form below instead.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
