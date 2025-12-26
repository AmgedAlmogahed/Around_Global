import React from 'react';
import { SectionProps } from '../types';

const Section: React.FC<SectionProps> = ({ id, className = '', children, background = 'white' }) => {
  const bgClass = {
    white: 'bg-white text-navy',
    navy: 'bg-navy text-white',
    gray: 'bg-coolgray text-navy',
  }[background];

  return (
    <section id={id} className={`py-20 md:py-32 px-6 md:px-12 lg:px-24 ${bgClass} ${className}`}>
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </section>
  );
};

export default Section;