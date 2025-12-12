
import React from 'react';
import { ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../constants';

const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-24 bg-navy text-slate overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="mb-20 flex items-center gap-4">
           <span className="text-2xl text-teal font-mono">04.</span>
           <h3 className="text-3xl md:text-4xl font-bold text-lightest-slate">Certifications & Achievements</h3>
           <div className="h-px bg-lightest-navy flex-grow max-w-xs ml-4"></div>
        </div>

        {/* Certifications List */}
        <div className="flex flex-col gap-24 md:gap-32">
          {CERTIFICATIONS.map((cert, index) => {
            // Reverse layout for every other item
            const isEven = index % 2 === 0;

            return (
              <div key={cert.id} className={`relative flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8 md:gap-0 group`}>
                
                {/* Image Area */}
                <div className="w-full md:w-7/12 relative z-10 md:h-[300px]">
                  <div className="relative h-full w-full rounded bg-teal/20 overflow-hidden shadow-xl transition-all duration-300 group-hover:bg-transparent cursor-pointer border border-lightest-navy">
                    <div className="absolute inset-0 bg-navy/40 mix-blend-multiply group-hover:bg-transparent transition-all duration-300 z-10"></div>
                     <img 
                      src={cert.imageUrl} 
                      alt={cert.title}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop"
                      }}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                </div>

                {/* Content Area */}
                <div className={`w-full md:w-5/12 relative z-20 flex flex-col ${isEven ? 'items-start md:items-end md:text-right md:-ml-16' : 'items-start md:items-start md:text-left md:-mr-16'} pointer-events-none md:pointer-events-auto`}>
                  
                  <p className="font-mono text-teal text-xs mb-2">{cert.issuer} • {cert.date}</p>
                  <h3 className="text-xl md:text-2xl font-bold text-lightest-slate mb-4 hover:text-teal transition-colors cursor-pointer">{cert.title}</h3>

                  {/* Description Box */}
                  <div className={`bg-light-navy p-6 rounded shadow-xl text-light-slate text-sm leading-relaxed mb-6 border border-lightest-navy ${isEven ? 'md:text-right' : 'md:text-left'}`}>
                    {cert.description}
                  </div>

                  {/* Tags */}
                  <ul className={`flex flex-wrap gap-3 text-xs font-mono text-slate mb-6 ${isEven ? 'justify-end' : 'justify-start'}`}>
                    {cert.tags.map(tag => (
                      <li key={tag} className="bg-lightest-navy/50 px-2 py-1 rounded text-teal">{tag}</li>
                    ))}
                  </ul>

                  {/* Links */}
                  <div className={`flex items-center gap-6 ${isEven ? 'justify-end' : 'justify-start'}`}>
                    {cert.credentialUrl && (
                      <a href={cert.credentialUrl} className="text-slate hover:text-teal transition-colors pointer-events-auto flex items-center gap-1 text-sm font-mono" aria-label="View Credential">
                         View Credential <ExternalLink size={16} />
                      </a>
                    )}
                  </div>

                </div>

              </div>
            );
          })}
        </div>
        
      </div>
    </section>
  );
};

export default Certifications;
