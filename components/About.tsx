
import React from 'react';
import { EDUCATION_DATA } from '../constants';

const About: React.FC = () => {
  return (
    <div className="container mx-auto px-6">
      <div className="flex flex-col lg:flex-row items-stretch gap-12">
        {/* Experience Cards */}
        <div className="lg:w-1/2 space-y-8">
          <div className="reveal-text">
            <h2 className="text-4xl md:text-6xl font-black font-syne text-gray-900 dark:text-white mb-6 uppercase">
              Curating <br /> <span className="text-primary-light dark:text-primary-dark">Excellence</span>
            </h2>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed font-light">
            I specialize in high-conversion Shopify stores and bespoke React applications. My approach blends 
            <span className="font-bold text-gray-900 dark:text-white"> strategy </span> 
            with 
            <span className="font-bold text-gray-900 dark:text-white"> design </span> 
            to create products that don't just work—they inspire.
          </p>
          
          <div className="grid grid-cols-2 gap-4">
             <div className="p-8 bg-gray-50 dark:bg-gray-900/50 rounded-3xl border border-gray-100 dark:border-gray-800">
                <p className="text-3xl font-black font-syne text-primary-light dark:text-primary-dark">3+</p>
                <p className="text-xs font-bold uppercase tracking-widest mt-2 text-gray-400">Years Exp</p>
             </div>
             <div className="p-8 bg-gray-50 dark:bg-gray-900/50 rounded-3xl border border-gray-100 dark:border-gray-800">
                <p className="text-3xl font-black font-syne text-primary-light dark:text-primary-dark">50+</p>
                <p className="text-xs font-bold uppercase tracking-widest mt-2 text-gray-400">Projects</p>
             </div>
          </div>
        </div>

        {/* Education Timeline */}
        <div className="lg:w-1/2 bg-gray-900 text-white p-12 rounded-[3rem] relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L1 7l11 5 11-5-11-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
          </div>
          <h3 className="text-2xl font-bold font-syne mb-10 uppercase tracking-widest">Academic Foundation</h3>
          <div className="space-y-8">
            {EDUCATION_DATA.map((edu, index) => (
              <div key={index} className="group cursor-default">
                <p className="text-xs font-bold text-primary-light uppercase tracking-tighter mb-1">{edu.period}</p>
                <h4 className="text-xl font-bold group-hover:text-primary-light transition-colors">{edu.degree}</h4>
                <p className="text-gray-400 text-sm mt-1">{edu.institution}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
