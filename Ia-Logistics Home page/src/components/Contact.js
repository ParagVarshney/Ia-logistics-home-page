import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="py-16 container mx-auto px-6">
      <h3 className="text-3xl font-bold text-center mb-8">Contact Us</h3>
      <div className="text-center">
        <p className="mb-2">
          📍 Suite 3, 85 Curtis Road, Balmain NSW 2041, Australia
        </p>
        <p className="mb-2">📞 +61 433 851 937</p>
        <p className="mb-4">📧 info@IALogistics.com.au</p>
        <a
          href="mailto:info@IALogistics.com.au"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Get Started Today
        </a>
      </div>
    </section>
  );
};

export default Contact;

