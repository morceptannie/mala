import React, { useState } from 'react';
import { Sparkles, Calendar, ChevronRight, Eye, Store, Flame, Award, ArrowUpRight } from 'lucide-react';
import { Brand, Language } from '../types';
import { BRANDS } from '../data/mockData';

interface BrandLineupProps {
  lang: Language;
  onSelectBrand: (brand: Brand) => void;
  onOpenReservation: (brandId: string) => void;
}

export const BrandLineup: React.FC<BrandLineupProps> = ({
  lang,
  onSelectBrand,
  onOpenReservation,
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filterTabs = [
    { id: 'all', labelZh: '全部品牌', labelEn: 'All Brands' },
    { id: 'hotpot', labelZh: '頂級麻辣鍋', labelEn: 'Spicy Hotpot' },
    { id: 'palace_hotpot', labelZh: '宮廷尊榮鍋', labelEn: 'Imperial Palace Pot' },
    { id: 'bbq', labelZh: '炭火燒肉放題', labelEn: 'Artisanal BBQ' },
    { id: 'izakaya', labelZh: '和風居酒屋', labelEn: 'Japanese Izakaya' },
  ];

  const filteredBrands = activeFilter === 'all'
    ? BRANDS
    : BRANDS.filter((b) => b.category === activeFilter);

  return (
    <section id="brands" className="py-24 bg-[#0d0c0c] relative overflow-hidden border-t border-[#261f17]">
      {/* Background Decorative Lighting */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#c22f2f]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1e1914] border border-[#4a3a27] text-[#d4af37] text-xs font-semibold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{lang === 'zh' ? '旗下經典品牌陣容' : 'OUR COLLECTION'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-tight text-white">
            {lang === 'zh' ? '六大美食殿堂・多元極致風味' : 'Six Distinct Journeys in Gastronomy'}
          </h2>

          <p className="text-sm sm:text-base text-[#a89e90] font-light leading-relaxed">
            {lang === 'zh'
              ? '從老字號正宗四川麻辣鍋、宮廷帝王鼎，到頂級日本A5和牛與東京深夜居酒屋，為每一次相聚譜寫奢華記憶。'
              : 'From ancestral spicy broths and dynastic palace rituals to prime A5 Wagyu feasts and Tokyo-style midnight izakaya.'}
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 ${
                  activeFilter === tab.id
                    ? 'bg-gradient-to-r from-[#d4af37] to-[#aa8010] text-[#0d0c0c] shadow-lg shadow-[#d4af37]/25 font-bold'
                    : 'bg-[#181411] hover:bg-[#251f1a] text-[#b8ada0] border border-[#382d20]'
                }`}
              >
                {lang === 'zh' ? tab.labelZh : tab.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Brands Grid (3 Columns on Large Screens) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBrands.map((brand) => (
            <div
              key={brand.id}
              id={`brand-card-${brand.id}`}
              className="group relative bg-[#14110f] rounded-lg border border-[#33291d] hover:border-[#d4af37]/60 shadow-xl overflow-hidden transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-between"
            >
              {/* Brand Card Image Header with Calligraphy Seal */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={brand.coverImage}
                  alt={lang === 'zh' ? brand.nameZh : brand.nameEn}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14110f] via-[#14110f]/40 to-transparent" />

                {/* Top Overlay Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                  {/* Brand Calligraphy Seal */}
                  <div className="px-3 py-1 rounded bg-black/70 backdrop-blur-md border border-[#d4af37]/40 text-[#d4af37] font-serif font-bold text-sm tracking-wider shadow-lg flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#d4af37] inline-block" />
                    <span>{brand.chineseCalligraphy || brand.nameZh.substring(0, 2)}</span>
                  </div>

                  {/* Price Range Pill */}
                  <div className="px-3 py-1 rounded-full bg-[#0d0c0c]/80 backdrop-blur-md border border-[#52412c] text-[#e5dbcc] text-xs font-semibold">
                    {brand.priceRange}
                  </div>
                </div>

                {/* Bottom of Image: Brand Name Overlay */}
                <div className="absolute bottom-3 left-5 right-5">
                  <div className="text-[11px] font-semibold text-[#d4af37] uppercase tracking-widest mb-1">
                    {brand.taglineEn.split('&')[0]}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-serif font-black text-white tracking-tight leading-tight">
                    {lang === 'zh' ? brand.nameZh : brand.nameEn}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-[#b5aa9b] line-clamp-2 leading-relaxed">
                    {lang === 'zh' ? brand.descriptionZh : brand.descriptionEn}
                  </p>

                  {/* Feature Highlights */}
                  <div className="mt-4 pt-4 border-t border-[#261f17] space-y-2">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8e816f]">
                      {lang === 'zh' ? '亮點特色' : 'Signature Highlights'}
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#ded5c7]">
                      {(lang === 'zh' ? brand.featuresZh : brand.featuresEn).slice(0, 2).map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] shrink-0" />
                          <span className="truncate">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="pt-4 border-t border-[#261f17] flex items-center justify-between gap-3">
                  <button
                    onClick={() => onSelectBrand(brand)}
                    className="flex-1 py-2.5 px-3 rounded bg-[#1c1714] hover:bg-[#28211b] border border-[#443625] text-xs font-bold text-[#e8dfd2] tracking-wider uppercase transition-all flex items-center justify-center gap-1.5 group/btn"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#d4af37] group-hover/btn:scale-110 transition-transform" />
                    <span>{lang === 'zh' ? '門市與菜單' : 'Details'}</span>
                  </button>

                  <button
                    onClick={() => onOpenReservation(brand.id)}
                    className="flex-1 py-2.5 px-3 rounded bg-gradient-to-r from-[#d4af37] via-[#f1dfaa] to-[#aa8010] hover:brightness-110 text-[#0d0c0c] text-xs font-black tracking-wider uppercase transition-all flex items-center justify-center gap-1.5 shadow-md shadow-[#d4af37]/20"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#14100b]" />
                    <span>{lang === 'zh' ? '預約訂位' : 'Book Table'}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
