"use client";

import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function CartPage() {
  const { items, updateQuantity, removeItem, getTotal } = useCartStore();

  const subtotal = getTotal();
  const shipping = subtotal > 150 ? 0 : 15;
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center mb-6">
          <Trash2 className="w-10 h-10 text-neutral-300" />
        </div>
        <h2 className="text-3xl font-black tracking-tighter mb-4">YOUR CART IS EMPTY</h2>
        <p className="text-neutral-500 mb-8 max-w-md">
          Looks like you haven't added anything to your cart yet. Let's get you started!
        </p>
        <Link href="/products" className={cn(buttonVariants({ size: "lg" }), "h-14 px-8 rounded-full font-bold")}>
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-8 py-12">
      <h1 className="text-4xl font-black tracking-tighter mb-10">SHOPPING CART ({items.length})</h1>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Cart Items */}
        <div className="flex-1">
          <div className="space-y-6">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 sm:gap-6 bg-white p-4 sm:p-6 rounded-2xl border border-neutral-100 shadow-sm relative group">
                {/* Item Image */}
                <div className="w-24 h-32 sm:w-32 sm:h-40 bg-neutral-50 rounded-xl overflow-hidden shrink-0 relative">
                  {item.customization?.designData ? (
                    <img src={item.customization.designData} alt="Custom Design" className="w-full h-full object-cover" />
                  ) : (
                    <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                  )}
                </div>

                {/* Item Details */}
                <div className="flex flex-col flex-1 py-1">
                  <div className="flex justify-between items-start pr-8">
                    <div>
                      <h3 className="font-semibold text-lg line-clamp-1">{item.product.name}</h3>
                      <p className="text-sm text-neutral-500 mt-1">
                        Size: <span className="text-black font-medium">{item.selectedSize}</span> | Color: <span className="text-black font-medium">{item.selectedColor.name}</span>
                      </p>
                      {item.customization && (
                        <span className="inline-block mt-2 text-[10px] font-bold uppercase tracking-widest bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                          Custom Design (+$15)
                        </span>
                      )}
                    </div>
                    <p className="font-semibold text-lg sm:text-xl">
                      ${((item.product.price + (item.customization ? 15 : 0)) * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  <div className="mt-auto flex items-center justify-between">
                    {/* Quantity Control */}
                    <div className="flex items-center border border-neutral-200 rounded-lg h-10 w-fit overflow-hidden">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-10 flex items-center justify-center hover:bg-neutral-100 transition-colors text-neutral-500 hover:text-black h-full"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <div className="w-10 flex items-center justify-center font-medium text-sm h-full border-x border-neutral-200">
                        {item.quantity}
                      </div>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-10 flex items-center justify-center hover:bg-neutral-100 transition-colors text-neutral-500 hover:text-black h-full"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <button 
                      onClick={() => removeItem(item.id)}
                      className="text-sm font-medium text-neutral-400 hover:text-red-500 underline underline-offset-4 absolute top-4 right-4 sm:static"
                    >
                      <span className="hidden sm:inline">Remove</span>
                      <Trash2 className="w-5 h-5 sm:hidden" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-96 shrink-0">
          <div className="bg-neutral-50 rounded-2xl p-6 sm:p-8 sticky top-28">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>
            
            <div className="space-y-4 text-sm mb-6">
              <div className="flex justify-between items-center text-neutral-600">
                <span>Subtotal</span>
                <span className="font-medium text-black">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-neutral-600">
                <span>Estimated Shipping</span>
                <span className="font-medium text-black">
                  {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between items-center text-neutral-600">
                <span>Estimated Tax (8%)</span>
                <span className="font-medium text-black">${tax.toFixed(2)}</span>
              </div>
            </div>

            <Separator className="mb-6 bg-neutral-200" />

            <div className="flex justify-between items-center mb-8">
              <span className="text-lg font-bold">Total</span>
              <span className="text-2xl font-black">${total.toFixed(2)}</span>
            </div>

            <Link href="/checkout" className={cn(buttonVariants({ size: "lg" }), "w-full h-14 rounded-full font-bold shadow-lg")}>
              Proceed to Checkout
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            
            <p className="text-center text-xs text-neutral-500 mt-4">
              Free shipping on orders over $150.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
