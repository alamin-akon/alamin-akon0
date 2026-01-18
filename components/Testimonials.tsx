
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TESTIMONIALS_DATA } from '../constants';

const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 1000 : -1000,
    opacity: 0,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 1000 : -1000,
    opacity: 0,
  }),
};

const Testimonials: React.FC = () => {
  const [[page, direction], setPage] = useState([0, 0]);

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  const testimonialIndex = (page % TESTIMONIALS_DATA.length + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length;
  
  return (
    <div className="bg-gray-100 dark:bg-gray-800">
        <div className="container mx-auto px-6 py-16 md:py-24">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold font-poppins text-gray-900 dark:text-white">What Clients Say</h2>
                <div className="w-24 h-1 bg-primary-light dark:bg-primary-dark mx-auto mt-4 rounded"></div>
            </div>
            <div className="relative max-w-3xl mx-auto h-64 flex items-center justify-center">
                <AnimatePresence initial={false} custom={direction}>
                    <motion.div
                        key={page}
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                            x: { type: 'spring', stiffness: 300, damping: 30 },
                            opacity: { duration: 0.2 },
                        }}
                        className="absolute w-full"
                    >
                        <div className="bg-white dark:bg-gray-700 p-8 rounded-lg shadow-lg text-center">
                            <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">"{TESTIMONIALS_DATA[testimonialIndex].quote}"</p>
                            <p className="font-bold text-gray-900 dark:text-white">{TESTIMONIALS_DATA[testimonialIndex].author}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{TESTIMONIALS_DATA[testimonialIndex].company}</p>
                        </div>
                    </motion.div>
                </AnimatePresence>
                <button
                    className="absolute top-1/2 -translate-y-1/2 left-0 md:-left-12 p-2 rounded-full bg-white/50 dark:bg-gray-900/50 hover:bg-white dark:hover:bg-gray-900 shadow-md"
                    onClick={() => paginate(-1)}
                    aria-label="Previous testimonial"
                >
                    &lt;
                </button>
                <button
                    className="absolute top-1/2 -translate-y-1/2 right-0 md:-right-12 p-2 rounded-full bg-white/50 dark:bg-gray-900/50 hover:bg-white dark:hover:bg-gray-900 shadow-md"
                    onClick={() => paginate(1)}
                    aria-label="Next testimonial"
                >
                    &gt;
                </button>
            </div>
        </div>
    </div>
  );
};

export default Testimonials;
