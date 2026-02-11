import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Section from './Section';
import SakuraRain from './SakuraRain';

const ROTATING_TEXTS = [
    "Graphic designer",
    "UI/UX enthusiast",
    "Illustrator",
    "Artist",
    "Foodie",
    "Shutterbug"
];

const Facade = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prevIndex) => (prevIndex + 1) % ROTATING_TEXTS.length);
        }, 2500); // Change every 2.5 seconds
        return () => clearInterval(interval);
    }, []);

    return (
        <Section id="facade" className="relative align-top justify-center pt-4 overflow-hidden min-h-screen flex flex-col items-center">
            <SakuraRain />

            {/* --- TOP LEFT: Rotating Text --- */}
            <div className="absolute top-6 left-6 md:top-12 md:left-12 z-20">
                <div className="h-8 relative overflow-hidden w-64">
                    <AnimatePresence mode="wait">
                        <motion.p
                            key={index}
                            className="text-base md:text-lg font-medium text-gray-600 absolute top-0 left-0"
                            style={{ fontFamily: '"Montserrat", sans-serif' }}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                        >
                            {ROTATING_TEXTS[index]}
                        </motion.p>
                    </AnimatePresence>
                </div>
            </div>

            {/* --- TOP RIGHT: Name --- */}
            <div className="absolute top-6 right-6 md:top-12 md:right-12 z-20 text-right">
                <h2
                    className="text-base md:text-lg font-bold text-gray-600"
                    style={{ fontFamily: '"Montserrat", sans-serif' }}
                >
                    Thamanna Sayed Thaha
                </h2>
            </div>

            {/* --- CENTER LAYER 0: Background Text "Hola!" --- */}
            <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none mb-24">
                <motion.h1
                    className="leading-none drop-shadow-sm select-none"
                    style={{ fontFamily: '"Picky Sway", system-ui' }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                >
                    <span className="text-9xl md:text-[27rem]" style={{ color: '#D44F4F' }}>Hola!</span>
                </motion.h1>
            </div>

            {/* --- CENTER LAYER 1: Illustration & CTA (GROUPED) --- */}
            <div className="relative z-10 flex flex-col items-center justify-start flex-grow pointer-events-none" style={{ marginTop: '35vh' }}>

                <motion.div
                    className="relative flex flex-col items-center"
                    animate={{ y: [-10, -25, -10] }}
                    transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                >
                    {/* Illustration */}
                    <img
                        src="/assets/flower_girl.png"
                        alt="Thamanna with a flower"
                        className="w-full max-w-md md:max-w-xl max-h-[50vh] object-contain drop-shadow-xl transform scale-[1.76] origin-bottom center"
                    />

                    {/* CTA: Inside animation group. */}
                    <div className="z-30 -mt-4 pointer-events-auto flex flex-col items-center translate-x-[12%]">
                        <motion.div
                            onClick={() => {
                                const element = document.getElementById('floor-plan');
                                if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            }}
                            className="bg-white border-2 border-[#5C79A9] rounded-full px-12 py-3 shadow-md flex flex-col items-center cursor-pointer"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            whileHover={{ scale: 1.05 }}
                        >
                            <p
                                className="text-[#5C79A9] text-base font-medium tracking-wide mb-0"
                                style={{ fontFamily: '"Montserrat", sans-serif' }}
                            >
                                Explore More
                            </p>
                        </motion.div>

                        {/* 2 Chevron Arrows (No stick) */}
                        <motion.div
                            animate={{ y: [0, 6, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                            className="mt-2 flex flex-col items-center text-[#5C79A9]"
                        >
                            {/* Chevron 1 */}
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M6 9l6 6 6-6" />
                            </svg>
                            {/* Chevron 2 */}
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="-mt-3">
                                <path d="M6 9l6 6 6-6" />
                            </svg>
                        </motion.div>
                    </div>
                </motion.div>

            </div>

        </Section>
    );
};

export default Facade;
