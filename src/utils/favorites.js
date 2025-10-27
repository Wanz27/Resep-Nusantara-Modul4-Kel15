// src/utils/favorites.js
const KEY = 'favoriteRecipesV1';

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : { makanan: [], minuman: [] };
  } catch {
    return { makanan: [], minuman: [] };
  }
}

function save(state) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function isFavorite(type, id) {
  const st = load();
  return (st[type] || []).includes(id);
}

export function toggleFavorite(type, id) {
  const st = load();
  const list = new Set(st[type] || []);
  if (list.has(id)) list.delete(id); else list.add(id);
  st[type] = Array.from(list);
  save(st);
  return st[type];
}

export function getAllFavorites() {
  return load();
}
