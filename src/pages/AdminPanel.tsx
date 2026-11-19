import { useState } from 'react';
import { Link } from 'react-router-dom';
import BikesTab from '../components/admin/BikesTab';
import HomeTab from '../components/admin/HomeTab';
import RepairTab from '../components/admin/RepairTab';
import CouriersTab from '../components/admin/CouriersTab';
import BlogTab from '../components/admin/BlogTab';
import SettingsTab from '../components/admin/SettingsTab';
import SecurityTab from '../components/admin/SecurityTab';

type TabId = 'bikes' | 'home' | 'repair' | 'couriers' | 'blog' | 'settings' | 'security';

const tabs: { id: TabId; label: string; icon: string }[] = [
  { id: 'bikes', label: 'Велосипеды', icon: 'fa-bicycle' },
  { id: 'home', label: 'Главная', icon: 'fa-house' },
  { id: 'repair', label: 'Ремонт', icon: 'fa-wrench' },
  { id: 'couriers', label: 'Курьерам', icon: 'fa-motorcycle' },
  { id: 'blog', label: 'Блог', icon: 'fa-newspaper' },
  { id: 'settings', label: 'Настройки', icon: 'fa-cog' },
  { id: 'security', label: 'Пароль', icon: 'fa-lock' },
];

export default function AdminPanel({ onLogout }: { onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState<TabId>('bikes');

  return (
    <div className="min-h-screen bg-ink">
      <header className="bg-ink-soft/80 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-volt rounded-xl flex items-center justify-center -rotate-3">
                <i className="fas fa-bolt text-ink text-sm"></i>
              </div>
              <span className="text-sm font-bold text-white">Админ-панель</span>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/" className="text-white/40 hover:text-volt text-sm transition-colors">
                <i className="fas fa-external-link-alt mr-1"></i>На сайт
              </Link>
              <button onClick={onLogout} className="bg-red-500/10 hover:bg-red-500/20 text-red-400 px-4 py-2 rounded-lg text-sm font-medium transition-all">
                <i className="fas fa-sign-out-alt mr-1"></i>Выйти
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${activeTab === tab.id ? 'bg-volt text-ink' : 'bg-white/5 text-white/50 hover:text-white'}`}
            >
              <i className={`fas ${tab.icon} mr-2`}></i>{tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'bikes' && <BikesTab />}
        {activeTab === 'home' && <HomeTab />}
        {activeTab === 'repair' && <RepairTab />}
        {activeTab === 'couriers' && <CouriersTab />}
        {activeTab === 'blog' && <BlogTab />}
        {activeTab === 'settings' && <SettingsTab />}
        {activeTab === 'security' && <SecurityTab onPasswordChanged={onLogout} />}
      </div>
    </div>
  );
}
