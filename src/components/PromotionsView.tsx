
import React from 'react';
import { PROMOTIONS } from '@/constants';

const PromotionsView: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-4 bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
        <div className="flex flex-col gap-1">
          <p className="text-gray-900 text-3xl font-black leading-tight tracking-tight">Gerenciar Promoções</p>
          <p className="text-gray-500 text-sm font-medium">Configure descontos ativos para os seus produtos</p>
        </div>
        <button className="flex items-center justify-center gap-2 rounded-xl h-12 px-8 bg-primary hover:brightness-105 text-gray-900 text-sm font-black shadow-md transition-all active:scale-95">
          <span className="material-symbols-outlined text-xl">add_circle</span>
          <span>Criar Nova Promoção</span>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-end border-b border-gray-200">
        <div className="flex gap-10 px-2 overflow-x-auto w-full sm:w-auto">
          <button className="flex flex-col items-center justify-center border-b-4 border-primary text-gray-900 pb-4 pt-5">
            <p className="text-sm font-black tracking-tight">Ativas (12)</p>
          </button>
          <button className="flex flex-col items-center justify-center border-b-4 border-transparent text-gray-400 hover:text-gray-900 pb-4 pt-5 font-bold">
            <p className="text-sm tracking-tight">Agendadas (4)</p>
          </button>
          <button className="flex flex-col items-center justify-center border-b-4 border-transparent text-gray-400 hover:text-gray-900 pb-4 pt-5 font-bold">
            <p className="text-sm tracking-tight">Expiradas</p>
          </button>
        </div>
        <div className="pb-3 hidden lg:flex items-center gap-4">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Ordenar por:</span>
          <select className="bg-transparent border-none text-sm font-black text-gray-900 focus:ring-0 cursor-pointer">
            <option>Maior Desconto</option>
            <option>Mais Recentes</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROMOTIONS.map((promo) => (
          <div key={promo.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-all group">
            <div className="h-2 bg-primary"></div>
            <div className="p-6 flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2 py-1 bg-gray-50 rounded">
                  {promo.category}
                </span>
                <span className="bg-emerald-50 text-emerald-700 text-xs font-black px-3 py-1 rounded-lg border border-emerald-100">
                  {promo.promoLabel}
                </span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3 leading-tight group-hover:text-ml-blue transition-colors">
                {promo.name}
              </h3>
              <p className="text-sm text-gray-500 line-clamp-2 mb-8 flex-grow italic leading-relaxed">
                {promo.description}
              </p>
              <div className="flex items-end justify-between mt-auto pt-6 border-t border-gray-50">
                <div className="flex flex-col">
                  {promo.originalPrice && (
                    <span className="text-xs font-bold text-gray-400 line-through">R$ {promo.originalPrice.toLocaleString('pt-BR')}</span>
                  )}
                  <span className="text-2xl font-black text-gray-900">R$ {promo.price.toLocaleString('pt-BR')}</span>
                </div>
                <div className="flex gap-1">
                  <button className="p-2 text-gray-300 hover:text-ml-blue transition-colors">
                    <span className="material-symbols-outlined">edit</span>
                  </button>
                  <button className="p-2 text-gray-300 hover:text-red-500 transition-colors">
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PromotionsView;
