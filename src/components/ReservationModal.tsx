import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, Users, Utensils, CheckCircle2, Phone, Mail, User, Sparkles, MapPin } from 'lucide-react';
import { Brand, Language, ReservationData } from '../types';
import { BRANDS } from '../data/mockData';

interface ReservationModalProps {
  isOpen: boolean;
  preselectedBrandId?: string;
  preselectedBranchName?: string;
  lang: Language;
  onClose: () => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({
  isOpen,
  preselectedBrandId,
  preselectedBranchName,
  lang,
  onClose,
}) => {
  const [selectedBrandId, setSelectedBrandId] = useState<string>(preselectedBrandId || BRANDS[0].id);
  const [selectedBranch, setSelectedBranch] = useState<string>('');
  const [date, setDate] = useState<string>(
    new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );
  const [timeSlot, setTimeSlot] = useState<string>('18:00');
  const [guests, setGuests] = useState<number>(2);
  const [soupBase, setSoupBase] = useState<string>('經典麻辣 + 膠原蛋白大骨鍋');
  const [guestName, setGuestName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [occasion, setOccasion] = useState<string>('一般用餐');
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [bookingCode, setBookingCode] = useState<string>('');

  useEffect(() => {
    if (preselectedBrandId) {
      setSelectedBrandId(preselectedBrandId);
    }
  }, [preselectedBrandId]);

  const currentBrand = BRANDS.find((b) => b.id === selectedBrandId) || BRANDS[0];

  useEffect(() => {
    if (preselectedBranchName) {
      setSelectedBranch(preselectedBranchName);
    } else if (currentBrand.branches.length > 0) {
      setSelectedBranch(currentBrand.branches[0].name);
    }
  }, [currentBrand, preselectedBranchName]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !phone) return;
    const generatedCode = 'ML-' + Math.floor(100000 + Math.random() * 900000);
    setBookingCode(generatedCode);
    setIsSuccess(true);
  };

  const timeOptions = [
    '11:30', '12:00', '12:30', '13:00', '13:30',
    '17:30', '18:00', '18:30', '19:00', '19:30',
    '20:00', '21:00', '22:00', '23:30'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-300">
      <div className="relative w-full max-w-2xl bg-[#14110f] border border-[#443624] rounded-xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-[#1f1813] via-[#2a2119] to-[#1f1813] border-b border-[#3c2f1f] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded bg-[#d4af37]/20 border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37]">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-serif font-black text-white">
                {lang === 'zh' ? '馬辣集團・線上即時訂位' : 'MALA GROUP Instant Table Reservation'}
              </h2>
              <p className="text-xs text-[#d4af37]">
                {lang === 'zh' ? '全品牌席次即時預約・享專屬迎賓禮' : 'Guaranteed Seating with Exclusive Welcome Perk'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-black/40 hover:bg-black/80 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 overflow-y-auto">
          {isSuccess ? (
            <div className="text-center py-6 space-y-6 animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-[#1e2e18] border border-[#447a32] text-[#86efac] flex items-center justify-center mx-auto shadow-xl">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div className="space-y-1">
                <h3 className="text-2xl font-serif font-black text-white">
                  {lang === 'zh' ? '預約訂位成功！' : 'Reservation Confirmed!'}
                </h3>
                <p className="text-xs text-[#a89d8d]">
                  {lang === 'zh'
                    ? '確認簡訊與訂位詳情已發送至您的手機。現場請出示訂位代碼入座。'
                    : 'A confirmation SMS has been dispatched. Please present your booking code upon arrival.'}
                </p>
              </div>

              {/* Booking Summary Ticket */}
              <div className="p-6 rounded-lg bg-[#1a1410] border border-[#483724] text-left max-w-md mx-auto space-y-3 font-sans">
                <div className="flex justify-between border-b border-[#332517] pb-3">
                  <span className="text-xs text-[#8c7f6e]">{lang === 'zh' ? '訂位代碼' : 'Booking Code'}</span>
                  <span className="text-base font-display font-black text-[#d4af37] tracking-wider">{bookingCode}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-[#8c7f6e]">{lang === 'zh' ? '預約品牌' : 'Brand'}:</span>
                  <span className="text-white font-medium">{lang === 'zh' ? currentBrand.nameZh : currentBrand.nameEn}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-[#8c7f6e]">{lang === 'zh' ? '預約門市' : 'Branch'}:</span>
                  <span className="text-white font-medium">{selectedBranch}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-[#8c7f6e]">{lang === 'zh' ? '用餐時間' : 'Time'}:</span>
                  <span className="text-white font-medium">{date} {timeSlot}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-[#8c7f6e]">{lang === 'zh' ? '用餐人數' : 'Party'}:</span>
                  <span className="text-white font-medium">{guests} {lang === 'zh' ? '位貴賓' : 'Guests'}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-[#8c7f6e]">{lang === 'zh' ? '訂位姓名' : 'Name'}:</span>
                  <span className="text-white font-medium">{guestName} ({phone})</span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="px-8 py-3 rounded bg-gradient-to-r from-[#d4af37] to-[#aa8010] text-black font-extrabold text-xs uppercase tracking-widest hover:brightness-110"
              >
                {lang === 'zh' ? '完成並返回' : 'Done & Return'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Brand Selector */}
              <div>
                <label className="block text-xs font-bold text-[#d4af37] uppercase tracking-wider mb-2">
                  1. {lang === 'zh' ? '選擇旗下品牌' : 'Select Brand'}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {BRANDS.map((b) => (
                    <button
                      type="button"
                      key={b.id}
                      onClick={() => {
                        setSelectedBrandId(b.id);
                        if (b.branches.length > 0) setSelectedBranch(b.branches[0].name);
                      }}
                      className={`p-2.5 rounded text-left border transition-all text-xs ${
                        selectedBrandId === b.id
                          ? 'bg-[#291f16] border-[#d4af37] text-white font-bold shadow-md'
                          : 'bg-[#181310] border-[#312519] text-[#9c8e7e] hover:bg-[#201914]'
                      }`}
                    >
                      <div className="truncate">{lang === 'zh' ? b.nameZh : b.nameEn}</div>
                      <div className="text-[10px] text-[#d4af37]">{b.priceRange}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Branch Selector */}
              <div>
                <label className="block text-xs font-bold text-[#d4af37] uppercase tracking-wider mb-2">
                  2. {lang === 'zh' ? '選擇門市據點' : 'Select Branch Location'}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {currentBrand.branches.map((br) => (
                    <button
                      type="button"
                      key={br.name}
                      onClick={() => setSelectedBranch(br.name)}
                      className={`p-2.5 rounded text-left border transition-all text-xs flex items-center justify-between ${
                        selectedBranch === br.name
                          ? 'bg-[#291f16] border-[#d4af37] text-white font-bold'
                          : 'bg-[#181310] border-[#312519] text-[#9c8e7e] hover:bg-[#201914]'
                      }`}
                    >
                      <div className="truncate">
                        <span className="text-[#d4af37] mr-1">[{br.city}]</span> {br.name}
                      </div>
                      <MapPin className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Date, Time & Guests Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs text-[#c2b6a5] font-medium mb-1">
                    {lang === 'zh' ? '用餐日期' : 'Date'}
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 rounded bg-[#1c1612] border border-[#3e3020] text-sm text-white focus:outline-none focus:border-[#d4af37]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#c2b6a5] font-medium mb-1">
                    {lang === 'zh' ? '用餐時段' : 'Time Slot'}
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-3 py-2 rounded bg-[#1c1612] border border-[#3e3020] text-sm text-white focus:outline-none focus:border-[#d4af37]"
                  >
                    {timeOptions.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-[#c2b6a5] font-medium mb-1">
                    {lang === 'zh' ? '貴賓人數' : 'Party Size'}
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded bg-[#1c1612] border border-[#3e3020] text-sm text-white focus:outline-none focus:border-[#d4af37]"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 16, 20].map((n) => (
                      <option key={n} value={n}>
                        {n} {lang === 'zh' ? '位' : 'People'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Guest Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#c2b6a5] font-medium mb-1">
                    {lang === 'zh' ? '貴賓姓名' : 'Contact Name'} *
                  </label>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder={lang === 'zh' ? '例如：王小明 先生' : 'e.g. Michael Vance'}
                    className="w-full px-3 py-2 rounded bg-[#1c1612] border border-[#3e3020] text-sm text-white focus:outline-none focus:border-[#d4af37]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#c2b6a5] font-medium mb-1">
                    {lang === 'zh' ? '手機電話 (收簡訊)' : 'Mobile Phone'} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0912-345-678"
                    className="w-full px-3 py-2 rounded bg-[#1c1612] border border-[#3e3020] text-sm text-white focus:outline-none focus:border-[#d4af37]"
                  />
                </div>
              </div>

              {/* Special Occasion & Soup Base */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#c2b6a5] font-medium mb-1">
                    {lang === 'zh' ? '用餐目的 / 備註' : 'Occasion / Notes'}
                  </label>
                  <select
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full px-3 py-2 rounded bg-[#1c1612] border border-[#3e3020] text-sm text-white focus:outline-none focus:border-[#d4af37]"
                  >
                    <option value="一般用餐">{lang === 'zh' ? '日常聚餐 / 一般用餐' : 'Casual Dining'}</option>
                    <option value="當月壽星慶生">{lang === 'zh' ? '🎂 當月壽星慶生 (贈專屬生日禮)' : '🎂 Birthday Celebration'}</option>
                    <option value="商務宴請">{lang === 'zh' ? '👔 商務宴請 / 靜音包廂' : '👔 Business Dinner'}</option>
                    <option value="紀念日慶祝">{lang === 'zh' ? '🥂 週年紀念日慶祝' : '🥂 Anniversary'}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-[#c2b6a5] font-medium mb-1">
                    {lang === 'zh' ? '電子信箱 (選填)' : 'Email (Optional)'}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="guest@example.com"
                    className="w-full px-3 py-2 rounded bg-[#1c1612] border border-[#3e3020] text-sm text-white focus:outline-none focus:border-[#d4af37]"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3.5 rounded bg-gradient-to-r from-[#d4af37] via-[#f3e1a8] to-[#aa8010] text-[#0d0c0c] font-black text-sm uppercase tracking-widest hover:brightness-110 shadow-xl shadow-[#d4af37]/25 transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-black" />
                <span>{lang === 'zh' ? '確認並送出線上預約' : 'Confirm & Reserve Table'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
