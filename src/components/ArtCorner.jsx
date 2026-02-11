import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Section from './Section';

const galleryCategories = [
    {
        id: 'mixed-media',
        title: 'Mixed Media',
        note: "This is where my 'Attention to Detail' gets tactile. By blending physical textures with 'Colour Soul,' I explore how different materials can tell a single story. It’s a messy, beautiful 'Recipe' for finding harmony in the unexpected.",
        images: [
            '/assets/mixed media/FI7IKmRBwcGYyMJg4O7n7Zs5Nw0.png.webp',
            '/assets/mixed media/RYg3U6CTdT3YYZd4aTSsYFBovME.png.webp',
            '/assets/mixed media/W114eeKHo1vNR7wahO3RVrUzm7g.jpg',
            '/assets/mixed media/YmvBV7BBCIhxz9JohpV8SOCGEM.png.webp',
            '/assets/mixed media/lLtHkgTCjAsYwiEHgsewg2xw4o.jpg',
            '/assets/mixed media/tjllWINGhNpzsWW1iq7x4mwLBA.jpg'
        ]
    },
    {
        id: 'abstract',
        title: 'Abstract',
        note: "A deep dive into pure 'Colour Theory'. Here, I move away from 'Macro Design' to focus on raw emotion. These pieces represent my 'Ideation' phase—where a single color can spark a whole new 'Mind Model'.",
        images: [
            '/assets/Abstract/0TkJKMLQga6lAGAQZpqKxANztjo.png.webp',
            '/assets/Abstract/2qn1aCfo9uz8gkZ08UOgsdVNl9k.jpg',
            '/assets/Abstract/KHAx2j9frNz0ocf9ABSx3W8BU.jpg',
            '/assets/Abstract/NHGxj3WJlpsliJeCc0CmWW6CuUA.jpg',
            '/assets/Abstract/PhHA1G9IDWDVYKMyuORbpQP5LY.jpg',
            '/assets/Abstract/S5xVSIiDdSRDU3JpcTfP7QH64UE.jpg'
        ]
    },
    {
        id: 'portraits',
        title: 'Portraits',
        note: "Studying the human form is my way of practicing 'Empathy' and understanding the 'User Brain'. By capturing 'Human Behavior,' I learn how to build better 'Connect'-ions in my digital UI/UX work later on.",
        images: [
            '/assets/portraits/49gojh04QjyCI14xtBikqyefs.png.webp',
            '/assets/portraits/8gQSsGabclZGqnbRVkByjvO79KY.png.webp',
            '/assets/portraits/8rgjK2LCP7O0qADeWT9IHS4bvI.png.webp',
            '/assets/portraits/He2P25HiXcaLmQxO3B602xI7Sw.png.webp',
            '/assets/portraits/XRAWsFDQFObSDWO9UtXwlHI38Q.png.webp',
            '/assets/portraits/ioBcgbmJE1nosYb8TYvm2EZ15o.png.webp'
        ]
    },
    {
        id: 'first-strokes',
        title: 'First Strokes',
        note: "Every great design has an 'Origin'. This folder holds my 'First Strokes'—the childhood 'Seed' where my 'Creativity' first bloomed. It’s a reminder that before 'Impact Data,' there was just a girl with a 'Colour Soul'.",
        images: [
            '/assets/first strokes/4F8CSXL5t4lIsGov5AznDXZwREI.jpg',
            '/assets/first strokes/9rHzad0Jbdr2oQBrTsiaPQNb2OY.jpg',
            '/assets/first strokes/UkKCkbaZP9Pul0DvGJeqVUBlcpk.png.webp',
            '/assets/first strokes/XnlVa0lN1ijLT9ekt8f9FPIM4tQ-2.jpg',
            '/assets/first strokes/XnlVa0lN1ijLT9ekt8f9FPIM4tQ.jpg',
            '/assets/first strokes/ZqaGAEXGVIJZFuwSnNWktumBWdU.jpg'
        ]
    },
];

const ArtCorner = () => {
    const [activeItem, setActiveItem] = useState(null);
    const [showGallery, setShowGallery] = useState(false);
    const [activeCategory, setActiveCategory] = useState(null);
    const [selectedPainting, setSelectedPainting] = useState(null);

    // Filter Logic:
    // - ShowGallery (Click): Darker dim (brightness 0.4)
    // - ActiveItem (Hover): Standard dim (brightness 0.6)
    // - Item itself: brightness 1
    const getFilter = (item) => {
        if (showGallery) {
            // If Gallery is OPEN (Easel Clicked)
            if (item === 'easel') return 'brightness(1)'; // Easel always bright
            return 'brightness(0.4)'; // Others very dim
        }
        if (activeItem && activeItem !== item) return 'brightness(0.6)'; // Hover Dim
        return 'brightness(1)';
    };

    const handleEaselClick = () => {
        if (showGallery) {
            // Close Gallery
            setShowGallery(false);
            setActiveCategory(null);
            setSelectedPainting(null);
        } else {
            // Open Gallery
            setShowGallery(true);
            setActiveItem('easel'); // Ensure easel stays highlighted
        }
    };

    return (
        <Section id="art-corner" className="bg-transparent" autoHeight={true}>
            <div className="flex flex-col items-center w-full">
                <div className="text-center mb-16">
                    <h2 className="text-6xl md:text-8xl font-bold text-[#5C79A9] mb-4 leading-tight" style={{ fontFamily: '"Picky Sway", system-ui' }}>
                        The Art <span className="text-[#D44F4F]">Corner</span>
                    </h2>
                </div>

                {/* Art Corner Composite Image */}
                <div className="relative w-full max-w-7xl mx-auto">
                    {/* Base Layer */}
                    <img
                        src="/assets/artcorner.png"
                        alt="Art Corner Base"
                        className="w-full h-auto relative z-10 block transition-all duration-500 ease-in-out"
                        style={{ filter: getFilter('base') }}
                    />

                    {/* Overlays */}
                    <img
                        src="/assets/drawer.png"
                        alt="Drawer Overlay"
                        className="absolute inset-0 w-full h-full object-contain z-20 pointer-events-none transition-all duration-500 ease-in-out"
                        style={{ filter: getFilter('drawer') }}
                    />
                    <img
                        src="/assets/easel.png"
                        alt="Easel Overlay"
                        className="absolute inset-0 w-full h-full object-contain z-30 pointer-events-none transition-all duration-500 ease-in-out"
                        style={{ filter: getFilter('easel') }}
                    />

                    {/* Canvas Painting Display (On Top of Easel) */}
                    <AnimatePresence>
                        {selectedPainting && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="absolute z-30 pointer-events-none"
                                // Manually tuned positioning for the Easel's canvas area
                                style={{
                                    top: '28%',     // Approx vertical start of canvas
                                    right: '25%',   // Approx horizontal start
                                    width: '16%',   // Width of canvas area
                                    height: '22%',  // Height of canvas area
                                    transform: 'rotate(-2deg)', // Slight layout rotation
                                }}
                            >
                                <img
                                    src={selectedPainting}
                                    alt="Selected Painting"
                                    className="w-full h-full object-cover shadow-inner"
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <img
                        src="/assets/tab.png"
                        alt="Tab Overlay"
                        className="absolute inset-0 w-full h-full object-contain z-40 pointer-events-none transition-all duration-500 ease-in-out"
                        style={{ filter: getFilter('tab') }}
                    />

                    {/* Hit Areas */}
                    <div
                        className="absolute left-[38%] top-[60%] h-[15%] w-[12%] z-50 cursor-pointer"
                        onMouseEnter={() => !showGallery && setActiveItem('tab')}
                        onMouseLeave={() => !showGallery && setActiveItem(null)}
                        onClick={() => !showGallery && setActiveItem(activeItem === 'tab' ? null : 'tab')}
                        title="View Illustrations"
                    />

                    <div
                        className="absolute right-[20%] top-[25%] h-[50%] w-[25%] z-50 cursor-pointer"
                        onMouseEnter={() => !showGallery && setActiveItem('easel')}
                        onMouseLeave={() => !showGallery && setActiveItem(null)}
                        onClick={handleEaselClick}
                        title="View Paintings"
                    />

                    <div
                        className="absolute right-[0%] top-[35%] h-[35%] w-[20%] z-50 cursor-pointer"
                        onMouseEnter={() => !showGallery && setActiveItem('drawer')}
                        onMouseLeave={() => !showGallery && setActiveItem(null)}
                        onClick={() => !showGallery && setActiveItem(activeItem === 'drawer' ? null : 'drawer')}
                        title="View Sketches"
                    />

                    {/* NAVIGATION LABELS (Visible when Gallery/Easel is Clicked) */}
                    <AnimatePresence>
                        {showGallery && !activeCategory && (
                            <div className="absolute right-[35%] top-[30%] w-80 flex flex-col gap-4 z-[60]">
                                {galleryCategories.map((cat, i) => (
                                    <motion.button
                                        key={cat.id}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        transition={{ delay: i * 0.1 }}
                                        onClick={(e) => { e.stopPropagation(); setActiveCategory(cat); }}
                                        className="w-full text-left px-6 py-4 rounded-xl bg-white border-2 border-[#E5E5E5] hover:border-[#5C79A9] shadow-md transition-all text-gray-700 hover:text-[#5C79A9] font-medium hover:scale-[1.02] font-['Montserrat'] group"
                                    >
                                        <span className="block text-lg font-bold">{cat.title}</span>
                                    </motion.button>
                                ))}
                            </div>
                        )}
                    </AnimatePresence>

                    {/* SCATTER GRID (Visible when Category Selected) */}
                    <AnimatePresence>
                        {showGallery && activeCategory && !selectedPainting && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="fixed inset-0 z-[70] bg-black/80 flex items-center justify-center pointer-events-auto"
                                onClick={(e) => {
                                    if (e.target === e.currentTarget) {
                                        setActiveCategory(null);
                                        setShowGallery(false); // Or just setActiveCategory(null) to go back to labels? User said "Clear grid and labels", so close all.
                                    }
                                }}
                            >
                                <div className="relative w-full h-full max-w-6xl mx-auto flex items-center justify-center">
                                    {activeCategory.images.map((img, i) => {
                                        // Deterministic "Random" Positions - Centered Asymmetrical Grid
                                        // Use a spiral distribution for better centering
                                        const angle = i * 2.4; // Golden angle approx
                                        const radius = 15 + (i * 5); // Increasing radius
                                        // Constrain within 10-90% range to keep centered
                                        const top = 50 + Math.sin(angle) * (radius * 0.6);
                                        const left = 50 + Math.cos(angle) * (radius * 0.8);
                                        const rotate = (i % 3 - 1) * 3; // Slight rotation -3, 0, 3

                                        return (
                                            <motion.div
                                                key={i}
                                                initial={{ scale: 0, opacity: 0, top: '50%', left: '50%' }}
                                                animate={{
                                                    scale: 1,
                                                    opacity: 1,
                                                    top: `${Math.max(15, Math.min(85, top))}%`,
                                                    left: `${Math.max(15, Math.min(85, left))}%`,
                                                    rotate: rotate
                                                }}
                                                exit={{ scale: 0, opacity: 0 }}
                                                transition={{
                                                    type: "spring",
                                                    stiffness: 80,
                                                    damping: 15,
                                                    delay: i * 0.05
                                                }}
                                                className="absolute w-44 md:w-56 aspect-[3/4] p-2 bg-white shadow-2xl cursor-pointer hover:z-50 hover:scale-110 transition-transform duration-300 transform -translate-x-1/2 -translate-y-1/2"
                                                onClick={(e) => { e.stopPropagation(); setSelectedPainting(img); }}
                                            >
                                                <img src={img} alt={`Gallery Item ${i}`} className="w-full h-full object-cover" />
                                            </motion.div>
                                        );
                                    })}

                                    {/* Back/Close Label for Grid */}
                                    <div className="absolute top-8 right-8 text-white/50 hover:text-white cursor-pointer font-['Montserrat'] z-[80]" onClick={() => { setActiveCategory(null); }}>
                                        ← Back to Categories
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* CURATOR CARD MODAL */}
                <AnimatePresence>
                    {selectedPainting && activeCategory && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-md"
                            onClick={() => setSelectedPainting(null)}
                        >
                            <motion.div
                                initial={{ scale: 0.9, y: 20 }}
                                animate={{ scale: 1, y: 0 }}
                                className="bg-[#fdfbf7] w-full max-w-6xl max-h-[90vh] rounded-sm shadow-2xl relative border border-[#e3dacd] flex flex-col md:flex-row overflow-hidden group"
                                onClick={(e) => e.stopPropagation()}
                            >
                                {/* Texture */}
                                <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")' }}></div>

                                {/* Close Button */}
                                <button
                                    onClick={() => setSelectedPainting(null)}
                                    className="absolute top-4 right-4 z-50 text-gray-400 hover:text-[#D44F4F] transition-colors bg-white/50 rounded-full p-2 hover:bg-white"
                                >
                                    <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                                </button>

                                {/* Navigation Chevrons */}
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        const idx = activeCategory.images.indexOf(selectedPainting);
                                        const prevIdx = (idx - 1 + activeCategory.images.length) % activeCategory.images.length;
                                        setSelectedPainting(activeCategory.images[prevIdx]);
                                    }}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 z-50 p-3 bg-white/10 hover:bg-white/30 text-gray-600 hover:text-[#5C79A9] rounded-full transition-all opacity-0 group-hover:opacity-100"
                                >
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
                                </button>

                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        const idx = activeCategory.images.indexOf(selectedPainting);
                                        const nextIdx = (idx + 1) % activeCategory.images.length;
                                        setSelectedPainting(activeCategory.images[nextIdx]);
                                    }}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-3 bg-white/10 hover:bg-white/30 text-gray-600 hover:text-[#5C79A9] rounded-full transition-all opacity-0 group-hover:opacity-100"
                                >
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
                                </button>


                                {/* Image Side (Left) */}
                                <div className="w-full md:w-2/3 bg-gray-100 flex items-center justify-center p-4 md:p-8 relative">
                                    <img
                                        src={selectedPainting}
                                        alt="Selected Art"
                                        className="max-w-full max-h-full object-contain shadow-lg"
                                    />
                                </div>

                                {/* Text Side (Right) */}
                                <div className="w-full md:w-1/3 p-8 md:p-12 flex flex-col justify-center relative bg-[#fdfbf7]">
                                    <div className="mb-6">
                                        <h3 className="font-['Montserrat'] text-[#5C79A9] text-sm tracking-widest uppercase font-bold mb-2">Curator's Note</h3>
                                        <div className="w-12 h-1 bg-[#D44F4F]"></div>
                                    </div>

                                    <blockquote className="font-['Bad_Script'] text-2xl md:text-3xl text-gray-800 leading-relaxed">
                                        "{activeCategory.note}"
                                    </blockquote>

                                    <div className="mt-8 pt-6 border-t border-[#D44F4F]/10">
                                        <span className="font-['Montserrat'] text-xs text-gray-400 uppercase tracking-wider block mb-1">Category</span>
                                        <span className="font-['Picky Sway'] text-xl text-[#5C79A9]">{activeCategory.title}</span>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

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
