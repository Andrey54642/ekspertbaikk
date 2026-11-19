import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Bike, SiteSettings, SiteContent, TelegramPost } from '../types';
import { defaultSettings, defaultContent, deepMerge } from '../data/siteDefaults';
import * as api from '../services/apiService';

interface BikeContextType {
  bikes: Bike[];
  settings: SiteSettings;
  content: SiteContent;
  telegramPosts: TelegramPost[];
  telegramLastSync: string;
  isLoading: boolean;
  addBike: (bike: Omit<Bike, 'id'>) => Promise<void>;
  updateBike: (id: string, bike: Partial<Bike>) => Promise<void>;
  deleteBike: (id: string) => Promise<void>;
  updateSettings: (settings: Partial<SiteSettings>) => Promise<void>;
  updateContent: (content: SiteContent) => Promise<void>;
  syncTelegramNow: () => Promise<number>;
  refreshData: () => Promise<void>;
}

const BikeContext = createContext<BikeContextType | undefined>(undefined);

export function BikeProvider({ children }: { children: ReactNode }) {
  const [bikes, setBikes] = useState<Bike[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings);
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [telegramPosts, setTelegramPosts] = useState<TelegramPost[]>([]);
  const [telegramLastSync, setTelegramLastSync] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const data = await api.fetchAllData();
      if (data.bikes) setBikes(data.bikes);
      if (data.settings) setSettings({ ...defaultSettings, ...data.settings });
      setContent(deepMerge(defaultContent, data.content));
      if (Array.isArray(data.telegramPosts)) setTelegramPosts(data.telegramPosts);
      if (data.telegramLastSync) setTelegramLastSync(data.telegramLastSync);
    } catch (error) {
      console.error('Error loading data:', error);
    }
    setIsLoading(false);
  };

  const addBike = async (bike: Omit<Bike, 'id'>) => {
    const result = await api.addBike(bike);
    if (result.success) setBikes(prev => [...prev, result.bike]);
  };

  const updateBike = async (id: string, updates: Partial<Bike>) => {
    const result = await api.updateBike(id, updates);
    if (result.success) {
      setBikes(prev => prev.map(b => b.id === id ? result.bike : b));
    }
  };

  const deleteBike = async (id: string) => {
    const result = await api.deleteBike(id);
    if (result.success) {
      setBikes(prev => prev.filter(b => b.id !== id));
    }
  };

  const updateSettings = async (newSettings: Partial<SiteSettings>) => {
    const result = await api.updateSettings(newSettings);
    if (result.success) setSettings(result.settings);
  };

  const updateContent = async (newContent: SiteContent) => {
    const result = await api.updateContent(newContent);
    if (result.success) setContent(result.content);
  };

  const syncTelegramNow = async () => {
    const result = await api.syncTelegram();
    await loadData();
    return result.count as number;
  };

  const refreshData = async () => {
    await loadData();
  };

  return (
    <BikeContext.Provider value={{ bikes, settings, content, telegramPosts, telegramLastSync, isLoading, addBike, updateBike, deleteBike, updateSettings, updateContent, syncTelegramNow, refreshData }}>
      {children}
    </BikeContext.Provider>
  );
}

export function useBikes() {
  const context = useContext(BikeContext);
  if (!context) throw new Error('useBikes must be used within BikeProvider');
  return context;
}
