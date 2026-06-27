import React, { useState } from "react";
import { profile } from "../data";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api/contact";

const initialForm = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section section--tint">
      <div className="section__head">
        <p className="eyebrow">Contact</p>
        <h2>Let's work together</h2>
      </div>
      <div className="contact__grid">
        <div className="contact__info">
          <p>
            I'm actively looking for full-time SDE / full-stack roles. Feel free to reach out
            directly or send a message using the form.
          </p>
          <ul className="contact__list">
            <li><strong>Email</strong><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><strong>Phone</strong><a href={`tel:${profile.phone}`}>{profile.phone}</a></li>
            <li><strong>Location</strong><span>{profile.location}</span></li>
          </ul>
        </div>

        <form className="contact__form" onSubmit={handleSubmit}>
          <div className="form__row">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" required value={form.name} onChange={handleChange} placeholder="Your full name" />
          </div>
          <div className="form__row">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" name="email" required value={form.email} onChange={handleChange} placeholder="you@example.com" />
          </div>
          <div className="form__row">
            <label htmlFor="subject">Subject</label>
            <input id="subject" name="subject" required value={form.subject} onChange={handleChange} placeholder="Job opportunity" />
          </div>
          <div className="form__row">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" required rows={5} value={form.message} onChange={handleChange} placeholder="Write your message..." />
          </div>

          <button className="btn btn--primary" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>

          {status === "success" && <p className="form__status form__status--ok">Message sent. Thank you!</p>}
          {status === "error" && <p className="form__status form__status--error">Something went wrong. Please email me directly.</p>}
        </form>
      </div>
    </section>
  );
}
