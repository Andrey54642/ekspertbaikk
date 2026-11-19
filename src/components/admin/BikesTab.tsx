import { useState } from 'react';
import { useBikes } from '../../context/BikeContext';
import { Bike } from '../../types';
import { uploadImage, getImageUrl } from '../../services/apiService';

export default function BikesTab() {
  const { bikes, addBike, updateBike, deleteBike } = useBikes();
  const [editingBike, setEditingBike] = useState<Bike | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const handleDeleteBike = async (id: string) => {
    if (confirm('Удалить велосипед?')) {
      await deleteBike(id);
    }
  };

  if (editingBike || isAdding) {
    return (
      <BikeForm
        bike={editingBike}
        onSave={async (bikeData) => {
          if (editingBike) {
            await updateBike(editingBike.id, bikeData);
          } else {
            await addBike(bikeData as Omit<Bike, 'id'>);
          }
          setEditingBike(null);
          setIsAdding(false);
        }}
        onCancel={() => { setEditingBike(null); setIsAdding(false); }}
      />
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Управление велосипедами</h2>
        <button onClick={() => setIsAdding(true)} className="bg-volt text-ink px-5 py-2.5 rounded-xl text-sm font-bold transition-all">
          <i className="fas fa-plus mr-2"></i>Добавить
        </button>
      </div>

      <div className="grid gap-4">
        {bikes.map((bike) => (
          <div key={bike.id} className="bg-white/5 border border-white/10 rounded-2xl p-5 flex items-center gap-4">
            <div className="w-20 h-20 rounded-xl overflow-hidden bg-white/5 flex-shrink-0">
              {bike.image ? (
                <img src={getImageUrl(bike.image)} alt={bike.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <i className="fas fa-bicycle text-white/20 text-2xl"></i>
                </div>
              )}
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white">{bike.name}</h3>
              <p className="text-white/40 text-sm">{bike.description}</p>
              <div className="flex gap-4 mt-2">
                <span className="text-volt font-bold text-sm">{bike.pricePerWeek.toLocaleString()}₽/нед</span>
                <span className="text-yellow-400 text-sm">Залог: {bike.deposit.toLocaleString()}₽</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setEditingBike(bike)} className="bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 px-4 py-2 rounded-lg text-sm font-medium transition-all">
                <i className="fas fa-edit mr-1"></i>Изменить
              </button>
              <button onClick={() => handleDeleteBike(bike.id)} className="bg-red-500/10 hover:bg-red-500/20 text-red-400 px-4 py-2 rounded-lg text-sm font-medium transition-all">
                <i className="fas fa-trash mr-1"></i>Удалить
              </button>
            </div>
          </div>
        ))}
        {bikes.length === 0 && (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-10 text-center text-white/40">
            <i className="fas fa-bicycle text-4xl mb-3"></i>
            <p>Пока нет ни одного велосипеда. Добавьте первый!</p>
          </div>
        )}
      </div>
    </div>
  );
}

function BikeForm({ bike, onSave, onCancel }: { bike: Bike | null; onSave: (data: any) => void; onCancel: () => void }) {
  const [name, setName] = useState(bike?.name || '');
  const [description, setDescription] = useState(bike?.description || '');
  const [pricePerWeek, setPricePerWeek] = useState(bike?.pricePerWeek?.toString() || '');
  const [deposit, setDeposit] = useState(bike?.deposit?.toString() || '');
  const [image, setImage] = useState(bike?.image || '');
  const [imagePreview, setImagePreview] = useState(bike?.image ? getImageUrl(bike.image) : '');
  const [features, setFeatures] = useState(bike?.features?.join('\n') || '');
  const [badge, setBadge] = useState(bike?.badge || '');
  const [accentColor, setAccentColor] = useState(bike?.accentColor || 'green');
  const [uploading, setUploading] = useState(false);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
      const result = await uploadImage(file);
      if (result.success) setImage(result.url);
    } catch (error) {
      console.error(error);
    }
    setUploading(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name, description,
      pricePerWeek: Number(pricePerWeek),
      deposit: Number(deposit),
      image, features: features.split('\n').filter(f => f.trim()),
      badge, accentColor
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">{bike ? 'Редактировать' : 'Добавить'} велосипед</h2>
        <button onClick={onCancel} className="text-white/40 hover:text-white transition-colors">
          <i className="fas fa-times text-xl"></i>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-5">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-white">Основная информация</h3>
            <div>
              <label className="block text-white/60 text-sm font-medium mb-2">Название *</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-volt transition-all" />
            </div>
            <div>
              <label className="block text-white/60 text-sm font-medium mb-2">Описание</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-volt transition-all resize-none" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-white/60 text-sm font-medium mb-2">Цена/неделя *</label>
                <input type="number" value={pricePerWeek} onChange={(e) => setPricePerWeek(e.target.value)} required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-volt transition-all" />
              </div>
              <div>
                <label className="block text-white/60 text-sm font-medium mb-2">Залог *</label>
                <input type="number" value={deposit} onChange={(e) => setDeposit(e.target.value)} required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-volt transition-all" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-white/60 text-sm font-medium mb-2">Бейдж</label>
                <input type="text" value={badge} onChange={(e) => setBadge(e.target.value)} placeholder="Хит" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-volt transition-all" />
              </div>
              <div>
                <label className="block text-white/60 text-sm font-medium mb-2">Особенности (с новой строки)</label>
                <textarea value={features} onChange={(e) => setFeatures(e.target.value)} rows={3} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-volt transition-all resize-none" />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-white">Фотография</h3>
            <div className="w-full aspect-video rounded-xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center">
              {imagePreview ? (
                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <div className="text-center">
                  <i className="fas fa-image text-white/20 text-4xl mb-2"></i>
                  <p className="text-white/30 text-sm">Нет изображения</p>
                </div>
              )}
            </div>
            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="image-upload" disabled={uploading} />
            <label htmlFor="image-upload" className={`flex items-center justify-center gap-2 w-full bg-white/5 border border-white/10 border-dashed rounded-xl px-4 py-4 text-white/40 hover:text-volt cursor-pointer transition-all ${uploading ? 'opacity-50' : ''}`}>
              <i className={`fas ${uploading ? 'fa-spinner fa-spin' : 'fa-cloud-upload-alt'}`}></i>
              <span className="text-sm">{uploading ? 'Загрузка...' : 'Выберите изображение'}</span>
            </label>
          </div>
        </div>

        <div className="lg:col-span-2 flex gap-3 pt-4">
          <button type="submit" disabled={uploading} className="bg-volt text-ink px-8 py-3.5 rounded-xl font-bold transition-colors hover:bg-volt-dark">
            <i className="fas fa-save mr-2"></i>{bike ? 'Сохранить' : 'Добавить'}
          </button>
          <button type="button" onClick={onCancel} className="bg-white/10 hover:bg-white/20 text-white px-6 py-3.5 rounded-xl font-medium transition-all">
            Отмена
          </button>
        </div>
      </form>
    </div>
  );
}
