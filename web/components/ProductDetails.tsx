"use client";

import { useState } from "react";
import { motion, Variants } from "framer-motion";
import classNames from "classnames";

const COLORS = [
    { id: "blue", name: "Blue", hex: "#2A364F", image: "/headphone coulour image/blue.png" },
    { id: "purple", name: "Purple", hex: "#433A52", image: "/headphone coulour image/purple.png" },
    { id: "midnight", name: "Midnight", hex: "#1D1E20", image: "/headphone coulour image/midnight.png" },
    { id: "starlight", name: "Starlight", hex: "#F0EBE5", image: "/headphone coulour image/starlight.png" },
    { id: "orange", name: "Orange", hex: "#E36C56", image: "/headphone coulour image/orange.png" },
];

export default function ProductDetails() {
    const [selectedColor, setSelectedColor] = useState(COLORS[0]);

    // Animation Variants
    const fadeUpVariant: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
    };

    const staggerContainer: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    return (
        <div className="bg-[#050505] text-[#F5F5F7] pb-20 overflow-hidden relative z-10">

            {/* Section 1: Design - Radically Original Composition */}
            <div className="py-32 container-custom relative">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeUpVariant}
                    className="max-w-4xl mx-auto text-center mb-24"
                >
                    <h2 className="text-5xl md:text-7xl font-bold mb-8 text-white">
                        A radically original composition.
                    </h2>
                    <p className="text-2xl text-white/60 font-medium leading-relaxed">
                        The over-ear headphone has been completely reimagined. From cushion to canopy, AirPods Max are designed for an uncompromising fit that creates the optimal acoustic seal for many different head shapes — fully immersing you in every sound.
                    </p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    <motion.div variants={fadeUpVariant} className="bg-white/5 rounded-3xl p-10 border border-white/10 hover:bg-white/10 transition-colors">
                        <h3 className="text-xl font-semibold text-white mb-4">The canopy</h3>
                        <p className="text-white/60 leading-relaxed">
                            Spanning the headband, the canopy is made from a breathable knit mesh, distributing weight to reduce on-head pressure.
                        </p>
                    </motion.div>
                    <motion.div variants={fadeUpVariant} className="bg-white/5 rounded-3xl p-10 border border-white/10 hover:bg-white/10 transition-colors">
                        <h3 className="text-xl font-semibold text-white mb-4">Stainless steel frame</h3>
                        <p className="text-white/60 leading-relaxed">
                            Wrapped in a soft-to-the-touch material for a remarkable combination of strength, flexibility and comfort.
                        </p>
                    </motion.div>
                    <motion.div variants={fadeUpVariant} className="bg-white/5 rounded-3xl p-10 border border-white/10 hover:bg-white/10 transition-colors">
                        <h3 className="text-xl font-semibold text-white mb-4">Telescoping arms</h3>
                        <p className="text-white/60 leading-relaxed">
                            Smoothly extend and stay where you set them, for a consistent fit and seal.
                        </p>
                    </motion.div>
                </motion.div>
            </div>

            {/* Section 2: Audio - Sounds like an epiphany */}
            <div className="py-32 bg-[#0A0A0C]">
                <div className="container-custom">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeUpVariant}
                        className="max-w-4xl mb-16"
                    >
                        <h2 className="text-5xl md:text-7xl font-bold mb-6 text-white">
                            Sounds like an epiphany.
                        </h2>
                        <p className="text-2xl text-white/60 font-medium leading-relaxed">
                            AirPods Max combine high-fidelity audio with industry-leading Active Noise Cancellation to deliver an unparalleled listening experience. Each part of their custom-built driver works to produce sound with ultra-low distortion across the audible range. From deep, rich bass to accurate mids and crisp, clean highs, you’ll hear every note with a new sense of clarity.
                        </p>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={staggerContainer}
                        className="grid grid-cols-1 md:grid-cols-2 gap-8"
                    >
                        <motion.div variants={fadeUpVariant} className="bg-black rounded-3xl p-12 border border-white/10 flex flex-col justify-end h-[500px] relative overflow-hidden group">
                            {/* Background Image Layer */}
                            <div className="absolute inset-0 z-0">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src="/images/h1_chip_background.png"
                                    alt="H1 Chip Details"
                                    className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-700 scale-100 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                            </div>

                            <div className="relative z-10">
                                <h3 className="text-3xl font-bold text-white mb-4">Computational audio. Key to performance.</h3>
                                <p className="text-white/60 text-lg">
                                    With a powerful Apple-designed H1 chip in each cup, our custom acoustic design and advanced software, AirPods Max use computational audio to create a breakthrough listening experience.
                                </p>
                            </div>
                        </motion.div>
                        <motion.div variants={fadeUpVariant} className="bg-gradient-to-br from-[#0050FF]/20 to-[#00D6FF]/20 rounded-3xl p-12 border border-white/10 flex flex-col justify-end h-[500px] relative overflow-hidden group">
                            {/* Background Image Layer */}
                            <div className="absolute inset-0 z-0">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src="/images/immersive_listening.png"
                                    alt="Immersive Listening Visualization"
                                    className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-700 scale-100 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                            </div>

                            <div className="relative z-10">
                                <h3 className="text-3xl font-bold text-white mb-4">Immersive listening.</h3>
                                <p className="text-white/60 text-lg">
                                    To cancel unwanted external sound, AirPods Max use a total of six outward-facing microphones to detect noise in your environment, and two inward-facing microphones to measure what you’re hearing.
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Colors Section */}
            <div className="py-32 bg-[#050505] relative border-t border-white/10">
                <div className="container-custom">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeUpVariant}
                        className="text-center mb-16"
                    >
                        <h2 className="text-5xl md:text-7xl font-bold mb-6 text-white">
                            Five fresh colors.
                        </h2>
                        <p className="text-2xl text-white/60 font-medium">
                            {selectedColor.name}
                        </p>
                    </motion.div>

                    <div className="flex flex-col items-center">
                        {/* Interactive Image Display */}
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeUpVariant}
                            className="w-full max-w-2xl h-[400px] md:h-[600px] relative mb-16 flex items-center justify-center"
                        >
                            {COLORS.map((color) => (
                                <img
                                    key={color.id}
                                    src={color.image}
                                    alt={`AirPods Max in ${color.name}`}
                                    className={classNames(
                                        "absolute max-w-full max-h-full object-contain transition-all duration-700 ease-in-out",
                                        selectedColor.id === color.id ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
                                    )}
                                />
                            ))}
                        </motion.div>

                        {/* Color Picker Buttons */}
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeUpVariant}
                            className="flex gap-6 p-4 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
                        >
                            {COLORS.map((color) => (
                                <button
                                    key={color.id}
                                    onClick={() => setSelectedColor(color)}
                                    className={classNames(
                                        "w-12 h-12 rounded-full relative transition-transform duration-300",
                                        selectedColor.id === color.id ? "scale-110" : "hover:scale-105"
                                    )}
                                    style={{ backgroundColor: color.hex }}
                                    aria-label={`Select ${color.name}`}
                                    title={color.name}
                                >
                                    {/* Selection Ring */}
                                    {selectedColor.id === color.id && (
                                        <motion.div
                                            layoutId="selectionRing"
                                            className="absolute -inset-2 rounded-full border-2 border-white/30"
                                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                        />
                                    )}
                                </button>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Ecosystem Bento Box Section */}
            <div className="py-32 bg-[#0A0A0C]">
                <div className="container-custom">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeUpVariant}
                        className="max-w-4xl mx-auto text-center mb-16"
                    >
                        <h2 className="text-5xl md:text-7xl font-bold mb-6 text-white">
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
                                Effortlessly Apple.
                            </span>
                        </h2>
                        <p className="text-2xl text-white/60 font-medium">
                            AirPods Max connect immediately to your iPhone or iPad. To pair, simply place AirPods Max near your device and tap Connect on your screen.
                        </p>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={staggerContainer}
                        className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]"
                    >
                        {/* Box 1: One-tap setup (Large Span) */}
                        <motion.div
                            variants={fadeUpVariant}
                            className="bg-[#1D1D1F] rounded-3xl p-10 border border-white/10 md:col-span-2 relative overflow-hidden group hover:border-white/30 transition-colors"
                        >
                            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all duration-500"></div>
                            <div className="relative z-10 h-full flex flex-col justify-between">
                                <div className="text-4xl">📱</div>
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-2">One-tap setup.</h3>
                                    <p className="text-white/60 w-3/4">
                                        Instantly connect to your iPhone or iPad. Just place AirPods Max near your device and tap Connect.
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Box 2: Audio Sharing */}
                        <motion.div
                            variants={fadeUpVariant}
                            className="bg-gradient-to-br from-[#1C1C1E] to-[#2C2C2E] rounded-3xl p-10 border border-white/10 relative overflow-hidden group hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] transition-all"
                        >
                            <div className="relative z-10 h-full flex flex-col justify-between">
                                <div className="text-4xl">🎧🎧</div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">Audio Sharing.</h3>
                                    <p className="text-white/60 text-sm">
                                        Stream an audio stream between two sets of AirPods on your iPhone, iPad, Mac or Apple TV.
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Box 3: Seamless Switching */}
                        <motion.div
                            variants={fadeUpVariant}
                            className="bg-[#1D1E20] rounded-3xl p-10 border border-white/10 relative overflow-hidden group hover:bg-[#252528] transition-colors"
                        >
                            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-all duration-500"></div>
                            <div className="relative z-10 h-full flex flex-col justify-between">
                                <div className="text-4xl text-white/40 group-hover:text-white/80 transition-colors">💻 ↔️ 📱</div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">Seamless switching.</h3>
                                    <p className="text-white/60 text-sm">
                                        Moves seamlessly between your iPhone, iPad, Mac and Apple Watch.
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Box 4: Always-on Siri (Wide Bottom Span) */}
                        <motion.div
                            variants={fadeUpVariant}
                            className="bg-[#050505] rounded-3xl p-10 border border-white/10 md:col-span-2 relative overflow-hidden group"
                        >
                            {/* Subtle vibrant swirl effect for Siri */}
                            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[rgba(255,0,128,0.1)] via-[rgba(0,128,255,0.05)] to-transparent group-hover:h-3/4 transition-all duration-[800ms] ease-out"></div>
                            <div className="relative z-10 h-full flex flex-col justify-between">
                                <div className="w-12 h-12 rounded-full border-2 border-white/20 flex items-center justify-center font-bold text-xl group-hover:border-blue-400 group-hover:text-blue-400 transition-colors duration-500">
                                    Siri
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-2">Always-on “Siri”.</h3>
                                    <p className="text-white/60 w-full md:w-2/3">
                                        Get directions, check the weather, schedule a meeting and more with a simple "Siri". With Announce Notifications, Siri can automatically read important notifications from Messages, Phone, Calendar, Reminders and more.
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* What's in the Box */}
            <div className="py-24 container-custom">
                <motion.h3
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeUpVariant}
                    className="text-4xl font-bold mb-16 text-center text-white"
                >
                    What’s in the Box
                </motion.h3>
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                    className="grid grid-cols-2 md:grid-cols-4 gap-8"
                >
                    {[
                        { name: "AirPods Max", icon: "🎧" },
                        { name: "Smart Case", icon: "👜" },
                        { name: "USB-C Charge Cable", icon: "⚡" },
                        { name: "Documentation", icon: "📄" },
                    ].map((item) => (
                        <motion.div key={item.name} variants={fadeUpVariant} className="bg-white/5 border border-white/10 rounded-3xl p-10 text-center hover:bg-white/10 transition-colors group">
                            <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                            <p className="font-medium text-lg text-white/90">{item.name}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* Buying Essentials (Minimal) */}
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUpVariant}
                className="py-10 container-custom border-t border-white/10"
            >
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div>
                        <h2 className="text-3xl font-bold text-white mb-2">AirPods Max</h2>
                        <p className="text-white/50">Free engraving. Returns are easy. Pick up at the Apple Store.</p>
                    </div>
                    <div className="flex flex-col items-end">
                        <p className="text-2xl font-semibold text-white mb-1">₹59900.00</p>
                        <p className="text-sm text-white/40 mb-4">(Inclusive of all taxes)</p>
                        <button className="bg-[#0071E3] text-white px-8 py-3 rounded-full font-medium hover:bg-[#0077ED] transition-colors">
                            Buy
                        </button>
                    </div>
                </div>
            </motion.div>

        </div>
    );
}
