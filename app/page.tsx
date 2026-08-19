"use client";

import { Suspense, useCallback, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { AlertCircle, ArrowRight } from "lucide-react";
import { getBrand, type Brand } from "@/data/brands";
import type { Product } from "@/data/products";
import PhotoSelector from "@/components/PhotoSelector";
import ProductCatalog from "@/components/ProductCatalog";
import GenerationLoader from "@/components/GenerationLoader";
import ResultView from "@/components/ResultView";

type Step =
  | "welcome"
  | "photo"
  | "preview"
  | "catalog"
  | "generating"
  | "result";

function InvalidKiosk() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6">
      <div className="animate-fade-in max-w-md text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50">
          <AlertCircle className="h-10 w-10 text-red-500" />
        </div>
        <h1 className="mt-8 text-3xl font-semibold tracking-tight">
          Invalid Kiosk
        </h1>
        <p className="mt-4 text-lg text-neutral-500">
          This kiosk link is not valid. Please scan a valid QR code or use a
          supported brand URL.
        </p>
        <p className="mt-6 rounded-xl bg-neutral-100 px-4 py-3 font-mono text-sm text-neutral-600">
          ?kiosk=jdot-luckyone &middot; ?kiosk=outfitters-luckyone &middot; ?kiosk=gul-ahmed-luckyone &middot; ?kiosk=alkaram-luckyone
        </p>
      </div>
    </div>
  );
}

function WelcomeScreen({
  brand,
  onStart,
}: {
  brand: Brand;
  onStart: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <div className="animate-slide-up max-w-2xl text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-400">
          Virtual Try-On
        </p>
        <h1 className="mt-4 text-5xl font-bold tracking-tight md:text-7xl">
          {brand.name}
        </h1>
        <p className="mt-4 text-xl text-neutral-500 md:text-2xl">
          {brand.tagline}
        </p>
        <p className="mx-auto mt-8 max-w-lg text-lg leading-relaxed text-neutral-600">
          Step into our interactive fitting experience. Upload your photo, browse
          the collection, and see how our products look on you.
        </p>
        <button
          type="button"
          onClick={onStart}
          className="mt-12 inline-flex min-h-[64px] items-center gap-3 rounded-2xl bg-neutral-900 px-12 py-5 text-lg font-medium text-white transition hover:bg-neutral-800 active:scale-[0.98]"
        >
          Get Started
          <ArrowRight className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
}

function PhotoPreview({
  imageUrl,
  onChooseAnother,
  onContinue,
}: {
  imageUrl: string;
  onChooseAnother: () => void;
  onContinue: () => void;
}) {
  return (
    <div className="animate-fade-in mx-auto w-full max-w-2xl px-6 py-12">
      <div className="text-center">
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Photo Preview
        </h2>
        <p className="mt-3 text-lg text-neutral-500">
          Make sure your photo looks good before continuing
        </p>
      </div>

      <div className="mt-10 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
        <div className="relative aspect-[3/4] max-h-[60vh] w-full bg-neutral-100">
          <Image
            src={imageUrl}
            alt="Your selected photo"
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 672px"
            unoptimized
          />
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
        <button
          type="button"
          onClick={onChooseAnother}
          className="min-h-[56px] rounded-xl border-2 border-neutral-200 bg-white px-8 py-4 text-base font-medium transition hover:border-neutral-900 hover:bg-neutral-50 active:scale-[0.98]"
        >
          Choose Another
        </button>
        <button
          type="button"
          onClick={onContinue}
          className="min-h-[56px] rounded-xl bg-neutral-900 px-8 py-4 text-base font-medium text-white transition hover:bg-neutral-800 active:scale-[0.98]"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

function KioskApp() {
  const searchParams = useSearchParams();
  const kiosk = searchParams.get("kiosk");
  const brand = getBrand(kiosk);

  const [step, setStep] = useState<Step>("welcome");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleSelectImage = useCallback((url: string) => {
    setSelectedImage(url);
    setStep("preview");
  }, []);

  const handleSamplePhoto = useCallback(() => {
    setSelectedImage("/sample-user.svg");
    setStep("preview");
  }, []);

  const handleTryOn = useCallback((product: Product) => {
    setSelectedProduct(product);
    setStep("generating");
  }, []);

  const handleGenerationComplete = useCallback(() => {
    setStep("result");
  }, []);

  const handleStartOver = useCallback(() => {
    if (selectedImage?.startsWith("blob:")) {
      URL.revokeObjectURL(selectedImage);
    }
    setSelectedImage(null);
    setSelectedProduct(null);
    setStep("welcome");
  }, [selectedImage]);

  if (!brand) {
    return <InvalidKiosk />;
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-neutral-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <span className="text-lg font-semibold tracking-tight">
            {brand.name}
          </span>
          {step !== "welcome" && (
            <button
              type="button"
              onClick={handleStartOver}
              className="text-sm font-medium text-neutral-500 transition hover:text-neutral-900"
            >
              Start Over
            </button>
          )}
        </div>
      </header>

      <main>
        {step === "welcome" && (
          <WelcomeScreen brand={brand} onStart={() => setStep("photo")} />
        )}

        {step === "photo" && (
          <PhotoSelector
            onSelect={handleSelectImage}
            onSample={handleSamplePhoto}
          />
        )}

        {step === "preview" && selectedImage && (
          <PhotoPreview
            imageUrl={selectedImage}
            onChooseAnother={() => setStep("photo")}
            onContinue={() => setStep("catalog")}
          />
        )}

        {step === "catalog" && (
          <ProductCatalog onTryOn={handleTryOn} />
        )}

        {step === "generating" && selectedProduct && (
          <GenerationLoader
            product={selectedProduct}
            onComplete={handleGenerationComplete}
          />
        )}

        {step === "result" && selectedImage && selectedProduct && (
          <ResultView
            beforeImage={selectedImage}
            product={selectedProduct}
            onTryAnother={() => setStep("catalog")}
            onStartOver={handleStartOver}
          />
        )}
      </main>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-neutral-200 border-t-neutral-900" />
        </div>
      }
    >
      <KioskApp />
    </Suspense>
  );
}
