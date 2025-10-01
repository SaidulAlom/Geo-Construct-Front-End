import React from 'react';

const Card = ({ heading, description, icon }) => {
  return (
    <div className="bg-[#31363F] text-[#EEEEEE] p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2 text-[#76ABAE]">{heading}</h3>
      <p className="text-sm">{description}</p>
    </div>
  );
};

export default Card;
