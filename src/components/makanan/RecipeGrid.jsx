// src/components/makanan/RecipeGrid.jsx
import { useState, useEffect, useRef } from 'react';
import { Clock, Star, ChefHat, Heart } from 'lucide-react';
import { isFavorite, toggleFavorite } from '../../utils/favorites';

export default function RecipeGrid({ recipes, onOpenDetail }) {
  const [visibleCards, setVisibleCards] = useState(new Set());
  const [tick, setTick] = useState(0);
  const [animatingIds, setAnimatingIds] = useState({});
  const cardRefs = useRef([]);

  useEffect(() => {
    cardRefs.current = cardRefs.current.slice(0, recipes.length);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = parseInt(entry.target.dataset.index);
          setTimeout(() => {
            setVisibleCards(prev => new Set(prev).add(index));
          }, (index % 3) * 150);
        }
      });
    }, { threshold: 0.1 });

    cardRefs.current.forEach((ref, index) => {
      if (ref) {
        ref.dataset.index = index;
        observer.observe(ref);
      }
    });

    return () => observer.disconnect();
  }, [recipes]);

  const handleFavorite = (e, id) => {
    e.stopPropagation();
    toggleFavorite('makanan', id);
    setTick(v => v + 1);

    setAnimatingIds(prev => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setAnimatingIds(prev => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    }, 400);
  };

  const openDetailCard = (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    if (onOpenDetail) onOpenDetail(id);
  };

  return (
    <section>
      <h1 className="text-3xl md:text-5xl font-bold text-slate-800 text-center mb-4">
        🍴 Jelajahi Resep Makanan 🍴
      </h1>
      <p className="text-center text-slate-500 max-w-2xl mx-auto mb-8">
        Temukan inspirasi masakan Nusantara favoritmu. Dari hidangan utama hingga camilan, semua ada di sini.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
        {recipes.map((recipe, index) => {
          const favNow = isFavorite('makanan', recipe.id);
          const isAnimating = animatingIds[recipe.id];

          return (
            <div
              key={recipe.id}
              ref={el => cardRefs.current[index] = el}
              className={`group transform transition-all duration-700 ${
                visibleCards.has(index)
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-8 opacity-0'
              }`}
            >
              <div
                role="button"
                tabIndex={0}
                onClick={(e) => openDetailCard(e, recipe.id)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && openDetailCard(e, recipe.id)}
                className="relative bg-white/15 backdrop-blur-xl border border-white/25 rounded-2xl md:rounded-3xl overflow-hidden shadow-lg md:shadow-2xl shadow-blue-500/5 hover:shadow-blue-500/15 transition-all duration-500 group-hover:scale-105 group-hover:bg-white/20 cursor-pointer"
              >
                {/* Background hover overlay */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-white/5 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Gambar + Tombol Hati */}
                <div className="relative h-32 md:h-56 overflow-hidden">
                  <img
                    src={recipe.image_url}
                    alt={recipe.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/20 via-transparent to-transparent" />

                  {/* Tombol Hati (pojok kanan atas) */}
                  <button
                    type="button"
                    aria-label={favNow ? "Hapus dari favorit" : "Tambahkan ke favorit"}
                    onClick={(e) => handleFavorite(e, recipe.id)}
                    className={`absolute top-3 right-3 z-30 pointer-events-auto 
                      bg-white/90 backdrop-blur-sm rounded-full border border-white 
                      p-2 transition-all duration-300 hover:scale-110 hover:bg-white
                      shadow-md`}
                    title={favNow ? "Di favorit" : "Tambahkan ke favorit"}
                  >
                    <Heart
                      className={`w-5 h-5 md:w-6 md:h-6 transition-all duration-300 ease-out
                        ${favNow ? 'fill-red-500 text-red-500' : 'text-slate-500'}
                        ${isAnimating ? 'scale-125' : 'scale-100'}
                      `}
                    />
                  </button>
                </div>

                {/* Konten teks */}
                <div className="relative z-20 p-4 md:p-8">
                  <div className="flex items-center justify-between mb-3 md:mb-4">
                    <span className="text-xs font-semibold text-blue-700 bg-blue-100/90 px-2 md:px-3 py-1 md:py-1.5 rounded-full">
                      Makanan
                    </span>
                    <div className="flex items-center space-x-1 bg-white/90 px-2 py-1 rounded-full">
                      <Star className="w-3 h-3 md:w-4 md:h-4 text-yellow-500 fill-current" />
                      <span className="text-xs md:text-sm font-semibold text-slate-700">4.8</span>
                    </div>
                  </div>

                  <h3 className="font-bold text-slate-800 mb-3 md:mb-4 text-base md:text-xl group-hover:text-blue-600 transition-colors duration-200 line-clamp-2">
                    {recipe.name}
                  </h3>

                  <div className="flex items-center justify-between text-xs md:text-sm text-slate-600">
                    <div className="flex items-center space-x-1 md:space-x-2 bg-white/70 px-2 md:px-3 py-1 md:py-2 rounded-full">
                      <Clock className="w-3 h-3 md:w-4 md:h-4" />
                      <span className="font-medium">{recipe.ingredients?.length ?? 0} bahan</span>
                    </div>
                    <div className="flex items-center space-x-1 md:space-x-2 bg-white/70 px-2 md:px-3 py-1 md:py-2 rounded-full">
                      <ChefHat className="w-3 h-3 md:w-4 md:h-4" />
                      <span className="font-medium">{recipe.steps?.length ?? 0} langkah</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {recipes.length === 0 && (
        <div className="text-center py-16">
          <p className="text-slate-500">Resep tidak ditemukan. Coba kata kunci lain.</p>
        </div>
      )}
    </section>
  );
}
