import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Section from './Section';

const testimonials = [
    {
        name: "Samar Musthafa",
        role: "Founder, Metro OS",
        image: "/assets/Samar.png.webp",
        text: "Thamanna is one of the best UX designers I had the pleasure of working with. She is quick, innovative and incredibly motivated. She communicates really well, seeks ample feedback and is quite open to suggestions. Her designs are quite unique and timeless. Truly one of the most exciting development experiences when working on projects with her."
    },
    {
        name: "Neenu K",
        role: "Founder, Lyra Salon",
        image: "/assets/Neenu.png.webp",
        text: "Thamanna’s creative expertise transformed our brand’s visual identity. Her ability to craft compelling social media content and branding materials directly contributed to a surge in sales within just three months. The data-driven social media calendar she developed also boosted our engagement, showcasing her strategic approach to design."
    }
];

const BookContent = ({ testimonials, onClose }) => {
    const [page, setPage] = useState(0);
    const [isFlipping, setIsFlipping] = useState(false);

    // Intro States: 
    // 0 = Closed Cover
    // 1 = Opening Cover
    // 2 = Ready (Page 0 Visible)
    // REMOVED Black Page steps
    const [introStep, setIntroStep] = useState(0);

    const [flipIndex, setFlipIndex] = useState(0); // The index of the sheet being flipped
    const [direction, setDirection] = useState(1); // 1 = Next (R->L), -1 = Prev (L->R)

    // 1. Automatic Intro Sequence
    React.useEffect(() => {
        // Step 0 -> 1: Open Cover (Start immediately)
        setIntroStep(1);

        // Step 1 -> 2: Wait for cover to open (1.2s), then Ready
        const timer = setTimeout(() => {
            setIntroStep(2);
        }, 1200);

        return () => clearTimeout(timer);
    }, []);

    const handleNextPage = (e) => {
        if (e) e.stopPropagation();
        if (isFlipping || introStep < 2) return;
        if (page >= testimonials.length - 1) return;

        // Play Page Flip Sound
        new Audio('/assets/page-flip.mp3').play().catch(e => console.log("Audio play failed:", e));

        setFlipIndex(page);
        setDirection(1);
        setIsFlipping(true);
    };

    const handlePrevPage = (e) => {
        if (e) e.stopPropagation();
        if (isFlipping || introStep < 2) return;
        if (page <= 0) return;

        // Play Page Flip Sound
        new Audio('/assets/page-flip.mp3').play().catch(e => console.log("Audio play failed:", e));

        setFlipIndex(page - 1);
        setDirection(-1);
        setIsFlipping(true);
    };

    const handleFlipComplete = () => {
        if (direction === 1) {
            setPage(prev => prev + 1);
        } else {
            setPage(prev => prev - 1);
        }
        setIsFlipping(false);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md" onClick={onClose}>

            {/* 3. Manual Navigation External Chevrons - Only show when Ready */}
            {introStep === 2 && !isFlipping && (
                <>
                    {/* PREV ARROW (<) */}
                    {page > 0 && (
                        <button
                            className="absolute left-4 md:left-12 top-1/2 -translate-y-1/2 z-[70] p-4 text-white/50 hover:text-white hover:scale-110 transition-all bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm shadow-lg"
                            onClick={handlePrevPage}
                        >
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                        </button>
                    )}

                    {/* NEXT ARROW (>) */}
                    {page < testimonials.length - 1 && (
                        <button
                            className="absolute right-4 md:right-12 top-1/2 -translate-y-1/2 z-[70] p-4 text-white/50 hover:text-white hover:scale-110 transition-all bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm shadow-lg"
                            onClick={handleNextPage}
                        >
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
                        </button>
                    )}
                </>
            )}

            {/* Close 'X' Button */}
            <button
                onClick={onClose}
                className="absolute top-6 right-6 z-[90] text-gray-400 hover:text-white p-2 rounded-full transition-colors"
            >
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
            </button>


            {/* 4. Depth & Realism Main Container */}
            <div className="perspective-[2500px] relative w-full max-w-6xl aspect-[3/2] flex justify-center items-center" onClick={(e) => e.stopPropagation()}>

                {/* THE BOOK SPREAD */}
                <div className="relative w-full h-full flex transform-style-3d overflow-visible">

                    {/* Spine Shadow */}
                    <div className="absolute inset-y-0 left-1/2 w-16 -ml-8 bg-gradient-to-r from-transparent via-black/10 to-transparent pointer-events-none z-20"></div>

                    {/* ---------------- LAYERS ---------------- */}

                    {/* LAYER 1: STATIC BASE (Visual Goal) */}
                    <div className="absolute inset-0 flex w-full h-full z-0">
                        {/* LEFT PAGE STATIC */}
                        <div className="flex-1 relative bg-[#fdfbf7] border-r border-gray-200 rounded-l-md overflow-hidden backface-hidden">
                            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")' }}></div>

                            {/* Content - Visible after Cover opens (Step 2) OR if flipping */}
                            {introStep >= 2 && (
                                <LeftPageContent
                                    testimonial={
                                        isFlipping && direction === -1 ? testimonials[page - 1] : testimonials[page]
                                    }
                                />
                            )}

                            <div className="absolute top-0 right-0 bottom-0 w-8 bg-gradient-to-l from-black/10 to-transparent pointer-events-none"></div>
                        </div>

                        {/* RIGHT PAGE STATIC */}
                        <div className="flex-1 relative bg-[#fdfbf7] rounded-r-md overflow-hidden backface-hidden">
                            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")' }}></div>

                            {introStep >= 2 && (
                                <RightPageContent
                                    testimonial={
                                        isFlipping && direction === 1 ? testimonials[page + 1] : testimonials[page]
                                    }
                                />
                            )}
                            {/* Pre-load Page 0 contents under cover */}
                            {introStep < 2 && (
                                <RightPageContent testimonial={testimonials[0]} />
                            )}

                            <div className="absolute top-0 left-0 bottom-0 w-8 bg-gradient-to-r from-black/10 to-transparent pointer-events-none"></div>
                        </div>
                    </div>


                    {/* LAYER 2: THE CONTENT FLIPPER (Main Interactions) */}
                    <AnimatePresence>
                        {isFlipping && (
                            <motion.div
                                key="content-flipper"
                                initial={{ rotateY: direction === 1 ? 0 : -180, zIndex: 100 }}
                                animate={{ rotateY: direction === 1 ? -180 : 0, zIndex: 100 }}
                                transition={{ duration: 0.6, ease: [0.645, 0.045, 0.355, 1.000] }} // Faster 0.6s
                                onAnimationComplete={handleFlipComplete}
                                style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
                                className="absolute right-0 top-0 bottom-0 w-1/2 origin-left"
                            >
                                {/* FRONT FACE (Visible initially on Right) */}
                                <div
                                    className="absolute inset-0 bg-[#fdfbf7] rounded-r-md overflow-hidden border-l border-gray-200"
                                    style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', zIndex: 2 }}
                                >
                                    <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")' }}></div>
                                    <RightPageContent testimonial={testimonials[flipIndex]} />

                                    {/* Left Shadow on Flip */}
                                    <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black/10 to-transparent pointer-events-none"></div>

                                    {/* Dynamic Shadow (Peak at 90) */}
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: [0, 0.6, 0] }}
                                        transition={{ duration: 0.6, ease: [0.645, 0.045, 0.355, 1.000] }}
                                        className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent pointer-events-none"
                                    />
                                </div>

                                {/* BACK FACE (Visible on Left logic) -> Shows LEFT PAGE of the NEXT spread (flipIndex + 1) */}
                                <div
                                    className="absolute inset-0 bg-[#fdfbf7] rounded-l-md overflow-hidden transform rotate-y-180 border-r border-gray-200"
                                    style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', zIndex: 1 }}
                                >
                                    <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")' }}></div>

                                    {/* Actual Content for the Back Side */}
                                    <div className="absolute inset-0 z-0">
                                        <LeftPageContent testimonial={testimonials[flipIndex + 1]} />
                                    </div>

                                    {/* Inner Shadow on Left landing */}
                                    <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black/10 to-transparent pointer-events-none z-10"></div>

                                    {/* Dynamic Highlight */}
                                    <motion.div
                                        initial={{ opacity: 0.6 }}
                                        animate={{ opacity: [0.6, 0, 0] }}
                                        transition={{ duration: 0.6 }}
                                        className="absolute inset-0 bg-gradient-to-l from-black/20 to-transparent pointer-events-none z-10"
                                    />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>


                    {/* LAYER 4: THE COVER (Opening Sequence) */}
                    <AnimatePresence>
                        {introStep < 2 && (
                            <motion.div
                                initial={{ rotateY: 0 }}
                                animate={introStep >= 1 ? { rotateY: -180 } : { rotateY: 0 }}
                                transition={{ duration: 1.2, ease: "easeInOut" }}
                                style={{ transformOrigin: "left center", transformStyle: "preserve-3d", zIndex: 120 }}
                                className="absolute right-0 top-0 bottom-0 w-1/2"
                            >
                                {/* FRONT COVER */}
                                <div className="absolute inset-0 backface-hidden bg-[#5C79A9] flex items-center justify-center rounded-r-md shadow-2xl border-l border-[#4a638a]">
                                    <h1 className="text-white text-6xl font-['Bad_Script'] drop-shadow-md">Guestbook</h1>
                                </div>

                                {/* INNER COVER */}
                                <div className="absolute inset-0 backface-hidden bg-[#fdfbf7] transform rotate-y-180 rounded-l-md border-r border-gray-200">
                                    <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")' }}></div>
                                    <div className="absolute top-0 right-0 bottom-0 w-8 bg-gradient-to-l from-black/10 to-transparent pointer-events-none"></div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                </div>
            </div>
        </div>
    );
};

// 2. Spread Layout Components
const LeftPageContent = ({ testimonial }) => {
    if (!testimonial) return null;
    return (
        <div className="w-full h-full flex flex-col items-center justify-start p-[60px]">
            <div className="w-56 h-56 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-white shadow-lg mb-8 relative z-20 shrink-0">
                <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                />
            </div>
            <h3 className="text-4xl md:text-5xl font-bold text-[#5C79A9] font-['Bad_Script'] mb-2 text-center">
                {testimonial.name}
            </h3>
            <p className="text-gray-500 text-xl md:text-2xl font-['Montserrat'] text-center">
                {testimonial.role}
            </p>
        </div>
    );
};

const RightPageContent = ({ testimonial }) => {
    if (!testimonial) return null;
    return (
        <div className="w-full h-full flex flex-col items-center justify-center p-[60px]">
            <div className="w-full relative">
                <div className="absolute -top-12 -left-4 text-8xl text-[#5C79A9] opacity-10 font-serif">"</div>
                <p className="text-xl md:text-2xl text-gray-800 leading-relaxed font-['Bad_Script'] text-center relative z-10">
                    "{testimonial.text}"
                </p>
            </div>
        </div>
    );
};

const LivingRoom = () => {
    const [isShelfOpen, setIsShelfOpen] = useState(false);

    return (
        <Section id="living-room" className="bg-transparent" autoHeight={true}>
            <div className="flex flex-col w-full gap-4 relative">
                <div className="text-left mb-4 md:mb-6 -translate-y-[5vh]">
                    <h2 className="text-6xl md:text-8xl font-bold leading-[0.9] text-left" style={{ fontFamily: '"Picky Sway", system-ui' }}>
                        <span className="text-[#D44F4F] block">THE LIVING</span>
                        <span className="text-[#5C79A9] block">ROOM</span>
                    </h2>
                    <p className="mt-6 text-gray-600 text-base md:text-lg leading-relaxed font-medium max-w-md" style={{ fontFamily: '"Montserrat", sans-serif' }}>
                        Pull up a chair. Behind every design is a human story, explore the testimonials of the partners and mentors who helped bring these designs to life.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-24 items-start">
                    <div className="flex flex-col items-center md:items-start group relative mt-4 md:mt-0 gap-12">
                        <div
                            className="relative cursor-pointer w-full flex flex-col items-center md:items-start -translate-y-[25%]"
                            onClick={() => setIsShelfOpen(true)}
                        >
                            <div className="w-full relative overflow-visible">
                                <img
                                    src="/assets/guestbook.png"
                                    alt="Guestbook"
                                    className="w-[140%] max-w-none object-contain drop-shadow-md -ml-[20%]"
                                />
                            </div>
                            <div
                                className="absolute -left-[15%] top-[50%] z-20 bg-white border-2 border-[#5C79A9] rounded-full px-8 py-3 shadow-md flex items-center gap-3 cursor-pointer"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIsShelfOpen(true);
                                }}
                            >
                                <span className="text-[#5C79A9] text-base font-medium tracking-wide whitespace-nowrap" style={{ fontFamily: '"Montserrat", sans-serif' }}>
                                    Open Guestbook
                                </span>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5C79A9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M9 18l6-6-6-6" />
                                </svg>
                            </div>
                        </div>

                        <div className="w-full relative -ml-[10%] mt-8 -translate-y-[70%]">
                            <img
                                src="/assets/bookshelf.pdf.png"
                                alt="Bookshelf"
                                className="w-[130%] max-w-none object-contain drop-shadow-lg"
                            />
                            {/* Mochi's Game - Interactive Component */}
                            <div className="absolute top-[20%] -right-[30%] md:-right-[40%] w-[280px] md:w-[320px] z-30">
                                <MochiGame />
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-center md:justify-end translate-x-[15%] -translate-y-[35%]">
                        <img
                            src="/assets/living room.png"
                            alt="Living Room"
                            className="w-[120%] max-w-none md:max-w-[120%] object-contain drop-shadow-lg"
                        />
                    </div>
                </div>

                <AnimatePresence>
                    {isShelfOpen && (
                        <BookContent
                            testimonials={testimonials}
                            onClose={() => setIsShelfOpen(false)}
                        />
                    )}
                </AnimatePresence>

            </div>
        </Section >
    );
};

import { createPortal } from 'react-dom';

/* -------------------------------------------------------------------------- */
/*                            CONFETTI COMPONENT                              */
/* -------------------------------------------------------------------------- */

const ConfettiCrackers = () => {
    const [showCones, setShowCones] = useState(true);

    // Immediate burst on mount (since this component is only rendered when isWon is true)
    React.useEffect(() => {
        // Play Pop Sound
        const audio = new Audio('/assets/confetti-pop.mp3');
        audio.volume = 0.6;
        audio.play().catch(e => console.log("Audio play failed (user interaction needed or file missing):", e));

        const canvas = document.getElementById('confetti-canvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles = [];
        const colors = ['#FFD700', '#FFA500', '#F0E68C', '#B8860B', '#FCE6C9']; // Gold Palette

        // Create particles from LEFT CONE
        for (let i = 0; i < 450; i++) {
            particles.push({
                x: Math.random() * 300, // Increased spread (0-300px)
                y: window.innerHeight / 2,
                vx: (Math.random() * 25) + 5,  // Faster/Further reach
                vy: (Math.random() * 40) - 25,
                size: Math.random() * 10 + 5,
                color: colors[Math.floor(Math.random() * colors.length)],
                rotation: Math.random() * 360,
                rotationSpeed: (Math.random() - 0.5) * 10,
                gravity: 0.25,
                drag: 0.96,
                wobble: Math.random() * 10,
                wobbleSpeed: (Math.random() * 0.1) + 0.05
            });
        }

        // Create particles from RIGHT CONE
        for (let i = 0; i < 450; i++) {
            particles.push({
                x: window.innerWidth + 10,
                y: window.innerHeight / 2,
                vx: -((Math.random() * 35) + 5),
                vy: (Math.random() * 40) - 25,
                size: Math.random() * 10 + 5,
                color: colors[Math.floor(Math.random() * colors.length)],
                rotation: Math.random() * 360,
                rotationSpeed: (Math.random() - 0.5) * 10,
                gravity: 0.25,
                drag: 0.96,
                wobble: Math.random() * 10,
                wobbleSpeed: (Math.random() * 0.1) + 0.05
            });
        }

        let animationId;
        let startTime = Date.now();
        const duration = 15000; // 15 Seconds (Longer)

        // Hide cones shortly before confetti fully stops to clean up
        const hideTimer = setTimeout(() => {
            setShowCones(false);
        }, duration - 1000);

        const animate = () => {
            const elapsed = Date.now() - startTime;
            if (elapsed > duration) return;

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;
                p.vy += p.gravity; // Gravity pulls down
                p.vx *= p.drag;    // Air resistance 
                p.vy *= p.drag;
                p.rotation += p.rotationSpeed;

                // Add wobble
                p.x += Math.cos(p.wobble) * 0.5;
                p.wobble += p.wobbleSpeed;

                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate((p.rotation * Math.PI) / 180);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
                ctx.restore();
            });

            animationId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            cancelAnimationFrame(animationId);
            clearTimeout(hideTimer);
        };
    }, []);

    // Use Portal to render outside the styled Section container
    return createPortal(
        <>
            <canvas
                id="confetti-canvas"
                className="fixed inset-0 pointer-events-none z-[9999]" /* Use Max Z-Index just in case */
            />
        </>,
        document.body
    );
};

/* -------------------------------------------------------------------------- */
/*                            MOCHI GAME COMPONENT                            */
/* -------------------------------------------------------------------------- */

const MochiGame = () => {
    const [dialogue, setDialogue] = useState("Meow! I’m Mochi, the Senior Librarian here. I’ve watched my human study for years, but her bookshelf is a mix of three different worlds. Can you look at the titles and guess her 'Secret Academic Formula'?");
    const [hasStarted, setHasStarted] = useState(false);
    const [isWon, setIsWon] = useState(false);
    const [showExtra, setShowExtra] = useState(false);
    const [shaking, setShaking] = useState(false);
    const [feedbackStatus, setFeedbackStatus] = useState('neutral'); // neutral, wrong, success

    const handleGuess = (option) => {
        if (isWon) return; // Game over

        // Trigger shake for wrong answers
        if (option !== 'C') {
            setShaking(true);
            setFeedbackStatus('wrong');
            setTimeout(() => setShaking(false), 500);

            // Play Wrong Buzzer
            const audio = new Audio('/assets/wrong-answer.mp3');
            audio.volume = 0.4;
            audio.play().catch(e => console.log("Audio play failed:", e));
        } else {
            setFeedbackStatus('success');
            // Play Clapping Sound
            const audio = new Audio('/assets/clapping.mp3');
            audio.volume = 0.5;
            audio.play().catch(e => console.log("Audio play failed:", e));
        }

        switch (option) {
            case 'A':
                setDialogue("Close! She does love her greenery, but look at the top shelf. Why would a 'normal' designer have books on Impact Data and Market? Guess again!");
                break;
            case 'B':
                setDialogue("Almost! I did spend a lot of time with her while she read Nudge Theory and Value Ethics, but she doesn't just research—she builds! Look for the Prototype book. Try again!");
                break;
            case 'C':
                setDialogue("BINGO! You found the formula! She is a Product Lead who treats every Pixel like a piece of a larger system.");
                setIsWon(true);
                break;
            case 'D':
                setDialogue("Exactly! I'm the one in charge. I let her use the Sketch books as long as she keeps my cup full of tuna. (Just kidding—check out Button C for the real answer!)");
                break;
            default:
                break;
        }
    };

    // Style Helpers
    const getBubbleStyles = () => {
        if (feedbackStatus === 'wrong') return "bg-[#D44F4F] border-[#D44F4F] text-white";
        if (feedbackStatus === 'success') return "bg-[#738f52] border-[#738f52] text-white"; // Olive Green
        return "bg-white border-[#5C79A9] text-[#5C79A9]";
    };

    const getTailBorderStyles = () => {
        if (feedbackStatus === 'wrong') return "border-r-[#D44F4F]";
        if (feedbackStatus === 'success') return "border-r-[#738f52]";
        return "border-r-[#5C79A9]";
    };

    const getTailInnerStyles = () => {
        if (feedbackStatus === 'wrong') return "border-r-[#D44F4F]"; // Hide inner to blend
        if (feedbackStatus === 'success') return "border-r-[#738f52]";
        return "border-r-white";
    };

    return (
        <div className="flex flex-col gap-4 font-['Montserrat']">
            {isWon && <ConfettiCrackers />}

            {/* SPEECH BUBBLE */}
            <motion.div
                animate={shaking ? { x: [-5, 5, -5, 5, 0] } : {}}
                className={`relative border-2 rounded-2xl p-4 shadow-lg shadow-[#5C79A9]/10 transition-colors duration-300 ${getBubbleStyles()}`}
            >
                {/* Tail */}
                <div
                    className={`absolute top-1/2 -left-[14px] w-0 h-0 border-t-[10px] border-t-transparent border-r-[14px] border-b-[10px] border-b-transparent transform -translate-y-1/2 transition-colors duration-300 ${getTailBorderStyles()}`}
                    style={{ filter: 'drop-shadow(-1px 0 0px rgba(92, 121, 169, 0.2))' }}
                >
                    {/* Inner Triangle */}
                    <div className={`absolute -top-[7px] left-[2px] w-0 h-0 border-t-[7px] border-t-transparent border-r-[11px] border-b-[7px] border-b-transparent transition-colors duration-300 ${getTailInnerStyles()}`}></div>
                </div>

                <p className={`text-sm md:text-base leading-relaxed ${feedbackStatus !== 'neutral' ? 'text-white font-bold' : 'text-gray-600 font-medium'}`}>
                    {dialogue}
                </p>

                {/* Sparkles for Win */}
                {isWon && (
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: [0, 1.2, 1] }}
                        className="absolute -top-4 -right-4 text-3xl"
                    >
                        ✨
                    </motion.div>
                )}
            </motion.div>

            {/* INTERACTION AREA */}
            <div className="space-y-3">

                {!hasStarted ? (
                    /* GUESS NOW BUTTON (CTA Style - Red) */
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <button
                            onClick={() => setHasStarted(true)}
                            className="bg-[#D44F4F] border-2 border-[#D44F4F] rounded-full px-8 py-3 shadow-md flex items-center justify-center gap-3 cursor-pointer w-full hover:scale-105 transition-transform"
                        >
                            <span className="text-white text-base font-bold tracking-wide whitespace-nowrap" style={{ fontFamily: '"Montserrat", sans-serif' }}>
                                Guess Now!
                            </span>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </button>
                    </motion.div>
                ) : (
                    /* GAME ACTIVE AREA */
                    <>
                        {!isWon ? (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                // INCREASED Shift (+45%) using Margin to avoid transform conflict
                                className="grid grid-cols-1 gap-3 ml-[45%] w-[140%] origin-left"
                            >
                                {[
                                    { id: 'A', label: "A pure Graphic Designer with a plant obsession." },
                                    { id: 'B', label: "A Data Scientist who only reads about cats." },
                                    { id: 'C', label: "A Product Designer with an MSc in Economics, specializing in evidence-based UX and consumer psychology." },
                                    { id: 'D', label: "A full-time Library Cat who happens to have a human." }
                                ].map((opt) => (
                                    <button
                                        key={opt.id}
                                        onClick={() => handleGuess(opt.id)}
                                        className="w-full text-left px-6 py-5 rounded-2xl bg-white hover:bg-white border-2 border-[#E5E5E5] hover:border-[#5C79A9] shadow-md transition-all text-lg text-gray-700 font-medium group hover:scale-[1.02]" // Larger Text & Padding
                                    >
                                        <span className="font-bold text-[#5C79A9] mr-2 block text-xl mb-1">{opt.id}</span>
                                        <span className="block leading-snug">{opt.label}</span>
                                    </button>
                                ))}
                            </motion.div>
                        ) : (
                            /* REVEAL CARD */
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-[#f0f4f8] rounded-xl p-6 border border-[#5C79A9]/20 ml-[45%] w-[140%]"
                            >
                                <h4 className="text-[#5C79A9] font-bold text-lg mb-3 border-b border-[#5C79A9]/10 pb-2">ACADEMIC DNA DETECTED</h4>
                                <ul className="space-y-6 mb-4">
                                    <li className="flex flex-col gap-1 text-base text-gray-800">
                                        <div className="font-bold text-[#5C79A9]">
                                            <span className="mr-2">🎓</span>
                                            MSc in Economic Development & Policy Analysis | University of Nottingham
                                        </div>
                                        <p className="text-sm text-gray-600 leading-relaxed pl-7">
                                            Graduated from a global Top 100 institution, specializing in the evaluation of public interventions and trade analysis.
                                        </p>
                                    </li>
                                    <li className="flex flex-col gap-1 text-base text-gray-800">
                                        <div className="font-bold text-[#5C79A9]">
                                            <span className="mr-2">📜</span>
                                            BA in Economics, Psychology & English Literature | Mount Carmel College, Bangalore
                                        </div>
                                        <p className="text-sm text-gray-600 leading-relaxed pl-7">
                                            Awarded First Class Distinction for an interdisciplinary study of economic theory, human behavior, and professional communication.
                                        </p>
                                    </li>
                                </ul>

                                {/* Unlocked Skills Toggle */}
                                <div className="border-t border-[#5C79A9]/10 pt-3">
                                    <button
                                        onClick={() => setShowExtra(!showExtra)}
                                        className="w-full flex justify-between items-center text-sm font-bold text-[#5C79A9] hover:text-[#4a638a] transition-colors"
                                    >
                                        <span>UNLOCKED SKILLS</span>
                                        <motion.span animate={{ rotate: showExtra ? 180 : 0 }}>▼</motion.span>
                                    </button>

                                    <AnimatePresence>
                                        {showExtra && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden"
                                            >
                                                <ul className="space-y-4 mt-3 text-sm text-gray-700">
                                                    <li className="pl-2 border-l-2 border-[#D44F4F]">
                                                        <strong>Quantitative Researcher (Thesis):</strong><br />
                                                        Utilized STATA and county-level panel data (n=62) to assess the impact of the US Earned Income Tax Credit on poverty reduction; presented data-driven findings at the postgraduate research forum.
                                                    </li>
                                                    <li className="pl-2 border-l-2 border-[#D44F4F]">
                                                        <strong>Art & Decor Secretary:</strong><br />
                                                        Organized major college festivals at Mount Carmel; led cross-functional teams in creative strategy, stakeholder negotiation, and event logistics.
                                                    </li>
                                                    <li className="pl-2 border-l-2 border-[#D44F4F]">
                                                        <strong>Field Researcher (Socioeconomic Impact):</strong><br />
                                                        Conducted participatory research via interviews and focus groups to analyze the local economic and social disruptions caused by COVID-19.
                                                    </li>
                                                    <li className="pl-2 border-l-2 border-[#D44F4F]">
                                                        <strong>Data Storyteller:</strong><br />
                                                        Applied development theory and trade analysis to current policy challenges, specializing in translating complex socioeconomic data into accessible narratives for non-technical audiences.
                                                    </li>
                                                </ul>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </motion.div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default LivingRoom;
