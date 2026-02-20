import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../utils/motion";
import monitorCardBg from "../assets/images/monitor-card.webp";

const MonitorSection = () => {
  return (
    <section className="relative px-4 py-24 overflow-hidden">
      
      {/* Cyber Grid Overlay */}
      <div className="absolute inset-0 
        bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),
            linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)]
        bg-[size:40px_40px] pointer-events-none">
      </div>

      {/* Glow Orb */}
      <div className="absolute w-[500px] h-[500px] 
                      bg-cyan-600/20 blur-[140px] 
                      rounded-full top-[-150px] left-[-100px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-col items-center gap-16 md:flex-row">

          {/* Left side - Content */}
          <motion.div
            variants={fadeIn("right", 0.3)}
            initial="hidden"
            whileInView="show"
            viewport={{ amount: 0.2 }}
            className="w-full md:w-1/2"
          >
            <motion.span
              variants={fadeIn("up", 0.4)}
              className="font-semibold text-cyan-400 tracking-widest"
            >
              AI MONITORING
            </motion.span>

            <motion.h2
              variants={textVariant(0.5)}
              className="mt-4 mb-6 text-3xl font-bold md:text-4xl md:w-4/5 leading-tight"
            >
              Real-Time
              <span className="block text-cyan-400 
                               drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">
                AI Performance Insights
              </span>
            </motion.h2>

            <motion.p
              variants={fadeIn("up", 0.6)}
              className="mb-8 text-gray-400 md:w-4/5 leading-relaxed"
            >
              Track AI decisions, automation results, and productivity gains in real time.
              Monitor workflows and performance metrics across your entire digital ecosystem.
            </motion.p>

            <motion.a
              variants={fadeIn("up", 0.7)}
              href="#"
              className="group flex items-center gap-2 font-semibold text-cyan-400 
                         transition-all duration-300 hover:gap-4"
            >
              Learn more about AI analytics
              <motion.svg
                className="w-5 h-5 group-hover:translate-x-2 
                           transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </motion.svg>
            </motion.a>
          </motion.div>

          {/* Right side - Image Card */}
          <motion.div
            variants={fadeIn("left", 0.3)}
            initial="hidden"
            whileInView="show"
            viewport={{ amount: 0.2 }}
            className="relative w-full md:w-1/2"
          >
            <div className="p-4 rounded-xl 
                            bg-white/5 backdrop-blur-md 
                            border border-white/10 
                            shadow-lg shadow-cyan-500/10">
              <motion.img
                variants={fadeIn("up", 0.5)}
                src={monitorCardBg}
                alt="AI dashboard"
                className="w-full h-auto rounded-lg"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default MonitorSection;