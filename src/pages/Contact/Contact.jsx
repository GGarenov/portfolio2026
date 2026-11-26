import React from "react";
import "./Contact.css";
import { FaDownload, FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa6";
import resumePdf from "../../assets/GGarenov_resume.pdf";

const EMAIL = "g_garenov@outlook.com";

export default function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="container">
        <header className="contact-header">
          <p className="text-label">Contact</p>
          <h2 className="contact-title">Let&apos;s talk</h2>
          <p className="contact-subtitle">
            The fastest way to reach me is email.
          </p>
        </header>

        <div className="contact-content">
          <div className="contact-links">
            <a
              href={`mailto:${EMAIL}`}
              className="contact-link-card card border-shadow"
            >
              <FaEnvelope className="contact-link-icon" aria-hidden="true" />
              <span className="contact-link-title">Email</span>
              <span className="contact-link-subtitle">{EMAIL}</span>
            </a>

            <a
              href={resumePdf}
              download="Georgi_Garenov_CV.pdf"
              className="contact-link-card card border-shadow"
            >
              <FaDownload className="contact-link-icon" aria-hidden="true" />
              <span className="contact-link-title">Download CV</span>
              <span className="contact-link-subtitle">
                A PDF copy of my latest CV.
              </span>
            </a>

            <a
              href="https://github.com/GGarenov"
              target="_blank"
              rel="noreferrer"
              className="contact-link-card card border-shadow"
            >
              <FaGithub className="contact-link-icon" aria-hidden="true" />
              <span className="contact-link-title">GitHub</span>
              <span className="contact-link-subtitle">
                Code for the projects above.
              </span>
            </a>

            <a
              href="https://www.linkedin.com/in/ggarenov"
              target="_blank"
              rel="noreferrer"
              className="contact-link-card card border-shadow"
            >
              <FaLinkedin className="contact-link-icon" aria-hidden="true" />
              <span className="contact-link-title">LinkedIn</span>
              <span className="contact-link-subtitle">Let&apos;s connect.</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
