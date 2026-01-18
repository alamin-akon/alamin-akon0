
import React, { useEffect, useRef } from 'react';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const subTextRef = useRef<HTMLParagraphElement>(null);
  const btnGroupRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // @ts-ignore
    const tl = gsap.timeline();
    
    tl.fromTo(containerRef.current, 
      { opacity: 0 }, 
      { opacity: 1, duration: 1 }
    )
    .fromTo(textRef.current,
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power4.out' },
      '-=0.5'
    )
    .fromTo(subTextRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.6'
    )
    .fromTo(btnGroupRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6 },
      '-=0.4'
    )
    .fromTo(imageRef.current,
      { scale: 0.8, opacity: 0, rotate: -5 },
      { scale: 1, opacity: 1, rotate: 3, duration: 1.2, ease: 'expo.out' },
      '-=1'
    );
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden pt-20" ref={containerRef}>
      {/* Dynamic Background Elements */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary-light/10 dark:bg-primary-dark/5 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent-light/5 dark:bg-accent-dark/5 blur-[150px] rounded-full"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-24">
          <div className="lg:w-3/5 text-center lg:text-left">
            <span className="inline-block mb-4 px-4 py-1 border border-primary-light/30 text-primary-light dark:text-primary-dark rounded-full text-xs font-bold tracking-widest uppercase">
              Premier Shopify Expert
            </span>
            <h1
              ref={textRef}
              className="text-6xl md:text-8xl font-black font-syne leading-[0.9] text-gray-900 dark:text-white"
            >
              ALAMIN <br /> <span className="text-primary-light dark:text-primary-dark">AKON</span>
            </h1>
            <p
              ref={subTextRef}
              className="mt-8 text-xl md:text-2xl text-gray-600 dark:text-gray-400 font-medium max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Building digital experiences that combine 
              <span className="text-gray-900 dark:text-white"> pixel-perfect design </span> 
              with high-performance code.
            </p>
            
            <div ref={btnGroupRef} className="mt-12 flex flex-col sm:flex-row justify-center lg:justify-start gap-6">
              <a
                href="#projects"
                className="group relative px-10 py-5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold rounded-full overflow-hidden transition-all duration-300"
              >
                <span className="relative z-10">VIEW PROJECTS</span>
                <div className="absolute inset-0 bg-primary-light dark:bg-primary-dark translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </a>
              <a
                href="#contact"
                className="px-10 py-5 border-2 border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white font-bold rounded-full hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors"
              >
                LET'S TALK
              </a>
            </div>
          </div>

          <div className="lg:w-2/5" ref={imageRef}>
            <div className="relative group">
               {/* Decorative frames */}
               <div className="absolute -inset-4 border border-gray-200 dark:border-gray-800 rounded-[2rem] -rotate-6 group-hover:rotate-0 transition-transform duration-700"></div>
               <div className="absolute -inset-4 border border-primary-light/20 dark:border-primary-dark/20 rounded-[2rem] rotate-3 group-hover:rotate-0 transition-transform duration-700 delay-75"></div>
               
               <div className="relative md:h-[500px] overflow-hidden rounded-[2rem] shadow-2xl bg-gray-200 dark:bg-gray-800">
                  <img
                    src="https://i.ibb.co.com/HTm7DKzz/IMG-20250920-194808-525.webp"
                    alt="Alamin Akon"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                    onError={(e) => {
                       // Fallback if the user's specific link is problematic as a raw src
                       e.currentTarget.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600&h=800";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                     <p className="text-white text-sm font-medium">Based in Dhaka, BD</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
