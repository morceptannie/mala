import React, { useState, useEffect } from 'react';
import { UtensilsCrossed, Globe, Menu, X, Calendar, Sparkles, ChevronRight, Phone } from 'lucide-react';
import { Language } from '../types';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  onOpenReservation: (brandId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang, onOpenReservation }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', labelZh: '首頁', labelEn: 'Home' },
    { href: '#brands', labelZh: '旗下品牌', labelEn: 'Our Brands' },
    { href: '#story', labelZh: '品牌故事', labelEn: 'Our Story' },
    { href: '#philosophy', labelZh: '經營理念', labelEn: 'Philosophy' },
    { href: '#news', labelZh: '最新消息', labelEn: 'News & Media' },
    { href: '#vip', labelZh: '尊榮貴賓', labelEn: 'VIP Club' },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#0d0c0c]/90 backdrop-blur-md border-b border-[#3a3022]/60 shadow-2xl py-3'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          id="navbar-logo"
          className="flex items-center gap-3 group focus:outline-none"
        >
          <div className="w-10 h-10 rounded-sm bg-gradient-to-br from-[#d4af37] via-[#946e19] to-[#422d08] flex items-center justify-center p-0.5 shadow-lg shadow-[#d4af37]/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#120f0d] flex items-center justify-center text-[#d4af37]">
              <span className="font-serif font-black text-xl tracking-tighter">馬</span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-lg md:text-xl font-display font-bold tracking-[0.18em] text-white flex items-center gap-1.5">
              MALA GROUP
              <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] inline-block animate-pulse"></span>
            </span>
            <span className="text-[10px] tracking-[0.25em] text-[#d4af37] font-serif uppercase">
              {lang === 'zh' ? '馬辣頂級餐飲集團' : 'Gourmet Dining Collective'}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center space-x-7" id="desktop-nav">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium tracking-wider text-[#ccc5b9] hover:text-[#d4af37] transition-colors duration-200 uppercase"
            >
              {lang === 'zh' ? item.labelZh : item.labelEn}
            </a>
          ))}
        </nav>

        {/* Right Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Language Toggle */}
          <button
            id="lang-toggle-btn"
            onClick={onToggleLang}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1e1b18] hover:bg-[#2c2621] border border-[#443828] text-xs font-semibold tracking-wider text-[#e6dfd5] transition-all hover:border-[#d4af37]"
            title="Toggle Language"
          >
            <Globe className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>{lang === 'zh' ? 'EN' : '繁中'}</span>
          </button>

          {/* Quick Reserve Button */}
          <button
            id="nav-reserve-btn"
            onClick={() => onOpenReservation()}
            className="relative group overflow-hidden px-5 py-2 rounded-sm bg-gradient-to-r from-[#d4af37] via-[#f3e1a8] to-[#aa8010] text-[#0d0c0c] text-xs md:text-sm font-bold tracking-widest uppercase transition-all duration-300 hover:shadow-lg hover:shadow-[#d4af37]/30 hover:scale-[1.02] active:scale-95 flex items-center gap-2"
          >
            <Calendar className="w-4 h-4 text-[#1a140a]" />
            <span>{lang === 'zh' ? '立即訂位' : 'Book Table'}</span>
          </button>
        </div>

        {/* Mobile menu hamburger button */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={onToggleLang}
            className="p-2 rounded bg-[#1e1b18] border border-[#443828] text-xs text-[#d4af37]"
          >
            {lang === 'zh' ? 'EN' : '中'}
          </button>
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-md bg-[#1a1714] border border-[#3f3526] text-[#e0d6c8] focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="sm:hidden bg-[#110e0c]/95 backdrop-blur-xl border-b border-[#3a3022] px-6 py-6 space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-base font-serif tracking-wider text-[#d8d0c5] hover:text-[#d4af37] py-2 border-b border-[#282119] flex items-center justify-between"
              >
                <span>{lang === 'zh' ? item.labelZh : item.labelEn}</span>
                <ChevronRight className="w-4 h-4 text-[#8a724b]" />
              </a>
            ))}
          </nav>
          <div className="pt-2">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenReservation();
              }}
              className="w-full py-3 rounded bg-gradient-to-r from-[#d4af37] via-[#f3e1a8] to-[#aa8010] text-[#0d0c0c] font-bold text-sm tracking-widest uppercase flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>{lang === 'zh' ? '立即預約訂位' : 'Reserve Table Now'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
