import React from "react";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import "../assets/styles/Main.scss";
import portrait from "../assets/images/nnnn.jpg";

function Main() {
  return (
    <>
      <section className="hero-section" id="about">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> AI ENGINEER · KATHMANDU, NEPAL</p>
          <h1>Exploring AI. <span>Building what’s useful.</span></h1>
          <p className="hero-summary">
            I’m Nabin Shrestha, a Computer Engineering graduate curious about AI methodologies and
            algorithms—from language and deep-learning research to LLM-based systems. I explore how
            these ideas work, then apply them to build practical, reliable applications.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowOutwardIcon /></a>
            <a className="button button-secondary" href="mailto:shresthanabin798@gmail.com">Get in touch</a>
          </div>
          <div className="hero-socials" aria-label="Social profiles">
            <a href="https://github.com/Na-bee-n" target="_blank" rel="noreferrer" aria-label="GitHub">
              <GitHubIcon />
            </a>
            <a href="https://www.linkedin.com/in/nabinshrestha2002" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <span>Kathmandu, Nepal</span>
          </div>
        </div>
        <div className="hero-portrait">
          <div className="portrait-frame">
            <img src={portrait} alt="Nabin Shrestha" />
          </div>
          <div className="portrait-note"><span></span> Curious by nature. Practical by design.</div>
        </div>
      </section>

      <section className="intro-strip" aria-label="Professional focus">
        <div><strong>AI / ML</strong><span>Applied intelligence</span></div>
        <div><strong>LLMs</strong><span>Agents & RAG workflows</span></div>
        <div><strong>Backend</strong><span>APIs & data systems</span></div>
        <div><strong>AWS</strong><span>Solutions Architect – Associate</span></div>
      </section>
    </>
  );
}

export default Main;
