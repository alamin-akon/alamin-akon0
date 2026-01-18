
import React from 'react';
import { SKILLS_DATA } from '../constants';

const Skills: React.FC = () => {
  return (
    <div className="container mx-auto px-6">
      <div className="max-w-4xl mx-auto text-center mb-20">
        <h2 className="text-4xl md:text-6xl font-black font-syne text-gray-900 dark:text-white uppercase">Technical Arsenal</h2>
        <p className="mt-4 text-gray-500 uppercase tracking-widest text-xs font-bold">The tools behind the magic</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {SKILLS_DATA.map((skill, index) => (
          <div 
            key={skill.name}
            className="group relative p-8 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl text-center hover:border-primary-light/50 transition-all duration-500 hover:-translate-y-2 shadow-sm hover:shadow-2xl hover:shadow-primary-light/10"
          >
            <div className="mb-4 inline-flex items-center justify-center w-12 h-12 text-gray-400 group-hover:text-primary-light transition-colors duration-500">
              {skill.icon}
            </div>
            <h3 className="text-sm font-bold uppercase tracking-tight text-gray-700 dark:text-gray-300">
              {skill.name}
            </h3>
            {/* Minimal Level Indicator */}
            <div className="mt-4 h-0.5 w-8 mx-auto bg-gray-200 dark:bg-gray-800 group-hover:w-full group-hover:bg-primary-light transition-all duration-500"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
