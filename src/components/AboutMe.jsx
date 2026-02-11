import React from 'react';
import { motion } from 'framer-motion';
import Section from './Section';

const AboutMe = () => {
    return (
        <Section id="aboutme" className="bg-transparent" autoHeight={true}>
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 w-full max-w-6xl">

                {/* Visual Side: Welcome Mat / Illustration */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="md:w-[45%] relative"
                >
                    <div className="relative z-10">
                        <img
                            src="/assets/thamannas_home.png"
                            alt="Thamanna Illustration"
                            className="w-full h-auto transition-all duration-500 scale-[1.2]"
                        />
                    </div>
                    {/* Decorative Background Shape */}
                    <div className="absolute -top-10 -left-10 w-64 h-64 bg-[#D44F4F]/5 rounded-full blur-3xl -z-10" />
                </motion.div>

                {/* Content Container */}
                <div className="md:w-[45%] ml-auto pl-12">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h2 className="text-7xl font-bold text-[#5C79A9] mb-8 leading-tight" style={{ fontFamily: '"Picky Sway", system-ui' }}>
                            <span style={{ color: '#D44F4F', fontSize: '120%' }}>Welcome</span>
                            <br />
                            to my home
                        </h2>

                        <div className="space-y-6 text-gray-600 text-base md:text-lg leading-relaxed font-medium" style={{ fontFamily: '"Montserrat", sans-serif' }}>
                            <p>
                                I’ve always believed that the best creative work feels like a lived-in home—intentional, layered, and a little bit personal.
                            </p>
                            <p>
                                You’re catching me at the entrance, where I hang up the technical side of my life to show you the heart of what I do. My days are spent at the intersection of pixels and paper, moving between the fluid lines of a digital sketch and the rigid grit of a video timeline. I’m a builder of visuals, a student of light, and a believer that even the most complex design should feel as welcoming as a front door.
                            </p>
                            <p>
                                Kick off your shoes. Stay a while.
                            </p>
                        </div>
                    </motion.div>
                </div>

            </div>
        </Section>
    );
};

export default AboutMe;
