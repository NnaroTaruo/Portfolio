"use client";

import { useState } from "react";

const tools = [
  { name: "PHP", icon: "php", description: "Server-side code for SecureVault, from account actions to the web application behind the interface.", href: "#project-0-title", link: "See SecureVault" },
  { name: "JavaScript", icon: "javascript", description: "Browser interactions and encryption with the Web Crypto API in SecureVault.", href: "#project-0-title", link: "See SecureVault" },
  { name: "Python", icon: "python", description: "I used Python to build Alon, the assistant on this site. It understands follow-up questions and finds answers from my portfolio right in your browser.", href: "#certification", link: "See my AI certification" },
  { name: "Tailwind CSS", mark: "CSS", description: "Utility classes for styling interfaces in SecureVault and CampusMart.", href: "#work", link: "Explore the projects" },
  { name: "MySQL", mark: "SQL", description: "The database behind SecureVault, working alongside its PHP application.", href: "#project-0-title", link: "See SecureVault" },
  { name: "Figma", icon: "figma", description: "Planning layouts and turning interface ideas into designs before building." },
  { name: "Framer", icon: "framer", description: "The tool behind the first version of this portfolio.", href: "https://ronanantoque.framer.website/", link: "Visit the original portfolio" },
  { name: "GitHub", icon: "github", description: "Keeping project code in one place and sharing what I build.", href: "https://github.com/NnaroTaruo", link: "Browse my code" },
];

export function Toolkit() {
  const [selected, setSelected] = useState("JavaScript");
  const tool = tools.find(item => item.name === selected)!;

  return (
    <section id="toolkit" className="toolkit wrap" aria-labelledby="toolkit-title">
      <div className="toolkit-heading" data-scroll-reveal="copy">
        <h2 id="toolkit-title">My kit.<br />Still growing.</h2>
        <p className="muted">A mix of code, design, and curiosity.<br />Pick a tool to see how I use it.</p>
      </div>
      <div className="toolkit-workbench" data-scroll-reveal="toolkit">
        <div className="tool-rack">
          <h3 id="tool-rack-title">Tools I’ve used</h3>
          <ul className="tool-picks" aria-labelledby="tool-rack-title">
            {tools.map((item, index) => (
              <li key={item.name} style={{ animationDelay: `${index * 25}ms` }}>
                <button type="button" aria-pressed={selected === item.name} aria-controls="tool-note" onClick={() => setSelected(item.name)}>
                  <span>{item.name}</span>
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <article id="tool-note" className="tool-note" aria-labelledby="tool-note-title" aria-live="polite" aria-atomic="true">
          <div className="tool-note-sheet" key={tool.name}>
            <div className="tool-note-top">
              <h3 id="tool-note-title">{tool.name}</h3>
              {tool.icon ? <span className="tool-stamp" aria-hidden="true" style={{ maskImage: `url('/images/icons/${tool.icon}.svg')` }} /> : <span className="tool-lettermark" aria-hidden="true">{tool.mark}</span>}
            </div>
            <p>{tool.description}</p>
            {tool.href && <a href={tool.href} {...(tool.href.startsWith("https:") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{tool.link}<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M4 12h15m-6-6 6 6-6 6" /></svg></a>}
          </div>
        </article>
      </div>
      <div className="toolkit-learning">
        <h3 id="learning-title">Learning next</h3>
        <ul aria-labelledby="learning-title">{["C# and .NET", "MongoDB", "React", "TypeScript", "AI application development"].map(item => <li key={item}>{item}</li>)}</ul>
      </div>
    </section>
  );
}
