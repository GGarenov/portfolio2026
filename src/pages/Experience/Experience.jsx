import React from "react";
import "./Experience.css";
import { experience } from "../../data/experience";

export default function Experience() {
  return (
    <section className="experience section" id="experience">
      <div className="container">
        <header className="experience-header">
          <p className="text-label">Experience</p>
          <h2 className="experience-title">Where I work and learned</h2>
        </header>

        <ol className="timeline">
          {experience.map((item) => (
            <li key={`${item.company}-${item.period}`} className="timeline-item">
              <span className="timeline-dot" aria-hidden="true" />
              <article className="timeline-card card border-shadow">
                <div className="timeline-top">
                  <div>
                    <h3 className="timeline-role">{item.role}</h3>
                    <p className="timeline-company">{item.company}</p>
                  </div>
                  <p className="timeline-meta">
                    {item.period}
                    <span aria-hidden="true"> · </span>
                    {item.location}
                  </p>
                </div>

                <p className="timeline-summary">{item.summary}</p>

                {item.points.length > 0 && (
                  <ul className="timeline-points">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}

                {item.highlights.length > 0 && (
                  <>
                    <p className="timeline-highlights-label">
                      AI automation I built for the team
                    </p>
                    <ul className="timeline-highlights">
                      {item.highlights.map(({ metric, text }) => (
                        <li key={metric} className="highlight">
                          <span className="highlight-metric">{metric}</span>
                          <span className="highlight-text">{text}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
