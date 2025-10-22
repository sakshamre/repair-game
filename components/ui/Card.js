import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ 
  children, 
  className = '', 
  animate = true,
  ...props 
}) => {
  const cardClasses = `
    bg-surface/50 backdrop-blur-lg border border-primary/20 rounded-2xl
    shadow-lg shadow-black/20 transition-all duration-300
    hover:border-primary/50 hover:shadow-glow-cyan
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2
    ${className}
  `;

  if (animate) {
    return (
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          type: 'spring',
          stiffness: 100,
        }}
        className={cardClasses}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={cardClasses} {...props}>
      {children}
    </div>
  );
};

export default Card;
