
import React from 'react';

interface ImpactCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  children?: React.ReactNode;
  isAccent?: boolean;
}

const ImpactCard: React.FC<ImpactCardProps> = ({ icon, title, subtitle, children, isAccent }) => {
  return (
    <div className={`relative overflow-hidden p-6 rounded-[2.5rem] bg-white custom-shadow transition-all duration-300 hover:translate-y-[-2px] hover:shadow-lg ${isAccent ? 'border-l-4 border-green-500' : ''}`}>
      <div className="flex items-center gap-5">
        <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-green-600 shadow-inner">
          {icon}
        </div>
        <div className="flex-grow">
          <h3 className="text-lg font-bold text-slate-800 leading-tight">{title}</h3>
          <p className="text-sm font-medium text-slate-400 mt-1">{subtitle}</p>
          {children}
        </div>
      </div>
      
      {/* Decorative Leaf (CSS) */}
      <div className="absolute top-2 right-2 opacity-[0.05] pointer-events-none">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z" />
        </svg>
      </div>
      <div className="absolute bottom-2 left-2 opacity-[0.05] pointer-events-none rotate-180">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z" />
        </svg>
      </div>
    </div>
  );
};

export default ImpactCard;
