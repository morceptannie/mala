import React from 'react';
import { X, MapPin, Phone, Clock, ExternalLink, Calendar, Sparkles, CheckCircle2, DollarSign } from 'lucide-react';
import { Brand, Language } from '../types';

interface BrandDetailModalProps {
  brand: Brand | null;
  lang: Language;
  onClose: () => void;
  onBookBranch: (brandId: string, branchName: string) => void;
}

export const BrandDetailModal: React.FC<BrandDetailModalProps> = ({
  brand,
  lang,
  onClose,
  onBookBranch,
}) => {
  if (!brand) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-300">
      <div className="relative w-full max-w-4xl bg-[#14110f] border border-[#443725] rounded-lg shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        {/* Modal Header with Cover Banner */}
        <div className="relative h-60 sm:h-72 w-full shrink-0 overflow-hidden">
          <img
            src={brand.coverImage}
            alt={lang === 'zh' ? brand.nameZh : brand.nameEn}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14110f] via-[#14110f]/60 to-black/50" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 hover:bg-black/90 border border-white/20 text-white transition-colors z-20"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Brand Info on Banner */}
          <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-block px-3 py-1 rounded bg-[#d4af37]/20 border border-[#d4af37]/50 text-[#d4af37] text-xs font-semibold uppercase tracking-wider mb-2">
                {brand.priceRange}
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-black text-white">
                {lang === 'zh' ? brand.nameZh : brand.nameEn}
              </h2>
              <p className="text-sm text-[#d4af37] tracking-wider mt-1">
                {lang === 'zh' ? brand.taglineZh : brand.taglineEn}
              </p>
            </div>
            <button
              onClick={() => onBookBranch(brand.id, brand.branches[0]?.name || '')}
              className="px-6 py-2.5 rounded bg-gradient-to-r from-[#d4af37] to-[#aa8010] text-[#0d0c0c] font-bold text-xs tracking-widest uppercase hover:brightness-110 shrink-0 flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>{lang === 'zh' ? '預約此品牌' : 'Book Table'}</span>
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 text-[#d8d0c5]">
          {/* Description */}
          <div>
            <h3 className="text-lg font-serif font-bold text-white mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#d4af37]" />
              <span>{lang === 'zh' ? '品牌理念與特色' : 'Brand Philosophy & Concept'}</span>
            </h3>
            <p className="text-sm leading-relaxed text-[#bcb2a3]">
              {lang === 'zh' ? brand.descriptionZh : brand.descriptionEn}
            </p>
          </div>

          {/* Key Features & Signature Dishes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 rounded-md bg-[#1d1814] border border-[#352a1d]">
              <h4 className="text-sm font-serif font-bold text-[#d4af37] uppercase tracking-wider mb-3">
                {lang === 'zh' ? '經典特色與服務' : 'Signature Highlights'}
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                {(lang === 'zh' ? brand.featuresZh : brand.featuresEn).map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-md bg-[#1d1814] border border-[#352a1d]">
              <h4 className="text-sm font-serif font-bold text-[#d4af37] uppercase tracking-wider mb-3">
                {lang === 'zh' ? '招牌必吃推薦' : 'Must-Try Signature Dishes'}
              </h4>
              <div className="flex flex-wrap gap-2">
                {(lang === 'zh' ? brand.signatureDishesZh : brand.signatureDishesEn).map((dish, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-full bg-[#27211b] border border-[#4d3c27] text-xs font-medium text-[#e4dacb]"
                  >
                    ✦ {dish}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Menu Highlights Gallery */}
          {brand.menuHighlights && brand.menuHighlights.length > 0 && (
            <div>
              <h3 className="text-lg font-serif font-bold text-white mb-4">
                {lang === 'zh' ? '主廚精選圖鑑' : 'Gourmet Highlights'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {brand.menuHighlights.map((item, idx) => (
                  <div key={idx} className="flex gap-4 p-3 rounded bg-[#1b1613] border border-[#382c1e]">
                    <img
                      src={item.image}
                      alt={lang === 'zh' ? item.titleZh : item.titleEn}
                      className="w-24 h-24 object-cover rounded shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex flex-col justify-center">
                      <h5 className="font-serif font-bold text-sm text-white">
                        {lang === 'zh' ? item.titleZh : item.titleEn}
                      </h5>
                      <p className="text-xs text-[#a89d8d] mt-1 leading-relaxed">
                        {lang === 'zh' ? item.descZh : item.descEn}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Branches Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-serif font-bold text-white flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#d4af37]" />
                <span>{lang === 'zh' ? '門市據點與營業資訊' : 'Locations & Store Hours'}</span>
              </h3>
              <span className="text-xs text-[#a09483]">
                {lang === 'zh' ? `共 ${brand.branches.length} 家精選門市` : `${brand.branches.length} Flagship Stores`}
              </span>
            </div>

            <div className="space-y-3">
              {brand.branches.map((branch, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-md bg-[#1c1714] hover:bg-[#231d19] border border-[#3a2e1f] transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-serif font-bold text-base text-white">{branch.name}</span>
                      <span className="px-2 py-0.5 rounded bg-[#2b2217] text-[10px] text-[#d4af37] font-semibold">
                        {branch.city}
                      </span>
                    </div>
                    <p className="text-xs text-[#a69b8b] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#88704c] shrink-0" />
                      <span>{branch.address}</span>
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#8c8070] pt-1">
                      <span className="flex items-center gap-1">
                        <Phone className="w-3 h-3 text-[#d4af37]" />
                        {branch.phone}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#d4af37]" />
                        {branch.hours}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => onBookBranch(brand.id, branch.name)}
                      className="px-4 py-2 rounded bg-gradient-to-r from-[#d4af37] to-[#aa8010] hover:brightness-110 text-[#0d0c0c] text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-1.5"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{lang === 'zh' ? '預約此店' : 'Book Here'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
