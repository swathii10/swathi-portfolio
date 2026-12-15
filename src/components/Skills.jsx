import React, { useState } from 'react';
import { Brain, Code2, Layers, Wrench } from 'lucide-react';
import { CORE_SKILLS, SKILL_GROUPS } from '../data/portfolioData';
import './Skills.css';

const ICON_MAP = {
  brain: Brain,
  code: Code2,
  layers: Layers,
};

function Skills() {
  const [selectedSkill, setSelectedSkill] = useState(null);

  return (
    <section id="skills" className="section-container skills-container">
      <div className="section-header">
        <span className="section-eyebrow">
          <Wrench size={15} />
          <span>Expertise</span>
        </span>
        <h2 className="section-title">Skills &amp; Technologies</h2>
        <p className="section-subtitle">
          Core programming languages, databases, web fundamentals, and AI/ML
          capabilities. Click any skill pill below to highlight its domain.
        </p>
      </div>

      <div className="skills-filter-bar" role="group" aria-label="Skill filter">
        <button
          type="button"
          className={`skill-filter-pill ${selectedSkill === null ? 'active' : ''}`}
          onClick={() => setSelectedSkill(null)}
        >
          All Skills
        </button>
        {CORE_SKILLS.map((skill) => (
          <button
            key={skill}
            type="button"
            className={`skill-filter-pill ${
              selectedSkill === skill ? 'active' : ''
            }`}
            onClick={() =>
              setSelectedSkill((prev) => (prev === skill ? null : skill))
            }
          >
            {skill}
          </button>
        ))}
      </div>

      <div className="skills-grid">
        {SKILL_GROUPS.map((group) => {
          const IconComponent = ICON_MAP[group.icon] || Code2;
          const isHighlighted =
            selectedSkill === null || group.chips.includes(selectedSkill);

          return (
            <article
              key={group.id}
              className={`glass-card skill ${
                isHighlighted ? 'skill-active' : 'skill-dimmed'
              }`}
            >
              <div className="skill-icon-wrap">
                <IconComponent size={28} />
              </div>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <div className="flex-chips">
                <span className="chip-title">Tech stack:</span>
                {group.chips.map((chip) => (
                  <span
                    key={chip}
                    className={`chip ${
                      selectedSkill === chip ? 'chip-selected' : ''
                    }`}
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Skills;
