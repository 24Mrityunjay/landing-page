import { motion } from "framer-motion";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { fadeIn } from "../utils/motion";
import logo from '../assets/images/logo.png';

function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");
  // Navigation links
  const navLinks = [
    { href: "#home", label: "Product" },
    { href: "#about", label: "Solutions" },
    { href: "#services", label: "Integrations" },
    { href: "#testimonials", label: "Customers" },
  ];

  return (
    <motion.nav
      variants={fadeIn("down", 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="fixed top-0 left-0 right-0 z-50 border-b shadow-sm bg-white/90 backdrop-blur-sm border-gray-100"
    >
      <div class="w-full container mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 md:h-14 h-12">
        {/* logo sec */}
        <div class="flex items-center gap-1 cursor-pointer">
          <img
            src={logo}
            alt="logo"
            className="object-contain h-8 mx-12 w-36 " />
        </div>

        {/* mobile menu bottom*/}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="p-2 md:hidden"
        >
          {isMenuOpen ? (
            <HiX className="size-6" />
          ) : (
            <HiMenu className="size-6" />
          )}
        </button>

        {/* destop nav-item */}
        <div className="items-center hidden gap-10 md:flex">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              onClick={() => setActiveLink(link.href)}
              className={`text-sm font-medium relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 
                hover:after:w-full after:bg-blue-600 after:transition-all ${
                  activeLink === link.href
                    ? "text-blue-600 after:w-full "
                    : "text-grey-600 hover:text-grey-900"
                }`}
            >
              {link.label}
            </a>
          ))}
        </div>
        {/* Start Free Trial Btn */}
        <button className="hidden md:block bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 text-sm font-medium transition-colors hover:shadow-lg hover:shadow-blue-100">
          <a href="#newsletter">Start Free Trial</a>
        </button>
      </div>
      {/* mobile menu items */}
      {isMenuOpen && (
        <div className="py-4 bg-white border-t md:hidden border-grey-100">
          <div className="container px-4 mx-auto space-y-3">
            {navLinks.map((link, index) => (
              <a
                key={index}
                onClick={() => {
                  setActiveLink(link.href);
                  setIsMenuOpen(false);
                }}
                className={`block text-sm font-medium  py-2 ${
                  activeLink === link.href
                    ? "text-blue-600"
                    : "text-grey-600 hover:text-grey-900"
                }`}
                href={link.href}
              >
                {link.label}
              </a>
            ))}
            <button className="w-full bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 text-sm font-medium transition-colors hover:shadow-lg hover:shadow-blue-100">
              <a href="#newsletter">Get in touch</a>
            </button>
          </div>
        </div>
      )}
    </motion.nav>
  );
}

export default NavBar;
