import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Section from './Section';

const contacts = [
    { name: "LinkedIn", link: "#", icon: "💼", color: "text-blue-600" },
    { name: "Instagram", link: "#", icon: "📸", color: "text-pink-600" },
    { name: "Behance", link: "#", icon: "🎨", color: "text-blue-500" },
    { name: "Email", link: "mailto:hello@thamanna.design", icon: "✉️", color: "text-[#D44F4F]" }
];

const Washroom = () => {
    const [isMirrorClean, setIsMirrorClean] = useState(false);

    return (
        <Section id="washroom" className="bg-transparent" autoHeight={true}>
            <div className="flex flex-col md:flex-row items-center justify-center gap-16 w-full max-w-5xl">

                {/* 1. Vanity / Mirror Area */}
                <div className="md:w-1/2 flex flex-col items-center">
                    <div className="text-center mb-8">
                        <h2 className="text-4xl font-bold text-[#5C79A9] mb-2" style={{ fontFamily: '"Picky Sway", system-ui' }}>The Washroom</h2>
                        <h3 className="text-xl text-[#D44F4F] font-bold" style={{ fontFamily: '"Montserrat", sans-serif' }}>Vanity & Contacts</h3>
                    </div>

                    {/* Vanity Mirror Visual */}
                    <motion.div
                        className="relative w-full max-w-[320px] aspect-[4/5] bg-white border-8 border-gray-200 rounded-t-full shadow-2xl overflow-hidden cursor-pointer group"
                        onMouseEnter={() => setIsMirrorClean(true)}
                        onMouseLeave={() => setIsMirrorClean(false)}
                    >
                        {/* Mirror Reflection / Content */}
                        <div className="absolute inset-0 bg-blue-50/30 flex flex-col items-center justify-center p-8">
                            <AnimatePresence>
                                {isMirrorClean && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className="text-center"
                                    >
                                        <p className="text-[#5C79A9] font-bold mb-4 uppercase tracking-widest text-xs">Let's Connect</p>
                                        <div className="grid grid-cols-2 gap-4">
                                            {contacts.map((c) => (
                                                <a
                                                    key={c.name}
                                                    href={c.link}
                                                    className="flex flex-col items-center gap-1 p-2 hover:bg-white/50 rounded-lg transition-colors"
                                                >
                                                    <span className="text-2xl">{c.icon}</span>
                                                    <span className={`text-[10px] font-bold ${c.color}`}>{c.name}</span>
                                                </a>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {!isMirrorClean && (
                                <div className="text-center space-y-2 opacity-40 group-hover:opacity-0 transition-opacity">
                                    <div className="text-4xl animate-pulse">☁️</div>
                                    <p className="text-xs font-bold text-gray-400">Wipe the steam to see contacts</p>
                                </div>
                            )}
                        </div>

                        {/* Steam effect (overlay) */}
                        <motion.div
                            className="absolute inset-0 bg-white/60 backdrop-blur-md pointer-events-none"
                            animate={{ opacity: isMirrorClean ? 0 : 1 }}
                            transition={{ duration: 0.8 }}
                        />
                    </motion.div>
                </div>

                {/* 2. Text / Info */}
                <div className="md:w-1/2 text-left">
                    <div className="p-8 bg-white/40 backdrop-blur-md border-2 border-[#5C79A9]/10 rounded-3xl shadow-sm">
                        <p className="text-gray-500 italic mb-6 leading-relaxed">
                            "Refreshing my perspective and always open to new conversations.
                            Whether it's a project inquiry or just a 'Hola!', my door is always open."
                        </p>

                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-[#5C79A9]/10 flex items-center justify-center text-[#5C79A9]">📍</div>
                                <div>
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Currently In</p>
                                    <p className="font-bold text-[#5C79A9]">Bangalore, India</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-[#D44F4F]/10 flex items-center justify-center text-[#D44F4F]">⚡</div>
                                <div>
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Response Time</p>
                                    <p className="font-bold text-[#D44F4F]">Within 24 Hours</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </Section>
    );
};

export default Washroom;
