import React from "react";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import contextAware from "../assets/images/context_aware.png";
import boneAge from "../assets/images/ai_bone_age.png";
import "../assets/styles/Project.scss";

const projects = [
  {
    number: "01",
    category: "NLP · GRADUATION PROJECT",
    title: "Nepali Context-Aware Spell Correction",
    description:
      "A context-based spelling correction approach for Nepali homophones. I organized around 16,000 confusing-word entries into confusion sets and expanded the training corpus to approximately 16 million sentences.",
    highlights: [
      "Compared Word2Vec-based and transformer methods",
      "Fine-tuned NepBERTa for contextual correction",
      "Improved from a 78% baseline to 81.2% test accuracy on frequent confusion words",
      "60.27% test accuracy on less frequent words",
    ],
    image: contextAware,
    imageAlt: "Visual for the Nepali context-aware spell correction project",
    link: "https://github.com/Na-bee-n/Nepali-Context-Aware-Spelling-Tool",
    linkLabel: "View project on GitHub",
    reportLink: "https://drive.google.com/file/d/1FP_g-F34oWMDq732r0jLM_pqCDVHNv3i/view?usp=drive_link",
  },
  {
    number: "02",
    category: "DEEP LEARNING · COMPUTER VISION",
    title: "AI-Based Bone Age Prediction",
    description:
      "Explored a two-stage deep-learning approach for bone-age estimation without manual annotations, combining attention-guided bone-region identification with feature learning.",
    highlights: [
      "Improved InceptionV3 with CBAM to identify relevant regions",
      "ResNet50 feature learning for carpal, metacarpal, and phalanx regions",
      "Combined extracted bone features with gender information",
      "Found improved prediction when carpal and metacarpal features were combined",
    ],
    image: boneAge,
    imageAlt: "Visual for the AI-based bone age prediction project",
    link: "https://huggingface.co/spaces/Nabeen/Ai_bone_age_prediction/tree/main",
    linkLabel: "View project on Hugging Face",
    reportLink: "https://drive.google.com/file/d/16Zt9FD7ZAY4AiVzmsLECYWbo_Wc7P2bV/view?usp=drive_link",
  },
];

function Project() {
  return (
    <section className="section projects-section" id="projects">
      <div className="section-heading">
        <p className="eyebrow">SELECTED ACADEMIC WORK</p>
        <h2>Projects with purpose</h2>
        <p className="section-lead">
          Research-led projects exploring language technology and applied deep learning.
        </p>
      </div>
      <div className="projects-list">
        {projects.map((project) => (
          <article className="portfolio-project" key={project.number}>
            <div className="project-visual">
              <img src={project.image} alt={project.imageAlt} />
              <span className="project-number">{project.number}</span>
            </div>
            <div className="project-copy">
              <p className="eyebrow">{project.category}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <ul>
                {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
              <div className="project-links">
                <a className="text-link" href={project.link} target="_blank" rel="noreferrer">
                  {project.linkLabel} <ArrowOutwardIcon />
                </a>
                <a className="text-link" href={project.reportLink} target="_blank" rel="noreferrer">
                  Read full report <ArrowOutwardIcon />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Project;
