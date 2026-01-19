
import React, { useMemo, useState } from 'react';
import { Navigate, Outlet, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import Header from './src/components/Header';
import Sidebar from './src/components/Sidebar';
import DashboardView from './src/components/DashboardView';
import NetworkView from './src/components/NetworkView';
import FeedView from './src/components/FeedView';
import CreatePublicationView from './src/components/CreatePublicationView';
import PromotionsView from './src/components/PromotionsView';
import DiscoverSellersView from './src/components/DiscoverSellersView';
import LoginView from './src/components/LoginView';
import SignupView from './src/components/SignupView';
import SettingsView from './src/components/SettingsView';
import ProductDetailView from './src/components/ProductDetailView';
import ProfileView from './src/components/ProfileView';
import { ViewState, Product, NetworkUser, AuthUser } from './types';
import { clearSession, loadSession, saveSession } from './src/services/session';

function pathToView(pathname: string): ViewState {
  if (pathname.startsWith('/feed')) return 'feed';
  if (pathname.startsWith('/network')) return 'network';
  if (pathname.startsWith('/discover-sellers')) return 'discover_sellers';
  if (pathname.startsWith('/create')) return 'create';
  if (pathname.startsWith('/promotions')) return 'promotions';
  if (pathname.startsWith('/settings')) return 'settings';
  if (pathname.startsWith('/profile')) return 'profile';
  if (pathname.startsWith('/product')) return 'product_detail';
  if (pathname.startsWith('/signup')) return 'signup';
  if (pathname.startsWith('/login')) return 'login';
  return 'dashboard';
}

function viewToPath(view: ViewState): string {
  switch (view) {
    case 'dashboard':
      return '/dashboard';
    case 'feed':
      return '/feed';
    case 'network':
      return '/network';
    case 'discover_sellers':
      return '/discover-sellers';
    case 'create':
      return '/create';
    case 'promotions':
      return '/promotions';
    case 'settings':
      return '/settings';
    default:
      return '/dashboard';
  }
}

const App: React.FC = () => {
  const [session, setSession] = useState<AuthUser | null>(() => {
    try {
      return loadSession();
    } catch {
      return null;
    }
  });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const navigateRouter = useNavigate();

  const isLoggedIn = session != null;
  const isSeller = !!session?.roles?.includes('SELLER');
  const currentView = useMemo(() => pathToView(location.pathname), [location.pathname]);

  const handleAuthSuccess = (auth: AuthUser) => {
    saveSession(auth);
    setSession(auth);
    navigateRouter('/dashboard', { replace: true });
  };

  const handleSessionUpdate = (next: AuthUser) => {
    saveSession(next);
    setSession(next);
  };

  const handleLogout = () => {
    clearSession();
    setSession(null);
    navigateRouter('/login', { replace: true });
  };

  const navigate = (view: ViewState) => {
    // Proteções básicas por role
    if ((view === 'create' || view === 'promotions') && !isSeller) {
      navigateRouter('/dashboard');
      setIsSidebarOpen(false);
      return;
    }
    navigateRouter(viewToPath(view));
    setIsSidebarOpen(false); // Fecha o menu lateral no mobile após navegar
  };

  const openProduct = (product: Product) => {
    navigateRouter('/product', { state: { product } });
  };

  const openProfile = (netUser: NetworkUser) => {
    navigateRouter(`/profile/${netUser.id}`, { state: { user: netUser } });
  };

  const RequireAuth: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    if (!isLoggedIn) return <Navigate to="/login" replace />;
    return <>{children}</>;
  };

  const RequireSeller: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    if (!isSeller) return <Navigate to="/dashboard" replace />;
    return <>{children}</>;
  };

  const PublicShell: React.FC = () => {
    return (
      <div className="flex flex-col min-h-screen bg-background-light">
        <Header currentView={currentView} onViewChange={() => {}} isLoggedIn={false} />
        <div className="max-w-[1200px] mx-auto w-full flex grow gap-6 p-4 md:p-6 justify-center items-center">
          <main className="flex-1 max-w-full">
            <Outlet />
          </main>
        </div>
      </div>
    );
  };

  const AppShell: React.FC = () => {
    return (
      <div className="flex flex-col min-h-screen bg-background-light">
        <Header
          currentView={currentView}
          onViewChange={navigate}
          isLoggedIn={isLoggedIn}
          onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
          userName={session?.nickname}
        />

        <div className={`max-w-[1200px] mx-auto w-full flex grow gap-6 p-4 md:p-6 relative`}>
          <>
            {/* Overlay para mobile quando sidebar aberta */}
            {isSidebarOpen && (
              <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={() => setIsSidebarOpen(false)}></div>
            )}

            {/* Sidebar responsiva */}
            <aside
              className={`
              fixed lg:static top-0 left-0 h-full w-64 shrink-0 bg-background-light lg:bg-transparent z-50 
              transition-transform duration-300 transform lg:translate-x-0
              ${isSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}
              lg:block p-4 lg:p-0
            `}
            >
              <div className="flex items-center justify-between mb-8 lg:hidden">
                <h2 className="text-xl font-black">Menu</h2>
                <button onClick={() => setIsSidebarOpen(false)} className="material-symbols-outlined">
                  close
                </button>
              </div>
              <Sidebar currentView={currentView} onViewChange={navigate} isSeller={isSeller} />
            </aside>
          </>

          <main className="flex-1 overflow-hidden">
            <Outlet />
          </main>
        </div>
      </div>
    );
  };

  const ProfileRoute: React.FC = () => {
    const params = useParams();
    const sellerId = Number(params.sellerId);
    const st = (location.state as any) ?? {};
    const initialUser: NetworkUser =
      st.user ??
      ({
        id: Number.isFinite(sellerId) ? sellerId : 0,
        name: `Vendedor #${sellerId}`,
        avatar: '',
        isFollowing: false,
        isSeller: true,
        role: 'Seller',
      } as NetworkUser);

    if (!Number.isFinite(sellerId) || sellerId <= 0) {
      return <div className="bg-white rounded-xl border border-gray-200 p-8 text-gray-500 text-sm font-bold">Vendedor inválido.</div>;
    }

    return (
      <ProfileView
        currentUser={session!}
        user={initialUser}
        onBack={() => navigateRouter(-1)}
        onProductClick={openProduct}
        onSessionUpdate={handleSessionUpdate}
      />
    );
  };

  const ProductRoute: React.FC = () => {
    const st = (location.state as any) ?? {};
    const product: Product | undefined = st.product;
    if (!product) {
      return <div className="bg-white rounded-xl border border-gray-200 p-8 text-gray-500 text-sm font-bold">Produto não encontrado.</div>;
    }
    return <ProductDetailView product={product} onBack={() => navigateRouter(-1)} />;
  };

  return (
    <Routes>
      <Route path="/" element={<Navigate to={isLoggedIn ? '/dashboard' : '/login'} replace />} />

      <Route element={<PublicShell />}>
        <Route
          path="/login"
          element={
            isLoggedIn ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <LoginView onAuthSuccess={handleAuthSuccess} onSwitchToSignup={() => navigateRouter('/signup')} />
            )
          }
        />
        <Route
          path="/signup"
          element={
            isLoggedIn ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <SignupView onAuthSuccess={handleAuthSuccess} onSwitchToLogin={() => navigateRouter('/login')} />
            )
          }
        />
      </Route>

      <Route
        element={
          <RequireAuth>
            <AppShell />
          </RequireAuth>
        }
      >
        <Route path="/dashboard" element={<DashboardView user={session!} onSessionUpdate={handleSessionUpdate} onGoToCreate={() => navigateRouter('/create')} />} />
        <Route
          path="/feed"
          element={
            <FeedView
              currentUser={session!}
              onProductClick={openProduct}
              onSellerClick={openProfile}
              onSessionUpdate={handleSessionUpdate}
              onGoToDiscover={() => navigateRouter('/discover-sellers')}
            />
          }
        />
        <Route
          path="/network"
          element={
            <NetworkView
              currentUser={session!}
              onUserClick={openProfile}
              onSessionUpdate={handleSessionUpdate}
              onGoToDiscover={() => navigateRouter('/discover-sellers')}
            />
          }
        />
        <Route
          path="/discover-sellers"
          element={<DiscoverSellersView currentUser={session!} onSellerClick={openProfile} onSessionUpdate={handleSessionUpdate} />}
        />

        <Route
          path="/create"
          element={
            <RequireSeller>
              <CreatePublicationView currentUser={session!} />
            </RequireSeller>
          }
        />
        <Route
          path="/promotions"
          element={
            <RequireSeller>
              <PromotionsView currentUser={session!} onGoToCreate={() => navigateRouter('/create')} />
            </RequireSeller>
          }
        />
        <Route path="/settings" element={<SettingsView user={session!} onLogout={handleLogout} />} />
        <Route path="/profile/:sellerId" element={<ProfileRoute />} />
        <Route path="/product" element={<ProductRoute />} />
      </Route>

      <Route path="*" element={<Navigate to={isLoggedIn ? '/dashboard' : '/login'} replace />} />
    </Routes>
  );
};

export default App;
