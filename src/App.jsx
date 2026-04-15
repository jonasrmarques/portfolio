import React, { useEffect, useRef, useState } from "react";
import neuralLinkGif from "./assets/neural_link.gif";
import GlitchLoader from "./components/GlitchLoader.jsx";

const LINKEDIN_URL = "https://www.linkedin.com/in/jonas-rafael-marques";
const GITHUB_URL = "https://github.com/jonasrmarques";

function IconLinkedIn() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function IconGitHub() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

export default function App() {
  const experienceRow1Ref = useRef(null);
  const experienceRow2Ref = useRef(null);
  const [exp1Visible, setExp1Visible] = useState(false);
  const [exp2Visible, setExp2Visible] = useState(false);
  const [bootDone, setBootDone] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    if (bootDone) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [bootDone]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setExp1Visible(true);
      setExp2Visible(true);
      return;
    }

    const opts = { root: null, rootMargin: "0px 0px -10% 0px", threshold: 0.12 };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("data-exp-reveal");
        if (id === "1") setExp1Visible(true);
        if (id === "2") setExp2Visible(true);
        io.unobserve(entry.target);
      });
    }, opts);

    const n1 = experienceRow1Ref.current;
    const n2 = experienceRow2Ref.current;
    if (n1) io.observe(n1);
    if (n2) io.observe(n2);
    return () => io.disconnect();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
  }

  return (
    <div className="page">
      {!bootDone && <GlitchLoader onDone={() => setBootDone(true)} />}
      <header className="header">
        <span className="logo">JONAS_MARQUES_V1.0.4</span>
        <nav className="nav" aria-label="Principal">
          <a href="#missions">MISSION</a>
          <a href="#neural">NEURAL_LINK</a>
          <a href="#missions">ARCHIVE</a>
          <a href="#history">HISTORY</a>
        </nav>
        <div className="header-social">
          <a
            className="icon-link"
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn de Jonas Marques"
            title="LinkedIn"
          >
            <IconLinkedIn />
          </a>
          <a
            className="icon-link"
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub de Jonas Marques"
            title="GitHub"
          >
            <IconGitHub />
          </a>
        </div>
      </header>

      <main>
        <section className="hero" id="hero" aria-labelledby="hero-title">
          <div className="hero__bg" />
          <div className="hero__inner">
            <div className="hero__badge hero__prompt" aria-hidden="true">
              &gt;_
            </div>
            <h1 id="hero-title" className="hero__title">
              JONAS MARQUES
            </h1>
            <p className="hero__subtitle">DESENVOLVEDOR FULL-STACK</p>
            <blockquote className="hero__quote">
              <span className="hero__quote-bar" aria-hidden="true" />
              Entre neon e algoritmos, eu escolhi dominar ambos.
            </blockquote>
            <div className="hero__actions">
              <a className="btn btn--primary" href="#missions">
                VER PROJETOS
              </a>
              <a className="btn btn--ghost" href="#contact">
                ENTRAR EM CONTATO
              </a>
            </div>
          </div>
        </section>

        <section className="section" id="neural" aria-labelledby="neural-title">
          <h2 id="neural-title" className="section__title">
            &gt; NEURAL_LINK.EXE
          </h2>
          <div className="about__grid">
            <div className="about__frame">
              <img
                className="about__neural-gif"
                src={neuralLinkGif}
                alt="Ilustração Neural Link"
                width={480}
                height={480}
                decoding="async"
              />
            </div>
            <div className="about__content">
              <p>
                Desenvolvedor focado em <span className="hl--yellow">Python &amp; Django</span> e{" "}
                <span className="hl--cyan">JavaScript &amp; React</span>, construindo APIs resilientes e interfaces
                claras. Formado em Análise e Desenvolvimento de Sistemas pela{" "}
                <span className="hl--magenta">Estácio de Sá</span>.
              </p>
              <p>
                Experiência em times ágeis, integração com serviços em nuvem e entrega contínua com atenção a
                performance e acessibilidade.
              </p>
              <div className="skills">
                <div>
                  <div className="skill__head">
                    <span>PYTHON / DJANGO</span>
                    <span>85%</span>
                  </div>
                  <div className="skill__track">
                    <div className="skill__fill skill__fill--yellow" style={{ width: "85%" }} />
                  </div>
                </div>
                <div>
                  <div className="skill__head">
                    <span>REACT / JS</span>
                    <span>95%</span>
                  </div>
                  <div className="skill__track">
                    <div className="skill__fill skill__fill--cyan" style={{ width: "95%" }} />
                  </div>
                </div>
                <div>
                  <div className="skill__head">
                    <span>DATABASE</span>
                    <span>70%</span>
                  </div>
                  <div className="skill__track">
                    <div className="skill__fill skill__fill--magenta" style={{ width: "70%" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="missions" aria-labelledby="missions-title">
          <h2 id="missions-title" className="section__title">
            &gt; MISSIONS_ARCHIVE
          </h2>
          <div className="projects__grid">
            <article className="card">
              <div className="card__icon card__icon--yellow" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 3L4 7v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V7l-8-4z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="card__title">NaveGuard</h3>
              <p className="card__desc">
                Plataforma de monitoramento e resposta com foco em segurança de dados e fluxos em tempo real.
              </p>
              <ul className="tags">
                <li>React</li>
                <li>JavaScript</li>
                <li>Google Cloud Platform</li>
              </ul>
              <a className="card__link card__link--yellow" href="#">
                EXECUTAR PROTOCOLO &gt;
              </a>
            </article>
            <article className="card">
              <div className="card__icon card__icon--cyan" aria-hidden="true">
                <span style={{ fontFamily: "var(--font-label)", fontWeight: 700, fontSize: "1rem" }}>P</span>
              </div>
              <h3 className="card__title">Pulse</h3>
              <p className="card__desc">
                Sistema web para gestão operacional com painéis dinâmicos e backend robusto em Django.
              </p>
              <ul className="tags">
                <li>JavaScript</li>
                <li>Django</li>
                <li>PostgreSQL</li>
              </ul>
              <a className="card__link card__link--cyan" href="#">
                MODIFICAR BINÁRIO &gt;
              </a>
            </article>
          </div>
        </section>

        <section className="section experience" id="history" aria-labelledby="history-title">
          <h2 id="history-title" className="section__title section__title--center">
            SYSTEM_LOG::HISTORY
          </h2>
          <div className="timeline">
            <div className="timeline__line" aria-hidden="true" />
            <div
              ref={experienceRow1Ref}
              data-exp-reveal="1"
              className={`timeline__row timeline__row--left${exp1Visible ? " timeline__row--revealed" : ""}`}
            >
              <div className="timeline__body">
                <p className="timeline__period">[ 2024 — 2026 ]</p>
                <h3 className="timeline__company timeline__company--yellow">PROLOGIC</h3>
                <p>Desenvolvimento full-stack, APIs e integração com ambientes corporativos.</p>
              </div>
              <div className="timeline__axis">
                <span className="timeline__dot" />
              </div>
              <div className="timeline__pad" />
            </div>
            <div
              ref={experienceRow2Ref}
              data-exp-reveal="2"
              className={`timeline__row timeline__row--right${exp2Visible ? " timeline__row--revealed" : ""}`}
            >
              <div className="timeline__pad" />
              <div className="timeline__axis">
                <span className="timeline__dot" />
              </div>
              <div className="timeline__body">
                <p className="timeline__period">[ 2025 — 2026 ]</p>
                <h3 className="timeline__company timeline__company--magenta">VIRADA NO CAFÉ</h3>
                <p>Projetos web, manutenção de sistemas e suporte a operações digitais.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="education" aria-labelledby="edu-title">
          <h2 id="edu-title" className="section__title">
            &gt; UPLOAD_KNOWLEDGE
          </h2>
          <div className="edu__grid">
            <div className="edu__card">
              <strong className="edu__name--yellow">Estácio de Sá</strong>
              <span>Análise e Desenvolvimento de Sistemas</span>
              <span>Base sólida em engenharia de software e ciclo de vida de aplicações.</span>
            </div>
            <div className="edu__card">
              <strong className="edu__name--cyan">Instituto PROA</strong>
              <span>Full-Stack Developer</span>
              <span>Imersão prática em stack moderna e projetos em equipe.</span>
            </div>
            <div className="edu__card">
              <strong className="edu__name--magenta">Rede Cidadã</strong>
              <span>Comunicação Técnica</span>
              <span>Clareza na documentação e colaboração entre áreas.</span>
            </div>
          </div>
        </section>

        <section className="section" id="contact" aria-labelledby="contact-title">
          <div className="contact__box">
            <div className="contact__accent" aria-hidden="true" />
            <h2 id="contact-title" className="contact__title">
              ENVIAR TRANSMISSÃO
            </h2>
            <form className="form" onSubmit={handleSubmit}>
              <label className="form__label">
                DIGITE SEU NOME (.INPUT)
                <input name="name" type="text" autoComplete="name" placeholder="USER_NAME" />
              </label>
              <label className="form__label">
                EMAIL (.MAIL)
                <input name="email" type="email" autoComplete="email" placeholder="USER@NETWORK.COM" />
              </label>
              <label className="form__label">
                MOTIVO DO ENVIO (.MESSAGE)
                <textarea name="message" rows={4} placeholder="DIGITE A MENSAGEM AQUI" />
              </label>
              <button type="submit" className="btn btn--primary btn--full">
                ENVIAR TRANSMISSÃO
              </button>
            </form>
            <p className="contact__footer">
              <span className="contact__icons" aria-hidden="true">
                ● ●
              </span>
              CANAL SEGURO // RESPOSTA EM ATÉ 48H
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} JONAS MARQUES</span>
        <span className="footer__sep">|</span>
        <span className="footer__stable">BUILD_STABLE</span>
        <span className="footer__sep">|</span>
        <a href="#contact">CONTATO</a>
      </footer>
    </div>
  );
}
