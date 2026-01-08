import React from 'react';
import Section from './Section';
import { motion } from 'framer-motion';

const steps = [
    { name: "Observation", detail: "Scoping the environment and human behavior.", icon: "👁️" },
    { name: "Ideation", detail: "Mixing diverse concepts and rough sketching.", icon: "🧠" },
    { name: "Prototyping", detail: "Building the bones and low-fi testing.", icon: "🔧" },
    { name: "Visual Polish", detail: "Adding the flavors: Color, Type, Grid.", icon: "🎨" },
    { name: "Iteration", detail: "Continuous tasting and refining the soul.", icon: "🔄" }
];

const Kitchen = () => {
    return (
        <Section id="kitchen" className="bg-transparent">
            <div className="flex flex-col md:flex-row items-center gap-16 w-full">

                {/* Text Content */}
                <div className="md:w-1/2 text-left">
                    <h2 className="text-4xl font-bold text-[#5C79A9] mb-4" style={{ fontFamily: '"Picky Sway", system-ui' }}>The Kitchen</h2>
                    <h3 className="text-xl text-[#D44F4F] font-bold mb-6" style={{ fontFamily: '"Montserrat", sans-serif' }}>Recipe for Design</h3>
                    <p className="max-w-md text-gray-500 font-medium leading-relaxed">
                        Design is a slow-cooked process. It starts with raw curiosity,
                        requires precise measurements of user data, and ends with a
                        visual presentation that tastes just right.
                    </p>

                    {/* Visual Pot */}
                    <div className="mt-12 relative w-48 h-24 bg-[#5C79A9]/10 rounded-b-full border-x-4 border-b-4 border-[#5C79A9]/20 self-start">
                        <motion.div
                            className="absolute -top-6 left-1/2 -translate-x-1/2 text-4xl"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                        >
                            🍲
                        </motion.div>
                    </div>
                </div>

                {/* Recipe Cards */}
                <div className="md:w-1/2 flex flex-col gap-4">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.name}
                            className="bg-white/60 backdrop-blur-sm p-5 rounded-xl border border-[#5C79A9]/10 shadow-sm flex items-start gap-4"
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ x: -10, backgroundColor: "white", borderColor: "#5C79A933" }}
                        >
                            <span className="text-3xl">{step.icon}</span>
                            <div>
                                <h4 className="font-bold text-[#5C79A9]">{step.name}</h4>
                                <p className="text-sm text-gray-500 leading-tight">{step.detail}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </Section>
    );
};

export default Kitchen;
