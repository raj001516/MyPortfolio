import React from 'react';
import { RESUME_DATA } from '../constants';
import { ArrowUpRight, ArrowLeft, ArrowRight } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="relative min-h-screen bg-navy text-lightest-slate overflow-hidden flex flex-col justify-between py-12 md:py-20">
      
      {/* Top Header Row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-start w-full z-10 px-6 md:px-16">
        {/* Giant Title */}
        <h2 className="text-[20vw] md:text-[13rem] leading-[0.8] font-black tracking-tighter text-lightest-slate opacity-5 font-sans select-none">
          about
        </h2>
        
        {/* CTA Button (Top Right) */}
        <div className="mt-8 md:mt-4">
           <a href="#experience" className="group flex items-center gap-3 border border-teal rounded pl-6 pr-2 py-2 text-teal hover:bg-teal/10 transition-all duration-300">
            <span className="text-sm font-mono tracking-wide">Learn More</span>
            <span className="w-8 h-8 flex items-center justify-center">
               <ArrowUpRight size={16} />
            </span>
          </a>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center relative w-full mt-10 md:mt-0">
        
        {/* Description Text */}
        <div className="w-full md:absolute md:top-20 md:right-0 px-6 md:px-16 flex justify-end z-20 mb-12 md:mb-0">
          <p className="text-slate max-w-sm text-sm md:text-lg leading-relaxed md:text-right font-medium">
             {RESUME_DATA.about}
          </p>
        </div>

        {/* Center Circular Element */}
        <div className="relative flex items-center justify-center w-[300px] h-[300px] md:w-[500px] md:h-[500px]">
           
           {/* Rotating Text Ring */}
           <div className="absolute inset-0 animate-spin-slow w-full h-full pointer-events-none opacity-80">
              <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
                <text fill="#64ffda" fontSize="8.5" fontWeight="600" letterSpacing="1.5px" style={{ fontFamily: 'Fira Code, monospace' }}>
                  <textPath href="#circlePath" startOffset="0%">
                    WEB DEVELOPER • RAJ SINGH • IT SUPPORT • BCA FINAL YEAR •
                  </textPath>
                </text>
              </svg>
           </div>
           
           {/* Center Image */}
           <div className="w-40 h-40 md:w-64 md:h-64 rounded-full overflow-hidden border-2 border-teal z-10 bg-light-navy shadow-2xl relative group">
             <img 
               src="/raj_profile.jpg" 
               alt="Raj Singh"
               onError={(e) => {
                 (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1000&auto=format&fit=crop"
               }} 
               className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
             />
             <div className="absolute inset-0 bg-teal/20 mix-blend-multiply group-hover:bg-transparent transition-all duration-300"></div>
           </div>
           
           {/* Decorative Glow */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-teal rounded-full blur-[120px] opacity-10 -z-10"></div>
        </div>

      </div>

      {/* Navigation Arrows */}
      <div className="w-full px-6 md:px-16 flex justify-between items-center z-20">
        <button 
            onClick={() => document.getElementById('home')?.scrollIntoView({behavior: 'smooth'})}
            className="w-12 h-12 rounded-full border border-teal/30 text-teal flex items-center justify-center hover:bg-teal/10 transition-all duration-300"
        >
          <ArrowLeft size={20} />
        </button>
        <button 
            onClick={() => document.getElementById('projects')?.scrollIntoView({behavior: 'smooth'})}
            className="w-12 h-12 rounded-full border border-teal/30 text-teal flex items-center justify-center hover:bg-teal/10 transition-all duration-300"
        >
          <ArrowRight size={20} />
        </button>
      </div>

    </section>
  );
};

export default About;