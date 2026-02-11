import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Section from './Section';

const FloorPlan = () => {
    const [floor, setFloor] = useState(1);

    const toggleFloor = () => setFloor(floor === 1 ? 2 : 1);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <Section id="floor-plan" className="bg-transparent flex flex-col items-center justify-center py-20 min-h-screen">
            <div className="text-center mb-8 z-10">
                <h2 className="text-4xl font-bold text-[#5C79A9] mb-2" style={{ fontFamily: '"Picky Sway", system-ui' }}>The Blueprint</h2>
                <p className="text-gray-500 font-medium" style={{ fontFamily: '"Montserrat", sans-serif' }}>A map of my creative sanctuary</p>
            </div>

            {/* Scale & Main House Container */}
            <div className="relative w-full max-w-5xl aspect-[4/3] md:aspect-[16/10] p-0">

                {/* PROJECTING BALCONY (Floor 2 Only) */}
                <AnimatePresence>
                    {floor === 2 && (
                        <motion.div
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: 20, opacity: 0 }}
                            className="absolute left-[-40px] md:left-[-80px] top-[20%] w-[60px] md:w-[100px] h-[40%] bg-slate-50 border-4 border-[#5C79A9] border-r-0 rounded-l-lg shadow-lg z-0 overflow-hidden"
                            style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(92,121,169,0.1) 10px, rgba(92,121,169,0.1) 11px)' }}
                        >
                            <div className="flex items-center justify-center h-full rotate-90">
                                <span className="text-gray-400 font-bold text-[8px] md:text-[10px] uppercase tracking-widest whitespace-nowrap">Balcony (The View)</span>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Main House Box */}
                <div className="relative w-full h-full bg-white border-[6px] border-[#5C79A9] rounded-sm shadow-2xl overflow-hidden z-10">
                    {/* Blueprint Grid Overlay REMOVED based on user request */}

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={floor}
                            initial={{ opacity: 0, scale: 0.99 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.01 }}
                            transition={{ duration: 0.4 }}
                            className="relative w-full h-full p-4 md:p-8"
                        >
                            {/* Floor Indicator Badge */}
                            <div className="absolute top-4 right-4 bg-white border-2 border-[#5C79A9] text-[#5C79A9] px-4 py-1 font-bold tracking-widest uppercase text-xs md:text-sm z-30">
                                {floor === 1 ? 'Lvl 01: Ground' : 'Lvl 02: Upper'}
                            </div>

                            {/* --- ARCHITECTURAL LAYOUT --- */}
                            <div className="relative w-full h-full border-2 border-[#5C79A9]/20">

                                {floor === 1 ? (
                                    /* GROUND FLOOR: Realistic Flow */
                                    <div className="grid grid-cols-12 grid-rows-12 h-full w-full relative">

                                        {/* FOYER (Top Left) */}
                                        <div
                                            onClick={() => scrollToSection('aboutme')}
                                            className="col-span-4 row-span-4 border-r-4 border-b-4 border-[#5C79A9] flex flex-col items-center justify-center bg-[#5C79A9]/5 hover:bg-[#5C79A9]/10 transition-colors cursor-pointer group relative"
                                        >
                                            {/* MAIN ENTRANCE DOOR (Left Side, Upper) */}
                                            <div className="absolute left-0 top-1/4 w-1 h-12 bg-white border-l-4 border-r-2 border-[#5C79A9] z-20 flex items-center justify-center">
                                                <div className="w-4 h-4 border-2 border-[#5C79A9] rounded-full -ml-4 bg-white" />
                                            </div>

                                            {/* Window (Top Wall) */}
                                            <div className="absolute top-0 left-1/3 w-12 h-1 bg-[#5C79A9] rounded-b-sm" />

                                            <span className="text-[#5C79A9] font-bold text-sm md:text-lg uppercase tracking-wider">Foyer</span>
                                            <span className="text-[#5C79A9]/60 text-[10px] md:text-xs font-bold">(About Me)</span>

                                            {/* DOOR TO LIVING ROOM (Right Wall) */}
                                            <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-4 h-12 bg-white z-10 flex items-center justify-center">
                                                <div className="w-full h-full border-r-2 border-[#5C79A9]/20" />
                                            </div>
                                        </div>

                                        {/* LIVING ROOM (Top & Middle Right) */}
                                        <div
                                            onClick={() => scrollToSection('living-room')}
                                            className="col-span-8 row-span-8 border-b-4 border-[#5C79A9] flex flex-col items-center justify-center bg-white hover:bg-[#5C79A9]/5 transition-colors cursor-pointer group relative"
                                        >
                                            {/* Windows (Top and Right Walls) */}
                                            <div className="absolute top-0 left-1/2 w-20 h-1.5 bg-[#5C79A9] rounded-b-sm" />
                                            <div className="absolute right-0 top-1/3 h-16 w-1.5 bg-[#5C79A9] rounded-l-sm" />

                                            {/* --- FURNITURE --- */}
                                            {/* Centered 3-Seater Couch (Top) */}
                                            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-32 h-10 border-2 border-[#5C79A9]/40 rounded-sm bg-white flex justify-around items-center">
                                                <div className="w-8 h-full border-r border-[#5C79A9]/20" />
                                                <div className="w-8 h-full border-r border-[#5C79A9]/20" />
                                                <div className="w-8 h-full" />
                                            </div>

                                            {/* Centered Coffee Table */}
                                            <div className="absolute top-20 left-1/2 -translate-x-1/2 w-16 h-10 border border-[#5C79A9]/30 rounded-sm bg-[#5C79A9]/5" />

                                            {/* Larger Book Shelf (Along Right wall) */}
                                            <div className="absolute right-2 bottom-4 w-24 h-6 border-2 border-[#5C79A9]/40 rounded-sm bg-white flex items-center justify-around px-1">
                                                <div className="w-[1px] h-full bg-[#5C79A9]/20" />
                                                <div className="w-[1px] h-full bg-[#5C79A9]/20" />
                                                <div className="w-[1px] h-full bg-[#5C79A9]/20" />
                                            </div>

                                            {/* Armchair adjacent to Right Window */}
                                            <div className="absolute right-2 top-1/3 h-12 w-8 border-2 border-[#5C79A9]/40 rounded-sm bg-white" />



                                            <span className="text-[#5C79A9] font-bold text-sm md:text-lg uppercase tracking-wider relative z-10">Living Room</span>
                                            <span className="text-[#5C79A9]/60 text-[10px] md:text-xs font-bold relative z-10">(Testimonials & Education)</span>
                                        </div>

                                        {/* KITCHEN (Bottom Left/Middle) */}
                                        <div
                                            onClick={() => scrollToSection('kitchen')}
                                            className="col-span-8 row-span-4 border-r-4 border-[#5C79A9] flex flex-col items-center justify-center bg-[#5C79A9]/5 hover:bg-[#5C79A9]/10 transition-colors cursor-pointer group relative"
                                        >
                                            {/* --- FURNITURE: Detailed Kitchen Layout --- */}
                                            {/* --- FURNITURE: Detailed Kitchen Layout --- */}
                                            {/* Full Length Slab (Bottom Wall) */}
                                            <div className="absolute bottom-0 left-0 w-full h-6 border-t-2 border-[#5C79A9]/30 bg-white" />

                                            {/* Fridge (Left Side, Bottom aligned) */}
                                            <div className="absolute bottom-1 left-1 w-12 h-10 border-2 border-[#5C79A9]/40 bg-white rounded-sm flex items-center justify-center">
                                                <div className="w-1 h-6 bg-[#5C79A9]/20 rounded-full" />
                                            </div>

                                            {/* Hob & Chimney (Wall-aligned, away from stairs pathway) */}
                                            <div className="absolute bottom-1 left-16 w-12 h-4 border-2 border-[#5C79A9]/40 bg-white rounded-sm flex justify-around p-0.5">
                                                <div className="w-2.5 h-2.5 rounded-full border border-[#5C79A9]/30" />
                                                <div className="w-2.5 h-2.5 rounded-full border border-[#5C79A9]/30" />
                                            </div>
                                            <div className="absolute bottom-6 left-[68px] w-10 h-1.5 bg-[#5C79A9]/40 rounded-full blur-[1px]" /> {/* Chimney hint */}

                                            {/* Kitchen Island (Center) */}
                                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-12 border-2 border-[#5C79A9]/40 rounded-sm bg-white" />

                                            <span className="text-[#5C79A9] font-bold text-sm md:text-lg uppercase tracking-wider relative z-20">Kitchen</span>
                                            <span className="text-[#5C79A9]/60 text-[10px] md:text-xs font-bold relative z-20">(Recipe for Design)</span>
                                        </div>

                                        {/* STAIRS (Fixed Bottom Right) */}
                                        <div onClick={toggleFloor} className="col-span-4 row-span-4 flex flex-col items-center justify-center bg-[#D44F4F]/5 hover:bg-[#D44F4F]/10 transition-colors cursor-pointer group border-l-4 border-[#5C79A9] border-t-4 border-t-[#5C79A9] border-dashed relative">
                                            {/* Door visual to Living Room (Top) */}
                                            <div className="absolute top-[-6px] left-1/2 -translate-x-1/2 w-12 h-3 bg-white z-20 flex items-center justify-center">
                                                <div className="w-full h-full border-x-2 border-[#5C79A9]/20" />
                                            </div>

                                            <span className="text-[#D44F4F] font-bold text-sm md:text-lg uppercase tracking-wider relative z-20">Stairs</span>
                                            <span className="text-[#D44F4F]/60 text-[10px] md:text-xs font-bold relative z-20">(Go Up)</span>
                                        </div>
                                    </div>
                                ) : (
                                    /* UPPER FLOOR: Direct Flow */
                                    <div className="grid grid-cols-12 grid-rows-12 h-full w-full relative">

                                        {/* BEDROOM (Top Left/Middle) */}
                                        <div
                                            onClick={() => scrollToSection('bedroom')}
                                            className="col-span-8 row-span-8 border-r-4 border-b-4 border-[#5C79A9] flex flex-col items-center justify-center bg-[#5C79A9]/5 hover:bg-[#5C79A9]/10 transition-colors cursor-pointer group relative"
                                        >
                                            {/* Window (Top Wall) */}
                                            <div className="absolute top-0 left-1/4 w-16 h-1.5 bg-[#5C79A9] rounded-b-sm" />

                                            {/* --- FURNITURE: Bed Frame (Centered horizontally) --- */}
                                            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-40 border-2 border-[#5C79A9]/40 rounded-sm bg-white flex flex-col">
                                                <div className="h-8 border-b border-[#5C79A9]/20 w-full bg-[#5C79A9]/5" /> {/* Headboard/Pillow area */}
                                            </div>

                                            {/* SLIDING DOOR TO BALCONY (Left wall) */}
                                            <div className="absolute left-[-6px] top-1/4 w-3 h-1/2 bg-white flex flex-col items-center justify-around py-1 shadow-sm z-20">
                                                <div className="w-0.5 h-1/3 bg-[#5C79A9] rounded-full" />
                                                <div className="w-0.5 h-1/3 bg-[#5C79A9] rounded-full" />
                                            </div>

                                            <span className="text-[#5C79A9] font-bold text-sm md:text-lg uppercase tracking-wider relative z-30">Bedroom</span>
                                            <span className="text-[#5C79A9]/60 text-[10px] md:text-xs font-bold relative z-30">(Passion Project)</span>

                                            {/* DOOR TO WORK SPACE (Bottom Wall) */}
                                            <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-12 h-3 bg-white z-10" />

                                            {/* DOOR TO ART CORNER (Right Wall - Top Half) */}
                                            <div className="absolute right-[-4px] top-[20%] w-4 h-10 bg-white z-10" />

                                            {/* DOOR TO WASHROOM (Right Wall - Bottom Half) */}
                                            <div className="absolute right-[-4px] bottom-10 w-4 h-8 bg-white z-10" />
                                        </div>

                                        {/* ART CORNER (Top Right) */}
                                        <div
                                            onClick={() => scrollToSection('art-corner')}
                                            className="col-span-4 row-span-5 border-b-4 border-[#5C79A9] flex flex-col items-center justify-center bg-white hover:bg-[#5C79A9]/5 transition-colors cursor-pointer group relative"
                                        >
                                            {/* Window (Right Wall) */}
                                            <div className="absolute right-0 top-1/2 -translate-y-1/2 h-12 w-1.5 bg-[#5C79A9] rounded-l-sm" />

                                            <span className="text-[#5C79A9] font-bold text-sm md:text-lg uppercase tracking-wider relative z-20">Art Corner</span>
                                            <span className="text-[#5C79A9]/60 text-[10px] md:text-xs font-bold relative z-20">(Illustrations)</span>
                                        </div>

                                        {/* WASHROOM (Middle Right) */}
                                        <div
                                            onClick={() => scrollToSection('washroom')}
                                            className="col-span-4 row-span-3 border-b-4 border-[#5C79A9] flex flex-col items-center justify-center bg-[#5C79A9]/5 hover:bg-[#5C79A9]/10 transition-colors cursor-pointer group relative"
                                        >
                                            {/* Window (Right Wall) */}
                                            <div className="absolute right-0 top-1/2 -translate-y-1/2 h-6 w-1.5 bg-[#5C79A9] rounded-l-sm" />

                                            {/* --- FURNITURE: Vanity Unit (Top wall, away from entrance) --- */}
                                            <div className="absolute top-0 right-2 w-12 h-4 border-2 border-[#5C79A9]/40 rounded-b-sm bg-white" />

                                            <span className="text-[#5C79A9] font-bold text-sm md:text-lg uppercase tracking-wider relative z-20">Washroom</span>
                                            <span className="text-[#5C79A9]/60 text-[10px] md:text-xs font-bold relative z-20">(Contacts)</span>
                                        </div>

                                        {/* WORK SPACE (Bottom Left/Middle) */}
                                        <div
                                            onClick={() => scrollToSection('work-desk')}
                                            className="col-span-8 row-span-4 border-r-4 border-[#5C79A9] flex flex-col items-center justify-center bg-white hover:bg-[#5C79A9]/5 transition-colors cursor-pointer group relative"
                                        >
                                            {/* Window (Bottom Wall only) */}
                                            <div className="absolute bottom-0 left-1/3 w-16 h-1.5 bg-[#5C79A9] rounded-t-sm" />

                                            {/* --- FURNITURE: Long Work Desk (Across bottom wall) - Resized smaller --- */}
                                            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[65%] h-6 border-2 border-[#5C79A9]/40 rounded-sm bg-white flex items-center justify-center">
                                                <div className="w-16 h-3 border border-[#5C79A9]/20 rounded-t-full mt-auto" />
                                            </div>

                                            <span className="text-[#5C79A9] font-bold text-sm md:text-lg uppercase tracking-wider relative z-10">Work Desk</span>
                                            <span className="text-[#5C79A9]/60 text-[10px] md:text-xs font-bold relative z-10">(Experience)</span>

                                            {/* DOOR TO STAIRS (Right Wall) */}
                                            <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-4 h-8 bg-white z-10" />
                                        </div>

                                        {/* STAIRS (Fixed Bottom Right) */}
                                        <div onClick={toggleFloor} className="col-span-4 row-span-4 flex flex-col items-center justify-center bg-[#D44F4F]/5 hover:bg-[#D44F4F]/10 transition-colors cursor-pointer group border-l-4 border-t-4 border-[#5C79A9] border-dashed">
                                            <span className="text-[#D44F4F] font-bold text-sm md:text-lg uppercase tracking-wider relative z-20">Stairs</span>
                                            <span className="text-[#D44F4F]/60 text-[10px] md:text-xs font-bold relative z-20">(Go Down)</span>
                                            <div className="flex flex-col gap-1 mt-2 rotate-180 opacity-30">
                                                <div className="w-10 h-1 bg-[#D44F4F]" />
                                                <div className="w-10 h-1 bg-[#D44F4F]" />
                                                <div className="w-10 h-1 bg-[#D44F4F]" />
                                            </div>
                                        </div>
                                    </div>
                                )}

                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Decorative Dimension Lines */}
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[8px] md:text-[10px] text-[#5C79A9]/40 font-mono tracking-widest uppercase z-20">
                        Scale: 1:50 | House of Creativity | 2026.01.08
                    </div>
                </div>
            </div>

            {/* Floor Switches (Bottom) */}
            <div className="flex items-center gap-4 md:gap-8 mt-12 bg-white border-2 border-[#5C79A9]/20 p-2 rounded-full shadow-lg z-20">
                <button
                    onClick={() => setFloor(1)}
                    className={`px-6 md:px-8 py-2 rounded-full font-bold text-sm transition-all ${floor === 1 ? 'bg-[#5C79A9] text-white shadow-md' : 'text-gray-400 hover:text-[#5C79A9]'}`}
                >
                    Ground
                </button>
                <button
                    onClick={() => setFloor(2)}
                    className={`px-6 md:px-8 py-2 rounded-full font-bold text-sm transition-all ${floor === 2 ? 'bg-[#5C79A9] text-white shadow-md' : 'text-gray-400 hover:text-[#5C79A9]'}`}
                >
                    Upper
                </button>
            </div>
        </Section >
    );
};

export default FloorPlan;
