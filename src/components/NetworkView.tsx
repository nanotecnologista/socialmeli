
import React, { useEffect, useMemo, useState } from 'react';
import type { AuthUser, NetworkUser } from '@/types';
import { ApiError } from '@/src/services/http';
import { getFollowersList, getFollowedList, unfollowUser } from '@/src/services/users';

interface NetworkViewProps {
  currentUser: AuthUser;
  onUserClick: (user: NetworkUser) => void;
  onSessionUpdate?: (session: AuthUser) => void;
  onGoToDiscover?: () => void;
}

const NetworkView: React.FC<NetworkViewProps> = ({ currentUser, onUserClick, onGoToDiscover }) => {
  const [activeTab, setActiveTab] = useState<'followers' | 'following'>('followers');
  const [users, setUsers] = useState<NetworkUser[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isSeller = currentUser.roles.includes('SELLER');
  const canSeeFollowers = isSeller;

  useEffect(() => {
    if (!canSeeFollowers) setActiveTab('following');
  }, [canSeeFollowers]);

  const headline = useMemo(() => {
    if (isSeller) return 'Veja quem te segue e também quem você segue.';
    return 'Como CUSTOMER, você só vê os vendedores que você segue.';
  }, [isSeller]);

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  useEffect(() => {
    let isMounted = true;

    async function run() {
      setIsLoading(true);
      setError(null);
      try {
        if (activeTab === 'followers') {
          const resp = await getFollowersList(currentUser.id);
          const mapped: NetworkUser[] = (resp.followers ?? []).map(f => ({
            id: f.userId,
            name: f.userName,
            isSeller: false,
            isFollowing: false,
            role: 'Follower',
            avatar: '',
          }));
          if (isMounted) setUsers(mapped);
        } else {
          const resp = await getFollowedList(currentUser.id);
          const mapped: NetworkUser[] = (resp.followed ?? []).map(f => ({
            id: f.userId,
            name: f.userName,
            isSeller: true,
            isFollowing: true,
            role: 'Seller',
            avatar: '',
          }));
          if (isMounted) setUsers(mapped);
        }
      } catch (err) {
        if (!isMounted) return;
        if (err instanceof ApiError) setError(err.message);
        else setError('Falha ao carregar dados da rede.');
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    if (activeTab === 'followers' && !canSeeFollowers) return;
    run();

    return () => {
      isMounted = false;
    };
  }, [activeTab, canSeeFollowers, currentUser.id]);

  const handleUnfollow = async (userIdToUnfollow: number) => {
    setError(null);
    try {
      await unfollowUser(currentUser.id, userIdToUnfollow, currentUser.id);
      setUsers(prev => prev.filter(u => u.id !== userIdToUnfollow));
    } catch (err) {
      if (err instanceof ApiError) setError(err.message);
      else setError('Falha ao deixar de seguir.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Minha Rede</h1>
        <p className="text-gray-500 text-sm font-medium">{headline}</p>
      </div>

      <div className="px-1">
        <button
          type="button"
          onClick={onGoToDiscover}
          disabled={!onGoToDiscover}
          className="flex items-center justify-center gap-2 rounded-lg h-10 px-4 bg-white border border-gray-200 text-gray-700 text-sm font-black hover:bg-gray-50 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <span className="material-symbols-outlined text-lg">travel_explore</span>
          Descobrir novos vendedores
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="border-b border-gray-100 px-8">
          <div className="flex gap-12">
            {canSeeFollowers && (
              <button 
                onClick={() => setActiveTab('followers')}
                className={`flex items-center justify-center border-b-4 pb-4 pt-5 transition-all ${
                  activeTab === 'followers' ? 'border-primary text-gray-900 font-black' : 'border-transparent text-gray-400 hover:text-gray-600 font-bold'
                }`}
              >
                <p className="text-sm tracking-tight">Seguidores</p>
              </button>
            )}
            <button 
              onClick={() => setActiveTab('following')}
              className={`flex items-center justify-center border-b-4 pb-4 pt-5 transition-all ${
                activeTab === 'following' ? 'border-primary text-gray-900 font-black' : 'border-transparent text-gray-400 hover:text-gray-600 font-bold'
              }`}
            >
              <p className="text-sm tracking-tight">Seguindo</p>
            </button>
          </div>
        </div>

        <div className="divide-y divide-gray-50">
          {error && (
            <div className="px-8 py-4 bg-red-50 text-red-700 text-sm font-bold">
              {error}
            </div>
          )}
          {isLoading && (
            <div className="px-8 py-8 text-gray-500 text-sm font-bold">Carregando…</div>
          )}
          {!isLoading && users.length === 0 && (
            <div className="px-8 py-10 text-gray-500 text-sm font-bold">
              {activeTab === 'followers' ? 'Você ainda não tem seguidores.' : 'Você ainda não segue nenhum vendedor.'}
            </div>
          )}
          {users.map((user) => (
            <div key={user.id} className="flex items-center gap-5 hover:bg-gray-50/50 px-8 py-5 transition-colors group">
              <div 
                onClick={() => onUserClick(user)}
                className="bg-ml-blue/10 text-ml-blue flex items-center justify-center rounded-full size-14 border-2 border-white shadow-sm cursor-pointer hover:ring-2 hover:ring-primary transition-all font-black text-lg"
              >
                {getInitials(user.name)}
              </div>
              
              <div className="flex flex-col flex-1 cursor-pointer" onClick={() => onUserClick(user)}>
                <div className="flex items-center gap-2">
                  <p className="text-gray-900 text-lg font-bold leading-none group-hover:text-ml-blue">{user.name}</p>
                  {user.isSeller && (
                    <span className="material-symbols-outlined text-ml-blue text-lg">verified</span>
                  )}
                </div>
                <p className="text-gray-400 text-xs font-bold uppercase mt-1 tracking-wider">{user.role}</p>
              </div>

              <div className="flex gap-3">
                {activeTab === 'following' && (
                  <button
                    onClick={() => handleUnfollow(user.id)}
                    className="flex items-center justify-center rounded-lg h-10 px-6 text-sm font-black transition-all shadow-sm active:scale-95 bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-600"
                  >
                    Deixar de Seguir
                  </button>
                )}
                <button 
                  onClick={() => onUserClick(user)}
                  className="flex items-center justify-center rounded-lg h-10 px-4 bg-white border border-gray-200 text-gray-600 text-sm font-bold hover:bg-gray-50 transition-colors"
                >
                  Ver Perfil
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NetworkView;
