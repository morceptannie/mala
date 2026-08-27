import React, { useState } from 'react';
import { History, Calendar, Sparkles, ChevronRight, Check } from 'lucide-react';
import { Language } from '../types';
import { TIMELINE_MILESTONES, IMAGES } from '../data/mockData';

interface StoryTimelineProps {
  lang: Language;
}

export const StoryTimeline: React.FC<StoryTimelineProps> = ({ lang }) => {
  const [selectedMilestone, setSelectedMilestone] = useState<number>(0);

  return (
    <section id="story" className="py-24 bg-[#0d0c0c] relative overflow-hidden border-t border-[#261f17]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1e1914] border border-[#483724] text-[#d4af37] text-xs font-bold tracking-widest uppercase">
            <History className="w-3.5 h-3.5" />
            <span>{lang === 'zh' ? '集團歷史傳奇' : 'OUR STORY'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-tight text-white">
            {lang === 'zh' ? '歲月淬鍊・麻辣風華錄' : 'A Legacy Forged in Spice & Fire'}
          </h2>

          <p className="text-sm sm:text-base text-[#a89d8d] font-light leading-relaxed">
            {lang === 'zh'
              ? '從2006年台北公館的第一鍋川味沸騰，到今日款待數百萬饕客的餐飲帝國，我們以對食材與火候的執著，寫下台灣鍋物史上的璀璨篇章。'
              : 'From our humble 2006 debut in Gongguan to a nationwide culinary benchmark, discover the passion, heritage, and relentless pursuit of culinary mastery.'}
          </p>
        </div>

        {/* Feature Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-20">
          <div className="lg:col-span-7 relative h-80 sm:h-96 lg:h-[450px] rounded-lg overflow-hidden border border-[#3c2f1f] shadow-2xl">
            <img
              src={IMAGES.chefHands}
              alt="Artisanal Chef Crafting Wagyu"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0c] via-transparent to-black/30" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="px-3 py-1 rounded bg-[#d4af37]/20 border border-[#d4af37]/40 text-[#d4af37] text-xs font-semibold uppercase tracking-wider">
                {lang === 'zh' ? '匠人精神' : 'Master Craftsmanship'}
              </span>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-white mt-2">
                {lang === 'zh' ? '「一鍋入魂，二十年如一日的火候堅持」' : '"Ancestral Broths Simmered for 48 Hours with 30 Spices"'}
              </h3>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6 text-[#cbc2b4]">
            <div className="space-y-3">
              <h3 className="text-2xl font-serif font-bold text-white">
                {lang === 'zh' ? '始於熱愛，成於極致' : 'Born from Passion, Defined by Quality'}
              </h3>
              <p className="text-sm leading-relaxed text-[#a89d8d]">
                {lang === 'zh'
                  ? '馬辣集團創辦人親赴四川重慶、成都尋訪百年名廚，帶回正統大紅袍花椒與道地牛油熬製秘方。我們堅持每鍋湯底以30種天然草本香料、頂級牛骨慢燉48小時，淬鍊出香而不嗆、麻而不燥的醇厚靈魂。'
                  : 'Our founders traveled across Chongqing and Chengdu to apprentice under ancestral hotpot masters, refining a secret 48-hour slow broth infused with Dahongpao peppercorns and thirty botanical herbs.'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded bg-[#16120f] border border-[#33271a]">
                <div className="text-xl font-display font-black text-[#d4af37]">48 Hours</div>
                <div className="text-xs text-[#8f8271] mt-1">
                  {lang === 'zh' ? '古法慢燉高湯' : 'Slow Broth Simmering'}
                </div>
              </div>
              <div className="p-4 rounded bg-[#16120f] border border-[#33271a]">
                <div className="text-xl font-display font-black text-[#d4af37]">30+ Spices</div>
                <div className="text-xs text-[#8f8271] mt-1">
                  {lang === 'zh' ? '天然中藥香料' : 'Botanical Herb Infusion'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Milestone Timeline Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
          {TIMELINE_MILESTONES.map((milestone, idx) => (
            <button
              key={milestone.year}
              onClick={() => setSelectedMilestone(idx)}
              className={`p-4 rounded-lg border text-left transition-all duration-300 ${
                selectedMilestone === idx
                  ? 'bg-[#221a13] border-[#d4af37] shadow-xl shadow-[#d4af37]/15'
                  : 'bg-[#14100d] border-[#312518] hover:bg-[#1b1510] text-[#a09483]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-2xl font-display font-black ${selectedMilestone === idx ? 'text-[#d4af37]' : 'text-[#7a6d5c]'}`}>
                  {milestone.year}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-black/40 text-[#c2b5a1]">
                  {lang === 'zh' ? milestone.tagZh : milestone.tagEn}
                </span>
              </div>
              <div className="text-xs font-serif font-semibold text-white mt-1 truncate">
                {lang === 'zh' ? milestone.titleZh.split('・')[0] : milestone.titleEn}
              </div>
            </button>
          ))}
        </div>

        {/* Active Milestone Card */}
        {(() => {
          const current = TIMELINE_MILESTONES[selectedMilestone];
          return (
            <div className="p-6 sm:p-10 rounded-xl bg-[#15110e] border border-[#443522] shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center animate-in fade-in duration-300">
              <div className="md:col-span-5 relative h-64 sm:h-72 rounded-lg overflow-hidden border border-[#3a2d1d]">
                <img
                  src={current.image}
                  alt={lang === 'zh' ? current.titleZh : current.titleEn}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#15110e] via-transparent to-transparent" />
              </div>

              <div className="md:col-span-7 space-y-4">
                <div className="inline-block px-3 py-1 rounded bg-[#d4af37]/20 border border-[#d4af37]/40 text-[#d4af37] text-xs font-bold uppercase tracking-wider">
                  {current.year} — {lang === 'zh' ? current.tagZh : current.tagEn}
                </div>

                <h3 className="text-2xl sm:text-3xl font-serif font-black text-white">
                  {lang === 'zh' ? current.titleZh : current.titleEn}
                </h3>

                <h4 className="text-sm font-medium text-[#d4af37]">
                  {lang === 'zh' ? current.subtitleZh : current.subtitleEn}
                </h4>

                <p className="text-sm text-[#b8ad9e] leading-relaxed">
                  {lang === 'zh' ? current.descriptionZh : current.descriptionEn}
                </p>
              </div>
            </div>
          );
        })()}
      </div>
    </section>
  );
};
