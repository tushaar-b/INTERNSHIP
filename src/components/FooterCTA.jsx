import React from 'react';
import { motion } from 'framer-motion';
import './FooterCTA.css';

const FooterCTA = () => {
  return (
    <section className="footer-cta container">
      <motion.div 
        className="cta-content"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <h2 className="cta-headline">
          See how we can help your business better than <span className="pill-highlight">today</span>
        </h2>
      </motion.div>
    </section>
  );
};

export default FooterCTA;
