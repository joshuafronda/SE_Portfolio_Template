import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Publications from './components/Publications';
import Contact from './components/Contact';
import { PROFILE, PROJECTS, SKILLS, EXPERIENCE, PUBLICATIONS, NAV_LINKS } from './constants';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('about');

  // Cursor glow effect
  useEffect(() => {
    const glow = document.getElementById('cursor-glow');
    if (!glow) return;

    const handleMouseMove = (e: MouseEvent) => {
      requestAnimationFrame(() => {
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  // Active section observer
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-40% 0px -60% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        observer.unobserve(section);
      });
    };
  }, []);

  return (
    <div className="bg-primary min-h-screen font-sans">
      <Header navLinks={NAV_LINKS} activeSection={activeSection} />
      <main className="container mx-auto px-6 md:px-12 lg:px-24">
        <Hero profile={PROFILE} />
        <Projects projects={PROJECTS} />
        <Skills skillCategories={SKILLS} />
        <Experience jobs={EXPERIENCE} />
        <Publications publications={PUBLICATIONS} />
        <Contact name={PROFILE.name} />
      </main>
      <footer className="text-center py-8 text-text-secondary">
        <p>&copy; {new Date().getFullYear()} {PROFILE.name}. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default App;