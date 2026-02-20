import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../utils/motion";

const Footer = () => {
  const footerLinks = {
    company: [
      { name: "About", href: "#" },
      { name: "Terms of Use", href: "#" },
      { name: "Privacy Policy", href: "#" },
      { name: "How it Works", href: "#" },
      { name: "Contact Us", href: "#" },
    ],
    product: [
      { name: "Features", href: "#" },
      { name: "Integrations", href: "#" },
      { name: "Pricing", href: "#" },
      { name: "Security", href: "#" },
      { name: "API", href: "#" },
    ],
    resources: [
      { name: "Help Center", href: "#" },
      { name: "Documentation", href: "#" },
      { name: "Community", href: "#" },
      { name: "System Status", href: "#" },
    ],
    contact: [
      { name: "Sales", href: "#" },
      { name: "Support", href: "#" },
      { name: "Live Chat", href: "#" },
    ],
  };

  return (
    <footer className="relative overflow-hidden pt-28 pb-10">

      {/* Cyber grid */}
      <div className="absolute inset-0 
        bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),
            linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)]
        bg-[size:40px_40px] pointer-events-none">
      </div>

      {/* Glow orb */}
      <div className="absolute w-[600px] h-[600px] 
                      bg-cyan-600/20 blur-[160px] 
                      rounded-full bottom-[-250px] right-[-200px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4">

        <motion.div
          variants={fadeIn("up", 0.3)}
          initial="hidden"
          whileInView="show"
          viewport={{ amount: 0.2 }}
          className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12"
        >

          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="mb-6 text-2xl font-bold text-white">
              FlowPilot
              <span className="block text-cyan-400 text-sm tracking-widest">
                AI AUTOMATION ENGINE
              </span>
            </div>

            <p className="mb-8 text-gray-400 leading-relaxed">
              Building intelligent systems that accelerate teams,
              automate operations, and unlock exponential growth.
            </p>

            <div className="flex gap-4">
              {[FaFacebookF, FaTwitter, FaLinkedinIn].map((Icon, i) => (
                <motion.a
                  key={i}
                  whileHover={{ scale: 1.1 }}
                  className="flex items-center justify-center w-11 h-11 
                             rounded-full bg-white/5 
                             border border-white/10
                             text-cyan-400
                             hover:shadow-lg hover:shadow-cyan-500/30
                             transition-all duration-300"
                  href="#"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-10">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h3 className="mb-6 text-lg font-semibold text-white capitalize">
                  {category}
                </h3>
                <ul className="space-y-4">
                  {links.map((link, index) => (
                    <li key={index}>
                      <a
                        href={link.href}
                        className="text-gray-400 hover:text-cyan-400 
                                   transition-all duration-300"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </motion.div>

        {/* Divider */}
        <div className="mt-20 border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} FlowPilot AI. All rights reserved.</p>
          <p className="text-cyan-400">Built for the Future of Automation</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;