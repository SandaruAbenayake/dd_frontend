import React from 'react';

const Button = ({ children, variant, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`
        py-2 px-6 rounded-full text-sm font-medium transition-colors
        ${variant === 'primary' ? 'bg-black text-white hover:bg-gray-800' : 'bg-white text-black border border-gray-300 hover:bg-gray-50'}
      `}
    >
      {children}
    </button>
  );
};

export default Button;
