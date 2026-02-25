import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  hover = false,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`
        bg-white/[0.08] 
        backdrop-blur-xl 
        border border-white/[0.15] 
        rounded-2xl 
        shadow-glass
        ${hover ? 'transition-all duration-300 hover:bg-white/[0.12] hover:shadow-glow cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default GlassCard;
