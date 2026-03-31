"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

// Dynamically import the customizer component with SSR turned off
// This prevents fabric.js errors related to window/document undefined during server compilation
const CustomizerCanvas = dynamic(
  () => import("@/components/customizer/CustomizerCanvas").then(mod => mod.CustomizerCanvas),
  { 
    ssr: false,
    loading: () => (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="h-12 w-12 animate-spin text-neutral-400 mb-4" />
        <h2 className="text-xl font-semibold tracking-tight text-neutral-600">Loading Configuration Studio...</h2>
      </div>
    )
  }
);

export default function CustomizePage() {
  return (
    <div className="flex flex-col min-h-screen pt-4">
      <CustomizerCanvas />
    </div>
  );
}
