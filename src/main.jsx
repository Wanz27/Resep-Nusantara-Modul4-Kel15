// src/main.jsx
import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import SplashScreen from './pages/SplashScreen';
import HomePage from './pages/HomePage';
import MakananPage from './pages/MakananPage';
import MinumanPage from './pages/MinumanPage';
import ProfilePage from './pages/ProfilePage';
import DetailPage from './pages/DetailPage';
import FavoritePage from './pages/FavoritePage';
import DesktopNavbar from './components/navbar/DesktopNavbar';
import MobileNavbar from './components/navbar/MobileNavbar';
import { ResepMakanan } from './data/makanan';
import { ResepMinuman } from './data/minuman';
import './index.css'
import PWABadge from './PWABadge';

function AppRoot() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentPage, setCurrentPage] = useState('home');
  const [detailCtx, setDetailCtx] = useState(null); 

  const handleSplashComplete = () => setShowSplash(false);

  const onNavigate = (page) => {
    setDetailCtx(null);
    setCurrentPage(page);
  };

  const openDetail = (type, id) => {
    console.log('[openDetail]', { type, id });
    setDetailCtx({ type, id });
    setCurrentPage('detail');
  };

  const resolveDetailItem = () => {
    if (!detailCtx) return null;
    const map = detailCtx.type === 'makanan' ? ResepMakanan.resep : ResepMinuman.resep;
    return Object.values(map).find(r => r.id === detailCtx.id) || null;
  };

  const renderCurrentPage = () => {
    if (currentPage === 'detail' && detailCtx) {
      const item = resolveDetailItem();
      if (!item) return <div className="p-8">Resep tidak ditemukan.</div>;
      return (
        <DetailPage
          item={item}
          type={detailCtx.type}
          onBack={() => onNavigate(detailCtx.type)}
        />
      );
    }

    switch (currentPage) {
    case 'home':
      return <HomePage onOpenDetail={openDetail} onNavigate={onNavigate} />;
    case 'makanan':
      return <MakananPage onOpenDetail={(id)=>openDetail('makanan', id)} />;
    case 'minuman':
      return <MinumanPage onOpenDetail={(id)=>openDetail('minuman', id)} />;
    case 'favorite':
      return <FavoritePage onOpenDetail={openDetail} />;
    case 'profile':
      return <ProfilePage />;
    default:
      return <HomePage onOpenDetail={openDetail} onNavigate={onNavigate} />;
  }
  };

  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <DesktopNavbar currentPage={currentPage} onNavigate={onNavigate} />
      {renderCurrentPage()}
      <MobileNavbar currentPage={currentPage} onNavigate={onNavigate} />
      <PWABadge />
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppRoot />
  </StrictMode>
)
