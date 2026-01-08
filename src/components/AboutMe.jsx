import React from 'react';
import { motion } from 'framer-motion';
import Section from './Section';

const AboutMe = () => {
    return (
        <Section id="aboutme" className="bg-transparent pt-32">
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 w-full max-w-6xl">

                {/* Visual Side: Welcome Mat / Illustration */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="md:w-[45%] relative"
                >
                    <div className="relative z-10 bg-white p-4 rounded-2xl shadow-xl transform -rotate-3 border-2 border-[#5C79A9]/20">
                        <img
                            src="/assets/flower_girl.png"
                            alt="Thamanna Illustration"
                            className="w-full h-auto rounded-xl grayscale-[50%] hover:grayscale-0 transition-all duration-500"
                        />
                        <div className="mt-4 text-center">
                            <p className="text-[#5C79A9] font-bold text-lg" style={{ fontFamily: '"Picky Sway", system-ui' }}>Thamanna Sayed Thaha</p>
                            <p className="text-gray-400 text-xs uppercase tracking-widest font-bold">Graphic Designer | Visual Storyteller</p>
                        </div>
                    </div>
                    {/* Decorative Background Shape */}
                    <div className="absolute -top-10 -left-10 w-64 h-64 bg-[#D44F4F]/5 rounded-full blur-3xl -z-10" />
                </motion.div>

                {/* Text Side: Content */}
                <div className="md:w-1/2 flex flex-col items-start text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h2 className="text-5xl font-bold text-[#5C79A9] mb-4" style={{ fontFamily: '"Picky Sway", system-ui' }}>Welcome to my Foyer</h2>
                        <h3 className="text-2xl text-[#D44F4F] font-bold mb-6" style={{ fontFamily: '"Montserrat", sans-serif' }}>Who am I?</h3>

                        <div className="space-y-6 text-gray-600 leading-relaxed font-medium">
                            <p>
                                I am a designer driven by the belief that every brand has a soul waiting to be seen.
                                My journey began with a simple sketchbook and has evolved into a passion for
                                crafting visual narratives that resonate.
                            </p>
                            <p>
                                With a background in Graphic Design and a keen eye for detail, I specialize in
                                branding, illustration, and digital design. I love blending modern minimalism
                                with expressive artistic touches.
                            </p>
                            <div className="flex gap-4 pt-4">
                                <span className="bg-[#5C79A9]/10 text-[#5C79A9] px-4 py-2 rounded-full text-sm font-bold">Curious</span>
                                <span className="bg-[#5C79A9]/10 text-[#5C79A9] px-4 py-2 rounded-full text-sm font-bold">Passionate</span>
                                <span className="bg-[#5C79A9]/10 text-[#5C79A9] px-4 py-2 rounded-full text-sm font-bold">Creative</span>
                            </div>
                        </div>
                    </motion.div>
                </div>

            </div>
        </Section>
    );
};

export default AboutMe;
