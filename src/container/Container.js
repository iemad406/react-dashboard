import React from 'react';

const Container = ({ children, className = '' }) => {
  return (
     <>
       <div className={`w-full max-w-5xl mx-auto px-4 py-6 flex flex-col gap-6 ${className}`}>
         {children}
       </div>
     </>
  );
};

export default Container;
