import React from "react";
import "./About.css";
import { FaDownload, FaLocationDot } from "react-icons/fa6";
import georgiPhoto from "../../assets/images/georgi-photo.jpg";
import resumePdf from "../../assets/GGarenov_resume.pdf";

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

export default function About() {
  return (
    <main className="about" id="about">
      <section className="hero section">
        <div className="container hero-inner">
          <div className="hero-content">
            <p className="text-label">Hi, I&apos;m Georgi</p>
            <h1 className="hero-title">Frontend Developer</h1>
            <p className="hero-subtitle">
              I build product features in React and TypeScript. At FIRST I turn
              Figma designs into production sportsbook interfaces, and I build
              AI agent workflows that cut repetitive frontend work from days to
              under an hour. In my own projects I go further: state management
              with Zustand and TanStack Query, tests from unit to end-to-end, CI
              and monitoring.
            </p>
            <p className="hero-location">
              <FaLocationDot aria-hidden="true" />
              Sofia, Bulgaria
            </p>
            <div className="hero-actions">
              <button
                className="btn-primary"
                type="button"
                onClick={() => scrollToSection("projects")}
              >
                View Projects
              </button>
              <a
                className="btn-secondary"
                href={resumePdf}
                download="Georgi_Garenov_CV.pdf"
              >
                <FaDownload aria-hidden="true" className="btn-icon" />
                Download CV
              </a>
            </div>
          </div>

          <div className="hero-photo-wrapper">
            <div className="hero-photo card-shadow">
              <img src={georgiPhoto} alt="Georgi Garenov" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
