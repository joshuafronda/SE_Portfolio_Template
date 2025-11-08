import React from 'react';
import Section from './Section';
import type { Job } from '../types';

interface ExperienceProps {
  jobs: Job[];
}

const Experience: React.FC<ExperienceProps> = ({ jobs }) => {
  return (
    <Section id="experience" title="Professional Experience">
      <div className="relative border-l-2 border-border-color pl-8 space-y-12">
        {jobs.map((job, index) => (
          <div key={index} className="relative group transition-transform duration-300 hover:scale-[1.02]">
            <div className="absolute -left-[38px] top-1 h-4 w-4 rounded-full bg-accent border-4 border-primary transition-transform duration-300 group-hover:scale-125"></div>
            <p className="text-sm font-mono text-text-secondary mb-1">{job.period}</p>
            <h3 className="text-xl font-bold text-text-primary font-heading">{job.role}</h3>
            <h4 className="text-lg text-accent font-semibold font-heading">{job.company}</h4>
            <ul className="mt-4 space-y-2 text-text-secondary list-disc list-inside">
              {job.achievements.map((achievement, i) => (
                <li key={i}>{achievement}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Experience;