"use client";

import Image from "next/image";
import { Download, RotateCcw, ShoppingBag } from "lucide-react";
import type { Product } from "@/data/products";

interface ResultViewProps {
  beforeImage: string;
  product: Product;
  onTryAnother: () => void;
  onStartOver: () => void;
}

export default function ResultView({
  beforeImage,
  product,
  onTryAnother,
  onStartOver,
}: ResultViewProps) {
  return (
    <div className="animate-slide-up mx-auto w-full max-w-6xl px-6 py-10">
      <div className="text-center">
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Your Look Is Ready
        </h2>
        <p className="mt-3 text-lg text-neutral-500">
          {product.name} — compare your before and after
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
          <div className="border-b border-neutral-100 px-5 py-3">
            <span className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
              Before
            </span>
          </div>
          <div className="relative aspect-[3/4] bg-neutral-100">
            <Image
              src={beforeImage}
              alt="Your original photo"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              unoptimized
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
          <div className="border-b border-neutral-100 px-5 py-3">
            <span className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
              After
            </span>
          </div>
          <div className="relative flex aspect-[3/4] items-center justify-center bg-gradient-to-br from-neutral-100 to-neutral-200">
            <div className="text-center px-6">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-neutral-300/50">
                <ShoppingBag className="h-8 w-8 text-neutral-500" />
              </div>
              <p className="text-lg font-medium text-neutral-500">
                AI Result Placeholder
              </p>
              <p className="mt-2 text-sm text-neutral-400">
                Generated image will appear here
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
        <button
          type="button"
          disabled
          title="Available when AI generation is connected"
          className="flex min-h-[56px] items-center justify-center gap-2 rounded-xl border-2 border-neutral-200 bg-neutral-100 px-8 py-4 text-base font-medium text-neutral-400 cursor-not-allowed"
        >
          <Download className="h-5 w-5" />
          Download Result
        </button>

        <button
          type="button"
          onClick={onTryAnother}
          className="flex min-h-[56px] items-center justify-center gap-2 rounded-xl bg-neutral-900 px-8 py-4 text-base font-medium text-white transition hover:bg-neutral-800 active:scale-[0.98]"
        >
          <ShoppingBag className="h-5 w-5" />
          Try Another Product
        </button>

        <button
          type="button"
          onClick={onStartOver}
          className="flex min-h-[56px] items-center justify-center gap-2 rounded-xl border-2 border-neutral-200 bg-white px-8 py-4 text-base font-medium transition hover:border-neutral-900 hover:bg-neutral-50 active:scale-[0.98]"
        >
          <RotateCcw className="h-5 w-5" />
          Start Over
        </button>
      </div>
    </div>
  );
}
