import React, { useEffect, useState } from 'react';
import {
  Activity,
  CalendarDays,
  FolderGit2,
  MessageSquareText,
  PenTool,
  X,
  ArrowUpRight,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import './Projects.css';

function ProjectVisual({ id, title }) {
  switch (id) {
    case 'mediscan-ai':
      return (
        <div className="project-visual visual-purple-blue">
          <div className="visual-badge">AI Medical Imaging</div>
          <Activity size={54} strokeWidth={1.6} />
          <span className="visual-caption">{title}</span>
        </div>
      );
    case 'campus-events':
      return (
        <div className="project-visual visual-blue-indigo">
          <div className="visual-badge">Event Platform</div>
          <CalendarDays size={54} strokeWidth={1.6} />
          <span className="visual-caption">{title}</span>
        </div>
      );
    case 'sentiment-analysis':
      return (
        <div className="project-visual visual-violet-cyan">
          <div className="visual-badge">NLP Sentiment</div>
          <MessageSquareText size={54} strokeWidth={1.6} />
          <span className="visual-caption">{title}</span>
        </div>
      );
    case 'handwritten-recognition':
    default:
      return (
        <div className="project-visual visual-indigo-purple">
          <div className="visual-badge">Pattern Recognition</div>
          <PenTool size={54} strokeWidth={1.6} />
          <span className="visual-caption">{title}</span>
        </div>
      );
  }
}

function Projects() {
  const [filter, setFilter] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    if (!activeProject) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  const categories = ['All', 'AI / ML', 'Web & Platform'];
  const filteredProjects =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <section id="projects" className="section-container projects-container">
      <div className="section-header">
        <span className="section-eyebrow">
          <FolderGit2 size={15} />
          <span>Portfolio</span>
        </span>
        <h2 className="section-title">Personal Projects</h2>
        <p className="section-subtitle">
          Applied projects spanning AI/ML analysis, sentiment classification,
          handwritten digit recognition, and campus event aggregation.
        </p>
      </div>

      <div className="projects-filter-bar" role="group" aria-label="Filter projects">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`skill-filter-pill ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <article key={project.id} className="glass-card project">
            <button
              type="button"
              className="project-thumb-btn"
              onClick={() => setActiveProject(project)}
              aria-label={`View details for ${project.title}`}
            >
              <div className="zoom">
                <ProjectVisual id={project.id} title={project.title} />
              </div>
            </button>

            <div className="project-body">
              <div className="project-top-row">
                <span className="project-category">{project.category}</span>
                <button
                  type="button"
                  className="project-detail-link"
                  onClick={() => setActiveProject(project)}
                >
                  <span>Overview</span>
                  <ArrowUpRight size={16} />
                </button>
              </div>

              <h2
                className="project-title"
                onClick={() => setActiveProject(project)}
              >
                {project.title}
              </h2>
              <p className="project-summary">{project.summary}</p>

              <div className="flex-chips">
                {project.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {activeProject && (
        <div
          className="project-modal-backdrop"
          onClick={() => setActiveProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="glass-card project-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
            >
              <X size={20} />
            </button>

            <ProjectVisual id={activeProject.id} title={activeProject.title} />

            <div className="project-modal-content">
              <span className="project-category">{activeProject.category}</span>
              <h3 id="project-modal-title">{activeProject.title}</h3>
              <p>{activeProject.summary}</p>
              <ul className="project-highlights-list">
                {activeProject.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="flex-chips">
                <span className="chip-title">Focus areas:</span>
                {activeProject.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;
