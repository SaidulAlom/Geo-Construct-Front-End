import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="w-full min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16 bg-[#1A202C] relative overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-48 h-48 rounded-full bg-[#63B3ED] opacity-10 blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 rounded-full bg-[#63B3ED] opacity-10 blur-3xl"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-4xl w-full bg-[#2D3748] p-8 sm:p-10 rounded-xl shadow-2xl text-center border border-[#63B3ED]/20 z-10"
      >
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
        >
          About <span className="text-[#63B3ED]">Geo-Construct</span>
        </motion.h2>
        <div className="mt-4 h-1 w-32 bg-[#63B3ED] mx-auto"></div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="text-gray-200 text-lg leading-relaxed mb-4"
        >
          <strong>Geo-Construct</strong> is a cutting-edge platform built to revolutionize construction site planning and infrastructure development. We provide location-based insights, environmental data, and advanced tools to ensure that every construction project is planned with precision, sustainability, and efficiency.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="text-gray-200 text-lg leading-relaxed mb-4"
        >
          Our mission is to empower stakeholders with the knowledge and resources they need to build smarter, greener, and more resilient structures. From environmental analysis to demographic mapping, <strong>Geo-Construct</strong> integrates technology and expertise to support the infrastructure of tomorrow.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="text-gray-200 text-lg leading-relaxed mb-4"
        >
          Join us in shaping a smarter, more sustainable future—one project at a time.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="mt-8"
        >
          <a
            href="/contact"
            className="inline-block px-8 py-3 border-2 border-[#63B3ED] text-[#63B3ED] hover:bg-[#63B3ED] hover:text-white font-medium rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#63B3ED] focus:ring-offset-2 focus:ring-offset-[#2D3748]"
            aria-label="Get in Touch"
          >
            Get in Touch
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;