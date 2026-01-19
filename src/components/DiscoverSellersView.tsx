import React, { useEffect, useMemo, useState } from 'react';
import type { AuthUser, NetworkUser } from '@/types';
import { ApiError } from '@/src/services/http';
import { followUser, getMe, getSellersToDiscover } from '@/src/services/users';
import { saveSession } from '@/src/services/session';

interface DiscoverSellersViewProps {
  currentUser: AuthUser;
  onSellerClick: (seller: NetworkUser) => void;
  onSessionUpdate?: (session: AuthUser) => void;
}

const DiscoverSellersView: React.FC<DiscoverSellersViewProps> = ({ currentUser, onSellerClick, onSessionUpdate }) => {
  const [items, setItems] = useState<{ id: number; name: string; followersCount: number }[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [size] = useState(10);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [followBusyIds, setFollowBusyIds] = useState<number[]>([]);

  const canLoadMore = items.length < total;
  const headline = useMemo(() => {
    return 'Sugestões de vendedores que você ainda não segue.';
  }, []);

  const loadPage = async (targetPage: number, mode: 'replace' | 'append') => {
    setIsLoading(true);
    setError(null);
    try {
      const resp = await getSellersToDiscover(currentUser.id, { page: targetPage, size });
      const mapped = (resp.sellers ?? []).map(s => ({
        id: s.user_id,
        name: s.user_name,
        followersCount: s.followers_count ?? 0,
      }));

      setTotal(resp.total ?? mapped.length);
      setPage(resp.page ?? targetPage);
      setItems(prev => {
        if (mode === 'replace') return mapped;
        const existing = new Set(prev.map(x => x.id));
        const appended = mapped.filter(x => !existing.has(x.id));
        return [...prev, ...appended];
      });
    } catch (err) {
      if (err instanceof ApiError) setError(err.message);
      else setError('Falha ao carregar vendedores.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadPage(0, 'replace');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser.id]);

  const handleFollow = async (sellerId: number) => {
    setError(null);
    setFollowBusyIds(prev => (prev.includes(sellerId) ? prev : [...prev, sellerId]));
    try {
      await followUser(currentUser.id, sellerId, currentUser.id);
      setItems(prev => prev.filter(s => s.id !== sellerId));
      setTotal(t => Math.max(0, t - 1));
      const refreshed = await getMe();
      if (onSessionUpdate) onSessionUpdate(refreshed);
      else saveSession(refreshed);
    } catch (err) {
      if (err instanceof ApiError) setError(err.message);
      else setError('Falha ao seguir vendedor.');
    } finally {
      setFollowBusyIds(prev => prev.filter(id => id !== sellerId));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Descobrir Vendedores</h1>
        <p className="text-gray-500 text-sm font-medium">{headline}</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-8 py-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="text-sm font-bold text-gray-700">
            Total: <span className="font-black">{total}</span>
          </div>
          <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">
            Mostrando {Math.min(items.length, total)} de {total}
          </div>
        </div>

        {error && <div className="px-8 py-4 bg-red-50 text-red-700 text-sm font-bold">{error}</div>}
        {isLoading && <div className="px-8 py-8 text-gray-500 text-sm font-bold">Carregando…</div>}
        {!isLoading && items.length === 0 && !error && (
          <div className="px-8 py-10 text-gray-500 text-sm font-bold">
            Nenhum vendedor novo encontrado. Você já segue todos disponíveis.
          </div>
        )}

        <div className="divide-y divide-gray-50">
          {items.map((s) => {
            const busy = followBusyIds.includes(s.id);
            const initials = s.name
              .split(' ')
              .map(n => n[0])
              .join('')
              .toUpperCase()
              .slice(0, 2);
            return (
              <div key={s.id} className="flex items-center gap-5 hover:bg-gray-50/50 px-8 py-5 transition-colors group">
                <div
                  onClick={() => onSellerClick({ id: s.id, name: s.name, avatar: '', isFollowing: false, isSeller: true, role: 'Seller' })}
                  className="bg-ml-blue/10 text-ml-blue flex items-center justify-center rounded-full size-14 border-2 border-white shadow-sm cursor-pointer hover:ring-2 hover:ring-primary transition-all font-black text-lg"
                >
                  {initials || 'V'}
                </div>

                <div
                  className="flex flex-col flex-1 cursor-pointer"
                  onClick={() => onSellerClick({ id: s.id, name: s.name, avatar: '', isFollowing: false, isSeller: true, role: 'Seller' })}
                >
                  <div className="flex items-center gap-2">
                    <p className="text-gray-900 text-lg font-bold leading-none group-hover:text-ml-blue">{s.name}</p>
                    <span className="material-symbols-outlined text-ml-blue text-lg">verified</span>
                  </div>
                  <p className="text-gray-400 text-xs font-bold uppercase mt-1 tracking-wider">{s.followersCount} seguidores</p>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => onSellerClick({ id: s.id, name: s.name, avatar: '', isFollowing: false, isSeller: true, role: 'Seller' })}
                    className="flex items-center justify-center rounded-lg h-10 px-4 bg-white border border-gray-200 text-gray-600 text-sm font-bold hover:bg-gray-50 transition-colors"
                  >
                    Ver Perfil
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => handleFollow(s.id)}
                    className="flex items-center justify-center rounded-lg h-10 px-6 text-sm font-black transition-all shadow-sm active:scale-95 bg-ml-blue text-white hover:bg-ml-blue/90 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {busy ? 'Seguindo…' : 'Seguir'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {canLoadMore && (
          <div className="px-8 py-5 border-t border-gray-100 flex justify-center">
            <button
              type="button"
              onClick={() => loadPage(page + 1, 'append')}
              disabled={isLoading}
              className="flex items-center justify-center rounded-lg h-10 px-6 text-sm font-black transition-all shadow-sm active:scale-95 bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Carregando…' : 'Carregar mais'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiscoverSellersView;

