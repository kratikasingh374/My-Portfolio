import React from "react";
import { projects } from "../data";

export default function Projects() {
  return (
    <section id="projects" className="section section--tint">
      <div className="section__head">
        <p className="eyebrow">Projects</p>
        <h2>Things I've built</h2>
      </div>
      <div className="projects__grid">
        {projects.map((p) => (
          <article className="project-card" key={p.title}>
            <div className="project-card__glow" aria-hidden="true" />
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <div className="project-card__tech">
              {p.tech.map((t) => <span key={t}>{t}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
