import React from 'react';
import Section from './Section';
import { motion } from 'framer-motion';

const illustrations = [
    { title: "Dreamscape", type: "Digital Illustration", color: "bg-pink-100" },
    { title: "The Thinker", type: "Oil Painting", color: "bg-blue-100" },
    { title: "Urban Pulse", type: "Mixed Media", color: "bg-yellow-100" },
    { title: "Serenity", type: "Watercolor", color: "bg-green-100" }
];

const ArtCorner = () => {
    return (
        <Section id="art-corner" className="bg-transparent">
            <div className="flex flex-col items-center w-full">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-[#5C79A9] mb-2" style={{ fontFamily: '"Picky Sway", system-ui' }}>The Art Corner</h2>
                    <h3 className="text-xl text-[#D44F4F] font-bold" style={{ fontFamily: '"Montserrat", sans-serif' }}>Illustrations & Paintings</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
                    {illustrations.map((art, i) => (
                        <motion.div
                            key={i}
                            className={`aspect-[4/5] ${art.color} rounded-xl border-4 border-white shadow-xl flex flex-col items-center justify-center p-6 relative group overflow-hidden`}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -10, rotate: i % 2 === 0 ? 2 : -2 }}
                        >
                            {/* Paper Texture Overlay */}
                            <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/paper-fibers.png")' }} />

                            <div className="w-full h-full border-2 border-[#5C79A9]/10 rounded shadow-inner flex items-center justify-center bg-white/30 backdrop-blur-sm">
                                <span className="text-[#5C79A9]/40 font-serif italic text-lg opacity-50 group-hover:opacity-100 transition-opacity">Visual Exhibit</span>
                            </div>

                            <div className="mt-4 text-center">
                                <h4 className="font-bold text-[#5C79A9] text-lg">{art.title}</h4>
                                <p className="text-xs text-[#D44F4F] font-bold uppercase tracking-widest mt-1">{art.type}</p>
                            </div>

                            {/* Decorative Tape */}
                            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-12 h-6 bg-white/60 backdrop-blur-md border border-white/20 rotate-1 shadow-sm"></div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 p-8 bg-white/40 backdrop-blur-md rounded-2xl border-2 border-[#5C79A9]/10 max-w-2xl text-center">
                    <p className="text-gray-500 italic leading-relaxed">
                        "Colors are my vocabulary, and the canvas is where I speak without rules.
                        Each piece here is a fragment of a larger story."
                    </p>
                </div>
            </div>
        </Section>
    );
};

export default ArtCorner;
