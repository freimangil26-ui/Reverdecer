
import React from 'react';
import { NavItem } from '../types';
import { Home, FileText, FolderKanban, User, MessageCircle } from 'lucide-react';

interface BottomNavProps {
  activeTab: NavItem;
  onTabChange: (tab: NavItem) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { name: NavItem.Documents, icon: <FileText className="w-6 h-6" /> },
    { name: NavItem.Notifications, icon: <MessageCircle className="w-6 h-6" /> },
    { name: NavItem.Home, icon: null }, 
    { name: NavItem.Projects, icon: <FolderKanban className="w-6 h-6" /> },
    { name: NavItem.Profile, icon: <User className="w-6 h-6" /> },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-4 pb-8 pt-4 flex justify-between items-center z-50 rounded-t-[2.5rem] shadow-[0_-5px_20px_-10px_rgba(0,0,0,0.1)]">
      {tabs.map((tab, idx) => {
        if (tab.name === NavItem.Home) {
          return (
            <button
              key={idx}
              onClick={() => onTabChange(NavItem.Home)}
              className="relative -top-10 w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center text-white shadow-lg shadow-slate-200 border-4 border-slate-50 transition-transform active:scale-90"
            >
              <Home className="w-6 h-6" />
            </button>
          );
        }

        const isActive = activeTab === tab.name;

        return (
          <button
            key={idx}
            onClick={() => onTabChange(tab.name)}
            className={`flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-green-600' : 'text-slate-400'}`}
          >
            <div className="relative">
              {tab.icon}
              {tab.name === NavItem.Documents && (
                <div className="absolute top-0 -right-1 w-2 h-2 bg-green-500 rounded-full border-2 border-white"></div>
              )}
            </div>
            <span className="text-[10px] font-semibold">{tab.name}</span>
          </button>
        );
      })}
    </div>
  );
};

export default BottomNav;
