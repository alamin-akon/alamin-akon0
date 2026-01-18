
import React, { useEffect, useRef } from 'react';

interface AnimatedSectionProps {
  children: React.ReactNode;
  id: string;
}

const AnimatedSection: React.FC<AnimatedSectionProps> = ({ children, id }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // @ts-ignore
    gsap.fromTo(sectionRef.current,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      }
    );
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      className="py-24 md:py-32"
    >
      {children}
    </section>
  );
};

export default AnimatedSection;
