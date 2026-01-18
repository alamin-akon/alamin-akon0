
import React from 'react';
import { PROJECTS_DATA } from '../constants';

const ProjectCard: React.FC<{ project: any; index: number }> = ({ project, index }) => {
  return (
    <div className={`group relative flex flex-col ${index % 2 !== 0 ? 'lg:mt-24' : ''}`}>
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gray-100 dark:bg-gray-900 aspect-[4/5] shadow-xl">
        <img 
          src={project.imageUrl} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-luxury-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
          <p className="text-white/70 text-sm mb-4 line-clamp-3">{project.description}</p>
          <div className="flex gap-4">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="px-6 py-2 bg-white text-gray-900 text-xs font-bold rounded-full hover:bg-primary-light hover:text-white transition-colors">
                LIVE DEMO
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="mt-8 px-2">
        <div className="flex flex-wrap gap-2 mb-3">
          {project.tags.slice(0, 2).map(tag => (
            <span key={tag} className="text-[10px] font-black uppercase tracking-widest text-primary-light">{tag}</span>
          ))}
        </div>
        <h3 className="text-2xl font-black font-syne text-gray-900 dark:text-white uppercase group-hover:text-primary-light transition-colors">
          {project.title}
        </h3>
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  return (
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20">
        <div>
          <span className="text-xs font-black text-primary-light tracking-[0.3em] uppercase">Selected Works</span>
          <h2 className="text-4xl md:text-7xl font-black font-syne text-gray-900 dark:text-white uppercase mt-2">Projects</h2>
        </div>
        <p className="text-gray-500 max-w-xs text-sm mt-4 md:mt-0 italic font-light">
          A collection of digital solutions built with performance and aesthetics in mind.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
        {PROJECTS_DATA.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </div>
  );
};

export default Projects;
