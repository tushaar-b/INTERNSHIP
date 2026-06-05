import React from 'react';
import { motion } from 'framer-motion';
import './Testimonials.css';

const floatingAvatars = [
  { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face', className: 'float-1' },
  { src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face', className: 'float-2' },
  { src: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face', className: 'float-3' },
  { src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face', className: 'float-4' },
  { src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face', className: 'float-5' },
  { src: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face', className: 'float-6' },
  { src: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face', className: 'float-7' },
];

const Testimonials = () => {
  return (
    <section className="testimonials-section container">
      <div className="testimonials-inner">
        {/* Floating Avatars */}
        <div className="floating-avatars">
          {floatingAvatars.map((avatar, i) => (
            <motion.div
              key={i}
              className={`floating-avatar ${avatar.className}`}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{
                type: 'spring',
                stiffness: 100,
                damping: 15,
                delay: i * 0.1,
              }}
              viewport={{ once: true }}
            >
              <img src={avatar.src} alt="Customer" loading="lazy" />
            </motion.div>
          ))}
        </div>

        {/* Title */}
        <motion.h2
          className="testimonials-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="underline-yellow">What</span> our customer{' '}
          says <span className="underline-yellow">About Us</span>
        </motion.h2>

        {/* Quote Card */}
        <motion.div
          className="quote-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="quote-marks quote-marks-open">"</div>
          <p className="quote-text">
            Elementum delivered the site within the timeline as they requested.
            In the end, the client found a 50% increase in traffic within days
            since its launch. They also had an impressive ability to use
            technologies that the company hasn't used, which have also proved to
            be easy to use and reliable
          </p>
          <div className="quote-marks quote-marks-close">"</div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
