import React from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaClock, FaChartArea } from "react-icons/fa";
import Card from "./card";

const Motive = () => {
  const features = [
    {
      logo: <FaMapMarkerAlt aria-hidden="true" className="h-8 w-8 text-[#76ABAE]" />,
      title: "Geographically Fit Locations",
      list: "Identify optimal locations for private or commercial construction projects with precision.",
    },
    {
      logo: <FaClock aria-hidden="true" className="h-8 w-8 text-[#76ABAE]" />,
      title: "Save Time & Effort",
      list: "Streamline the process of selecting ideal sites with our efficient tools.",
    },
    {
      logo: <FaChartArea aria-hidden="true" className="h-8 w-8 text-[#76ABAE]" />,
      title: "Comprehensive Data",
      list: "Access detailed geographical and demographical insights for any location in Assam.",
    },
  ];

  return (
    <section
      id="motive"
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
          <h2 className="text-4xl md:text-5xl font-bold text-[#EEEEEE] mb-4 tracking-tight">
            Why Choose <span className="text-[#76ABAE]">GeoConstruct</span>
          </h2>
          <div className="w-24 h-1 bg-[#76ABAE] mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-[#EEEEEE] opacity-80 max-w-2xl mx-auto">
            Our advanced geospatial tools empower you to select the ideal site for your construction projects with confidence.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1, ease: "easeOut" }}
              whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
              className="flex"
            >
              <Card
                logo={feature.logo}
                title={feature.title}
                list={feature.list}
                className="bg-[#31363F] shadow-lg rounded-lg p-6 min-h-[200px] text-[#EEEEEE] flex flex-col items-center text-center"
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
          <p className="text-lg md:text-xl text-[#EEEEEE] opacity-80 mb-6">
            Discover how GeoConstruct simplifies site selection with cutting-edge analytics.
          </p>
          <motion.a
            href="/contact"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 bg-gradient-to-r from-blue-500 to-teal-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:from-blue-600 hover:to-teal-600 transition-all duration-300"
            aria-label="Contact Us to Learn More"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Us to Learn More
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Motive;