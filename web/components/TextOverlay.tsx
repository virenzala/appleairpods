"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

interface TextOverlayProps {
    scrollYProgress: MotionValue<number>;
}

export default function TextOverlay({ scrollYProgress }: TextOverlayProps) {
    // Helpers for text transitions
    // Opacity: Fade in, hold, fade out
    const useSectionOpacity = (start: number, end: number) => {
        const buffer = 0.05; // 5% scroll buffer for fade
        return useTransform(
            scrollYProgress,
            [start - buffer, start, end, end + buffer],
            [0, 1, 1, 0]
        );
    };

    const useSectionY = (start: number, end: number) => {
        const buffer = 0.05;
        return useTransform(
            scrollYProgress,
            [start - buffer, start, end, end + buffer],
            [50, 0, 0, -50]
        )
    }

    // Define sections based on scroll ranges (0-100%)
    // 0-0.15: Hero
    // 0.15-0.40: Engineering Reveal
    // 0.40-0.65: Noise Cancelling
    // 0.65-0.85: Sound
    // 0.85-1.0: Reassembly/CTA

    const heroOpacity = useSectionOpacity(0.02, 0.12);
    const heroY = useSectionY(0.02, 0.12);

    const engineeringOpacity = useSectionOpacity(0.20, 0.35);
    const engineeringY = useSectionY(0.20, 0.35);

    const noiseOpacity = useSectionOpacity(0.45, 0.60);
    const noiseY = useSectionY(0.45, 0.60);

    const soundOpacity = useSectionOpacity(0.70, 0.80);
    const soundY = useSectionY(0.70, 0.80);

    const ctaOpacity = useTransform(scrollYProgress, [0.90, 0.95], [0, 1]);
    const ctaY = useTransform(scrollYProgress, [0.90, 0.95], [50, 0]);


    return (
        <div className="absolute inset-0 pointer-events-none z-10 w-full h-full flex flex-col justify-center">
            {/* Container is sticky, but we need these absolute positioned text blocks to share the same space 
          or we can render them all centered and just toggle opacity 
      */}

            {/* Hero Section */}
            <motion.div
                style={{ opacity: heroOpacity, y: heroY }}
                className="absolute w-full text-center top-[45%] -translate-y-1/2"
            >
                <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-4 drop-shadow-2xl">
                    AirPods Max
                </h1>
                <p className="text-xl md:text-2xl text-white/60 font-medium tracking-tight">
                    Silence, perfected.
                </p>
            </motion.div>

            {/* Engineering Reveal (Left) */}
            <motion.div
                style={{ opacity: engineeringOpacity, y: engineeringY }}
                className="absolute w-full top-[45%] -translate-y-1/2 container-custom"
            >
                <div className="max-w-md float-left">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Precision-engineered for silence.
                    </h2>
                    <p className="text-lg text-white/70 leading-relaxed">
                        Custom drivers, sealed acoustic chambers, and optimized airflow deliver studio-grade clarity.
                        Every component is tuned for balance, power, and comfort.
                    </p>
                </div>
            </motion.div>

            {/* Noise Cancelling (Right) */}
            <motion.div
                style={{ opacity: noiseOpacity, y: noiseY }}
                className="absolute w-full top-[45%] -translate-y-1/2 container-custom"
            >
                <div className="max-w-md ml-auto text-right">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 bg-gradient-to-r from-white to-[#00D6FF] bg-clip-text text-transparent">
                        Adaptive noise cancelling.
                    </h2>
                    <ul className="text-lg text-white/70 space-y-4 inline-block text-right">
                        <li>Multi-microphone array listens in every direction.</li>
                        <li>Real-time noise analysis adjusts to your environment.</li>
                        <li>Your music stays pure.</li>
                    </ul>
                </div>
            </motion.div>

            {/* Sound (Center/Bottom) */}
            <motion.div
                style={{ opacity: soundOpacity, y: soundY }}
                className="absolute w-full top-[60%] container-custom text-center"
            >
                <h2 className="text-5xl md:text-6xl font-bold text-white mb-8">
                    Immersive, lifelike sound.
                </h2>
                <p className="text-xl text-white/60 max-w-2xl mx-auto">
                    High-performance drivers unlock detail, depth, and texture in every track.
                </p>
            </motion.div>

            {/* CTA (Final) */}
            <motion.div
                style={{ opacity: ctaOpacity, y: ctaY }}
                className="absolute w-full top-[50%] -translate-y-1/2 text-center pointer-events-auto"
            >
                <h2 className="text-5xl md:text-7xl font-bold text-white mb-2">
                    AirPods Max
                </h2>
                <p className="text-xl text-white/50 mb-8">
                    Designed for focus, crafted for comfort.
                </p>

                <div className="mb-8 space-y-2">
                    <p className="text-3xl font-semibold text-white">₹59900.00</p>
                    <p className="text-sm text-white/60">
                        (Inclusive of all taxes)
                    </p>
                    <p className="text-sm text-[#00D6FF] font-medium">
                        From ₹9317.00/mo. with instant cashback<br />
                        and No Cost EMI
                    </p>
                </div>

                <div className="flex flex-col items-center gap-4">
                    <button className="bg-white text-black px-12 py-4 rounded-full text-lg font-semibold hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.3)] w-64">
                        Add to Bag
                    </button>
                    <button className="text-[#00D6FF] hover:underline text-sm font-medium flex items-center gap-2">
                        <span className="text-lg">🔖</span> Save for later
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
