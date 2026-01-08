import React from 'react';
import Section from './Section';
import { motion } from 'framer-motion';

const Window = () => {
    return (
        <Section id="window" className="bg-gradient-to-b from-blue-50 to-blue-200">
            <div className="w-full max-w-3xl text-center relative z-10">
                {/* Window Illustration Frame - Schematic */}
                <div className="w-[300px] h-[300px] mx-auto bg-sky-300 border-[16px] border-white shadow-2xl mb-8 relative overflow-hidden rounded-t-full">
                    <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
                        <div className="border-r-[8px] border-b-[8px] border-white/80"></div>
                        <div className="border-b-[8px] border-white/80"></div>
                        <div className="border-r-[8px] border-white/80"></div>
                        <div></div>
                    </div>
                    {/* Clouds or Greenery Animation */}
                    <motion.div
                        className="absolute md:top-10 top-20 left-10 w-20 h-20 bg-white/40 blur-xl rounded-full"
                        animate={{ x: [0, 50, 0] }}
                        transition={{ duration: 10, repeat: Infinity }}
                    ></motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                >
                    <h2 className="text-3xl font-light text-blue-900 mb-4">Thank you for visiting my home.</h2>
                    <p className="text-blue-800 mb-8 max-w-lg mx-auto leading-relaxed">
                        The door is always open for a creative chat or a hunt for the best panipuri.
                    </p>

                    <a href="mailto:hello@thamanna.design" className="inline-block bg-white text-blue-600 px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all">
                        Say Hello
                    </a>
                </motion.div>
            </div>

            <div className="absolute bottom-4 text-center w-full text-blue-900/40 text-xs font-mono">
                © 2026 Thamanna Sayed Thaha
            </div>
        </Section>
    );
};

export default Window;
