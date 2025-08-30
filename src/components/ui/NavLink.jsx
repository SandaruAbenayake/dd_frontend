import React from 'react';

const NavLink = ({ href, children }) => {
  return (
    <a
      href={href}
      className="text-sm font-medium text-gray-800 hover:text-gray-600 transition-colors"
    >
      {children}
    </a>
  );
};

export default NavLink;
