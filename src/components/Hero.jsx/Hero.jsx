import React from "react";
import herobg from "/hero-bg.png";

const Hero = () => {
  return (
    <div>
      <div className="pt-6">
        <div className="container">
          <div
            className="relative flex min-h-[600px] items-center justify-center bg-cover bg-center bg-no-repeat px-4 py-20 text-center text-white rounded-4xl"
            style={{ backgroundImage: `url(${herobg})` }}
          >
            <div className="absolute inset-0 bg-black/65 z-0 rounded-4xl"></div>

            <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center justify-center">
              <h1 className="text-3xl font-bold tracking-tight md:text-5xl lg:text-6xl leading-tight md:leading-snug mb-6">
                It avoids subjective claims or exaggeration that might raise red
                flags legally
              </h1>

              <p className="max-w-2xl text-sm font-light text-gray-200 md:text-base lg:text-lg leading-relaxed opacity-90">
                Our platform connects you with verified, experienced doctors
                across various specialties — all at your convenience. Whether
                it's a routine checkup or urgent consultation, book appointments
                in minutes and receive quality care you can trust.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
