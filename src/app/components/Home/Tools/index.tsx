'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaFigma,
  FaGithub,
  FaStripe,
  FaGoogle,
  FaCode,
  FaEnvelope,
  FaTools,
} from 'react-icons/fa';
import { SiNextdotjs, SiTailwindcss, SiTypescript, SiMongodb, SiMysql, SiBootstrap, SiExpress, SiShopify, SiAdobe, SiCanva, SiFramer } from 'react-icons/si';

/**
 * ToolCard Component
 * Individual tool/tech card with hover animations
 */
interface ToolCardProps {
  name: string;
  icon: React.ReactNode;
}

const ToolCard: React.FC<ToolCardProps> = ({ name, icon }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex-shrink-0"
    >
      {/* Card Container */}
      <div
        className={`
          relative h-28 w-28 rounded-2xl bg-white border border-gray-100 
          dark:border-gray-700 dark:bg-slate-900 flex flex-col items-center 
          justify-center px-3 transition-all duration-300 
          ${isHovered ? 'border-blue-500 shadow-lg shadow-blue-500/20 -translate-y-2' : ''}
        `}
      >
        {/* Icon Container */}
        <div
          className={`
            text-3xl text-blue-600 dark:text-blue-400 mb-2 transition-transform duration-300
            ${isHovered ? 'scale-110 rotate-6' : ''}
          `}
        >
          {icon}
        </div>

        {/* Tool Name */}
        <p className="text-xs font-semibold text-darkblue dark:text-white text-center leading-tight line-clamp-2 select-none">
          {name}
        </p>
      </div>
    </div>
  );
};

/**
 * InfiniteScroll Component
 * Creates an infinite scrolling row effect with seamless looping
 * Independent pause on hover using CSS animations
 */
interface InfiniteScrollProps {
  tools: Array<{ name: string; icon: React.ReactNode }>;
  direction: 'left' | 'right';
  speed?: number;
}

const InfiniteScroll: React.FC<InfiniteScrollProps> = ({ tools, direction, speed = 25 }) => {
  // Calculate total width based on item width (112px) + gap (24px) = 136px
  const itemWidth = 136;
  const contentWidth = tools.length * itemWidth;

  const repetitions = 3;
  const duration = contentWidth / speed;
  const animationName = direction === 'left' ? 'scroll-left' : 'scroll-right';

  return (
    <div className="group relative w-full overflow-hidden py-4">
      {/* Gradient Masks for fading edges */}
      <div className="absolute left-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-r from-secondary dark:from-darklight to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-l from-secondary dark:from-darklight to-transparent pointer-events-none" />

      {/* Define keyframes explicitely */}
      <style>{`
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-${contentWidth}px); }
        }
        @keyframes scroll-right {
          0% { transform: translateX(-${contentWidth}px); }
          100% { transform: translateX(0); }
        }
        /* Force pause on hover using a specific class interaction */
        .group:hover .animate-scroll-content {
          animation-play-state: paused !important;
        }
      `}</style>

      <div
        className="flex gap-6 w-max animate-scroll-content"
        style={{
          animation: `${animationName} ${duration}s linear infinite`,
        }}
      >
        {/* Render repeated sets of tools */}
        {Array.from({ length: repetitions }).map((_, setIndex) => (
          <React.Fragment key={setIndex}>
            {tools.map((tool, index) => (
              <ToolCard key={`${setIndex}-${index}`} name={tool.name} icon={tool.icon} />
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

/**
 * ToolsSection Component
 * Premium tech stack section with continuous marquee
 */
const ToolsSection: React.FC = () => {
  // All tools array
  const allTools = [
    { name: 'HTML5', icon: <FaHtml5 /> },
    { name: 'CSS3', icon: <FaCss3Alt /> },
    { name: 'JavaScript', icon: <FaJs /> },
    { name: 'React.js', icon: <FaReact /> },
    { name: 'Next.js', icon: <SiNextdotjs /> },
    { name: 'Bootstrap', icon: <SiBootstrap /> },
    { name: 'Tailwind CSS', icon: <SiTailwindcss /> },
    { name: 'TypeScript', icon: <SiTypescript /> },
    { name: 'Node.js', icon: <FaNodeJs /> },
    { name: 'Express.js', icon: <SiExpress /> },
    { name: 'MongoDB', icon: <SiMongodb /> },
    { name: 'MySQL', icon: <SiMysql /> },
    { name: 'Git', icon: <FaGitAlt /> },
    { name: 'GitHub', icon: <FaGithub /> },
    { name: 'VS Code', icon: <FaJs /> }, // Using FaJs as placeholder for VS Code if specific icon unavailable or stick to existing
    { name: 'Shopify', icon: <SiShopify /> },
    { name: 'Shopify Liquid', icon: <SiShopify /> },
    { name: 'Stripe', icon: <FaStripe /> },
    { name: 'PayPal', icon: <FaStripe /> }, // Using FaStripe as placeholder or generic
    { name: 'Figma', icon: <FaFigma /> },
    { name: 'Adobe XD', icon: <SiAdobe /> },
    { name: 'Canva', icon: <SiCanva /> },
    { name: 'Framer', icon: <SiFramer /> },
    { name: 'Material UI', icon: <FaReact /> }, // React icon for MUI
    { name: 'Playwright', icon: <FaCode /> },
    { name: 'Selenium', icon: <FaCode /> },
    { name: 'Cypress', icon: <FaCode /> },
    { name: 'Postman', icon: <FaEnvelope /> },
    { name: 'Meta Ads', icon: <FaGoogle /> },
    { name: 'Google Analytics', icon: <FaGoogle /> },
    { name: 'Google Ads', icon: <FaGoogle /> },
    { name: 'Chrome DevTools', icon: <FaTools /> },
  ];

  // Split tools into two rows - exactly 16 in each row (32 total tools)
  const midpoint = Math.floor(allTools.length / 2);
  const row1Tools = allTools.slice(0, midpoint);
  const row2Tools = allTools.slice(midpoint);

  return (
    <section
      className="py-20 bg-secondary dark:bg-darklight overflow-hidden"
    >
      <div className="container-fluid px-0">
        {/* Section Header */}
        <div className="container text-center mb-20 max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block mb-4 px-4 py-1 rounded-full bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700"
          >
            <span className="text-blue-600 dark:text-blue-400 text-sm font-bold tracking-wide uppercase">
              Our Toolkit
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-darkblue dark:text-white mb-6 leading-tight"
          >
            Tools & Technologies
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg font-normal text-gray-700 dark:text-gray-200 leading-relaxed max-w-3xl mx-auto"
          >
            Technologies and tools we use to build modern digital experiences
          </motion.p>
        </div>

        {/* Scrolling Rows */}
        <div className="space-y-10">
          {/* Row 1 - Left to Right */}
          {/* Moving L->R means elements travel towards Right. CSS x moves from -width to 0 */}
          <div>
            <InfiniteScroll
              tools={row1Tools}
              direction="left"
              speed={35}
            />
          </div>

          {/* Row 2 - Right to Left */}
          <div>
            <InfiniteScroll
              tools={row2Tools}
              direction="right"
              speed={35}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;
