
import React from 'react';
import { User } from '@/types';
import { PRODUCTS } from '@/constants';

interface DashboardViewProps {
  user: User;
  onBecomeSeller: () => void;
}

const DashboardView: React.FC<DashboardViewProps> = ({ user, onBecomeSeller }) => {
  return (
    <div className="space-y-6">
      {/* Card de Boas-vindas */}
      <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex gap-6 items-center">
            <div className="size-20 rounded-full bg-ml-blue/10 flex items-center justify-center overflow-hidden border-4 border-white shadow-md shrink-0 font-black text-2xl text-ml-blue">
              {user.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-2xl font-black text-gray-900 leading-tight">Olá, {user.name.split(' ')[0]}!</h2>
              <p className="text-gray-500 text-sm mt-1">
                {user.isSeller 
                  ? "Bem-vindo ao seu painel de vendas profissional." 
                  : "Acompanhe suas conexões e veja as novidades dos vendedores."}
              </p>
            </div>
          </div>
          {!user.isSeller && (
            <button 
              onClick={onBecomeSeller}
              className="bg-ml-green text-white px-8 py-3 rounded-xl font-black text-sm hover:brightness-105 transition-all shadow-md active:scale-95 flex items-center gap-2"
            >
              <span className="material-symbols-outlined">store</span>
              Torne-se um Vendedor
            </button>
          )}
        </div>
      </div>

      {/* Grid de Estatísticas */}
      <div className={`grid grid-cols-1 md:grid-cols-2 ${user.isSeller ? 'lg:grid-cols-3' : 'lg:grid-cols-2'} gap-6`}>
        {user.isSeller && (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center text-center">
            <div className="size-14 bg-blue-50 text-ml-blue rounded-full flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-2xl">group</span>
            </div>
            <span className="text-3xl font-black text-gray-900">{user.followers?.toLocaleString() || 0}</span>
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-1">Seguidores</span>
          </div>
        )}
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center text-center">
          <div className="size-14 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-4">
            <span className="material-symbols-outlined text-2xl">person_add</span>
          </div>
          <span className="text-3xl font-black text-gray-900">{user.following?.toLocaleString() || 0}</span>
          <span className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-1">Seguindo</span>
        </div>

        {user.isSeller && (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center text-center">
            <div className="size-14 bg-orange-50 text-orange-500 rounded-full flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-2xl">inventory_2</span>
            </div>
            <span className="text-3xl font-black text-gray-900">12</span>
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-1">Anúncios Ativos</span>
          </div>
        )}
      </div>

      {/* Meus Anúncios (Apenas se for Vendedor) */}
      {user.isSeller && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-8 py-5 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-bold text-gray-900">Seus Anúncios</h3>
            <span className="text-xs font-bold text-ml-blue cursor-pointer hover:underline">Ver Todos</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-8">
            {PRODUCTS.slice(0, 4).map(p => (
              <div key={p.id} className="border border-gray-100 rounded-lg p-4 hover:shadow-md transition-all group cursor-pointer">
                <div className="aspect-square bg-gray-50 rounded flex items-center justify-center mb-3">
                  <span className="material-symbols-outlined text-3xl text-gray-300 group-hover:scale-110 transition-transform">{p.imageIcon}</span>
                </div>
                <p className="text-sm font-bold text-gray-900 line-clamp-1 group-hover:text-ml-blue">{p.name}</p>
                <p className="text-lg font-bold text-gray-900 mt-2">R$ {p.price.toLocaleString('pt-BR')}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardView;
