"use client";

import { useEffect, useRef, useState } from "react";
import * as fabric from "fabric";
import { Button } from "@/components/ui/button";
import { Type, Image as ImageIcon, Trash2, Save, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { PRODUCTS } from "@/lib/data";
import { toast } from "sonner";
import { useRouter, useSearchParams } from "next/navigation";

export function CustomizerCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fabricRef = useRef<fabric.Canvas | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const productId = searchParams.get("id");
  
  const baseProduct = PRODUCTS.find(p => p.id === productId) || PRODUCTS.find(p => p.isCustomizable) || PRODUCTS[0];
  const addItem = useCartStore(state => state.addItem);

  // Use a blank t-shirt mockup image
  const mockupImage = "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop"; 

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    // Initialize Fabric.js Canvas
    const initCanvas = new fabric.Canvas(canvasRef.current, {
      width: 300,
      height: 400,
      backgroundColor: "transparent",
    });
    
    fabricRef.current = initCanvas;

    const handleResize = () => {
      if (containerRef.current && fabricRef.current) {
        // We can scale the canvas if needed, but for simplicity we keep it fixed relative to the printable area
        initCanvas.renderAll();
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      initCanvas.dispose();
    };
  }, []);

  const addText = () => {
    if (!fabricRef.current) return;
    
    const text = new fabric.IText("Double Click to Edit", {
      left: 50,
      top: 50,
      fontFamily: "sans-serif",
      fill: "#000000",
      fontSize: 24,
      transparentCorners: false,
      cornerColor: "black",
      cornerStrokeColor: "white",
      borderColor: "black",
    });

    fabricRef.current.add(text);
    fabricRef.current.setActiveObject(text);
  };

  const addImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !fabricRef.current) return;

    const reader = new FileReader();
    reader.onload = (f) => {
      const data = f.target?.result;
      if (typeof data !== "string") return;

      fabric.Image.fromURL(data).then((img) => {
        img.set({
          left: 50,
          top: 50,
        });
        
        // Scale down if image is too large
        if (img.width && img.width > 200) {
          img.scaleToWidth(200);
        }

        fabricRef.current?.add(img);
        fabricRef.current?.setActiveObject(img);
      });
    };
    reader.readAsDataURL(file);
    e.target.value = ""; // Reset input
  };

  const deleteSelected = () => {
    if (!fabricRef.current) return;
    const activeObjects = fabricRef.current.getActiveObjects();
    if (activeObjects.length) {
      activeObjects.forEach(obj => {
        fabricRef.current?.remove(obj);
      });
      fabricRef.current.discardActiveObject();
    }
  };

  const handleAddToCart = () => {
    if (!fabricRef.current) return;
    
    // Deselect everything to render a clean image
    fabricRef.current.discardActiveObject();
    fabricRef.current.renderAll();

    const designDataURL = fabricRef.current.toDataURL({
      format: "png",
      multiplier: 2
    });

    const hasObjects = fabricRef.current.getObjects().length > 0;

    addItem({
      productId: baseProduct.id,
      product: baseProduct,
      quantity: 1,
      selectedSize: baseProduct.sizes[0] || "M",
      selectedColor: baseProduct.colors[0] || { name: "Default", hex: "#fff" },
      customization: hasObjects ? {
        designData: designDataURL
      } : undefined
    });

    toast.success("Added customized product to cart!");
    router.push("/cart");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Controls Sidebar */}
        <div className="lg:col-span-1 space-y-6 bg-neutral-50 p-6 rounded-2xl h-fit">
          <div>
            <h2 className="text-2xl font-black tracking-tighter mb-1">Make it Yours</h2>
            <p className="text-neutral-500 text-sm">Base product: {baseProduct.name}</p>
          </div>

          <div className="space-y-4 pt-4 border-t border-neutral-200">
            <h3 className="font-semibold">Tools</h3>
            <Button onClick={addText} className="w-full justify-start" variant="outline">
              <Type className="w-4 h-4 mr-2" />
              Add Text
            </Button>
            
            <div className="relative w-full">
              <Button className="w-full justify-start overflow-hidden relative" variant="outline">
                <ImageIcon className="w-4 h-4 mr-2" />
                Upload Image
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={addImage}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
              </Button>
            </div>

            <Button onClick={deleteSelected} className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50" variant="ghost">
              <Trash2 className="w-4 h-4 mr-2" />
              Delete Selected
            </Button>
          </div>

          <div className="pt-8 mt-auto">
            <Button size="lg" className="w-full h-14 text-base font-bold shadow-lg" onClick={handleAddToCart}>
              <ShoppingBag className="w-5 h-5 mr-2" />
              Add to Cart - ${baseProduct.price + 15}
            </Button>
            <p className="text-xs text-center text-neutral-500 mt-3 pt-4 border-t border-neutral-200">
              +$15 Customization Fee applied
            </p>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="lg:col-span-2 bg-neutral-100 rounded-2xl flex items-center justify-center p-8 min-h-[600px] relative overflow-hidden">
          
          <div ref={containerRef} className="relative w-[400px] h-[550px] shadow-2xl rounded-xl overflow-hidden bg-white">
            {/* Base T-Shirt Image */}
            <img 
              src={mockupImage} 
              alt="Base Mockup" 
              className="absolute inset-0 w-full h-full object-cover" 
            />
            {/* Color Overlay mimicking the selected color (simplified) */}
            <div 
              className="absolute inset-0 mix-blend-multiply opacity-50" 
              style={{ backgroundColor: baseProduct.colors[0]?.hex || '#ffffff' }}
            />
            
            {/* The printable area indicator */}
            <div className="absolute top-[100px] left-1/2 -translate-x-1/2 w-[300px] h-[400px] border border-dashed border-neutral-400/50 rounded pointer-events-none flex items-center justify-center z-10">
              {/* <span className="text-neutral-400/50 uppercase tracking-widest text-xs font-bold">Printable Area</span> */}
            </div>

            {/* Fabric Canvas - Needs to match the printable area */}
            <div className="absolute top-[100px] left-1/2 -translate-x-1/2 w-[300px] h-[400px] z-20">
              <canvas ref={canvasRef} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
