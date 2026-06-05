import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './Services.css';

const services = [
  {
    label: 'Office of multiple interest content',
    title: 'Collaborative & partnership',
  },
  {
    label: 'The hanger US Air force digital experimental',
    title: 'We talk about our weight',
  },
  {
    label: 'Delta faucet content, social, digital',
    title: 'Piloting digital confidence',
  },
];

const Services = () => {
  return (
    <section className="services-section container" id="services">
      {/* Decorative red wavy line */}
      <div className="services-decorative-line">
        <svg viewBox="0 0 800 200" fill="none">
          <motion.path
            d="M0,100 C100,30 200,170 300,100 C400,30 500,170 600,100 C700,30 800,170 800,100"
            stroke="#e8594d"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            viewport={{ once: true }}
          />
        </svg>
      </div>

      <motion.h2
        className="services-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        What we <span className="pill-green">can</span>{' '}
        <span className="underline-yellow">offer</span> you!
      </motion.h2>

      <div className="services-divider" />

      {services.map((service, index) => (
        <motion.div
          key={index}
          className="service-row"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          viewport={{ once: true }}
        >
          <p className="service-label">{service.label}</p>
          <h3 className="service-title">{service.title}</h3>
          <div className="service-arrow">
            <span className="service-arrow-line"></span>
            <ArrowRight size={20} strokeWidth={1.5} />
          </div>
        </motion.div>
      ))}
    </section>
  );
};

export default Services;
