
import React, { useEffect, useMemo, useState } from 'react';
import type { AuthUser, NetworkUser, Product } from '@/types';
import { ApiError } from '@/src/services/http';
import { followUser, getFollowedList, getMe, getSellerProfile, unfollowUser } from '@/src/services/users';
import { saveSession } from '@/src/services/session';

interface ProfileViewProps {
  currentUser: AuthUser;
  user: NetworkUser;
  onBack: () => void;
  onProductClick: (product: Product) => void;
  onSessionUpdate?: (session: AuthUser) => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ currentUser, user, onBack, onProductClick, onSessionUpdate }) => {
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const [isFollowing, setIsFollowing] = useState<boolean>(user.isFollowing);
  const [profile, setProfile] = useState<{
    userId: number;
    name: string;
    userName: string;
    followersCount: number;
    followingCount: number;
    totalPosts: number;
    activePostsCount: number;
  } | null>(null);
  const [posts, setPosts] = useState<Product[]>([]);
  const [page, setPage] = useState(0);
  const [size] = useState(10);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isFollowBusy, setIsFollowBusy] = useState(false);

  // Backend now returns ONLY active posts (last 14 days) in `posts`, and paginates over them.
  const canLoadMore = (profile?.activePostsCount ?? 0) > posts.length;

  const sellerDisplayName = profile?.userName ?? user.name;
  const sellerHeaderName = profile?.name ?? user.name;

  const mapPostToProduct = (p: any): Product => {
    const hasPromo = !!p?.has_promo && typeof p?.discount === 'number';
    const originalPrice = hasPromo ? Number(p.price) / (1 - Number(p.discount ?? 0)) : undefined;
    return {
      id: String(p.post_id),
      name: p?.product?.product_name ?? 'Produto',
      category: p?.product?.type ?? 'Produto',
      price: Number(p.price ?? 0),
      originalPrice: hasPromo ? Math.round((originalPrice ?? 0) * 100) / 100 : undefined,
      promoLabel: hasPromo ? `${Math.round(Number(p.discount ?? 0) * 100)}% OFF` : undefined,
      date: String(p.date ?? ''),
      seller: sellerDisplayName,
      isVerified: true,
      imageIcon: 'inventory_2',
      description: p?.product?.notes,
    };
  };

  const loadPage = async (targetPage: number, mode: 'replace' | 'append') => {
    setIsLoading(true);
    setError(null);
    try {
      const resp = await getSellerProfile(user.id, { page: targetPage, size });
      setProfile({
        userId: resp.userId,
        name: resp.name,
        userName: resp.userName,
        followersCount: resp.followersCount,
        followingCount: resp.followingCount,
        totalPosts: resp.totalPosts,
        activePostsCount: resp.activePostsCount ?? 0,
      });
      const mapped = (resp.posts ?? []).map(mapPostToProduct);
      setPage(resp.page ?? targetPage);
      setPosts(prev => (mode === 'replace' ? mapped : [...prev, ...mapped]));
    } catch (err) {
      if (err instanceof ApiError) setError(err.message);
      else setError('Falha ao carregar perfil do vendedor.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    setPosts([]);
    setProfile(null);
    setPage(0);
    // Determine follow state from backend (source of truth).
    // The seller profile endpoint doesn't tell if current user follows the seller,
    // so we infer it from the followed list.
    (async () => {
      setIsFollowing(user.isFollowing);
      try {
        const followed = await getFollowedList(currentUser.id);
        const isFollowingNow = (followed.followed ?? []).some(f => f.userId === user.id);
        setIsFollowing(isFollowingNow);
      } catch {
        // fallback: keep prop-based value
      }
    })();

    loadPage(0, 'replace');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user.id]);

  const handleToggleFollow = async () => {
    setIsFollowBusy(true);
    setError(null);
    try {
      if (isFollowing) {
        await unfollowUser(currentUser.id, user.id, currentUser.id);
        setIsFollowing(false);
        setProfile(prev => (prev ? { ...prev, followersCount: Math.max(0, (prev.followersCount ?? 0) - 1) } : prev));
      } else {
        await followUser(currentUser.id, user.id, currentUser.id);
        setIsFollowing(true);
        setProfile(prev => (prev ? { ...prev, followersCount: (prev.followersCount ?? 0) + 1 } : prev));
      }
      const refreshed = await getMe();
      if (onSessionUpdate) onSessionUpdate(refreshed);
      else saveSession(refreshed);
    } catch (err) {
      if (err instanceof ApiError) setError(err.message);
      else setError('Falha ao atualizar follow.');
    } finally {
      setIsFollowBusy(false);
    }
  };

  const showFollowers = user.isSeller;
  const followersCount = profile?.followersCount ?? 0;
  const followingCount = profile?.followingCount ?? 0;
  const totalPosts = profile?.totalPosts ?? 0;
  const activePostsCount = profile?.activePostsCount ?? 0;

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
             {getInitials(sellerHeaderName)}
          </div>
        </div>
        
        <div className="pt-16 px-8 pb-8 flex flex-col md:flex-row justify-between items-start gap-8">
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-black text-gray-900 tracking-tight">{sellerHeaderName}</h2>
              {user.isSeller && (
                <span className="bg-blue-50 text-ml-blue text-[10px] font-black uppercase px-2 py-1 rounded-md border border-blue-100">Vendedor Verificado</span>
              )}
            </div>
            <p className="text-gray-400 text-sm font-bold uppercase mt-1 tracking-widest">{user.role}</p>
            
            <div className="flex gap-10 mt-8">
               {showFollowers && (
                 <div className="text-center">
                   <p className="text-2xl font-black text-gray-900">{followersCount}</p>
                   <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Seguidores</p>
                 </div>
               )}
               <div className="text-center border-l border-gray-100 pl-10">
                 <p className="text-2xl font-black text-gray-900">{followingCount}</p>
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Seguindo</p>
               </div>
            </div>
          </div>
          
          <div className="flex gap-3">
            {user.isSeller && (
              <button
                type="button"
                disabled={isFollowBusy}
                onClick={handleToggleFollow}
                className={`h-12 px-8 rounded-xl font-black text-sm transition-all shadow-md active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed ${
                isFollowing 
                  ? 'bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-600 border border-gray-200' 
                  : 'bg-ml-blue text-white hover:brightness-105'
              }`}>
                {isFollowing ? 'Deixar de Seguir' : 'Seguir Vendedor'}
              </button>
            )}
          </div>
        </div>
      </div>

      {user.isSeller && (
        <div className="space-y-6">
          <div className="flex items-end justify-between px-1">
            <h3 className="text-xl font-black text-gray-900">Publicações ativas (últimos 14 dias)</h3>
            <div className="text-right">
              <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Total: {totalPosts}</div>
              <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Ativas: {activePostsCount}</div>
            </div>
          </div>
          {error && (
            <div className="bg-red-50 text-red-700 text-sm font-bold p-4 rounded-xl border border-red-100">
              {error}
            </div>
          )}
          {isLoading && posts.length === 0 && (
            <div className="bg-white rounded-xl border border-gray-200 p-8 text-gray-500 text-sm font-bold">
              Carregando publicações…
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.length > 0 ? posts.map((product) => (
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
                {product.originalPrice && (
                  <p className="text-xs text-gray-400 line-through font-bold">
                    R$ {product.originalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </p>
                )}
                <p className="text-xl font-black text-gray-900">R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                {product.promoLabel && (
                  <p className="text-[10px] font-black text-ml-green uppercase mt-1">{product.promoLabel}</p>
                )}
                <p className="text-[10px] font-bold text-ml-green uppercase mt-1">Frete Grátis</p>
              </div>
            )) : (
              <div className="col-span-full p-12 bg-white rounded-xl border border-dashed border-gray-300 text-center">
                <span className="material-symbols-outlined text-4xl text-gray-300 mb-4">inventory_2</span>
                <p className="text-gray-500 font-bold">Este vendedor ainda não possui anúncios ativos nos últimos 14 dias.</p>
              </div>
            )}
          </div>
          {canLoadMore && (
            <div className="flex justify-center pt-2">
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
      )}
    </div>
  );
};

export default ProfileView;
