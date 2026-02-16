import React from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../utils/motion";

const PurposeSection = () => {
  const features = [
    {
      icon: "⚡",
      title: "AI-Powered Automation",
      description:
        "Automate workflows, assign tasks intelligently, and remove bottlenecks in seconds.",
    },
    {
      icon: "🔗",
      title: "Seamless Integrations",
      description:
        "Connect Slack, Notion, Google Drive, CRM tools and more — no complex setup required.",
    },
  ];

  return (
    <motion.section
      variants={fadeIn("up", 0.2)}
      initial="hidden"
      whileInView="show"
      // viewport={{ once: true }}
      className="relative w-full px-4 py-24 bg-gradient-to-b from-[#0b1120] to-black text-white overflow-hidden"
    >
      {/* grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

      {/* glow effect */}
      <div className="absolute w-[400px] h-[400px] bg-cyan-600/20 blur-[120px] rounded-full top-[-150px] left-[-100px]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          
          {/* heading */}
          <motion.div
            variants={fadeIn("right", 0.3)}
            initial="hidden"
            whileInView="show"
          >
            <p className="mb-3 text-sm font-medium text-cyan-400 tracking-widest">
              WHY FLOWPILOT
            </p>

            <h2 className="w-full text-3xl font-bold md:w-4/5 md:text-4xl leading-tight">
              Work Smarter.
              <span className="block text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.7)]">
                Scale Faster.
              </span>
            </h2>
          </motion.div>

          {/* feature cards */}
          <motion.div
            variants={fadeIn("left", 0.2)}
            initial="hidden"
            whileInView="show"
            className="grid col-span-2 gap-8 md:grid-cols-2"
          >
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-6 rounded-xl bg-white/5 backdrop-blur-md 
                           border border-white/10 
                           hover:border-cyan-500/40 
                           transition-all duration-300 
                           hover:shadow-lg hover:shadow-cyan-500/10"
              >
                <div className="flex items-start gap-4">
                  
                  {/* glowing icon */}
                  <div className="flex items-center justify-center w-12 h-12 text-xl 
                                  rounded-lg bg-cyan-500/10 
                                  text-cyan-400 
                                  group-hover:scale-110 
                                  group-hover:drop-shadow-[0_0_12px_rgba(34,211,238,0.8)]
                                  transition-all duration-300">
                    {feature.icon}
                  </div>

                  <div>
                    <h3 className="mb-2 text-xl font-semibold text-white">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                </div>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </motion.section>
  );
};

export default PurposeSection;
