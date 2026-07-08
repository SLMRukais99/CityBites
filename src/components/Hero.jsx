import React from 'react';

export default function Hero() {
  return (
    <section className="relative rounded overflow-hidden">
      <img src="/hero.jpg" alt="Mens fashion hero" className="w-full h-80 md:h-96 object-cover brightness-75" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center px-4">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight">Elegant Menswear</h1>
          <p className="mt-3 text-gray-200 max-w-2xl mx-auto">Craftsmanship redefined — bold lines, timeless silhouettes.</p>
        </div>
      </div>
    </section>
  );
}