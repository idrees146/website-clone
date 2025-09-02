"use client"
import React, { useState } from "react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [active, setActive] = useState("Home");

  const links = ["Home", "Services", "Projects", "Contact"];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActive(sectionId); // set active on scroll
    }
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-transparent backdrop-blur-sm">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-14 h-14 rounded-lg flex items-center justify-center overflow-hidden">
            <img src="logo.png" alt="Logo" className="w-18 h-10" />
          </div>
        </div>

        {/* Center Menu */}
        <nav className="hidden md:flex items-center bg-white rounded-full px-10 py-3 shadow-md space-x-10">
          {links.map((link) => (
            <button
              key={link}
              onClick={() => scrollToSection(link)}
              className={`relative cursor-pointer font-medium transition-colors ${
                active === link
                  ? "text-purple-600"
                  : "text-gray-700 hover:text-purple-500"
              }`}
            >
              {link}
              {active === link && (
                <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-3 h-3 bg-purple-600 rounded-b-full"></span>
              )}
            </button>
          ))}
        </nav>

        {/* CTA */}
        <Button
          onClick={() => scrollToSection("Contact")}
          className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-full"
        >
          Contact Us
        </Button>
      </div>
    </header>
  );
};

export default Navbar;
