import React from 'react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="mt-12 mb-6 text-center text-gray-500 text-sm z-10 relative animate-fade-in">
      <p>© {currentYear} Hamilton Vinícius. Todos os direitos reservados.</p>
      <p className="mt-1 text-xs opacity-60">Design inspirado na Identidade Visual</p>
    </footer>
  );
};
