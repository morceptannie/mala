import React from 'react';
import { X, Calendar, Tag, Share2, Sparkles, ArrowLeft } from 'lucide-react';
import { NewsItem, Language } from '../types';

interface NewsDetailModalProps {
  news: NewsItem | null;
  lang: Language;
  onClose: () => void;
}

export const NewsDetailModal: React.FC<NewsDetailModalProps> = ({ news, lang, onClose }) => {
  if (!news) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-300">
      <div className="relative w-full max-w-3xl bg-[#14110f] border border-[#443725] rounded-lg shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        {/* Header Cover Image */}
        <div className="relative h-64 sm:h-80 w-full shrink-0 overflow-hidden">
          <img
            src={news.image}
            alt={lang === 'zh' ? news.titleZh : news.titleEn}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14110f] via-[#14110f]/40 to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 hover:bg-black/90 border border-white/20 text-white transition-colors z-20"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Badge & Date */}
          <div className="absolute bottom-4 left-6 right-6 flex items-center gap-3">
            <span className="px-3 py-1 rounded bg-[#d4af37] text-[#0d0c0c] text-xs font-black uppercase tracking-wider">
              {lang === 'zh' ? news.categoryZh : news.categoryEn}
            </span>
            <span className="text-xs text-[#d8cfc0] flex items-center gap-1.5 font-medium">
              <Calendar className="w-3.5 h-3.5 text-[#d4af37]" />
              {news.date}
            </span>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-[#d8d0c5]">
          <h2 className="text-2xl sm:text-3xl font-serif font-black text-white leading-tight">
            {lang === 'zh' ? news.titleZh : news.titleEn}
          </h2>

          <div className="p-4 rounded-md bg-[#1d1814] border-l-4 border-[#d4af37] text-sm text-[#e4dacb] italic">
            {lang === 'zh' ? news.summaryZh : news.summaryEn}
          </div>

          <div className="text-sm leading-relaxed text-[#bcb2a3] space-y-4 pt-2">
            <p>{lang === 'zh' ? news.contentZh : news.contentEn}</p>
            <p>
              {lang === 'zh'
                ? '歡迎饕客即刻透過線上系統預約，或親洽各旗艦門市品嚐。如欲了解更多活動詳情與專屬會員回饋，請洽詢現場門市服務人員。'
                : 'Guests are warmly welcomed to reserve through our online booking portal or visit our flagship dining salons. For further inquiries and VIP perks, please contact our in-store concierges.'}
            </p>
          </div>

          <div className="pt-6 border-t border-[#261e16] flex items-center justify-between">
            <button
              onClick={onClose}
              className="px-5 py-2 rounded bg-[#1f1914] hover:bg-[#2c241d] border border-[#443625] text-xs font-bold text-[#d4af37] uppercase tracking-wider flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{lang === 'zh' ? '返回消息列表' : 'Back to News'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
