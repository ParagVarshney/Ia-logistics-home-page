import React from "react";

const WhyChooseUs = () => {
  const reasons = [
    "Speed You Can Trust",
    "Worldwide Coverage with Local Expertise",
    "Outstanding Quality Service Every Time",
    "Cutting-Edge Technology",
    "Best Service for Price Guaranteed",
    "Sustainability Commitment",
  ];

  return (
    <section id="why" className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <h3 className="text-3xl font-bold text-center mb-12">
          Why Choose Us
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          {reasons.map((reason) => (
            <div
              key={reason}
              className="p-6 bg-white rounded-xl shadow hover:shadow-lg text-center"
            >
              <h4 className="font-semibold text-blue-700">{reason}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

