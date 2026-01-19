
import React, { useState } from 'react';
import { NETWORK_USERS } from '@/constants';
import { NetworkUser } from '@/types';

interface NetworkViewProps {
  onUserClick: (user: NetworkUser) => void;
}

const NetworkView: React.FC<NetworkViewProps> = ({ onUserClick }) => {
  const [activeTab, setActiveTab] = useState<'followers' | 'following'>('followers');

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Minha Rede</h1>
        <p className="text-gray-500 text-sm font-medium">Conecte-se com vendedores e outros compradores.</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="border-b border-gray-100 px-8">
          <div className="flex gap-12">
            <button 
              onClick={() => setActiveTab('followers')}
              className={`flex items-center justify-center border-b-4 pb-4 pt-5 transition-all ${
                activeTab === 'followers' ? 'border-primary text-gray-900 font-black' : 'border-transparent text-gray-400 hover:text-gray-600 font-bold'
              }`}
            >
              <p className="text-sm tracking-tight">Seguidores (1.2k)</p>
            </button>
            <button 
              onClick={() => setActiveTab('following')}
              className={`flex items-center justify-center border-b-4 pb-4 pt-5 transition-all ${
                activeTab === 'following' ? 'border-primary text-gray-900 font-black' : 'border-transparent text-gray-400 hover:text-gray-600 font-bold'
              }`}
            >
              <p className="text-sm tracking-tight">Seguindo (428)</p>
            </button>
          </div>
        </div>

        <div className="divide-y divide-gray-50">
          {NETWORK_USERS.map((user) => (
            <div key={user.id} className="flex items-center gap-5 hover:bg-gray-50/50 px-8 py-5 transition-colors group">
              <div 
                onClick={() => onUserClick(user)}
                className="bg-ml-blue/10 text-ml-blue flex items-center justify-center rounded-full size-14 border-2 border-white shadow-sm cursor-pointer hover:ring-2 hover:ring-primary transition-all font-black text-lg"
              >
                {getInitials(user.name)}
              </div>
              
              <div className="flex flex-col flex-1 cursor-pointer" onClick={() => onUserClick(user)}>
                <div className="flex items-center gap-2">
                  <p className="text-gray-900 text-lg font-bold leading-none group-hover:text-ml-blue">{user.name}</p>
                  {user.isSeller && (
                    <span className="material-symbols-outlined text-ml-blue text-lg">verified</span>
                  )}
                </div>
                <p className="text-gray-400 text-xs font-bold uppercase mt-1 tracking-wider">{user.role}</p>
              </div>

              <div className="flex gap-3">
                {user.isSeller && (
                  <button className={`flex items-center justify-center rounded-lg h-10 px-6 text-sm font-black transition-all shadow-sm active:scale-95 ${
                    user.isFollowing 
                      ? 'bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-600' 
                      : 'bg-primary text-gray-900 hover:brightness-105'
                  }`}>
                    {user.isFollowing ? 'Deixar de Seguir' : 'Seguir'}
                  </button>
                )}
                {!user.isSeller && (
                   <span className="text-[10px] font-black text-gray-300 uppercase italic">Apenas vendedores podem ser seguidos</span>
                )}
                <button 
                  onClick={() => onUserClick(user)}
                  className="flex items-center justify-center rounded-lg h-10 px-4 bg-white border border-gray-200 text-gray-600 text-sm font-bold hover:bg-gray-50 transition-colors"
                >
                  Ver Perfil
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NetworkView;
