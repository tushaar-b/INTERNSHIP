import React from 'react';
import { motion } from 'framer-motion';
import './Newsletter.css';

const Newsletter = () => {
  return (
    <section className="newsletter-section">
      {/* Decorative arrows */}
      <div className="newsletter-decorative newsletter-arrows">
        <svg width="120" height="80" viewBox="0 0 120 80" fill="none">
          <motion.path
            d="M20,10 C40,10 50,40 60,60 M60,60 L55,50 M60,60 L50,58"
            stroke="#e8594d"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          />
          <motion.path
            d="M70,5 C85,5 95,35 100,55 M100,55 L95,45 M100,55 L90,53"
            stroke="#e8594d"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
          />
        </svg>
      </div>

      {/* Purple pac-man decoration */}
      <motion.div
        className="newsletter-decorative newsletter-purple"
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <svg width="120" height="120" viewBox="0 0 120 120">
          <path d="M60,60 L60,0 A60,60 0 1,1 4,78 Z" fill="#7b6aab" />
        </svg>
      </motion.div>

      <motion.div
        className="newsletter-content container"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="newsletter-title">
          Subscribe to<br />our newsletter
        </h2>
        <p className="newsletter-subtitle">
          To make your stay special and even more memorable
        </p>
        <button className="subscribe-btn">
          Subscribe Now
        </button>
      </motion.div>
    </section>
  );
};

export default Newsletter;
