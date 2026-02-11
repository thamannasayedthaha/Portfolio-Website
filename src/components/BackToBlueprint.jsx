import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BackToBlueprint = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Get elements to check intersection/visibility
            const hero = document.getElementById('facade');
            const floorPlan = document.getElementById('floor-plan');

            if (!hero || !floorPlan) return;

            const heroRect = hero.getBoundingClientRect();
            const floorPlanRect = floorPlan.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            // Check if Hero or FloorPlan are currently visible in the viewport
            const isHeroVisible = heroRect.bottom > 0 && heroRect.top < windowHeight;
            const isFloorPlanVisible = floorPlanRect.bottom > 0 && floorPlanRect.top < windowHeight;

            // Hide if either is visible, Show otherwise
            if (isHeroVisible || isFloorPlanVisible) {
                setIsVisible(false);
            } else {
                setIsVisible(true);
            }
        };

        window.addEventListener('scroll', handleScroll);
        // Initial check
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToBlueprint = () => {
        const floorPlan = document.getElementById('floor-plan');
        if (floorPlan) {
            floorPlan.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.3 }}
                    onClick={scrollToBlueprint}
                    className="fixed bottom-8 right-8 z-50 bg-[#5C79A9] text-white px-6 py-3 rounded-full shadow-lg hover:bg-[#4A628A] transition-colors font-bold flex items-center gap-2 hover:scale-105 active:scale-95"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" />
                    </svg>
                    Back to blueprint
                </motion.button>
            )}
        </AnimatePresence>
    );
};

export default BackToBlueprint;
