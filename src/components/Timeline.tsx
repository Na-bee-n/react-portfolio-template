import React from "react";
import "../assets/styles/Timeline.scss";

const roles = [
  {
    role: "Associate AI Engineer",
    company: "Asterdio Inc.",
    location: "Lalitpur, Nepal",
    dates: "Oct 2025 – Apr 2026",
    description:
      "Contributed to AI-powered applications and backend workflows for real-world business use cases.",
    work: [
      {
        title: "Meromoto Car Valuation System",
        detail:
          "Built a vehicle data collection pipeline with web scraping and embedding-based similarity search to find comparable listings and estimate fair market prices in Nepal.",
      },
      {
        title: "Auto24 / Bproperty Translation Module",
        detail:
          "Developed an LLM workflow that translates administrator-created blog content into five languages while preserving context, integrated into the administration workflow.",
      },
      {
        title: "AsterQ",
        detail:
          "Contributed to a conversational database assistant with clarification handling, controlled SQL execution, persistent conversation context, and server-sent event streaming.",
      },
    ],
  },
  {
    role: "AI Intern",
    company: "Asterdio Inc.",
    location: "Lalitpur, Nepal",
    dates: "Jul 2025 – Sep 2025",
    description:
      "Designed an end-to-end conversational question-answering agent exposed through REST APIs using FastAPI. Reviewed contemporary AI research and worked in Agile sprints using Git, GitHub, and Docker.",
  },
  {
    role: "Cloud Apprentice",
    company: "TekBay Digital Solutions Pvt. Ltd.",
    location: "Lalitpur, Nepal",
    dates: "May 2026 – Jul 2026",
    description:
      "Completed a two-month cloud apprenticeship focused on AWS Certified Solutions Architect – Associate preparation, including practical labs on cloud architecture and AWS services.",
  },
];

function Timeline() {
  return (
    <section className="section experience-section" id="experience">
      <div className="section-heading">
        <p className="eyebrow">WHERE I’VE CONTRIBUTED</p>
        <h2>Experience</h2>
        <p className="section-lead">
          Working across applied AI, language models, and cloud fundamentals.
        </p>
      </div>
      <div className="experience-list">
        {roles.map((item) => (
          <article className="experience-card" key={`${item.company}-${item.role}`}>
            <div className="experience-marker" aria-hidden="true"><span /></div>
            <div className="experience-content">
              <div className="experience-topline">
                <div>
                  <h3>{item.role}</h3>
                  <p className="experience-company">{item.company} <span>·</span> {item.location}</p>
                </div>
                <span className="experience-date">{item.dates}</span>
              </div>
              <p className="experience-summary">{item.description}</p>
              {item.work && (
                <div className="experience-projects">
                  {item.work.map((project) => (
                    <div className="experience-project" key={project.title}>
                      <h4>{project.title}</h4>
                      <p>{project.detail}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Timeline;
