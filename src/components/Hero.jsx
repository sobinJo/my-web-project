import React from 'react';
import { motion } from 'framer-motion';
import videoBg from '../assets/metal-bg.mp4';


const Hero = () => {
    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-charcoal-900">
            {/* Background Video - Fullscreen & Cinematic */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/40 z-10" /> {/* Subtle overlay for text readability */}
                <video
                    src={videoBg}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover opacity-80"
                />
            </div>

            {/* Content - Minimal & Elegant */}
            <div className="relative z-20 text-center px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
                    className="text-amber-400/80 text-sm md:text-base tracking-[0.6em] mb-6 uppercase font-light"
                >
                    Soft Industrial Design
                </motion.h2>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                    className="text-5xl md:text-8xl lg:text-9xl font-bold text-amber-100 drop-shadow-[0_0_10px_rgba(255,191,0,0.2)] tracking-tighter mb-10"
                >
                    JO'S METAL
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.5, delay: 1.2 }}
                    className="w-[1px] h-24 bg-gradient-to-b from-white/0 via-white/50 to-white/0 mx-auto"
                ></motion.div>
            </div>
        </section>
    );
};

export default Hero;