import React from "react";

const Button = ({ 
  children, 
  onClick, 
  className = "",
  variant = "primary", // primary, secondary, outline
  size = "medium", // small, medium, large
  disabled = false,
  type = "button",
  fullWidth = false
}) => {
  // Base styles
  const baseStyles = "rounded-lg font-medium transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#76ABAE]";
  
  // Variant styles
  const variantStyles = {
    primary: "bg-[#76ABAE] hover:bg-[#5d8c9e] text-[#EEEEEE]",
    secondary: "bg-[#31363F] hover:bg-[#3a404a] text-[#EEEEEE]",
    outline: "bg-transparent border border-[#76ABAE] text-[#76ABAE] hover:bg-[#76ABAE]/10"
  };
  
  // Size styles
  const sizeStyles = {
    small: "px-3 py-1 text-sm",
    medium: "px-4 py-2 text-base",
    large: "px-6 py-3 text-lg"
  };
  
  // Disabled styles
  const disabledStyles = "opacity-50 cursor-not-allowed";
  
  // Full width
  const widthStyles = fullWidth ? "w-full" : "";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${baseStyles}
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${disabled ? disabledStyles : ""}
        ${widthStyles}
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;