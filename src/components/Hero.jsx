import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import './Hero.css';

function Hero({ onDownloadResume }) {
  const [avatarUrl, setAvatarUrl] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    return () => {
      if (avatarUrl) {
        URL.revokeObjectURL(avatarUrl);
      }
    };
  }, [avatarUrl]);

  const handlePhotoSelect = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setAvatarUrl(objectUrl);
    }
  };

  return (
    <section id="hero" className="about-section">
      {/* Animated gradient backdrop matching purple/blue modern theme */}
      <div className="hero-animated-bg" aria-hidden="true">
        <div className="hero-orb hero-orb-purple" />
        <div className="hero-orb hero-orb-blue" />
        <div className="hero-orb hero-orb-cyan" />
        <div className="hero-grid-overlay" />
      </div>

      <div className="hero-inner">
        <div className="image-wrapper">
          <div className="avatar-ring">
            <div className="avatar-circle">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={`${PROFILE.name} profile`}
                  className="avatar-photo"
                />
              ) : (
                <div
                  className="avatar-placeholder"
                  role="img"
                  aria-label="Profile image placeholder for Swathi R"
                >
                  <svg
                    viewBox="0 0 120 120"
                    className="avatar-svg"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient
                        id="avatarGrad"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#a78bfa" />
                        <stop offset="100%" stopColor="#38bdf8" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="60"
                      cy="44"
                      r="21"
                      fill="url(#avatarGrad)"
                      opacity="0.92"
                    />
                    <path
                      d="M24 102c4-20 18-32 36-32s32 12 36 32"
                      fill="url(#avatarGrad)"
                      opacity="0.82"
                    />
                  </svg>
                  <span className="avatar-initials">{PROFILE.initials}</span>
                </div>
              )}
            </div>
            <button
              type="button"
              className="avatar-upload-badge"
              onClick={() => fileInputRef.current?.click()}
              title="Upload profile photo"
              aria-label="Upload profile photo"
            >
              <Camera size={14} />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoSelect}
              className="sr-only-input"
              aria-label="Choose profile image"
            />
          </div>
        </div>

        <div className="content">
          <div className="social_icons">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <Github size={24} />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="#contact"
              aria-label="Contact section"
              title="Contact"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById('contact')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <Mail size={24} />
            </a>
          </div>

          <div className="hero-badge">
            <Sparkles size={14} />
            <span>{PROFILE.specialization}</span>
          </div>

          <h1>{PROFILE.name}</h1>
          <p className="hero-role">
            {PROFILE.degree} • {PROFILE.college}
          </p>
          <p className="hero-meta">
            Specialization in {PROFILE.specialization} &nbsp;|&nbsp; CGPA:{' '}
            <strong>{PROFILE.cgpa}</strong>
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={onDownloadResume}
            >
              <Download size={17} />
              <span>Download Resume</span>
            </button>
            <a
              href="#projects"
              className="btn-secondary"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById('projects')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              View Projects
            </a>
          </div>

          <div className="mobile_social_icons">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={22} />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={22} />
            </a>
            <a
              href="#contact"
              aria-label="Contact"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById('contact')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <Mail size={22} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
