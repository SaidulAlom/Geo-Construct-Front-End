import React from "react";
import { motion } from "framer-motion";
import Card from "./card";

const ServiceList = () => {
  const services = [
    {
      heading: "Environmental Analysis",
      description: "Comprehensive assessment of soil quality, erosion risks, and environmental impact factors for sustainable construction",
      icon: "🌿"
    },
    {
      heading: "Geographical Survey",
      description: "Detailed terrain, elevation, and geological characteristics mapping for optimal site selection",
      icon: "🗻"
    },
    {
      heading: "Demographical Study",
      description: "Population density analysis and community infrastructure needs evaluation",
      icon: "🧑‍🤝‍🧑"
    },
    {
      heading: "Amenities Accessibility",
      description: "Measurement of essential services and transportation network proximity",
      icon: "🏙️"
    }
  ];

  return (
    <section
      id="service-list"
      className="py-16 px-4 sm:px-6 lg:px-8 bg-transparent"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            Construction <span className="text-[#63B3ED]">Suitability Services</span>
          </h2>
          <div className="mt-4 h-1 w-32 bg-[#63B3ED] mx-auto"></div>
          <p className="mt-4 text-base sm:text-lg text-gray-200 opacity-90 max-w-3xl mx-auto">
            Comprehensive analysis tools for optimal construction site selection
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1, ease: "easeOut" }}
            >
              <Card
                heading={service.heading}
                description={service.description}
                icon={service.icon}
                bgColor="bg-[#2D3748]"
                textColor="text-white"
                accentColor="text-[#63B3ED]"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceList;