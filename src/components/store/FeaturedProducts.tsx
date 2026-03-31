"use client";

import { motion } from "framer-motion";
import { getFeaturedProducts } from "@/lib/data";
import { ProductCard } from "./ProductCard";

export function FeaturedProducts() {
  const products = getFeaturedProducts();

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-neutral-400 mb-2 block">Premium Selects</span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter">FEATURED <br /> ARRIVALS</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
