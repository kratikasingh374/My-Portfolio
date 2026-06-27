import React from "react";
import { profile } from "../data";

const stats = [
  { value: "7.4", label: "CGPA / 10" },
  { value: "2", label: "Internships" },
  { value: "3", label: "Projects shipped" },
];

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__inner">
        <div className="hero__text">
          <p className="eyebrow">Computer Science Engineer · Open to opportunities</p>
          <h1>
            Hello, I'm <span className="gradient-text">{profile.name}</span>
          </h1>
          <p className="hero__tagline">{profile.tagline}</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#contact">Hire Me</a>
            {/* <a className="btn btn--ghost" href={profile.resumeFile} download>
              Download Resume
            </a> */}
            <a className="btn btn--text" href="#projects">View Projects →</a>
          </div>
          <div className="hero__meta">
            <span>{profile.location}</span>
            <span aria-hidden="true">•</span>
            <span>{profile.email}</span>
          </div>
        </div>

        <div className="hero__panel">
          <div className="hero__card">
            <div className="hero__card-head">
              <span className="hero__card-dot" />
              <span className="hero__card-dot" />
              <span className="hero__card-dot" />
              <span className="hero__card-title">profile.json</span>
            </div>
            <pre className="hero__code">
{`{
  "name": "Kratika Singh",
  "role": "CSE Graduate",
  "techstack": ["React", "Spring Boot", "MySQL"],
  "looking_for": "Full Stack / SDE Role"
}`}
            </pre>
          </div>
          <div className="hero__stats">
            {stats.map((s) => (
              <div className="stat-card" key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
