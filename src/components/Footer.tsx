import React from 'react';
import { Sparkles, Phone, Mail, MapPin, Globe, Shield, Heart } from 'lucide-react';
import { Language } from '../types';
import { BRANDS } from '../data/mockData';

interface FooterProps {
  lang: Language;
  onOpenReservation: (brandId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onOpenReservation }) => {
  return (
    <footer className="bg-[#080707] text-[#a09483] border-t border-[#261e16] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#211a13]">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded bg-gradient-to-br from-[#d4af37] to-[#aa8010] flex items-center justify-center text-black font-serif font-black text-lg shadow-lg">
                馬
              </div>
              <div>
                <span className="text-lg font-display font-black tracking-widest text-white block">
                  MALA GROUP
                </span>
                <span className="text-[10px] tracking-widest text-[#d4af37] uppercase font-serif">
                  {lang === 'zh' ? '馬辣頂級餐飲集團' : 'Gourmet Dining Collective'}
                </span>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#8f8272] max-w-sm">
              {lang === 'zh'
                ? '台灣頂級鍋物霸王。自2006年創立以來，旗下涵蓋麻辣鴛鴦火鍋、頂級和牛放題、宮廷御膳與日式燒肉居酒屋等多元品牌，傳遞極致美味與感動服務。'
                : "Taiwan's premier hotpot and luxury dining collective. Committed to uncompromising culinary provenance, imperial hospitality, and timeless taste since 2006."}
            </p>

            <div className="pt-2 text-xs space-y-1.5 text-[#b2a593]">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>{lang === 'zh' ? '集團總部：台北市大安區忠孝東路四段' : 'HQ: Zhongxiao E. Rd., Da’an Dist., Taipei City'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>0800-000-668 / 02-2365-7625</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>service@mala-group.com.tw</span>
              </div>
            </div>
          </div>

          {/* Col 2: Brand Lineup */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">
              {lang === 'zh' ? '旗下六大品牌' : 'Our Brands'}
            </h4>
            <ul className="space-y-2 text-xs text-[#cfc5b6]">
              {BRANDS.map((b) => (
                <li key={b.id}>
                  <button
                    onClick={() => onOpenReservation(b.id)}
                    className="hover:text-[#d4af37] transition-colors text-left"
                  >
                    {lang === 'zh' ? b.nameZh : b.nameEn}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">
              {lang === 'zh' ? '探索馬辣' : 'Navigation'}
            </h4>
            <ul className="space-y-2 text-xs text-[#cfc5b6]">
              <li><a href="#home" className="hover:text-[#d4af37] transition-colors">{lang === 'zh' ? '首頁' : 'Home'}</a></li>
              <li><a href="#brands" className="hover:text-[#d4af37] transition-colors">{lang === 'zh' ? '旗下品牌' : 'Our Brands'}</a></li>
              <li><a href="#story" className="hover:text-[#d4af37] transition-colors">{lang === 'zh' ? '品牌故事' : 'Our Story'}</a></li>
              <li><a href="#philosophy" className="hover:text-[#d4af37] transition-colors">{lang === 'zh' ? '經營理念' : 'Philosophy'}</a></li>
              <li><a href="#news" className="hover:text-[#d4af37] transition-colors">{lang === 'zh' ? '最新消息' : 'News & Media'}</a></li>
              <li><a href="#vip" className="hover:text-[#d4af37] transition-colors">{lang === 'zh' ? '尊榮會員' : 'VIP Club'}</a></li>
            </ul>
          </div>

          {/* Col 4: Food Safety & Certifications */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">
              {lang === 'zh' ? '品質承諾' : 'Certifications'}
            </h4>
            <div className="space-y-2 text-xs text-[#8e8170]">
              <div className="flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-[#86efac]" />
                <span>ISO 22000 國際食品認證</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-[#86efac]" />
                <span>HACCP 國家食品安全認證</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>日本食肉格付協會A5和牛認證</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>哈根達斯官方特約授權旗艦店</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#716556] gap-4">
          <div>
            © {new Date().getFullYear()} MALA GOURMET DINING GROUP. All rights reserved. 馬辣頂級餐飲集團 版權所有
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-[#b8aa97] cursor-pointer">隱私權政策</span>
            <span>•</span>
            <span className="hover:text-[#b8aa97] cursor-pointer">服務條款</span>
            <span>•</span>
            <span className="hover:text-[#b8aa97] cursor-pointer">食安登錄履歷</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
