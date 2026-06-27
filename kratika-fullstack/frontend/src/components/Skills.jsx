import React from "react";
import { skills } from "../data";

const groups = [
  { title: "Frontend", items: skills.frontend },
  { title: "Backend", items: skills.backend },
  { title: "Database", items: skills.database },
  { title: "Tools", items: skills.tools },
  { title: "Soft Skills", items: skills.soft },
];

export default function Skills() {
  return (
    <section id="skills" className="section section--tint">
      <div className="section__head">
        <p className="eyebrow">Skills</p>
        <h2>What I work with</h2>
      </div>
      <div className="skills__grid">
        {groups.map((g) => (
          <div className="skill-card" key={g.title}>
            <h3>{g.title}</h3>
            <div className="skill-card__chips">
              {g.items.map((item) => (
                <span className="chip" key={item}>{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
