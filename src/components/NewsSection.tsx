import React, { useState } from 'react';
import { Newspaper, Calendar, ArrowRight, Sparkles, ChevronRight } from 'lucide-react';
import { NewsItem, Language } from '../types';
import { NEWS_DISPATCHES } from '../data/mockData';

interface NewsSectionProps {
  lang: Language;
  onSelectNews: (news: NewsItem) => void;
}

export const NewsSection: React.FC<NewsSectionProps> = ({ lang, onSelectNews }) => {
  const [selectedCat, setSelectedCat] = useState<string>('all');

  const categories = [
    { id: 'all', labelZh: '全部消息', labelEn: 'All Dispatches' },
    { id: 'seasonal', labelZh: '旬味盛宴', labelEn: 'Seasonal Specials' },
    { id: 'beverage', labelZh: '酒水美學', labelEn: 'Beverage' },
    { id: 'expansion', labelZh: '展店快訊', labelEn: 'Expansion' },
  ];

  const filteredNews = NEWS_DISPATCHES.filter((item) => {
    if (selectedCat === 'all') return true;
    if (selectedCat === 'seasonal') return item.categoryZh === '旬味盛宴';
    if (selectedCat === 'beverage') return item.categoryZh === '酒水美學';
    if (selectedCat === 'expansion') return item.categoryZh === '展店快訊';
    return true;
  });

  return (
    <section id="news" className="py-24 bg-[#0a0909] relative overflow-hidden border-t border-[#221b14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1b1612] border border-[#483724] text-[#d4af37] text-xs font-bold tracking-widest uppercase">
              <Newspaper className="w-3.5 h-3.5" />
              <span>{lang === 'zh' ? '最新消息與媒體動態' : 'LATEST DISPATCHES'}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-tight text-white">
              {lang === 'zh' ? '旬味季節與品牌快訊' : 'Stories & Seasonal Releases'}
            </h2>

            <p className="text-sm text-[#a09483] font-light leading-relaxed">
              {lang === 'zh'
                ? '探索最新季節和牛特仕菜單、冠軍茶酒調飲上市、新店開幕誌慶與深度飲食美學。'
                : 'Explore our latest seasonal Wagyu collaborations, craft tea-cocktail releases, and flagship openings.'}
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCat(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all ${
                  selectedCat === cat.id
                    ? 'bg-[#d4af37] text-black font-bold'
                    : 'bg-[#181411] text-[#a09483] hover:bg-[#251e18] border border-[#33281c]'
                }`}
              >
                {lang === 'zh' ? cat.labelZh : cat.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Big Article + Sub-grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Hero Card (Large Left Bento) */}
          {filteredNews[0] && (
            <div
              onClick={() => onSelectNews(filteredNews[0])}
              className="lg:col-span-7 group cursor-pointer rounded-xl bg-[#14110e] border border-[#362a1c] hover:border-[#d4af37]/70 shadow-2xl overflow-hidden flex flex-col justify-between transition-all duration-500 hover:-translate-y-1.5"
            >
              <div className="relative h-72 sm:h-96 overflow-hidden">
                <img
                  src={filteredNews[0].image}
                  alt={lang === 'zh' ? filteredNews[0].titleZh : filteredNews[0].titleEn}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14110e] via-[#14110e]/40 to-transparent" />

                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded bg-[#d4af37] text-black text-xs font-black uppercase tracking-wider shadow-lg">
                    {filteredNews[0].badge || (lang === 'zh' ? filteredNews[0].categoryZh : filteredNews[0].categoryEn)}
                  </span>
                </div>

                <div className="absolute bottom-4 left-6 right-6">
                  <div className="flex items-center gap-2 text-xs text-[#d4af37] font-medium mb-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{filteredNews[0].date}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-serif font-black text-white leading-snug group-hover:text-[#f4e0aa] transition-colors">
                    {lang === 'zh' ? filteredNews[0].titleZh : filteredNews[0].titleEn}
                  </h3>
                </div>
              </div>

              <div className="p-6 pt-2 flex items-center justify-between">
                <p className="text-xs sm:text-sm text-[#a89d8d] line-clamp-2 pr-4">
                  {lang === 'zh' ? filteredNews[0].summaryZh : filteredNews[0].summaryEn}
                </p>
                <div className="w-10 h-10 rounded-full bg-[#201914] border border-[#483724] flex items-center justify-center text-[#d4af37] shrink-0 group-hover:bg-[#d4af37] group-hover:text-black transition-all">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          )}

          {/* Right Sub-Cards Grid */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            {filteredNews.slice(1, 4).map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectNews(item)}
                className="group cursor-pointer p-4 sm:p-5 rounded-lg bg-[#14110e] border border-[#332619] hover:border-[#d4af37]/60 transition-all duration-300 hover:bg-[#1a1512] flex gap-4 items-center"
              >
                <img
                  src={item.image}
                  alt={lang === 'zh' ? item.titleZh : item.titleEn}
                  className="w-24 sm:w-28 h-24 sm:h-28 rounded-md object-cover shrink-0 border border-[#3f3120] group-hover:scale-105 transition-transform"
                  referrerPolicy="no-referrer"
                />

                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-2 py-0.5 rounded bg-[#241c15] text-[#d4af37] font-semibold uppercase">
                      {lang === 'zh' ? item.categoryZh : item.categoryEn}
                    </span>
                    <span className="text-[11px] text-[#7a6e5e]">{item.date}</span>
                  </div>

                  <h4 className="text-sm font-serif font-bold text-white line-clamp-2 group-hover:text-[#f4e0aa] transition-colors leading-snug">
                    {lang === 'zh' ? item.titleZh : item.titleEn}
                  </h4>

                  <p className="text-xs text-[#9c9080] line-clamp-1">
                    {lang === 'zh' ? item.summaryZh : item.summaryEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
