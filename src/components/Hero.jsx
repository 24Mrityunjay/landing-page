import React from "react";
import heroImage from "../assets/images/hero-img.jpg";
import { fadeIn } from "../utils/motion";
import { motion } from "framer-motion";
import { textVariant } from "../utils/motion";

const Hero = () => {
  return (
<section
  id="product"
  className="relative container flex flex-col items-center justify-between px-4 pb-6 mx-auto md:flex-row pt-24 bg-gradient-to-br from-[#0f172a] via-[#0b1120] to-black text-white"
>
  <div className="absolute bottom-0 left-0 w-full h-24 
                bg-gradient-to-b from-transparent to-[#05080f]"></div>

<div className="absolute inset-0 overflow-hidden">
  <div className="absolute w-[500px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full top-[-100px] left-[-100px]" />
  <div className="absolute w-[400px] h-[400px] bg-purple-600/20 blur-[120px] rounded-full bottom-[-100px] right-[-100px]" />
</div>
<div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

      {/* left col */}
      <div className="w-full space-y-8 md:w-1/2">
        {/* star badge */}
        <motion.div
          variants={fadeIn("right", 0.2)}
          initial="hidden"
          whileInView="show"
        >
          {/* <div className="flex items-center gap-2 px-4 py-2 transition-colors rounded-full cursor-pointer bg-gray-50 w-fit hover:bg-gray-100 group">
            <span className="text-blue-600 transition-transform group-hover:text-amber-300 group-hover:scale-110">
              ⚡
            </span>
            <span className="text-sm font-medium"> Automate your workflow</span>
          </div> */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 w-fit">
            <span className="text-cyan-400 animate-pulse">⚡</span>
            <span className="text-sm font-medium text-gray-300">
              AI Workflow Engine Online
            </span>
          </div>
        </motion.div>

        <motion.h1
          variants={textVariant(0.3)}
          initial="hidden"
          whileInView="show"
          className="text-4xl font-bold leading-tight md:text-5xl lg:text-6xl"
        >
          Supercharge Your Team
<span className="relative inline-block text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.7)]">
            {" "}
            With Intelligent Automation
            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-200/60"></span>
          </span>
          {/* Companies
          <span className="inline-block ml-2 animate-pulse">⏰</span> */}
        </motion.h1>

        <motion.p
          variants={fadeIn("up", 0.4)}
          initial="hidden"
          whileInView="show"
className="max-w-xl text-lg text-gray-300 md:text-xl"
        >
          Eliminate repetitive tasks, connect your tools, and let AI handle operations — all from one powerful workspace.
        </motion.p>

        <motion.div
          variants={fadeIn("right", 0.5)}
          initial="hidden"
          whileInView="show"
          className="flex max-w-md gap-3"
        >
          <input
            type="email"
            placeholder="Enter your work email"
className="flex-1 px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 backdrop-blur-md focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
          ></input>
          <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl hover:scale-105 transition-all duration-300 shadow-lg shadow-cyan-500/30"
>
            Start Free Trial →
          </button>
        </motion.div>
      </div>
      {/* right col */}
      <motion.div
        variants={fadeIn("left", 0.2)}
        initial="hidden"
        whileInView="show"
        className="w-full pl-0 mt-16 md:w-1/2 md:mt-0 md:pl-12"
      >
        <div className="relative">
          <img
            src={heroImage}
            alt="hero image"
            className="relative z-10 rounded-lg hover:scale-[1.02] transition-transform duration-300"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
