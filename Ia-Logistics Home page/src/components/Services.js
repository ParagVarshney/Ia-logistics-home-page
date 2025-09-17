import React from "react";

const Services = () => {
  const services = [
    { title: "Air Freight", desc: "Fast, priority handling for time-critical shipments." },
    { title: "Sea Freight", desc: "Cost-effective bulk cargo solutions worldwide." },
    { title: "Road & Rail", desc: "Flexible, efficient domestic & cross-border delivery." },
    { title: "Warehousing", desc: "Secure storage, inventory management & distribution." },
    { title: "Customs & Compliance", desc: "Smooth international trade clearance support." },
    { title: "E-Commerce Logistics", desc: "End-to-end logistics for online businesses." },
  ];

  return (
    <section id="services" className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <h3 className="text-3xl font-bold text-center mb-12">Our Services</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((srv) => (
            <div
              key={srv.title}
              className="p-6 bg-white rounded-xl shadow hover:shadow-lg"
            >
              <h4 className="text-xl font-semibold mb-3 text-blue-700">
                {srv.title}
              </h4>
              <p>{srv.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

