import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ShieldCheckIcon, MapIcon } from "@heroicons/react/24/solid";

const CTA = () => {
  const navigate = useNavigate();

  return (
    <section
      id="cta"
      className="relative py-16 bg-transparent"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#EEEEEE] mb-4">
            Ready to Analyze <span className="text-[#76ABAE]">Construction Suitability</span>?
          </h2>
          <div className="w-24 h-1 bg-[#76ABAE] mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-[#EEEEEE] opacity-90 max-w-2xl mx-auto mb-8">
            Get started with our comprehensive district analysis tools to find the best construction sites.
          </p>
          <motion.button
            onClick={() => navigate("/action")}
            className="inline-block px-6 py-3 bg-gradient-to-r from-blue-500 to-teal-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:from-blue-600 hover:to-teal-600 transition-all duration-300"
            aria-label="Get Started Now"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started Now
          </motion.button>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="flex flex-wrap justify-center gap-6 mt-12"
          >
            <div className="flex items-center gap-2 text-[#EEEEEE] opacity-90">
              <ShieldCheckIcon className="h-8 w-8 text-[#76ABAE]" />
              <span className="text-base md:text-lg">Trusted by Government Agencies</span>
            </div>
            <div className="flex items-center gap-2 text-[#EEEEEE] opacity-90">
              <MapIcon className="h-8 w-8 text-[#76ABAE]" />
              <span className="text-base md:text-lg">Covering All Assam Districts</span>
            </div>
          </motion.div>

          {/* Animated Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
            className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto"
          >
            <div className="text-center">
              <motion.span
                className="text-3xl md:text-4xl font-bold text-[#76ABAE]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.8 }}
              >
                500+
              </motion.span>
              <p className="text-base md:text-lg text-[#EEEEEE] opacity-90">Projects Analyzed</p>
            </div>
            <div className="text-center">
              <motion.span
                className="text-3xl md:text-4xl font-bold text-[#76ABAE]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.0 }}
              >
                33
              </motion.span>
              <p className="text-base md:text-lg text-[#EEEEEE] opacity-90">Districts Covered</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;