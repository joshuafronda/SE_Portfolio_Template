import React, { useState, useEffect, useRef } from 'react';
import GitHubIcon from './icons/GitHubIcon';
import LinkedinIcon from './icons/LinkedinIcon';
import TwitterIcon from './icons/TwitterIcon';

interface HeroProps {
  profile: {
    name: string;
    title: string;
    summary: string;
    approach: string;
  };
}

const Hero: React.FC<HeroProps> = ({ profile }) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const currentRef = sectionRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section 
      id="about" 
      ref={sectionRef} 
      className={`min-h-screen flex flex-col justify-center py-20 md:py-32 fade-in-section ${isVisible ? 'is-visible' : ''}`}
    >
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-accent to-teal-300 tracking-tight font-heading">
          {profile.name}
        </h1>
        <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-semibold text-accent tracking-wide font-heading">
          {profile.title}
        </h2>
        <p className="mt-6 max-w-3xl text-lg text-text-secondary">
          {profile.summary}
        </p>
         <p className="mt-4 max-w-3xl text-lg text-text-secondary">
          {profile.approach}
        </p>
        <div className="mt-8 flex items-center gap-4">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-accent transition-colors">
                <GitHubIcon className="h-7 w-7" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-accent transition-colors">
                <LinkedinIcon className="h-7 w-7" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-accent transition-colors">
                <TwitterIcon className="h-7 w-7" />
            </a>
        </div>
    </section>
  );
};

export default Hero;