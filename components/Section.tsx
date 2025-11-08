import React, { useState, useEffect, useRef } from 'react';

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ id, title, children }) => {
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
      id={id} 
      ref={sectionRef} 
      className={`py-16 md:py-24 border-b border-border-color last:border-b-0 fade-in-section ${isVisible ? 'is-visible' : ''}`}
    >
      <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-8 md:mb-12 font-heading">
        {title}
      </h2>
      {children}
    </section>
  );
};

export default Section;