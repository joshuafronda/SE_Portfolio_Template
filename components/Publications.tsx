import React from 'react';
import Section from './Section';
import ExternalLinkIcon from './icons/ExternalLinkIcon';
import type { Publication } from '../types';

interface PublicationsProps {
  publications: Publication[];
}

const Publications: React.FC<PublicationsProps> = ({ publications }) => {
  if (!publications || publications.length === 0) {
    return null;
  }
  
  return (
    <Section id="publications" title="Publications & Certifications">
      <div className="space-y-6">
        {publications.map((pub, index) => (
          <a
            key={index}
            href={pub.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block p-4 bg-secondary rounded-lg border border-border-color hover:border-accent transition-all duration-300 group hover:shadow-lg hover:shadow-accent/5"
          >
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="font-semibold text-text-primary group-hover:text-accent font-heading">{pub.title}</h3>
                    <p className="text-text-secondary text-sm">{pub.source}</p>
                </div>
                <ExternalLinkIcon className="h-5 w-5 text-text-secondary group-hover:text-accent transition-colors flex-shrink-0 ml-4 mt-1" />
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
};

export default Publications;