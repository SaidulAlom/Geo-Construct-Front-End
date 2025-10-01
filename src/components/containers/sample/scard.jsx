import React from "react";

const Card = ({ title, content, icon }) => {
  return (
    <div className="bg-[#31363F] rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-[#76ABAE]/20 h-full">
      <div className="p-6 flex flex-col h-full">
        <div className="text-4xl mb-4 text-center text-[#76ABAE]">
          {icon}
        </div>
        <h3 className="text-xl font-semibold text-center text-[#EEEEEE] mb-3">
          {title}
        </h3>
        <p className="text-[#EEEEEE]/80 text-center mb-6 flex-grow">
          {content}
        </p>
      </div>
    </div>
  );
};

export default Card;