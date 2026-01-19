
import React from 'react';
import { PRODUCTS } from '@/constants';
import { Product, NetworkUser } from '@/types';

interface FeedViewProps {
  onProductClick: (product: Product) => void;
  onSellerClick: (seller: NetworkUser) => void;
}

const FeedView: React.FC<FeedViewProps> = ({ onProductClick, onSellerClick }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1 px-1">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Feed de Novidades</h1>
        <p className="text-sm text-gray-500 font-medium">Veja o que os vendedores que você segue estão anunciando.</p>
      </div>

      <div className="space-y-5">
        {PRODUCTS.map((product) => {
          const discount = product.originalPrice 
            ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
            : 0;

          return (
            <div 
              key={product.id} 
              className="bg-white rounded-xl shadow-sm border border-gray-100 hover:border-ml-blue/30 transition-all flex flex-col md:flex-row p-6 gap-8 group"
            >
              <div 
                onClick={() => onProductClick(product)}
                className="w-full md:w-44 h-44 shrink-0 bg-gray-50 flex flex-col items-center justify-center rounded-xl border border-gray-100 cursor-pointer overflow-hidden"
              >
                <span className="material-symbols-outlined text-6xl text-gray-300 group-hover:scale-110 transition-transform duration-300">{product.imageIcon}</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase mt-4 tracking-widest">{product.category}</span>
              </div>
              
              <div className="flex-1 flex flex-col justify-between py-1">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-gray-400">Postado em {product.date}</span>
                    {product.promoLabel && (
                      <span className="bg-ml-green text-white text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-tighter shadow-sm">
                        {product.promoLabel}
                      </span>
                    )}
                  </div>
                  
                  <h2 
                    onClick={() => onProductClick(product)}
                    className="text-2xl font-bold text-gray-900 leading-tight mb-4 group-hover:text-ml-blue transition-colors cursor-pointer"
                  >
                    {product.name}
                  </h2>

                  <div className="space-y-1">
                    {product.originalPrice && (
                      <p className="text-sm text-gray-400 line-through font-medium">
                        R$ {product.originalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </p>
                    )}
                    <div className="flex items-center gap-3">
                      <p className="text-3xl font-black text-gray-900 tracking-tight">
                        R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </p>
                      {discount > 0 && (
                        <span className="text-ml-green font-bold text-lg">{discount}% OFF</span>
                      )}
                    </div>
                    <p className="text-xs text-ml-green font-bold uppercase tracking-wider mt-1">Frete Grátis</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-50">
                  <div 
                    onClick={() => onSellerClick({ name: product.seller, id: '', role: 'Vendedor', avatar: '', isFollowing: true, isSeller: true })}
                    className="flex items-center gap-3 cursor-pointer group/seller"
                  >
                    <div className="size-8 bg-ml-blue/10 text-ml-blue rounded-full flex items-center justify-center font-black text-[10px]">
                      {product.seller.charAt(0)}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-ml-blue group-hover/seller:underline leading-none">{product.seller}</span>
                      <span className="text-[10px] text-gray-400 font-bold uppercase mt-1">Ver perfil completo</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <button className="hidden sm:block bg-white border-2 border-ml-blue text-ml-blue hover:bg-ml-blue/5 px-6 py-2.5 rounded-lg font-bold text-sm transition-colors">
                      Adicionar
                    </button>
                    <button 
                      onClick={() => onProductClick(product)}
                      className="bg-ml-blue text-white px-8 py-2.5 rounded-lg font-bold text-sm hover:brightness-105 transition-all shadow-md active:scale-95"
                    >
                      Comprar Agora
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FeedView;
