import React from "react";

const Card = ({ logo, name }) => {
  return (
    <div className="bg-[#222831] rounded-lg p-6 flex flex-col items-center justify-center h-full border border-[#76ABAE]/20 hover:border-[#76ABAE]/40 transition-colors duration-300">
      {/* Replace with actual logo component or img tag */}
      <div className="w-24 h-24 bg-[#31363F] rounded-full flex items-center justify-center mb-4">
        <span className="text-2xl text-[#76ABAE]">{logo}</span>
      </div>
      <h3 className="text-lg font-medium text-[#EEEEEE] text-center">
        {name}
      </h3>
    </div>
  );
};

export default Card;