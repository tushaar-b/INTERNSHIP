import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const teamRow1 = [
  { src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&crop=face', size: 'avatar-md' },
  { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face', size: 'avatar-lg' },
  { src: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face', size: 'avatar-xl' },
  { src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face', size: 'avatar-lg' },
  { src: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop&crop=face', size: 'avatar-xl' },
  { src: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=300&fit=crop&crop=face', size: 'avatar-md' },
];

const teamRow2 = [
  { src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop&crop=face', size: 'avatar-lg' },
  { src: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&h=300&fit=crop&crop=face', size: 'avatar-md' },
  { src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&h=300&fit=crop&crop=face', size: 'avatar-xl' },
  { src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&crop=face', size: 'avatar-lg' },
  { src: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=300&h=300&fit=crop&crop=face', size: 'avatar-md' },
];

const Hero = () => {
  return (
    <section className="hero container" id="home">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="hero-title">
          The <span className="underline-yellow">thinkers</span> and{' '}
          doers were <span className="pill-pink">changing</span>{' '}
          the <span className="pill-green">status</span> Quo with
        </h1>

        <p className="hero-subtitle">
          We are a team of strategists, designers communicators, researchers. Together,
          we believe that progress only happens when you refuse to play things safe.
        </p>
      </motion.div>

      {/* Decorative wavy lines */}
      <div className="hero-decorative hero-wave-left">
        <svg viewBox="0 0 200 500" fill="none">
          <motion.path
            d="M180,0 C180,80 20,120 20,200 C20,280 180,320 180,400 C180,480 20,500 20,500"
            stroke="#e8594d"
            strokeWidth="3"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          <motion.path
            d="M120,50 C120,150 40,180 40,280 C40,380 120,400 120,500"
            stroke="#111"
            strokeWidth="6"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut", delay: 0.3 }}
          />
        </svg>
      </div>

      {/* Purple pac-man shape */}
      <motion.div
        className="hero-decorative hero-purple-shape"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <svg width="100" height="100" viewBox="0 0 100 100">
          <path d="M50,50 L50,0 A50,50 0 1,1 3,65 Z" fill="#7b6aab" />
        </svg>
      </motion.div>

      {/* Team Member Collage */}
      <div className="hero-team-grid">
        <motion.div
          className="hero-team-row"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {teamRow1.map((member, i) => (
            <motion.div
              key={`r1-${i}`}
              className={`hero-team-avatar ${member.size}`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 15,
                delay: 0.4 + i * 0.1,
              }}
            >
              <img src={member.src} alt="Team member" loading="lazy" />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="hero-team-row"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {teamRow2.map((member, i) => (
            <motion.div
              key={`r2-${i}`}
              className={`hero-team-avatar ${member.size}`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 15,
                delay: 0.7 + i * 0.1,
              }}
            >
              <img src={member.src} alt="Team member" loading="lazy" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
