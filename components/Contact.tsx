import React from 'react';
import { RESUME_DATA } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-navy text-slate text-center">
      <div className="max-w-2xl mx-auto px-6">
        
        <p className="text-teal font-mono mb-4">05. What's Next?</p>
        <h2 className="text-4xl md:text-5xl font-bold text-lightest-slate mb-6">Get In Touch</h2>
        <p className="text-slate text-lg mb-12 leading-relaxed">
          I'm currently looking for new opportunities. Whether you have a question about my work, want to discuss a project, or just want to say hi, my inbox is always open!
        </p>

        <a 
          href={`mailto:${RESUME_DATA.email}`}
          className="inline-block border border-teal text-teal font-mono px-8 py-4 rounded hover:bg-teal/10 transition-all duration-300"
        >
          Say Hello
        </a>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm font-mono">
           <div className="p-4 border border-lightest-navy rounded bg-light-navy/50">
              <span className="block text-teal mb-1">Phone</span>
              <span className="text-lightest-slate">{RESUME_DATA.phone}</span>
           </div>
            <div className="p-4 border border-lightest-navy rounded bg-light-navy/50">
              <span className="block text-teal mb-1">Location</span>
              <span className="text-lightest-slate">{RESUME_DATA.location}</span>
           </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;