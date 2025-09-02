import React from "react";

const Footer = () => {
  return (
    <footer id="Contact" className="bg-[#202020] text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_auto_0.5fr_auto_1.5fr] gap-8 items-start">

          {/* Logo & About */}
          <div>
            <div className="flex items-center mb-6">
              <img src="/logo.png" alt="Logo" className="h-16 w-auto" />
            </div>
            <p className="text-[#c7c7c7] md:w-135 text-justify text-sm leading-relaxed mb-6 tracking-widest">
              Welcome to Armovated AI, a next-generation digital solutions company focused on transforming technology
              through intelligent innovation. Our expertise spans artificial intelligence, high-performance web and
              mobile applications, and smart automation tools. With a mission to create and develop AI-driven
              automation tools, we're committed to helping businesses streamline operations and achieve efficiency in
              today's fast-paced tech landscape.
            </p>

            <div className="flex items-center text-[#c7c7c7] gap-5 md:gap-15 text-sm tracking-normal">
              <div>
                <div className="flex items-center gap-4">
                  <img className="w-6 h-6 text-gray-300" src="/location.png" alt="location" />
                  <div>
                    <span>Islamabad, Pakistan</span>
                    <div><span>F311, 3rd Floor, Crown Vista Plaza, Ghauri Town</span></div>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 items-center">
                <img className="w-6 h-6 text-gray-300" src="/clock.png" alt="clock" />
                <p>6PM to 8AM (PST+5)</p>
              </div>
            </div>

            <div className="hidden md:block w-full bg-gray-700 h-px mt-7"></div>
          </div>

          {/* Divider */}
          <div className="hidden md:block w-px bg-gray-700 h-full mx-auto"></div>

          {/* Social Media */}
          <div className="text-center md:mt-5">
            <div className="space-y-4 md:space-y-10">
              <button className="flex items-center space-x-3 p-3 transition-colors">
                <img className="w-7 h-7 rounded-full text-white" src="/insta.png" alt="instagram" />
                <span>Instagram</span>
              </button>
              <button className="flex items-center space-x-3 p-3 transition-colors">
                <img className="w-7 h-7 rounded-full text-white" src="/facebook.png" alt="facebook" />
                <span>Facebook</span>
              </button>
              <button className="flex items-center space-x-3 p-3 transition-colors">
                <img className="w-7 h-7 rounded-full text-white" src="/linkedin.png" alt="linkedin" />
                <span>LinkedIn</span>
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden md:block w-px bg-gray-700 h-full mx-auto"></div>

          {/* Quote Section */}
          <div className="text-center my-auto">
            <h3 className="text-4xl font-bold mb-4">
              GET A<br />
              <span className="text-4xl md:text-4xl lg:text-6xl text-[#7700fd]">QUOTE</span>
            </h3>
            <p className="text-gray-400 text-center text-sm mb-6">
              Book your free consultation with our experts today.
            </p>
            <div className="flex items-center justify-around mx-auto text-xs text-gray-500">
              <button className="block hover:text-purple-400 transition-colors">Terms & Conditions</button>
              <button className="block hover:text-purple-400 transition-colors">Privacy Policy</button>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
