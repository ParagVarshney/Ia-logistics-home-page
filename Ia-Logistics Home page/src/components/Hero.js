import React from "react";

const Hero = () => {
  return (
    <section
      className="h-screen bg-cover bg-center flex items-center justify-center text-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1529070538774-1843cb3265df')",
      }}
    >
      <div className="bg-black bg-opacity-50 p-8 rounded-xl">
        <h2 className="text-4xl md:text-6xl font-bold text-white">
          Dubai’s Full Service Logistics Provider
        </h2>
        <p className="text-lg text-gray-200 mt-4">
          Fast, reliable, and cost-effective freight solutions with global reach
          and local expertise.
        </p>
        <div className="mt-6 space-x-4">
          <a
            href="#contact"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Request a Quote
          </a>
          <a
            href="#contact"
            className="bg-white text-blue-700 px-6 py-3 rounded-lg hover:bg-gray-200"
          >
            Track Shipment
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

