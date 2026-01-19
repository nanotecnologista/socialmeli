
import React, { useEffect, useMemo, useState } from 'react';
import type { AuthUser } from '@/types';
import { ApiError } from '@/src/services/http';
import { getCategories, type Category } from '@/src/services/categories';
import { createProduct } from '@/src/services/products';
import { publish, publishPromo } from '@/src/services/posts';

interface CreatePublicationViewProps {
  currentUser: AuthUser;
}

function formatToday(): string {
  const d = new Date();
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = String(d.getFullYear());
  return `${dd}-${mm}-${yyyy}`;
}

const CreatePublicationView: React.FC<CreatePublicationViewProps> = ({ currentUser }) => {
  const isSeller = currentUser.roles.includes('SELLER');
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoadingCats, setIsLoadingCats] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [categoryId, setCategoryId] = useState<number | ''>('');
  const [brand, setBrand] = useState('');
  const [color, setColor] = useState('');
  const [notes, setNotes] = useState('');
  const [price, setPrice] = useState<number | ''>('');
  const [isPromo, setIsPromo] = useState(false);
  const [discount, setDiscount] = useState<number | ''>('');

  useEffect(() => {
    let isMounted = true;
    async function run() {
      setIsLoadingCats(true);
      setError(null);
      try {
        const resp = await getCategories();
        if (isMounted) setCategories(resp);
      } catch (err) {
        if (!isMounted) return;
        if (err instanceof ApiError) setError(err.message);
        else setError('Falha ao carregar categorias.');
      } finally {
        if (isMounted) setIsLoadingCats(false);
      }
    }
    run();
    return () => {
      isMounted = false;
    };
  }, []);

  const selectedCategory = useMemo(() => categories.find(c => c.id === categoryId) ?? null, [categories, categoryId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!isSeller) {
      setError('Somente usuários com perfil SELLER podem anunciar.');
      return;
    }
    if (!title.trim()) {
      setError('Informe o título do anúncio.');
      return;
    }
    if (categoryId === '') {
      setError('Selecione uma categoria.');
      return;
    }
    if (price === '' || Number(price) <= 0) {
      setError('Informe um preço válido.');
      return;
    }
    if (isPromo) {
      const d = discount === '' ? NaN : Number(discount);
      if (!Number.isFinite(d) || d <= 0 || d >= 1) {
        setError('Informe um desconto válido (ex: 0.25 para 25%).');
        return;
      }
    }

    setIsSubmitting(true);
    try {
      // 1) cria o produto (MySQL)
      const created = await createProduct(currentUser.id, {
        name: title.trim(),
        description: notes.trim(),
        price: Number(price),
        categoryId: Number(categoryId),
        brand: brand.trim() || undefined,
        color: color.trim() || undefined,
        notes: notes.trim() || undefined,
      });

      // 2) publica o post (Mongo)
      const commonBody: any = {
        userId: currentUser.id,
        date: formatToday(),
        product: {
          productId: created.id,
          productName: created.name,
          type: selectedCategory?.name,
          brand: brand.trim() || undefined,
          color: color.trim() || undefined,
          notes: notes.trim() || undefined,
        },
        category: Number(categoryId),
        price: Number(price),
      };

      if (isPromo) {
        await publishPromo(
          {
            ...commonBody,
            hasPromo: true,
            discount: Number(discount),
          },
          currentUser.id,
        );
      } else {
        await publish(commonBody, currentUser.id);
      }

      setSuccess('Publicado com sucesso.');
      setTitle('');
      setCategoryId('');
      setBrand('');
      setColor('');
      setNotes('');
      setPrice('');
      setIsPromo(false);
      setDiscount('');
    } catch (err) {
      if (err instanceof ApiError) setError(err.message);
      else setError('Falha ao publicar. Verifique a API e o payload esperado no Swagger.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-[800px] mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Criar Novo Anúncio</h1>
          <p className="text-gray-500 text-base font-medium">Anuncie seu produto no marketplace e comece a vender agora.</p>
        </div>
        <button className="flex items-center gap-2 text-ml-blue font-bold text-sm hover:underline">
          <span className="material-symbols-outlined text-sm">info</span>
          Guia de Publicação
        </button>
      </div>

      <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        {!isSeller && (
          <div className="mb-6 bg-yellow-50 border border-yellow-200 text-yellow-900 p-4 rounded-lg text-sm font-bold">
            Você está logado como <span className="font-black">CUSTOMER</span>. Para anunciar produtos, o backend precisa te conceder a role <span className="font-black">SELLER</span>.
          </div>
        )}

        {error && (
          <div className="mb-6 bg-red-50 border border-red-100 text-red-700 p-4 rounded-lg text-sm font-bold">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-6 bg-green-50 border border-green-100 text-green-700 p-4 rounded-lg text-sm font-bold">
            {success}
          </div>
        )}

        <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
          <div className="bg-blue-50 border-l-4 border-ml-blue p-4 rounded-r-lg">
            <div className="flex items-center">
              <span className="material-symbols-outlined text-ml-blue mr-3">lightbulb</span>              
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-1 md:col-span-2">
              <label className="block mb-2 text-gray-900 text-xs font-bold uppercase tracking-wider">Título do Anúncio</label>
              <input 
                className="w-full h-12 rounded-lg border border-gray-300 px-4 text-base focus:border-ml-blue focus:ring-1 focus:ring-ml-blue outline-none transition-colors" 
                placeholder="Ex: Samsung Galaxy S23 Ultra" 
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="col-span-1">
              <label className="block mb-2 text-gray-900 text-xs font-bold uppercase tracking-wider">Categoria</label>
              <select
                disabled={isLoadingCats}
                value={categoryId === '' ? '' : String(categoryId)}
                onChange={(e) => setCategoryId(e.target.value ? Number(e.target.value) : '')}
                className="w-full h-12 rounded-lg border border-gray-300 px-4 text-base focus:border-ml-blue focus:ring-1 focus:ring-ml-blue outline-none transition-colors disabled:bg-gray-50"
              >
                <option value="">{isLoadingCats ? 'Carregando…' : 'Selecione'}</option>
                {categories.map((c) => (
                  <option key={c.id} value={String(c.id)}>{c.name}</option>
                ))}
              </select>
            </div>
            <div className="col-span-1">
              <label className="block mb-2 text-gray-900 text-xs font-bold uppercase tracking-wider">Marca</label>
              <input
                className="w-full h-12 rounded-lg border border-gray-300 px-4 text-base focus:border-ml-blue focus:ring-1 focus:ring-ml-blue outline-none transition-colors"
                placeholder="Ex: Samsung"
                type="text"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
              />
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
              <div className="col-span-1">
                <label className="block mb-2 text-gray-900 text-xs font-bold uppercase tracking-wider">Preço de Venda</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">R$</span>
                  <input
                    className="w-full h-12 rounded-lg border border-gray-300 pl-10 pr-4 text-base focus:border-ml-blue focus:ring-1 focus:ring-ml-blue outline-none transition-colors"
                    placeholder="0,00"
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value === '' ? '' : Number(e.target.value))}
                    min={0}
                    step="0.01"
                  />
                </div>
              </div>
              <div className="col-span-1">
                <label className="flex items-center gap-3 cursor-pointer h-12">
                  <input
                    className="size-5 rounded text-ml-blue focus:ring-ml-blue border-gray-300 transition-all"
                    type="checkbox"
                    checked={isPromo}
                    onChange={(e) => setIsPromo(e.target.checked)}
                  />
                  <span className="text-gray-900 font-bold text-sm">Este é um item promocional</span>
                </label>
              </div>
            </div>
            {isPromo && (
              <div className="mt-4">
                <label className="block mb-2 text-gray-900 text-xs font-bold uppercase tracking-wider">Desconto (0.25 = 25%)</label>
                <input
                  className="w-full h-12 rounded-lg border border-gray-300 px-4 text-base focus:border-ml-blue focus:ring-1 focus:ring-ml-blue outline-none transition-colors"
                  placeholder="0.25"
                  type="number"
                  min={0}
                  max={1}
                  step="0.01"
                  value={discount}
                  onChange={(e) => setDiscount(e.target.value === '' ? '' : Number(e.target.value))}
                />
              </div>
            )}
          </div>

          <div>
            <label className="block mb-2 text-gray-900 text-xs font-bold uppercase tracking-wider">Descrição do Produto</label>
            <textarea
              className="w-full rounded-lg border border-gray-300 p-4 text-base focus:border-ml-blue focus:ring-1 focus:ring-ml-blue outline-none transition-colors resize-none"
              placeholder="Conte mais detalhes sobre o seu produto para os compradores..."
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            ></textarea>
          </div>

          <div>
            <label className="block mb-2 text-gray-900 text-xs font-bold uppercase tracking-wider">Cor (opcional)</label>
            <input
              className="w-full h-12 rounded-lg border border-gray-300 px-4 text-base focus:border-ml-blue focus:ring-1 focus:ring-ml-blue outline-none transition-colors"
              placeholder="Ex: Preto"
              type="text"
              value={color}
              onChange={(e) => setColor(e.target.value)}
            />
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-end gap-4 border-t border-gray-100">
            <button className="w-full sm:w-auto px-8 py-3 rounded-lg text-gray-500 font-bold hover:bg-gray-100 transition-colors" type="button">
              Salvar Rascunho
            </button>
            <button
              disabled={isSubmitting || !isSeller}
              className="w-full sm:w-[240px] bg-ml-blue hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-black py-4 rounded-xl shadow-md transition-all active:scale-[0.98]"
              type="submit"
            >
              {isSubmitting ? 'Publicando…' : 'Publicar Agora'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default CreatePublicationView;
