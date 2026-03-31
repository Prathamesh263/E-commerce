"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/useCartStore";
import { useUserStore } from "@/store/useUserStore";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getTotal, clearCart } = useCartStore();
  const { addOrder } = useUserStore();

  const subtotal = getTotal();
  const shipping = subtotal > 150 ? 0 : 15;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "US",
  });

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <Link href="/products" className={buttonVariants()}>Go Shopping</Link>
      </div>
    );
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleMockPayment = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.firstName || !formData.street || !formData.city || !formData.zipCode) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setIsLoading(true);

    // Simulate Payment Gateway (Razorpay mock)
    setTimeout(() => {
      const order = addOrder({
        items: [...items],
        total,
        address: {
          fullName: `${formData.firstName} ${formData.lastName}`,
          street: formData.street,
          city: formData.city,
          zipCode: formData.zipCode,
          country: formData.country,
        }
      });

      clearCart();
      setIsLoading(false);
      toast.success("Payment Successful!");
      
      // Redirect to success page
      router.push(`/checkout/success?orderId=${order.id}`);
    }, 2500); // 2.5 second mock delay
  };

  return (
    <div className="container mx-auto px-4 md:px-8 py-12">
      <div className="mb-8">
        <Link href="/cart" className="inline-flex items-center text-sm font-medium text-neutral-500 hover:text-black">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Cart
        </Link>
      </div>

      <h1 className="text-3xl font-black tracking-tighter mb-8">CHECKOUT</h1>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
        
        {/* Checkout Form */}
        <div className="flex-1">
          <form onSubmit={handleMockPayment} className="space-y-8">
            
            <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm space-y-6">
              <h2 className="text-xl font-bold mb-4">Contact Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} required />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm space-y-6">
              <h2 className="text-xl font-bold mb-4">Shipping Address</h2>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="country">Country</Label>
                  <Select value={formData.country} onValueChange={(val) => setFormData({...formData, country: val || "US"})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Country" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="US">United States</SelectItem>
                      <SelectItem value="UK">United Kingdom</SelectItem>
                      <SelectItem value="CA">Canada</SelectItem>
                      <SelectItem value="AU">Australia</SelectItem>
                      <SelectItem value="IN">India</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="street">Street Address</Label>
                  <Input id="street" name="street" value={formData.street} onChange={handleChange} required />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input id="city" name="city" value={formData.city} onChange={handleChange} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State / Province</Label>
                    <Input id="state" name="state" value={formData.state} onChange={handleChange} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="zipCode">ZIP / Postal Code</Label>
                    <Input id="zipCode" name="zipCode" value={formData.zipCode} onChange={handleChange} required />
                  </div>
                </div>
              </div>
            </div>

            <Button type="submit" size="lg" disabled={isLoading} className="w-full h-14 text-base rounded-full font-bold shadow-lg">
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Processing Payment...
                </>
              ) : (
                `Pay $${total.toFixed(2)} Securely`
              )}
            </Button>

            <p className="text-center text-xs text-neutral-500 mt-4 flex items-center justify-center gap-1">
              Payments are securely encrypted. This is a mock payment for demonstration.
            </p>
          </form>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-[400px] shrink-0">
          <div className="bg-neutral-50 rounded-2xl p-6 sm:p-8 sticky top-28 border border-neutral-200">
            <h2 className="text-xl font-bold mb-6">In Your Bag</h2>
            
            <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-2">
              {items.map(item => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-16 h-20 bg-neutral-200 rounded object-cover overflow-hidden shrink-0">
                    <img 
                      src={item.customization?.designData || item.product.images[0] || ""} 
                      alt="" 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div className="flex-1 text-sm">
                    <h4 className="font-semibold line-clamp-1">{item.product.name}</h4>
                    <p className="text-neutral-500 text-xs mt-1">
                      {item.selectedSize} / {item.selectedColor.name} x {item.quantity}
                    </p>
                    <p className="font-semibold mt-1">
                      ${((item.product.price + (item.customization ? 15 : 0)) * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Separator className="my-6 bg-neutral-200" />

            <div className="space-y-4 text-sm mb-6">
              <div className="flex justify-between items-center text-neutral-600">
                <span>Subtotal</span>
                <span className="font-medium text-black">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-neutral-600">
                <span>Shipping</span>
                <span className="font-medium text-black">
                  {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between items-center text-neutral-600">
                <span>Tax</span>
                <span className="font-medium text-black">${tax.toFixed(2)}</span>
              </div>
            </div>

            <Separator className="my-4 bg-neutral-200" />

            <div className="flex justify-between items-center mt-2">
              <span className="text-lg font-bold">Total</span>
              <span className="text-2xl font-black">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
