import React, { useState } from "react";
import { motion } from "framer-motion";
import { Info, X } from "lucide-react"; // You can install lucide-react or use any icon lib you prefer
import Map from "./Map";

const HealthCenters = () => {
  const [showDescription, setShowDescription] = useState(true);

  return (
    <div className="min-h-screen py-20 bg-[#222831] text-[#EEEEEE] flex flex-col relative">
      {/* Animated Background Blur */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-[#76ABAE]/20 blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 rounded-full bg-[#31363F]/20 blur-3xl"></div>
      </div>

      {/* Header (Optional, you can add if needed) */}
      <header className="relative z-20 p-6 max-w-6xl mx-auto text-center">
        <h1 className="text-3xl font-bold mb-2">Health Centers of Assam</h1>
        <p className="text-sm sm:text-base text-[#76ABAE] max-w-xl mx-auto">
          Explore major health centers with interactive markers on the map below.
        </p>
      </header>

      {/* Main Content */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="flex-grow relative z-10 max-w-7xl mx-auto w-full px-4"
        style={{ height: "calc(100vh - 160px)" }}
      >
        {/* Map Container */}
        <div className="h-full w-full rounded-md overflow-hidden shadow-lg border border-[#76ABAE]/50">
          <Map />
        </div>

        {/* Description Card */}
        {showDescription && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="fixed bottom-6 left-6 right-6 max-w-2xl mx-auto p-6 bg-[#31363F]/90 backdrop-blur-md rounded-lg shadow-lg border border-[#76ABAE] z-20"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg sm:text-xl font-semibold flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-[#76ABAE]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12h.01M15 12h.01M12 12h.01M12 20c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z"
                  />
                </svg>
                Health Centers of Assam
              </h2>
              <button
                onClick={() => setShowDescription(false)}
                className="p-1 text-[#76ABAE] hover:text-[#68a0a3] transition-colors"
                aria-label="Close description"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <p className="text-sm sm:text-base leading-relaxed">
              This map displays major health centers in Assam with interactive
              markers. Click on a marker to view the center’s name. The map
              supports zooming and panning for detailed exploration.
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
            className="fixed bottom-6 left-6 p-3 bg-[#76ABAE] text-[#222831] rounded-full shadow-md hover:bg-[#68a0a3] transition-colors z-20"
            aria-label="Show description"
          >
            <Info className="w-6 h-6" />
          </motion.button>
        )}
      </motion.main>
    </div>
  );
};

export default HealthCenters;
