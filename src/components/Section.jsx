import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Section = ({ id, children, className = '', autoHeight = false }) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.95]);

    return (
        <motion.section
            id={id}
            ref={ref}
            className={`section-container ${className}`}
            style={{
                opacity,
                scale,
                minHeight: autoHeight ? '0' : '100vh',
                height: autoHeight ? 'auto' : undefined,
                padding: autoHeight ? '2rem 1rem' : '4rem 2rem' // Reduce padding for auto sections
            }}
        >
            <div className={`max-w-7xl w-full flex flex-col items-center justify-center ${autoHeight ? '' : 'h-full'}`}>
                {children}
            </div>
        </motion.section>
    );
};

export default Section;
