import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const SelectDomain = () => {
  const navigate = useNavigate();

  const domains = [
    { name: "Population", path: "/population", description: "Demographic data and population statistics", icon: "👥" },
    { name: "Districts & Measurements", path: "/dynamic_map2", description: "Interactive district exploration with geographical measurements and search functionality", icon: "🗺️" },
    { name: "Districts & Dynamic Map", path: "/districts", description: "Comprehensive district information with interactive GeoJSON visualization", icon: "🏘️" },
    { name: "Soil Type", path: "/soil_type", description: "Soil classification and characteristics", icon: "🌱" },
    { name: "Government Health Centers", path: "/health_centers", description: "Locations of public health facilities", icon: "🏥" },
    { name: "Private Hospitals", path: "/hospitals", description: "Private healthcare facilities directory", icon: "💊" },
    { name: "Police Stations", path: "/police_stations", description: "Law enforcement locations", icon: "👮" },
    { name: "Railway Stations", path: "/railways", description: "Rail transport network points", icon: "🚂" },
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-[#31363F] text-[#EEEEEE] pt-16 sm:pt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-[#EEEEEE]"
          >
            Explore Assam Data Domains
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-lg text-[#EEEEEE]/80 max-w-3xl mx-auto"
          >
            Discover comprehensive datasets for your analysis and planning needs.
            <span className="block mt-2 text-[#76ABAE]">Select a domain to begin your exploration.</span>
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {domains.map((domain, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-[#222831] rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-[#76ABAE]/20 hover:border-[#76ABAE]/50 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#76ABAE]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 p-5 sm:p-6 h-full flex flex-col">
                <div className="text-3xl sm:text-4xl mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:text-[#76ABAE]">
                  {domain.icon}
                </div>
                <h2 className="text-xl sm:text-2xl font-semibold mb-3 text-[#EEEEEE] group-hover:text-[#76ABAE] transition-colors duration-300">
                  {domain.name}
                </h2>
                <p className="text-[#EEEEEE]/80 text-sm sm:text-base mb-6 flex-grow">
                  {domain.description}
                </p>
                <button
                  onClick={() => handleNavigation(domain.path)}
                  className="mt-auto w-full bg-[#76ABAE] text-[#222831] font-medium py-2.5 sm:py-3 px-5 sm:px-6 rounded-lg transition-all duration-300 transform hover:scale-[1.02] shadow-md hover:shadow-lg hover:bg-[#76ABAE]/90"
                  aria-label={`Explore ${domain.name}`}
                >
                  Explore {domain.name.split(' ')[0]}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 sm:mt-16 bg-[#607e8b] rounded-xl p-6 sm:p-8 border border-[#76ABAE]/20 shadow-lg relative overflow-hidden"
        >
          <div className="absolute -right-10 -top-10 w-24 sm:w-32 h-24 sm:h-32 bg-[#76ABAE]/20 rounded-full"></div>
          <div className="absolute -left-5 -bottom-5 w-20 sm:w-24 h-20 sm:h-24 bg-[#222831]/20 rounded-full"></div>
          <div className="relative z-10">
            <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-[#222831]">
              Need Guidance Selecting Data?
            </h2>
            <p className="mb-6 text-base sm:text-lg text-[#31363F] max-w-2xl">
              Our team of experts can help you identify the most relevant datasets for your specific project requirements.
            </p>
            <button
              className="bg-transparent hover:bg-[#76ABAE]/10 text-[#000000] border-2 border-[#4bb97d] px-6 sm:px-8 py-2 sm:py-3 rounded-lg transition-all duration-300 hover:shadow-lg font-medium"
              onClick={() => navigate("/contact")}
              aria-label="Contact Our Data Experts"
            >
              Contact Our Data Experts
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SelectDomain;
