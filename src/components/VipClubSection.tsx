import React, { useState } from 'react';
import { Crown, Gift, Sparkles, Check, ArrowRight, Shield, Award, CreditCard } from 'lucide-react';
import { Language } from '../types';
import { VIP_TIERS } from '../data/mockData';

interface VipClubProps {
  lang: Language;
  onOpenReservation: () => void;
}

export const VipClubSection: React.FC<VipClubProps> = ({ lang, onOpenReservation }) => {
  const [joined, setJoined] = useState(false);
  const [memberPhone, setMemberPhone] = useState('');
  const [memberName, setMemberName] = useState('');
  const [spendAmount, setSpendAmount] = useState<number>(3000);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberPhone || !memberName) return;
    setJoined(true);
  };

  const calculatedPoints = Math.floor((spendAmount / 100) * 5);

  return (
    <section id="vip" className="py-24 bg-[#0d0c0c] relative overflow-hidden border-t border-[#261f17]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1e1914] border border-[#483724] text-[#d4af37] text-xs font-bold tracking-widest uppercase">
            <Crown className="w-3.5 h-3.5" />
            <span>{lang === 'zh' ? '尊榮馬辣會員俱樂部' : 'MALA VIP PRIVILEGES'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-tight text-white">
            {lang === 'zh' ? '極致尊榮・專屬私享禮遇' : 'Exclusive Dining Privileges & Rewards'}
          </h2>

          <p className="text-sm sm:text-base text-[#a89d8d] font-light leading-relaxed">
            {lang === 'zh'
              ? '立即免費加入馬辣頂級會員，享入會禮「天使紅蝦 / 頂級牛舌券」，累積消費解鎖生日全桌升級與帝王黑金特權。'
              : 'Join our elite loyalty club to unlock instant welcome gifts, birthday table-wide upgrades, and private dining salon access.'}
          </p>
        </div>

        {/* 3 VIP Tier Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {VIP_TIERS.map((tier, idx) => (
            <div
              key={idx}
              className={`relative rounded-xl p-6 sm:p-8 border ${tier.borderCol} bg-gradient-to-b ${tier.cardColor} shadow-2xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-black/50 text-[#d4af37] border border-[#d4af37]/30 tracking-wider">
                    {lang === 'zh' ? tier.reqZh : tier.reqEn}
                  </span>
                  <Crown className="w-5 h-5 text-[#d4af37]" />
                </div>

                <h3 className="text-2xl font-serif font-black text-white">
                  {lang === 'zh' ? tier.nameZh : tier.nameEn}
                </h3>

                <div className="mt-6 pt-6 border-t border-white/10 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#d4af37]">
                    {lang === 'zh' ? '專屬會員禮遇' : 'Exclusive Privileges'}
                  </div>
                  <ul className="space-y-2.5 text-xs text-[#e4dbce]">
                    {(lang === 'zh' ? tier.perksZh : tier.perksEn).map((perk, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#d4af37] shrink-0 mt-0.5" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-8">
                <button
                  onClick={onOpenReservation}
                  className="w-full py-2.5 rounded bg-black/40 hover:bg-black/60 border border-white/20 text-xs font-bold uppercase tracking-wider text-white transition-all flex items-center justify-center gap-1.5"
                >
                  <span>{lang === 'zh' ? '預約尊榮席次' : 'Book with VIP'}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#d4af37]" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Member Sign up & Points Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Fast Signup Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl bg-[#14110e] border border-[#382b1d] shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <Gift className="w-6 h-6 text-[#d4af37]" />
              <h3 className="text-xl font-serif font-bold text-white">
                {lang === 'zh' ? '10秒免費註冊・即贈入會雙重好禮' : 'Instant 10-Second VIP Enrollment'}
              </h3>
            </div>
            <p className="text-xs text-[#a09483] mb-6">
              {lang === 'zh'
                ? '綁定手機號碼，下次於全台任一品牌門市結帳即可累積點數並享會員生日禮。'
                : 'Register your mobile number to earn dining points and redeem birthday vouchers across all brands.'}
            </p>

            {joined ? (
              <div className="p-6 rounded bg-[#1c2817] border border-[#3e6b2e] text-center space-y-3 animate-in zoom-in-95 duration-300">
                <div className="w-12 h-12 rounded-full bg-[#2f5522] text-[#86efac] flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-serif font-bold text-white">
                  {lang === 'zh' ? `恭喜 ${memberName} 尊榮貴賓！` : `Welcome, ${memberName}!`}
                </h4>
                <p className="text-xs text-[#bbf7d0]">
                  {lang === 'zh'
                    ? '入會禮「極品天使紅蝦免費兌換券」已派發至您的會員帳戶（' + memberPhone + '）！'
                    : 'Your welcome voucher has been loaded into your digital membership profile.'}
                </p>
              </div>
            ) : (
              <form onSubmit={handleJoin} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#c4b9a9] font-medium mb-1">
                      {lang === 'zh' ? '貴賓大名' : 'Full Name'}
                    </label>
                    <input
                      type="text"
                      required
                      value={memberName}
                      onChange={(e) => setMemberName(e.target.value)}
                      placeholder={lang === 'zh' ? '例如：林先生 / 陳小姐' : 'e.g. Alexander Chen'}
                      className="w-full px-4 py-2.5 rounded bg-[#1c1713] border border-[#443522] focus:border-[#d4af37] text-sm text-white focus:outline-none placeholder:text-[#5a4f40]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#c4b9a9] font-medium mb-1">
                      {lang === 'zh' ? '手機號碼 (會員帳號)' : 'Mobile Phone'}
                    </label>
                    <input
                      type="tel"
                      required
                      value={memberPhone}
                      onChange={(e) => setMemberPhone(e.target.value)}
                      placeholder="0912-345-678"
                      className="w-full px-4 py-2.5 rounded bg-[#1c1713] border border-[#443522] focus:border-[#d4af37] text-sm text-white focus:outline-none placeholder:text-[#5a4f40]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded bg-gradient-to-r from-[#d4af37] via-[#f3e1a8] to-[#aa8010] text-black font-extrabold text-xs uppercase tracking-widest hover:brightness-110 shadow-lg shadow-[#d4af37]/20 transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-black" />
                  <span>{lang === 'zh' ? '免費立即入會領取好禮' : 'Join VIP & Claim Voucher'}</span>
                </button>
              </form>
            )}
          </div>

          {/* Dining Points Simulator */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-xl bg-[#14110e] border border-[#382b1d] shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <CreditCard className="w-5 h-5 text-[#d4af37]" />
                <h3 className="text-lg font-serif font-bold text-white">
                  {lang === 'zh' ? '消費點數回饋試算' : 'Points Reward Calculator'}
                </h3>
              </div>
              <p className="text-xs text-[#9a8d7d]">
                {lang === 'zh' ? '每消費 NT$ 100 即可累積 5~10 點，點數可直接折抵餐費。' : 'Earn 5-10 pts per NT$100 spend, redeemable for instant dining discounts.'}
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex justify-between text-xs font-semibold text-[#d4af37]">
                  <span>{lang === 'zh' ? '預估用餐消費金額' : 'Estimated Dine Spend'}:</span>
                  <span className="text-base font-display text-white">NT$ {spendAmount.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="800"
                  max="15000"
                  step="200"
                  value={spendAmount}
                  onChange={(e) => setSpendAmount(Number(e.target.value))}
                  className="w-full accent-[#d4af37] bg-[#292017] rounded cursor-pointer"
                />
              </div>
            </div>

            <div className="mt-6 p-4 rounded-lg bg-[#1e1814] border border-[#483724] flex items-center justify-between">
              <div>
                <div className="text-[11px] text-[#9c8e7e] uppercase">
                  {lang === 'zh' ? '本次預計可獲得點數' : 'Estimated Points Earned'}
                </div>
                <div className="text-2xl font-display font-black text-[#d4af37]">
                  +{calculatedPoints} <span className="text-xs text-white">Pts</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[11px] text-[#9c8e7e]">
                  {lang === 'zh' ? '等同現金折抵' : 'Cash Value Equivalent'}
                </div>
                <div className="text-lg font-display font-bold text-[#86efac]">
                  NT$ {Math.floor(calculatedPoints * 1.2)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
