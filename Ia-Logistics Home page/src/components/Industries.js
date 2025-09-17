import React from "react";

const Industries = () => {
  const industries = [
    "Retail & E-Commerce",
    "Manufacturing",
    "Healthcare",
    "Technology",
    "Agriculture",
  ];

  return (
    <section id="industries" className="py-16 container mx-auto px-6">
      <h3 className="text-3xl font-bold text-center mb-12">
        Industries We Serve
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
        {industries.map((ind) => (
          <div
            key={ind}
            className="p-4 border rounded-lg shadow hover:shadow-lg"
          >
            <h4 className="font-semibold">{ind}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Industries;

