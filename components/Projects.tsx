import React from 'react';
import Section from './Section';
import GitHubIcon from './icons/GitHubIcon';
import ExternalLinkIcon from './icons/ExternalLinkIcon';
import type { Project } from '../types';

interface ProjectsProps {
  projects: Project[];
}

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
    <div className="bg-secondary p-6 rounded-lg border border-border-color transition-all duration-300 hover:border-accent/80 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,191,166,0.15)] flex flex-col h-full">
        <div className="flex-grow">
            <h3 className="text-xl font-bold text-text-primary mb-2 font-heading">{project.title}</h3>
            <p className="text-text-secondary mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map(tag => (
                    <span key={tag} className="bg-border-color text-text-secondary text-xs font-mono px-2 py-1 rounded">
                        {tag}
                    </span>
                ))}
            </div>
        </div>
        <div className="mt-auto flex items-center gap-4 text-text-secondary">
            {project.repoUrl && (
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                    <GitHubIcon className="h-6 w-6" />
                </a>
            )}
            {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                    <ExternalLinkIcon className="h-6 w-6" />
                </a>
            )}
        </div>
    </div>
);


const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  return (
    <Section id="projects" title="Projects & Case Studies">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </Section>
  );
};

export default Projects;