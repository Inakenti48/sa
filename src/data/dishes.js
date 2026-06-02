export const dishes = [
  {
    id: 1, cat: 'pizza', name: 'Пицца Маргарита', price: 690, time: '15 мин', rating: 4.9,
    desc: 'Томаты, моцарелла фиор-ди-латте, свежий базилик и оливковое масло.',
    img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 2, cat: 'pizza', name: 'Пицца Пепперони', price: 790, time: '16 мин', rating: 4.8,
    desc: 'Острая пепперони, томатный соус и тянущаяся моцарелла.',
    img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 9, cat: 'pizza', name: 'Пицца Четыре Сыра', price: 850, time: '14 мин', rating: 4.9,
    desc: 'Моцарелла, благородная горгонзола, нежный пармезан, скаморца и домашний сливочный соус.',
    img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 10, cat: 'pizza', name: 'Пицца Дьявола', price: 820, time: '15 мин', rating: 4.8,
    desc: 'Пикантная салями калабрия, острый халапеньо, томатный соус Сан-Марцано и моцарелла.',
    img: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 11, cat: 'pizza', name: 'Пицца Прошутто и Рукола', price: 890, time: '16 мин', rating: 4.9,
    desc: 'Пармская ветчина прошутто крудо, свежая рукола, стружка пармезана и оливковое масло.',
    img: 'https://images.unsplash.com/photo-1573821663912-569905455b1c?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 12, cat: 'pizza', name: 'Пицца Карбонара', price: 810, time: '13 мин', rating: 4.7,
    desc: 'Хрустящий панчетта бекон, взбитые сливки, яичный желток, много пармезана и моцарелла.',
    img: 'https://images.unsplash.com/photo-1593504049359-74330189a345?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 13, cat: 'pizza', name: 'Пицца Трюфельная', price: 880, time: '17 мин', rating: 5.0,
    desc: 'Ароматные белые грибы, трюфельное масло, сливочная моцарелла и листики свежего тимьяна.',
    img: 'https://images.unsplash.com/photo-1604917621956-10dfa7cce2e7?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 14, cat: 'pizza', name: 'Пицца Вегетарианская', price: 740, time: '14 мин', rating: 4.6,
    desc: 'Запеченный болгарский перец, цукини, оливки каламата, томаты конкассе и нежная моцарелла.',
    img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 3, cat: 'pasta', name: 'Паста Карбонара', price: 650, time: '14 мин', rating: 4.9,
    desc: 'Спагетти, гуанчиале, яичный желток и пармезан.',
    img: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 4, cat: 'pasta', name: 'Лазанья Болоньезе', price: 720, time: '20 мин', rating: 4.7,
    desc: 'Слои пасты с мясным рагу, бешамель и пармезаном.',
    img: 'https://images.unsplash.com/photo-1619895092538-128341789043?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 5, cat: 'risotto', name: 'Ризотто с грибами', price: 680, time: '18 мин', rating: 4.8,
    desc: 'Кремовый рис арборио с белыми грибами и пармезаном.',
    img: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 6, cat: 'dessert', name: 'Тирамису', price: 390, time: '5 мин', rating: 5.0,
    desc: 'Савоярди, маскарпоне, эспрессо и какао.',
    img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 7, cat: 'appetizer', name: 'Брускетта', price: 350, time: '8 мин', rating: 4.6,
    desc: 'Хрустящий хлеб, томаты, базилик и чеснок.',
    img: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 8, cat: 'risotto', name: 'Ризотто с морепродуктами', price: 890, time: '19 мин', rating: 4.8,
    desc: 'Кремовый рис с креветками, мидиями и кальмарами.',
    img: 'https://images.unsplash.com/photo-1633436375153-d7045cb93e38?q=80&w=800&auto=format&fit=crop',
  },
]

export const categories = [
  { id: 'all', label: 'Всё меню', icon: '◎' },
  { id: 'pizza', label: 'Пицца', icon: '🍕' },
  { id: 'pasta', label: 'Паста', icon: '🍝' },
  { id: 'risotto', label: 'Ризотто', icon: '🍚' },
  { id: 'appetizer', label: 'Закуски', icon: '🥗' },
  { id: 'dessert', label: 'Десерты', icon: '🍰' },
]
