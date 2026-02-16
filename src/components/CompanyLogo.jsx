import React from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../utils/motion";
import slack from "../assets/images/slack.png";
import amazon from "../assets/images/amazon.png";
import woocommerce from "../assets/images/woocommerce.png";
import meundies from "../assets/images/meundies.png";
import sitepoint from "../assets/images/sitepoint.png";

const CompanyLogo = () => {
  const logos = [slack, amazon, woocommerce, meundies, sitepoint];

  return (
    <motion.section
      variants={fadeIn("up", 0.2)}
      initial="hidden"
      whileInView="show"
      // viewport={{ once: true }}
       className="relative py-10 overflow-hidden bg-gradient-to-br from-[#0b1120] via-[#0f172a] to-black text-white">

      <div className="container relative z-10 flex flex-col gap-10 mx-auto md:flex-row md:items-center ">

        {/* Badge */}
        <motion.div
          variants={fadeIn("right", 0.3)}
          className="relative z-20 w-full md:w-[320px] shrink-0 px-6 py-3 rounded-xl
           
                     bg-white/5 backdrop-blur-md 
                     border border-cyan-500/30 
                     text-cyan-400 
                     text-lg font-semibold"
        >
          ⚡ Trusted by AI-driven teams worldwide
        </motion.div>

        {/* Marquee */}
        <motion.div
          variants={fadeIn("left", 0.4)}
          className="relative w-full overflow-hidden"
        >
          <div className="flex w-max animate-marquee whitespace-nowrap ">
            {[...logos, ...logos].map((logo, index) => (
              <img
                key={index}
                src={logo}
                alt="Company Logo"
                className="h-10 mx-14 w-36 object-contain 
                           opacity-70 invert brightness-200 
                           hover:opacity-100 
                           hover:drop-shadow-[0_0_12px_rgba(34,211,238,0.8)] 
                           transition-all duration-300"
              />
            ))}
          </div>
        </motion.div>

      </div>
    </motion.section>
  );
};

export default CompanyLogo;
