
import React from 'react';
import { EDUCATION } from '../constants';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 bg-navy text-slate overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="mb-20 flex items-center gap-4">
           <span className="text-2xl text-teal font-mono">05.</span>
           <h3 className="text-3xl md:text-4xl font-bold text-lightest-slate">Education History</h3>
           <div className="h-px bg-lightest-navy flex-grow max-w-xs ml-4"></div>
        </div>

        {/* Education List */}
        <div className="flex flex-col gap-24 md:gap-32">
          {EDUCATION.map((edu, index) => {
            // Reverse layout for every other item
            const isEven = index % 2 === 0;

            return (
              <div key={edu.id} className={`relative flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8 md:gap-0 group`}>
                
                {/* Image Area */}
                <div className="w-full md:w-7/12 relative z-10 md:h-[300px]">
                  <div className="relative h-full w-full rounded bg-teal/20 overflow-hidden shadow-xl transition-all duration-300 group-hover:bg-transparent cursor-pointer border border-lightest-navy">
                    <div className="absolute inset-0 bg-navy/40 mix-blend-multiply group-hover:bg-transparent transition-all duration-300 z-10"></div>
                     <img 
                      src={edu.imageUrl} 
                      alt={edu.institution}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1000&auto=format&fit=crop"
                      }}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                </div>

                {/* Content Area */}
                <div className={`w-full md:w-5/12 relative z-20 flex flex-col ${isEven ? 'items-start md:items-end md:text-right md:-ml-16' : 'items-start md:items-start md:text-left md:-mr-16'} pointer-events-none md:pointer-events-auto`}>
                  
                  <p className="font-mono text-teal text-xs mb-2">{edu.period}</p>
                  <h3 className="text-xl md:text-2xl font-bold text-lightest-slate mb-2 hover:text-teal transition-colors cursor-pointer">{edu.institution}</h3>
                  <h4 className="text-lg text-light-slate mb-4 font-mono">{edu.degree}</h4>

                  {/* Description Box */}
                  <div className={`bg-light-navy p-6 rounded shadow-xl text-light-slate text-sm leading-relaxed mb-6 border border-lightest-navy ${isEven ? 'md:text-right' : 'md:text-left'}`}>
                    {edu.description}
                  </div>

                  {/* Tags */}
                  {edu.tags && (
                    <ul className={`flex flex-wrap gap-3 text-xs font-mono text-slate mb-6 ${isEven ? 'justify-end' : 'justify-start'}`}>
                      {edu.tags.map(tag => (
                        <li key={tag} className="bg-lightest-navy/50 px-2 py-1 rounded text-teal">{tag}</li>
                      ))}
                    </ul>
                  )}

                </div>

              </div>
            );
          })}
        </div>
        
      </div>
    </section>
  );
};

export default Education;
