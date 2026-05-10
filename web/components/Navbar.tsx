"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils"; // We might need to create this util or just use clsx directly

import { Command } from "lucide-react"; // Using Command icon as a placeholder logo if needed, or text

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out border-b border-transparent",
        scrolled
          ? "bg-black/70 backdrop-blur-md py-3 border-white/5"
          : "bg-transparent py-5"
      )}
    >
      <div className="container-custom flex items-center justify-between">
        {/* Left: Logo */}
        <Link href="/" className="text-white font-medium text-lg tracking-tight hover:opacity-80 transition-opacity">
          Apple AirPods Max
        </Link>

        {/* Center: Links (Hidden on mobile for now, can add hamburger later) */}
        <div className={cn(
            "hidden md:flex items-center space-x-8 transition-opacity duration-500",
            scrolled ? "opacity-100" : "opacity-0 translate-y-[-10px]" 
            // Apple nav links often appear after scroll or are always there but subtle. 
            // User request: "The nav starts nearly invisible at the top and gently fades in after a small scroll"
          )}
        >
          {["Overview", "Technology", "Noise Cancelling", "Specs"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="text-sm text-white/70 hover:text-white transition-colors"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Right: CTA */}
        <div className={cn(
             "transition-all duration-500",
             scrolled ? "opacity-100" : "opacity-0"
        )}>
          <button className="bg-white text-black px-4 py-1.5 rounded-full text-sm font-medium hover:scale-105 transition-transform">
            Buy
          </button>
        </div>
      </div>
    </nav>
  );
}
