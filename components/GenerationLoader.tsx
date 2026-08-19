"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import type { Product } from "@/data/products";

const LOADER_MESSAGES = [
  "Preparing your photo...",
  "Analyzing your look...",
  "Applying the product...",
  "Adding finishing touches...",
  "Almost ready...",
];

const LOADER_DURATION_MS = 10000;

interface GenerationLoaderProps {
  product: Product;
  onComplete: () => void;
}

export default function GenerationLoader({
  product,
  onComplete,
}: GenerationLoaderProps) {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const messageInterval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % LOADER_MESSAGES.length);
    }, 2000);

    const timer = setTimeout(() => {
      onComplete();
    }, LOADER_DURATION_MS);

    return () => {
      clearInterval(messageInterval);
      clearTimeout(timer);
    };
  }, [onComplete]);

  return (
    <div className="animate-fade-in flex min-h-[60vh] flex-col items-center justify-center px-6 py-16">
      <div className="relative flex h-32 w-32 items-center justify-center">
        <div className="absolute inset-0 animate-pulse-ring rounded-full border-4 border-neutral-200" />
        <div className="absolute inset-4 animate-pulse rounded-full border-4 border-neutral-300" />
        <Loader2 className="h-12 w-12 animate-spin text-neutral-900" />
      </div>

      <h2 className="mt-10 text-3xl font-semibold tracking-tight md:text-4xl">
        Creating Your Look
      </h2>
      <p className="mt-4 max-w-md text-center text-lg text-neutral-500">
        Applying {product.name} to your photo...
      </p>
      <p
        key={messageIndex}
        className="mt-6 animate-fade-in text-base font-medium text-neutral-400"
      >
        {LOADER_MESSAGES[messageIndex]}
      </p>
    </div>
  );
}
