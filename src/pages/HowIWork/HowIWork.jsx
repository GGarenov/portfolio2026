import React from "react";
import "./HowIWork.css";
import { howIWork } from "../../data/howIWork";

export default function HowIWork() {
  return (
    <section className="how section" id="how-i-work">
      <div className="container">
        <header className="how-header">
          <p className="text-label">How I work</p>
          <h2 className="how-title">What I bring to a team</h2>
        </header>

        <div className="how-grid">
          {howIWork.map(({ icon: Icon, title, description, evidence }) => (
            <article key={title} className="how-card card border-shadow">
              <div className="how-icon-wrapper">
                <Icon className="how-icon" aria-hidden="true" />
              </div>
              <h3 className="how-title-card">{title}</h3>
              <p className="how-description">{description}</p>
              <p className="how-evidence">
                <span>See:</span> {evidence}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
