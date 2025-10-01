import React, { useState } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Train, X, Info, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Map from "./Map";

const RailwayMap = () => {
  const [showDescription, setShowDescription] = useState(true);

  // Static data: Major railway stations in Assam
  const stations = [
    { latitude: 26.1826, longitude: 91.7511, name: "Guwahati Railway Station" },
    { latitude: 27.4719, longitude: 94.9119, name: "Dibrugarh Railway Station" },
    { latitude: 26.7529, longitude: 94.2171, name: "Jorhat Town Railway Station" },
    { latitude: 24.8333, longitude: 92.8000, name: "Silchar Railway Station" },
    { latitude: 27.2423, longitude: 94.1045, name: "Tinsukia Junction" },
  ];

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
        className="relative z-20 bg-white/90 backdrop-blur-sm shadow-sm py-20 pb-2 sm:px-6"
      >
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h1 className="text-3xl sm:text-4xl font-bold">
              Railway <span className="text-green-700">Stations</span>
            </h1>
            <TypeAnimation
              sequence={[
                "Explore Major Stations in Assam 🚂",
                1500,
                "Interactive Map Navigation 🗺️",
                1500,
                "Plan Your Construction Projects 🌍",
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
        className="flex-grow relative z-10"
      >
        {/* Map Container */}
        <div className="h-[calc(100vh-80px)] w-full">
          <Map data={stations} />
        </div>

        {/* Description Card */}
        {showDescription && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 max-w-md sm:max-w-lg p-6 bg-white/90 backdrop-blur-sm rounded-lg shadow-md border border-green-700/20 z-20"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg sm:text-xl font-semibold text-green-700 flex items-center gap-2">
                <Train className="w-5 h-5" /> Railway Stations of Assam
              </h2>
              <button
                onClick={() => setShowDescription(false)}
                className="p-1 text-green-700 hover:text-green-600 transition-colors"
                aria-label="Close Description"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm sm:text-base text-neutral-600">
              This map displays major railway stations in Assam with interactive markers. Click on a marker to view the station’s name. The map supports zooming and panning for detailed exploration.
            </p>
          </motion.div>
        )}

        {/* Reopen Button */}
        {!showDescription && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            onClick={() => setShowDescription(true)}
            className="fixed bottom-4 left-4 p-3 bg-green-700 text-white rounded-full shadow-md hover:bg-green-600 transition-colors"
            aria-label="Show Description"
          >
            <Info className="w-5 h-5" />
          </motion.button>
        )}
      </motion.div>
    </div>
  );
};

export default RailwayMap;
