import React from 'react';
import { LinkItem } from '../types';
import { ChevronRight, Download } from 'lucide-react';

interface LinkButtonProps {
  item: LinkItem;
  delay?: number;
}

export const LinkButton: React.FC<LinkButtonProps> = ({ item, delay = 0 }) => {
  const isSpecial = item.isSpecial;

  const handleClick = (e: React.MouseEvent) => {
    if (item.action) {
      e.preventDefault();
      item.action();
    }
  };

  const animationStyle = {
    animationDelay: `${delay}ms`
  };

  return (
    <a
      href={item.url}
      target={item.action ? '_self' : '_blank'}
      rel={item.action ? '' : 'noopener noreferrer'}
      onClick={handleClick}
      style={animationStyle}
      className={`
        group relative flex items-center w-full max-w-xl p-4 md:p-5 rounded-2xl transition-all duration-300 ease-out
        transform hover:scale-[1.02] hover:-translate-y-1 shadow-lg
        animate-slide-up opacity-0 fill-mode-forwards
        ${isSpecial 
          ? 'bg-brand-orange text-white border-2 border-brand-orange hover:bg-orange-600' 
          : 'bg-[#1c1c1c] text-gray-100 border border-[#333] hover:border-brand-orange hover:bg-brand-orange hover:text-white'
        }
      `}
    >
      {/* Icon Container */}
      <div className={`
        flex-shrink-0 mr-4 p-2 rounded-full transition-colors duration-300
        ${isSpecial ? 'bg-white/20' : 'bg-black/40 group-hover:bg-white/20'}
      `}>
        <item.icon size={24} className="stroke-[2px]" />
      </div>

      {/* Label */}
      <div className="flex-grow text-left">
        <span className="font-semibold text-base md:text-lg tracking-wide">
          {item.label}
        </span>
      </div>

      {/* Trailing Icon (Chevron or Download) */}
      <div className="flex-shrink-0 opacity-50 group-hover:opacity-100 transition-opacity duration-300 ml-2">
         {item.id === 'save-contact' ? <Download size={20} /> : <ChevronRight size={20} />}
      </div>
    </a>
  );
};
