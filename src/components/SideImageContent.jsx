import React from "react";
import { ShoppingBag, Clock, Shield } from "lucide-react"; // example icons

export default function SideImageContent() {
  const features = [
    { icon: <ShoppingBag size={32} />, title: "Premium Quality", text: "Only the finest fabrics and cuts." },
    { icon: <Clock size={32} />, title: "Timeless Style", text: "Fashion that lasts through seasons." },
    { icon: <Shield size={32} />, title: "Trusted Brand", text: "Reliability and elegance in every piece." },
  ];

  return (
    <section className="bg-white text-gray-900 py-16 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left side - heading & tagline */}
        <div className="flex flex-col gap-4">
          <h2 className="text-4xl font-bold leading-snug">
            DressSharp.<br />Live Smart.
          </h2>
          <p className="text-gray-700 text-lg max-w-md">
            Elevate your style with our curated menswear collection. Every piece designed for confidence, comfort, and timeless elegance.
          </p>
        </div>

        {/* Right side - features with icons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center gap-3">
              <div className="text-black bg-gray-100 p-4 rounded-full shadow-md">
                {feature.icon}
              </div>
              <h4 className="font-semibold">{feature.title}</h4>
              <p className="text-gray-600 text-sm">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
