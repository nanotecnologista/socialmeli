
import React, { useState } from 'react';
import Header from './src/components/Header';
import Sidebar from './src/components/Sidebar';
import DashboardView from './src/components/DashboardView';
import NetworkView from './src/components/NetworkView';
import FeedView from './src/components/FeedView';
import CreatePublicationView from './src/components/CreatePublicationView';
import PromotionsView from './src/components/PromotionsView';
import LoginView from './src/components/LoginView';
import SignupView from './src/components/SignupView';
import SettingsView from './src/components/SettingsView';
import ProductDetailView from './src/components/ProductDetailView';
import ProfileView from './src/components/ProfileView';
import { ViewState, Product, NetworkUser, User } from './types';
import { CURRENT_USER } from './constants';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<User>(CURRENT_USER);
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedUser, setSelectedUser] = useState<NetworkUser | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setAuthMode('login');
  };

  const toggleSellerStatus = () => {
    setUser(prev => ({ ...prev, isSeller: true }));
  };

  const navigate = (view: ViewState) => {
    setCurrentView(view);
    setIsSidebarOpen(false); // Fecha o menu lateral no mobile após navegar
  };

  const openProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('product_detail');
  };

  const openProfile = (netUser: NetworkUser) => {
    setSelectedUser(netUser);
    setCurrentView('profile');
  };

  const renderView = () => {
    if (!isLoggedIn) {
      return authMode === 'login' 
        ? <LoginView onLogin={handleLogin} onSwitchToSignup={() => setAuthMode('signup')} /> 
        : <SignupView onSignup={handleLogin} onSwitchToLogin={() => setAuthMode('login')} />;
    }

    switch (currentView) {
      case 'dashboard':
        return <DashboardView user={user} onBecomeSeller={toggleSellerStatus} />;
      case 'network':
        return <NetworkView onUserClick={openProfile} />;
      case 'feed':
        return <FeedView onProductClick={openProduct} onSellerClick={openProfile} />;
      case 'create':
        return user.isSeller ? <CreatePublicationView /> : <DashboardView user={user} onBecomeSeller={toggleSellerStatus} />;
      case 'promotions':
        return user.isSeller ? <PromotionsView /> : <DashboardView user={user} onBecomeSeller={toggleSellerStatus} />;
      case 'settings':
        return <SettingsView onLogout={handleLogout} />;
      case 'product_detail':
        return selectedProduct ? <ProductDetailView product={selectedProduct} onBack={() => setCurrentView('feed')} /> : null;
      case 'profile':
        return selectedUser ? <ProfileView user={selectedUser} onBack={() => setCurrentView('network')} onProductClick={openProduct} /> : null;
      default:
        return <DashboardView user={user} onBecomeSeller={toggleSellerStatus} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-light">
      <Header 
        currentView={currentView} 
        onViewChange={navigate} 
        isLoggedIn={isLoggedIn}
        onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />
      
      <div className={`max-w-[1200px] mx-auto w-full flex grow gap-6 p-4 md:p-6 relative ${!isLoggedIn ? 'justify-center items-center' : ''}`}>
        {isLoggedIn && (
          <>
            {/* Overlay para mobile quando sidebar aberta */}
            {isSidebarOpen && (
              <div 
                className="fixed inset-0 bg-black/40 z-40 lg:hidden"
                onClick={() => setIsSidebarOpen(false)}
              ></div>
            )}
            
            {/* Sidebar responsiva */}
            <aside className={`
              fixed lg:static top-0 left-0 h-full w-64 shrink-0 bg-background-light lg:bg-transparent z-50 
              transition-transform duration-300 transform lg:translate-x-0
              ${isSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}
              lg:block p-4 lg:p-0
            `}>
              <div className="flex items-center justify-between mb-8 lg:hidden">
                 <h2 className="text-xl font-black">Menu</h2>
                 <button onClick={() => setIsSidebarOpen(false)} className="material-symbols-outlined">close</button>
              </div>
              <Sidebar currentView={currentView} onViewChange={navigate} isSeller={user.isSeller} />
            </aside>
          </>
        )}
        
        <main className={`flex-1 ${!isLoggedIn ? 'max-w-full' : 'overflow-hidden'}`}>
          {renderView()}
        </main>
      </div>
    </div>
  );
};

export default App;
