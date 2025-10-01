import React, { useState } from "react";
import { motion } from "framer-motion";
import { EnvelopeIcon, PhoneIcon } from "@heroicons/react/24/solid";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission (replace with actual API call in production)
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1000);
  };

  return (
    <section
      id="contact"
      className="w-full min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-[#1A202C] relative overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-48 h-48 rounded-full bg-[#63B3ED] opacity-10 blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 rounded-full bg-[#63B3ED] opacity-10 blur-3xl"></div>
      </div>

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-16 lg:py-24 z-10">
        {/* Left Side - Form */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white text-center lg:text-left">
            Get in <span className="text-[#63B3ED]">Touch</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-200 opacity-90 max-w-lg mx-auto lg:mx-0 text-center lg:text-left">
            We're here to help you bring your construction projects to life. Fill out the form below, and our team will respond promptly.
          </p>
          <form onSubmit={handleSubmit} className="space-y-4 max-w-lg mx-auto lg:mx-0">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-200">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="mt-1 p-3 w-full bg-white border border-gray-300 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#63B3ED] text-sm"
                placeholder="Your Name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-200">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="mt-1 p-3 w-full bg-white border border-gray-300 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#63B3ED] text-sm"
                placeholder="Your Email"
              />
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-200">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="mt-1 p-3 w-full bg-white border border-gray-300 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#63B3ED] text-sm"
                placeholder="Subject"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-200">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="4"
                className="mt-1 p-3 w-full bg-white border border-gray-300 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#63B3ED] text-sm"
                placeholder="Your Message"
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full px-8 py-3 bg-[#63B3ED] text-white font-medium rounded-md hover:bg-[#4299E1] transition-all duration-200 ${
                isSubmitting ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {isSubmitting ? "Submitting..." : "Send Message"}
            </button>
            {submitStatus === "success" && (
              <p className="text-center text-sm text-[#63B3ED]">
                Message sent successfully! We'll get back to you soon.
              </p>
            )}
          </form>
        </motion.div>

        {/* Right Side - Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6 text-center lg:text-left"
        >
          <h2 className="text-2xl sm:text-3xl font-semibold text-white">
            Contact Information
          </h2>
          <p className="text-base text-gray-200 opacity-90 max-w-lg mx-auto lg:mx-0">
            Reach out to us directly for any inquiries or to discuss your project needs.
          </p>
          <div className="flex flex-col items-center lg:items-start gap-4">
            <a
              href="tel:+916003110195"
              className="flex items-center gap-2 text-gray-200 hover:text-[#63B3ED] transition-colors text-sm"
              aria-label="Phone number: +91 6003110195"
            >
              <PhoneIcon className="h-5 w-5" />
              <span>+91 6003110195</span>
            </a>
            <a
              href="mailto:contact@geoconstruct.com"
              className="flex items-center gap-2 text-gray-200 hover:text-[#63B3ED] transition-colors text-sm"
              aria-label="Email: contact@geoconstruct.com"
            >
              <EnvelopeIcon className="h-5 w-5" />
              <span>contact@geoconstruct.com</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactUs;