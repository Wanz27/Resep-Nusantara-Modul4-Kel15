// src/pages/DetailPage.jsx
import { ArrowLeft, Star, Clock, ChefHat, Heart } from 'lucide-react';
import { isFavorite, toggleFavorite } from '../utils/favorites';
import { useState } from 'react';

export default function DetailPage({ item, type, onBack }) {
  const [fav, setFav] = useState(isFavorite(type, item.id));
  const [animating, setAnimating] = useState(false);

  const handleFavorite = () => {
    toggleFavorite(type, item.id);
    setFav(isFavorite(type, item.id));
    setAnimating(true);
    setTimeout(() => setAnimating(false), 400);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 md:py-10">
      {/* Tombol kembali */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Kembali</span>
      </button>

      {/* Kartu detail */}
      <div className="bg-white/15 backdrop-blur-xl border border-white/25 rounded-2xl md:rounded-3xl shadow-lg md:shadow-2xl shadow-blue-500/10 overflow-hidden">
        <div className="relative h-56 md:h-96">
          <img
            src={item.image_url}
            alt={item.name}
            className="w-full h-full object-cover"
          />

          {/* Overlay gelap halus */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

          {/* Tombol hati (pojok kanan atas) */}
          <button
            onClick={handleFavorite}
            className={`absolute top-4 right-4 z-30 pointer-events-auto 
              bg-white/90 backdrop-blur-sm rounded-full border border-white 
              p-3 md:p-4 transition-all duration-300 hover:scale-110 hover:bg-white shadow-md`}
            title={fav ? 'Hapus dari favorit' : 'Tambahkan ke favorit'}
          >
            <Heart
              className={`w-6 h-6 md:w-7 md:h-7 transition-all duration-300 ease-out
                ${fav ? 'fill-red-500 text-red-500' : 'text-slate-500'}
                ${animating ? 'scale-125' : 'scale-100'}
              `}
            />
          </button>
        </div>

        <div className="p-6 md:p-10">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl md:text-4xl font-bold text-slate-800">
              {item.name}
            </h1>
            <div className="flex items-center space-x-1 bg-white/80 px-2 py-1 rounded-full">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              <span className="text-sm font-semibold text-slate-700">4.8</span>
            </div>
          </div>

          <div className="flex items-center gap-3 md:gap-5 mb-6 text-slate-600 text-sm md:text-base">
            <div className="flex items-center space-x-2 bg-white/70 px-3 py-1.5 rounded-full">
              <Clock className="w-4 h-4" />
              <span>{item.ingredients?.length ?? 0} bahan</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/70 px-3 py-1.5 rounded-full">
              <ChefHat className="w-4 h-4" />
              <span>{item.steps?.length ?? 0} langkah</span>
            </div>
          </div>

          {/* Daftar bahan */}
          <div className="mb-6">
            <h2 className="text-lg md:text-xl font-semibold text-slate-800 mb-2">Bahan-bahan:</h2>
            <ul className="list-disc list-inside text-slate-600 space-y-1">
              {item.ingredients?.map((bahan, i) => (
                <li key={i}>{bahan}</li>
              ))}
            </ul>
          </div>

          {/* Langkah-langkah */}
          <div>
            <h2 className="text-lg md:text-xl font-semibold text-slate-800 mb-2">Langkah-langkah:</h2>
            <ol className="list-decimal list-inside text-slate-600 space-y-1">
              {item.steps?.map((langkah, i) => (
                <li key={i}>{langkah}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
