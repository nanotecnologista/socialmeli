
import React, { useState } from 'react';
import type { AuthUser } from '@/types';

interface SettingsViewProps {
  user: AuthUser;
  onLogout: () => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('account');

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Configurações</h1>
        <p className="text-gray-500 font-medium">Gerencie as preferências da sua conta SocialMeli.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="flex border-b border-gray-100 overflow-x-auto">
          {[
            { id: 'account', label: 'Dados da Conta', icon: 'badge' },
            { id: 'security', label: 'Segurança', icon: 'shield' },
            { id: 'notifications', label: 'Notificações', icon: 'notifications' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-8 py-5 text-sm font-black transition-all border-b-4 whitespace-nowrap ${
                activeTab === tab.id ? 'border-ml-blue text-ml-blue' : 'border-transparent text-gray-400 hover:text-gray-600'
              }`}
            >
              <span className="material-symbols-outlined text-xl">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-10">
          {activeTab === 'account' && (
            <div className="space-y-8">
              <div className="flex items-center gap-8 pb-8 border-b border-gray-50">
                <div className="size-24 rounded-full bg-ml-blue/10 text-ml-blue flex items-center justify-center border-4 border-white shadow-md overflow-hidden shrink-0 font-black text-2xl">
                  {user.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Informações de Perfil</h3>
                  <p className="text-sm text-gray-400 font-medium">Edição de perfil desabilitada nesta versão.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase mb-2 tracking-widest">Nome de Usuário</label>
                  <p className="w-full h-12 flex items-center px-4 rounded-xl border border-gray-100 bg-gray-50 text-gray-600 font-bold">
                    {user.nickname}
                  </p>
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase mb-2 tracking-widest">E-mail Principal</label>
                  <p className="w-full h-12 flex items-center px-4 rounded-xl border border-gray-100 bg-gray-50 text-gray-600 font-bold">
                    {user.email ?? '—'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center p-5 bg-blue-50/50 border border-blue-100 rounded-xl">
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-ml-blue text-3xl">verified_user</span>
                  <p className="text-sm font-bold text-blue-900">Sua conta está protegida</p>
                </div>
                <button className="text-xs font-black text-ml-blue uppercase tracking-widest">Verificar</button>
              </div>
              <button className="w-full h-12 border-2 border-gray-200 rounded-xl font-black text-gray-600 hover:bg-gray-50 transition-colors">
                Alterar Senha de Acesso
              </button>
            </div>
          )}

          <div className="mt-12 pt-8 border-t border-gray-50 flex justify-end">
            <button 
              onClick={onLogout}
              className="text-sm font-black text-red-600 hover:bg-red-50 px-8 py-3 rounded-xl transition-colors flex items-center gap-2 border border-transparent hover:border-red-100"
            >
              <span className="material-symbols-outlined text-xl">logout</span>
              Sair da Conta
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
