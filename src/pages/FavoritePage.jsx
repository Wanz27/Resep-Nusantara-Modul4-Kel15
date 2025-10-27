// src/pages/FavoritePage.jsx
import { useEffect, useState } from 'react';
import { ResepMakanan } from '../data/makanan';
import { ResepMinuman } from '../data/minuman';
import RecipeGridMakanan from '../components/makanan/RecipeGrid';
import RecipeGridMinuman from '../components/minuman/RecipeGrid';
import { getAllFavorites } from '../utils/favorites';

export default function FavoritePage({ onOpenDetail }) {
  const [favMakanan, setFavMakanan] = useState([]);
  const [favMinuman, setFavMinuman] = useState([]);

  useEffect(() => {
    const favs = getAllFavorites();
    const makananList = Object.values(ResepMakanan.resep).filter(r => favs.makanan.includes(r.id));
    const minumanList = Object.values(ResepMinuman.resep).filter(r => favs.minuman.includes(r.id));
    setFavMakanan(makananList);
    setFavMinuman(minumanList);
  }, []);

  const empty = favMakanan.length === 0 && favMinuman.length === 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-amber-50 pb-20 md:pb-8">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-16 space-y-12">
        <h1 className="text-3xl md:text-5xl font-bold text-slate-800 text-center mb-10">
          💖 Resep Favoritmu 💖
        </h1>

        {empty && (
          <div className="text-center py-16 text-slate-500">
            Belum ada resep yang ditandai sebagai favorit.
          </div>
        )}

        {favMakanan.length > 0 && (
          <section>
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-700 mb-6">
              Makanan
            </h2>
            <RecipeGridMakanan
              recipes={favMakanan}
              onOpenDetail={(id) => onOpenDetail('makanan', id)}
            />
          </section>
        )}

        {favMinuman.length > 0 && (
          <section>
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-700 mb-6">
              Minuman
            </h2>
            <RecipeGridMinuman
              recipes={favMinuman}
              onOpenDetail={(id) => onOpenDetail('minuman', id)}
            />
          </section>
        )}
      </main>
    </div>
  );
}
