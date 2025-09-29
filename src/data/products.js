export const products = [
  {
    id: 1,
    name: "Роза красная",
    price: 2500,
    category: "bouquet",
    color: "red",
    description: "Красивый букет из 11 красных роз",
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=400",
    images: [
      "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=400",
      "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400"
    ],
    inStock: true,
    popular: true,
    size: "Средний",
    packaging: "Крафтовая бумага"
  },
  {
    id: 2,
    name: "Тюльпаны разноцветные",
    price: 1800,
    category: "bouquet",
    color: "mixed",
    description: "Яркий букет из разноцветных тюльпанов",
    image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=400",
    images: [
      "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=400",
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400"
    ],
    inStock: true,
    popular: false,
    size: "Средний",
    packaging: "Целлофан"
  },
  {
    id: 3,
    name: "Орхидея фаленопсис",
    price: 3500,
    category: "plant",
    color: "white",
    description: "Элегантная белая орхидея в горшке",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400",
    images: [
      "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400",
      "https://images.unsplash.com/photo-1574684891170-6b1b2b2b2b2b?w=400"
    ],
    inStock: true,
    popular: true,
    size: "Большой",
    packaging: "Декоративный горшок"
  },
  {
    id: 4,
    name: "Фикус Бенджамина",
    price: 2200,
    category: "plant",
    color: "green",
    description: "Комнатное растение для дома и офиса",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400",
    images: [
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400",
      "https://images.unsplash.com/photo-1509423350716-97f2360ff5d5?w=400"
    ],
    inStock: true,
    popular: false,
    size: "Средний",
    packaging: "Пластиковый горшок"
  },
  {
    id: 5,
    name: "Подарочный набор",
    price: 4500,
    category: "gift",
    color: "mixed",
    description: "Набор: букет + открытка + конфеты",
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400",
    images: [
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400",
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400"
    ],
    inStock: true,
    popular: true,
    size: "Большой",
    packaging: "Подарочная коробка"
  },
  {
    id: 6,
    name: "Хризантемы белые",
    price: 2000,
    category: "bouquet",
    color: "white",
    description: "Нежный букет из белых хризантем",
    image: "https://images.unsplash.com/photo-1574684891170-6b1b2b2b2b2b?w=400",
    images: [
      "https://images.unsplash.com/photo-1574684891170-6b1b2b2b2b2b?w=400",
      "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400"
    ],
    inStock: true,
    popular: false,
    size: "Средний",
    packaging: "Крафтовая бумага"
  },
  {
    id: 7,
    name: "Суккуленты микс",
    price: 1200,
    category: "plant",
    color: "green",
    description: "Набор из 3 суккулентов в горшочках",
    image: "https://images.unsplash.com/photo-1509423350716-97f2360ff5d5?w=400",
    images: [
      "https://images.unsplash.com/photo-1509423350716-97f2360ff5d5?w=400",
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400"
    ],
    inStock: true,
    popular: true,
    size: "Маленький",
    packaging: "Керамические горшочки"
  },
  {
    id: 8,
    name: "Пионы розовые",
    price: 3200,
    category: "bouquet",
    color: "pink",
    description: "Роскошный букет из розовых пионов",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400",
    images: [
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400",
      "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=400"
    ],
    inStock: true,
    popular: true,
    size: "Большой",
    packaging: "Шелковая лента"
  }
]

export const categories = [
  { id: 'bouquet', name: 'Букеты', icon: '🌹' },
  { id: 'plant', name: 'Комнатные растения', icon: '🌱' },
  { id: 'gift', name: 'Подарки', icon: '🎁' }
]

export const colors = [
  { id: 'red', name: 'Красный' },
  { id: 'white', name: 'Белый' },
  { id: 'pink', name: 'Розовый' },
  { id: 'green', name: 'Зеленый' },
  { id: 'mixed', name: 'Разноцветный' }
]
