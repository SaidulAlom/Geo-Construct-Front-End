import React from "react";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import { EnvelopeIcon, PhoneIcon } from "@heroicons/react/24/solid";
import HeroImage from "../../../assets/Assam_districts_map.svg";

const Hero = () => {
  return (
    <section
      id="home"
      className="w-full min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-transparent relative"
    >
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center py-12 sm:py-16 lg:py-24 z-10">
        {/* Left Side - Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center lg:text-left space-y-8"
        >
          <div className="space-y-4">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#EEEEEE] leading-tight tracking-tight">
              Building Tomorrow with{" "}
              <span className="text-[#76ABAE]">GeoConstruct</span>
            </h1>
            <TypeAnimation
              sequence={[
                "Plan Smart Construction 🚀",
                2000,
                "Analyze Site Data 📊",
                2000,
                "Assess Environmental Impact 🌱",
                2000,
                "Optimize Project Efficiency ⚙️",
                2000,
              ]}
              wrapper="h2"
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-[#EEEEEE] opacity-90 min-h-[2.5rem] sm:min-h-[3rem]"
            />
          </div>

          <p className="text-sm sm:text-base md:text-lg text-[#EEEEEE] opacity-80 max-w-md mx-auto lg:mx-0 leading-relaxed">
            At GeoConstruct, we empower sustainable construction with innovative geospatial analytics, turning visions into reality.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <motion.a
              href="/contact"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-teal-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:from-blue-600 hover:to-teal-600 transition-all duration-300"
              aria-label="Contact Us"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Us
            </motion.a>
          </div>

          {/* Contact Info */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-6 pt-6">
            <motion.a
              href="tel:+916003110195"
              className="flex items-center gap-2 text-[#EEEEEE] hover:text-[#76ABAE] transition-colors text-sm sm:text-base"
              aria-label="Phone number: +91 6003110195"
              whileHover={{ x: 5 }}
            >
              <PhoneIcon className="h-5 w-5 text-[#76ABAE]" />
              <span>+91 6003110195</span>
            </motion.a>
            <motion.a
              href="mailto:contact@geoconstruct.com"
              className="flex items-center gap-2 text-[#EEEEEE] hover:text-[#76ABAE] transition-colors text-sm sm:text-base"
              aria-label="Email: contact@geoconstruct.com"
              whileHover={{ x: 5 }}
            >
              <EnvelopeIcon className="h-5 w-5 text-[#76ABAE]" />
              <span>contact@geoconstruct.com</span>
            </motion.a>
          </div>
        </motion.div>

        {/* Right Side - Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex justify-center relative"
        >
          <div className="relative w-full max-w-md sm:max-w-lg lg:max-w-xl aspect-[3/2] rounded-2xl overflow-hidden shadow-2xl border-2 border-[#76ABAE]/30">
            <img
              src={HeroImage}
              alt="GeoConstruct construction site"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#31363F]/80 via-[#31363F]/40 to-transparent"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;