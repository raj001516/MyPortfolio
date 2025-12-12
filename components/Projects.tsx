import React from 'react';
import { Github, ExternalLink, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-navy text-slate overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="mb-20 flex items-center gap-4">
           <span className="text-2xl text-teal font-mono">03.</span>
           <h3 className="text-3xl md:text-4xl font-bold text-lightest-slate">Some Things I've Built</h3>
           <div className="h-px bg-lightest-navy flex-grow max-w-xs ml-4"></div>
        </div>

        {/* Projects Grid */}
        <div className="flex flex-col gap-24 md:gap-32">
          {PROJECTS.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <div key={project.id} className={`relative flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8 md:gap-0 group`}>
                
                {/* Project Image Area */}
                <div className="w-full md:w-7/12 relative z-10 md:h-[360px]">
                  <div className="relative h-full w-full rounded bg-teal/20 overflow-hidden shadow-xl transition-all duration-300 group-hover:bg-transparent cursor-pointer">
                    <div className="absolute inset-0 bg-navy/50 mix-blend-multiply group-hover:bg-transparent transition-all duration-300 z-10"></div>
                     <img 
                      src={project.imageUrl} 
                      alt={project.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                </div>

                {/* Project Content Area */}
                <div className={`w-full md:w-5/12 relative z-20 flex flex-col ${isEven ? 'items-start md:items-end md:text-right md:-ml-16' : 'items-start md:items-start md:text-left md:-mr-16'} pointer-events-none md:pointer-events-auto`}>
                  
                  <p className="font-mono text-teal text-sm mb-2">Featured Project</p>
                  <h3 className="text-2xl font-bold text-lightest-slate mb-6 hover:text-teal transition-colors cursor-pointer">{project.title}</h3>

                  {/* Description Box */}
                  <div className={`bg-light-navy p-6 rounded shadow-xl text-light-slate text-sm leading-relaxed mb-6 ${isEven ? '' : ''}`}>
                    {project.description}
                  </div>

                  {/* Tech Stack */}
                  <ul className={`flex flex-wrap gap-4 text-xs font-mono text-slate mb-8 ${isEven ? 'justify-end' : 'justify-start'}`}>
                    {project.technologies.map(tech => (
                      <li key={tech} className="whitespace-nowrap">{tech}</li>
                    ))}
                  </ul>

                  {/* Links */}
                  <div className={`flex items-center gap-6 ${isEven ? 'justify-end' : 'justify-start'}`}>
                    {project.repoUrl && (
                      <a href={project.repoUrl} className="text-slate hover:text-teal transition-colors pointer-events-auto" aria-label="GitHub Repo">
                        <Github size={20} />
                      </a>
                    )}
                    {project.demoUrl && (
                      <a href={project.demoUrl} className="text-slate hover:text-teal transition-colors pointer-events-auto" aria-label="Live Demo">
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>

                </div>

              </div>
            );
          })}
        </div>
        
        {/* View More Button */}
        <div className="mt-24 text-center">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 px-8 py-4 rounded border border-teal text-teal font-mono text-sm hover:bg-teal/10 transition-all">
                View Full Project Archive
                <ArrowRight size={16} />
            </a>
        </div>

      </div>
    </section>
  );
};

export default Projects;