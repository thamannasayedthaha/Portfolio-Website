import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const SakuraRain = () => {
    const [petals, setPetals] = useState([]);

    useEffect(() => {
        const newPetals = Array.from({ length: 20 }).map((_, i) => ({
            id: i,
            left: Math.random() * 100, // random start horizontal %
            scale: 1 + Math.random(), // 1x to 2x size
            delay: Math.random() * 5,
            // Faster: 4 to 9 seconds duration
            duration: 4 + Math.random() * 5,
        }));
        setPetals(newPetals);
    }, []);

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
            {/* Gradient Definition for Shading */}
            <svg width="0" height="0">
                <defs>
                    <radialGradient id="petalGradient" cx="50%" cy="50%" r="50%" fx="25%" fy="25%">
                        <stop offset="0%" stopColor="#ffe6ea" stopOpacity="0.9" /> {/* Very Light Pink */}
                        <stop offset="100%" stopColor="#ffb6c1" stopOpacity="0.8" /> {/* Light Pink */}
                    </radialGradient>
                </defs>
            </svg>

            {petals.map((petal) => (
                <motion.div
                    key={petal.id}
                    className="absolute top-[-50px]"
                    style={{
                        left: `${petal.left}%`,
                        width: '30px', // Base size bigger (was 12px)
                        height: '30px',
                    }}
                    animate={{
                        y: ['-10vh', '110vh'],
                        x: [0, -300], // Diagonal drift
                        rotate: [0, 360],
                        rotateX: [0, 180], // 3D tumble
                        rotateY: [0, 180],
                    }}
                    transition={{
                        duration: petal.duration,
                        repeat: Infinity,
                        delay: petal.delay,
                        ease: "linear"
                    }}
                >
                    {/* SVG Petal with Shading */}
                    <svg
                        viewBox="0 0 30 30"
                        width={20 * petal.scale}
                        height={20 * petal.scale}
                        style={{ filter: 'drop-shadow(1px 2px 2px rgba(0,0,0,0.1))' }} // Subtle shadow
                    >
                        <path
                            d="M15,30 C3,20 0,10 6,4 C10,0 15,10 15,10 C15,10 20,0 24,4 C30,10 27,20 15,30 Z" // Rough heart/petal shape
                            fill="url(#petalGradient)"
                        />
                    </svg>
                </motion.div>
            ))}
        </div>
    );
};

export default SakuraRain;
