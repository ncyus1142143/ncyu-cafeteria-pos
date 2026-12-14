export const STALLS = [
  { id: 'sxy', en: 'Su Xiang Yuan Vegetarian', zh: '素香園・創意蔬食料理', open: true },
  { id: 'xy',  en: 'Xueyuan Quick Meals', zh: '學園簡速餐', open: false },
  { id: 'sun', en: 'Sunshine Chicken Rice', zh: '陽光雞肉飯', open: false },
  { id: 'ncy', en: 'NCYU Dining', zh: '嘉大餐飲店', open: false },
  { id: 'fw',  en: 'Forest White Shaved Ice & Fruit Shop', zh: '森白色冰果室', open: false },
  { id: 'khc', en: 'Ka Hao Chi Beverage & Tea Shop', zh: '卡好喫飲品店', open: false },
  { id: 'ctp', en: 'Chia-Ta Pasta', zh: '佳大pasta', open: false },
  { id: 'xhs', en: 'Xin Haishan Noodle House', zh: '新海山麵食館', open: false }
];

export const CATEGORIES = [
  { key: 'ALL', en: 'All (35)', zh: '全部' },
  { key: 'PROPOSAL', en: '✨ Group 6 Proposal', zh: '新品提案' },
  { key: 'NOODLES', en: 'Noodles', zh: '麵食類' },
  { key: 'RICE', en: 'Rice & Dumplings', zh: '飯類與水餃' },
  { key: 'BENTO', en: 'Set Bento', zh: '套餐式便當' },
  { key: 'SIDES', en: 'Sides', zh: '單點配菜' },
  { key: 'SOUPS', en: 'Soups', zh: '湯品類' }
];

export const VENDOR_CREDENTIALS = Object.freeze({
  username: 'SuXiangYuan',
  password: '12345678'
});

// 8-Nutrient Order: [Calories, Protein, TotalFat, SatFat, TransFat, Carbs, Sugar, Sodium]
export const MENU_ITEMS = [
  { id: 0, cat: 'PROPOSAL', en: 'Power Soy & Local Veggie Curry Omelet Rice', zh: '高蛋白鮮蔬素肉咖哩蛋包飯', price: 110, bases: ['Steamed White Rice / 白飯'], ing: 'Non-GMO Braised Soy Protein, Local Broccoli, Bok Choy, Cage-Free Egg Omelet, Signature Japanese-Taiwanese Curry Sauce, Steamed Rice', n: [645, 28.5, 16.2, 4.1, 0, 94.0, 6.8, 790] },

  // Noodles (11)
  { id: 1, cat: 'NOODLES', en: 'Signature Braised Veggie Noodle Soup', zh: '招牌紅燒蔬食湯麵', price: 75, bases: ['Yellow Noodles / 油麵', 'Wide Noodles / 陽春麵', 'Rice Vermicelli / 米粉', 'Glass Noodles / 冬粉'], ing: 'Braised Radish, Carrot, Soy Gluten, Bok Choy, Herbal Soy Broth, Selected Noodles', n: [480, 16.5, 9.8, 1.9, 0, 79.0, 5.2, 920] },
  { id: 2, cat: 'NOODLES', en: 'Sesame Paste Dry Noodles', zh: '香濃麻醬乾麵', price: 60, bases: ['Wide Noodles / 陽春麵', 'Yellow Noodles / 油麵', 'Glass Noodles / 冬粉'], ing: 'Roasted White Sesame Sauce, Soy Sauce Glaze, Bean Sprouts, Bok Choy, Selected Noodles', n: [520, 15.2, 18.4, 3.1, 0, 72.5, 4.0, 780] },
  { id: 3, cat: 'NOODLES', en: 'Vegetarian Zha Jiang Dry Noodles', zh: '素炸醬乾麵', price: 65, bases: ['Wide Noodles / 陽春麵', 'Yellow Noodles / 油麵', 'Glass Noodles / 冬粉'], ing: 'Diced Dried Tofu, Shiitake Mushroom, Sweet Bean Sauce, Cucumber Strips, Selected Noodles', n: [505, 18.0, 14.2, 2.5, 0, 75.0, 6.1, 860] },
  { id: 4, cat: 'NOODLES', en: 'Tomato & Egg Noodle Soup', zh: '鮮茄滑蛋湯麵', price: 75, bases: ['Wide Noodles / 陽春麵', 'Yellow Noodles / 油麵', 'Rice Vermicelli / 米粉'], ing: 'Fresh Vine Tomatoes, Cage-Free Egg Drop, Cabbage, Sweet Corn, Clear Veggie Broth', n: [460, 17.8, 10.5, 2.6, 0, 72.0, 7.4, 740] },
  { id: 5, cat: 'NOODLES', en: 'Curry Veggie Noodle Soup', zh: '南洋咖哩蔬食湯麵', price: 80, bases: ['Yellow Noodles / 油麵', 'Wide Noodles / 陽春麵', 'Glass Noodles / 冬粉'], ing: 'Turmeric Curry Broth, Potato Cubes, Carrot, Tofu Puffs, Green Beans, Selected Noodles', n: [540, 16.0, 15.8, 3.8, 0, 82.0, 5.9, 890] },
  { id: 6, cat: 'NOODLES', en: 'Herbal Angelica (Danggui) Noodle Soup', zh: '當歸藥膳養生湯麵', price: 85, bases: ['Thin Vermicelli / 麵線', 'Glass Noodles / 冬粉', 'Wide Noodles / 陽春麵'], ing: 'Angelica Root, Goji Berries, Red Dates, King Oyster Mushroom, Cabbage, Herbal Broth', n: [435, 14.6, 7.2, 1.2, 0, 76.5, 6.5, 810] },
  { id: 7, cat: 'NOODLES', en: 'Sichuan Spicy Sesame Dan Dan Noodles', zh: '川味椒麻擔擔麵', price: 70, bases: ['Wide Noodles / 陽春麵', 'Yellow Noodles / 油麵'], ing: 'Sesame Paste, Mild Chili Oil, Soy Mince, Peanuts, Bok Choy, Selected Noodles', n: [555, 17.4, 21.0, 3.6, 0, 73.0, 4.5, 910] },
  { id: 8, cat: 'NOODLES', en: 'Wonton & Veggie Noodle Soup', zh: '鮮蔬素餛飩湯麵', price: 80, bases: ['Wide Noodles / 陽春麵', 'Yellow Noodles / 油麵', 'Rice Vermicelli / 米粉'], ing: 'Handmade Veggie Wontons (6 pcs), Bok Choy, Seaweed, Celery, Clear Broth', n: [470, 16.8, 11.0, 2.1, 0, 74.5, 3.2, 850] },
  { id: 9, cat: 'NOODLES', en: 'Braised Soy Chunk Dry Noodles', zh: '古早味素燥乾麵', price: 55, bases: ['Yellow Noodles / 油麵', 'Wide Noodles / 陽春麵', 'Rice Vermicelli / 米粉'], ing: 'Braised Soy Mince & Shiitake Sauce, Bean Sprouts, Bok Choy, Selected Noodles', n: [450, 14.5, 11.2, 2.0, 0, 71.8, 3.8, 760] },
  { id: 10, cat: 'NOODLES', en: 'Mushroom & Cabbage Thick Noodle Soup', zh: '香菇高麗菜羹麵', price: 75, bases: ['Yellow Noodles / 油麵', 'Rice Vermicelli / 米粉', 'Glass Noodles / 冬粉'], ing: 'Shiitake Mushroom, Napa Cabbage, Wood Ear Fungus, Carrot, Bamboo Shoots, Thickened Broth', n: [490, 13.8, 9.5, 1.7, 0, 86.0, 5.5, 880] },
  { id: 11, cat: 'NOODLES', en: 'Satay Veggie Stir-Fried Noodles', zh: '沙茶鮮蔬炒麵', price: 75, bases: ['Yellow Noodles / 油麵'], ing: 'Vegetarian Satay Sauce, Cabbage, Carrot, Wood Ear Fungus, Fried Tofu Strips, Yellow Noodles', n: [565, 16.2, 19.5, 3.4, 0, 80.2, 4.9, 930] },

  // Rice & Dumplings (8)
  { id: 12, cat: 'RICE', en: 'Classic Curry Omelet Rice (Original)', zh: '經典原味咖哩蛋包飯', price: 85, bases: ['Steamed White Rice / 白飯'], ing: 'Steamed White Rice, Cage-Free Egg Omelet, Potato Cubes, Sweet Corn, Classic Curry Sauce', n: [610, 14.8, 15.0, 3.9, 0, 102.0, 6.4, 760] },
  { id: 13, cat: 'RICE', en: 'Braised Soy Mince Rice (Large)', zh: '招牌素燥飯（大）', price: 50, bases: ['Steamed White Rice / 白飯'], ing: 'Steamed White Rice, Braised Shiitake & Soy Mince, Pickled Radish, Braised Tofu Cube', n: [510, 15.0, 12.4, 2.3, 0, 83.5, 4.2, 720] },
  { id: 14, cat: 'RICE', en: 'Braised Soy Mince Rice (Small)', zh: '招牌素燥飯（小）', price: 35, bases: ['Steamed White Rice / 白飯'], ing: 'Steamed White Rice, Braised Shiitake & Soy Mince, Pickled Radish', n: [365, 10.2, 8.6, 1.6, 0, 61.0, 3.1, 520] },
  { id: 15, cat: 'RICE', en: 'Three-Cup King Oyster Mushroom Rice', zh: '三杯杏鮑菇蓋飯', price: 90, bases: ['Steamed White Rice / 白飯'], ing: 'King Oyster Mushroom, Fresh Basil, Ginger Slices, Sesame Oil Soy Glaze, Seasonal Greens, Rice', n: [580, 17.5, 16.8, 2.9, 0, 88.0, 6.0, 840] },
  { id: 16, cat: 'RICE', en: 'Mapo Tofu Rice Bowl', zh: '川香麻婆豆腐蓋飯', price: 80, bases: ['Steamed White Rice / 白飯'], ing: 'Soft Silken Tofu, Braised Soy Mince, Mild Fermented Bean Paste, Green Peas, Steamed Rice', n: [545, 21.4, 15.2, 2.7, 0, 79.5, 4.4, 870] },
  { id: 17, cat: 'RICE', en: 'Cabbage & Glass Noodle Boiled Dumplings (10 pcs)', zh: '高麗菜冬粉水餃（10顆）', price: 65, bases: ['Dumpling Wrapper / 手工水餃皮'], ing: 'Napa Cabbage, Glass Noodles, Carrot, Wood Ear Fungus, Wheat Dumpling Wrapper', n: [475, 15.6, 10.8, 1.9, 0, 78.0, 3.5, 690] },
  { id: 18, cat: 'RICE', en: 'Snow Vegetable & Tofu Dumplings (10 pcs)', zh: '雪裡紅豆干水餃（10顆）', price: 70, bases: ['Dumpling Wrapper / 手工水餃皮'], ing: 'Pickled Mustard Greens, Diced Five-Spice Tofu, Ginger, Wheat Dumpling Wrapper', n: [490, 18.2, 11.5, 2.0, 0, 77.2, 3.0, 750] },
  { id: 19, cat: 'RICE', en: 'Crispy Pan-Fried Veggie Potstickers (10 pcs)', zh: '香煎鮮蔬鍋貼（10顆）', price: 75, bases: ['Pan-Fried Wrapper / 香煎餅皮'], ing: 'Cabbage, Sweet Corn, Soy Protein, Carrot, Wheat Wrapper, Canola Oil', n: [560, 16.4, 18.9, 2.8, 0, 80.5, 4.1, 740] },

  // Set Bento (6)
  { id: 20, cat: 'BENTO', en: 'Crispy Veggie Drumstick Bento', zh: '香酥素雞腿便當', price: 95, bases: ['Steamed White Rice / 白飯'], ing: 'Crispy Soy Drumstick, 3 Seasonal Side Vegetables, Braised Tofu, Steamed Rice', n: [690, 24.0, 22.5, 4.2, 0, 96.0, 5.4, 880] },
  { id: 21, cat: 'BENTO', en: 'Braised Soy Steak Bento', zh: '古早味滷素排便當', price: 90, bases: ['Steamed White Rice / 白飯'], ing: 'Five-Spice Braised Soy Steak, 3 Seasonal Side Vegetables, Steamed Egg, Steamed Rice', n: [650, 26.2, 18.0, 3.5, 0, 94.5, 5.8, 860] },
  { id: 22, cat: 'BENTO', en: 'Sweet & Sour Soy Nuggets Bento', zh: '糖醋素咕咾肉便當', price: 95, bases: ['Steamed White Rice / 白飯'], ing: 'Crispy Soy Nuggets, Pineapple, Bell Peppers, Sweet & Sour Glaze, 3 Side Veggies, Rice', n: [685, 21.5, 19.4, 3.3, 0, 104.0, 14.2, 830] },
  { id: 23, cat: 'BENTO', en: 'Black Pepper Soy Filet Bento', zh: '黑胡椒素牛柳便當', price: 95, bases: ['Steamed White Rice / 白飯'], ing: 'Seared Soy Strips, Onion-Free Black Pepper Sauce, Bell Peppers, 3 Side Veggies, Rice', n: [660, 23.8, 18.6, 3.2, 0, 97.0, 6.1, 890] },
  { id: 24, cat: 'BENTO', en: 'Four-Greens Fitness Veggie Bento', zh: '四色鮮蔬低卡健康便當', price: 85, bases: ['Steamed White Rice / 白飯'], ing: 'Blanched Broccoli, Bok Choy, Edamame, Braised Tofu, Steamed Egg, Steamed Rice', n: [520, 23.5, 10.2, 2.1, 0, 82.0, 3.6, 640] },
  { id: 25, cat: 'BENTO', en: 'Braised Bamboo & Gluten Bento', zh: '紅燒筍乾麵輪便當', price: 85, bases: ['Steamed White Rice / 白飯'], ing: 'Braised Bamboo Shoots, Wheat Gluten Rings, 3 Seasonal Side Vegetables, Steamed Rice', n: [635, 19.8, 17.5, 3.0, 0, 98.5, 5.5, 850] },

  // Sides (4)
  { id: 26, cat: 'SIDES', en: 'Blanched Local Seasonal Greens', zh: '燙在地時令青菜', price: 35, bases: ['Side Dish / 單點'], ing: 'Fresh Local Bok Choy or Sweet Potato Leaves, Braised Soy Glaze', n: [75, 3.2, 2.5, 0.4, 0, 9.8, 1.5, 340] },
  { id: 27, cat: 'SIDES', en: 'Braised Five-Spice Tofu & Kelp Platter', zh: '滷豆干海帶拼盤', price: 35, bases: ['Side Dish / 單點'], ing: 'Five-Spice Pressed Tofu, Braised Kelp Knots, Ginger Strips, Soy Glaze', n: [145, 11.4, 6.8, 1.1, 0, 9.5, 2.2, 480] },
  { id: 28, cat: 'SIDES', en: 'Cold Sesame Cucumber Salad', zh: '涼拌麻香小黃瓜', price: 35, bases: ['Side Dish / 單點'], ing: 'Crisp Cucumber, Roasted Sesame Oil, Rice Vinegar, Chili Flakes', n: [85, 1.8, 4.9, 0.7, 0, 8.6, 3.8, 310] },
  { id: 29, cat: 'SIDES', en: 'Golden Crispy Tofu Bites', zh: '黃金脆皮嫩豆腐', price: 40, bases: ['Side Dish / 單點'], ing: 'Non-GMO Egg Tofu, Light Tapioca Dusting, Sweet Soy Dipping Sauce', n: [195, 10.5, 11.2, 1.8, 0, 13.0, 2.9, 410] },

  // Soups (5)
  { id: 30, cat: 'SOUPS', en: 'Seaweed & Egg Drop Soup', zh: '紫菜蛋花湯', price: 30, bases: ['Soup / 湯品'], ing: 'Dried Seaweed, Cage-Free Egg, Celery, Sesame Oil Drop, Clear Veggie Broth', n: [95, 6.8, 4.5, 1.2, 0, 6.2, 1.0, 520] },
  { id: 31, cat: 'SOUPS', en: 'Veggie Wonton Soup (6 pcs)', zh: '鮮蔬素餛飩湯', price: 45, bases: ['Soup / 湯品'], ing: 'Handmade Veggie Wontons (6 pcs), Bok Choy, Seaweed, Celery, Clear Broth', n: [190, 8.4, 5.8, 1.1, 0, 26.0, 1.8, 590] },
  { id: 32, cat: 'SOUPS', en: 'White Radish & Veggie Ball Soup', zh: '白蘿蔔素丸湯', price: 35, bases: ['Soup / 湯品'], ing: 'Stewed Daikon Radish, Mushroom Soy Balls (3 pcs), Celery, Clear Broth', n: [135, 7.2, 4.8, 0.9, 0, 15.5, 2.4, 560] },
  { id: 33, cat: 'SOUPS', en: 'Hot & Sour Veggie Thick Soup', zh: '古早味素酸辣湯', price: 40, bases: ['Soup / 湯品'], ing: 'Silken Tofu, Wood Ear Fungus, Bamboo Shoots, Carrot, Egg Drop, Black Vinegar', n: [165, 8.9, 5.2, 1.1, 0, 20.5, 3.1, 640] },
  { id: 34, cat: 'SOUPS', en: 'Herbal Angelica Mushroom Soup', zh: '當歸百菇養生湯', price: 50, bases: ['Soup / 湯品'], ing: 'King Oyster Mushroom, Shiitake, Enoki, Angelica Root, Goji Berries, Cabbage', n: [120, 6.5, 2.4, 0.4, 0, 18.2, 3.6, 540] }
];
