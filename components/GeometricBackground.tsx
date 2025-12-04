import React from 'react';

export const GeometricBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Large Orange Circle Top Right - Mimicking Page 24/39 */}
      <div className="absolute -top-20 -right-20 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-brand-orange rounded-full opacity-20 blur-3xl md:blur-0 md:opacity-100 transform translate-x-1/3 -translate-y-1/4"></div>
      
      {/* Subtle Bottom Left Shape */}
      <div className="absolute bottom-0 left-0 w-[200px] h-[200px] md:w-[400px] md:h-[400px] bg-brand-gray rounded-tr-full opacity-30"></div>
      
      {/* Texture/Grain overlay optional, keeping it clean for now */}
    </div>
  );
};
