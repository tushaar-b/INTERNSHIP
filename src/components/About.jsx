import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section className="about-section container" id="studio">
      {/* Decorative red wavy line */}
      <div className="about-decorative-line">
        <svg viewBox="0 0 500 200" fill="none">
          <motion.path
            d="M0,100 C80,20 160,180 240,100 C320,20 400,180 500,100"
            stroke="#e8594d"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            viewport={{ once: true }}
          />
        </svg>
      </div>

      {/* Row 1: Tomorrow Section (Text Left, Image Right) */}
      <motion.div
        className="about-content"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Left: Text content */}
        <div className="about-text-content">
          <h2 className="about-title">
            <span className="underline-yellow">Tomorrow</span> should<br />
            be better than <span className="pill-green">today</span>
          </h2>

          <p className="about-description">
            We are a team of strategists, designers communicators, researchers. Together,
            we believe that progress only happens when you refuse to play things safe.
          </p>

          <a href="#read-more" className="read-more-link">
            Read more <span className="arrow-line"></span> <ArrowRight size={18} strokeWidth={1.5} />
          </a>
        </div>

        {/* Right: Circular image + rotated pink square */}
        <div className="about-image-wrapper">
          <motion.div
            className="about-triangle"
            initial={{ opacity: 0, scale: 0.8, rotate: -20 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 12 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
            style={{
              position: 'absolute',
              top: '-15px',
              right: '35px',
              width: '160px',
              height: '160px',
              backgroundColor: 'var(--color-accent-pink)',
              zIndex: 1,
              borderRadius: '12px'
            }}
          />
          <div className="about-image-circle" style={{ marginLeft: 'auto', marginRight: '40px' }}>
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=600&fit=crop&crop=faces"
              alt="Team collaboration"
              loading="lazy"
            />
          </div>
        </div>
      </motion.div>

      {/* Row 2: Progress Section (Image Left, Text Right) */}
      <motion.div
        className="about-content"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Left: Circular image + triangles */}
        <div className="about-image-wrapper">
          <motion.div
            className="about-triangle about-triangle-top"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
          />
          <div className="about-image-circle">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=600&fit=crop"
              alt="Team collaboration"
              loading="lazy"
            />
          </div>
          <motion.div
            className="about-triangle about-triangle-bottom"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}
          />
        </div>

        {/* Right: Text content */}
        <div className="about-text-content">
          <h2 className="about-title">
            <span className="pill-green">See</span> how we can<br />
            help you <span className="underline-yellow">progress</span>
          </h2>

          <p className="about-description">
            We add a layer of fearless insights and action that allows change
            makers to accelerate their progress in areas such as brand, design
            digital, comms and social research.
          </p>

          <a href="#read-more" className="read-more-link">
            Read more <span className="arrow-line"></span> <ArrowRight size={18} strokeWidth={1.5} />
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
