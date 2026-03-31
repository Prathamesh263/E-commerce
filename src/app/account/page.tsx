"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useUserStore } from "@/store/useUserStore";
import { getProductById } from "@/lib/data";
import { ProductCard } from "@/components/store/ProductCard";
import { Button, buttonVariants } from "@/components/ui/button";
import { Package, Heart, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { badgeVariants } from "@/components/ui/badge";

export default function AccountPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeTab = searchParams.get("tab") || "orders";

  const { orders, wishlist } = useUserStore();

  const handleTabChange = (tab: "orders" | "wishlist") => {
    router.replace(`/account?tab=${tab}`);
  };

  const wishlistProducts = wishlist.map((id) => getProductById(id)).filter(Boolean);

  return (
    <div className="container mx-auto px-4 md:px-8 py-12 min-h-[70vh]">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar */}
        <div className="w-full md:w-64 shrink-0">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-neutral-200 rounded-full flex items-center justify-center text-xl font-bold">
              JD
            </div>
            <div>
              <h2 className="font-bold text-xl">John Doe</h2>
              <p className="text-sm text-neutral-500">Premium Member</p>
            </div>
          </div>

          <nav className="flex flex-col gap-2">
            <button
              onClick={() => handleTabChange("orders")}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors text-left",
                activeTab === "orders" ? "bg-black text-white" : "hover:bg-neutral-100"
              )}
            >
              <Package className="w-5 h-5" />
              Order History
            </button>
            <button
              onClick={() => handleTabChange("wishlist")}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors text-left",
                activeTab === "wishlist" ? "bg-black text-white" : "hover:bg-neutral-100"
              )}
            >
              <Heart className="w-5 h-5" />
              Wishlist
              {wishlist.length > 0 && (
                <span className={cn(
                  "ml-auto text-xs px-2 py-0.5 rounded-full font-bold",
                  activeTab === "wishlist" ? "bg-white text-black" : "bg-neutral-200"
                )}>
                  {wishlist.length}
                </span>
              )}
            </button>
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === "orders" ? (
            <div>
              <h1 className="text-3xl font-black tracking-tighter mb-8 block pb-4 border-b border-neutral-100">ORDER HISTORY</h1>
              
              {orders.length === 0 ? (
                <div className="text-center py-20 bg-neutral-50 rounded-2xl">
                  <Package className="w-10 h-10 text-neutral-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No orders found</h3>
                  <p className="text-neutral-500 mb-6">You haven't placed any orders yet.</p>
                  <Link href="/products" className={buttonVariants()}>Shop Now</Link>
                </div>
              ) : (
                <div className="space-y-6">
                  {orders.map((order) => (
                    <div key={order.id} className="border border-neutral-200 rounded-2xl p-6 hover:shadow-md transition-shadow">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-neutral-100">
                        <div>
                          <p className="text-xs font-bold text-neutral-400 tracking-widest uppercase mb-1">Order Placed</p>
                          <p className="font-semibold">{new Date(order.date).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-neutral-400 tracking-widest uppercase mb-1">Total Amount</p>
                          <p className="font-semibold">${order.total.toFixed(2)}</p>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-neutral-400 tracking-widest uppercase mb-1">Order ID</p>
                          <p className="font-mono text-sm">{order.id}</p>
                        </div>
                        <div className="hidden sm:block">
                          <span className={cn(badgeVariants({ variant: "outline" }), "bg-amber-50 text-amber-700 border-amber-200 uppercase tracking-widest text-[10px]")}>
                            {order.status}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-4">
                        {order.items.map((item, index) => (
                          <div key={index} className="flex gap-4">
                            <div className="w-16 h-20 bg-neutral-100 rounded-lg overflow-hidden shrink-0">
                              <img src={item.customization?.designData || item.product.images[0]} alt="" className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold line-clamp-1">{item.product.name}</h4>
                              <p className="text-sm text-neutral-500 mt-1">
                                {item.selectedSize} / {item.selectedColor.name} x {item.quantity}
                              </p>
                              {item.customization && (
                                <span className="inline-block mt-1 text-[10px] font-bold uppercase tracking-widest bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                                  Customized
                                </span>
                              )}
                            </div>
                            <div className="font-semibold hidden sm:block">
                              ${((item.product.price + (item.customization ? 15 : 0)) * item.quantity).toFixed(2)}
                            </div>
                          </div>
                        ))}
                      </div>
                      
                      <div className="mt-6 pt-6 border-t border-neutral-100 flex justify-end">
                         <Button variant="outline" className="w-full sm:w-auto h-12 px-6 rounded-full font-bold">
                           View Invoice & Details
                         </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div>
              <h1 className="text-3xl font-black tracking-tighter mb-8 block pb-4 border-b border-neutral-100">MY WISHLIST</h1>
              
              {wishlistProducts.length === 0 ? (
                <div className="text-center py-20 bg-neutral-50 rounded-2xl">
                  <Heart className="w-10 h-10 text-neutral-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Your wishlist is empty</h3>
                  <p className="text-neutral-500 mb-6">Save items you love here to easily find them later.</p>
                  <Link href="/products" className={buttonVariants()}>Discover Products</Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {wishlistProducts.map((product) => (
                    product && <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
