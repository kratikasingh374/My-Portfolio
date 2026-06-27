import React from "react";
import { education } from "../data";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="section__head">
        <p className="eyebrow">Education</p>
        <h2>Academic background</h2>
      </div>
      <div className="edu-card">
        <div className="edu-card__badge">🎓</div>
        <div>
          <h3>{education.degree}</h3>
          <p className="edu-card__institute">{education.institute}</p>
          <div className="edu-card__meta">
            <span>{education.period}</span>
            <span aria-hidden="true">•</span>
            <span>CGPA: {education.cgpa}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
