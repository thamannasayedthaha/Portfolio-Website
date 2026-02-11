import React from 'react';
import Section from './Section';
import { motion, AnimatePresence } from 'framer-motion';

const steps = [
    { name: "Observation", detail: "Scoping the environment and human behavior.", icon: "👁️" },
    { name: "Ideation", detail: "Mixing diverse concepts and rough sketching.", icon: "🧠" },
    { name: "Prototyping", detail: "Building the bones and low-fi testing.", icon: "🔧" },
    { name: "Visual Polish", detail: "Adding the flavors: Color, Type, Grid.", icon: "🎨" },
    { name: "Iteration", detail: "Continuous tasting and refining the soul.", icon: "🔄" }
];

const RecipeEditorial = ({ onClose }) => {
    return (
        <motion.div
            initial={{ rotateY: -90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: -90, opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} // Spring-like ease
            style={{
                transformOrigin: "left center",
                transformStyle: "preserve-3d",
                perspective: "1000px"
            }}
            className="w-[115%] -mr-[15%] bg-[#fdfbf7] p-8 md:p-12 shadow-2xl rounded-sm relative border border-[#e3dacd] font-['Montserrat']"
        >
            {/* Texture Overlay */}
            <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")' }}></div>

            {/* Paperclip & Photo */}
            <div className="absolute -top-4 right-12 z-20 transform rotate-3">
                <div className="w-8 h-20 border-4 border-[#5C79A9] rounded-full absolute -top-4 left-1/2 -translate-x-1/2 z-30"></div> {/* Simplified Paperclip */}
                <div className="w-24 h-24 bg-gray-200 border-4 border-white shadow-md transform rotate-3 p-1">
                    <div className="w-full h-full bg-[#5C79A9]/20 flex items-center justify-center text-[10px] text-[#5C79A9] font-bold">UI SNAP</div>
                </div>
            </div>

            {/* Close Button */}
            <button
                onClick={onClose}
                className="absolute top-6 right-6 z-50 text-gray-400 hover:text-[#D44F4F] transition-colors"
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>

            {/* Header Section */}
            <div className="mb-10 text-center relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-[#2c3e50] mb-3 leading-tight">
                    The Polymath’s Masterpiece:<br />
                    <span className="text-[#5C79A9] text-2xl md:text-3xl italic">A Multi-Disciplinary Design Recipe</span>
                </h2>
                <div className="w-16 h-1 bg-[#D44F4F] mx-auto mb-4"></div>
                <p className="text-gray-600 italic text-sm md:text-base max-w-lg mx-auto leading-relaxed">
                    How a Master’s in Policy and a Bachelor’s in Psych/Lit create a uniquely rigorous approach to UX.
                </p>
            </div>

            {/* Grid Layout: Ingredients & Method */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 relative z-10">

                {/* LEFT COLUMN: Ingredients */}
                <div className="space-y-6">
                    <h3 className="text-xl font-bold text-[#D44F4F] uppercase tracking-wider border-b-2 border-[#D44F4F]/20 pb-2">The Ingredients</h3>
                    <ul className="space-y-4">
                        <li className="flex gap-3">
                            <span className="font-bold text-[#2c3e50] shrink-0">1 Cup</span>
                            <span className="text-gray-700 leading-snug"><strong className="text-[#5C79A9]">Economic Development (Master’s)</strong>: For systemic logic and sustainable product growth.</span>
                        </li>
                        <li className="flex gap-3">
                            <span className="font-bold text-[#2c3e50] shrink-0">2 Cups</span>
                            <span className="text-gray-700 leading-snug"><strong className="text-[#5C79A9]">Behavioral Psychology</strong>: To reduce cognitive friction and map user mental models.</span>
                        </li>
                        <li className="flex gap-3">
                            <span className="font-bold text-[#2c3e50] shrink-0">A Dash</span>
                            <span className="text-gray-700 leading-snug"><strong className="text-[#5C79A9]">English Literature</strong>: To ensure every microcopy and user journey follows a compelling narrative arc.</span>
                        </li>
                        <li className="flex gap-3">
                            <span className="font-bold text-[#2c3e50] shrink-0">Heaping</span>
                            <span className="text-gray-700 leading-snug"><strong className="text-[#5C79A9]">Spoonfuls of Atomic UI</strong>: Using Figma and Adobe Suite for scalable, accessible visual systems.</span>
                        </li>
                    </ul>

                    {/* Marginalia */}
                    <div className="mt-8 transform -rotate-2">
                        <p className="font-['Bad_Script'] text-[#5C79A9] text-lg md:text-xl">
                            Tip: For a richer experience, serve with a side of motion design.
                        </p>
                    </div>
                </div>

                {/* RIGHT COLUMN: Method */}
                <div className="space-y-6">
                    <h3 className="text-xl font-bold text-[#D44F4F] uppercase tracking-wider border-b-2 border-[#D44F4F]/20 pb-2">The Method</h3>
                    <ol className="space-y-5 list-decimal list-outside pl-4 marker:text-[#D44F4F] marker:font-bold">
                        <li className="pl-2">
                            <strong className="text-[#2c3e50] block mb-1">Sift the Data</strong>
                            <span className="text-gray-600 text-sm leading-relaxed">Filter business requirements through the lens of policy analysis to find the core problem.</span>
                        </li>
                        <li className="pl-2">
                            <strong className="text-[#2c3e50] block mb-1">Infuse with Empathy</strong>
                            <span className="text-gray-600 text-sm leading-relaxed">Apply Gestalt principles and psychological triggers to create an intuitive wireframe.</span>
                        </li>
                        <li className="pl-2">
                            <strong className="text-[#2c3e50] block mb-1">Draft the Script</strong>
                            <span className="text-gray-600 text-sm leading-relaxed">Write the story of the user journey, ensuring a clear 'beginning' (onboarding) and 'climax' (value delivery).</span>
                        </li>
                        <li className="pl-2">
                            <strong className="text-[#2c3e50] block mb-1">Plate with Precision</strong>
                            <span className="text-gray-600 text-sm leading-relaxed">Finalize the UI with high-fidelity polish, focusing on hierarchy, typography, and contrast.</span>
                        </li>
                        <li className="pl-2">
                            <strong className="text-[#2c3e50] block mb-1">Taste Test</strong>
                            <span className="text-gray-600 text-sm leading-relaxed">Perform accessibility audits and user testing to adjust the 'seasoning.'</span>
                        </li>
                    </ol>
                </div>
            </div>

            {/* FOOTER: Sidebars */}
            <div className="mt-12 pt-6 border-t-2 border-[#e3dacd] grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
                {/* Nutrition Facts */}
                <div className="bg-white/50 p-4 border border-gray-200">
                    <h4 className="font-bold text-xs uppercase text-gray-500 mb-2 tracking-widest">Nutrition Facts</h4>
                    <div className="space-y-1 text-sm text-[#2c3e50]">
                        <div className="flex justify-between border-b border-gray-200 pb-1"><span>Logic</span> <span>100%</span></div>
                        <div className="flex justify-between border-b border-gray-200 pb-1"><span>Empathy</span> <span>100%</span></div>
                        <div className="flex justify-between border-b border-gray-200 pb-1"><span>Caffeine</span> <span>150%</span></div>
                        <div className="flex justify-between"><span>Detail</span> <span>100%</span></div>
                    </div>
                </div>

                {/* Storage */}
                <div className="bg-white/50 p-4 border border-gray-200">
                    <h4 className="font-bold text-xs uppercase text-gray-500 mb-2 tracking-widest">Storage</h4>
                    <p className="text-xs text-gray-600 leading-relaxed">
                        Best kept in a fast-paced, collaborative environment. Avoid stagnation.
                    </p>
                </div>

                {/* Allergy Warning */}
                <div className="bg-white/50 p-4 border border-gray-200">
                    <h4 className="font-bold text-xs uppercase text-gray-500 mb-2 tracking-widest">Allergy Warning</h4>
                    <p className="text-xs text-gray-600 leading-relaxed">
                        This recipe is 100% free of Dark Patterns and inaccessible UI.
                    </p>
                </div>
            </div>

        </motion.div>
    );
};

const Kitchen = () => {
    const [isRecipeOpen, setIsRecipeOpen] = React.useState(false);
    const [isHovered, setIsHovered] = React.useState(false);

    return (
        <Section id="kitchen" className="bg-transparent -mt-[800px]" autoHeight={true}>
            <div className="flex flex-col items-start gap-8 w-full pl-0 md:pl-10">

                {/* Text Content */}
                <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-start h-full">

                    {/* LEFT COLUMN: Illustrations & CTA */}
                    <div className="relative w-full h-[600px] md:h-auto flex items-start justify-center md:block">
                        {/* View Recipe CTA - Positioned to the LEFT and OUTSIDE the illustration */}
                        <motion.div
                            className="absolute -left-[25%] top-[75%] z-20 bg-white border-2 border-[#5C79A9] rounded-full px-8 py-3 shadow-md flex items-center gap-3 cursor-pointer hover:bg-[#f0f4f8] transition-colors"
                            onClick={() => setIsRecipeOpen(true)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}
                        >
                            <span className="text-[#5C79A9] text-base font-medium tracking-wide whitespace-nowrap" style={{ fontFamily: '"Montserrat", sans-serif' }}>
                                View Recipe
                            </span>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5C79A9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M9 18l6-6-6-6" />
                            </svg>
                        </motion.div>

                        {/* Illustrations Container - Filling Left Half - SCALED UP MASSIVELY (230%) */}
                        <div className="relative w-[230%] max-w-none -ml-[10%] aspect-[4/3] md:min-h-[600px]">
                            {/* Kitchen Background - STATIC */}
                            <img
                                src="/assets/kitchen.png"
                                alt="Kitchen Design Process"
                                className="absolute inset-0 w-full h-full object-contain object-left-top z-0 transition-all duration-300 ease-in-out"
                                style={{
                                    filter: isHovered ? 'brightness(0.6)' : 'brightness(1)',
                                }}
                            />
                            {/* Book Overlay - CLICKABLE (Center Scaling) - ON TOP */}
                            <motion.img
                                src="/assets/recipe book.png"
                                alt="Recipe Book Overlay"
                                className="absolute inset-0 w-full h-full object-contain object-left-top z-10 cursor-pointer"
                                style={{ transformOrigin: 'center center' }}
                                transition={{ duration: 0.3 }}
                                onClick={() => setIsRecipeOpen(true)}
                                // whileHover={{ scale: 1.05 }}
                                onMouseEnter={() => setIsHovered(true)}
                                onMouseLeave={() => setIsHovered(false)}
                            />
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Heading OR Recipe Editorial */}
                    <div className="flex flex-col justify-start items-end h-full pt-16 md:pt-0 relative perspective-[1500px] z-30">
                        <AnimatePresence mode="wait">
                            {!isRecipeOpen ? (
                                <motion.div
                                    key="heading"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20, transition: { duration: 0.3 } }}
                                    className="w-full h-full flex flex-col justify-start items-end relative translate-y-[25%]"
                                >
                                    <h2 className="text-6xl md:text-8xl font-bold text-[#5C79A9] leading-none text-right" style={{ fontFamily: '"Picky Sway", system-ui' }}>
                                        The <br />
                                        <span className="text-[#D44F4F]">Kitchen</span>
                                    </h2>
                                    <p className="mt-8 text-gray-600 text-base md:text-lg leading-relaxed font-medium max-w-md text-right" style={{ fontFamily: '"Montserrat", sans-serif' }}>
                                        Mixing the rigor of Economics, the empathy of Psychology, and the precision of Graphic Design. Pull up the recipe to see how I plate high-fidelity experiences from raw interdisciplinary ingredients.
                                    </p>
                                </motion.div>
                            ) : (
                                <div className="w-full h-auto">
                                    <RecipeEditorial key="recipe" onClose={() => setIsRecipeOpen(false)} />
                                </div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

            </div>
        </Section>
    );
};

export default Kitchen;
