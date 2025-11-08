import React, { useState, useEffect } from 'react';
import type { NavLink } from '../types';

interface HeaderProps {
    navLinks: NavLink[];
    activeSection: string;
}

const Header: React.FC<HeaderProps> = ({ navLinks, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-secondary/70 backdrop-blur-md shadow-lg' : 'bg-primary'}`}>
      <nav className="container mx-auto px-6 md:px-12 lg:px-24 py-4">
        <div className="flex justify-between items-center">
          <a href="#" className="text-xl font-bold font-heading text-accent hover:opacity-80 transition-opacity">
            DevJosh
          </a>
          <ul className="hidden md:flex space-x-8">
            {navLinks.map((link) => {
              const isActive = link.href === `#${activeSection}`;
              return (
                <li key={link.name}>
                  <a href={link.href} className={`transition-colors font-semibold ${isActive ? 'text-accent' : 'text-text-secondary hover:text-accent'}`}>
                    {link.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;