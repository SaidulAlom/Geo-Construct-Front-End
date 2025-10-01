import React from "react";
import { motion } from "framer-motion";

const Card = ({ title, list, logo, name, className }) => {
  return (
    <motion.div
      className={`flex flex-col items-center text-center border border-[#76ABAE]/20 rounded-xl overflow-hidden ${className}`}
      whileHover={{ y: -5, boxShadow: "0 10px 20px rgba(0, 0, 0, 0.3)", transition: { duration: 0.3 } }}
    >
      <div className="w-full h-full flex flex-col items-center justify-between p-6">
        {logo && (
          <div className="text-4xl mb-4 text-[#76ABAE]">{logo}</div>
        )}
        {title && (
          <h3 className="text-xl md:text-2xl font-bold text-[#EEEEEE] mb-4 tracking-tight">
            {title}
          </h3>
        )}
        {name && (
          <h3 className="text-base md:text-lg font-bold text-[#EEEEEE] mb-4 tracking-tight">
            {name}
          </h3>
        )}
        {list && (
          <ul className="text-[#EEEEEE] opacity-90 text-sm md:text-base space-y-3 w-full">
            {list.split(",").map((item, index) => (
              <li key={index} className="flex items-start gap-3 text-left">
                <svg
                  className="h-5 w-5 text-[#76ABAE] flex-shrink-0 mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>{item.trim()}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  );
};

export default Card;