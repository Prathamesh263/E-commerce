"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/data";
import { useCartStore } from "@/store/useCartStore";
import { Button, buttonVariants } from "@/components/ui/button";
import { Heart, Minus, Plus, Wand2, ArrowLeft, Star, StarHalf } from "lucide-react";
import { toast } from "sonner";
import { useUserStore } from "@/store/useUserStore";
import { cn } from "@/lib/utils";

export function ProductDetailClient({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "");
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || { name: "Default", hex: "#000" });
  const [quantity, setQuantity] = useState(1);

  const addItem = useCartStore((state) => state.addItem);
  const { wishlist, toggleWishlist } = useUserStore();
  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      product,
      quantity,
      selectedSize,
      selectedColor,
    });
    toast.success(`${product.name} added to cart`);
  };

  const handleWishlist = () => {
    toggleWishlist(product.id);
    if (!isWishlisted) {
      toast.success("Added to wishlist");
    } else {
      toast("Removed from wishlist");
    }
  };

  // Mock Stars rendering
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
        stars.push(<Star key={i} className="w-4 h-4 fill-black text-black" />);
    }
    if (hasHalfStar) {
        stars.push(<StarHalf key="half" className="w-4 h-4 fill-black text-black" />);
    }
    const emptyStarsCount = 5 - stars.length;
    for (let i = 0; i < emptyStarsCount; i++) {
        stars.push(<Star key={`empty-${i}`} className="w-4 h-4 text-neutral-300" />);
    }
    return stars;
  };

  return (
    <div className="container mx-auto px-4 md:px-8 py-8">
      {/* Breadcrumb / Back Navigation */}
      <div className="mb-8">
        <Link href="/products" className="inline-flex items-center text-sm font-medium text-neutral-500 hover:text-black">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Collection
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        {/* Left: Image Gallery */}
        <div className="flex flex-col-reverse md:flex-row gap-4 lg:sticky lg:top-28 h-fit">
          <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-y-auto md:w-24 shrink-0 no-scrollbar">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={cn(
                  "relative w-20 h-24 md:w-full md:h-32 rounded-xl overflow-hidden shrink-0 transition-opacity",
                  selectedImage === idx ? "opacity-100 ring-2 ring-black" : "opacity-50 hover:opacity-100"
                )}
              >
                <img src={img} alt={`${product.name} - View ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
          <div className="flex-1 relative aspect-[3/4] md:aspect-auto md:h-[calc(100vh-12rem)] bg-neutral-100 rounded-2xl overflow-hidden shrink-0">
            <img 
              src={product.images[selectedImage]} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right: Product Details */}
        <div className="flex flex-col">
          {product.isNew && (
            <span className="text-xs font-bold tracking-widest uppercase mb-4 text-neutral-500">
              New Arrival
            </span>
          )}
          
          <div className="flex justify-between items-start gap-4">
            <h1 className="text-3xl md:text-5xl font-black tracking-tighter mb-4">{product.name}</h1>
            <Button variant="ghost" size="icon" onClick={handleWishlist} className="shrink-0 rounded-full h-12 w-12 hover:bg-neutral-100">
              <Heart className={cn("w-6 h-6", isWishlisted && "fill-red-500 text-red-500")} />
            </Button>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-1">
              {renderStars(product.rating)}
            </div>
            <span className="text-sm font-medium text-neutral-500">
              {product.reviews} reviews
            </span>
          </div>

          <div className="flex items-center gap-4 mb-8">
            <span className="text-2xl font-semibold">${product.price}</span>
            {product.originalPrice && (
              <span className="text-xl text-neutral-400 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>

          <p className="text-neutral-600 mb-10 leading-relaxed text-lg">
            {product.description}
          </p>

          <hr className="border-neutral-200 mb-8" />

          {/* Color Selection */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-lg">Color</h3>
              <span className="text-sm font-medium text-neutral-500">{selectedColor.name}</span>
            </div>
            <div className="flex flex-wrap gap-4">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color)}
                  className={cn(
                    "w-12 h-12 rounded-full border-2 focus:outline-none transition-all",
                    selectedColor.name === color.name ? "border-black scale-110 shadow-md" : "border-neutral-200 hover:scale-105 hover:border-neutral-300"
                  )}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-lg">Size</h3>
              <button className="text-sm font-medium underline underline-offset-4 text-neutral-500 hover:text-black">
                Size Guide
              </button>
            </div>
            <div className="grid grid-cols-4 md:grid-cols-5 gap-3">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={cn(
                    "h-12 rounded-xl text-sm font-semibold border focus:outline-none transition-colors",
                    selectedSize === size 
                      ? "bg-black text-white border-black" 
                      : "bg-white text-black border-neutral-200 hover:border-black"
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mb-10">
            <h3 className="font-semibold text-lg mb-4">Quantity</h3>
            <div className="flex items-center border border-neutral-200 rounded-xl w-fit overflow-hidden h-14">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-14 items-center justify-center flex hover:bg-neutral-100 transition-colors h-full text-neutral-500 hover:text-black"
              >
                <Minus className="w-5 h-5" />
              </button>
              <div className="w-16 flex items-center justify-center font-semibold text-lg h-full border-x border-neutral-200">
                {quantity}
              </div>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-14 items-center justify-center flex hover:bg-neutral-100 transition-colors h-full text-neutral-500 hover:text-black"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-auto pt-4 border-t border-neutral-200">
            <Button 
              size="lg" 
              onClick={handleAddToCart}
              className="flex-1 h-14 text-base rounded-full font-bold shadow-lg shadow-black/10"
            >
              Add to Cart - ${(product.price * quantity).toFixed(2)}
            </Button>
            
            {product.isCustomizable && (
              <Link
                href={`/customize?id=${product.id}`}
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-14 text-base rounded-full font-bold border-2")}
              >
                <Wand2 className="w-5 h-5 mr-2" />
                Customize Design
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
