import React from 'react';
import { ProfileData } from '../types';

interface ProfileHeaderProps {
  data: ProfileData;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({ data }) => {
  return (
    <div className="flex flex-col items-center text-center space-y-4 mb-8 relative z-10 animate-fade-in">
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-brand-orange to-orange-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
        <img 
          src={data.avatarUrl} 
          alt={data.name}
          className="relative w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-brand-black shadow-2xl"
        />
      </div>
      
      <div className="space-y-2 max-w-2xl px-4">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
          {data.name}
        </h1>
        <div className="h-1 w-24 bg-brand-orange mx-auto rounded-full my-2"></div>
        <p className="text-gray-300 text-sm md:text-base font-medium leading-relaxed">
          {data.subtitle}
        </p>
      </div>
    </div>
  );
};
