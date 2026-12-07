import React from "react";
import "../assets/styles/Expertise.scss";

const skillGroups = [
  {
    name: "AI & Machine Learning",
    skills: ["LLMs", "NLP", "RAG", "Prompt engineering", "AI agents", "Deep learning"],
  },
  {
    name: "Frameworks & Libraries",
    skills: ["LangChain", "LangGraph", "DeepAgents", "FastMCP", "FastAPI", "PyTorch", "scikit-learn", "Pandas", "Matplotlib", "Seaborn"],
  },
  {
    name: "Data & Search",
    skills: ["PostgreSQL", "Qdrant", "Embeddings", "Vector similarity search"],
  },
  {
    name: "Cloud & Engineering",
    skills: ["AWS", "Docker", "Git", "GitHub", "LangSmith", "REST APIs", "Agile"],
  },
  {
    name: "Programming",
    skills: ["Python"],
  },
];

function Expertise() {
  return (
    <section className="section skills-section" id="skills">
      <div className="section-heading">
        <p className="eyebrow">TOOLS OF THE TRADE</p>
        <h2>Skills & technologies</h2>
        <p className="section-lead">
          A practical toolkit for building AI features, backend services, and data-informed applications.
        </p>
      </div>
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article className="skill-card" key={group.name}>
            <h3>{group.name}</h3>
            <div className="skill-tags">
              {group.skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Expertise;
