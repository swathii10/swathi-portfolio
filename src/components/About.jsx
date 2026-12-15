import React from 'react';
import { Award, BookOpen, Briefcase, Cpu, FolderGit2 } from 'lucide-react';
import { EDUCATION, INTERNSHIPS, PROFILE, PROJECTS, CORE_SKILLS } from '../data/portfolioData';
import './About.css';

function About() {
  const stats = [
    {
      icon: <Award size={20} />,
      value: EDUCATION.cgpa,
      label: 'Current CGPA',
    },
    {
      icon: <Cpu size={20} />,
      value: `${CORE_SKILLS.length}`,
      label: 'Core Skills',
    },
    {
      icon: <Briefcase size={20} />,
      value: `${INTERNSHIPS.length}`,
      label: 'Internships',
    },
    {
      icon: <FolderGit2 size={20} />,
      value: `${PROJECTS.length}`,
      label: 'Key Projects',
    },
  ];

  return (
    <section id="about" className="section-container about-details-section">
      <div className="section-header">
        <span className="section-eyebrow">
          <BookOpen size={15} />
          <span>About Me</span>
        </span>
        <h2 className="section-title">Profile Overview</h2>
        <p className="section-subtitle">
          Undergraduate Computer Science Engineering student specializing in
          Artificial Intelligence and Machine Learning.
        </p>
      </div>

      <div className="about-grid">
        <div className="glass-card about-summary-card">
          <h3>Academic &amp; Technical Focus</h3>
          <p>
            I am <strong>{PROFILE.name}</strong>, pursuing{' '}
            <strong>{PROFILE.degree}</strong> with a specialization in{' '}
            <strong>{PROFILE.specialization}</strong> at{' '}
            <strong>{PROFILE.college}</strong> (CGPA: <strong>{PROFILE.cgpa}</strong>).
          </p>
          <p>
            My coursework and hands-on work span programming in{' '}
            <strong>Python, Java, and C++</strong>, database management systems (
            <strong>DBMS</strong>), web fundamentals (<strong>HTML &amp; CSS</strong>),
            and applied <strong>AI/ML</strong> projects alongside industry internships
            at ScaleUp Technology, Flipkart Blinkit, and Foxconn.
          </p>
        </div>

        <div className="about-stats-grid">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-card about-stat-card">
              <div className="about-stat-icon">{stat.icon}</div>
              <div className="about-stat-value">{stat.value}</div>
              <div className="about-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
