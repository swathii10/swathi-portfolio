import React from 'react';
import { Download, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import './Footer.css';

function Footer({ onDownloadResume }) {
  return (
    <footer className="portfolio-footer">
      <div className="footer-icons">
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          title="GitHub"
        >
          <Github size={20} />
        </a>
        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <Linkedin size={20} />
        </a>
        <button
          type="button"
          className="footer-resume-icon"
          onClick={onDownloadResume}
          aria-label="Download Resume"
          title="Download Resume"
        >
          <Download size={20} />
        </button>
      </div>
      <p>
        Portfolio of <strong>{PROFILE.name}</strong> &bull; {PROFILE.degree} (
        {PROFILE.specialization})
      </p>
    </footer>
  );
}

export default Footer;
