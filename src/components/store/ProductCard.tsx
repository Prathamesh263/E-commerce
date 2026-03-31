import { useRouter } from "next/navigation";
import Link from "next/link";
import { Heart, ShoppingBag, Wand2 } from "lucide-react";
import { Product } from "@/lib/data";
import { useCartStore } from "@/store/useCartStore";
import { useUserStore } from "@/store/useUserStore";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const { wishlist, toggleWishlist } = useUserStore();
  const isWishlisted = wishlist.includes(product.id);
  const [isHovered, setIsHovered] = useState(false);
  const router = useRouter();

  const handleNavigate = () => {
    router.push(`/products/${product.id}`);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Add default options if adding from product card directly
    addItem({
      productId: product.id,
      product,
      quantity: 1,
      selectedSize: product.sizes[0] || "M",
      selectedColor: product.colors[0] || { name: "Default", hex: "#000" },
    });
    
    toast.success(`${product.name} added to cart`, {
      description: "You can change size and color in the cart or product page.",
    });
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
    if (!isWishlisted) {
      toast.success("Added to wishlist");
    } else {
      toast("Removed from wishlist");
    }
  };

  const displayImage = isHovered && product.images.length > 1 ? product.images[1] : product.images[0];

  return (
    <div onClick={handleNavigate} className="group block cursor-pointer">
      <div 
        className="relative bg-neutral-100 rounded-2xl overflow-hidden aspect-[4/5] mb-4"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <img
          src={displayImage}
          alt={product.name}
          className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && <Badge className="bg-black text-white hover:bg-black uppercase tracking-wider text-[10px]">New</Badge>}
          {product.originalPrice && (
            <Badge variant="destructive" className="uppercase tracking-wider text-[10px]">Sale</Badge>
          )}
        </div>

        {/* Action Buttons Overlay */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <Button 
            variant="ghost" 
            size="icon" 
            className="w-8 h-8 rounded-full bg-white/80 backdrop-blur hover:bg-white text-black shadow-sm pointer-events-auto"
            onClick={handleToggleWishlist}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`} />
          </Button>
        </div>

        {/* Quick Add To Cart Base Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out bg-gradient-to-t from-black/60 to-transparent">
          <div className="flex gap-2">
            <Button 
              className="flex-1 bg-white text-black hover:bg-neutral-200 pointer-events-auto" 
              onClick={handleAddToCart}
            >
              <ShoppingBag className="w-4 h-4 mr-2" /> Quick Add
            </Button>
            {product.isCustomizable && (
               <Link 
                 href={`/customize?id=${product.id}`} 
                 className={cn(buttonVariants({ size: "icon" }), "bg-white text-black hover:bg-neutral-200 pointer-events-auto")}
                 onClick={(e) => e.stopPropagation()}
               >
                 <Wand2 className="w-4 h-4" />
               </Link>
            )}
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-semibold text-base leading-tight group-hover:underline underline-offset-4 decoration-1">{product.name}</h3>
          <span className="font-medium bg-neutral-100 px-2 py-0.5 rounded text-sm">${product.price}</span>
        </div>
        <p className="text-sm text-neutral-500">{product.category} {product.type}</p>
        
        {/* Color Swatches Simple Display */}
        <div className="flex items-center gap-1 mt-2">
          {product.colors.map((color, idx) => (
            <span 
              key={idx} 
              className="w-3 h-3 rounded-full border border-neutral-300 shadow-sm" 
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
          {product.colors.length > 4 && (
            <span className="text-[10px] text-neutral-500">+{product.colors.length - 4}</span>
          )}
        </div>
      </div>
    </div>
  );
}
