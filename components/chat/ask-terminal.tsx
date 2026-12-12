"use client";

import Link from "next/link";
import type { FormEvent, MouseEvent, ReactNode } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useChat } from "ai/react";
import { usePathname } from "next/navigation";
import { gsap, useGSAP } from "@/lib/gsap";
import { boundedChatHistory, CHAT_LIMITS, chatFailure, type ChatFailure } from "@/lib/chat-contract";

const HOME_SUGGESTIONS = [
  "What's the strongest proof he can build production ML?",
  "Walk me through the BTC early-detection model",
  "What agent systems has he shipped?",
];

const SOURCE_LABELS: Record<string, string> = {
  "deuce-tennis-forecast": "DEUCE Tennis Forecast",
  "airbnb-data-analyst-agent": "Airbnb Data Analyst Agent",
  "btc-early-detection": "BTC Early Detection",
  "sunculture-transaction-intelligence": "SunCulture Transaction Intelligence",
  "filing-intelligence-rag": "Filing Intelligence RAG",
};

const REDUCED = "(prefers-reduced-motion: reduce)";
const CASE_STUDY_PATH = /^\/work\/([a-z0-9-]+)\/?$/;
const CASE_STUDY_SOURCE = /^\/work\/([a-z0-9-]+)/i;
const LINK_PATTERN =
  /\[([^\]\n]+)\]\((https?:\/\/[^\s)]+|\/work\/[a-z0-9-]+(?:#[a-z0-9-]+)?)\)|(https?:\/\/[^\s<>()]+|\/work\/[a-z0-9-]+(?:#[a-z0-9-]+)?)/gi;

function safeHref(value: string) {
  const cleanValue = value.replace(/[.,;:!]+$/, "");
  const internalMatch = cleanValue.match(/^\/work\/([a-z0-9-]+)(#[a-z0-9-]+)?$/i);
  if (internalMatch) {
    return SOURCE_LABELS[internalMatch[1]] ? cleanValue : null;
  }
  try {
    const url = new URL(cleanValue);
    const siteCaseStudy =
      url.hostname === "arjun-varma.com" ? url.pathname.match(/^\/work\/([a-z0-9-]+)\/?$/i) : null;
    if (siteCaseStudy?.[1] && SOURCE_LABELS[siteCaseStudy[1]]) {
      return `${url.pathname.replace(/\/$/, "")}${url.hash}`;
    }
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

function sourceLabel(href: string) {
  const slug = href.match(/\/work\/([a-z0-9-]+)/i)?.[1];
  return slug ? SOURCE_LABELS[slug] ?? slug.replaceAll("-", " ") : href;
}

function linkedText(
  content: string,
  onInternalNavigate: (event: MouseEvent<HTMLAnchorElement>, href: string) => void
): ReactNode[] {
  const nodes: ReactNode[] = [];
  let cursor = 0;
  let match: RegExpExecArray | null;
  LINK_PATTERN.lastIndex = 0;

  while ((match = LINK_PATTERN.exec(content))) {
    if (match.index > cursor) nodes.push(content.slice(cursor, match.index));
    const rawHref = match[2] ?? match[3];
    const cleanRawHref = rawHref.replace(/[.,;:!]+$/, "");
    const href = safeHref(rawHref);
    if (!href) {
      nodes.push(match[0]);
    } else {
      const internal = href.startsWith("/");
      const label = match[1] ?? (internal ? sourceLabel(href) : cleanRawHref);
      nodes.push(
        internal ? (
          <Link
            key={`${match.index}-${href}`}
            href={href}
            onClick={(event) => onInternalNavigate(event, href)}
            className="border-b border-current text-term-fg underline-offset-4 transition-colors hover:text-accent-term"
          >
            {label}
          </Link>
        ) : (
          <a
            key={`${match.index}-${href}`}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-current text-term-fg underline-offset-4 transition-colors hover:text-accent-term"
          >
            {label}
          </a>
        )
      );
      const trailing = rawHref.slice(cleanRawHref.length);
      if (trailing) nodes.push(trailing);
    }
    cursor = match.index + match[0].length;
  }

  if (cursor < content.length) nodes.push(content.slice(cursor));
  return nodes;
}

function sourcesFor(content: string) {
  const sources = new Map<string, string>();
  LINK_PATTERN.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = LINK_PATTERN.exec(content))) {
    const href = safeHref(match[2] ?? match[3]);
    const slug = href?.match(CASE_STUDY_SOURCE)?.[1];
    if (href?.startsWith("/work/") && slug && SOURCE_LABELS[slug]) {
      sources.set(href, SOURCE_LABELS[slug]);
    }
  }
  return Array.from(sources, ([href, label]) => ({ href, label }));
}

function StreamingStatus({ streaming }: { streaming: boolean }) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const startedAt = performance.now();
    const update = () => setElapsed(performance.now() - startedAt);
    update();
    const timer = window.setInterval(update, 250);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div role="status" className="mb-3 flex items-center gap-2 text-[11px] text-term-muted">
      <span className="streaming-pixels" aria-hidden>
        <span />
        <span />
        <span />
        <span />
      </span>
      <span>{streaming ? "streaming answer" : "preparing answer"}</span>
      <span aria-hidden className="ml-auto tabular-nums">
        {(elapsed / 1_000).toFixed(1)}s
      </span>
    </div>
  );
}

type Phase = "open" | "closing" | "closed";

export function AskTerminal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const [failure, setFailure] = useState<ChatFailure | null>(null);
  const [inputNotice, setInputNotice] = useState<string | null>(null);
  const { messages, input, setInput, append, reload, setMessages, isLoading } = useChat({
    api: "/api/chat",
    keepLastMessageOnError: true,
    experimental_prepareRequestBody: ({ messages: transcript }) => ({
      messages: boundedChatHistory(transcript),
    }),
    onResponse: (response) => {
      if (!response.ok) setFailure(chatFailure(response.status, response.headers.get("retry-after")));
    },
    onError: () => setFailure((current) => current ?? chatFailure()),
  });
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const sendQuestion = (question: string) => {
    if (isLoading) return;
    if (!question.trim() || question.length > CHAT_LIMITS.messageChars) {
      setInputNotice("Questions can be up to 2,000 characters. Shorten yours before sending.");
      return;
    }
    setFailure(null);
    setInputNotice(null);
    setInput("");
    void append({ role: "user", content: question.trim() });
  };
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendQuestion(input);
  };
  const newConversation = () => {
    setMessages([]);
    setInput("");
    setFailure(null);
    setInputNotice(null);
    inputRef.current?.focus();
  };

  // Phase machine so the exit animation can play before the DOM goes away.
  const [phase, setPhase] = useState<Phase>(open ? "open" : "closed");
  const visible = phase !== "closed";
  const currentSlug = pathname.match(CASE_STUDY_PATH)?.[1];
  const currentProject = currentSlug ? SOURCE_LABELS[currentSlug] : undefined;
  const starterPrompts = useMemo(
    () =>
      currentProject
        ? [
            `What problem did ${currentProject} solve?`,
            `What did Arjun personally build on ${currentProject}?`,
            `What is the strongest evidence from ${currentProject}?`,
          ]
        : HOME_SUGGESTIONS,
    [currentProject]
  );
  const followUps = useMemo(
    () =>
      currentProject
        ? [
            `Which design choice mattered most in ${currentProject}?`,
            `How was ${currentProject} evaluated?`,
            "Show me the most relevant related project",
          ]
        : [
            "Which project should I read first?",
            "Compare his agent systems",
            "What evidence is most relevant to an MLE role?",
          ],
    [currentProject]
  );
  const availableFollowUps = followUps.filter(
    (prompt) => !messages.some((message) => message.role === "user" && message.content === prompt)
  );
  const streaming =
    isLoading &&
    messages[messages.length - 1]?.role === "assistant" &&
    messages[messages.length - 1]?.content.length > 0;
  const handleInternalNavigate = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    const [path, hash] = href.split("#", 2);
    if (path === pathname && !hash) event.preventDefault();
    // Navigation must dismiss the dialog even if the browser suspends animation frames.
    setPhase("closed");
    onClose();
  };

  if (open && phase !== "open") setPhase("open");
  if (!open && phase === "open") setPhase("closing");

  useGSAP(
    () => {
      const backdrop = backdropRef.current;
      const panel = panelRef.current;
      if (!backdrop || !panel) return;
      const reduced = window.matchMedia(REDUCED).matches;

      if (phase === "open") {
        if (reduced) return;
        const tl = gsap.timeline();
        tl.fromTo(backdrop, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25, ease: "power1.out" })
          .fromTo(
            panel,
            { autoAlpha: 0, scale: 0.97, y: 10 },
            { autoAlpha: 1, scale: 1, y: 0, duration: 0.35, ease: "power3.out" },
            "<0.05"
          );
        const chips = panel.querySelectorAll("[data-chip]");
        if (chips.length) {
          tl.from(chips, { autoAlpha: 0, y: 6, duration: 0.3, stagger: 0.05 }, "<0.05");
        }
      } else if (phase === "closing") {
        if (reduced) {
          setPhase("closed");
          return;
        }
        gsap
          .timeline({ onComplete: () => setPhase("closed") })
          .to(panel, { autoAlpha: 0, scale: 0.97, y: 8, duration: 0.2, ease: "power2.in" })
          .to(backdrop, { autoAlpha: 0, duration: 0.2 }, "<0.05");
      }
    },
    { dependencies: [phase], revertOnUpdate: true }
  );

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusInput = () => {
      const input = inputRef.current;
      const active = document.activeElement;
      if (
        input &&
        (active === previousFocusRef.current || active === document.body || active === document.documentElement)
      ) {
        input.focus({ preventScroll: true });
      }
    };
    const focusFrame = window.requestAnimationFrame(focusInput);
    const focusFallback = window.setTimeout(focusInput, 250);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.clearTimeout(focusFallback);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isLoading]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;

      const focusable = Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        ) ?? []
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!visible) return null;

  return (
    <div
      ref={backdropRef}
      data-lenis-prevent
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="ask-terminal-title"
    >
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        className="grid max-h-[min(82dvh,720px)] w-[min(760px,calc(100vw-24px))] grid-rows-[auto_1fr_auto] overflow-hidden rounded-3xl border border-term-line bg-term font-sans text-term-fg shadow-2xl"
      >
        {/* header */}
        <div className="flex items-center gap-2 border-b border-term-line px-3 py-3 font-display text-[13px] font-medium text-term-fg sm:px-6 sm:text-base">
          <span className="hidden h-2 w-2 shrink-0 rounded-full bg-accent-term sm:block" />
          <span id="ask-terminal-title" data-term-title className="ml-1 min-w-0 flex-1 truncate">
            Ask about Arjun
          </span>
          <button
            type="button"
            onClick={newConversation}
            disabled={isLoading || (messages.length === 0 && !failure)}
            className="min-h-11 shrink-0 rounded-full border border-term-line px-2 text-xs py-1 normal-case tracking-normal transition-colors hover:border-accent hover:text-term-fg disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-10"
            aria-label="Start a new conversation"
          >
            new chat
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-11 shrink-0 rounded-full border border-term-line px-2.5 text-xs py-1 normal-case tracking-normal transition-colors hover:border-accent hover:text-term-fg sm:min-h-10 sm:px-2"
            aria-label="Close portfolio chat"
          >
            close <span aria-hidden>×</span>
          </button>
        </div>

        {/* transcript */}
        <div
          ref={scrollRef}
          data-chat-transcript
          className="overflow-y-auto px-4 py-5 text-base leading-relaxed [overflow-wrap:anywhere] sm:px-6 sm:py-6"
        >
          <p className="mb-2 text-term-muted">
            Ask about my experience or pick a question to explore the projects.
          </p>
          {messages.length === 0 && (
            <div role="group" aria-label="Suggested questions" className="mb-3 flex flex-wrap gap-2">
              {starterPrompts.map((s) => (
                <button
                  key={s}
                  data-chip
                  type="button"
                  disabled={isLoading}
                  onClick={() => sendQuestion(s)}
                  className="min-h-11 rounded-xl border border-term-line bg-white/5 px-3 py-2 text-left text-[15px] text-term-fg transition-colors hover:border-accent hover:text-term-fg disabled:cursor-wait disabled:opacity-60 sm:min-h-10"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
          <div role="log" aria-live="polite" aria-relevant="additions" aria-busy={isLoading}>
          {messages.map((m, index) => {
            const partialAssistant =
              isLoading && index === messages.length - 1 && m.role === "assistant";
            const sources = m.role === "assistant" && !partialAssistant ? sourcesFor(m.content) : [];
            return (
            <div key={m.id} data-chat-message={m.role} className="mb-4 whitespace-pre-wrap data-[chat-message=user]:ml-auto data-[chat-message=user]:w-fit data-[chat-message=user]:rounded-2xl data-[chat-message=user]:bg-white/10 data-[chat-message=user]:px-4 data-[chat-message=user]:py-2">
              {m.role === "user" ? (
                <span>
                  <span className="text-accent-term">❯</span> {m.content}
                </span>
              ) : (
                <>
                  <span>{partialAssistant ? m.content : linkedText(m.content, handleInternalNavigate)}</span>
                  {sources.length > 0 && (
                    <div role="group" className="mt-2 flex flex-wrap items-center gap-1.5 whitespace-normal" aria-label="Case-study sources">
                      <span className="mr-0.5 text-[10px] uppercase tracking-[0.12em] text-term-muted">sources</span>
                      {sources.map((source) => (
                        <Link
                          key={source.href}
                          href={source.href}
                          onClick={(event) => handleInternalNavigate(event, source.href)}
                          className="inline-flex min-h-11 items-center rounded-xl border border-term-line px-3 py-1 text-sm text-term-muted transition-colors hover:border-accent hover:text-term-fg sm:min-h-10"
                        >
                          {source.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          );
          })}
          </div>
          {isLoading && <StreamingStatus streaming={streaming} />}
          {!isLoading && !failure && messages[messages.length - 1]?.role === "assistant" && (
            <div className="mb-3 border-t border-term-line pt-3">
              <p className="mb-2 text-[10px] uppercase tracking-[0.12em] text-term-muted">follow up</p>
              <div role="group" aria-label="Follow-up questions" className="flex flex-wrap gap-2">
                {availableFollowUps.map((prompt) => (
                  <button
                    key={prompt}
                    data-chip
                    type="button"
                    onClick={() => sendQuestion(prompt)}
                    className="min-h-11 rounded-xl border border-term-line bg-white/5 px-3 py-2 text-left text-[15px] text-term-fg transition-colors hover:border-accent hover:text-term-fg sm:min-h-10"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}
          {failure && (
            <div className="mb-3">
              <p role="alert" className="text-[#e07a6a]">{failure.message}</p>
              {failure.kind === "unavailable" && messages.length > 0 && (
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => { setFailure(null); void reload(); }}
                  className="mt-2 min-h-11 border border-term-line px-2.5 py-1.5 text-[11px] text-term-muted transition-colors hover:border-accent hover:text-term-fg disabled:opacity-50 sm:min-h-10"
                >
                  Retry question
                </button>
              )}
            </div>
          )}
        </div>

        {/* input */}
        <form onSubmit={handleSubmit} className="border-t border-term-line px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2 sm:gap-2.5">
          <span className="text-accent-term">❯</span>
          {input.length === 0 && <span aria-hidden className="caret-blink -mr-1" />}
          <label htmlFor="ask-terminal-input" className="sr-only">Ask a question about Arjun Varma</label>
          <input
            id="ask-terminal-input"
            ref={inputRef}
            value={input}
            onChange={(event) => {
              setInput(event.target.value);
              setInputNotice(null);
            }}
            maxLength={CHAT_LIMITS.messageChars}
            aria-describedby="ask-terminal-input-hint"
            onPaste={(event) => {
              const selected = (event.currentTarget.selectionEnd ?? 0) - (event.currentTarget.selectionStart ?? 0);
              if (input.length - selected + event.clipboardData.getData("text").length > CHAT_LIMITS.messageChars) {
                event.preventDefault();
                setInputNotice("That paste exceeds 2,000 characters. Shorten the question before pasting.");
              }
            }}
            disabled={isLoading}
            enterKeyHint="send"
            placeholder={isLoading ? "…" : "Ask a question"}
            className="min-w-0 flex-1 bg-transparent text-base text-term-fg outline-none placeholder:text-term-muted sm:text-base"
          />
          <button
            type="submit"
            disabled={isLoading || input.trim().length === 0}
            aria-label="Send question"
            className="min-h-11 shrink-0 rounded-full border border-term-line bg-accent-text px-4 py-1 text-sm text-term-fg transition-colors hover:border-accent hover:text-term-fg disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-10 sm:px-2"
          >
            send <span aria-hidden>↵</span>
          </button>
          </div>
          <p id="ask-terminal-input-hint" aria-live="polite" className="mt-2 text-xs leading-relaxed text-term-muted">
            {inputNotice ?? (input.length >= CHAT_LIMITS.messageChars
              ? "2,000-character limit reached. Shorten the question to add more."
              : input.length >= 1_800
                ? `${input.length.toLocaleString()} / 2,000 characters`
                : "Up to 2,000 characters. Long chats use recent messages for context.")}
          </p>
        </form>
      </div>
    </div>
  );
}
