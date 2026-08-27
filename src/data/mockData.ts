import { Brand, NewsItem, TimelineMilestone, PhilosophyPillar } from '../types';

export const IMAGES = {
  heroBg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_H18aSWPOtUdwGfb1qZlGdXcQVjzQWqb_UMVO0xA3BU2YJKC78T7efPXBffHTekjH1BXGyy30xOShauQev7EW_3GhPx2Epc0gemClFfrEk3gQ2rG3HKhLh3bZFBmW-RHnqrp4oGouqxuX8Ku7ogUzihRF7rXAzniihzBhUMS4gRiwBsTm701JOMrxbcRj5D_tl4GFHTdOpPXXr1OxiP7xw7roqnWZKk-zcaOrW4ubpfRLD8r5HRU',
  interiorWarm: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDA1vjAD4Wc6RXJMBHK-3rF0G2QEdnTQITaIL8Jw2JxxjO3mH_U2QdmT59dq4SQRs-eeJT8vReOekoT34fRz7QTAagukfTRFjV9nvydtrj4-OoIsUMGEq1gR2sGcUXMPKrNnk8VcZGd3keBptBD1b7Z__HfRTIcX0jBiEAHg9BdDiOkfrMZoiiIhPBodJZEoHWJoqK__x8icGAnf03ognxm6DJGYTJpPAPXQOYV5Eo5Tk-R_1vSe0w',
  wagyuSlate: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD99BXEvk5VWm_gbAn8-cwKW5Zzpko0_z3VUpKHVBU0OGgQTauu6xwcDlwQBOFHH_4XeVde8SWWF1HeOKw8IAnuHP5Yfmv1bKnUGS7GtrfnQrJf9qxBFWiyEMYPLBG-vPr0k1dNDaIR8D5LWVDbW-wwt9-4GHYrnDahgK8EmNxmgAm_VF7_r_6fZlPyJ5l5ZtAYcBAaXHLRXK4ltcTUH23sxZ40_0F2qm7Z1IbmbalvKOsL4dwl5B0',
  brothBronze: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVsS6QZXTlIWASENWcHtvq-3PhdL3pXrK3wZWkM_QL5C85wrUTAq4Rbo77aNHmBHrb6BIMfHUt6zuKuMWfqpjfG_2DTSo9yOWblUjeH5yvEx_A-qY41bqAsUY8h9m4_sXqCnG3PFsgqrvaVXvq3vHr11tm3Nz02x4ne7Qv2BszAMpBxMZtW2mUN85qDGZa7HM_c4wX9fckUTI4-PzRxgnOGpnonn1ktF3nsk9WNAm_lbQYO3CpKyo',
  wagyuPlatter: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDbTWpZEm_zDV8Mmnp_sUih9pm4mnuNaswgcEtGzYju2O1dFfspm9UbKXizWQriRzeR7KrjrffzXHHU5at33ClQONTyuGTOhbgDjI6975SO_-J9uUEQlnvy80fiNYOFfneYYN1l8Q96WJXpYVOcaawIPw27acjK6wvJdrL1Vy5q-SC7UK1hNGo0-JN24zFwrB7mU3qXPSFSxPoP8swupvBYW0T3Ly5bTRcrLz4VIxw-RYjglr1IY9c',
  interiorDining: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBv-u5-5JKFMax1QvNNtIXkHv_Q4a7nY4L2YBi5Hw0moAj5Rwq3UdhEaENqgpRT2OPqBsZw6zwBlh-ji9ZEwJXIprtb-nPKCBf0dY9pWkFDxIiVUTBtYPDcBApHn_ONhtiV3knUqF2kcoiz_m4Sv4ZC_T6oAyn0mVUW-VFlKenE3ZSihOnpPpS1t3FT3QysPgU52PbGzXOPd0vA-IZLvf5gjGyi3u9mHcUdyZovFhjjTr6NEX5XqMk',
  seafoodIce: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDuu8VxYECEiCFyy1e56_AvOmywM1bP-KVFNAGmJn8YNieNqo1ekdR5340U8pV0oMXsvij1wR8PNTLuDwsPEsjJ5C9ARAokxhm0Uh9N4wShlPCk9AXlRuJmLsI2tcIY3Z3xD1FgqzW9x7HMgmpBbMlkAHpqEg0iM6j5h6yYZ_7kj8fkebIweaDXMlW8iJ7oenJvtSUL1gujen6hYeJGa0NBKUMlj6-lXeJm5KZJY52RcYlVVtLW20',
  chefHands: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAL7teggNKhzkJ-O38JziG_gtCV59NmqX1Qxq-XDL2FNRznOwJ64raXc_XuFQm7pEPjVhh4m77FH_cgsVm8rBIkR-yL13wM4lOMNHWFsuCH2SVhit1rqIzuNRLEYCDAoBbJaDuRb9BoGnFVnZxWyxwZcFyW617k0D317-f2meATd67z6OSSyL-22X4NF2ICK_hggR6syiuZDCNsPfQzwwSHqvor-vNAOjNXFpWI6hC41DIkHZRrtwc',
  splitPot: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkZuG4iZN1lSUrdiVPEWIFBfIzDnWxEO9DgX2XWZkioJZ1jiYEnVDF_xkPZlH2m_wVPLnEq6oaeVin_2PMgZ8jyIRTWtandyFt6oTp9y6butrt1YRmc2LPBT41bTj1yBqp6U9m2tibM8ZeOh1N6n0tknvzzyDAwY82Soox3HlVJ7KKCB9mnDYzW-ECGchXuDARwdWtToURFczcNJg6o3Aq2h3vAQfECTXWR5SEo3vIVv2nMkXq8ME',
  vintage2006: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBtv0jOi4a43lYECvba8Dmo6C7LR1jGL0RgVMHj7qrEb-59Ue5VeriJFg1nOK3NTjdc_us5Wg9vnCSfyI5YnGr9vzs1MUoM-oCJpKPuuxYSdc2uIn5oof5BXJNP1Hxsvmd9tZf75O3gXGtjDj5YAYQHG7lW8qyNyzcrDnpWiHyvt-r-TouEvKuVD4Dx5nYOwbCMlrbxGOZjcblL-P7f_sjlHkuEpLAKR_pEC0shtXlsViruqQ01G0',
  modern2024: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0B0GKLT4PYuPvued46wUAXSKgqbKd0nea84INnsrEcHerVbuqgOxl8W5LBwarDSf3t3M-N6x_MtgXropGJ9wY3ZRMVhsU8hY6sfJPRlmpg9lN8NqFu6MgMv7eyBAkTPanqasCLA8xOFvzto28blefq0g_A6lEgiT_TgrhsjjebH_lsRTPW2zGMC2t9EFCKO6CAiLmeErqW9LUsTBzogfvBQTc-EdXCU0EdYZPFCEK2xrUbMB2_FE',
  autumnLanterns: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmHkRehfq4X6ZXQrntbRcVXprJp16r5iPVWchJicVUhVHW6j_yXnl8llgOJONlVZ2bGgx5EYrZqiJX5_lqaCp2xGBM-OZVJACXh8HyIzHXnlmNO0E8pkSxo9Gg9nygXDj9ClP7CwY3DOFrZDDEw5zJHFTIZKSUqhRL0qpjWKEMP5pd9MI3O0XhOd1rRF4_iQEuBZtlUHWIzdhMKNRCIoH87rNJug2zpnoItNmQdDCgFKVNGn6Xzcs',
  mixologyBar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDoyzI7s4sPGJAdUVQdvw_g1_n6xkCiH0jJrW4zxQLwGnZ3lp6yN0QK4BnZgbsEoaFopyOjKS4DoHWkxlfDot9yxyL6kHHYfwoce1vrWiVaQy-JSUEa5wHaTBDLfhrPgSH9u_Zf00Z4QGAtU4MMY7Cpn3SoHF8IvLx6a8rUCJbWoEWd7V_O2-kY0OLXR82PUs237rkxVZ-me1IKaTHe6smhfx6RPfgy-uDDWv-uGl0tRDeIC3mJf3A',
  xinyiStore: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVYr-0JniLnzBNR-KVYxqB1a9MEbz8CPEERuzSQANpVXAjM8tt9o7mH7sTUdiQ9a1ofQZVZTBA3oXAwOQCePu4y7allYVopDkl3O_AQgrli7_TSxiMrh5MNYVLs-AVbutMruNVpuEIwSrZD6H95PousfIrAL8QghcRjEXL03vxKnMYlWg6vsRg3QZBru_8cOVYkdiW4A7pxG4vh7O67uc2jwyUGeZlMDAgHNeQw1UOjAaXMQpku4',
  wagyuMacro: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBBguwL059qsaLCswOAlBoe6Cvb21FIEFggl2Jj9PQRuEISIgtjdzHjqr4g9uAk5UsBF9wffQAomL04lnMxgHU13NENKfUIA7HeYdLSLwvA56NW1zEsg-w3c3ZEdO2tFk9RjI6pVaMGG5__IGH9ufbMOII8PDMye3yroENuZzppn4_jkI1wLYG8lh1phB2Tjvb7y3i2VQ8CGdl755JFgNG3zfihO67Nz3aDK7je4T1ntw5kae8oQQk',
};

export const BRANDS: Brand[] = [
  {
    id: 'mala-top',
    nameZh: '馬辣頂級麻辣鴛鴦火鍋',
    nameEn: 'Mala Top Spicy Hotpot',
    chineseCalligraphy: '馬辣',
    category: 'hotpot',
    taglineZh: '台灣頂級麻辣火鍋霸王・經典創始傳奇',
    taglineEn: 'The Legendary Pioneer of Premium Buffet Hotpot',
    descriptionZh: '自2006年創立至今，以秘製正宗川味麻辣湯底、USDA Prime等級頂級黑牛、哈根達斯16種頂級冰淇淋無限享用聞名全台。',
    descriptionEn: 'Founded in 2006, pioneering high-end hotpot with ancestral Sichuan broths, USDA Prime beef, fresh seafood, and 16 Häagen-Dazs flavors.',
    priceRange: 'NT$ 698 - NT$ 898',
    coverImage: IMAGES.brothBronze,
    logoBg: 'bg-gradient-to-br from-red-950 to-stone-900',
    accentColor: '#c22f2f',
    branchCount: 12,
    featuresZh: [
      '秘傳慢熬24小時正宗川味麻辣湯',
      '美國USDA Choice特級牛胸腹與安格斯黑牛',
      '16款哈根達斯與8款莫凡彼冰淇淋吃到飽',
      '基隆崁仔頂急凍直送草蝦與九孔鮑'
    ],
    featuresEn: [
      '24-Hour Slow-Simmered Sichuan Spicy Broth',
      'USDA Choice & Angus Black Cattle Cuts',
      '16 Häagen-Dazs & 8 Mövenpick Ice Cream Flavors',
      'Fresh Keelung Harbor Wild Prawns & Abalone'
    ],
    signatureDishesZh: ['經典麻辣鴨血豆腐', '美國特級牛胸腹', '天使紅蝦', '手工三記魚餃'],
    signatureDishesEn: ['Braised Mala Duck Blood & Tofu', 'USDA Prime Beef', 'Angel Red Shrimp', 'Artisan Keelung Dumplings'],
    branches: [
      {
        name: '台北公館創始旗艦店',
        city: '台北市',
        address: '台北市中正區汀州路三段86號',
        phone: '02-2365-7625',
        hours: '11:30 - 02:00',
        googleMapsUrl: 'https://maps.google.com'
      },
      {
        name: '台北西門漢中店',
        city: '台北市',
        address: '台北市萬華區漢中街52號6樓',
        phone: '02-2314-6528',
        hours: '11:30 - 02:00',
        googleMapsUrl: 'https://maps.google.com'
      },
      {
        name: '台北忠孝旗艦店',
        city: '台北市',
        address: '台北市大安區忠孝東路四段223巷10弄7號',
        phone: '02-2721-2533',
        hours: '11:30 - 02:00',
        googleMapsUrl: 'https://maps.google.com'
      }
    ],
    menuHighlights: [
      {
        titleZh: '老四川九宮格麻辣鍋',
        titleEn: 'Nine-Grid Sichuan Pot',
        descZh: '以重慶大紅袍花椒與30味中藥慢火精煉，香麻入髓。',
        descEn: 'Refined with Dahongpao peppercorns and 30 herbal spices.',
        image: IMAGES.brothBronze
      },
      {
        titleZh: '頂級冷藏安格斯黑牛',
        titleEn: 'Chilled Angus Black Beef',
        descZh: '大理石油花均勻分布，入口即化，肉汁豐腴。',
        descEn: 'Generously marbled with rich, melt-in-mouth beefiness.',
        image: IMAGES.wagyuSlate
      }
    ]
  },
  {
    id: 'new-mala',
    nameZh: '新馬辣經典麻辣鍋',
    nameEn: 'New Mala Classic Hotpot',
    chineseCalligraphy: '新馬辣',
    category: 'hotpot',
    taglineZh: '頂級和牛極致盛宴・新奢華火鍋標竿',
    taglineEn: 'Elevated Indulgence & Pristine Australian Wagyu',
    descriptionZh: '全面升級澳洲M6-M9黑毛和牛、丹麥國寶松阪豬、阿根廷天使紅蝦與法國進口紅白酒無限暢飲，打造年輕時尚的精緻鍋物殿堂。',
    descriptionEn: 'Upgraded with Australian M6-M9 Black Wagyu, Danish Matsusaka pork, wild Argentinian red prawns, and unlimited European wine pairings.',
    priceRange: 'NT$ 798 - NT$ 998',
    coverImage: IMAGES.wagyuPlatter,
    logoBg: 'bg-gradient-to-br from-rose-950 to-neutral-900',
    accentColor: '#e11d48',
    branchCount: 16,
    featuresZh: [
      '澳洲M6-M9極黑和牛無限量供應',
      '野生大海蝦、阿根廷天使紅蝦與鱸魚片',
      '歐洲進口紅酒、白酒與氣泡酒無限暢飲',
      '奢華挑高空間與現代法式餐飲氛圍'
    ],
    featuresEn: [
      'All-You-Can-Eat Australian M6-M9 Wagyu',
      'Wild Ocean Prawns, King Scallops & Sea Bass',
      'Unlimited Imported Red, White & Sparkling Wines',
      'Contemporary High-Ceiling Dining Interior'
    ],
    signatureDishesZh: ['澳洲M7黑毛和牛', '丹麥松阪豬', '阿拉伯藍鑽蝦', '法國波爾多紅酒'],
    signatureDishesEn: ['Australian M7 Wagyu', 'Danish Matsusaka Pork', 'Blue Diamond Shrimp', 'French Bordeaux Wine'],
    branches: [
      {
        name: '台北信義Neo19店',
        city: '台北市',
        address: '台北市信義區松壽路22號3樓',
        phone: '02-2720-2118',
        hours: '11:30 - 02:00',
        googleMapsUrl: 'https://maps.google.com'
      },
      {
        name: '台北南京微風店',
        city: '台北市',
        address: '台北市松山區南京東路三段337號4樓',
        phone: '02-2719-9210',
        hours: '11:00 - 22:00',
        googleMapsUrl: 'https://maps.google.com'
      },
      {
        name: '台中公益旗艦店',
        city: '台中市',
        address: '台中市西區公益路152-1號',
        phone: '04-2321-1258',
        hours: '11:30 - 02:00',
        googleMapsUrl: 'https://maps.google.com'
      }
    ],
    menuHighlights: [
      {
        titleZh: '澳洲頂級黑毛和牛',
        titleEn: 'Australian Black Wagyu',
        descZh: '肉質鮮嫩多汁，輕涮5秒呈現瑰麗粉紅色澤。',
        descEn: 'Tender and succulent, lightly poached to rosy perfection.',
        image: IMAGES.wagyuPlatter
      },
      {
        titleZh: '大港天使紅蝦與巨蛤',
        titleEn: 'Angel Red Shrimp & Giant Clams',
        descZh: '嚴選深海野生巨蝦，肉質甘甜彈牙。',
        descEn: 'Deep-sea wild harvest with crisp texture and maritime sweetness.',
        image: IMAGES.seafoodIce
      }
    ]
  },
  {
    id: 'new-mala-plus',
    nameZh: '新馬辣經典麻辣鍋 Plus+',
    nameEn: 'New Mala Classic Hotpot Plus+',
    chineseCalligraphy: '新馬辣+',
    category: 'hotpot',
    taglineZh: '日本A5和牛頂奢旗艦・極致黑鑽松露雙饗',
    taglineEn: 'The Pinnacle of Gourmet Japanese A5 Wagyu Hotpot',
    descriptionZh: '新馬辣最高旗艦品牌！獨家引進日本熊本/宮崎A5頂級和牛、野生黑虎蝦、黑鑽松露和牛咖哩與沙龍級微醺調酒吧。',
    descriptionEn: 'The highest tier flagship featuring Japanese A5 Wagyu, Black Diamond truffle curry, giant black tiger prawns, and a luxury mixology bar.',
    priceRange: 'NT$ 898 - NT$ 1,198',
    coverImage: IMAGES.wagyuMacro,
    logoBg: 'bg-gradient-to-br from-amber-950 to-black',
    accentColor: '#d4af37',
    branchCount: 6,
    featuresZh: [
      '日本熊本/宮崎直送A5頂級霜降和牛無限享用',
      '特製奢華「黑鑽松露和牛咖哩飯」',
      '野生大海蝦、巨大黑虎蝦與生食級干貝',
      '專業調酒師現調微醺調酒無限暢飲'
    ],
    featuresEn: [
      'Unlimited Authentic Japanese A5 Wagyu Beef',
      'Bespoke Black Diamond Truffle Wagyu Curry',
      'Jumbo Black Tiger Prawns & Hokkaido Scallops',
      'In-House Bartender Crafted Cocktails'
    ],
    signatureDishesZh: ['日本A5頂級黑毛和牛', '野生大虎蝦', '黑松露和牛飯', '唐寧茶特調酒'],
    signatureDishesEn: ['Japanese A5 Wagyu', 'Wild Giant Tiger Prawns', 'Truffle Wagyu Rice', 'Twinings Tea Cocktails'],
    branches: [
      {
        name: '台北信義遠百A13旗艦店',
        city: '台北市',
        address: '台北市信義區松仁路58號14樓',
        phone: '02-8780-1168',
        hours: '11:00 - 00:00',
        googleMapsUrl: 'https://maps.google.com'
      },
      {
        name: '台北西門成都尊爵店',
        city: '台北市',
        address: '台北市萬華區成都路60號',
        phone: '02-2311-7066',
        hours: '11:30 - 02:00',
        googleMapsUrl: 'https://maps.google.com'
      }
    ],
    menuHighlights: [
      {
        titleZh: '日本A5頂級霜降黑毛和牛',
        titleEn: 'Japanese A5 Wagyu Ribeye',
        descZh: '如雪花般精緻的大理石紋理，入口即化釋放極致甘甜。',
        descEn: 'Intricately marbled snowflake texture, melting instantly on the palate.',
        image: IMAGES.wagyuMacro
      },
      {
        titleZh: '微醺微調酒吧特調',
        titleEn: 'Midnight Mixology Cocktails',
        descZh: '結合台灣高山茶與琴酒調和的專屬佐餐調飲。',
        descEn: 'Taiwanese alpine tea infused cocktails tailored for spicy dining.',
        image: IMAGES.mixologyBar
      }
    ]
  },
  {
    id: 'wending',
    nameZh: '問鼎．皇上吉祥宮廷火鍋',
    nameEn: 'Wending Imperial Palace Hotpot',
    chineseCalligraphy: '問鼎',
    category: 'palace_hotpot',
    taglineZh: '帝王御膳宮廷尊榮・古董青銅龍鼎鍋',
    taglineEn: 'Imperial Dining Rituals & Regal Palace Splendor',
    descriptionZh: '耗資上億打造故宮級宮廷美學殿堂。定制專利青銅龍鼎與爵杯，提供龍袍鳳冠免費試穿、真人川劇變臉、哈根達斯16款及美甲按摩等帝王級奢華體驗。',
    descriptionEn: 'Billion-dollar imperial palace decor featuring patented bronze dragon cauldrons, imperial robe dressing, face-changing opera, and royal court broths.',
    priceRange: 'NT$ 988 - NT$ 1,688',
    coverImage: IMAGES.interiorWarm,
    logoBg: 'bg-gradient-to-br from-yellow-950 to-stone-900',
    accentColor: '#ca8a04',
    branchCount: 5,
    featuresZh: [
      '專利定制周朝青銅龍鼎與帝王金樽爵杯',
      '宮廷養生鍋底：天門冬草本排骨、貴妃養顏花膠鍋',
      '尊榮免費體驗：龍袍拍照、川劇變臉、沙龍美甲',
      '日本鹿兒島A5和牛與南非活體黃金鮑魚'
    ],
    featuresEn: [
      'Patented Zhou Dynasty Bronze Dragon Cauldrons',
      'Imperial Court Broths: Collagen Fish Maw & Herbal Tonic',
      'Complimentary Royal Robe Dressing & Sichuan Face Changing',
      'Kagoshima A5 Wagyu & Live South African Golden Abalone'
    ],
    signatureDishesZh: ['貴妃花膠養顏鍋', '問鼎帝王和牛大拼盤', '手工十三香肉丸', '宮廷烏梅御汁'],
    signatureDishesEn: ['Imperial Collagen Fish Maw Broth', 'Emperor Wagyu Platter', 'Artisanal Spiced Meatballs', 'Palace Smoked Plum Nectar'],
    branches: [
      {
        name: '台北忠孝旗艦店',
        city: '台北市',
        address: '台北市大安區忠孝東路四段210號2樓',
        phone: '02-2731-2107',
        hours: '11:30 - 00:00',
        googleMapsUrl: 'https://maps.google.com'
      },
      {
        name: '台北西門御膳店',
        city: '台北市',
        address: '台北市萬華區中華路一段152號2樓',
        phone: '02-2311-1721',
        hours: '11:30 - 00:00',
        googleMapsUrl: 'https://maps.google.com'
      },
      {
        name: '高雄義享天地尊爵店',
        city: '高雄市',
        address: '高雄市鼓山區大順一路115號A館7樓',
        phone: '07-5565-628',
        hours: '11:00 - 22:00',
        googleMapsUrl: 'https://maps.google.com'
      }
    ],
    menuHighlights: [
      {
        titleZh: '青銅龍紋雙耳鴛鴦鼎',
        titleEn: 'Bronze Dragon Double Cauldron',
        descZh: '以漢唐古法鑄造，鼎身鐫刻蟠龍紋飾，尊榮不凡。',
        descEn: 'Cast in ancient Han & Tang bronzeware traditions.',
        image: IMAGES.splitPot
      },
      {
        titleZh: '問鼎帝王純金箔和牛拼盤',
        titleEn: 'Gold Leaf Emperor Wagyu Platter',
        descZh: '奢華點綴食用純金箔，雙重享受視覺與味蕾盛宴。',
        descEn: 'Gilded with edible gold leaf for an unforgettable royal feast.',
        image: IMAGES.wagyuSlate
      }
    ]
  },
  {
    id: 'bear-one',
    nameZh: '熊一頂級燒肉',
    nameEn: 'Bear One Premium BBQ',
    chineseCalligraphy: '熊一',
    category: 'bbq',
    taglineZh: '西門町元老級炭火燒肉・特選熟成燒肉放題',
    taglineEn: 'Artisanal Charcoal Yakiniku Since 2001',
    descriptionZh: '西門町屹立逾20年的頂級炭火燒肉傳奇！堅持選用天然備長炭高溫鎖汁，供應熟成牛排、野生草蝦、東石現剖鮮蚵與精釀啤酒。',
    descriptionEn: 'The pioneer of West Gate charcoal yakiniku, featuring natural binchotan charcoal, dry-aged beef, fresh oysters, and chilled craft beer on tap.',
    priceRange: 'NT$ 698 - NT$ 898',
    coverImage: IMAGES.heroBg,
    logoBg: 'bg-gradient-to-br from-orange-950 to-neutral-900',
    accentColor: '#ea580c',
    branchCount: 3,
    featuresZh: [
      '天然備長炭高溫燻烤，鎖住極致肉汁與木質香氣',
      '美國Choice特級牛小排、極黑和牛與蒜香牛舌',
      '嘉義東石每日產地直送帶殼鮮蚵無限現烤',
      '柏克金生啤酒與16款哈根達斯無限享用'
    ],
    featuresEn: [
      'Natural Bincho-tan Charcoal High-Heat Grilling',
      'US Choice Short Ribs, Black Wagyu & Garlic Beef Tongue',
      'Fresh Shucked Chiayi Oysters on the Shell',
      'Buckskin Draft Beer & 16 Häagen-Dazs Flavors'
    ],
    signatureDishesZh: ['炭燒頂級牛小排', '蒜蓉奶油草蝦', '現烤東石鮮蚵', '炙燒和牛牛舌'],
    signatureDishesEn: ['Charcoal Prime Short Rib', 'Garlic Butter Grass Prawns', 'Roasted Dongshi Oysters', 'Flame-Seared Wagyu Tongue'],
    branches: [
      {
        name: '台北西門旗艦店',
        city: '台北市',
        address: '台北市萬華區西寧南路155號2樓',
        phone: '02-2370-8468',
        hours: '11:30 - 02:00',
        googleMapsUrl: 'https://maps.google.com'
      }
    ],
    menuHighlights: [
      {
        titleZh: '備長炭炙燒厚切牛舌',
        titleEn: 'Thick-Cut Charcoal Beef Tongue',
        descZh: '佐以手作鹽蔥，外酥內嫩脆彈多汁。',
        descEn: 'Paired with handmade scallion relish, wonderfully crisp and juicy.',
        image: IMAGES.wagyuSlate
      }
    ]
  },
  {
    id: 'gouyixia',
    nameZh: '狗一下居酒食堂',
    nameEn: 'Gouyixia Japanese Izakaya',
    chineseCalligraphy: '狗一下',
    category: 'izakaya',
    taglineZh: '東京深夜居酒食堂・炙燒火山鮭魚毛毛蟲壽司',
    taglineEn: 'Tokyo Midnight Bites, Giant Volcano Rolls & Craft Sake',
    descriptionZh: '結合江戶前握壽司、炭火串燒與職人清酒的和風居酒屋。以招牌巨大「炙燒鮭魚毛毛蟲壽司」與爆汁和牛干貝串風靡各大社群。',
    descriptionEn: 'Authentic Tokyo tavern atmosphere serving giant flaming caterpillar sushi rolls, binchotan kushiyaki, fresh sashimi boats, and artisanal highballs.',
    priceRange: 'NT$ 588 - NT$ 888',
    coverImage: IMAGES.modern2024,
    logoBg: 'bg-gradient-to-br from-amber-950 to-stone-900',
    accentColor: '#f59e0b',
    branchCount: 3,
    featuresZh: [
      '經典招牌「巨大炙燒鮭魚毛毛蟲壽司」桌邊噴槍火焰秀',
      '近百道日式現烤串燒、揚物、鍋物與刺身放題',
      '日本直送清酒、三得利生啤酒與自釀梅酒暢飲',
      '鳥居、注連繩與日式燈籠重現東京繁華橫町'
    ],
    featuresEn: [
      'Iconic Giant Flaming Salmon Caterpillar Sushi Show',
      'Over 100 Japanese Kushiyaki, Tempura & Fresh Sashimi',
      'Imported Japanese Sake, Suntory Draft & Plum Wine',
      'Authentic Torii Gate & Tokyo Yokocho Lantern Decor'
    ],
    signatureDishesZh: ['炙燒鮭魚毛毛蟲壽司', '和牛干貝串', '松葉蟹茶碗蒸', '明太子烤洋芋'],
    signatureDishesEn: ['Flaming Salmon Caterpillar Roll', 'Wagyu Scallop Kushiyaki', 'Snow Crab Chawanmushi', 'Mentaiko Roasted Potato'],
    branches: [
      {
        name: '台北公館旗艦店',
        city: '台北市',
        address: '台北市中正區汀州路三段271號',
        phone: '02-2367-0860',
        hours: '11:30 - 14:30, 17:00 - 02:00',
        googleMapsUrl: 'https://maps.google.com'
      },
      {
        name: '台北忠孝店',
        city: '台北市',
        address: '台北市大安區敦化南路一段190巷18號',
        phone: '02-2731-3585',
        hours: '11:30 - 14:30, 17:00 - 00:00',
        googleMapsUrl: 'https://maps.google.com'
      }
    ],
    menuHighlights: [
      {
        titleZh: '招牌巨大炙燒鮭魚毛毛蟲壽司',
        titleEn: 'Signature Giant Volcano Salmon Roll',
        descZh: '包入炸蝦與起司，表層鋪滿鮮嫩鮭魚佐明太子醬大火炙燒。',
        descEn: 'Stuffed with tempura prawns, layered with salmon and seared mentaiko.',
        image: IMAGES.seafoodIce
      }
    ]
  }
];

export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    id: 'pillar-1',
    num: '01',
    titleZh: '極致頂級食材',
    titleEn: 'Premium Ingredients',
    subtitleZh: '產地產季嚴選・無妥協的鮮度執念',
    subtitleEn: 'Traceable origins & uncompromising freshness',
    descZh: '我們直接與日本鹿兒島、澳洲牧場與基隆崁仔頂漁港建立產地直送機制。從A5霜降和牛到野生海蝦，每一口都蘊含對大自然恩賜的最高敬意。',
    descEn: 'Direct-sourced Japanese A5 Wagyu, Australian Black Angus, and live-harvested Keelung wild seafood with strict cold-chain provenance and farm-to-table traceability.',
    iconName: 'Sparkles',
    pointsZh: [
      '日本直送A5頂級黑毛和牛與澳洲M9+和牛',
      'Keelung 崁仔頂每日急凍直送深海鮮蝦鮑魚',
      '嚴選30味天然四川大紅袍與中藥草本古法煉製'
    ],
    pointsEn: [
      'Direct Japanese A5 Wagyu & Australian M9+ Wagyu',
      'Daily harvested wild prawns and fresh ocean abalone',
      'Ancestral broths infused with 30 natural herbs & peppercorns'
    ],
    bgImage: IMAGES.wagyuSlate
  },
  {
    id: 'pillar-2',
    num: '02',
    titleZh: '極致親民奢華',
    titleEn: 'Approachable Luxury',
    subtitleZh: '打破奢華框架・讓頂級美饌融入生活',
    subtitleEn: 'Demystifying high-end dining for all epicures',
    descZh: '馬辣堅信，米其林級的食材與宮廷級的體驗不該是遙不可及的特權。透過集團化供應鏈效率，我們將極致奢華化為人人皆能輕鬆擁抱的日常喜悅。',
    descEn: 'We believe Michelin-caliber ingredients and regal palace rituals should be an accessible celebratory luxury, engineered through unmatched supply chain craftsmanship.',
    iconName: 'Crown',
    pointsZh: [
      '哈根達斯16款頂級冰淇淋全門市無限任享',
      '歐洲進口紅酒、白酒與三得利生啤暢飲',
      '周到細膩的無微不至桌邊管家式服務'
    ],
    pointsEn: [
      '16 Unlimited Häagen-Dazs ice creams across all stores',
      'Free-flow imported European wines and premium draft beer',
      'Attentive, warm hospitality and imperial dining ambiance'
    ],
    bgImage: IMAGES.interiorWarm
  },
  {
    id: 'pillar-3',
    num: '03',
    titleZh: '引領潮流創新',
    titleEn: 'Continuous Innovation',
    subtitleZh: '傳承古法精粹・擁抱當代數位與風味美學',
    subtitleEn: 'Blending ancient gastronomy with modern aesthetics',
    descZh: '從引進故宮古董青銅器皿、川劇變臉文化，到打造微醺茶酒佐餐調飲與零接觸智慧點餐系統，我們不斷自我顛覆，重新定義現代東方鍋物文化。',
    descEn: 'From recreating Han-Tang dynasty bronze cauldrons to artisan tea-cocktail pairings and contactless mobile ordering, we continuously elevate the dining landscape.',
    iconName: 'Flame',
    pointsZh: [
      '首創專利青銅龍鼎與漢服宮廷美學體驗',
      '特聘冠軍調酒師量身打造東方茶韻佐餐酒',
      '全台首創冷藏和牛現切展示與熟成冷藏櫃'
    ],
    pointsEn: [
      'Patented bronze dragon cauldrons and dynastic photo zones',
      'Bespoke oriental tea cocktails crafted by champion mixologists',
      'Live refrigerated Wagyu butchery display and dry-aging cellar'
    ],
    bgImage: IMAGES.mixologyBar
  }
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: '2006',
    titleZh: '傳奇起點・公館創始店誕生',
    titleEn: 'The Genesis in Gongguan',
    subtitleZh: '顛覆台灣火鍋市場的里程碑',
    subtitleEn: 'Revolutionizing Taiwan Hotpot Buffet',
    descriptionZh: '第一家「馬辣頂級麻辣鴛鴦火鍋」於台北公館商圈隆重開幕。首創將頂級安格斯牛、多款哈根達斯冰淇淋與正宗四川麻辣湯底結合為吃到飽模式，引發全台排隊旋風。',
    descriptionEn: 'The first flagship opened in Taipei Gongguan, revolutionizing the industry by marrying authentic Sichuan pepper broths with unlimited USDA Prime meats and Häagen-Dazs ice cream.',
    image: IMAGES.vintage2006,
    tagZh: '創始啟程',
    tagEn: 'Foundation'
  },
  {
    year: '2012',
    titleZh: '宮廷美學・問鼎皇上吉祥創立',
    titleEn: 'The Imperial Palace Vision',
    subtitleZh: '耗資上億打造故宮級用餐體驗',
    subtitleEn: 'Dynastic Antiquity & Bronze Cauldrons',
    descriptionZh: '創立奢華宮廷品牌「問鼎」，以周朝青銅器龍鼎、古董藝術造景、龍袍試穿與川劇變臉震撼市場，將東方火鍋昇華為沉浸式文化饗宴。',
    descriptionEn: 'Launched "Wending", investing heavily in museum-grade palace aesthetics, patented Zhou dynasty bronze cauldrons, imperial garments, and live opera performances.',
    image: IMAGES.splitPot,
    tagZh: '宮廷傳承',
    tagEn: 'Imperial Epoch'
  },
  {
    year: '2018',
    titleZh: '和牛新星・新馬辣與Plus+全面啟航',
    titleEn: 'The New Mala Wagyu Revolution',
    subtitleZh: '極致黑毛和牛與微醺酒水全面升級',
    subtitleEn: 'Pinnacle A5 Wagyu & Curated Wines',
    descriptionZh: '隆重推出「新馬辣」與頂級旗艦「新馬辣Plus+」，引進日本A5黑毛和牛、黑鑽松露咖哩與歐洲進口紅白酒暢飲，奠定全台和牛麻辣鍋最高地位。',
    descriptionEn: 'Debuted "New Mala" and "New Mala Plus+", introducing Japanese A5 Wagyu beef, truffle gourmet bowls, and European wine cellars to a new generation of epicures.',
    image: IMAGES.wagyuPlatter,
    tagZh: '奢華蛻變',
    tagEn: 'Modern Evolution'
  },
  {
    year: 'Today',
    titleZh: '璀璨帝國・全台逾40家旗艦門市',
    titleEn: 'A Thriving Culinary Collective',
    subtitleZh: '每年款待超過三百萬位頂級饕客',
    subtitleEn: 'Over 40 Flagships Serving 3M+ Guests',
    descriptionZh: '橫跨麻辣火鍋、宮廷鍋物、日式炭火燒肉與和風居酒屋等六大品牌。以嚴格食安把關、極致品質追求，持續向海外邁進，成為台灣餐飲界的閃耀明珠。',
    descriptionEn: 'A multifaceted gourmet empire with over 40 prime locations across Taiwan, serving 3 million patrons annually while preparing for global expansion in Tokyo and Singapore.',
    image: IMAGES.modern2024,
    tagZh: '引領未來',
    tagEn: 'Future Horizons'
  }
];

export const NEWS_DISPATCHES: NewsItem[] = [
  {
    id: 'news-1',
    titleZh: '秋季和牛盛典：松阪霜降與黑鑽松露聯名新菜色登場',
    titleEn: 'The Autumn Wagyu Harvest: Matsusaka & Truffle Pairing',
    categoryZh: '旬味盛宴',
    categoryEn: 'Seasonal Special',
    date: '2024.11.15',
    summaryZh: '新馬辣Plus+全門市即日起限時引進日本宮崎A5和牛嫩肩，搭配現刨黑松露與極致干貝飯，帶給饕客極上秋日微奢滋味。',
    summaryEn: 'New Mala Plus+ introduces Miyazaki A5 Wagyu paired with shaved black truffle and Hokkaido scallop rice for a limited autumn engagement.',
    contentZh: '迎來金秋微涼季節，馬辣集團旗下「新馬辣經典麻辣鍋 Plus+」攜手日本宮崎縣牧場，即日起全台同步推出「秋之和牛盛宴」。饕客凡預約指定用餐套餐，即可無限享用「宮崎A5頂級霜降和牛」、「黑鑽松露金箔和牛咖哩飯」以及產地直送「炙燒野生大虎蝦」。',
    contentEn: 'To celebrate the golden autumn, Mala Group partners with Miyazaki ranches to present the Autumn Wagyu Harvest across all New Mala Plus+ flagships. Indulge in unlimited A5 marbling cuts, truffle golden rice, and ocean-caught flame-seared tiger prawns.',
    image: IMAGES.autumnLanterns,
    featured: true,
    badge: 'HOT NEWS'
  },
  {
    id: 'news-2',
    titleZh: '微醺夜光企劃：全台首創台灣高山烏龍茶調酒系列上線',
    titleEn: 'Midnight Mixology: Introducing Craft Taiwanese Tea Cocktails',
    categoryZh: '酒水美學',
    categoryEn: 'Beverage Program',
    date: '2024.10.28',
    summaryZh: '特聘國際冠軍調酒師，以阿里山烏龍、日月潭紅玉揉合頂級琴酒與梅酒，為麻辣鍋物注入優雅清香與回甘韻味。',
    summaryEn: 'Champion mixologists craft artisanal gin and plum wine cocktails infused with Alishan Oolong and Sun Moon Lake Ruby Black Tea.',
    contentZh: '麻辣鍋與調酒的完美交融！馬辣研發團隊歷時半年，將台灣頂級高山茶葉低溫冷萃，結合經典烈酒與天然花果，打造「玉山茶韻」、「東方美人微醺」、「炭焙烏龍Fizz」三款佐餐特調，全台指定門市無限暢飲。',
    contentEn: 'Harmonizing spice and spirit: our sommelier team created cold-brewed Taiwanese high-mountain tea cocktails designed to cleanse the palate and enhance the complex Sichuan peppercorn aromatics.',
    image: IMAGES.mixologyBar,
    featured: false
  },
  {
    id: 'news-3',
    titleZh: '旗艦擴展：台北信義新光三越全新概念旗艦店隆重開幕',
    titleEn: 'Expansion: Flagship Xinyi District Grand Opening',
    categoryZh: '展店快訊',
    categoryEn: 'New Opening',
    date: '2024.09.20',
    summaryZh: '斥資千萬打造全景落地窗眺望台北101，結合智能送餐機器人與沉浸式東方光影藝術，開啟頂級餐飲新視界。',
    summaryEn: 'A multimillion-dollar culinary showcase featuring 180-degree Taipei 101 skyline views, intelligent delivery bots, and oriental projection art.',
    contentZh: '馬辣集團第42家直營門市正式進駐台北信義都會核心！店內設有獨立奢華包廂、恆溫酒窖與現剖海鮮活體水族缸，開幕首月更推出身分證對對碰「免費贈送九孔鮑魚與日本和牛」歡慶活動。',
    contentEn: 'Mala Group proudly announces the grand opening of our 42nd store in Taipei Xinyi District, featuring private VIP salons, temperature-controlled cellars, and live seafood aquariums.',
    image: IMAGES.xinyiStore,
    featured: true
  },
  {
    id: 'news-4',
    titleZh: '極鮮海味祭：基隆崁仔頂野生草蝦與北海道生食級干貝海鮮狂想曲',
    titleEn: 'Seafood Odyssey: Wild King Prawns & Hokkaido Scallop Festival',
    categoryZh: '旬味盛宴',
    categoryEn: 'Seasonal Special',
    date: '2024.08.05',
    summaryZh: '全品牌同步升級！每日凌晨產地專車直送大草蝦、天使紅蝦與巨無霸大蛤，讓海鮮愛好者大呼過癮。',
    summaryEn: 'Daily cold-chain direct supply from Keelung Harbor featuring jumbo wild grass prawns, plump clams, and sashimi-grade Hokkaido scallops.',
    contentZh: '馬辣集團嚴選台灣北海岸與日本北海道頂級海味，推出「極鮮海味祭」。凡於活動期間來店用餐，即可免費升級享用極品大草蝦與北海道生食級干貝吃到飽，鮮甜彈牙令人難忘。',
    contentEn: 'Savor the freshest bounties from Taiwan Keelung fish markets and Hokkaido shores. Unlimited giant wild prawns, plump clams, and delicate scallops prepared for your table.',
    image: IMAGES.seafoodIce,
    featured: false
  }
];

export const VIP_TIERS = [
  {
    nameZh: '白銀貴賓卡',
    nameEn: 'Silver Member',
    reqZh: '註冊即享',
    reqEn: 'Free upon signup',
    perksZh: ['入會贈送「頂級牛舌 / 天使紅蝦兌換券」', '消費累積點數（100元 = 5點）', '每月專屬會員優惠推播'],
    perksEn: ['Welcome Gift: Free Beef Tongue / Red Shrimp Voucher', 'Earn Points (NT$100 = 5 Pts)', 'Monthly Exclusive Member Promotions'],
    cardColor: 'from-stone-700 to-stone-900',
    borderCol: 'border-stone-500'
  },
  {
    nameZh: '黃金尊榮卡',
    nameEn: 'Gold Premier',
    reqZh: '年度消費滿 NT$ 15,000',
    reqEn: 'Annual Spend NT$ 15,000',
    perksZh: ['當月壽星全桌享「日本和牛 / 九孔鮑魚無限升級」', '優先訂位特權與專屬訂位專線', '消費點數 1.5 倍加速累積（100元 = 7.5點）'],
    perksEn: ['Birthday Month: Table-wide Wagyu / Abalone Upgrade', 'Priority Reservation Lane', '1.5x Accelerated Point Accrual'],
    cardColor: 'from-amber-800 to-yellow-950',
    borderCol: 'border-yellow-500'
  },
  {
    nameZh: '黑金御璽帝王卡',
    nameEn: 'Imperial Black Card',
    reqZh: '年度消費滿 NT$ 38,000',
    reqEn: 'Annual Spend NT$ 38,000',
    perksZh: ['專屬獨立奢華包廂免低消優先預約', '每次用餐免費招待「主廚隱藏版頂級私房菜」', '年度私廚品酒晚宴邀請函', '消費點數 2 倍累積（100元 = 10點）'],
    perksEn: ['Complimentary Private VIP Salon Access', 'Chef Secret Seasonal Dish on Every Visit', 'Annual Private Wine Pairing Gala Invitation', '2x Points Multiplier (NT$100 = 10 Pts)'],
    cardColor: 'from-zinc-950 via-neutral-900 to-black',
    borderCol: 'border-amber-400'
  }
];
