import React from "react";

const Header = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-700">
          IA Global Logistics
        </h1>

        {/* Navigation */}
        <nav className="flex space-x-6 font-medium">
          <a href="#about" className="hover:text-blue-600">About Us</a>
          <a href="#services" className="hover:text-blue-600">Services</a>
          <a href="#industries" className="hover:text-blue-600">Industries</a>
          <a href="#why" className="hover:text-blue-600">Why Choose Us</a>
          <a href="#contact" className="hover:text-blue-600">Contact</a>
        </nav>

        {/* Call-to-Action */}
        <a
          href="#contact"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Get a Quote
        </a>
      </div>
    </header>
  );
};

export default Header;

