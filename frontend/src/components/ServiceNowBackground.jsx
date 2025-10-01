import React from 'react';

const ServiceNowBackground = ({ children }) => {
  return (
    <div className="relative min-h-[32vh] sm:min-h-[34vh] lg:min-h-[32vh]">
      {/* Portfolio Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${process.env.PUBLIC_URL}/portfolio-bg.png)`,
        }}
      />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default ServiceNowBackground;