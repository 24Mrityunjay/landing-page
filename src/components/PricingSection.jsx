import React, { useState } from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../utils/motion";

const PricingSection = () => {
  const [productCount, setProductCount] = useState(1);

  const starterPrice = Math.round(4000 * (productCount / 50));
  const businessPrice = Math.round(7500 * (productCount / 50));

  return (
    <section className="relative px-4 py-24 overflow-hidden">

      {/* Cyber grid */}
      <div className="absolute inset-0 
        bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),
            linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)]
        bg-[size:40px_40px] pointer-events-none">
      </div>

      {/* Glow orb */}
      <div className="absolute w-[500px] h-[500px] 
                      bg-cyan-600/20 blur-[140px] 
                      rounded-full bottom-[-200px] right-[-150px]" />

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* Heading */}
        <motion.h2
          variants={fadeIn("down", 0.3)}
          initial="hidden"
          whileInView="show"
          viewport={{ amount: 0.2 }}
          className="mb-20 text-3xl font-bold text-center md:text-4xl"
        >
          Flexible
          <span className="block text-cyan-400 
                           drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">
            AI Pricing
          </span>
        </motion.h2>

        {/* Pricing Cards */}
        <div className="grid gap-10 mb-16 md:grid-cols-2">

          {/* Starter */}
          <motion.div
            variants={fadeIn("right", 0.4)}
            initial="hidden"
            whileInView="show"
            viewport={{ amount: 0.2 }}
            className="group p-10 rounded-xl 
                       bg-white/5 backdrop-blur-md 
                       border border-white/10 
                       hover:border-cyan-500/40
                       transition-all duration-300
                       hover:shadow-xl hover:shadow-cyan-500/10"
          >
            <h3 className="mb-4 text-lg text-gray-400">Starter</h3>
            <p className="text-4xl font-bold text-white mb-6">
              ${starterPrice}
            </p>
            <p className="text-gray-400 text-sm">
              Ideal for small teams automating basic workflows.
            </p>
          </motion.div>

          {/* Business */}
          <motion.div
            variants={fadeIn("left", 0.5)}
            initial="hidden"
            whileInView="show"
            viewport={{ amount: 0.2 }}
            className="group p-10 rounded-xl 
                       bg-gradient-to-br from-cyan-500/10 to-blue-600/10 
                       backdrop-blur-md 
                       border border-cyan-500/40
                       shadow-lg shadow-cyan-500/20
                       transition-all duration-300"
          >
            <h3 className="mb-4 text-lg text-cyan-400">Business</h3>
            <p className="text-4xl font-bold text-white mb-6 
                          drop-shadow-[0_0_8px_rgba(34,211,238,0.7)]">
              ${businessPrice}
            </p>
            <p className="text-gray-300 text-sm">
              Advanced AI automation & full analytics suite.
            </p>
          </motion.div>

        </div>

        {/* Slider */}
        <motion.div
          variants={fadeIn("up", 0.6)}
          initial="hidden"
          whileInView="show"
          viewport={{ amount: 0.2 }}
          className="max-w-xl mx-auto text-center"
        >
          <p className="mb-6 text-gray-400">
            <span className="text-cyan-400 font-semibold">
              {productCount}
            </span>{" "}
            AI Workflows
          </p>

          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-500">1</span>

            <input
              type="range"
              min="1"
              max="50"
              value={productCount}
              onChange={(e) =>
                setProductCount(parseInt(e.target.value))
              }
              className="flex-1 h-2 bg-white/10 rounded-lg appearance-none cursor-pointer
                         accent-cyan-500"
            />

            <span className="text-xs text-gray-500">50</span>
          </div>

          {/* CTA */}
          <div className="mt-14">
            <p className="mb-6 text-gray-400">
              Ready to deploy your AI infrastructure?
            </p>

            <button className="relative px-8 py-3 font-medium text-white rounded-full 
                               bg-gradient-to-r from-cyan-500 to-blue-600
                               hover:scale-105 transition-all duration-300
                               shadow-lg shadow-cyan-500/30">
              Start Free Trial
              <div className="absolute top-0 left-0 w-full h-full rounded-full -z-10 bg-cyan-500/40 blur-xl"></div>
            </button>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;