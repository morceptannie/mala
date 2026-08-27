import React from 'react';
import { Sparkles, Calendar, ChevronDown, Award, Flame, Users, MapPin } from 'lucide-react';
import { Language } from '../types';
import { IMAGES } from '../data/mockData';

interface HeroProps {
  lang: Language;
  onOpenReservation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onOpenReservation }) => {
  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-between pt-28 pb-12 overflow-hidden">
      {/* Background Image with Cinematic Dark Gradient */}
      <div className="absolute inset-0 z-0">
        <img
          src={IMAGES.heroBg}
          alt="Mala Gourmet Hotpot Wagyu Dip"
          className="w-full h-full object-cover object-center scale-105 transition-transform duration-10000 hover:scale-100"
          referrerPolicy="no-referrer"
        />
        {/* Layered Overlays for Contrast & Atmosphere */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0c] via-transparent to-black/70" />
        {/* Subtle Warm Glow */}
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#c22f2f]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-auto w-full">
        <div className="max-w-3xl space-y-6">
          {/* Eyebrow Gold Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full gold-badge text-[#f4e0aa] text-xs md:text-sm font-semibold tracking-widest uppercase shadow-lg backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-[#d4af37] animate-spin" style={{ animationDuration: '8s' }} />
            <span>
              {lang === 'zh' ? '台灣頂級鍋物與精緻餐飲霸主' : "TAIWAN'S PREMIER HOTPOT & DINING COLLECTIVE"}
            </span>
          </div>

          {/* Main Hero Headline */}
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif font-black tracking-tight text-white leading-[1.12]">
              {lang === 'zh' ? (
                <>
                  極致美饌，<br />
                  <span className="gold-gradient-text">鼎級饗宴。</span>
                </>
              ) : (
                <>
                  Culinary Elegance,<br />
                  <span className="gold-gradient-text">Transcending Ordinary.</span>
                </>
              )}
            </h1>
          </div>

          {/* Subtitle Paragraph */}
          <p className="text-base sm:text-lg text-[#d0c8bd] font-light leading-relaxed max-w-2xl">
            {lang === 'zh'
              ? '自2006年創立台灣首家頂級麻辣火鍋吃到飽，歷經十餘載淬鍊，擴展為涵蓋頂奢和牛鍋物、宮廷美學、備長炭燒肉與江戶前居酒屋之頂級餐飲帝國。嚴選極致食材，款待每一位熱愛美食的靈魂。'
              : 'From the pioneer of high-end spicy hotpot buffet to a multifaceted culinary dynasty. Indulge in artisanal broths, prime American Wagyu, Japanese seafood, and imperial hospitality across Taiwan.'}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <a
              href="#brands"
              id="hero-explore-btn"
              className="px-8 py-3.5 rounded-sm bg-[#1e1a17] hover:bg-[#2c241d] border border-[#5a4832] hover:border-[#d4af37] text-[#f5ebd7] text-sm font-bold tracking-widest uppercase transition-all duration-300 hover:shadow-lg hover:shadow-[#d4af37]/20 flex items-center gap-2 group"
            >
              <span>{lang === 'zh' ? '探索旗下品牌' : 'Explore Brands'}</span>
              <ChevronDown className="w-4 h-4 text-[#d4af37] group-hover:translate-y-0.5 transition-transform" />
            </a>

            <button
              id="hero-reserve-btn"
              onClick={onOpenReservation}
              className="px-8 py-3.5 rounded-sm bg-gradient-to-r from-[#d4af37] via-[#f3e1a8] to-[#aa8010] text-[#0d0c0c] text-sm font-extrabold tracking-widest uppercase transition-all duration-300 hover:shadow-xl hover:shadow-[#d4af37]/35 hover:scale-[1.02] active:scale-95 flex items-center gap-2"
            >
              <Calendar className="w-4 h-4 text-[#1a140a]" />
              <span>{lang === 'zh' ? '立即預約訂位' : 'Reserve Table'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Key Statistics Bar */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-5 rounded-md bg-[#13110f]/80 backdrop-blur-md border border-[#352c20]/80 shadow-2xl">
          {/* Stat 1 */}
          <div className="flex items-center gap-3.5 p-2">
            <div className="w-11 h-11 rounded-sm bg-[#221c16] border border-[#483925] flex items-center justify-center text-[#d4af37] shrink-0">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-display font-black text-white">6+</div>
              <div className="text-xs text-[#a89e90] tracking-wider uppercase font-medium">
                {lang === 'zh' ? '經典餐飲品牌' : 'Distinct Brands'}
              </div>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="flex items-center gap-3.5 p-2">
            <div className="w-11 h-11 rounded-sm bg-[#221c16] border border-[#483925] flex items-center justify-center text-[#d4af37] shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-display font-black text-white">40+</div>
              <div className="text-xs text-[#a89e90] tracking-wider uppercase font-medium">
                {lang === 'zh' ? '全台旗艦門市' : 'Locations Nationwide'}
              </div>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="flex items-center gap-3.5 p-2">
            <div className="w-11 h-11 rounded-sm bg-[#221c16] border border-[#483925] flex items-center justify-center text-[#d4af37] shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-display font-black text-white">18+</div>
              <div className="text-xs text-[#a89e90] tracking-wider uppercase font-medium">
                {lang === 'zh' ? '年匠心淬鍊 (2006)' : 'Years of Excellence'}
              </div>
            </div>
          </div>

          {/* Stat 4 */}
          <div className="flex items-center gap-3.5 p-2">
            <div className="w-11 h-11 rounded-sm bg-[#221c16] border border-[#483925] flex items-center justify-center text-[#d4af37] shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-display font-black text-white">3M+</div>
              <div className="text-xs text-[#a89e90] tracking-wider uppercase font-medium">
                {lang === 'zh' ? '每年款待顧客' : 'Annual Guests Delighted'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
