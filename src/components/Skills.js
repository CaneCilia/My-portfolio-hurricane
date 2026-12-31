import React, { useState } from 'react';
import { SKILLS } from '../data/portfolio';
import { allProjects } from '../data/projects';
import './Skills.css';

const projects = new Map(allProjects.map(project => [project.id, project]));

function SkillDetails({ skill }) {
  return (
    <div className="skill-content">
      <h3>{skill.headline}</h3>
      <p>{skill.description}</p>
      <ul className="skill-tools" aria-label="Technologies and methods">
        {skill.items.map(item => <li key={item}>{item}</li>)}
      </ul>
      <div className="skill-work">
        <span className="skill-label">{skill.examples.length ? 'Project examples' : 'Development workflow'}</span>
        {skill.examples.map(([id, label]) => (
          <a key={id} href={'#more-projects/' + id} aria-label={label + ' — ' + projects.get(id).title}>
            {label} <span aria-hidden="true">→</span>
          </a>
        ))}
        {!skill.examples.length && (
          <a href="https://github.com/CaneCilia/My-portfolio-hurricane/pulls?state=all" target="_blank" rel="noopener noreferrer">
            Portfolio pull requests <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </div>
  );
}

export default function Skills() {
  const [active, setActive] = useState(SKILLS[0].id);

  return (
    <section id="skills" className="skills-section" aria-labelledby="skills-heading">
      <div className="section-header">
        <h2 className="section-title" id="skills-heading">My Skills</h2>
        <p className="section-subtitle">Choose an area to see the tools I use and what I’ve built with them.</p>
      </div>
      <div className="skill-browser">
        {SKILLS.map((skill, index) => {
          const selected = active === skill.id;
          return (
            <React.Fragment key={skill.id}>
              <button
                type="button"
                className="skill-choice"
                style={{ '--row': index + 1 }}
                id={'skill-' + skill.id}
                aria-controls={'examples-' + skill.id}
                aria-expanded={selected}
                onClick={event => {
                  const button = event.currentTarget;
                  setActive(selected ? null : skill.id);
                  requestAnimationFrame(() => {
                    if (button.getBoundingClientRect().top < 88) {
                      button.scrollIntoView({ block: 'start', behavior: 'instant' });
                    }
                  });
                }}
              >
                <span className="skill-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                {skill.group}
                <span aria-hidden="true">{selected ? '−' : '+'}</span>
              </button>
              <div
                id={'examples-' + skill.id}
                role="region"
                aria-labelledby={'skill-' + skill.id}
                hidden={!selected}
                className="skill-panel"
              >
                {selected && <SkillDetails skill={skill} />}
              </div>
            </React.Fragment>
          );
        })}
        {!active && (
          <div className="skill-overview">
            <h3>Tools at a glance</h3>
            {SKILLS.map(skill => <p key={skill.id}>{skill.items.slice(0, 3).join(' · ')}</p>)}
          </div>
        )}
      </div>
    </section>
  );
}
