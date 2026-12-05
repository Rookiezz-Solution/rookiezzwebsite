"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { chatIntro, fallbackLinks, whatsappLink, type ChatLink } from "@/content/chatbot";
import { findAnswer } from "@/lib/chat-match";
import "./faq-chat.css";

type Message = { id: number; from: "bot" | "user"; text: string; links?: ChatLink[]; chips?: string[] };

let nextId = 1;
const bot = (text: string, links?: ChatLink[], chips?: string[]): Message => ({ id: nextId++, from: "bot", text, links, chips });

export function FaqChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(() => [bot(chatIntro.greeting, undefined, chatIntro.starters)]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    // Focus the box on computers; on phones that would pop the keyboard over the answers.
    if (window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTo({ top: log.scrollHeight, behavior: "smooth" });
  }, [messages, typing, open]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function ask(question: string) {
    const q = question.trim();
    if (!q || typing) return;
    setDraft("");
    setMessages((m) => [...m, { id: nextId++, from: "user", text: q }]);
    setTyping(true);

    const answer = findAnswer(q);
    const reply = answer
      ? bot(answer.text, answer.links, answer.next ?? (answer.id === "contact" ? undefined : ["Talk to a person"]))
      : bot(chatIntro.fallback, [
          { ...fallbackLinks[0], href: whatsappLink(`Hi Rookiezz, I have a question: ${q}`) },
          ...fallbackLinks.slice(1),
        ]);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = window.setTimeout(
      () => {
        setTyping(false);
        setMessages((m) => [...m, reply]);
      },
      reduce ? 150 : 450 + Math.min(reply.text.length * 3, 500),
    );
  }

  const last = messages[messages.length - 1];

  return (
    <div className="fc-root">
      <div
        id={panelId}
        role="dialog"
        aria-modal="false"
        aria-label={chatIntro.title}
        className="fc-panel"
        data-open={open}
        inert={!open}
      >
        <header className="fc-head">
          <span className="fc-avatar" aria-hidden>
            <ChatIcon />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-[16px] font-medium leading-tight text-ink">{chatIntro.title}</p>
            <p className="mt-0.5 flex items-center gap-1.5 text-[12px] text-muted">
              <span className="fc-dot" aria-hidden />
              {chatIntro.status}
            </p>
          </div>
          <button
            type="button"
            className="fc-icon-btn"
            aria-label="Close chat"
            onClick={() => {
              setOpen(false);
              launcherRef.current?.focus();
            }}
          >
            <CloseIcon />
          </button>
        </header>

        <div ref={logRef} className="fc-log" role="log" aria-live="polite" aria-relevant="additions">
          {messages.map((m) => (
            <div key={m.id} className={`fc-msg fc-${m.from}`}>
              <p className="fc-bubble">{m.text}</p>
              {m.links && m.links.length > 0 && (
                <div className="fc-links">
                  {m.links.map((l) => (
                    <ChatLinkButton key={l.label} link={l} onNavigate={() => setOpen(false)} />
                  ))}
                </div>
              )}
              {m.chips && m === last && !typing && (
                <div className="fc-chips" aria-label="Suggested questions">
                  {m.chips.map((c) => (
                    <button key={c} type="button" className="fc-chip" onClick={() => ask(c)}>
                      {c}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          {typing && (
            <div className="fc-msg fc-bot" aria-label="Typing">
              <p className="fc-bubble fc-typing" aria-hidden>
                <span />
                <span />
                <span />
              </p>
            </div>
          )}
        </div>

        <form
          className="fc-form"
          onSubmit={(e) => {
            e.preventDefault();
            ask(draft);
          }}
        >
          <label htmlFor={`${panelId}-input`} className="sr-only">
            Your question
          </label>
          <input
            ref={inputRef}
            id={`${panelId}-input`}
            className="fc-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={chatIntro.placeholder}
            autoComplete="off"
            maxLength={300}
          />
          <button type="submit" className="fc-send" aria-label="Send" disabled={!draft.trim() || typing}>
            <SendIcon />
          </button>
        </form>
        <a className="fc-wa" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon /> Prefer a person? Chat on WhatsApp
        </a>
      </div>

      <button
        ref={launcherRef}
        type="button"
        className="fc-launcher"
        data-open={open}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close chat" : "Ask us a question"}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="fc-launcher-icon fc-i-chat" aria-hidden>
          <ChatIcon />
        </span>
        <span className="fc-launcher-icon fc-i-close" aria-hidden>
          <CloseIcon />
        </span>
        <span className="fc-launcher-label">Ask us</span>
      </button>
    </div>
  );
}

function ChatLinkButton({ link, onNavigate }: { link: ChatLink; onNavigate: () => void }) {
  const isWa = link.href.startsWith("https://wa.me/");
  const content = (
    <>
      {isWa && <WhatsAppIcon />}
      {link.label}
    </>
  );
  const cls = `fc-link${isWa ? " fc-link-wa" : ""}`;
  if (link.external) {
    return (
      <a className={cls} href={link.href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }
  if (link.href.startsWith("/")) {
    return (
      <Link className={cls} href={link.href} onClick={onNavigate}>
        {content}
      </Link>
    );
  }
  return (
    <a className={cls} href={link.href}>
      {content}
    </a>
  );
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12a8 8 0 1 1 3.2 6.4L4 19.5l1-3.3A7.9 7.9 0 0 1 4 12Z" />
      <path d="M9 11h.01M12 11h.01M15 11h.01" strokeWidth="2.4" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h13M13 6l6 6-6 6" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z" />
    </svg>
  );
}
