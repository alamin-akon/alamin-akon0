
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ExperienceTimeline from './components/ExperienceTimeline';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { ThemeProvider } from './hooks/useTheme';
import AnimatedSection from './components/AnimatedSection';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-200 font-sans transition-colors duration-300 selection:bg-primary-light/30">
        <Header />
        <main className="">
          <Hero />
          <AnimatedSection id="about">
            <About />
          </AnimatedSection>
          <AnimatedSection id="experience">
            <ExperienceTimeline />
          </AnimatedSection>
          <AnimatedSection id="skills">
            <Skills />
          </AnimatedSection>
          <AnimatedSection id="projects">
            <Projects />
          </AnimatedSection>
          <AnimatedSection id="testimonials">
            <Testimonials />
          </AnimatedSection>
          <AnimatedSection id="contact">
            <Contact />
          </AnimatedSection>
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default App;
