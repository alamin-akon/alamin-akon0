
import React from 'react';
import { EXPERIENCE_DATA } from '../constants';

const ExperienceTimeline: React.FC = () => {
  return (
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold font-poppins text-gray-900 dark:text-white">Work Experience</h2>
        <div className="w-20 h-1.5 bg-primary-light dark:bg-primary-dark mx-auto mt-4 rounded-full"></div>
      </div>

      <div className="max-w-4xl mx-auto">
        {EXPERIENCE_DATA.map((exp, index) => (
          <div key={index} className="flex gap-6 md:gap-12 pb-12 last:pb-0 relative">
            {/* Vertical Line Connector */}
            {index !== EXPERIENCE_DATA.length - 1 && (
              <div className="absolute left-6 md:left-[2.75rem] top-12 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-800"></div>
            )}
            
            <div className="flex-shrink-0 w-12 h-12 md:w-20 md:h-20 rounded-2xl bg-primary-light/10 dark:bg-primary-dark/10 flex items-center justify-center text-primary-light dark:text-primary-dark z-10 border border-primary-light/20 dark:border-primary-dark/20">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 md:h-8 md:w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            </div>

            <div className="flex-grow pt-2">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{exp.role}</h3>
                  <p className="text-lg font-semibold text-primary-light dark:text-primary-dark">{exp.company}</p>
                </div>
                <span className="px-4 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-full text-sm font-bold text-gray-600 dark:text-gray-400 self-start">
                  {exp.period}
                </span>
              </div>
              <ul className="space-y-3">
                {exp.description.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600 dark:text-gray-400">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary-light dark:bg-primary-dark flex-shrink-0"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExperienceTimeline;
