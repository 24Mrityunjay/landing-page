import React from "react";
import { BsStack } from "react-icons/bs";
import { HiLightBulb } from "react-icons/hi";
import { FiSettings } from "react-icons/fi";
import { BiTime } from "react-icons/bi";
import { motion } from "framer-motion";
import { fadeIn } from "../utils/motion";

const services = [
  {
    icon: <BsStack className="w-8 h-8 text-cyan-400" />,
    title: "AI Assistants",
    description:
      "Deploy autonomous AI agents to handle customer interactions and internal workflows in real time.",
  },
  {
    icon: <HiLightBulb className="w-8 h-8 text-purple-400" />,
    title: "AI Analytics",
    description:
      "Transform raw data into predictive intelligence with real-time neural dashboards.",
  },
  {
    icon: <FiSettings className="w-8 h-8 text-blue-400" />,
    title: "Workflow Automation",
    description:
      "Eliminate manual operations using adaptive AI-driven automation systems.",
  },
  {
    icon: <BiTime className="w-8 h-8 text-emerald-400" />,
    title: "Smart Insights",
    description:
      "Detect patterns, anomalies, and opportunities instantly with machine learning models.",
  },
];

const ServicesSection = () => {
  return (
    <section
      className="relative px-4 py-28 overflow-hidden"
      id="services"
    >
      {/* Cyber grid */}
      <div className="absolute inset-0 
        bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),
            linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)]
        bg-[size:40px_40px] pointer-events-none">
      </div>

      {/* Glow orb */}
      <div className="absolute w-[500px] h-[500px] 
                      bg-purple-600/20 blur-[140px] 
                      rounded-full top-[-200px] right-[-150px]" />

      <div className="relative z-10 container mx-auto">
        <div className="flex flex-col items-center gap-16 md:flex-row">

          {/* Left Content */}
          <motion.div
            variants={fadeIn("right", 0.3)}
            initial="hidden"
            whileInView="show"
            viewport={{ amount: 0.2 }}
            className="md:w-1/3"
          >
            <h2 className="mb-6 text-3xl font-bold md:text-4xl leading-tight">
              The Future of Work,
              <span className="block text-cyan-400 
                               drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">
                Powered by AI
              </span>
            </h2>

            <p className="mb-6 text-gray-400 leading-relaxed">
              Automate operations, unlock predictive intelligence, and scale your organization using adaptive AI systems.
            </p>

            <div className="space-y-4 text-gray-300">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
                AI workflow automation
              </div>
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></span>
                Predictive analytics & insights
              </div>
            </div>

            <button className="relative px-8 py-3 mt-10 font-medium text-white rounded-full 
                               bg-gradient-to-r from-cyan-500 to-blue-600
                               hover:scale-105 transition-all duration-300
                               shadow-lg shadow-cyan-500/30">
              Start Free Trial
              <div className="absolute top-0 left-0 w-full h-full rounded-full -z-10 bg-cyan-500/40 blur-xl"></div>
            </button>
          </motion.div>

          {/* Services Cards */}
          <motion.div
            variants={fadeIn("left", 0.3)}
            initial="hidden"
            whileInView="show"
            viewport={{ amount: 0.2 }}
            className="grid grid-cols-1 gap-10 md:grid-cols-2"
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={fadeIn("up", index * 0.2)}
                initial="hidden"
                whileInView="show"
                viewport={{ amount: 0.2 }}
                className="group p-8 rounded-xl 
                           bg-white/5 backdrop-blur-md 
                           border border-white/10 
                           hover:border-cyan-500/40
                           transition-all duration-300 
                           hover:shadow-lg hover:shadow-cyan-500/10"
              >
                <div className="mb-5 
                                group-hover:scale-110 
                                transition-transform duration-300">
                  {service.icon}
                </div>

                <h3 className="mb-3 text-xl font-semibold text-white">
                  {service.title}
                </h3>

                <p className="mb-6 text-gray-400">
                  {service.description}
                </p>

                <span className="text-cyan-400 font-medium 
                                 hover:underline cursor-pointer">
                  Explore Feature →
                </span>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ServicesSection;