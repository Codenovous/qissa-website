/**
 * Qissa 藏梵軒 — À La Carte menu.
 * Transcribed verbatim from the client PDF ("QISSA 藏梵軒 À La Carte Menu.pdf").
 * Prices are in Macau Patacas (MOP). Edit here to update the website, the flip-book and the JSON-LD.
 */
export type MenuItem = {
  id: string;
  en: string;
  zh: string;
  tag?: string;
  price: number;
  /** English description */
  d: string;
  /** Chinese description */
  dz: string;
};
export type MenuSection = {
  id: string;
  title: string;
  zh: string;
  sub: string;
  note?: string;
  notez?: string;
  group?: string;
  groupz?: string;
  items: MenuItem[];
};

export const MENU: MenuSection[] = [
  {
    "id": "preludes",
    "title": "Royal Preludes",
    "zh": "皇家前菜",
    "sub": "Appetizers",
    "items": [
      {
        "id": "signature-murgh-malai-tikka",
        "en": "Signature Murgh Malai Tikka",
        "zh": "藏梵軒招牌瑪萊雞塊",
        "price": 128,
        "d": "Creamy, cardamom-infused chicken thigh marinated in cream cheese and white pepper, charred in the tandoor.",
        "dz": "以奶油芝士、小荳蔻及白胡椒醃製的嫩滑雞腿肉，經泥窰炭火烤製，奶香濃郁。"
      },
      {
        "id": "galouti-kebab",
        "en": "Galouti Kebab",
        "zh": "皇家熔岩羊肉餅",
        "price": 138,
        "d": "The ultimate Mughlai delicacy. Melt-in-your-mouth minced lamb patties infused with over 20 aromatic spices and rose water, pan-seared and served on mini parathas.",
        "dz": "蒙兀兒極致名菜。入口即溶的免治羊肉餅，揉合超過20種香料與玫瑰水，香煎後配以迷你酥餅同吃。"
      },
      {
        "id": "paneer-kebab-sultani",
        "en": "Paneer Kebab Sultani",
        "zh": "蘇丹王芝士烤肉串",
        "price": 108,
        "d": "Fresh cottage cheese marinated in yogurt and saffron, grilled with bell peppers and onions.",
        "dz": "新鮮印度茅屋芝士以酸奶及藏紅花醃製，與甜椒及洋蔥同烤。"
      },
      {
        "id": "samosa-e-bahar",
        "en": "Samosa-e-Bahar",
        "zh": "春日炸角",
        "price": 68,
        "d": "Crispy pastry pyramids stuffed with spiced potato and peas, served with house-made chutneys.",
        "dz": "酥脆金字塔造型炸角，內餡為香料薯仔及青豆，佐自家製醬汁。"
      },
      {
        "id": "shahi-pani-puri",
        "en": "Shahi Pani Puri",
        "zh": "皇家香料脆球",
        "price": 88,
        "d": "The iconic Indian street food, elevated. Crispy hollow pastry shells filled with spiced potato and chickpeas. Served with a trio of house-made waters (Saffron-Rose, Sweet Date-Tamarind, and Tangy Mint) in shot glasses for you to pour and enjoy in one bite.",
        "dz": "升華版的印度經典街頭小食。酥脆的空心炸球內填滿香料薯仔及鷹嘴豆，配以三款自家製風味水（藏紅花玫瑰、甜棗羅望子及酸爽薄荷）。以小杯盛載，由食客自行注入，一口品嚐多重層次。"
      }
    ]
  },
  {
    "id": "curries",
    "title": "Shahi Curries",
    "zh": "皇室咖哩（主菜）",
    "sub": "Mains",
    "note": "Served with a choice of Saffron Pulao Rice or Tandoori Naan",
    "notez": "可選配藏紅花飯或泥窰烤餅",
    "group": "Non-Vegetarian Mains",
    "groupz": "皇家葷食主菜",
    "items": [
      {
        "id": "butter-chicken",
        "en": "Butter Chicken",
        "zh": "藏梵軒黃油雞",
        "price": 148,
        "d": "Tandoor-smoked chicken simmered in a silky tomato, cashew, and butter gravy. Macau's favorite.",
        "dz": "泥窰煙燻雞肉浸於絲滑的番茄、腰果及牛油濃汁中，是澳門食客的最愛。"
      },
      {
        "id": "kadai-chicken",
        "en": "Kadai Chicken",
        "zh": "鐵鍋香料炒雞",
        "price": 158,
        "d": "A robust, semi-dry Mughlai classic. Tender chicken tossed in a traditional iron wok with vibrant bell peppers, onions, and freshly crushed coriander seeds, coated in a thick, aromatic tomato masala.",
        "dz": "濃郁惹味的半乾身蒙兀兒經典。嫩滑雞肉與色彩鮮豔的甜椒、洋蔥及新鮮壓碎的芫荽籽，於傳統鐵鍋中大火快炒，完美裹上濃稠的番茄香料醬，香氣撲鼻。"
      },
      {
        "id": "lamb-rogan-josh",
        "en": "Lamb Rogan Josh",
        "zh": "喀什米爾羊肉咖哩",
        "price": 178,
        "d": "Slow-cooked tender lamb shoulder with Kashmiri chili and fennel, garnished with fresh ginger.",
        "dz": "嫩滑羊肩肉與喀什米爾辣椒及茴香慢燉，綴以新鮮薑絲。"
      },
      {
        "id": "shahi-lamb-korma",
        "en": "Shahi Lamb Korma",
        "zh": "皇家奶油腰果羊肉",
        "price": 178,
        "d": "Tender pieces of lamb slow-cooked in a mild, luxurious gravy of cashew nuts, almonds, yogurt, and saffron. A rich, melt-in-the-mouth Mughal delicacy with zero chili.",
        "dz": "嫩滑羊肉慢燉於由腰果、杏仁、酸奶及藏紅花調配的溫和濃汁中。肉質入口即溶，完全不辣，盡顯蒙兀兒宮廷的極致奢華。"
      },
      {
        "id": "goan-prawn-curry",
        "en": "Goan Prawn Curry",
        "zh": "果阿椰香蝦咖哩",
        "price": 178,
        "d": "Fresh prawns cooked to order in a rich, mildly spicy coconut milk and onion base.",
        "dz": "新鮮大蝦即叫即煮，浸於濃郁微辣的椰奶洋蔥濃汁中。"
      }
    ]
  },
  {
    "id": "vegetarian",
    "title": "Vegetarian Mains",
    "zh": "皇家素食主菜",
    "sub": "",
    "note": "Served with a choice of Saffron Pulao Rice or Tandoori Naan",
    "notez": "可選配藏紅花飯或泥窰烤餅",
    "items": [
      {
        "id": "dal-bukhara",
        "en": "Dal Bukhara",
        "tag": "The Legend",
        "zh": "藏梵軒黑扁豆咖哩（傳奇名菜）",
        "price": 98,
        "d": "Whole black lentils slow-cooked overnight on low heat, finished with a dollop of butter and cream.",
        "dz": "原粒黑扁豆經整夜慢火熬製，最後拌入一抹牛油與鮮奶油，口感醇厚。"
      },
      {
        "id": "palak-paneer",
        "en": "Palak Paneer",
        "zh": "菠菜茅屋芝士",
        "price": 118,
        "d": "Fresh cottage cheese cubes cooked in a vibrant, creamy spinach puree.",
        "dz": "新鮮茅屋芝士粒與翠綠絲滑的菠菜茸同煮。"
      },
      {
        "id": "shahi-malai-kofta",
        "en": "Shahi Malai Kofta",
        "zh": "蒙兀兒奶油芝士球",
        "price": 128,
        "d": "Melt-in-your-mouth paneer and potato dumplings, stuffed with nuts and raisins, simmered in a rich, mildly sweet cashew and tomato gravy. A true Mughlai royal delicacy.",
        "dz": "入口即溶的茅屋芝士與薯蓉球，內餡包裹著果仁與提子乾，浸於濃郁微甜的腰果番茄濃汁中，盡顯蒙兀兒宮廷風味。"
      }
    ]
  },
  {
    "id": "biryani",
    "title": "The Biryani Pavilion",
    "zh": "印度香飯亭",
    "sub": "",
    "note": "Served in a traditional clay pot, sealed with dough (dum). A theatrical presentation.",
    "notez": "",
    "items": [
      {
        "id": "darbar-chicken-biryani",
        "en": "Darbar Chicken Biryani",
        "zh": "藏梵軒雞肉香飯",
        "price": 148,
        "d": "Fragrant basmati rice layered with spiced chicken, saffron, and fried onions, sealed and baked in a clay pot. Served with yogurt Raita.",
        "dz": "芳香巴斯馬蒂米飯與香料雞肉、藏紅花及炸洋蔥層層鋪疊，以陶鍋密封烤製，配以清涼酸奶醬。"
      },
      {
        "id": "darbar-gosht-biryani",
        "en": "Darbar Gosht Biryani",
        "zh": "達爾巴爾羊肉香飯",
        "price": 168,
        "d": "Fragrant basmati rice layered with slow-cooked lamb and saffron, sealed and baked in a clay pot.",
        "dz": "芳香巴斯馬蒂米飯與慢燉羊肉及藏紅花層層鋪疊，以陶鍋密封烤製。"
      },
      {
        "id": "sabz-biryani",
        "en": "Sabz Biryani",
        "zh": "巴比倫花園蔬菜香飯",
        "price": 128,
        "d": "Seasonal vegetables layered with fragrant basmati rice and mild spices.",
        "dz": "時令蔬菜與芳香巴斯馬蒂米飯及溫和香料層疊而成。"
      }
    ]
  },
  {
    "id": "breads",
    "title": "Breads & Rice",
    "zh": "麵包與米飯",
    "sub": "",
    "items": [
      {
        "id": "mughlai-paratha",
        "en": "Mughlai Paratha",
        "zh": "蒙兀兒千層餅",
        "price": 48,
        "d": "Flaky, multi-layered flatbread. A royal street-food staple.",
        "dz": "酥脆多層次的宮廷扁麵包，印度街頭經典。"
      },
      {
        "id": "plain-butter-naan",
        "en": "Plain / Butter Naan",
        "zh": "原味 / 牛油烤餅",
        "price": 32,
        "d": "Traditional tandoor-baked flatbread, served plain or brushed with rich, melted butter.",
        "dz": "傳統泥窰烤製的扁麵包，可選原味，或掃上濃郁的融化牛油，香氣四溢。"
      },
      {
        "id": "garlic-naan",
        "en": "Garlic Naan",
        "zh": "蒜蓉烤餅",
        "price": 38,
        "d": "Tandoor-baked flatbread brushed with garlic butter.",
        "dz": "泥窰烤製的扁麵包，掃上惹味蒜蓉牛油。"
      },
      {
        "id": "kashmiri-naan",
        "en": "Kashmiri Naan",
        "zh": "喀什米爾果仁烤餅",
        "price": 58,
        "d": "A sweet, luxurious tandoor-baked flatbread stuffed with a rich mixture of cherries, raisins, and crushed nuts.",
        "dz": "香甜奢華的泥窰烤餅，內餡包裹著豐富的車厘子、提子乾及碎果仁，口感層次分明。"
      },
      {
        "id": "saffron-pulao-rice",
        "en": "Saffron Pulao Rice",
        "zh": "藏紅花香料飯",
        "price": 45,
        "d": "Basmati rice boiled with a pinch of saffron and cumin seeds.",
        "dz": "巴斯馬蒂米飯加入少許藏紅花及孜然籽同煮。"
      }
    ]
  },
  {
    "id": "desserts",
    "title": "Sweet Epilogues",
    "zh": "甜蜜尾聲",
    "sub": "Desserts",
    "items": [
      {
        "id": "gulab-jamun-brulee",
        "en": "Gulab Jamun Brûlée",
        "zh": "焦糖玫瑰炸奶球",
        "price": 68,
        "d": "Warm milk dumplings soaked in rose syrup, topped with a crispy caramelized sugar crust.",
        "dz": "溫熱的炸奶球吸滿玫瑰糖漿，面層覆蓋即場火炙的焦糖脆面。"
      },
      {
        "id": "kulfi-e-shiraz",
        "en": "Kulfi-e-Shiraz",
        "zh": "藏紅花開心果雪糕",
        "price": 78,
        "d": "House-churned saffron pistachio ice cream, garnished with rose syrup.",
        "dz": "自家製藏紅花開心果雪糕，綴以玫瑰糖漿。"
      },
      {
        "id": "shahi-ras-malai",
        "en": "Shahi Ras Malai",
        "zh": "皇家玫瑰藏紅花奶餅",
        "price": 68,
        "d": "Soft, spongy cottage cheese discs soaked in a luxurious, thickened milk infused with saffron and cardamom, garnished with slivered pistachios and almonds. Served chilled.",
        "dz": "軟滑的茅屋芝士圓餅，浸潤於藏紅花與小荳蔻調味的濃郁甜牛奶中，面層撒上開心果及杏仁片，冰涼奉上。"
      }
    ]
  }
];

export const findDish = (id: string) => {
  for (const s of MENU) for (const it of s.items) if (it.id === id) return it;
  throw new Error("Unknown dish " + id);
};
