"use client";

import Navbar from "@/components/Navbar";
import ScrollSequence from "@/components/ScrollSequence";
import TextOverlay from "@/components/TextOverlay";
import ProductDetails from "@/components/ProductDetails";
import { useScroll } from "framer-motion";
import { useRef } from "react";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll progress of the main interaction area
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <main className="bg-[#050505] min-h-screen relative">
      <Navbar />

      {/* 
        Scroll Container: 
        This div determines the total scroll duration for the scrollytelling experience.
        400vh -> ~4000px of scroll distance.
      */}
      <div ref={containerRef} className="relative h-[500vh]">

        {/* Sticky Wrapper: Holds the Canvas and Overlay pinned to viewport */}
        <div className="sticky top-0 h-screen w-full overflow-hidden">

          {/* Layer 1: The Image Sequence (Canvas) */}
          <ScrollSequence scrollYProgress={scrollYProgress} />

          {/* Layer 2: The Text Overlay (Driven by same scroll progress) */}
          <TextOverlay scrollYProgress={scrollYProgress} />

        </div>

      </div>

      {/* Product Details Section (Overview, Box Content, Legal) */}
      <ProductDetails />

      {/* Apple-style Footer */}
      <footer className="bg-[#050505] text-[#F5F5F7] py-10 text-xs border-t border-white/10">
        <div className="container-custom">
          {/* Disclaimer Section */}
          <div className="border-b border-white/10 pb-6 mb-6 text-white/40 space-y-2">
            <p>1. Spatial Audio works with movies, TV and video in supported apps. iPhone with TrueDepth camera required to create a personalised profile.</p>
            <p>2. Battery life depends on device settings, environment, usage and many other factors.</p>
            <p>3. Siri may not be available in all languages or in all areas, and features may vary by area. Internet access required. Mobile data charges may apply.</p>
          </div>

          {/* Links Columns */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-8">
            <div>
              <h3 className="font-semibold mb-2 text-white/50">Shop and Learn</h3>
              <ul className="space-y-2 text-white/70 hover:text-white transition-colors">
                <li><a href="#" className="hover:underline">Store</a></li>
                <li><a href="#" className="hover:underline">Mac</a></li>
                <li><a href="#" className="hover:underline">iPad</a></li>
                <li><a href="#" className="hover:underline">iPhone</a></li>
                <li><a href="#" className="hover:underline">Watch</a></li>
                <li><a href="#" className="hover:underline">AirPods</a></li>
                <li><a href="#" className="hover:underline">TV & Home</a></li>
                <li><a href="#" className="hover:underline">AirTag</a></li>
                <li><a href="#" className="hover:underline">Accessories</a></li>
                <li><a href="#" className="hover:underline">Gift Cards</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-white/50">Apple Wallet</h3>
              <ul className="space-y-2 text-white/70 mb-6">
                <li><a href="#" className="hover:underline">Wallet</a></li>
                <li><a href="#" className="hover:underline">Apple Pay</a></li>
              </ul>
              <h3 className="font-semibold mb-2 text-white/50">Account</h3>
              <ul className="space-y-2 text-white/70">
                <li><a href="#" className="hover:underline">Manage Your ID</a></li>
                <li><a href="#" className="hover:underline">Apple Store Account</a></li>
                <li><a href="#" className="hover:underline">iCloud.com</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-white/50">Entertainment</h3>
              <ul className="space-y-2 text-white/70">
                <li><a href="#" className="hover:underline">Apple One</a></li>
                <li><a href="#" className="hover:underline">Apple TV+</a></li>
                <li><a href="#" className="hover:underline">Apple Music</a></li>
                <li><a href="#" className="hover:underline">Apple Arcade</a></li>
                <li><a href="#" className="hover:underline">Apple Podcasts</a></li>
                <li><a href="#" className="hover:underline">Apple Books</a></li>
                <li><a href="#" className="hover:underline">App Store</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-white/50">Apple Store</h3>
              <ul className="space-y-2 text-white/70">
                <li><a href="#" className="hover:underline">Find a Store</a></li>
                <li><a href="#" className="hover:underline">Genius Bar</a></li>
                <li><a href="#" className="hover:underline">Today at Apple</a></li>
                <li><a href="#" className="hover:underline">Apple Camp</a></li>
                <li><a href="#" className="hover:underline">Apple Trade In</a></li>
                <li><a href="#" className="hover:underline">Order Status</a></li>
                <li><a href="#" className="hover:underline">Shopping Help</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-white/50">Apple Values</h3>
              <ul className="space-y-2 text-white/70 mb-6">
                <li><a href="#" className="hover:underline">Accessibility</a></li>
                <li><a href="#" className="hover:underline">Environment</a></li>
                <li><a href="#" className="hover:underline">Privacy</a></li>
                <li><a href="#" className="hover:underline">Supply Chain</a></li>
              </ul>
              <h3 className="font-semibold mb-2 text-white/50">About Apple</h3>
              <ul className="space-y-2 text-white/70">
                <li><a href="#" className="hover:underline">Newsroom</a></li>
                <li><a href="#" className="hover:underline">Apple Leadership</a></li>
                <li><a href="#" className="hover:underline">Career Opportunities</a></li>
                <li><a href="#" className="hover:underline">Investors</a></li>
                <li><a href="#" className="hover:underline">Ethics & Compliance</a></li>
                <li><a href="#" className="hover:underline">Events</a></li>
                <li><a href="#" className="hover:underline">Contact Apple</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-white/40">
            <div className="mb-4 md:mb-0">
              <p>More ways to shop: <a href="#" className="text-[#00D6FF] hover:underline">Find an Apple Store</a> or <a href="#" className="text-[#00D6FF] hover:underline">other retailer</a> near you. Or call 1-800-MY-APPLE.</p>
            </div>
            <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-center">
              <p className="mb-2 md:mb-0">Copyright © 2026 Apple Inc. All rights reserved.</p>
              <div className="flex gap-4">
                <a href="#" className="hover:underline">Privacy Policy</a>
                <span className="border-l border-white/20 h-3 my-auto"></span>
                <a href="#" className="hover:underline">Terms of Use</a>
                <span className="border-l border-white/20 h-3 my-auto"></span>
                <a href="#" className="hover:underline">Sales and Refunds</a>
                <span className="border-l border-white/20 h-3 my-auto"></span>
                <a href="#" className="hover:underline">Legal</a>
                <span className="border-l border-white/20 h-3 my-auto"></span>
                <a href="#" className="hover:underline">Site Map</a>
              </div>
              <p className="md:ml-4">United States</p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
