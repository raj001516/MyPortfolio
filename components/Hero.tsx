import React, { useState } from 'react';

const Hero: React.FC = () => {
  // State to handle image loading error
  const [imgSrc, setImgSrc] = useState("/raj_profile.jpg");

  const handleImageError = () => {
    // Fallback image if local file is missing
    setImgSrc("images/raj_profile.jpg.jpg");
  };

  return (
    <section id="home" className="relative min-h-screen pt-20 overflow-hidden bg-navy flex flex-col justify-center">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        
        {/* Main Content Layout */}
        <div className="relative flex flex-col md:flex-row items-center justify-center min-h-[600px] md:min-h-[800px]">
          
          {/* Background Typography */}
          <div className="absolute top-10 md:top-20 w-full flex justify-between md:justify-center items-center pointer-events-none z-0 select-none">
            <span className="font-sans font-black text-6xl md:text-9xl text-lightest-slate/5 md:-translate-x-48">HEY,</span>
            <span className="font-sans font-black text-6xl md:text-9xl text-lightest-slate/5 md:translate-x-48">THERE</span>
          </div>

          {/* Central Image */}
          <div className="relative z-10 mt-16 md:mt-0 group">
            <div className="w-64 h-64 md:w-[400px] md:h-[400px] relative">
              {/* Profile Image with Fallback */}
              <div className="absolute inset-0 bg-teal rounded-full opacity-20 blur-2xl group-hover:opacity-30 transition-opacity duration-500"></div>
              <img 
                src={imgSrc}
                onError={handleImageError}
                alt="Raj Singh" 
                className="w-full h-full object-cover rounded-full shadow-2xl border-2 border-teal/50 grayscale hover:grayscale-0 transition-all duration-500 bg-light-navy"
              />
              
              {/* Floating Badge (Left) */}
              <div className="absolute top-1/2 -left-8 md:-left-24 transform -translate-y-1/2 bg-light-navy/90 backdrop-blur-md py-2 px-4 md:py-3 md:px-6 rounded border border-teal/20 shadow-xl flex items-center gap-3">
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-teal"></span>
                </div>
                <span className="text-xs md:text-sm font-mono text-lightest-slate">Open to work</span>
              </div>
            </div>
          </div>

          {/* Bottom Text Layers */}
          
          {/* Bottom Left: I AM NAME */}
          <div className="md:absolute md:bottom-32 md:left-0 text-center md:text-left mt-12 md:mt-0 z-20">
            <p className="text-teal font-mono mb-2 ml-1">Hi, my name is</p>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-lightest-slate mb-2">
              Raj Singh.
            </h2>
            <h3 className="text-4xl md:text-6xl font-bold tracking-tight text-slate">
              I build things for the web.
            </h3>
          </div>

          {/* Bottom Right: Description */}
          <div className="md:absolute md:bottom-32 md:right-0 text-center md:text-right mt-8 md:mt-0 z-20 max-w-sm ml-auto mr-auto md:mr-0">
             <p className="text-slate text-sm md:text-base leading-relaxed mb-6">
               I'm a software developer specialized in building (and occasionally designing) exceptional digital experiences. Currently, I'm focused on full-stack development.
             </p>
             <div className="flex justify-center md:justify-end gap-4">
               <a href="#projects" className="px-6 py-3 border border-teal text-teal font-mono text-sm rounded hover:bg-teal/10 transition-colors">
                 Check out my work!
               </a>
             </div>
          </div>

        </div>
      </div>
      
    </section>
  );
};

export default Hero;