
import React, { useState } from 'react';

interface LoginViewProps {
  onLogin: () => void;
  onSwitchToSignup: () => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLogin, onSwitchToSignup }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
      <div className="w-full max-w-[400px] bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
        <div className="p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Olá!</h2>
          <p className="text-gray-600 mb-8 text-sm">Digite seu e-mail e senha para entrar.</p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">E-mail ou Usuário</label>
              <input 
                required
                type="text" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-12 px-4 rounded-md border border-gray-300 focus:ring-2 focus:ring-ml-blue focus:border-ml-blue outline-none transition-all"
                placeholder="exemplo@email.com"
              />
            </div>
            
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Senha</label>
              <input 
                required
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-12 px-4 rounded-md border border-gray-300 focus:ring-2 focus:ring-ml-blue focus:border-ml-blue outline-none transition-all"
                placeholder="••••••••"
              />
            </div>

            <button 
              type="submit"
              className="w-full h-12 bg-ml-blue hover:bg-blue-600 text-white font-bold rounded-md shadow-sm transition-colors active:scale-[0.98]"
            >
              Entrar
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col items-center gap-4 text-center">
            <p className="text-sm text-gray-500">
              Novo por aqui? <button onClick={onSwitchToSignup} className="text-ml-blue font-bold hover:underline">Criar uma conta</button>
            </p>
          </div>
        </div>
      </div>
      <p className="mt-8 text-xs text-gray-400 tracking-wider">Acesso seguro SocialMeli ID</p>
    </div>
  );
};

export default LoginView;
