import Image from "next/image";
import { projects } from "@/lib/projects";
import { ContactForm } from "./ContactForm";
import { Icon } from "./Icon";
import { MusicControl } from "./MusicControl";
import { NeuralGarden } from "./NeuralGarden";
import { SurfScene } from "./SurfScene";
import { UcLogo3D } from "./UcLogo3D";

export function Header() {
  return <header id="top" className="site-header wrap"><a className="wordmark" href="#top">Ronan Antoque</a><nav aria-label="Main navigation">{["Work", "About", "Toolkit", "Contact"].map(label => <a key={label} href={`#${label.toLowerCase()}`}>{label}</a>)}</nav></header>;
}

export function Hero() {
  return <section className="hero wrap" aria-labelledby="hero-title">
    <div className="hero-copy"><h1 id="hero-title">AI engineer.</h1><p className="hero-intro">I’m Ronan Antoque, a developer from Cebu. I build secure web and mobile apps and explore how AI can make them more useful.</p>
      <div className="hero-actions"><a className="button primary" href="#work">View selected work</a><a className="button resume" href="/ronan-antoque-resume.pdf" download="Ronan_Antoque_Resume.pdf"><Icon name="download" />Download résumé</a><a className="text-action" href="#contact">Get in touch</a></div>
      <p className="location muted">Cebu, Philippines · Open to internships</p>
    </div>
    <figure className="developer-card"><Image src="/images/developer.png" width={1024} height={1024} alt="Illustrated developer working at a laptop" preload sizes="(max-width: 767px) 296px, 346px" /><figcaption>Curious by nature. Builder by choice.</figcaption></figure>
  </section>;
}

export function Curiosity() {
  return <section className="curiosity wrap" id="garden" aria-labelledby="garden-title"><div className="garden-row"><div data-scroll-reveal="copy"><h2 id="garden-title">Rooted in<br className="desktop-break" /> curiosity.</h2><p className="muted">A living sketch of curiosity where organic forms meet connected ideas.</p></div><NeuralGarden /></div><SurfScene /><MusicControl /></section>;
}

export function Work() {
  return <section id="work" className="work wrap" aria-labelledby="work-title"><div className="section-intro" data-scroll-reveal="copy"><h2 id="work-title">Selected work</h2><p className="muted">Useful tools, thoughtful interfaces, and ideas worth exploring.</p></div><div className="projects">{projects.map((project, index) => <article className={`project project-${index}`} key={project.name} aria-labelledby={`project-${index}-title`}>
    <a className="project-image" href={project.image} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} screenshot`}><Image src={project.image} width={project.width} height={project.height} alt={project.alt} loading="lazy" data-scroll-reveal="preview" sizes="(max-width: 767px) calc(100vw - 72px), 516px" /></a>
    <div className="project-copy"><h3 id={`project-${index}-title`}>{project.name}</h3><p className="project-description">{project.description}</p>{project.role && <p className="project-role">{project.role}</p>}<p className="muted project-detail">{project.detail}</p><p className="project-tools muted">{project.tools}</p>{project.links.length > 0 && <div className="project-links">{project.links.map(link => <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>)}</div>}</div>
  </article>)}</div></section>;
}

export function About() {
  return <section id="about" className="about" aria-labelledby="about-title"><div className="wrap about-grid"><div><h2 id="about-title" data-scroll-reveal="copy">A curious mind. A<br className="desktop-break" /> human approach.</h2><p className="about-tagline">Vintage soul. Ocean heart. Curious mind.</p><div className="education"><UcLogo3D /><div><p>University of Cebu</p><p>BS in Information Technology</p><small>In progress</small></div></div></div><div className="about-copy" data-scroll-reveal="copy"><p>My path started with web development and grew through interface design and a team capstone. Now, I’m learning how to bring AI into useful software.</p><p>I enjoy figuring out how things work, designing interfaces people can understand, and learning by building. Away from the screen, I’m drawn to nature, the sea, Afrobeats, and reggae.</p><a href="#contact">Let’s make something useful</a></div></div></section>;
}

export function Contact() {
  return <section id="contact" className="contact" aria-labelledby="contact-title"><div className="wrap contact-grid"><div data-scroll-reveal="copy"><h2 id="contact-title">Have an idea?</h2><p className="contact-intro">I’m open to internships, collaborations, and conversations with fellow developers. Tell me what you’re working on.</p><ul className="social-links"><li><a href="mailto:ronanantoque0@gmail.com"><Icon name="mail" />ronanantoque0@gmail.com</a></li><li><a href="https://github.com/NnaroTaruo" target="_blank" rel="noopener noreferrer"><Icon name="github" />GitHub / NnaroTaruo</a></li><li><a href="https://www.linkedin.com/in/ronan-antoque-141a32377/" target="_blank" rel="noopener noreferrer"><Icon name="linkedin" />LinkedIn</a></li><li><a href="https://www.facebook.com/ronan.antoque" target="_blank" rel="noopener noreferrer"><Icon name="facebook" />Facebook</a></li></ul></div><ContactForm formId={process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID?.trim()} /></div></section>;
}

export function Footer() {
  return <footer className="footer"><div className="wrap"><p className="footer-name" data-scroll-reveal="copy">Ronan Antoque</p><div className="footer-bottom"><p className="muted">Made with curiosity, purpose, and a little island rhythm.<br />Design and Developed by Ronan Antoque<br />© 2024 - 2026 Ronan Antoque. All rights reserved.</p><a href="#top">Back to top</a></div></div></footer>;
}
