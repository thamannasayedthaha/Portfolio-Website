import React from 'react';
import { motion } from 'framer-motion';
import Section from './Section';

const experiences = [
    { title: "Graphic Design Intern", co: "Bonito Designs", period: "June 2023 - Present", detail: "Creating national campaign visuals and brand assets." },
    { title: "Freelance UI Designer", co: "Project Parvaah", period: "2022 - 2023", detail: "Redesigned donor engagement platform for better conversion." },
    { title: "Visual Designer", co: "Lyra Beauty", period: "2021", detail: "Developed product brochures and instagram storytelling visuals." }
];

const WorkDesk = () => {
    return (
        <Section id="work-desk" className="bg-transparent">
            <div className="flex flex-col md:flex-row w-full gap-16">

                {/* 1. Profile / Info Area */}
                <div className="md:w-1/3 text-left">
                    <h2 className="text-4xl font-bold text-[#5C79A9] mb-4" style={{ fontFamily: '"Picky Sway", system-ui' }}>The Work Desk</h2>
                    <h3 className="text-xl text-[#D44F4F] font-bold mb-8" style={{ fontFamily: '"Montserrat", sans-serif' }}>Work Experience</h3>

                    <div className="p-6 bg-white/40 border-2 border-[#5C79A9]/10 rounded-2xl shadow-sm italic text-gray-500 text-sm">
                        "Organized chaos is where my best work happens. From agency fast-tracks to non-profit hearts."
                    </div>
                </div>

                {/* 2. Timeline Area */}
                <div className="flex-1 relative">
                    {/* Vertical Line */}
                    <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-[#5C79A9]/20" />

                    <div className="space-y-12">
                        {experiences.map((exp, i) => (
                            <motion.div
                                key={i}
                                className="relative pl-12"
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                            >
                                {/* Dot */}
                                <div className="absolute left-[13px] top-2 w-3 h-3 rounded-full bg-[#5C79A9] border-2 border-white shadow-sm" />

                                <span className="text-xs font-bold text-[#D44F4F] uppercase tracking-widest">{exp.period}</span>
                                <h4 className="text-xl font-bold text-[#5C79A9] mt-1">{exp.title}</h4>
                                <p className="text-sm font-bold text-gray-400 mb-2">{exp.co}</p>
                                <p className="text-gray-500 text-sm leading-relaxed max-w-xl">{exp.detail}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </Section>
    );
};

export default WorkDesk;
