import React from 'react';
import { Tab } from '../types';
import SparklesIcon from './icons/SparklesIcon';
import PlaneIcon from './icons/PlaneIcon';

interface TabsProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const Tabs: React.FC<TabsProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: Tab.MILLIONAIRE, label: 'Countries you are a millionaire', icon: <SparklesIcon /> },
    { id: Tab.LUXURY_TRAVEL, label: 'Countries you travel like millionaire', icon: <PlaneIcon /> },
  ];

  return (
    <div className="flex justify-center bg-gray-200/60 dark:bg-gray-900/60 rounded-lg p-1.5">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 dark:focus:ring-offset-gray-800 focus:ring-cyan-500
            ${activeTab === tab.id
              ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-md'
              : 'text-gray-600 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-gray-800/50'
            }`}
        >
          {tab.icon}
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default Tabs;
