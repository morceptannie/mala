export type Language = 'zh' | 'en';

export interface Brand {
  id: string;
  nameZh: string;
  nameEn: string;
  chineseCalligraphy?: string;
  category: 'hotpot' | 'palace_hotpot' | 'bbq' | 'izakaya';
  taglineZh: string;
  taglineEn: string;
  descriptionZh: string;
  descriptionEn: string;
  priceRange: string;
  coverImage: string;
  logoBg: string;
  accentColor: string;
  featuresZh: string[];
  featuresEn: string[];
  signatureDishesZh: string[];
  signatureDishesEn: string[];
  branchCount: number;
  branches: {
    name: string;
    city: string;
    address: string;
    phone: string;
    hours: string;
    googleMapsUrl: string;
  }[];
  menuHighlights: {
    titleZh: string;
    titleEn: string;
    descZh: string;
    descEn: string;
    image: string;
  }[];
}

export interface NewsItem {
  id: string;
  titleZh: string;
  titleEn: string;
  categoryZh: string;
  categoryEn: string;
  date: string;
  summaryZh: string;
  summaryEn: string;
  contentZh: string;
  contentEn: string;
  image: string;
  badge?: string;
  featured?: boolean;
}

export interface TimelineMilestone {
  year: string;
  titleZh: string;
  titleEn: string;
  subtitleZh: string;
  subtitleEn: string;
  descriptionZh: string;
  descriptionEn: string;
  image: string;
  tagZh: string;
  tagEn: string;
}

export interface PhilosophyPillar {
  id: string;
  num: string;
  titleZh: string;
  titleEn: string;
  subtitleZh: string;
  subtitleEn: string;
  descZh: string;
  descEn: string;
  iconName: string;
  pointsZh: string[];
  pointsEn: string[];
  bgImage: string;
}

export interface ReservationData {
  brandId: string;
  branchName: string;
  date: string;
  timeSlot: string;
  guests: number;
  guestName: string;
  phone: string;
  email: string;
  specialRequests?: string;
  soupPreference?: string;
}
