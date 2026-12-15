"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createAssistant, readModel, type Reply } from "@/lib/ask-ronan";
import { starters } from "@/lib/chat-answers";
import styles from "./PortfolioChat.module.css";

function Sprout() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      <path d="M3 4h26v20H14l-7 5v-5H3z" />
      <path d="M16 20v-5" />
      <path fill="currentColor" d="M16 16c0-4-2.5-6-7-6 0 4 3 6 7 6Zm0-2c0-4 3-7 8-7 0 4-3 7-8 7Z" />
    </svg>
  );
}

async function loadAssistant() {
  try {
    const res = await fetch("/chat/potion-2m-en.bin", { signal: AbortSignal.timeout(5000) });
    if (res.ok) return createAssistant(readModel(await res.arrayBuffer()));
  } catch {
    // The same approved answers are searchable by words if the model is unavailable.
  }
  return createAssistant();
}

type Turn = { question: string; reply?: Reply };

export function PortfolioChat() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const scrollArea = useRef<HTMLDivElement>(null);
  const assistant = useRef<ReturnType<typeof loadAssistant> | null>(null);
  const [turns, setTurns] = useState<Turn[]>([]);
  const latest = turns.at(-1);
  const pending = !!latest && !latest.reply;
  const suggestions = latest
    ? (latest.reply?.answer.suggestions ?? starters).filter(item => item !== latest.question)
    : [...starters, "Is he open to internships?"];

  useEffect(() => {
    const area = scrollArea.current;
    if (!area) return;
    const lastTurn = area.querySelector('[role="log"]')?.lastElementChild;
    // Let the browser clamp short turns to the bottom. Keep the start of long
    // replies visible on small screens even when all suggestions won't fit.
    area.scrollTop = lastTurn
      ? area.scrollTop + lastTurn.getBoundingClientRect().top - area.getBoundingClientRect().top - 12
      : 0;
  }, [turns]);

  function openChat() {
    assistant.current ??= loadAssistant();
    dialog.current?.showModal();
    if (window.matchMedia("(pointer: fine)").matches) input.current?.focus();
  }

  async function ask(text: string) {
    const question = text.trim();
    if (pending || !question || !assistant.current) return;
    const history = turns.slice(-19);
    setTurns([...history, { question }]);
    if (window.matchMedia("(pointer: fine)").matches) input.current?.focus();
    const answer = await assistant.current;
    const reply = answer(question, latest?.reply?.project);
    setTurns([...history, { question, reply }]);
  }

  return (
    <>
      <button type="button" className={styles.trigger} aria-haspopup="dialog" aria-controls="ronan-chat" onClick={openChat}>
        <Sprout /> Ask AI
      </button>
      <dialog
        id="ronan-chat"
        ref={dialog}
        className={styles.dialog}
        aria-labelledby="chat-title"
        aria-describedby="chat-intro"
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      >
        <div className={styles.panel}>
          <div className={styles.heading}>
            <Sprout />
            <h2 id="chat-title">Ask about Ronan</h2>
            <button type="button" aria-label="Close chat" onClick={() => dialog.current?.close()}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="m5 5 14 14M19 5 5 19" /></svg>
            </button>
          </div>
          <div className={styles.conversation} ref={scrollArea}>
            <div className={styles.welcome}>
              <Image src="/images/developer.png" width={96} height={96} sizes="(max-width: 767px) 296px, 346px" alt="" />
              <p id="chat-intro">Hi! I’m Ronan’s AI assistant. I answer questions using only his portfolio.</p>
            </div>
            <div role="log" aria-label="Chat history" aria-live="polite" aria-relevant="additions text">
              {turns.map(({ question, reply }, index) => {
                const link = reply?.answer.link;
                return (
                  <div className={styles.turn} key={index + question}>
                    <p className={styles.question}><span className="sr-only">You asked </span>{question}</p>
                    {reply ? (
                      <div className={styles.answer}>
                        <p><span className="sr-only">Assistant response. </span>{reply.answer.text}</p>
                        {link && <a
                          href={link.href}
                          {...(link.href.startsWith("https:") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          download={link.href.endsWith(".pdf") ? "Ronan_Antoque_Resume.pdf" : undefined}
                          onClick={() => { if (link.href.startsWith("#")) dialog.current?.close(); }}
                        >{link.label}<span aria-hidden="true"> ↗</span></a>}
                      </div>
                    ) : <p>Checking Ronan’s portfolio…</p>}
                  </div>
                );
              })}
            </div>
            {!pending && <div className={styles.suggestions}>
              {suggestions.map(question => (
                <button type="button" key={question} onClick={() => ask(question)}>
                  {question}<span aria-hidden="true">→</span>
                </button>
              ))}
            </div>}
          </div>
          <form className={styles.composer} aria-label="Ask the portfolio assistant" onSubmit={event => {
            event.preventDefault();
            const field = input.current;
            if (field && !pending && field.value.trim()) {
              void ask(field.value);
              field.value = "";
            }
          }}>
            <div>
              <input ref={input} type="text" maxLength={280} aria-label="Question about Ronan" autoComplete="off" placeholder="Ask about Ronan…" enterKeyHint="send" />
              <button type="submit" disabled={pending} aria-label="Send question">
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21V4m-8 8 8-8 8 8" /></svg>
              </button>
            </div>
            <div className={styles.note}>
              <span>Questions stay in this tab.</span>
              {latest && <button type="button" disabled={pending} onClick={() => { setTurns([]); input.current?.focus(); }}>Clear chat</button>}
            </div>
          </form>
        </div>
      </dialog>
    </>
  );
}
