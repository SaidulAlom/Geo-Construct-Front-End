import React from "react";
import { useNavigate } from "react-router-dom";
import { FiMap } from "react-icons/fi";

const MainPage = () => {
  const navigate = useNavigate();

  const feature = {
    title: "District Selection",
    description: "Select districts and view their characteristics",
    icon: <FiMap className="text-4xl text-[#76ABAE]" />,
    path: "/select_district",
    color: "from-[#76ABAE]/10 to-[#76ABAE]/5"
  };

  return (
    <div className="min-h-screen bg-[#222831] text-[#EEEEEE] flex flex-col items-center justify-center px-4">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-[#76ABAE]">
          GeoConstruct
        </h1>
        <p className="text-lg md:text-xl text-[#EEEEEE]/80 max-w-xl mx-auto">
          Advanced construction suitability analysis platform
        </p>
      </div>

      {/* Single Feature Card */}
      <div 
        onClick={() => navigate(feature.path)}
        className={`bg-gradient-to-br ${feature.color} rounded-xl p-6 border border-[#76ABAE]/20 cursor-pointer hover:border-[#76ABAE]/40 hover:shadow-lg transition-all duration-300 w-72 md:w-80 flex flex-col items-center text-center`}
      >
        <div className="mb-4">
          {feature.icon}
        </div>
        <h3 className="text-xl font-bold mb-2 text-[#EEEEEE]">{feature.title}</h3>
        <p className="text-[#EEEEEE]/70 mb-4 text-sm">{feature.description}</p>
        <button className="mt-auto w-full bg-[#76ABAE] hover:bg-[#76ABAE]/90 text-[#222831] font-medium py-2 px-4 rounded-lg transition-colors duration-300">
          Explore
        </button>
      </div>
    </div>
  );
};

export default MainPage;
