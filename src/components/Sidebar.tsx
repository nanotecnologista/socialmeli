
import React from 'react';
import { ViewState } from '@/types';

interface SidebarProps {
  currentView: ViewState;
  onViewChange: (view: ViewState) => void;
  isSeller: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange, isSeller }) => {
  const navItems = [
    { id: 'dashboard', label: 'Início', icon: 'home' },
    { id: 'feed', label: 'Feed de Atividades', icon: 'rss_feed' },
    { id: 'network', label: 'Minha Rede', icon: 'group' },
    { id: 'discover_sellers', label: 'Descobrir Vendedores', icon: 'travel_explore' },
  ] as const;

  const merchantItems = [
    { id: 'create', label: 'Anunciar Produto', icon: 'add_box' },
    { id: 'promotions', label: 'Promoções', icon: 'sell' },
    { id: 'settings', label: 'Configurações', icon: 'settings' },
  ] as const;

  return (
    <nav className="space-y-1">
      {navItems.map(item => (
        <button
          key={item.id}
          onClick={() => onViewChange(item.id as ViewState)}
          className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
            currentView === item.id 
              ? 'bg-black/5 text-gray-900 font-bold border-l-4 border-ml-blue rounded-l-none' 
              : 'text-gray-600 hover:bg-black/5'
          }`}
        >
          <span className={`material-symbols-outlined ${currentView === item.id ? 'material-symbols-filled' : ''}`}>
            {item.icon}
          </span>
          {item.label}
        </button>
      ))}

      {isSeller && (
        <>
          <div className="my-4 border-t border-gray-300"></div>
          <p className="px-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Painel do Vendedor</p>
          
          {merchantItems.map(item => (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id as ViewState)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                currentView === item.id 
                  ? 'bg-black/5 text-gray-900 font-bold border-l-4 border-ml-blue rounded-l-none' 
                  : 'text-gray-600 hover:bg-black/5'
              }`}
            >
              <span className={`material-symbols-outlined ${currentView === item.id ? 'material-symbols-filled' : ''}`}>
                {item.icon}
              </span>
              {item.label}
            </button>
          ))}
        </>
      )}

      {!isSeller && (
        <>
          <div className="my-4 border-t border-gray-300"></div>
          <button
            onClick={() => onViewChange('settings')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
              currentView === 'settings' 
                ? 'bg-black/5 text-gray-900 font-bold border-l-4 border-ml-blue rounded-l-none' 
                : 'text-gray-600 hover:bg-black/5'
            }`}
          >
            <span className={`material-symbols-outlined ${currentView === 'settings' ? 'material-symbols-filled' : ''}`}>
              settings
            </span>
            Configurações
          </button>
        </>
      )}
    </nav>
  );
};

export default Sidebar;
