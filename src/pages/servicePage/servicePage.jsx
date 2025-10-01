import React from "react";
import { motion } from "framer-motion";
import ServiceList from "../../components/containers/serviceList/serviceList";

const ServicePage = () => {
  return (
    <div className="min-h-screen bg-[#1A202C] text-[#EEEEEE]">
      {/* Hero Section */}
      <section
        id="services"
        className="w-screen py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      >
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 left-10 w-48 h-48 rounded-full bg-[#63B3ED] opacity-10 blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-72 h-72 rounded-full bg-[#63B3ED] opacity-10 blur-3xl"></div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-7xl mx-auto text-center z-10"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-4">
            Our <span className="text-[#63B3ED]">Services</span>
          </h1>
          <div className="mt-4 h-1 w-32 bg-[#63B3ED] mx-auto"></div>
          <p className="mt-4 text-base sm:text-lg text-gray-200 opacity-90 max-w-3xl mx-auto">
            Comprehensive solutions for construction site evaluation and suitability prediction
          </p>
        </motion.div>
      </section>

      {/* Service List Section */}
      <section className="py-16">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10"
        >
          <ServiceList />
        </motion.div>
      </section>

      {/* Why Choose Us & How It Works */}
      <section className="py-16 bg-[#1A202C]">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 z-10"
        >
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Why <span className="text-[#63B3ED]">Choose Us?</span>
            </h2>
            <ul className="space-y-4 text-lg text-gray-200">
              <li className="flex items-start">
                <span className="text-[#63B3ED] mr-3">✓</span>
                <span>Advanced machine learning models for accurate predictions</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#63B3ED] mr-3">✓</span>
                <span>Comprehensive district-wise analysis</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#63B3ED] mr-3">✓</span>
                <span>User-friendly interface with detailed visualizations</span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              How It <span className="text-[#63B3ED]">Works</span>
            </h2>
            <ol className="space-y-4 text-lg text-gray-200 list-decimal list-inside">
              <li>Select your area of interest on the map</li>
              <li>View detailed grid information</li>
              <li>Get instant suitability predictions</li>
              <li>Compare with nearby locations</li>
            </ol>
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#1A202C] text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Get <span className="text-[#63B3ED]">Started?</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-200 opacity-90 max-w-3xl mx-auto mb-8">
            Explore our tools and discover the best construction sites for your projects
          </p>
          <a
            href="/try-now"
            className="px-8 py-3 border-2 border-[#63B3ED] text-[#63B3ED] hover:bg-[#63B3ED] hover:text-white font-medium rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#63B3ED] focus:ring-offset-2 focus:ring-offset-[#1A202C]"
            aria-label="Try It Now"
          >
            Try It Now
          </a>
        </motion.div>
      </section>
    </div>
  );
};

export default ServicePage;