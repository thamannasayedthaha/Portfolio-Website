import React from 'react';
import { motion } from 'framer-motion';
import Section from './Section';

const experiences = [
    { title: "Graphic Design Intern", co: "Bonito Designs", period: "June 2023 - Present", detail: "Creating national campaign visuals and brand assets." },
    { title: "Freelance UI Designer", co: "Project Parvaah", period: "2022 - 2023", detail: "Redesigned donor engagement platform for better conversion." },
    { title: "Visual Designer", co: "Lyra Beauty", period: "2021", detail: "Developed product brochures and instagram storytelling visuals." }
];

const WorkDesk = () => {
    const [isResumeOpen, setIsResumeOpen] = React.useState(false);

    return (
        <Section id="work-desk" className="bg-transparent" autoHeight={true}>
            <div className="flex flex-col md:flex-row w-full items-center justify-between">
                {/* Text Area */}
                <div className="text-left w-full md:w-1/3 mb-8 md:mb-0 pl-10 md:pl-20 z-10 -translate-y-[20%]">
                    <h2 className="font-bold mb-4 leading-none" style={{ fontFamily: '"Picky Sway", system-ui' }}>
                        <span className="text-[#5C79A9] text-[5.8rem] block">The</span>
                        <span className="text-[#D44F4F] text-[5.8rem] block">Work</span>
                        <span className="text-[#5C79A9] text-[6.5rem] block mt-4">Space</span>
                    </h2>
                    <div className="mt-8 space-y-6 text-gray-600 text-base md:text-lg leading-relaxed font-medium" style={{ fontFamily: '"Montserrat", sans-serif' }}>
                        <p className="max-w-xl">
                            Grab a coffee and check out my resume. I believe design is about solving problems with empathy and style. From crafting intuitive user interfaces to weaving visual narratives, my resume captures the passion I bring to every pixel. Take a look at the blueprint of my career.
                        </p>
                    </div>
                </div>

                {/* Illustration Area */}
                <div className="w-full md:w-2/3 flex justify-end relative z-0">
                    <div className="relative w-full md:w-[160%] min-w-[600px] translate-x-[10%]">
                        {/* Non-Clickable Label/Signpost - Right Side */}
                        <div className="absolute top-1/2 -right-[5%] md:-right-[10%] transform -translate-y-1/2 bg-white border-2 border-[#5C79A9] rounded-full px-8 py-3 shadow-md flex items-center gap-3 z-20 pointer-events-none">
                            {/* Left Chevron Icon */}
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5C79A9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M15 19l-7-7 7-7" />
                            </svg>
                            <span className="text-[#5C79A9] text-base font-medium tracking-wide" style={{ fontFamily: '"Montserrat", sans-serif' }}>
                                View Resume
                            </span>
                        </div>

                        {/* Main Illustration - Clickable */}
                        <img
                            src="/assets/Portfolio (Your Story).png"
                            alt="Work Space Illustration"
                            className="w-full h-auto object-contain cursor-pointer hover:scale-[1.01] transition-transform origin-right"
                            onClick={() => setIsResumeOpen(true)}
                        />
                    </div>
                </div>
            </div>

            {/* Resume Modal */}
            {isResumeOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4" onClick={() => setIsResumeOpen(false)}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="relative w-full max-w-5xl h-[90vh] flex flex-col bg-white rounded-lg shadow-2xl overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header / Close */}
                        <div className="flex justify-between items-center p-4 bg-gray-100 border-b">
                            <h3 className="font-bold text-lg text-gray-700">Resume Preview</h3>
                            <button
                                onClick={() => setIsResumeOpen(false)}
                                className="text-gray-500 hover:text-red-500 transition-colors"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* PDF Viewer */}
                        <div className="flex-grow bg-gray-200">
                            <iframe
                                src="/assets/ThamannaSayedThaha_.pdf"
                                className="w-full h-full"
                                title="Resume PDF"
                            />
                        </div>

                        {/* Footer / Download */}
                        <div className="p-4 bg-white border-t flex justify-end">
                            <a
                                href="/assets/ThamannaSayedThaha_.pdf"
                                download="Thamanna_Resume.pdf"
                                className="px-8 py-3 bg-[#5C79A9] text-white rounded-full font-medium text-lg hover:bg-[#4a628a] transition-all flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                                </svg>
                                Download PDF
                            </a>
                        </div>
                    </motion.div>
                </div>
            )}
        </Section>
    );
};


export default WorkDesk;
