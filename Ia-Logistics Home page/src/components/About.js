import React from "react";

const About = () => {
  return (
    <section id="about" className="py-16 container mx-auto px-6">
      <h3 className="text-3xl font-bold text-center mb-8">About Us</h3>
      <p className="text-lg text-center max-w-3xl mx-auto">
        Founded in 2015, IA Global Logistics has expanded across Australia and
        New Zealand, offering world-class logistics solutions. Our mission is to
        deliver logistics with professionalism, excellence, and timeliness while
        maintaining strong global networks and deep local expertise.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mt-10 text-center">
        {[
          "Integrity",
          "Innovation",
          "Customer Focus",
          "Reliability",
          "Sustainability",
        ].map((val) => (
          <div
            key={val}
            className="p-4 border rounded-lg shadow hover:shadow-lg"
          >
            <h4 className="font-semibold">{val}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;

