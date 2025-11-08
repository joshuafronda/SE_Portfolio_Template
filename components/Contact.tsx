import React from 'react';
import Section from './Section';

interface ContactProps {
  name: string;
}

const Contact: React.FC<ContactProps> = ({ name }) => {
  return (
    <Section id="contact" title="Get In Touch">
      <div className="max-w-xl mx-auto text-center">
        <p className="text-lg text-text-secondary mb-8">
          I'm currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, my inbox is always open. I'll do my best to get back to you!
        </p>
        <a 
          href="mailto:hello@devjosh.com"
          className="inline-block bg-accent text-primary font-bold text-lg px-8 py-4 rounded-md transition-all duration-300 hover:scale-105 hover:shadow-[0_5px_20px_rgba(0,191,166,0.25)] font-heading"
        >
          Say Hello
        </a>
      </div>
    </Section>
  );
};

export default Contact;