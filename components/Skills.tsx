import React from 'react';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-navy text-slate">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
           <h2 className="text-teal font-mono text-sm md:text-base font-medium mb-4">
            04. Skills & Technologies
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-lightest-slate mb-6">Technical Proficiency</h3>
          <p className="text-slate max-w-2xl mx-auto leading-relaxed">
            A comprehensive list of the languages, tools, and methodologies I've worked with throughout my academic journey and professional projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILLS.map((skillGroup, index) => (
            <div key={index} className="bg-light-navy p-6 rounded shadow-lg hover:-translate-y-2 transition-transform duration-300">
              <h3 className="text-lg font-bold text-lightest-slate mb-4 flex items-center gap-2">
                 <span className="text-teal text-sm font-mono">0{index+1}.</span>
                 {skillGroup.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((skill) => (
                  <span 
                    key={skill} 
                    className="flex items-center gap-1.5 text-xs font-mono text-slate hover:text-teal transition-colors"
                  >
                    <span className="text-teal">▹</span> {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;