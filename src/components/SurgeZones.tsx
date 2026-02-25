
import React from 'react';
import { motion } from 'framer-motion';

interface SurgeZoneProps {
  x: string;
  y: string;
  multiplier: string;
  color: 'yellow' | 'orange' | 'red';
  size?: number;
  delay?: number;
}

const SurgeZone: React.FC<SurgeZoneProps> = ({ x, y, multiplier, color, size = 54, delay = 0 }) => {
  const colors = {
    yellow: {
      bg: 'rgba(255, 209, 0, 0.45)',
      border: 'rgba(255, 209, 0, 0.7)',
      text: '#FFFFFF'
    },
    orange: {
      bg: 'rgba(255, 94, 30, 0.55)',
      border: 'rgba(255, 94, 30, 0.8)',
      text: '#FFFFFF'
    },
    red: {
      bg: 'rgba(255, 0, 0, 0.6)',
      border: 'rgba(255, 0, 0, 0.9)',
      text: '#FFFFFF'
    }
  };

  const selectedColor = colors[color];

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ 
        type: "spring", 
        stiffness: 120, 
        damping: 18, 
        delay: delay 
      }}
      style={{ 
        position: 'absolute', 
        left: x, 
        top: y, 
        width: size, 
        height: size, 
        zIndex: 5,
        pointerEvents: 'none'
      }}
    >
      <div className="relative w-full h-full flex items-center justify-center">
        {/* Hexagon Shape using SVG */}
        <svg 
          viewBox="0 0 100 100" 
          className="absolute inset-0 w-full h-full"
        >
          <polygon
            points="50,5 95,25 95,75 50,95 5,75 5,25"
            fill={selectedColor.bg}
            stroke={selectedColor.border}
            strokeWidth="1.5"
          />
        </svg>
        
        {/* Multiplier Text */}
        <span 
          className="relative z-10 font-[1000] text-[13px] tracking-tighter"
          style={{ 
            color: selectedColor.text,
            textShadow: '0 1px 4px rgba(0,0,0,0.6)',
            fontFamily: "'Didi Sans', 'Inter', sans-serif"
          }}
        >
          {multiplier}
        </span>

        {/* Pulsing Effect */}
        <motion.div
          animate={{ 
            scale: [1, 1.05, 1],
            opacity: [0.4, 0.2, 0.4]
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute inset-0"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <polygon
              points="50,5 95,25 95,75 50,95 5,75 5,25"
              fill={selectedColor.bg}
            />
          </svg>
        </motion.div>
      </div>
    </motion.div>
  );
};

const SurgeZones: React.FC = () => {
  // Define a more dense grid of surge zones, avoiding the far edges (likely ocean/empty areas)
  const zones: SurgeZoneProps[] = [
    // Main Hotspot (Center)
    { x: '48%', y: '40%', multiplier: '1.5x', color: 'orange', delay: 0.1 },
    { x: '52%', y: '43%', multiplier: '1.3x', color: 'yellow', delay: 0.2 },
    { x: '44%', y: '43%', multiplier: '1.2x', color: 'yellow', delay: 0.3 },
    { x: '52%', y: '37%', multiplier: '1.2x', color: 'yellow', delay: 0.5 },
    
    // High Demand Area (Top Center-Right)
    { x: '60%', y: '28%', multiplier: '1.8x', color: 'orange', delay: 0.6 },
    { x: '64%', y: '25%', multiplier: '2.2x', color: 'red', delay: 0.7, size: 62 },
    { x: '68%', y: '28%', multiplier: '1.9x', color: 'orange', delay: 0.8 },
    { x: '64%', y: '31%', multiplier: '1.7x', color: 'orange', delay: 0.9 },
    { x: '60%', y: '22%', multiplier: '1.5x', color: 'yellow', delay: 1.0 },

    // Secondary Area (Bottom Left-Center)
    { x: '35%', y: '55%', multiplier: '1.3x', color: 'yellow', delay: 1.1 },
    { x: '39%', y: '58%', multiplier: '1.5x', color: 'orange', delay: 1.2 },
    { x: '31%', y: '58%', multiplier: '1.2x', color: 'yellow', delay: 1.3 },
    { x: '35%', y: '61%', multiplier: '1.4x', color: 'orange', delay: 1.4 },

    // Top Left Cluster
    { x: '25%', y: '25%', multiplier: '1.4x', color: 'yellow', delay: 1.5 },
    { x: '29%', y: '22%', multiplier: '1.6x', color: 'orange', delay: 1.6 },
    { x: '21%', y: '28%', multiplier: '1.3x', color: 'yellow', delay: 1.7 },

    // New zones for density (more central)
    { x: '40%', y: '30%', multiplier: '1.1x', color: 'yellow', delay: 1.8 },
    { x: '45%', y: '15%', multiplier: '1.4x', color: 'orange', delay: 2.0 },
    { x: '55%', y: '18%', multiplier: '1.3x', color: 'yellow', delay: 2.1 },
    { x: '40%', y: '70%', multiplier: '1.5x', color: 'orange', delay: 2.2 },
    { x: '50%', y: '65%', multiplier: '1.2x', color: 'yellow', delay: 2.3 },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-[6]">
      {zones.map((zone, index) => (
        <SurgeZone key={index} {...zone} />
      ))}
    </div>
  );
};

export default SurgeZones;
