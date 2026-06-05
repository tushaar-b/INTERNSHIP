import React from 'react';
import { motion } from 'framer-motion';
import './TeamCollage.css';

const teamMembers = [
  { id: 1, src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop', size: 280, x: -10, y: 10, delay: 0.1 },
  { id: 2, src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&h=300&fit=crop', size: 220, x: -45, y: -20, delay: 0.2 },
  { id: 3, src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=250&h=250&fit=crop', size: 200, x: 20, y: 30, delay: 0.3 },
  { id: 4, src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=350&h=350&fit=crop', size: 260, x: 50, y: -10, delay: 0.4 },
  { id: 5, src: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=280&h=280&fit=crop', size: 240, x: -15, y: -40, delay: 0.5 },
];

const TeamCollage = () => {
  return (
    <section className="team-collage-section">
      <div className="container relative-container">
        
        {/* Background Decorative SVG Lines */}
        <div className="decorative-lines">
          <svg viewBox="0 0 1000 400" preserveAspectRatio="none">
            <motion.path 
              d="M0,200 C200,300 300,50 500,200 C700,350 800,100 1000,200" 
              fill="none" 
              stroke="#ff3366" 
              strokeWidth="4"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              viewport={{ once: true }}
            />
            <motion.path 
              d="M100,0 C150,150 50,250 200,400" 
              fill="none" 
              stroke="#000" 
              strokeWidth="8"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: "easeInOut", delay: 0.3 }}
              viewport={{ once: true }}
            />
          </svg>
        </div>

        {/* Decorative Triangle */}
        <motion.div 
          className="decorative-triangle"
          initial={{ opacity: 0, scale: 0.8, rotate: -20 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        ></motion.div>

        {/* Profile Pictures Collage */}
        <div className="collage-container">
          {teamMembers.map((member) => (
            <motion.div
              key={member.id}
              className="collage-item"
              style={{
                width: member.size,
                height: member.size,
                transform: `translate(${member.x}%, ${member.y}%)`
              }}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ 
                type: "spring",
                stiffness: 100,
                damping: 15,
                delay: member.delay 
              }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ scale: 1.05, zIndex: 10 }}
            >
              <img src={member.src} alt="Team member" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamCollage;
