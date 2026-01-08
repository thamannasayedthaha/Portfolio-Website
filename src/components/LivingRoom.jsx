import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Section from './Section';

const testimonials = [
    { name: "Sarah J.", role: "Creative Director", text: "Thamanna's ability to blend logic with aesthetics is unmatched. A true asset to any team." },
    { name: "Project Parvaah", role: "NGO", text: "Her UX redesign completely transformed our donor engagement. Highly recommended!" },
    { name: "Bonito Designs", role: "Manager", text: "Incredible eye for detail. The campaign visuals were stunning." }
];

const education = [
    { degree: "B.Des in Visual Communication", school: "Design Academy", year: "2020-2024" },
    { degree: "Certification in UI/UX", school: "Google UX Course", year: "2023" },
    { degree: "Photography Diploma", school: "Pixel Institute", year: "2021" }
];

const LivingRoom = () => {
    const [isShelfOpen, setIsShelfOpen] = useState(false);

    return (
        <Section id="living-room" className="bg-transparent">
            {/* Main Content Area */}
            <div className="flex flex-col md:flex-row w-full gap-12 relative">

                {/* 1. Testimonials Area */}
                <div className="flex-1">
                    <div className="mb-10 text-left">
                        <h2 className="text-4xl font-bold text-[#5C79A9] mb-2" style={{ fontFamily: '"Picky Sway", system-ui' }}>The Living Room</h2>
                        <p className="text-gray-500 font-medium italic">What others say over coffee...</p>
                    </div>

                    <div className="space-y-6">
                        {testimonials.map((t, i) => (
                            <motion.div
                                key={i}
                                className="bg-white/40 backdrop-blur-sm p-6 rounded-2xl border-2 border-[#5C79A9]/10 shadow-sm"
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <p className="text-gray-600 text-lg mb-4 italic">"{t.text}"</p>
                                <div className="flex items-center gap-3">
                                    <h4 className="font-bold text-[#5C79A9]">{t.name}</h4>
                                    <span className="text-xs text-gray-400 uppercase tracking-widest">— {t.role}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* 2. Interactive Bookshelf (Education) */}
                <div className="md:w-1/3 flex flex-col items-center">
                    <div className="mb-6 text-center">
                        <h3 className="text-xl font-bold text-[#D44F4F]" style={{ fontFamily: '"Montserrat", sans-serif' }}>Bookshelf</h3>
                        <p className="text-xs text-gray-400 uppercase tracking-tighter">Click to see Education</p>
                    </div>

                    {/* Bookshelf Visual */}
                    <div
                        className="relative w-full max-w-[200px] h-[300px] bg-[#5C79A9]/5 border-x-8 border-b-8 border-[#5C79A9]/20 flex flex-col-reverse p-2 cursor-pointer group"
                        onClick={() => setIsShelfOpen(!isShelfOpen)}
                    >
                        {/* Shelves */}
                        <div className="absolute inset-x-0 bottom-1/3 h-2 bg-[#5C79A9]/10" />
                        <div className="absolute inset-x-0 bottom-2/3 h-2 bg-[#5C79A9]/10" />

                        {/* Animated Books */}
                        <motion.div
                            className="flex gap-1 justify-center"
                            animate={{ rotate: isShelfOpen ? -2 : 0 }}
                        >
                            <div className="w-8 h-24 bg-[#D44F4F]/80 rounded-t-sm border border-white/20" />
                            <div className="w-6 h-20 bg-[#5C79A9]/60 rounded-t-sm border border-white/20" />
                            <div className="w-10 h-28 bg-[#5C79A9]/80 rounded-t-sm border border-white/20" />
                        </motion.div>
                    </div>

                    {/* Education Modal / Overflow */}
                    <AnimatePresence>
                        {isShelfOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                className="absolute right-0 top-0 md:relative mt-4 w-full bg-white border-2 border-[#5C79A9] rounded-2xl shadow-xl p-6 z-40"
                            >
                                <div className="flex justify-between items-center mb-4">
                                    <h4 className="font-bold text-[#5C79A9]">Certificates & Degrees</h4>
                                    <button onClick={() => setIsShelfOpen(false)} className="text-gray-400 hover:text-red-500">✕</button>
                                </div>
                                <div className="space-y-4">
                                    {education.map((edu, i) => (
                                        <div key={i} className="border-b border-gray-100 last:border-0 pb-3 last:pb-0">
                                            <p className="font-bold text-gray-800 leading-tight">{edu.degree}</p>
                                            <p className="text-sm text-gray-500">{edu.school}</p>
                                            <p className="text-xs text-[#D44F4F] font-bold mt-1">{edu.year}</p>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

            </div>
        </Section>
    );
};

export default LivingRoom;
