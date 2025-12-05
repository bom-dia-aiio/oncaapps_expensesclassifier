import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });

        if (error) throw error;

        alert('Conta criada! Verifique seu email para confirmar (ou faça login se já confirmou).');
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        navigate('/app');
      }
    } catch (err: any) {
      setError(err.message || 'Erro ao fazer login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-deep flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-dark-surface rounded-2xl p-8 shadow-neon border border-dark-surface2">
          <h1 className="text-3xl font-display font-bold text-neon mb-2 text-center">
            Despesas Classificadas
          </h1>
          <p className="text-neutral-light text-center mb-8 opacity-80">
            {isSignUp ? 'Criar nova conta' : 'Faça login para continuar'}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-neutral-light mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 bg-dark-surface2 border border-dark-surface2 rounded-xl text-neutral-light placeholder-gray-500 focus:outline-none focus:border-neon focus:ring-2 focus:ring-neon/20 transition-all"
                placeholder="seu@email.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-neutral-light mb-2">
                Senha
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full px-4 py-3 bg-dark-surface2 border border-dark-surface2 rounded-xl text-neutral-light placeholder-gray-500 focus:outline-none focus:border-neon focus:ring-2 focus:ring-neon/20 transition-all"
                placeholder="••••••"
              />
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-neon text-dark-deep font-semibold py-3 px-6 rounded-xl hover:shadow-neon transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Carregando...' : isSignUp ? 'Criar Conta' : 'Entrar'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-neon hover:underline text-sm"
            >
              {isSignUp ? 'Já tem conta? Faça login' : 'Não tem conta? Criar conta'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

