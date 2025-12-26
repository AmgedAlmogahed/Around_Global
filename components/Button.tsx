import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'text';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className = '', ...props }) => {
  const baseClasses = "inline-flex items-center justify-center px-8 py-4 text-sm font-bold uppercase tracking-widest transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-gold text-white hover:bg-[#b88b26] focus:ring-gold",
    secondary: "bg-navy text-white hover:bg-[#253d5a] focus:ring-navy",
    outline: "border-2 border-navy text-navy hover:bg-navy hover:text-white focus:ring-navy",
    text: "text-gold hover:text-[#b88b26] underline-offset-4 hover:underline px-0 py-2",
    // Special variant for outline on dark background
    outlineLight: "border-2 border-white text-white hover:bg-white hover:text-navy focus:ring-white"
  };

  // Adjust outline variant if we add a specific prop for dark backgrounds, but for now we handle via className overrides if needed
  // Or we can add specific logic. For this project, I'll stick to these.

  const selectedVariant = variant === 'outline' && className.includes('text-white') ? variants.outlineLight : variants[variant];

  return (
    <button className={`${baseClasses} ${selectedVariant} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;