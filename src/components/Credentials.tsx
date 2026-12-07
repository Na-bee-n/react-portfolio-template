import React from "react";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import "../assets/styles/Credentials.scss";

const credentials = [
  {
    name: "AWS Certified Solutions Architect – Associate",
    organization: "Amazon Web Services",
    date: "Aug 2026",
    url: "https://cp.certmetrics.com/amazon/en/public/verify/credential/0d15f7418fa54701b889fcc46247c38a",
  },
  {
    name: "Model Context Protocol – Advanced Topics",
    organization: "Anthropic",
    date: "Mar 2026",
    url: "https://drive.google.com/file/d/1kR6-jIwg6tbEpT3XNI5HG9RvCDXuMNf8/view",
  },
  {
    name: "Machine Learning Foundations: Linear Algebra",
    organization: "LinkedIn Learning",
    date: "Jan 2023",
    url: "https://drive.google.com/file/d/1yKO7WHocIB4UicxhDlDqkkPNAGiucIS8/view",
  },
  {
    name: "Data Manipulation with Pandas",
    organization: "DataCamp",
    date: "Jul 2023",
    url: "https://drive.google.com/file/d/1nveNmNVj4Xd4z_UQxW-sKCslIp7P9SFo/view",
  },
];

function Credentials() {
  return (
    <section className="section credentials-section" id="credentials">
      <div className="section-heading">
        <p className="eyebrow">EDUCATION & CONTINUOUS LEARNING</p>
        <h2>Credentials</h2>
        <p className="section-lead">
          A foundation in computer engineering, with ongoing development in AI and cloud technologies.
        </p>
      </div>
      <div className="credentials-layout">
        <article className="education-card">
          <p className="eyebrow">EDUCATION</p>
          <h3>Bachelor in Computer Engineering</h3>
          <p className="credential-organization">Tribhuvan University · Institute of Engineering, Thapathali Campus</p>
          <p className="education-meta">Kathmandu, Nepal <span>·</span> Jul 2025 </p>
          <div className="coursework">
            <h4>Relevant coursework</h4>
            <p>Artificial Intelligence, Machine Learning & Deep Learning, Data Mining, Data Structures & Algorithms, Database Systems, Operating Systems, Computer Networks, Software Engineering.</p>
          </div>
        </article>
        <div className="credential-list">
          {credentials.map((credential) => (
            <article className="credential-card" key={credential.name}>
              <div>
                <p className="credential-date">{credential.date}</p>
                <h3>{credential.name}</h3>
                <p className="credential-organization">{credential.organization}</p>
              </div>
              {credential.url && (
                <a href={credential.url} target="_blank" rel="noreferrer" aria-label={`Verify ${credential.name}`}>
                  <ArrowOutwardIcon />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
      <article className="leadership-card">
        <span className="leadership-mark">+</span>
        <div>
          <p className="eyebrow">LEADERSHIP & PROFESSIONAL DEVELOPMENT · OCT–DEC 2026</p>
          <h3>Aspire Leaders Program</h3>
          <p className="credential-organization">Aspire Institute</p>
          <p className="leadership-description">
            Completed a program focused on leadership development, personal growth, critical thinking,
            and collaborative problem-solving.
          </p>
          <a
            className="leadership-link"
            href="https://drive.google.com/file/d/1BKixMf5nq8GLQaHM9OQfUvjHZxSirHYR/view?usp=drive_link"
            target="_blank"
            rel="noreferrer"
          >
            View certificate <ArrowOutwardIcon />
          </a>
        </div>
      </article>
    </section>
  );
}

export default Credentials;
