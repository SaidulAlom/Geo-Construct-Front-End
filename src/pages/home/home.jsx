import React from "react";
import { motion } from "framer-motion";
import Hero from "../../components/containers/hero/hero";
import Services from "../../components/containers/service/services";
import Motive from "../../components/containers/motive/motive";
import Sample from "../../components/containers/sample/sample";
import CTA from "../../components/containers/cta/cta";
import Clients from "../../components/containers/clients/clients";

// Animation variants for the background
const backgroundVariants = {
  initial: { opacity: 0.7, scale: 1 },
  animate: {
    opacity: 1,
    scale: 1.03,
    backgroundPosition: ["0% 0%", "100% 100%"],
    transition: {
      opacity: { duration: 3, ease: "easeInOut" },
      scale: { duration: 12, yoyo: Infinity, ease: "easeInOut" },
      backgroundPosition: { duration: 15, yoyo: Infinity, ease: "linear" },
    },
  },
};

// Animation variants for dots
const dotVariants = {
  animate: (i) => ({
    opacity: i % 5 === 0 ? [0.3, 0.8, 0.3] : [0.2, 0.6, 0.2], // Sparkle effect for some dots
    scale: i % 5 === 0 ? [1, 1.5, 1] : [1, 1.3, 1], // Larger scale for sparkle
    x: [0, Math.random() * 10 - 5],
    y: [0, Math.random() * 10 - 5],
    transition: {
      opacity: { duration: 1.5 + Math.random() * 1.5, yoyo: Infinity, ease: "easeInOut" },
      scale: { duration: 1.5 + Math.random() * 1.5, yoyo: Infinity, ease: "easeInOut" },
      x: { duration: 4 + Math.random() * 2, yoyo: Infinity, ease: "easeInOut" },
      y: { duration: 4 + Math.random() * 2, yoyo: Infinity, ease: "easeInOut" },
    },
  }),
};

// Animation variants for lines
const lineVariants = {
  animate: (i) => ({
    opacity: [0.1, 0.5, 0.1],
    strokeWidth: [0.3, 0.5, 0.3],
    transition: {
      opacity: { duration: 2 + Math.random() * 2, yoyo: Infinity, ease: "easeInOut" },
      strokeWidth: { duration: 2 + Math.random() * 2, yoyo: Infinity, ease: "easeInOut" },
    },
  }),
};

// Animation variants for line circles
const circleVariants = {
  animate: (i) => ({
    opacity: [0.1, 0.4, 0.1],
    rotate: [0, 360],
    scale: [1, 1.1, 1],
    transition: {
      opacity: { duration: 3 + Math.random() * 2, yoyo: Infinity, ease: "easeInOut" },
      rotate: { duration: 20 + Math.random() * 10, repeat: Infinity, ease: "linear" },
      scale: { duration: 4 + Math.random() * 2, yoyo: Infinity, ease: "easeInOut" },
    },
  }),
};

// Generate dots with a map-like distribution and connect nearby dots
const Dot = ({ index, positions }) => {
  const colors = ["#000000", "#222222"];
  const pos = positions[index];

  // Connect to nearby dots (within a distance threshold)
  const connections = positions
    .map((p, i) => ({ pos: p, index: i }))
    .filter(
      (p) =>
        p.index > index &&
        Math.hypot(
          parseFloat(pos.x) - parseFloat(p.pos.x),
          parseFloat(pos.y) - parseFloat(p.pos.y)
        ) < 12 // Tighter threshold for denser network
    )
    .slice(0, 3); // Up to 3 connections for richer network

  return (
    <>
      <motion.circle
        cx={pos.x}
        cy={pos.y}
        r={2} // Smaller radius for intricate appearance
        fill={index % 5 === 0 ? "#222222" : colors[Math.floor(Math.random() * colors.length)]} // Dark gray for sparkle
        fillOpacity={index % 5 === 0 ? 0.4 : 0.3} // Higher opacity for sparkle dots
        filter={index % 5 === 0 ? "url(#glow)" : undefined} // Glow for some dots
        custom={index}
        variants={dotVariants}
        initial={{ opacity: 0, scale: 0.5 }}
        animate="animate"
      />
      {connections.map((conn, i) => (
        <motion.line
          key={`${index}-${conn.index}`}
          x1={pos.x}
          y1={pos.y}
          x2={conn.pos.x}
          y2={conn.pos.y}
          stroke="#222222"
          strokeOpacity={0.3}
          variants={lineVariants}
          custom={i}
          initial={{ opacity: 0 }}
          animate="animate"
        />
      ))}
    </>
  );
};

// Generate animated line circles
const LineCircle = ({ index }) => {
  return (
    <motion.circle
      cx={`${Math.random() * 80 + 10}%`} // Avoid edges
      cy={`${Math.random() * 80 + 10}%`}
      r={Math.random() * 20 + 10} // Radius between 10-30
      fill="none"
      stroke="#222222"
      strokeWidth={0.5}
      strokeOpacity={0.3}
      custom={index}
      variants={circleVariants}
      initial={{ opacity: 0, scale: 0.8 }}
      animate="animate"
    />
  );
};

const Home = () => {
  // Generate positions with a map-like distribution (cylindrical projection approximation)
  const positions = [...Array(50)].map(() => {
    const lon = Math.random() * 360 - 180; // Longitude: -180 to 180
    const lat = Math.random() * 140 - 70; // Latitude: -70 to 70 for map focus
    // Simple cylindrical projection for 2D map effect
    const x = ((lon + 180) / 360) * 100; // Map longitude to 0-100%
    const y = ((70 - lat) / 140) * 100; // Map latitude to 0-100%
    return { x: `${x}%`, y: `${y}%` };
  });

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Animated Gradient Background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-[#000000] to-[#222222]"
        variants={backgroundVariants}
        initial="initial"
        animate="animate"
        style={{
          backgroundSize: "200% 200%", // For smooth gradient animation
        }}
      >
        {/* Texture Overlay */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-15" />
      </motion.div>

      {/* Animated Dots, Lines, and Line Circles Layer */}
      <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 5 }}>
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {positions.map((_, i) => (
          <Dot key={i} index={i} positions={positions} />
        ))}
        {[...Array(10)].map((_, i) => (
          <LineCircle key={`circle-${i}`} index={i} />
        ))}
      </svg>

      {/* Main Content */}
      <main className="relative z-10">
        <Hero />
        <Services />
        <Motive />
        <Sample />
        <CTA />
        <Clients />
      </main>
    </div>
  );
};

export default Home;