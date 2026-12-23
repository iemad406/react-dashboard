import React from 'react';

const CardsContainer = ({ children, className = '' }) => {
  return (
    <div className={`w-full flex flex-row flex-wrap gap-4 ${className}`}>
      {children}
    </div>
  );
};

export default CardsContainer;