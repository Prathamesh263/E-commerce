"use client";

import { CheckCircle2, Package, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  return (
    <div className="container mx-auto px-4 py-24 flex flex-col items-center justify-center min-h-[70vh] text-center">
      <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-8 relative">
        <CheckCircle2 className="w-12 h-12 text-green-600" />
        <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
          <Package className="w-5 h-5 text-neutral-500" />
        </div>
      </div>
      
      <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">ORDER CONFIRMED!</h1>
      <p className="text-lg text-neutral-500 max-w-md mx-auto mb-2">
        Thank you for your purchase. We've received your order and are getting it ready to ship.
      </p>
      
      {orderId && (
        <div className="bg-neutral-50 border border-neutral-100 px-6 py-3 rounded-xl mb-10">
          <span className="text-sm text-neutral-500 uppercase tracking-widest font-semibold mr-2">Order ID:</span>
          <span className="font-mono font-bold">{orderId}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <Link href="/account?tab=orders" className={cn(buttonVariants({ size: "lg" }), "h-14 px-8 rounded-full font-bold w-full sm:w-auto")}>
          View Order Status
          <ArrowRight className="w-5 h-5 ml-2" />
        </Link>
        <Link href="/products" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-14 px-8 rounded-full font-bold w-full sm:w-auto bg-transparent border-2 hover:bg-neutral-50")}>
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
