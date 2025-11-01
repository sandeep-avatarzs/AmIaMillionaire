import React from 'react';

const AvatarzsIcon: React.FC = () => (
    <svg 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
    >
        <defs>
            <linearGradient id="avatarzs-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#0ea5e9" />
            </linearGradient>
        </defs>
        <path 
          d="M12.01 2.05C8.1 2.05 4.9 5.2 4.9 9.02C4.9 12.42 8.16 16.55 11.53 21.05C11.78 21.41 12.24 21.41 12.49 21.05C15.86 16.55 19.12 12.42 19.12 9.02C19.12 5.2 15.92 2.05 12.01 2.05ZM12.01 12.55C10.15 12.55 8.63 11.06 8.63 9.25C8.63 7.44 10.15 5.95 12.01 5.95C13.87 5.95 15.39 7.44 15.39 9.25C15.39 11.06 13.87 12.55 12.01 12.55Z"
          fill="url(#avatarzs-grad)"
        />
    </svg>
);

export default AvatarzsIcon;