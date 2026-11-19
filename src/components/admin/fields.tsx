import { ReactNode, useEffect, useState } from 'react';
import { useBikes } from '../../context/BikeContext';
import { SiteContent } from '../../types';

const inputClass = 'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-volt transition-all';
const labelClass = 'block text-white/60 text-sm font-medium mb-2';

export const FA_ICONS = [
  'fa-phone', 'fa-mobile-screen', 'fa-id-card', 'fa-key', 'fa-face-grin-stars', 'fa-gears',
  'fa-screwdriver-wrench', 'fa-wrench', 'fa-car-battery', 'fa-battery-full', 'fa-battery-three-quarters',
  'fa-microchip', 'fa-plug', 'fa-shield-halved', 'fa-bolt', 'fa-handshake', 'fa-gauge-high',
  'fa-arrow-right-arrow-left', 'fa-sack-dollar', 'fa-fan', 'fa-display', 'fa-circle-stop',
  'fa-cart-shopping', 'fa-heart-pulse', 'fa-road', 'fa-motorcycle', 'fa-triangle-exclamation',
  'fa-user-check', 'fa-money-bill-wave', 'fa-list', 'fa-location-dot', 'fa-clock', 'fa-bicycle',
  'fa-comment-dots', 'fa-gear', 'fa-star', 'fa-thumbs-up', 'fa-circle-check', 'fa-calendar',
  'fa-route', 'fa-toolbox', 'fa-tower-broadcast', 'fa-headset', 'fa-magnet',
];

export function Card({ title, action, children }: { title?: string; action?: ReactNode; children: ReactNode }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
      {(title || action) && (
        <div className="flex items-center justify-between">
          {title && <h3 className="text-lg font-bold text-white">{title}</h3>}
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

export function TextField({ label, value, onChange, type = 'text', placeholder }: {
  label: string; value: string | number; onChange: (v: string) => void; type?: string; placeholder?: string;
}) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass}
      />
    </div>
  );
}

export function TextAreaField({ label, value, onChange, rows = 3 }: {
  label: string; value: string; onChange: (v: string) => void; rows?: number;
}) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      <textarea
        value={value}
        rows={rows}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputClass} resize-none`}
      />
    </div>
  );
}

export function IconPicker({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      <div className="flex items-center gap-2">
        <span className="w-11 h-11 shrink-0 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center">
          <i className={`fas ${value} text-volt`}></i>
        </span>
        <select value={value} onChange={(e) => onChange(e.target.value)} className={`${inputClass} appearance-none cursor-pointer`}>
          {FA_ICONS.map((icon) => (
            <option key={icon} value={icon} className="bg-ink">{icon}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

export function ItemCard({ title, onRemove, children }: { title: string; onRemove: () => void; children: ReactNode }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-bold text-volt">{title}</h4>
        <button type="button" onClick={onRemove} className="text-red-400/70 hover:text-red-400 text-sm transition-colors">
          <i className="fas fa-trash mr-1"></i>Удалить
        </button>
      </div>
      {children}
    </div>
  );
}

export function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="w-full border border-dashed border-white/20 hover:border-volt text-white/40 hover:text-volt rounded-2xl py-4 text-sm font-medium transition-all">
      <i className="fas fa-plus mr-2"></i>{label}
    </button>
  );
}

export function SaveRow({ onSave, saving, saved, hint }: { onSave: () => void; saving: boolean; saved: boolean; hint?: string }) {
  return (
    <div className="flex items-center gap-4 pt-2">
      <button type="button" onClick={onSave} disabled={saving} className="bg-volt text-ink px-8 py-3.5 rounded-xl font-bold transition-colors hover:bg-volt-dark disabled:opacity-50">
        <i className={`fas ${saving ? 'fa-spinner fa-spin' : 'fa-save'} mr-2`}></i>{saving ? 'Сохранение...' : 'Сохранить'}
      </button>
      {saved && <span className="text-volt text-sm"><i className="fas fa-check-circle mr-1"></i>Сохранено!</span>}
      {hint && !saved && <span className="text-white/30 text-sm">{hint}</span>}
    </div>
  );
}

export function useContentSection<K extends keyof SiteContent>(section: K) {
  const { content, updateContent } = useBikes();
  const [data, setData] = useState(content[section]);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setData(content[section]);
  }, [content, section]);

  const save = async () => {
    setSaving(true);
    try {
      await updateContent({ ...content, [section]: data });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (error) {
      console.error(error);
      alert('Ошибка сохранения');
    }
    setSaving(false);
  };

  return { data, setData, saving, saved, save };
}
