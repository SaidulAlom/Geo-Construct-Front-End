import { useNavigate } from "react-router-dom";
import { Map, BarChart2, Globe, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const Action = () => {
  const navigate = useNavigate();

  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-[#222831] flex flex-col">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-[#76ABAE]/10 blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/3 w-80 h-80 rounded-full bg-[#31363F]/10 blur-3xl"></div>
      </div>

      {/* Main content */}
      <motion.div 
        className="flex flex-col items-center justify-center flex-grow z-10 px-4 py-12"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Header with animated icon */}
        <motion.div 
          className="text-center mb-12"
          variants={item}
        >
          <motion.div 
            className="mx-auto mb-6 flex items-center justify-center w-20 h-20 rounded-2xl bg-[#76ABAE]/20"
            whileHover={{ rotate: 10 }}
          >
            <Globe className="w-10 h-10 text-[#76ABAE]" />
          </motion.div>
          <h1 className="text-4xl font-bold text-[#EEEEEE] mb-3">
            GeoConstruct <span className="text-[#76ABAE]">Dashboard</span>
          </h1>
          <p className="text-[#EEEEEE]/80 max-w-md mx-auto">
            Advanced geological data visualization and analysis platform for comprehensive insights
          </p>
        </motion.div>

        {/* Action buttons */}
        <motion.div 
          className="flex flex-col sm:flex-row gap-6 justify-center w-full max-w-2xl"
          variants={item}
        >
          {/* Explore Map Button */}
          <motion.button
            className="flex items-center justify-between gap-4 bg-[#76ABAE] hover:bg-[#68a0a3] text-[#222831] font-medium px-8 py-5 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group w-full sm:w-auto"
            onClick={() => navigate("/select_district")}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-[#222831]/20">
                <Map className="w-6 h-6" />
              </div>
              <span className="text-lg font-semibold">Explore Map</span>
            </div>
            <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </motion.button>

          {/* Analyze Data Button */}
          <motion.button
            className="flex items-center justify-between gap-4 bg-[#31363F] hover:bg-[#3a404a] border border-[#76ABAE]/30 text-[#EEEEEE] font-medium px-8 py-5 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group w-full sm:w-auto"
            onClick={() => navigate("/select_domain")}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-[#76ABAE]/10">
                <BarChart2 className="w-6 h-6 text-[#76ABAE]" />
              </div>
              <span className="text-lg font-semibold">Analyze Data</span>
            </div>
            <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Action;
