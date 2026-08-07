import React, { useState } from 'react';

const Card = ({ children, style = {}, hoverEffect = false, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div onClick={onClick} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}
      style={{
        ...style, transform: hoverEffect && isHovered ? 'translateY(-5px)' : 'none',
        boxShadow: hoverEffect && isHovered ? '0 20px 40px rgba(0,0,0,0.3)' : '0 4px 6px rgba(0,0,0,0.1)',
        transition: 'all 0.3s ease', cursor: onClick ? 'pointer' : 'default'
      }}>
      {children}
    </div>
  );
};

export default Card;