
import React from 'react';
import { NetworkUser, Product } from '@/types';
import { PRODUCTS } from '@/constants';

interface ProfileViewProps {
  user: NetworkUser;
  onBack: () => void;
  onProductClick: (product: Product) => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ user, onBack, onProductClick }) => {
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const sellerProducts = PRODUCTS.filter(p => p.seller === user.name);

  return (
    <div className="space-y-6">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-ml-blue font-bold text-sm hover:underline mb-2"
      >
        <span className="material-symbols-outlined text-sm">arrow_back</span>
        Voltar para a Rede
      </button>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="h-32 bg-primary/20 relative">
          <div className="absolute -bottom-12 left-8 size-28 rounded-full border-4 border-white bg-ml-blue/10 text-ml-blue flex items-center justify-center shadow-lg font-black text-2xl">
             {getInitials(user.name)}
          </div>
        </div>
        
        <div className="pt-16 px-8 pb-8 flex flex-col md:flex-row justify-between items-start gap-8">
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-black text-gray-900 tracking-tight">{user.name}</h2>
              {user.isSeller && (
                <span className="bg-blue-50 text-ml-blue text-[10px] font-black uppercase px-2 py-1 rounded-md border border-blue-100">Vendedor Verificado</span>
              )}
            </div>
            <p className="text-gray-400 text-sm font-bold uppercase mt-1 tracking-widest">{user.role}</p>
            
            <div className="flex gap-10 mt-8">
               {user.isSeller && (
                 <div className="text-center">
                   <p className="text-2xl font-black text-gray-900">1.2k</p>
                   <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Seguidores</p>
                 </div>
               )}
               <div className="text-center border-l border-gray-100 pl-10">
                 <p className="text-2xl font-black text-gray-900">428</p>
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Seguindo</p>
               </div>
            </div>
          </div>
          
          <div className="flex gap-3">
            {user.isSeller && (
              <button className={`h-12 px-8 rounded-xl font-black text-sm transition-all shadow-md active:scale-95 ${
                user.isFollowing 
                  ? 'bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-600 border border-gray-200' 
                  : 'bg-ml-blue text-white hover:brightness-105'
              }`}>
                {user.isFollowing ? 'Deixar de Seguir' : 'Seguir Vendedor'}
              </button>
            )}
          </div>
        </div>
      </div>

      {user.isSeller && (
        <div className="space-y-6">
          <h3 className="text-xl font-black text-gray-900 px-1">Anúncios de {user.name}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sellerProducts.length > 0 ? sellerProducts.map((product) => (
              <div 
                key={product.id}
                onClick={() => onProductClick(product)}
                className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md cursor-pointer transition-all group"
              >
                <div className="aspect-square bg-gray-50 rounded-lg flex items-center justify-center mb-4 overflow-hidden">
                   <span className="material-symbols-outlined text-5xl text-gray-300 group-hover:scale-110 transition-transform duration-300">{product.imageIcon}</span>
                </div>
                <p className="text-[10px] font-black text-gray-400 mb-1 uppercase tracking-widest">{product.category}</p>
                <h4 className="text-base font-bold text-gray-900 line-clamp-1 group-hover:text-ml-blue mb-3">{product.name}</h4>
                <p className="text-xl font-black text-gray-900">R$ {product.price.toLocaleString('pt-BR')}</p>
                <p className="text-[10px] font-bold text-ml-green uppercase mt-1">Frete Grátis</p>
              </div>
            )) : (
              <div className="col-span-full p-12 bg-white rounded-xl border border-dashed border-gray-300 text-center">
                <span className="material-symbols-outlined text-4xl text-gray-300 mb-4">inventory_2</span>
                <p className="text-gray-500 font-bold">Este vendedor ainda não possui anúncios ativos.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileView;
