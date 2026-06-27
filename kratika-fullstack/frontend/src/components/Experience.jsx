import React from "react";
import { experience } from "../data";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section__head">
        <p className="eyebrow">Experience</p>
        <h2>Where I've worked</h2>
      </div>
      <ol className="timeline">
        {experience.map((job) => (
          <li className="timeline__item" key={job.company}>
            <div className="timeline__marker">{String(job.indx).padStart(2, "0")}</div>
            <div className="timeline__content">
              <div className="timeline__top">
                <h3>{job.role}</h3>
                <span className="timeline__period">{job.period}</span>
              </div>
              <p className="timeline__company">{job.company}</p>
              <ul>
                {job.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
