"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createAssistant, type Assistant, type Reply } from "@/lib/ask-ronan";
import { badgeQuestion, starters, tourQuestion } from "@/lib/chat-answers";
import { profile } from "@/lib/profile";
import { projects } from "@/lib/projects";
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

function Alon() {
  return (
    <svg className={styles.alon} viewBox="0 0 104 96" fill="none" stroke="var(--ground)" strokeWidth="3" strokeLinejoin="round" aria-hidden="true">
      <path d="M52 24V11" />
      <circle cx="52" cy="8" r="5" fill="var(--gold)" />
      <path d="M13 55C13 3 91 3 91 55" strokeWidth="9" />
      <path d="M13 55C13 3 91 3 91 55" stroke="var(--leaf)" strokeWidth="3" />
      <rect x="15" y="28" width="74" height="51" rx="24" fill="#f9efce" />
      <rect x="23" y="36" width="58" height="35" rx="17" fill="var(--ground)" />
      <g fill="var(--coral)">
        <rect x="6" y="43" width="14" height="26" rx="6" />
        <rect x="84" y="43" width="14" height="26" rx="6" />
      </g>
      <g stroke="var(--gold)" strokeLinecap="round" strokeWidth="5" className={styles.eyes}>
        <path d="M39 48v7m26-7v7" />
      </g>
      <path d="M47 59q5 6 10 0" stroke="var(--cream)" strokeLinecap="round" />
      <path d="M8 79q11-8 22 0t22 0t22 0t22 0v6q-11-8-22 0t-22 0t-22 0t-22 0Z" fill="var(--leaf)" strokeWidth="2" />
      <path d="M24 91q6-3 14 0t15 0t16 0" strokeLinecap="round" />
    </svg>
  );
}

type Turn = { question: string; reply?: Reply };

export function PortfolioChat() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const scrollArea = useRef<HTMLDivElement>(null);
  const assistant = useRef<Assistant | null>(null);
  const [turns, setTurns] = useState<Turn[]>([]);
  const latest = turns.at(-1);
  const pending = !!latest && !latest.reply;
  const suggestions = latest
    ? (latest.reply?.answer.suggestions ?? starters).filter(item => item !== latest.question)
    : [tourQuestion, badgeQuestion, starters[0], starters[1]];

  useEffect(() => () => assistant.current?.dispose(), []);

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
    assistant.current ??= createAssistant();
    dialog.current?.showModal();
    if (window.matchMedia("(pointer: fine)").matches) input.current?.focus();
  }

  async function ask(text: string) {
    const question = text.trim();
    if (pending || !question || !assistant.current) return;
    const history = turns.slice(-19);
    setTurns([...history, { question }]);
    if (window.matchMedia("(pointer: fine)").matches) input.current?.focus();
    const reply = await assistant.current.ask(question, latest?.reply?.context ?? "");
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
              <Alon />
              <p id="chat-intro"><strong>Kumusta! I’m Alon.</strong>I’m Ronan’s AI guide. I answer questions using only his portfolio.</p>
            </div>
            <div role="log" aria-label="Chat history" aria-live="polite" aria-relevant="additions text">
              {turns.map(({ question, reply }, index) => {
                const link = reply?.answer.link;
                const visual = reply?.answer.visual;
                const preview = typeof visual === "number" ? projects[visual] : null;
                return (
                  <div className={styles.turn} key={index + question}>
                    <p className={styles.question}><span className="sr-only">You asked </span>{question}</p>
                    {reply ? (
                      <div className={styles.answer}>
                        <div className={styles.speaker}><Alon /> Alon</div>
                        <p>{reply.answer.text}</p>
                        {reply.answer.comparison?.map(id => {
                          const project = projects[id];
                          return (
                            <button key={project.name} className={styles.compare} type="button" disabled={pending} onClick={() => ask(project.name)}>
                              <Image src={project.image} width={100} height={56} sizes="84px" alt="" />
                              <span>
                                <strong>{project.name}</strong>
                                {project.purpose}<br />
                                {project.tools.split(" · ").slice(0, 2).join(" · ")}
                              </span>
                              <span aria-hidden="true">→</span>
                            </button>
                          );
                        })}
                        {link && <a
                          className={visual !== undefined ? styles.preview : undefined}
                          href={link.href}
                          {...(link.href.startsWith("https:") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          download={link.href.endsWith(".pdf") ? "Ronan_Antoque_Resume.pdf" : undefined}
                          onClick={() => { if (link.href.startsWith("#")) dialog.current?.close(); }}
                        >
                          {visual === "badge" && <span className={styles.badge}><Image src={profile.credential.image} width={552} height={276} unoptimized alt="" /></span>}
                          {preview && <Image src={preview.image} width={100} height={56} sizes="100px" alt="" />}
                          <span>{link.label}<span aria-hidden="true"> ↗</span></span>
                        </a>}
                      </div>
                    ) : <p className={styles.thinking}><span aria-hidden="true"><i /><i /><i /></span>Alon is checking the portfolio…</p>}
                  </div>
                );
              })}
            </div>
            {!pending && suggestions.length > 0 && <div className={styles.suggestions}>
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
              <input ref={input} type="text" maxLength={280} aria-label="Question about Ronan" autoComplete="off" placeholder="Ask Alon about Ronan…" enterKeyHint="send" />
              <button type="submit" disabled={pending} aria-label="Send question">
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21V4m-8 8 8-8 8 8" /></svg>
              </button>
            </div>
            <div className={styles.note}>
              <span>{latest?.reply?.basic ? "Basic mode. Try the suggestions." : "Questions stay in this tab."}</span>
              {latest && <button type="button" disabled={pending} onClick={() => { setTurns([]); input.current?.focus(); }}>Clear chat</button>}
            </div>
          </form>
        </div>
      </dialog>
    </>
  );
}
