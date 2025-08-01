import React from 'react';
import { motion } from 'framer-motion';

const KintsugiBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Base black background */}
      <div className="absolute inset-0 bg-black" />
      
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black opacity-90" />
      
      {/* Golden Kintsugi veins */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Golden gradient for veins */}
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD700" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#FFA500" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#FF8C00" stopOpacity="0.4" />
          </linearGradient>
          
          {/* Glowing effect */}
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Main Kintsugi crack patterns */}
        <motion.path
          d="M 100 300 Q 400 200 700 300 Q 1000 400 1300 300 Q 1600 200 1800 350"
          stroke="url(#goldGradient)"
          strokeWidth="2"
          fill="none"
          filter="url(#glow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 3, ease: "easeInOut" }}
        />
        
        <motion.path
          d="M 200 600 Q 500 500 800 600 Q 1100 700 1400 600 Q 1700 500 1850 650"
          stroke="url(#goldGradient)"
          strokeWidth="1.5"
          fill="none"
          filter="url(#glow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 3.5, delay: 0.5, ease: "easeInOut" }}
        />
        
        <motion.path
          d="M 50 800 Q 350 700 650 800 Q 950 900 1250 800 Q 1550 700 1750 850"
          stroke="url(#goldGradient)"
          strokeWidth="1"
          fill="none"
          filter="url(#glow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 4, delay: 1, ease: "easeInOut" }}
        />
        
        {/* Vertical connecting veins */}
        <motion.path
          d="M 400 200 Q 420 400 400 600 Q 380 800 400 1000"
          stroke="url(#goldGradient)"
          strokeWidth="1"
          fill="none"
          filter="url(#glow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.5, delay: 1.5, ease: "easeInOut" }}
        />
        
        <motion.path
          d="M 1000 150 Q 1020 350 1000 550 Q 980 750 1000 950"
          stroke="url(#goldGradient)"
          strokeWidth="1.5"
          fill="none"
          filter="url(#glow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 3, delay: 2, ease: "easeInOut" }}
        />
        
        <motion.path
          d="M 1500 100 Q 1520 300 1500 500 Q 1480 700 1500 900"
          stroke="url(#goldGradient)"
          strokeWidth="1"
          fill="none"
          filter="url(#glow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.8, delay: 2.5, ease: "easeInOut" }}
        />
        
        {/* Smaller connecting branches */}
        <motion.path
          d="M 600 300 Q 650 350 700 300"
          stroke="url(#goldGradient)"
          strokeWidth="0.8"
          fill="none"
          filter="url(#glow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.5, delay: 3, ease: "easeInOut" }}
        />
        
        <motion.path
          d="M 1200 600 Q 1250 650 1300 600"
          stroke="url(#goldGradient)"
          strokeWidth="0.8"
          fill="none"
          filter="url(#glow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.5, delay: 3.2, ease: "easeInOut" }}
        />
        
        {/* Delicate detail veins */}
        <motion.path
          d="M 800 450 Q 825 475 850 450 Q 875 425 900 450"
          stroke="url(#goldGradient)"
          strokeWidth="0.5"
          fill="none"
          filter="url(#glow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 3.5, ease: "easeInOut" }}
        />
      </svg>
      
      {/* Floating golden particles for extra magic */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-yellow-300 rounded-full opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.6, 0.9, 0.6],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
      
      {/* Subtle texture overlay */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255, 215, 0, 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, rgba(255, 140, 0, 0.05) 0%, transparent 50%),
                           radial-gradient(circle at 50% 50%, rgba(255, 165, 0, 0.08) 0%, transparent 50%)`
        }}
      />
    </div>
  );
};

export default KintsugiBackground; 