import React from 'react';
import AvatarzsIcon from './icons/AvatarzsIcon';

interface FooterProps {
  onNavigateToTerms: () => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigateToTerms }) => {
  return (
    <footer className="w-full py-6 px-4 md:px-8 bg-slate-100/80 dark:bg-slate-900/80 backdrop-blur-sm border-t border-slate-200 dark:border-slate-800">
      <div className="container mx-auto text-center text-slate-500 dark:text-slate-400 text-sm">
        <div className="flex justify-center items-center gap-2 mb-3">
          <AvatarzsIcon />
          <span>This app is built by </span>
          <a
            href="https://avatarzs.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-cyan-600 dark:text-cyan-400 hover:underline"
          >
            AVATARZS, LLC
          </a>
        </div>
        <p className="text-xs max-w-md mx-auto">
          The data presented in this application is for informational and entertainment purposes only. Please read our full{' '}
          <button
            onClick={onNavigateToTerms}
            className="font-semibold text-cyan-600 dark:text-cyan-400 hover:underline"
          >
            Terms and Conditions
          </button>
          .
        </p>
      </div>
    </footer>
  );
};

export default Footer;