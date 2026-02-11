import React from 'react';
import Section from './Section';
import { motion } from 'framer-motion';

const Bedroom = () => {
    return (
        <Section id="bedroom" className="bg-transparent" autoHeight={true}>
            <div className="grid md:grid-cols-2 gap-12 w-full max-w-6xl">

                <div className="space-y-8">
                    <div className="text-left">
                        <h2 className="text-4xl font-bold text-[#5C79A9] mb-2" style={{ fontFamily: '"Picky Sway", system-ui' }}>The Bedroom</h2>
                        <h3 className="text-xl text-[#D44F4F] font-bold mb-6" style={{ fontFamily: '"Montserrat", sans-serif' }}>Passion Project: Spot It</h3>
                    </div>

                    <div className="bg-[#bfaf8c]/10 p-8 rounded-2xl border-2 border-[#bfaf8c]/20 relative min-h-[350px] overflow-hidden">
                        {/* Header for Bulletin Board */}
                        <div className="absolute top-0 left-0 w-full h-10 bg-[#bfaf8c]/20 flex items-center px-4">
                            <span className="text-xs font-bold text-[#bfaf8c] uppercase tracking-widest">Brainstorming Board</span>
                        </div>

                        {/* Sticky Notes */}
                        <motion.div
                            className="bg-yellow-50 p-6 max-w-[240px] shadow-sm transform -rotate-2 absolute top-16 left-6 text-sm italic text-gray-600 border border-yellow-100"
                            whileHover={{ scale: 1.05, rotate: 0 }}
                        >
                            <span className="text-[#D44F4F] font-bold block mb-2 underline decoration-wavy">The Problem:</span>
                            Finding quality local hangout spots is often buried in clutter and ads. Navigation is chaotic.
                        </motion.div>

                        <motion.div
                            className="bg-white p-5 max-w-[200px] shadow-sm transform rotate-3 absolute top-32 right-8 text-xs text-gray-500 border border-[#5C79A9]/10"
                            whileHover={{ scale: 1.05, rotate: 0 }}
                        >
                            <span className="font-bold block mb-2 text-[#5C79A9]">The Search Logic:</span>
                            • Mood-based filtering<br />
                            • Hyper-local focus<br />
                            • Community "vibe" checks
                        </motion.div>
                    </div>
                </div>

                <div className="flex flex-col justify-center">
                    <div className="bg-white/40 backdrop-blur-sm p-8 rounded-3xl border-2 border-[#5C79A9]/10 shadow-sm">
                        <h3 className="text-2xl font-bold text-[#5C79A9] mb-4">Spot It: A UX Discovery</h3>
                        <p className="text-gray-600 mb-8 leading-relaxed">
                            A case study in clutter reduction. We took a chaotic search experience and refined it into a
                            serene, intuitive discovery engine for local explorers.
                        </p>

                        <div className="space-y-4">
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Visual Palette</span>
                            <div className="flex gap-4">
                                <div className="group relative">
                                    <div className="h-10 w-10 rounded-full bg-[#FF6B6B] shadow-md transition-transform group-hover:scale-125"></div>
                                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] opacity-0 group-hover:opacity-100 font-bold">#FF6B6B</span>
                                </div>
                                <div className="group relative">
                                    <div className="h-10 w-10 rounded-full bg-[#4ECDC4] shadow-md transition-transform group-hover:scale-125"></div>
                                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] opacity-0 group-hover:opacity-100 font-bold">#4ECDC4</span>
                                </div>
                                <div className="group relative">
                                    <div className="h-10 w-10 rounded-full bg-[#FFE66D] shadow-md transition-transform group-hover:scale-125"></div>
                                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] opacity-0 group-hover:opacity-100 font-bold">#FFE66D</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default Bedroom;
