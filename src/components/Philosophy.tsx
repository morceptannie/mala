import React from 'react';
import { Sparkles, Crown, Flame, CheckCircle2, ShieldCheck, HeartHandshake } from 'lucide-react';
import { Language } from '../types';
import { PHILOSOPHY_PILLARS, IMAGES } from '../data/mockData';

interface PhilosophyProps {
  lang: Language;
}

export const Philosophy: React.FC<PhilosophyProps> = ({ lang }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#d4af37]" />;
      case 'Crown':
        return <Crown className="w-6 h-6 text-[#d4af37]" />;
      case 'Flame':
        return <Flame className="w-6 h-6 text-[#d4af37]" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#d4af37]" />;
    }
  };

  return (
    <section id="philosophy" className="py-24 bg-[#0a0909] relative overflow-hidden border-t border-[#221b14]">
      {/* Background macro Wagyu texture overlay */}
      <div className="absolute inset-0 z-0 opacity-10">
        <img
          src={IMAGES.wagyuMacro}
          alt="Wagyu Marbling Texture"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0909] via-transparent to-[#0a0909]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1b1612] border border-[#483724] text-[#d4af37] text-xs font-bold tracking-widest uppercase">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{lang === 'zh' ? '集團經營理念' : 'OUR PHILOSOPHY'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-tight text-white">
            {lang === 'zh' ? '平易近人的奢華美學' : 'The Art of Approachable Luxury'}
          </h2>

          <p className="text-sm sm:text-base text-[#a89d8d] font-light leading-relaxed">
            {lang === 'zh'
              ? '馬辣集團秉持三大核心支柱：頂級食材產地直送、極致親民奢華體驗、以及永不停歇的風味創新，讓每一次聚會都成為銘心時刻。'
              : 'Our culinary empire stands upon three unyielding pillars: direct-origin provenance, accessible everyday luxury, and perpetual gastronomic innovation.'}
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PHILOSOPHY_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="relative rounded-lg bg-[#14110f]/90 border border-[#332719] hover:border-[#d4af37]/70 p-7 sm:p-8 flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 group shadow-2xl backdrop-blur-sm"
            >
              {/* Pillar Number & Icon */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-4xl font-display font-black text-[#443522] group-hover:text-[#d4af37] transition-colors">
                    {pillar.num}
                  </span>
                  <div className="w-12 h-12 rounded-sm bg-[#1e1813] border border-[#463521] flex items-center justify-center group-hover:scale-110 transition-transform">
                    {getIcon(pillar.iconName)}
                  </div>
                </div>

                {/* Title & Subtitle */}
                <div>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-tight">
                    {lang === 'zh' ? pillar.titleZh : pillar.titleEn}
                  </h3>
                  <div className="text-xs text-[#d4af37] tracking-wider font-medium mt-1">
                    {lang === 'zh' ? pillar.subtitleZh : pillar.subtitleEn}
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#b2a696] leading-relaxed pt-2">
                  {lang === 'zh' ? pillar.descZh : pillar.descEn}
                </p>
              </div>

              {/* Bullet Points */}
              <div className="mt-6 pt-5 border-t border-[#261e15] space-y-2.5">
                {(lang === 'zh' ? pillar.pointsZh : pillar.pointsEn).map((point, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-[#dfd6c8]">
                    <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Commitment Banner */}
        <div className="mt-16 p-8 rounded-lg bg-gradient-to-r from-[#17120e] via-[#1f1913] to-[#17120e] border border-[#3f3120] flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-[#292017] border border-[#5a4428] flex items-center justify-center text-[#d4af37] shrink-0">
              <HeartHandshake className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-lg font-serif font-bold text-white">
                {lang === 'zh' ? '嚴格食安與國際品質認證' : 'Food Safety & Origin Traceability Guarantee'}
              </h4>
              <p className="text-xs text-[#a09483] mt-1">
                {lang === 'zh'
                  ? '全集團肉品皆具產地檢驗證明，通過HACCP與ISO22000最高國際食品安全雙重認證。'
                  : 'All meat cuts undergo rigorous origin inspections, fully certified under HACCP and ISO22000 standards.'}
              </p>
            </div>
          </div>
          <div className="px-5 py-2.5 rounded bg-[#0d0c0c] border border-[#483723] text-xs font-bold tracking-widest text-[#d4af37] uppercase shrink-0">
            100% CERTIFIED ORIGIN
          </div>
        </div>
      </div>
    </section>
  );
};
