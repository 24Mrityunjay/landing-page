import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { motion } from "framer-motion";
import { fadeIn } from "../utils/motion";
import alex from "../assets/images/alex.jpg";
import priya from "../assets/images/priya.jpg";
import daniel from "../assets/images/daniel.jpg";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { BsChevronLeft, BsChevronRight } from "react-icons/bs";

const testimonials = [
  {
    id: 1,
    name: "Alex Morgan",
    image: alex,
    text:
      "FlowPilot AI transformed our operations. Manual workload dropped by 40% within weeks.",
  },
  {
    id: 2,
    name: "Priya Sharma",
    image: priya,
    text:
      "The automation system is intuitive and powerful. Our team now focuses purely on growth.",
  },
  {
    id: 3,
    name: "Daniel Reed",
    image: daniel,
    text:
      "Seamless integration. AI agents handle reporting and customer queries flawlessly.",
  },
];

const TestimonialSection = () => {
  return (
    <section
      className="relative px-4 py-28 overflow-hidden"
      id="testimonials"
    >
      {/* Cyber grid */}
      <div className="absolute inset-0 
        bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),
            linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)]
        bg-[size:40px_40px] pointer-events-none">
      </div>

      {/* Glow orb */}
      <div className="absolute w-[500px] h-[500px] 
                      bg-cyan-600/20 blur-[140px] 
                      rounded-full top-[-200px] left-[-150px]" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          variants={fadeIn("down", 0.4)}
          initial="hidden"
          whileInView="show"
          viewport={{ amount: 0.2 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-6 text-3xl font-bold md:text-4xl">
            Trusted by
            <span className="block text-cyan-400 
                             drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">
              AI-Driven Teams
            </span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto">
            See how intelligent automation is reshaping modern businesses.
          </p>
        </motion.div>

        {/* Swiper */}
        <motion.div
          variants={fadeIn("up", 0.5)}
          initial="hidden"
          whileInView="show"
          viewport={{ amount: 0.2 }}
          className="relative"
        >
          <Swiper
            navigation={{
              nextEl: ".swiper-button-next-custom",
              prevEl: ".swiper-button-prev-custom",
            }}
            spaceBetween={30}
            breakpoints={{
              0: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            modules={[Navigation]}
            className="testimonial-swiper"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index} className="py-6">
                <div className="group flex flex-col h-full p-8 text-center 
                                bg-white/5 backdrop-blur-md 
                                border border-white/10 
                                rounded-xl
                                transition-all duration-300
                                hover:border-cyan-500/40
                                hover:shadow-lg hover:shadow-cyan-500/10">
                  <div className="flex justify-center mb-6">
                    <div className="relative w-24 h-24 
                  rounded-full overflow-hidden 
                  border-2 border-cyan-500/40
                  group-hover:scale-105
                  transition-all duration-300">

                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="absolute inset-0 w-full h-full object-cover object-center"
                      />

                    </div>
                  </div>

                  <div className="flex justify-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className="text-cyan-400 drop-shadow-[0_0_6px_rgba(34,211,238,0.8)]"
                      >
                        ★
                      </span>
                    ))}
                  </div>

                  <h3 className="mb-4 text-xl font-semibold text-white">
                    {testimonial.name}
                  </h3>

                  <p className="text-gray-400 leading-relaxed">
                    {testimonial.text}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation */}
          <div className="flex justify-center gap-6 mt-12">
            <button className="swiper-button-prev-custom 
                               flex items-center justify-center 
                               w-12 h-12 rounded-full
                               border border-white/10
                               text-cyan-400
                               hover:bg-cyan-500/10
                               hover:shadow-lg hover:shadow-cyan-500/20
                               transition-all duration-300">
              <BsChevronLeft />
            </button>

            <button className="swiper-button-next-custom 
                               flex items-center justify-center 
                               w-12 h-12 rounded-full
                               border border-white/10
                               text-cyan-400
                               hover:bg-cyan-500/10
                               hover:shadow-lg hover:shadow-cyan-500/20
                               transition-all duration-300">
              <BsChevronRight />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialSection;