import React from "react";
import "./Automation.css";
import { FaArrowRight } from "react-icons/fa6";
import { automationProjects, pipeline } from "../../data/automation";

export default function Automation() {
  return (
    <section className="automation section" id="automation">
      <div className="container">
        <header className="automation-header">
          <p className="text-label">AI &amp; Automation</p>
          <h2 className="automation-title">Tools I built for my team</h2>
          <p className="automation-subtitle">
            I like turning repetitive work into tools. These run every day in
            our frontend delivery team, and each one has checks built around
            it, so the AI output is verified, not trusted blindly.
          </p>
        </header>

        <figure className="pipeline card border-shadow">
          <figcaption className="pipeline-caption">
            How a new operator design is styled today
          </figcaption>
          <ol className="pipeline-steps">
            {pipeline.map((step, index) => (
              <li key={step.title} className="pipeline-step">
                <div className="pipeline-box">
                  <span className="pipeline-step-title">{step.title}</span>
                  <span className="pipeline-step-note">{step.note}</span>
                </div>
                {index < pipeline.length - 1 && (
                  <FaArrowRight className="pipeline-arrow" aria-hidden="true" />
                )}
              </li>
            ))}
          </ol>
        </figure>

        <div className="automation-grid">
          {automationProjects.map((project) => (
            <article
              key={project.title}
              className={
                project.image
                  ? "automation-card automation-card--wide card border-shadow"
                  : "automation-card card border-shadow"
              }
            >
              <div className="automation-card-body">
                <div className="automation-card-top">
                  <h3 className="automation-card-title">{project.title}</h3>
                  <p className="automation-metric">
                    <span className="automation-metric-value">
                      {project.metric}
                    </span>
                    <span className="automation-metric-label">
                      {project.metricLabel}
                    </span>
                  </p>
                </div>

                <dl className="automation-story">
                  <div>
                    <dt>Problem</dt>
                    <dd>{project.problem}</dd>
                  </div>
                  <div>
                    <dt>What I built</dt>
                    <dd>{project.built}</dd>
                  </div>
                  <div>
                    <dt>Result</dt>
                    <dd>{project.result}</dd>
                  </div>
                </dl>

                <div className="automation-tech">
                  {project.tech.map((item) => (
                    <span key={item} className="tech-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {project.image && (
                <div className="automation-card-image">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                  />
                </div>
              )}
            </article>
          ))}
        </div>

        <p className="automation-footer">
          These are internal tools at FIRST, so the code isn&apos;t public.
          I&apos;m happy to walk through them in an interview.
        </p>
      </div>
    </section>
  );
}
