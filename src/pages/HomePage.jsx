// src/pages/HomePage.jsx
import { ResepMakanan } from '../data/makanan';
import { ResepMinuman } from '../data/minuman';
import HeroSection from '../components/home/HeroSection';
import RecipeGridMakanan from '../components/makanan/RecipeGrid';
import RecipeGridMinuman from '../components/minuman/RecipeGrid';

export default function HomePage({ onOpenDetail, onNavigate }) {
  const makananItems = Object.values(ResepMakanan?.resep || {}).slice(0, 3);
  const minumanItems = Object.values(ResepMinuman?.resep || {}).slice(0, 2);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 pb-20 md:pb-8">
      <HeroSection />

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12 space-y-16">
        {/* Makanan Section */}
        <section>
          <div className="flex items-center justify-between mb-6 md:mb-8">
            <h2 className="text-xl md:text-3xl font-bold text-slate-800">Resep Makanan Unggulan</h2>
            <button
              onClick={() => onNavigate('makanan')}
              className="text-slate-500 hover:text-slate-600 font-medium text-xs md:text-sm transition-colors duration-200 hover:underline"
            >
              Lihat Semua
            </button>
          </div>

          {makananItems.length > 0 ? (
            <RecipeGridMakanan
              recipes={makananItems}
              onOpenDetail={(id) => onOpenDetail('makanan', id)}
            />
          ) : (
            <div className="text-slate-700">Resep makanan tidak ditemukan.</div>
          )}
        </section>

        {/* Minuman Section */}
        <section>
          <div className="flex items-center justify-between mb-6 md:mb-8">
            <h2 className="text-xl md:text-3xl font-bold text-slate-800">Resep Minuman Unggulan</h2>
            <button
              onClick={() => onNavigate('minuman')}
              className="text-slate-500 hover:text-slate-600 font-medium text-xs md:text-sm transition-colors duration-200 hover:underline"
            >
              Lihat Semua
            </button>
          </div>

          {minumanItems.length > 0 ? (
            <RecipeGridMinuman
              recipes={minumanItems}
              onOpenDetail={(id) => onOpenDetail('minuman', id)}
            />
          ) : (
            <div className="text-slate-700">Resep minuman tidak ditemukan.</div>
          )}
        </section>
      </main>
    </div>
  );
}
