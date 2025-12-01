import React from 'react';
import { AFFILIATE_LINK } from '../constants';
import { ExternalLink } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
  icon?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  fullWidth = false,
  size = 'md',
  icon = true
}) => {
  const baseStyles = "inline-flex items-center justify-center font-bold uppercase tracking-wider transition-all duration-300 group";
  
  const variants = {
    primary: "bg-atari-red hover:bg-red-600 text-white shadow-[0_0_15px_rgba(228,0,43,0.5)] hover:shadow-[0_0_25px_rgba(228,0,43,0.7)] border border-transparent",
    secondary: "bg-white text-black hover:bg-gray-200 border border-transparent",
    outline: "bg-transparent border-2 border-white text-white hover:bg-white hover:text-black"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-8 py-3 text-base",
    lg: "px-10 py-4 text-xl"
  };

  return (
    <a 
      href={AFFILIATE_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        ${baseStyles} 
        ${variants[variant]} 
        ${sizes[size]} 
        ${fullWidth ? 'w-full' : ''} 
        ${className}
      `}
    >
      <span>{children}</span>
      {icon && <ExternalLink className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />}
    </a>
  );
};