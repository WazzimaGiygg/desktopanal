'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function DesktopBackground() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const bgImage = PlaceHolderImages.find(img => img.id === 'desktop-background');

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX - innerWidth / 2) / innerWidth;
      const y = (e.clientY - innerHeight / 2) / innerHeight;
      setPosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  if (!bgImage) return null;

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden bg-black">
      <Image
        src={bgImage.imageUrl}
        alt={bgImage.description}
        fill
        className="object-cover opacity-80 transition-transform duration-300 ease-out"
        style={{
          transform: `scale(1.1) translate(${position.x * -3}%, ${position.y * -3}%)`,
        }}
        data-ai-hint={bgImage.imageHint}
        priority
      />
      <div className="absolute inset-0 bg-primary/10" />
    </div>
  );
}
