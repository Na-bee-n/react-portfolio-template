import React from "react";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

function Footer() {
  return (
    <footer className="site-footer">
      <a className="footer-brand" href="#about">NS<span></span></a>
      <p>Designed and built by Nabin Shrestha <span>·</span> Kathmandu, Nepal</p>
      <div className="footer-socials">
        <a href="https://github.com/Na-bee-n" target="_blank" rel="noreferrer" aria-label="GitHub">
          <GitHubIcon />
        </a>
        <a href="https://www.linkedin.com/in/nabinshrestha2002" target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <LinkedInIcon />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
