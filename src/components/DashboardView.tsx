
import React, { useEffect, useMemo, useState } from 'react';
import type { AuthUser } from '@/types';
import { ApiError } from '@/src/services/http';
import { activateSeller, getMe } from '@/src/services/users';
import { saveSession } from '@/src/services/session';
import { getPostsCount } from '@/src/services/posts';
import type { MyProduct } from '@/src/services/products';
import { getMyProductsList } from '@/src/services/products';

interface DashboardViewProps {
  user: AuthUser;
  onSessionUpdate?: (session: AuthUser) => void;
  onGoToCreate?: () => void;
}

function normalizeRoles(raw: unknown): AuthUser['roles'] {
  const arr = Array.isArray(raw) ? (raw as unknown[]) : [];
  const normalized = arr
    .map(r => String(r).toUpperCase())
    .map(r => (r === 'BUYER' ? 'CUSTOMER' : r))
    .filter(r => r === 'CUSTOMER' || r === 'SELLER') as AuthUser['roles'];
  return normalized.length ? normalized : ['CUSTOMER'];
}

const DashboardView: React.FC<DashboardViewProps> = ({ user, onSessionUpdate, onGoToCreate }) => {
  const isSeller = user.roles.includes('SELLER');
  const isCustomerOnly = useMemo(() => {
    return !isSeller && user.roles.length === 1 && user.roles[0] === 'CUSTOMER';
  }, [isSeller, user.roles]);

  const [isActivating, setIsActivating] = useState(false);
  const [banner, setBanner] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [activePostsCount, setActivePostsCount] = useState<number | null>(null);
  const [myProducts, setMyProducts] = useState<MyProduct[]>([]);
  const [isLoadingMyProducts, setIsLoadingMyProducts] = useState(false);
  const [myProductsError, setMyProductsError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    async function run() {
      if (!isSeller) {
        if (isMounted) setActivePostsCount(null);
        return;
      }
      try {
        const [postsRes, meRes] = await Promise.allSettled([getPostsCount(user.id), getMe()]);

        if (!isMounted) return;

        if (postsRes.status === 'fulfilled') {
          setActivePostsCount(postsRes.value.posts_count ?? 0);
        } else {
          // if the endpoint fails, keep a neutral fallback instead of breaking the dashboard
          setActivePostsCount(0);
        }

        if (meRes.status === 'fulfilled') {
          if (onSessionUpdate) onSessionUpdate(meRes.value);
          else saveSession(meRes.value);
        }
      } catch {
        if (!isMounted) return;
        setActivePostsCount(0);
      }
    }
    run();
    return () => {
      isMounted = false;
    };
  }, [isSeller, user.id]);

  useEffect(() => {
    let isMounted = true;
    async function run() {
      if (!isSeller) {
        if (isMounted) {
          setMyProducts([]);
          setIsLoadingMyProducts(false);
          setMyProductsError(null);
        }
        return;
      }
      setIsLoadingMyProducts(true);
      setMyProductsError(null);
      try {
        const resp = await getMyProductsList({ page: 0, size: 4, sort: 'name,asc' });
        if (!isMounted) return;
        setMyProducts(resp.content ?? []);
      } catch (err) {
        if (!isMounted) return;
        if (err instanceof ApiError) setMyProductsError(err.message);
        else setMyProductsError('Falha ao carregar seus anúncios.');
        setMyProducts([]);
      } finally {
        if (isMounted) setIsLoadingMyProducts(false);
      }
    }
    run();
    return () => {
      isMounted = false;
    };
  }, [isSeller]);

  const handleActivateSeller = async () => {
    setBanner(null);
    setIsActivating(true);
    try {
      await activateSeller(user.id, user.id);
      const refreshed = await getMe();
      if (onSessionUpdate) onSessionUpdate(refreshed);
      else saveSession(refreshed);

      setBanner({ type: 'success', message: 'Você se tornou vendedor com sucesso!' });
      window.setTimeout(() => setBanner(null), 4000);
    } catch (err) {
      if (err instanceof ApiError) setBanner({ type: 'error', message: err.message });
      else setBanner({ type: 'error', message: 'Falha ao ativar perfil de vendedor.' });
    } finally {
      setIsActivating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Card de Boas-vindas */}
      <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
        {banner && (
          <div
            className={`mb-6 rounded-xl px-6 py-4 text-sm font-bold border ${
              banner.type === 'success'
                ? 'bg-green-50 text-green-700 border-green-200'
                : 'bg-red-50 text-red-700 border-red-200'
            }`}
          >
            {banner.message}
          </div>
        )}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex gap-6 items-center">
            <div className="size-20 rounded-full bg-ml-blue/10 flex items-center justify-center overflow-hidden border-4 border-white shadow-md shrink-0 font-black text-2xl text-ml-blue">
              {user.nickname.charAt(0)}
            </div>
            <div>
              <h2 className="text-2xl font-black text-gray-900 leading-tight">Olá, {user.nickname}!</h2>
              <p className="text-gray-500 text-sm mt-1">
                {isSeller 
                  ? "Bem-vindo ao seu painel de vendas profissional." 
                  : "Acompanhe suas conexões e veja as novidades dos vendedores."}
              </p>
            </div>
          </div>
          {isCustomerOnly && (
            <div className="bg-gray-50 border border-gray-200 text-gray-600 px-6 py-4 rounded-xl text-sm font-bold flex flex-col gap-3">
              <div>
                Seu perfil atual é <span className="font-black">CUSTOMER</span>. Para anunciar, você precisa do perfil{' '}
                <span className="font-black">SELLER</span>.
              </div>
              <button
                onClick={handleActivateSeller}
                disabled={isActivating}
                className="flex items-center justify-center rounded-lg h-11 px-6 text-sm font-black transition-all shadow-sm active:scale-95 bg-ml-blue text-white hover:bg-ml-blue/90 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isActivating ? 'Ativando…' : 'Tornar-me vendedor'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Grid de Estatísticas */}
      <div className={`grid grid-cols-1 md:grid-cols-2 ${isSeller ? 'lg:grid-cols-3' : 'lg:grid-cols-2'} gap-6`}>
        {isSeller && (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center text-center">
            <div className="size-14 bg-blue-50 text-ml-blue rounded-full flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-2xl">group</span>
            </div>
            <span className="text-3xl font-black text-gray-900">{user.followersCount ?? 0}</span>
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-1">Seguidores</span>
          </div>
        )}
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center text-center">
          <div className="size-14 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-4">
            <span className="material-symbols-outlined text-2xl">person_add</span>
          </div>
          <span className="text-3xl font-black text-gray-900">{user.followingCount ?? 0}</span>
          <span className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-1">Seguindo</span>
        </div>

        {isSeller && (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center text-center">
            <div className="size-14 bg-orange-50 text-orange-500 rounded-full flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-2xl">inventory_2</span>
            </div>
            <span className="text-3xl font-black text-gray-900">{activePostsCount ?? '—'}</span>
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-1">Anúncios Ativos</span>
          </div>
        )}
      </div>

      {/* Meus Anúncios (Apenas se for Vendedor) */}
      {isSeller && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-8 py-5 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-bold text-gray-900">Seus Anúncios</h3>
            <button
              type="button"
              onClick={onGoToCreate}
              className="text-xs font-bold text-ml-blue hover:underline disabled:opacity-60 disabled:cursor-not-allowed"
              disabled={!onGoToCreate}
            >
              Ver Todos
            </button>
          </div>
          {myProductsError && (
            <div className="px-8 py-4 bg-red-50 text-red-700 text-sm font-bold">{myProductsError}</div>
          )}
          {isLoadingMyProducts && (
            <div className="px-8 py-8 text-gray-500 text-sm font-bold">Carregando…</div>
          )}
          {!isLoadingMyProducts && myProducts.length === 0 && !myProductsError && (
            <div className="px-8 py-10 text-gray-500 text-sm font-bold">
              você ainda não tem postagens publicadas.
            </div>
          )}
          {!isLoadingMyProducts && myProducts.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-8">
              {myProducts.map(p => (
                <div key={p.id} className="border border-gray-100 rounded-lg p-4 hover:shadow-md transition-all group cursor-pointer">
                  <div className="aspect-square bg-gray-50 rounded flex items-center justify-center mb-3">
                    <span className="material-symbols-outlined text-3xl text-gray-300 group-hover:scale-110 transition-transform">
                      inventory_2
                    </span>
                  </div>
                  <p className="text-sm font-bold text-gray-900 line-clamp-1 group-hover:text-ml-blue">{p.name}</p>
                  <p className="text-lg font-bold text-gray-900 mt-2">R$ {Number(p.price ?? 0).toLocaleString('pt-BR')}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DashboardView;
