"use client";

import React, { useState } from "react";
import Image from "next/image";

interface PackageGalleryProps {
  images: string[];
  title: string;
}

export function PackageGallery({ images, title }: PackageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentImage = images[activeIndex] ?? images[0];

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border-subtle bg-surface-alt shadow-sm">
        <Image
          src={currentImage}
          alt={`${title} - View ${activeIndex + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover"
        />
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {images.map((img, index) => (
            <button
              key={`${img}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`View gallery image ${index + 1}`}
              className={`relative aspect-[16/10] overflow-hidden rounded-xl border-2 transition-all ${
                activeIndex === index
                  ? "border-crimson ring-2 ring-crimson/20"
                  : "border-transparent opacity-75 hover:opacity-100"
              }`}
            >
              <Image
                src={img}
                alt={`${title} thumbnail ${index + 1}`}
                fill
                sizes="180px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
