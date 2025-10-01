import React from "react";
import { motion } from "framer-motion";
import Card from "./scard";

const Sample = () => {
  const useCases = [
    {
      title: "Urban Development Planning",
      content: "Analyze optimal locations for new residential complexes based on soil quality and infrastructure access",
      icon: "🏙️",
    },
    {
      title: "Infrastructure Projects",
      content: "Evaluate suitable areas for road and bridge construction considering terrain and environmental factors",
      icon: "🛣️",
    },
  ];

  return (
    <section
      id="sample"
      className="relative py-16 bg-transparent"
    >
      <div className="max-w-7xl w-full mx-auto z-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            Sample <span className="text-[#63B3ED]">Use Cases</span>
          </h2>
          <div className="mt-4 h-1 w-32 bg-[#63B3ED] mx-auto"></div>
          <p className="mt-4 text-base sm:text-lg text-gray-200 opacity-90 max-w-2xl mx-auto">
            Explore how GeoConstruct’s geospatial analytics drive success in real-world construction projects.
          </p>
        </motion.div>

        {/* Use Cases Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {useCases.map((useCase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1, ease: "easeOut" }}
            >
              <Card
                title={useCase.title}
                content={useCase.content}
                icon={useCase.icon}
                bgColor="bg-[#2D3748]"
                textColor="text-white"
                accentColor="text-[#63B3ED]"
              />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
          className="mt-16 text-center"
        >
          <p className="text-base sm:text-lg text-gray-200 opacity-90 max-w-xl mx-auto">
            See how our analytics can transform your project planning and execution.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Sample;