import React from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../utils/motion";

const FeaturesSection = () => {
  const features = [
    {
      icon: "🔍",
      title: "Discover Opportunities",
      description:
        "Analyze workflows and uncover automation potential powered by AI intelligence.",
    },
    {
      icon: "⚙️",
      title: "Design Smart Workflows",
      description:
        "Build adaptive automation pipelines tailored to your team’s ecosystem.",
    },
    {
      icon: "🚀",
      title: "Launch & Optimize",
      description:
        "Deploy AI agents instantly and optimize performance using real-time data streams.",
    },
  ];

  return (
    <motion.section
      variants={fadeIn("up", 0.2)}
      initial="hidden"
      whileInView="show"
      className="relative px-4 py-24 bg-gradient-to-b from-black via-[#0b1120] to-[#05080f] text-white overflow-hidden"
      id="solutions"
    >
      {/* cyber grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

      {/* glow orb */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600/20 blur-[140px] rounded-full top-[-150px] right-[-100px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        
        {/* heading */}
        <motion.div
          variants={fadeIn("down", 0.3)}
          initial="hidden"
          whileInView="show"
          className="mb-16 text-center"
        >
          <h2 className="mb-6 text-3xl font-bold md:text-4xl leading-tight">
            How much time are you losing every week?
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto">
            Teams save an average of{" "}
            <span className="text-cyan-400 font-semibold drop-shadow-[0_0_8px_rgba(34,211,238,0.7)]">
              15+ hours per employee
            </span>{" "}
            every month using FlowPilot AI.
          </p>
        </motion.div>

        {/* features grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
           <motion.div
  key={index}
  variants={fadeIn("up", index * 0.2)}
  initial="hidden"
  whileInView="show"
  // viewport={{ once: true }}
  className="group p-8 rounded-xl bg-white/5 backdrop-blur-md 
             border border-white/10 
             hover:border-cyan-500/40 
             transition-all duration-300 
             hover:shadow-lg hover:shadow-cyan-500/10"
>
              {/* glowing icon circle */}
              <div
                className="flex items-center justify-center w-20 h-20 mb-6 rounded-full 
                           bg-cyan-500/10 text-cyan-400 text-3xl
                           group-hover:scale-110
                           group-hover:drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]
                           transition-all duration-300"
              >
                {feature.icon}
              </div>

              <h3 className="mb-4 text-2xl font-semibold text-white">
                {feature.title}
              </h3>

              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-16 text-center">
          <button className="relative px-10 py-4 font-medium text-white rounded-full 
                             bg-gradient-to-r from-cyan-500 to-blue-600
                             hover:scale-105 transition-all duration-300
                             shadow-lg shadow-cyan-500/30">
            Start Automating Today
            <div className="absolute top-0 left-0 w-full h-full rounded-full -z-10 bg-cyan-500/40 blur-xl"></div>
          </button>
        </div>
      </div>
    </motion.section>
  );
};

export default FeaturesSection;
