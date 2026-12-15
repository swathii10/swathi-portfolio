import React from 'react';
import { GraduationCap, Sparkles } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import './Education.css';

function Education() {
  const cgpaNumeric = parseFloat(EDUCATION.cgpa) || 8.1;
  const percentage = Math.min(100, Math.max(0, (cgpaNumeric / 10) * 100));
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (percentage / 100) * circumference;

  return (
    <section id="education" className="section-container education-section">
      <div className="section-header">
        <span className="section-eyebrow">
          <GraduationCap size={15} />
          <span>Academic Background</span>
        </span>
        <h2 className="section-title">Education</h2>
        <p className="section-subtitle">
          Undergraduate degree and specialization in Artificial Intelligence and
          Machine Learning.
        </p>
      </div>

      <div className="glass-card education-card">
        <div className="education-main">
          <div className="education-icon-box">
            <GraduationCap size={30} />
          </div>
          <div className="education-info">
            <span className="education-spec-pill">
              <Sparkles size={13} />
              <span>Specialization: {EDUCATION.specialization}</span>
            </span>
            <h3>{EDUCATION.degree}</h3>
            <p className="education-college">{EDUCATION.institution}</p>
            <div className="flex-chips">
              <span className="chip-title">Academic Track:</span>
              <span className="chip">Computer Science Engineering</span>
              <span className="chip">AI &amp; Machine Learning</span>
            </div>
          </div>
        </div>

        <div className="education-cgpa-box" aria-label={`CGPA ${EDUCATION.cgpa} out of 10`}>
          <svg className="cgpa-ring" viewBox="0 0 128 128">
            <defs>
              <linearGradient id="cgpaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#38bdf8" />
              </linearGradient>
            </defs>
            <circle
              className="cgpa-ring-track"
              cx="64"
              cy="64"
              r={radius}
              strokeWidth="10"
              fill="none"
            />
            <circle
              className="cgpa-ring-progress"
              cx="64"
              cy="64"
              r={radius}
              strokeWidth="10"
              fill="none"
              stroke="url(#cgpaGrad)"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
            />
          </svg>
          <div className="cgpa-label">
            <span className="cgpa-value">{EDUCATION.cgpa}</span>
            <span className="cgpa-caption">CGPA</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
