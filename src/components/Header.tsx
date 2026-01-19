
import React from 'react';
import { ViewState } from '@/types';
import { CURRENT_USER } from '@/constants';

interface HeaderProps {
  currentView: ViewState;
  onViewChange: (view: ViewState) => void;
  isLoggedIn: boolean;
  onMenuToggle?: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, onViewChange, isLoggedIn, onMenuToggle }) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-primary shadow-sm">
      <div className="max-w-[1200px] mx-auto flex items-center h-16 px-4 justify-between">
        <div className="flex items-center gap-3">
          {isLoggedIn && (
            <button 
              onClick={onMenuToggle}
              className="lg:hidden flex items-center justify-center size-10 text-gray-900 hover:bg-black/5 rounded-full"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
          )}
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => isLoggedIn && onViewChange('dashboard')}
          >
            <div className="size-10 bg-white rounded flex items-center justify-center shadow-sm text-ml-blue">
              <span className="material-symbols-outlined text-2xl font-black">shopping_basket</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900 hidden xs:block">SocialMeli</h1>
          </div>
        </div>

        {isLoggedIn ? (
          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden sm:flex flex-col items-end mr-2 text-right">
              <span className="text-[10px] uppercase font-bold text-gray-700 leading-none">Usuário</span>
              <span className="text-sm font-bold text-gray-900">{CURRENT_USER.name}</span>
            </div>
            <div 
              onClick={() => onViewChange('settings')}
              className="bg-ml-blue/10 flex items-center justify-center rounded-full size-10 border-2 border-white shadow-sm cursor-pointer hover:ring-2 hover:ring-ml-blue transition-all font-black text-ml-blue"
            >
              {CURRENT_USER.name.charAt(0)}
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-6">
             <span className="hidden md:block text-xs font-bold text-gray-700">Social Commerce Brasil</span>
             <button className="text-xs font-bold text-gray-800 hover:text-black">Ajuda</button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
