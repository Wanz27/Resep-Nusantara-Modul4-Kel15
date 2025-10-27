// src/pages/MakananPage.jsx
import { useMemo, useState } from 'react';
import { ResepMakanan } from '../data/makanan';
import RecipeGrid from '../components/makanan/RecipeGrid';

const ITEMS_PER_PAGE = 3;

export default function MakananPage({ onOpenDetail }) {
  const allItems = useMemo(() => Object.values(ResepMakanan.resep), []);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let arr = allItems;
    if (query.trim()) {
      const q = query.toLowerCase();
      arr = arr.filter(r =>
        r.name.toLowerCase().includes(q) ||
        (r.steps || []).some(s => s.toLowerCase().includes(q)) ||
        (r.ingredients || []).some(i => i.toLowerCase().includes(q))
      );
    }
    return arr;
  }, [allItems, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));

  const current = useMemo(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;
    return filtered.slice(start, start + ITEMS_PER_PAGE);
  }, [filtered, page]);

  const changePage = (p) => {
    const np = Math.min(Math.max(1, p), totalPages);
    setPage(np);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 pb-20 md:pb-8">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <div className="mb-6">
          <input
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            placeholder="Cari resep makanan yang ingin kamu buat..."
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </div>

        <RecipeGrid recipes={current} onOpenDetail={onOpenDetail} />

        {/* PAGINATION */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
          <button
            onClick={() => changePage(page - 1)}
            disabled={page === 1}
            className="px-4 py-2 rounded-xl border border-slate-200 bg-white/70 
              shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 
              disabled:opacity-40 disabled:hover:scale-100"
          >
            Sebelumnya
          </button>

          {[...Array(totalPages)].map((_, i) => {
            const pageNum = i + 1;
            return (
              <button
                key={pageNum}
                onClick={() => changePage(pageNum)}
                className={`px-4 py-2 rounded-xl border shadow-md transition-all duration-200
                  hover:shadow-lg hover:scale-105
                  ${
                    page === pageNum
                      ? 'bg-indigo-100 border-indigo-400 text-indigo-700 font-semibold'
                      : 'bg-white/70 border-slate-200 hover:bg-indigo-50'
                  }`}
              >
                {pageNum}
              </button>
            );
          })}

          <button
            onClick={() => changePage(page + 1)}
            disabled={page === totalPages}
            className="px-4 py-2 rounded-xl border border-slate-200 bg-white/70 
              shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 
              disabled:opacity-40 disabled:hover:scale-100"
          >
            Berikutnya
          </button>
        </div>
      </main>
    </div>
  );
}
