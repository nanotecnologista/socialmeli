
import React from 'react';
import { Product } from '@/types';

interface ProductDetailViewProps {
  product: Product;
  onBack: () => void;
}

const ProductDetailView: React.FC<ProductDetailViewProps> = ({ product, onBack }) => {
  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-ml-blue font-bold text-sm hover:underline mb-2"
      >
        <span className="material-symbols-outlined text-sm">arrow_back</span>
        Voltar para os resultados
      </button>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-[60%] p-10 flex flex-col items-center justify-center bg-gray-50 border-r border-gray-100">
             <span className="material-symbols-outlined text-9xl text-gray-300">{product.imageIcon}</span>
             <div className="mt-10 flex gap-2">
                <div className="size-16 border-2 border-ml-blue rounded bg-white flex items-center justify-center">
                   <span className="material-symbols-outlined text-gray-300">{product.imageIcon}</span>
                </div>
                <div className="size-16 border border-gray-200 rounded bg-white flex items-center justify-center opacity-40">
                   <span className="material-symbols-outlined text-gray-300">{product.imageIcon}</span>
                </div>
             </div>
          </div>

          <div className="flex-1 p-8 space-y-6">
            <div>
              <span className="text-xs text-gray-400 font-medium">Novo | {product.isVerified ? 'Vendedor Verificado' : 'Loja SocialMeli'}</span>
              <h1 className="text-2xl font-bold text-gray-900 mt-1">{product.name}</h1>
              <div className="flex items-center gap-1 mt-2 text-primary">
                 {[1,2,3,4,5].map(i => <span key={i} className="material-symbols-outlined text-sm fill-current">star</span>)}
                 <span className="text-gray-400 text-xs font-medium ml-2">(124 avaliações)</span>
              </div>
            </div>

            <div className="py-4">
               {product.originalPrice && (
                 <span className="text-sm text-gray-400 line-through">R$ {product.originalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
               )}
               <div className="flex items-baseline gap-2">
                 <p className="text-4xl font-black text-gray-900">R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                 {product.originalPrice && (
                    <span className="text-ml-green font-bold text-sm uppercase">Oferta</span>
                 )}
               </div>
               <p className="text-gray-900 text-sm mt-1">em 10x <span className="font-bold">R$ {(product.price / 10).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span> sem juros</p>
               <button className="text-ml-blue text-xs font-bold mt-2 hover:underline">Ver meios de pagamento</button>
            </div>

            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
               <span className="material-symbols-outlined text-ml-green">local_shipping</span>
               <div>
                 <p className="text-sm font-bold text-ml-green">Frete Grátis</p>
                 <p className="text-xs text-gray-500">Chegará entre terça e quarta-feira</p>
               </div>
            </div>

            <div className="space-y-3 pt-4">
               <button className="w-full py-4 bg-ml-blue hover:bg-blue-600 text-white font-black rounded-xl shadow-md transition-all">
                  Comprar Agora
               </button>
               <button className="w-full py-4 bg-blue-50 text-ml-blue hover:bg-blue-100 font-bold rounded-xl transition-all">
                  Adicionar ao Carrinho
               </button>
            </div>

            <div className="pt-6 border-t border-gray-100">
               <p className="text-xs text-gray-500">Vendido por <span className="text-ml-blue font-bold cursor-pointer">{product.seller}</span></p>
               <p className="text-xs text-gray-400 mt-1">Mais de 10.000 vendas concretizadas</p>
            </div>
          </div>
        </div>

        <div className="p-10 border-t border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Descrição</h3>
          <p className="text-gray-600 leading-relaxed text-sm">
            {product.description || "Este produto oferece uma experiência premium com alta performance e design elegante. Ideal para uso profissional ou lazer, garantindo satisfação e durabilidade."}
          </p>
          <ul className="mt-6 space-y-2 text-sm text-gray-600 list-disc pl-5">
            <li>Produto original com garantia</li>
            <li>Pronta entrega com envio imediato</li>
            <li>Acompanha todos os acessórios de fábrica</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailView;
