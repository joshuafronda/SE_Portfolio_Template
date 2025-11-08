import React from 'react';
import Section from './Section';
import type { SkillCategory } from '../types';

interface SkillsProps {
  skillCategories: SkillCategory[];
}

const Skills: React.FC<SkillsProps> = ({ skillCategories }) => {
  return (
    <Section id="skills" title="Skills & Technologies">
      <div className="space-y-12">
        {skillCategories.map((category) => (
          <div key={category.title}>
            <h3 className="text-xl font-semibold text-accent mb-4 font-heading">{category.title}</h3>
            <div className="flex flex-wrap gap-3">
              {category.skills.map(skill => (
                <span key={skill} className="font-mono text-text-primary bg-secondary border border-border-color px-4 py-2 rounded-lg">
                    {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;