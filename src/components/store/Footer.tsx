import Link from "next/link";
import { Mail, Phone, Globe, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-neutral-950 text-white pt-16 pb-8 border-t border-neutral-800">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <span className="text-3xl font-black tracking-tighter">NOVA.</span>
            </Link>
            <p className="text-neutral-400 mb-6 max-w-sm">
              Premium clothing for the modern individual. Designed with precision, crafted for comfort. Express yourself with our customizable collections.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="p-2 bg-neutral-800 rounded-full hover:bg-neutral-700 transition">
                <Globe className="h-5 w-5" />
              </Link>
              <Link href="#" className="p-2 bg-neutral-800 rounded-full hover:bg-neutral-700 transition">
                <Mail className="h-5 w-5" />
              </Link>
              <Link href="#" className="p-2 bg-neutral-800 rounded-full hover:bg-neutral-700 transition">
                <Phone className="h-5 w-5" />
              </Link>
              <Link href="#" className="p-2 bg-neutral-800 rounded-full hover:bg-neutral-700 transition">
                <MapPin className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Shop</h4>
            <ul className="space-y-4">
              <li><Link href="/products?category=Men" className="text-neutral-400 hover:text-white transition">Men's Collection</Link></li>
              <li><Link href="/products?category=Women" className="text-neutral-400 hover:text-white transition">Women's Collection</Link></li>
              <li><Link href="/products?category=Kids" className="text-neutral-400 hover:text-white transition">Kids' Collection</Link></li>
              <li><Link href="/customize" className="text-neutral-400 hover:text-white transition">Customize Your Own</Link></li>
              <li><Link href="/products?sort=new" className="text-neutral-400 hover:text-white transition">New Arrivals</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Support</h4>
            <ul className="space-y-4">
              <li><Link href="/faq" className="text-neutral-400 hover:text-white transition">FAQ</Link></li>
              <li><Link href="/shipping" className="text-neutral-400 hover:text-white transition">Shipping & Returns</Link></li>
              <li><Link href="/tracking" className="text-neutral-400 hover:text-white transition">Order Tracking</Link></li>
              <li><Link href="/contact" className="text-neutral-400 hover:text-white transition">Contact Us</Link></li>
              <li><Link href="/size-guide" className="text-neutral-400 hover:text-white transition">Size Guide</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Company</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-neutral-400 hover:text-white transition">About Us</Link></li>
              <li><Link href="/careers" className="text-neutral-400 hover:text-white transition">Careers</Link></li>
              <li><Link href="/stores" className="text-neutral-400 hover:text-white transition">Store Locator</Link></li>
              <li><Link href="/terms" className="text-neutral-400 hover:text-white transition">Terms & Conditions</Link></li>
              <li><Link href="/privacy" className="text-neutral-400 hover:text-white transition">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-neutral-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-neutral-500 text-sm">
            &copy; {new Date().getFullYear()} NOVA. All rights reserved.
          </p>
          <div className="flex gap-4">
             {/* Mock payment icons */}
            <div className="h-8 w-12 bg-neutral-800 rounded flex items-center justify-center text-[10px] text-neutral-400 font-bold">VISA</div>
            <div className="h-8 w-12 bg-neutral-800 rounded flex items-center justify-center text-[10px] text-neutral-400 font-bold">MC</div>
            <div className="h-8 w-12 bg-neutral-800 rounded flex items-center justify-center text-[10px] text-neutral-400 font-bold">AMEX</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
