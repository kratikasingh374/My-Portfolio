import React from "react";
import { about } from "../data";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section__head">
        <p className="eyebrow">About</p>
        <h2>A quick introduction</h2>
      </div>
      <div className="about__grid">
        <p className="about__text">{about}</p>
        <ul className="about__highlights">
          <li><strong>Final year</strong> B.Tech CSE student, graduating 2026</li>
          <li><strong>Full-stack</strong> exposure across React.js and Spring Boot</li>
          <li><strong>Internship-tested</strong> in real API and database work</li>
          <li><strong>Strong communicator</strong> with a sales &amp; client-facing edge</li>
        </ul>
      </div>
    </section>
  );
}
