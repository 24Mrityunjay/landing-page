import React from "react";
import { HiArrowRight } from "react-icons/hi";
import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../utils/motion";

const NewsletterSection = () => {
  return (
    <section
      id="newsletter"
      className="relative px-4 py-28 overflow-hidden"
    >
      {/* Cyber grid */}
      <div className="absolute inset-0 
        bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),
            linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)]
        bg-[size:40px_40px] pointer-events-none">
      </div>

      {/* Glow orb */}
      <div className="absolute w-[600px] h-[600px] 
                      bg-purple-600/20 blur-[150px] 
                      rounded-full bottom-[-250px] left-[-200px]" />

      <div className="relative z-10 max-w-6xl mx-auto">

        <motion.div
          variants={fadeIn("up", 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ amount: 0.2 }}
          className="relative p-12 rounded-2xl 
                     bg-white/5 backdrop-blur-md 
                     border border-white/10 
                     shadow-xl shadow-cyan-500/10"
        >
          <div className="flex flex-col items-center justify-between gap-12 lg:flex-row">

            {/* Left Content */}
            <motion.div
              variants={fadeIn("right", 0.4)}
              className="max-w-xl text-center lg:text-left"
            >
              <motion.h2
                variants={textVariant(0.3)}
                className="mb-6 text-3xl font-bold md:text-4xl"
              >
                Stay Ahead with
                <span className="block text-cyan-400 
                                 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">
                  AI Intelligence
                </span>
              </motion.h2>

              <motion.p
                variants={fadeIn("up", 0.5)}
                className="text-gray-400 leading-relaxed"
              >
                Receive neural automation insights, predictive analytics updates,
                and AI deployment strategies — delivered directly to your inbox.
              </motion.p>
            </motion.div>

            {/* Email Form */}
            <motion.div
              variants={fadeIn("left", 0.4)}
              className="w-full lg:w-auto"
            >
              <div className="flex flex-col gap-4 sm:flex-row">

                <motion.input
                  variants={fadeIn("right", 0.6)}
                  type="email"
                  placeholder="Enter your work email"
                  className="w-full px-6 py-4 
                             bg-white/10 backdrop-blur-md 
                             border border-white/10 
                             text-white placeholder-gray-400
                             rounded-xl focus:outline-none 
                             focus:border-cyan-500 
                             focus:ring-2 focus:ring-cyan-500/20"
                />

                <motion.button
                  variants={fadeIn("left", 0.6)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center justify-center gap-2 
                             px-8 py-4 rounded-xl 
                             bg-gradient-to-r from-cyan-500 to-blue-600 
                             text-white font-medium
                             hover:shadow-lg hover:shadow-cyan-500/30
                             transition-all duration-300"
                >
                  Get Updates
                  <HiArrowRight className="w-5 h-5" />
                </motion.button>

              </div>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default NewsletterSection;