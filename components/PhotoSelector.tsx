"use client";

import { Camera, ImagePlus, User } from "lucide-react";
import { useRef } from "react";

const ACCEPTED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

interface PhotoSelectorProps {
  onSelect: (url: string) => void;
  onSample: () => void;
}

export default function PhotoSelector({ onSelect, onSample }: PhotoSelectorProps) {
  const cameraRef = useRef<HTMLInputElement>(null);
  const uploadRef = useRef<HTMLInputElement>(null);

  function handleFile(file: File | undefined) {
    if (!file) return;
    if (!ACCEPTED_TYPES.includes(file.type)) {
      alert("Please select a JPG, JPEG, PNG, or WEBP image.");
      return;
    }
    onSelect(URL.createObjectURL(file));
  }

  return (
    <div className="animate-fade-in mx-auto w-full max-w-2xl px-6 py-12">
      <div className="text-center">
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Add Your Photo
        </h2>
        <p className="mt-3 text-lg text-neutral-500">
          Take a photo or upload one to try on products
        </p>
      </div>

      <div className="mt-12 flex flex-col gap-4">
        <input
          ref={cameraRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        <input
          ref={uploadRef}
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/webp"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />

        <button
          type="button"
          onClick={() => cameraRef.current?.click()}
          className="flex min-h-[72px] items-center justify-center gap-4 rounded-2xl border-2 border-neutral-200 bg-white px-8 py-6 text-lg font-medium transition hover:border-neutral-900 hover:bg-neutral-50 active:scale-[0.98]"
        >
          <Camera className="h-7 w-7" />
          Take Photo
        </button>

        <button
          type="button"
          onClick={() => uploadRef.current?.click()}
          className="flex min-h-[72px] items-center justify-center gap-4 rounded-2xl border-2 border-neutral-200 bg-white px-8 py-6 text-lg font-medium transition hover:border-neutral-900 hover:bg-neutral-50 active:scale-[0.98]"
        >
          <ImagePlus className="h-7 w-7" />
          Upload from Device
        </button>

        <button
          type="button"
          onClick={onSample}
          className="flex min-h-[72px] items-center justify-center gap-4 rounded-2xl border-2 border-neutral-200 bg-white px-8 py-6 text-lg font-medium transition hover:border-neutral-900 hover:bg-neutral-50 active:scale-[0.98]"
        >
          <User className="h-7 w-7" />
          Use Sample Photo
        </button>
      </div>
    </div>
  );
}
