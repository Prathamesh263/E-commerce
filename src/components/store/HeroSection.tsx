"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background with slight parallax / movement */}
      <motion.div 
        className="absolute inset-0 z-0"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <div className="absolute inset-0 bg-neutral-900/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2000&auto=format&fit=crop" 
          alt="Fashion Background" 
          className="w-full h-full object-cover"
        />
      </motion.div>

      <div className="container relative z-10 mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-white/20 text-white backdrop-blur-md border border-white/30 text-xs font-semibold uppercase tracking-wider mb-6">
            New Arrival Collection
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter mb-6">
            ELEVATE <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-500">
              YOUR STYLE
            </span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <p className="text-lg md:text-xl text-neutral-200 max-w-2xl mx-auto mb-10 font-medium">
            Discover a world of premium quality garments. Pre-designed perfection or customize it to make it yours.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/products" className={cn(buttonVariants({ size: "lg" }), "h-14 px-8 text-base bg-white text-black hover:bg-neutral-200 rounded-full w-full sm:w-auto font-bold")}>
            Shop Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
          <Link href="/customize" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "h-14 px-8 text-base bg-black/20 text-white border-white/30 backdrop-blur-md hover:bg-white/30 hover:text-white rounded-full w-full sm:w-auto font-bold")}>
            Customize Apparel
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
