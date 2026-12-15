import React, { useState } from 'react';
import {
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import './Contact.css';

function Contact({ onDownloadResume }) {
  const [formState, setFormState] = useState({
    name: '',
    contact: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!formState.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const contactValue = formState.contact.trim();
    if (!contactValue) {
      nextErrors.contact = 'Please enter your email or phone.';
    } else if (
      contactValue.includes('@') &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactValue)
    ) {
      nextErrors.contact = 'Please enter a valid email address.';
    } else if (!contactValue.includes('@') && contactValue.replace(/\D/g, '').length < 7) {
      nextErrors.contact = 'Please enter a valid email or phone number.';
    }
    if (!formState.message.trim()) {
      nextErrors.message = 'Please enter a message.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setFormState({ name: '', contact: '', message: '' });
  };

  return (
    <section id="contact" className="section-container contact_wrapper">
      <div className="section-header">
        <span className="section-eyebrow">
          <Mail size={15} />
          <span>Get In Touch</span>
        </span>
        <h2 className="section-title">Contact Me</h2>
        <p className="section-subtitle">
          Interested in collaborating on AI/ML or software development
          opportunities? Send a message or connect via LinkedIn and GitHub.
        </p>
      </div>

      <div className="contact-layout">
        <div className="glass-card contact-info-card">
          <h3>Connect with {PROFILE.name}</h3>
          <p>
            {PROFILE.degree} ({PROFILE.specialization}) at {PROFILE.college}.
          </p>

          <div className="contact-links-stack">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="contact-link-row"
            >
              <span className="contact-link-icon">
                <Linkedin size={20} />
              </span>
              <div>
                <strong>LinkedIn</strong>
                <span>Professional profile &amp; network</span>
              </div>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="contact-link-row"
            >
              <span className="contact-link-icon">
                <Github size={20} />
              </span>
              <div>
                <strong>GitHub</strong>
                <span>Projects &amp; repositories</span>
              </div>
            </a>

            <button
              type="button"
              className="contact-link-row contact-link-button"
              onClick={onDownloadResume}
            >
              <span className="contact-link-icon">
                <Download size={20} />
              </span>
              <div>
                <strong>Resume PDF</strong>
                <span>Download Swathi_R_Resume.pdf</span>
              </div>
            </button>
          </div>
        </div>

        <div className="glass-card contact-form-card">
          {submitted ? (
            <div className="contact-success-state" role="status">
              <CheckCircle2 size={44} className="success-icon" />
              <h3>Message Ready</h3>
              <p>
                Thank you for reaching out. Your inquiry has been recorded in this
                session.
              </p>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setSubmitted(false)}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              className="contact-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="form-flex">
                <div className="form-field">
                  <label htmlFor="contact-name">Your Name *</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="What's your name?"
                    value={formState.name}
                    onChange={handleChange}
                    className={errors.name ? 'input-error' : ''}
                  />
                  {errors.name && (
                    <span className="error-text">{errors.name}</span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">Email / Phone *</label>
                  <input
                    id="contact-email"
                    name="contact"
                    type="text"
                    placeholder="How can I reach you?"
                    value={formState.contact}
                    onChange={handleChange}
                    className={errors.contact ? 'input-error' : ''}
                  />
                  {errors.contact && (
                    <span className="error-text">{errors.contact}</span>
                  )}
                </div>
              </div>

              <div className="form-field body-form">
                <label htmlFor="contact-message">Message *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  placeholder="Send me any inquiries or questions"
                  value={formState.message}
                  onChange={handleChange}
                  className={errors.message ? 'input-error' : ''}
                />
                {errors.message && (
                  <span className="error-text">{errors.message}</span>
                )}
              </div>

              <div className="contact-submit-row">
                <button type="submit" className="btn-primary">
                  <span>Send</span>
                  <Send size={16} />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default Contact;
