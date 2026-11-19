import { useState } from 'react';
import { changePassword } from '../../services/apiService';
import { Card, SaveRow } from './fields';

export default function SecurityTab({ onPasswordChanged }: { onPasswordChanged: () => void }) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const inputClass = 'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-volt transition-all';

  const handleSave = async () => {
    setError('');
    if (newPassword.length < 4) {
      setError('Новый пароль должен быть не короче 4 символов');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Новые пароли не совпадают');
      return;
    }
    setSaving(true);
    try {
      await changePassword(currentPassword, newPassword);
      setSaved(true);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => {
        setSaved(false);
        onPasswordChanged();
      }, 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка смены пароля');
    }
    setSaving(false);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <Card title="Смена пароля админ-панели">
        <div>
          <label className="block text-white/60 text-sm font-medium mb-2">Текущий пароль</label>
          <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className={inputClass} autoComplete="current-password" />
        </div>
        <div>
          <label className="block text-white/60 text-sm font-medium mb-2">Новый пароль</label>
          <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className={inputClass} autoComplete="new-password" placeholder="Минимум 4 символа" />
        </div>
        <div>
          <label className="block text-white/60 text-sm font-medium mb-2">Повторите новый пароль</label>
          <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className={inputClass} autoComplete="new-password" />
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 text-red-400 text-sm">
            <i className="fas fa-exclamation-circle mr-2"></i>{error}
          </div>
        )}
        {saved && (
          <div className="bg-volt/10 border border-volt/30 rounded-xl px-4 py-3 text-volt text-sm">
            <i className="fas fa-check-circle mr-2"></i>Пароль изменён. Войдите заново с новым паролем.
          </div>
        )}

        <SaveRow onSave={handleSave} saving={saving} saved={false} hint="После смены потребуется повторный вход" />
      </Card>
    </div>
  );
}
