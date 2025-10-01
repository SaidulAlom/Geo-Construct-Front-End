import React from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Map, Info, Mail, Phone, Clock, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const Help = () => {
  return (
    <div className="min-h-screen bg-neutral-100 text-gray-800 flex flex-col">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-green-200/20 blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 rounded-full bg-amber-200/20 blur-3xl"></div>
      </div>

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-20 bg-white/90 py-20 backdrop-blur-sm shadow-sm px-4 sm:px-6"
      >
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h1 className="text-3xl sm:text-4xl font-bold">
              Help <span className="text-green-700">Center</span>
            </h1>
            <TypeAnimation
              sequence={[
                "Your Guide to Construction Suitability 🌍",
                1500,
                "Navigate Our Tools with Ease 📊",
                1500,
                "Get Support for Your Projects 🛠️",
                1500,
              ]}
              wrapper="p"
              className="text-base sm:text-lg text-neutral-600"
              repeat={Infinity}
            />
          </div>
          <Link
            to="/"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-green-700 text-white rounded-lg hover:bg-green-600 transition-colors text-sm"
            aria-label="Back to Home"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </motion.header>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-6xl relative z-10"
      >
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl sm:text-2xl text-green-700 font-semibold"
          >
            Construction Suitability Prediction Guide
          </motion.h2>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Left Column */}
          <div className="space-y-8">
            {/* Getting Started */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="group bg-white/90 backdrop-blur-sm rounded-xl shadow-md p-6 border border-green-700/20 hover:shadow-[0_10px_30px_-5px_rgba(47,133,90,0.2)] transition-all duration-300 flex flex-col min-h-[300px]"
            >
              <h3 className="text-2xl font-semibold mb-4 text-green-700 border-b border-green-700/50 pb-3 flex items-center gap-2">
                <Map className="w-6 h-6" /> Getting Started
              </h3>
              <div className="space-y-4 flex-grow">
                <div className="flex items-start">
                  <div className="bg-green-700 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                    1
                  </div>
                  <p className="text-neutral-600">
                    <strong className="text-green-700">Select a District:</strong> Choose from the navigation menu
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="bg-green-700 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                    2
                  </div>
                  <p className="text-neutral-600">
                    <strong className="text-green-700">Navigate the Map:</strong> Zoom and pan to explore areas
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="bg-green-700 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                    3
                  </div>
                  <p className="text-neutral-600">
                    <strong className="text-green-700">Switch Views:</strong> Use map layers (Satellite, Terrain)
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Understanding Scores */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="group bg-white/90 backdrop-blur-sm rounded-xl shadow-md p-6 border border-green-700/20 hover:shadow-[0_10px_30px_-5px_rgba(47,133,90,0.2)] transition-all duration-300 flex flex-col min-h-[300px]"
            >
              <h3 className="text-2xl font-semibold mb-4 text-green-700 border-b border-green-700/50 pb-3 flex items-center gap-2">
                <Info className="w-6 h-6" /> Understanding Scores
              </h3>
              <div className="space-y-4 flex-grow">
                <div className="flex items-center">
                  <span className="inline-block w-5 h-5 rounded-full bg-green-500 mr-3"></span>
                  <span className="text-neutral-600">High Suitability (77-96)</span>
                </div>
                <div className="flex items-center">
                  <span className="inline-block w-5 h-5 rounded-full bg-yellow-400 mr-3"></span>
                  <span className="text-neutral-600">Medium Suitability (56-76)</span>
                </div>
                <div className="flex items-center">
                  <span className="inline-block w-5 h-5 rounded-full bg-amber-800 mr-3"></span>
                  <span className="text-neutral-600">Low Suitability (35-55)</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Using the Tool */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="group bg-white/90 backdrop-blur-sm rounded-xl shadow-md p-6 border border-green-700/20 hover:shadow-[0_10px_30px_-5px_rgba(47,133,90,0.2)] transition-all duration-300 flex flex-col min-h-[300px]"
            >
              <h3 className="text-2xl font-semibold mb-4 text-green-700 border-b border-green-700/50 pb-3 flex items-center gap-2">
                <Map className="w-6 h-6" /> How to Use
              </h3>
              <div className="space-y-4 flex-grow">
                <div className="flex items-start">
                  <div className="bg-green-700 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                    1
                  </div>
                  <p className="text-neutral-600">
                    <strong className="text-green-700">Click on a grid</strong> to select it
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="bg-green-700 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                    2
                  </div>
                  <p className="text-neutral-600">
                    <strong className="text-green-700">View details</strong> in the left panel
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="bg-green-700 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                    3
                  </div>
                  <p className="text-neutral-600">
                    <strong className="text-green-700">Click "Predict"</strong> to get suitability score
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="bg-green-700 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                    4
                  </div>
                  <p className="text-neutral-600">
                    <strong className="text-green-700">Compare nearby grids</strong> in the right panel
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Data Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="group bg-white/90 backdrop-blur-sm rounded-xl shadow-md p-6 border border-green-700/20 hover:shadow-[0_10px_30px_-5px_rgba(47,133,90,0.2)] transition-all duration-300 flex flex-col min-h-[300px]"
            >
              <h3 className="text-2xl font-semibold mb-4 text-green-700 border-b border-green-700/50 pb-3 flex items-center gap-2">
                <Info className="w-6 h-6" /> Data Information
              </h3>
              <div className="space-y-3 flex-grow">
                <p className="text-neutral-600">
                  <strong className="text-green-700">Distances:</strong> All measured in meters from grid center
                </p>
                <p className="text-neutral-600">
                  <strong className="text-green-700">Soil Data:</strong> Available in tabs below the map
                </p>
                <p className="text-neutral-600">
                  <strong className="text-green-700">Population:</strong> Density per square kilometer
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Full Width Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-white/90 backdrop-blur-sm rounded-xl shadow-md p-8 border border-green-700/20 mb-12 relative overflow-hidden"
        >
          <div className="absolute -right-10 -top-10 w-32 h-32 bg-green-200/20 rounded-full"></div>
          <div className="absolute -left-5 -bottom-5 w-24 h-24 bg-amber-200/20 rounded-full"></div>
          <h3 className="text-2xl font-semibold mb-6 text-green-700 border-b border-green-700/50 pb-3 text-center">
            Need More Help?
          </h3>
          <div className="text-center relative z-10">
            <p className="mb-6 text-lg text-neutral-600">
              Contact our support team for additional assistance:
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <a
                href="mailto:support@geoconstruct.com"
                className="flex items-center gap-3 bg-white rounded-lg p-4 shadow-md hover:bg-green-700/10 transition-colors"
                aria-label="Email Support"
              >
                <Mail className="w-6 h-6 text-green-700" />
                <div>
                  <p className="font-semibold text-green-700">Email</p>
                  <p className="text-neutral-600">support@geoconstruct.com</p>
                </div>
              </a>
              <a
                href="tel:+15551234567"
                className="flex items-center gap-3 bg-white rounded-lg p-4 shadow-md hover:bg-green-700/10 transition-colors"
                aria-label="Phone Support"
              >
                <Phone className="w-6 h-6 text-green-700" />
                <div>
                  <p className="font-semibold text-green-700">Phone</p>
                  <p className="text-neutral-600">+1 (555) 123-4567</p>
                </div>
              </a>
              <div
                className="flex items-center gap-3 bg-white rounded-lg p-4 shadow-md"
                aria-label="Support Hours"
              >
                <Clock className="w-6 h-6 text-green-700" />
                <div>
                  <p className="font-semibold text-green-700">Hours</p>
                  <p className="text-neutral-600">Mon-Fri: 9AM-5PM</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-20 bg-white/90 backdrop-blur-sm shadow-sm py-4 px-4 sm:px-6"
      >
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p className="text-neutral-600">
            © 2025 GeoConstruct. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link to="/about-us" className="text-neutral-600 hover:text-green-700 transition-colors">
              About
            </Link>
            <Link to="/contact" className="text-neutral-600 hover:text-green-700 transition-colors">
              Contact
            </Link>
            <Link to="/services" className="text-neutral-600 hover:text-green-700 transition-colors">
              Services
            </Link>
          </div>
        </div>
      </motion.footer>
    </div>
  );
};

export default Help;