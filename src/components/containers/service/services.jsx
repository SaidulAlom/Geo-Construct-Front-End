import React from "react";
import { motion } from "framer-motion";
import Card from "./card/card";

const Services = () => {
  return (
    <section
      id="services"
      className="relative py-16 bg-transparent"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#EEEEEE] mb-4">
            Our <span className="text-[#76ABAE]">Services</span>
          </h2>
          <div className="w-24 h-1 bg-[#76ABAE] mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-[#EEEEEE] opacity-80 max-w-2xl mx-auto">
            Leverage our advanced geospatial analytics to make informed decisions for your construction projects.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {[
            {
              title: "Demographical",
              list: "Population density",
            },
            {
              title: "Environmental",
              list: "Water bodies",
            },
            {
              title: "Geographical",
              list: "Soil types, Water bodies, Soil erosion",
            },
            {
              title: "Public Amenities",
              list: "Police stations, Railway stations, Hospitals, Road networks",
            },
          ].map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1, ease: "easeOut" }}
              whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
              className="flex"
            >
              <Card
                title={service.title}
                list={service.list}
                className="bg-[#31363F] shadow-lg rounded-lg p-6 hover:shadow-xl transition-shadow duration-300 min-h-[200px] text-[#EEEEEE] flex flex-col items-center text-center"
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
          className="text-center mt-12"
        >
          <p className="text-lg md:text-xl text-[#EEEEEE] opacity-80">
            Discover how our comprehensive data analytics can optimize your project planning and execution.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;