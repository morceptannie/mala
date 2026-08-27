import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandLineup } from './components/BrandLineup';
import { BrandDetailModal } from './components/BrandDetailModal';
import { StoryTimeline } from './components/StoryTimeline';
import { Philosophy } from './components/Philosophy';
import { NewsSection } from './components/NewsSection';
import { NewsDetailModal } from './components/NewsDetailModal';
import { VipClubSection } from './components/VipClubSection';
import { ReservationModal } from './components/ReservationModal';
import { Footer } from './components/Footer';
import { Brand, NewsItem, Language } from './types';

export default function App() {
  const [lang, setLang] = useState<Language>('zh');
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [isReservationOpen, setIsReservationOpen] = useState<boolean>(false);
  const [reservationBrandId, setReservationBrandId] = useState<string | undefined>(undefined);
  const [reservationBranchName, setReservationBranchName] = useState<string | undefined>(undefined);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'zh' ? 'en' : 'zh'));
  };

  const handleOpenReservation = (brandId?: string, branchName?: string) => {
    setReservationBrandId(brandId);
    setReservationBranchName(branchName);
    setIsReservationOpen(true);
  };

  const handleBookFromBrandModal = (brandId: string, branchName: string) => {
    setSelectedBrand(null);
    handleOpenReservation(brandId, branchName);
  };

  return (
    <div className="min-h-screen bg-[#0d0c0c] text-[#e8e3d8] flex flex-col font-sans selection:bg-[#d4af37] selection:text-black">
      {/* Navigation Bar */}
      <Navbar
        lang={lang}
        onToggleLang={handleToggleLang}
        onOpenReservation={() => handleOpenReservation()}
      />

      {/* Main Sections */}
      <main className="flex-1">
        {/* 1. Hero Screen */}
        <Hero
          lang={lang}
          onOpenReservation={() => handleOpenReservation()}
        />

        {/* 2. Six Distinct Brands Lineup */}
        <BrandLineup
          lang={lang}
          onSelectBrand={(brand) => setSelectedBrand(brand)}
          onOpenReservation={(brandId) => handleOpenReservation(brandId)}
        />

        {/* 3. Philosophy - The Art of Approachable Luxury */}
        <Philosophy lang={lang} />

        {/* 4. Our Story - A Legacy Forged in Spice & Fire */}
        <StoryTimeline lang={lang} />

        {/* 5. Latest Dispatches / News & Media */}
        <NewsSection
          lang={lang}
          onSelectNews={(news) => setSelectedNews(news)}
        />

        {/* 6. VIP Privileges & Loyalty */}
        <VipClubSection
          lang={lang}
          onOpenReservation={() => handleOpenReservation()}
        />
      </main>

      {/* Footer */}
      <Footer
        lang={lang}
        onOpenReservation={(brandId) => handleOpenReservation(brandId)}
      />

      {/* Brand Details Modal */}
      <BrandDetailModal
        brand={selectedBrand}
        lang={lang}
        onClose={() => setSelectedBrand(null)}
        onBookBranch={handleBookFromBrandModal}
      />

      {/* News Article Modal */}
      <NewsDetailModal
        news={selectedNews}
        lang={lang}
        onClose={() => setSelectedNews(null)}
      />

      {/* Instant Reservation Modal */}
      <ReservationModal
        isOpen={isReservationOpen}
        preselectedBrandId={reservationBrandId}
        preselectedBranchName={reservationBranchName}
        lang={lang}
        onClose={() => setIsReservationOpen(false)}
      />
    </div>
  );
}
