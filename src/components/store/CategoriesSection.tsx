"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function CategoriesSection() {
  const categories = [
    {
      name: "Men",
      href: "/products?category=Men",
      image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1000&auto=format&fit=crop",
    },
    {
      name: "Women",
      href: "/products?category=Women",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1000&auto=format&fit=crop",
    },
    {
      name: "Kids",
      href: "/products?category=Kids",
      image: "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?q=80&w=1000&auto=format&fit=crop",
    },
  ];

  return (
    <section className="py-2">
      <div className="grid grid-cols-1 md:grid-cols-3">
        {categories.map((cat, i) => (
          <Link href={cat.href} key={cat.name}>
            <motion.div 
              className="relative h-[60vh] md:h-[80vh] group overflow-hidden"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500 z-10" />
              <img 
                src={cat.image} 
                alt={cat.name} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-x-0 bottom-0 p-8 z-20 flex items-end justify-between">
                <h3 className="text-4xl font-black text-white uppercase tracking-wider">{cat.name}</h3>
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm border border-white/50 flex items-center justify-center text-white transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <ArrowUpRight className="h-6 w-6" />
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </section>
  );
}
