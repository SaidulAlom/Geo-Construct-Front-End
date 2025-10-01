import React from "react";
import { motion } from "framer-motion";

// Sample SVG placeholder for logos (replace with actual logo images in production)
const PlaceholderLogo = ({ name }) => (
  <svg
    className="w-12 h-12 text-[#76ABAE]"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h-2m-6 0H3m6-17v18m4-18v18"
    />
  </svg>
);

const Clients = () => {
  const clientLogos = [
    { id: 1, logo: <PlaceholderLogo name="Construction Co." />, name: "Construction Co." },
    { id: 2, logo: <PlaceholderLogo name="Urban Developers" />, name: "Urban Developers" },
    { id: 3, logo: <PlaceholderLogo name="Infra Solutions" />, name: "Infra Solutions" },
    { id: 4, logo: <PlaceholderLogo name="Green Builders" />, name: "Green Builders" },
    { id: 5, logo: <PlaceholderLogo name="Heritage Architects" />, name: "Heritage Architects" },
  ];

  // Animation variants for staggered pop-up effect
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut", type: "spring", stiffness: 100 },
    },
  };

  return (
    <section
      id="clients"
      className="relative py-20 bg-transparent"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#EEEEEE] mb-4 tracking-tight">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#76ABAE] to-[#56B4D3]">Trusted Partners</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-[#76ABAE] to-[#56B4D3] mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-[#EEEEEE] opacity-80 max-w-3xl mx-auto leading-relaxed">
            We collaborate with industry-leading organizations to deliver innovative and sustainable construction solutions.
          </p>
        </motion.div>

        {/* Clients Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8"
        >
          {clientLogos.map((client) => (
            <motion.div
              key={client.id}
              variants={cardVariants}
              whileHover={{
                scale: 1.1,
                y: -10,
                boxShadow: "0 15px 30px rgba(118, 171, 174, 0.4)",
                transition: { duration: 0.3, type: "spring", stiffness: 120 },
              }}
              className="flex"
            >
              <div className="bg-[#31363F]/80 backdrop-blur-md shadow-xl rounded-xl p-6 min-h-[160px] text-[#EEEEEE] flex flex-col items-center justify-center text-center border border-[#76ABAE]/20 hover:border-[#76ABAE]/50 transition-colors duration-300">
                <div className="mb-4">{client.logo}</div>
                <h3 className="text-base md:text-lg font-semibold text-[#EEEEEE]">{client.name}</h3>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="text-center mt-12"
        >
          <p className="text-lg md:text-xl text-[#EEEEEE] opacity-80 max-w-2xl mx-auto">
            Building the future with trusted partners for sustainable and cutting-edge solutions.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Clients;