
import React, { useState } from 'react';

interface SignupViewProps {
  onSignup: () => void;
  onSwitchToLogin: () => void;
}

const SignupView: React.FC<SignupViewProps> = ({ onSignup, onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('As senhas não coincidem.');
      return;
    }

    onSignup();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 py-10">
      <div className="w-full max-w-[440px] bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
        <div className="p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Crie sua conta</h2>
          <p className="text-gray-600 mb-8 text-sm">Junte-se à comunidade SocialMeli hoje.</p>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-red-50 text-red-600 text-xs font-bold p-3 rounded-md border border-red-100">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Nome Completo</label>
              <input 
                required
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full h-11 px-4 rounded-md border border-gray-300 focus:ring-2 focus:ring-ml-blue focus:border-ml-blue outline-none transition-all"
                placeholder="João da Silva"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">E-mail</label>
              <input 
                required
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full h-11 px-4 rounded-md border border-gray-300 focus:ring-2 focus:ring-ml-blue focus:border-ml-blue outline-none transition-all"
                placeholder="joao@exemplo.com.br"
              />
            </div>
            
            <div className="space-y-4">
              <div className="relative">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Senha (mín. 6 dígitos)</label>
                <input 
                  required
                  type={showPassword ? "text" : "password"} 
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="w-full h-11 px-4 pr-10 rounded-md border border-gray-300 focus:ring-2 focus:ring-ml-blue focus:border-ml-blue outline-none transition-all"
                  placeholder="••••••••"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-[34px] text-gray-400 hover:text-ml-blue"
                >
                  <span className="material-symbols-outlined text-xl">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Confirmar Senha</label>
                <input 
                  required
                  type={showPassword ? "text" : "password"} 
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  className="w-full h-11 px-4 rounded-md border border-gray-300 focus:ring-2 focus:ring-ml-blue focus:border-ml-blue outline-none transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full h-12 bg-primary hover:brightness-105 text-gray-900 font-bold rounded-md shadow-sm transition-all active:scale-[0.98] mt-4"
            >
              Criar Conta
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col items-center">
            <p className="text-sm text-gray-500">
              Já tem uma conta? <button onClick={onSwitchToLogin} className="text-ml-blue font-bold hover:underline">Fazer login</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupView;
