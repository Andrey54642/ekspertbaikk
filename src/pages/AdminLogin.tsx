import { useState } from 'react';
import { Link } from 'react-router-dom';
import { login } from '../services/apiService';

interface AdminLoginProps {
  onLogin: () => void;
}

export default function AdminLogin({ onLogin }: AdminLoginProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(password);
      sessionStorage.setItem('admin_auth', 'true');
      onLogin();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка авторизации');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-ink flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-ink-soft rounded-[2rem] border border-white/10 p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-volt rounded-3xl flex items-center justify-center mx-auto mb-4 -rotate-3">
              <i className="fas fa-lock text-ink text-2xl"></i>
            </div>
            <h1 className="font-display text-xl font-bold text-white mb-2 uppercase">Админ-панель</h1>
            <p className="text-white/40 text-sm">Эксперт Байк</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-white/60 text-sm font-medium mb-2">Пароль</label>
              <input
                type="password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(''); }}
                placeholder="Введите пароль"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-volt transition-all"
                autoFocus
              />
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-2xl px-4 py-3 text-red-400 text-sm">
                <i className="fas fa-exclamation-circle mr-2"></i>{error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-volt text-ink py-3.5 rounded-2xl font-bold transition-colors hover:bg-volt-dark disabled:opacity-50"
            >
              <i className={`fas ${loading ? 'fa-spinner fa-spin' : 'fa-sign-in-alt'} mr-2`}></i>
              {loading ? 'Проверка...' : 'Войти'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link to="/" className="text-white/40 hover:text-volt text-sm transition-colors">
              <i className="fas fa-arrow-left mr-1"></i>Вернуться на сайт
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
