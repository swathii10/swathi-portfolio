import React from 'react';
import { Briefcase } from 'lucide-react';
import { INTERNSHIPS } from '../data/portfolioData';
import './Internships.css';

function Internships() {
  return (
    <section id="internships" className="section-container internships-section">
      <div className="section-header">
        <span className="section-eyebrow">
          <Briefcase size={15} />
          <span>Experience</span>
        </span>
        <h2 className="section-title">Internships</h2>
        <p className="section-subtitle">
          Practical industry exposure across full stack web development,
          technology operations, and engineering environments.
        </p>
      </div>

      <div className="vertical-timeline vertical-timeline--two-columns">
        {INTERNSHIPS.map((item, idx) => {
          const sideClass = idx % 2 === 0 ? 'timeline-left' : 'timeline-right';
          return (
            <div
              key={item.id}
              className={`vertical-timeline-element ${sideClass}`}
            >
              <span className="vertical-timeline-element-icon" aria-hidden="true">
                <Briefcase size={22} />
              </span>

              <div className="glass-card vertical-timeline-element-content">
                <div
                  className="vertical-timeline-element-content-arrow"
                  aria-hidden="true"
                />
                <span className="timeline-badge">{item.type}</span>
                <h3 className="vertical-timeline-element-title">
                  {item.company}
                </h3>
                <h4 className="vertical-timeline-element-subtitle">
                  {item.role}
                </h4>
                <p>{item.summary}</p>
                <span className="vertical-timeline-element-date">
                  {item.focus}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Internships;
