"use client";

import { useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import BotAvatar from "./BotAvatar";
import { useLang } from "@/i18n/LanguageProvider";
import { ui } from "@/i18n/ui";

interface Message {
  role: "user" | "assistant";
  content: string;
}

// the opening message is shown in the current language
const GREETING = "__greeting__";

export default function AskAI() {
  const { lang, t } = useLang();
  const SUGGESTIONS = [t("chat.s1"), t("chat.s2"), t("chat.s3")];
  const [messages, setMessages] = useState<Message[]>([{ role: "assistant", content: GREETING }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const nextMessages: Message[] = [
      ...messages,
      { role: "user", content: trimmed },
    ];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          lang,
          messages: nextMessages.map((m) =>
            m.content === GREETING ? { ...m, content: ui[lang]["chat.greeting"] } : m,
          ),
        }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply ?? "..." },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: t("chat.error"),
        },
      ]);
    } finally {
      setLoading(false);
      requestAnimationFrame(() => {
        scrollRef.current?.scrollTo({
          top: scrollRef.current.scrollHeight,
          behavior: "smooth",
        });
      });
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl shadow-black/30">
      {/* header */}
      <div className="flex items-center gap-3 border-b border-[var(--border)] px-5 py-4">
        <div className="relative">
          <BotAvatar className="h-10 w-10" />
          <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[var(--surface)] bg-emerald-400" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[var(--text)]">{t("chat.name")}</p>
          <p className="text-xs text-[var(--muted)]">{loading ? t("chat.typing") : t("chat.online")}</p>
        </div>
      </div>

      {/* messages */}
      <div ref={scrollRef} className="flex h-72 flex-col gap-4 overflow-y-auto px-4 py-5 sm:h-80 sm:px-5">
        {messages.map((msg, i) =>
          msg.role === "user" ? (
            <div key={i} className="flex justify-end">
              <p className="max-w-[80%] whitespace-pre-line rounded-2xl rounded-br-md bg-[var(--accent)] px-4 py-2.5 text-sm leading-relaxed text-[#15120a]">
                {msg.content}
              </p>
            </div>
          ) : (
            <div key={i} className="flex items-end gap-2.5">
              <BotAvatar className="h-7 w-7 shrink-0" />
              <p className="max-w-[80%] whitespace-pre-line rounded-2xl rounded-bl-md bg-[var(--surface-2)] px-4 py-2.5 text-sm leading-relaxed text-[#e5e7eb]">
                {msg.content === GREETING ? t("chat.greeting") : msg.content}
              </p>
            </div>
          ),
        )}
        {loading && (
          <div className="flex items-end gap-2.5">
            <BotAvatar className="h-7 w-7 shrink-0" />
            <span className="flex gap-1 rounded-2xl rounded-bl-md bg-[var(--surface-2)] px-4 py-3.5" aria-label={t("chat.typingLabel")}>
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--muted)] [animation-delay:-0.3s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--muted)] [animation-delay:-0.15s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--muted)]" />
            </span>
          </div>
        )}
      </div>

      {/* suggestions */}
      {messages.length <= 1 && (
        <div className="flex flex-wrap gap-2 px-4 pb-3 sm:px-5">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => sendMessage(s)}
              className="rounded-full border border-[var(--border-strong)] px-3.5 py-1.5 text-xs text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="flex items-center gap-2 border-t border-[var(--border)] p-3 sm:p-4"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t("chat.placeholder")}
          aria-label={t("chat.ask")}
          className="min-w-0 flex-1 rounded-full border border-[var(--border)] bg-[var(--bg)] px-5 py-3 text-sm text-[var(--text)] placeholder:text-[var(--faint)] transition-colors focus:border-[var(--accent)] focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label={t("chat.send")}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-[#15120a] transition-all hover:bg-[var(--accent-hover)] disabled:opacity-40"
        >
          <FontAwesomeIcon icon={faPaperPlane} className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
