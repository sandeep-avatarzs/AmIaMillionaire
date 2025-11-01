import React from 'react';

const BurgerIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-full w-full" viewBox="0 0 20 20" fill="currentColor">
    <path d="M18 5a3 3 0 00-3-3H5a3 3 0 00-3 3v1h16V5z" />
    <path fillRule="evenodd" d="M2 8.5h16v1a3 3 0 11-3 3H5a3 3 0 11-3-3v-1zm4 3a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
    <path d="M18 15a3 3 0 01-3 3H5a3 3 0 01-3-3v-1h16v1z" />
  </svg>
);

export default BurgerIcon;
