import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, ChevronRight, Layers, Search } from "lucide-react";

const DistrictSelection = () => {
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const districts = [
    { name: "Baksa", path: "/baksa", description: "BTC district known for Manas National Park" },
    { name: "Barpeta", path: "/barpeta", description: "Famous for Barpeta Satra and rich cultural heritage" },
    { name: "Biswanath", path: "/biswanath", description: "Home to the ancient Biswanath Ghat" },
    { name: "Bongaigaon", path: "/bongaigaon", description: "Industrial hub with beautiful landscapes" },
    { name: "Cachar", path: "/cachar", description: "Southern district with Silchar as its headquarters" },
    { name: "Charaideo", path: "/charaideo", description: "Known for the sacred burial mounds of Ahom kings" },
    { name: "Chirang", path: "/chirang", description: "BTC district with diverse ethnic communities" },
    { name: "Darrang", path: "/darrang", description: "Agricultural district with historical significance" },
    { name: "Dhemaji", path: "/dhemaji", description: "Flood-prone district with unique folk culture" },
    { name: "Dhubri", path: "/dhubri", description: "Westernmost district bordering Bangladesh" },
    { name: "Dibrugarh", path: "/dibrugarh", description: "Tea city of India with oil and gas industries" },
    { name: "Dima Hasao", path: "/dima_hasao", description: "Hill district with stunning natural beauty" },
    { name: "Goalpara", path: "/goalpara", description: "Known for Sri Surya Pahar and ancient temples" },
    { name: "Golaghat", path: "/golaghat", description: "Home to Kaziranga National Park's western range" },
    { name: "Hailakandi", path: "/hailakandi", description: "Southern district with diverse communities" },
    { name: "Hojai", path: "/hojai", description: "Newly created district with agricultural importance" },
    { name: "Jorhat", path: "/jorhat", description: "Cultural capital of Assam with tea research center" },
    { name: "Kamrup Metropolitan", path: "/kamrup_metro", description: "Contains Guwahati, the largest city in Northeast India" },
    { name: "Kamrup Rural", path: "/kamrup_rural", description: "Historic region with ancient temples" },
    { name: "Karbi Anglong", path: "/karbi_anglong", description: "Largest district with rich tribal culture" },
    { name: "Karimganj", path: "/karimganj", description: "Southern border district with riverine geography" },
    { name: "Kokrajhar", path: "/kokrajhar", description: "BTC headquarters with diverse ethnic groups" },
    { name: "Lakhimpur", path: "/lakhimpur", description: "Easternmost district with tea gardens and oil fields" },
    { name: "Majuli", path: "/majuli", description: "World's largest river island and Vaishnavite cultural center" },
    { name: "Morigaon", path: "/morigaon", description: "Agricultural district with historic monuments" },
    { name: "Nagaon", path: "/nagaon", description: "Central Assam district with rich biodiversity" },
    { name: "Nalbari", path: "/nalbari", description: "Known for traditional crafts and cultural heritage" },
    { name: "Sivasagar", path: "/sivasagar", description: "Historic Ahom capital with ancient monuments" },
    { name: "Sonitpur", path: "/sonitpur", description: "Home to Nameri National Park and tea gardens" },
    { name: "South Salmara-Mankachar", path: "/south_salmara_mankachar", description: "Riverine district bordering Bangladesh" },
    { name: "Tinsukia", path: "/tinsukia", description: "Commercial hub with oil refineries and wildlife parks" },
    { name: "Udalguri", path: "/udalguri", description: "BTC district with beautiful wildlife sanctuaries" },
    { name: "West Karbi Anglong", path: "/west_karbi_anglong", description: "Hill district with rich flora and fauna" },
    { name: "Tamulpur", path: "/tamulpur", description: "Newly created district in BTC region" },
    { name: "Bajali", path: "/bajali", description: "Newly carved out district from Barpeta" },
    { name: "Charaideo", path: "/charaideo", description: "Newest district with historical significance" }
  ];

  const filteredDistricts = districts.filter(district =>
    district.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleViewDistrict = (path) => {
    if (path) {
      window.open(path, "_blank", "noopener,noreferrer");
    }
  };

  const selectedDistrictData = districts.find(district => district.path === selectedDistrict);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#222831] to-[#1a1e24] text-[#EEEEEE] pt-20 pb-12 px-4">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-[#76ABAE]/10 blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 rounded-full bg-[#31363F]/10 blur-3xl"></div>
      </div>

      <motion.div 
        className="container mx-auto max-w-6xl relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-[#76ABAE]/10 mb-4">
            <MapPin className="w-8 h-8 text-[#76ABAE]" strokeWidth={1.5} />
          </div>
          <h1 className="text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-[#76ABAE] to-[#EEEEEE]">
            Assam District Explorer
          </h1>
          <p className="text-lg text-[#EEEEEE]/80 max-w-2xl mx-auto">
            Explore all 34 districts of Assam with detailed construction and geological data
          </p>
        </motion.div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* District selection card */}
          <motion.div 
            className="bg-[#31363F]/80 backdrop-blur-sm rounded-xl shadow-2xl border border-[#76ABAE]/20 p-6"
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2 text-[#76ABAE]">
              <Layers className="w-6 h-6" />
              Select District
            </h2>
            
            <div className="relative mb-6">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-[#76ABAE]" />
              </div>
              <input
                type="text"
                placeholder="Search districts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 p-3 rounded-lg bg-[#222831] border border-[#76ABAE]/30 text-[#EEEEEE] focus:outline-none focus:ring-2 focus:ring-[#76ABAE] transition-all"
              />
            </div>

            <div className="max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {filteredDistricts.map((district) => (
                <motion.div
                  key={district.path}
                  className={`p-3 mb-2 rounded-lg cursor-pointer transition-all ${selectedDistrict === district.path ? 'bg-[#76ABAE]/20 border border-[#76ABAE]' : 'bg-[#222831]/50 hover:bg-[#222831]/70 border border-transparent'}`}
                  onClick={() => setSelectedDistrict(district.path)}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{district.name}</span>
                    <ChevronRight className="w-4 h-4 text-[#76ABAE]" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* District information */}
          <div className="lg:col-span-2">
            {selectedDistrict ? (
              <motion.div 
                className="h-full bg-[#31363F]/80 backdrop-blur-sm rounded-xl shadow-2xl border border-[#76ABAE]/20 overflow-hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="p-3 rounded-xl bg-[#76ABAE]/10">
                      <MapPin className="w-6 h-6 text-[#76ABAE]" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-semibold text-[#EEEEEE]">
                        {selectedDistrictData?.name} District
                      </h2>
                      <p className="text-[#EEEEEE]/80">{selectedDistrictData?.description}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-[#222831]/50 rounded-xl p-5 border border-[#76ABAE]/20">
                      <h3 className="font-medium text-lg mb-3 text-[#76ABAE]">
                        Geological Features
                      </h3>
                      <ul className="space-y-3">
                        {[
                          "Soil composition analysis",
                          "Landslide risk assessment",
                          "Flood zone mapping",
                          "Mineral resources"
                        ].map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-[#EEEEEE]/90">
                            <ChevronRight className="w-4 h-4 mt-0.5 text-[#76ABAE] flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-[#222831]/50 rounded-xl p-5 border border-[#76ABAE]/20">
                      <h3 className="font-medium text-lg mb-3 text-[#76ABAE]">
                        Construction Data
                      </h3>
                      <ul className="space-y-3">
                        {[
                          "Building regulations",
                          "Infrastructure projects",
                          "Land use patterns",
                          "Transport networks"
                        ].map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-[#EEEEEE]/90">
                            <ChevronRight className="w-4 h-4 mt-0.5 text-[#76ABAE] flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <motion.button
                      onClick={() => handleViewDistrict(selectedDistrict)}
                      className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-[#76ABAE] to-[#5d8c9e] hover:from-[#5d8c9e] hover:to-[#76ABAE] text-[#222831] font-medium py-3 px-4 rounded-lg transition-all duration-300 group"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Open in New Tab
                      <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                className="h-full flex flex-col items-center justify-center bg-[#31363F]/80 backdrop-blur-sm rounded-xl shadow-2xl border border-[#76ABAE]/20 p-12 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="p-4 rounded-full bg-[#76ABAE]/10 mb-4">
                  <MapPin className="w-8 h-8 text-[#76ABAE]" />
                </div>
                <h3 className="text-xl font-medium mb-2 text-[#EEEEEE]">
                  Select a District
                </h3>
                <p className="text-[#EEEEEE]/60 max-w-md">
                  Choose from any of Assam's 33 districts to view detailed geological and construction information.
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #31363F;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #76ABAE;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

export default DistrictSelection;