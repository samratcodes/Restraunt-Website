export type MenuCategory =
  | "Starters"
  | "Pasta"
  | "Pizza"
  | "Mains"
  | "Desserts"
  | "Drinks";

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: MenuCategory;
  rating: number;
  prepTime: string;
  calories: number;
  tags: string[];
  popular?: boolean;
}

export const CATEGORIES: MenuCategory[] = [
  "Starters",
  "Pasta",
  "Pizza",
  "Mains",
  "Desserts",
  "Drinks",
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: "Garlic Bruschetta",
    description:
      "Toasted artisan bread topped with ripe tomatoes, fresh basil, garlic and a drizzle of extra virgin olive oil.",
    price: 8.5,
    imageUrl:
      "https://images.pexels.com/photos/1095550/pexels-photo-1095550.jpeg",
    category: "Starters",
    rating: 4.7,
    prepTime: "10 min",
    calories: 220,
    tags: ["Vegetarian", "Crispy"],
  },
  {
    id: 2,
    name: "Crispy Buffalo Wings",
    description:
      "Crispy chicken wings tossed in our house buffalo glaze, served with blue cheese dip and celery sticks.",
    price: 11.99,
    imageUrl:
      "https://images.pexels.com/photos/2233729/pexels-photo-2233729.jpeg",
    category: "Starters",
    rating: 4.8,
    prepTime: "15 min",
    calories: 540,
    tags: ["Spicy", "Bestseller"],
    popular: true,
  },
  {
    id: 3,
    name: "Classic Caesar Salad",
    description:
      "Crisp romaine, shaved parmesan and herbed croutons tossed in our creamy Caesar dressing.",
    price: 9.75,
    imageUrl:
      "https://images.pexels.com/photos/1095550/pexels-photo-1095550.jpeg",
    category: "Starters",
    rating: 4.5,
    prepTime: "8 min",
    calories: 320,
    tags: ["Fresh", "Healthy"],
  },
  {
    id: 4,
    name: "Creamy Alfredo Pasta",
    description:
      "Fresh fettuccine tossed in a rich and creamy Alfredo sauce, finished with parmesan and cracked pepper.",
    price: 13.99,
    imageUrl:
      "https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg",
    category: "Pasta",
    rating: 4.9,
    prepTime: "18 min",
    calories: 680,
    tags: ["Creamy", "Comfort"],
    popular: true,
  },
  {
    id: 5,
    name: "Spaghetti Bolognese",
    description:
      "Slow simmered beef and pork ragu over al dente spaghetti, finished with aged parmigiano.",
    price: 14.5,
    imageUrl:
      "https://images.pexels.com/photos/1438672/pexels-photo-1438672.jpeg",
    category: "Pasta",
    rating: 4.8,
    prepTime: "22 min",
    calories: 720,
    tags: ["Hearty"],
  },
  {
    id: 6,
    name: "Penne Arrabbiata",
    description:
      "Penne pasta in a fiery tomato sauce with garlic, chili flakes and fresh parsley.",
    price: 12.75,
    imageUrl:
      "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg",
    category: "Pasta",
    rating: 4.6,
    prepTime: "16 min",
    calories: 590,
    tags: ["Spicy", "Vegetarian"],
  },
  {
    id: 7,
    name: "Margherita Pizza",
    description:
      "Stone baked pizza with San Marzano tomatoes, fresh mozzarella, basil and extra virgin olive oil.",
    price: 13.5,
    imageUrl:
      "https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg",
    category: "Pizza",
    rating: 4.9,
    prepTime: "20 min",
    calories: 800,
    tags: ["Classic", "Vegetarian"],
    popular: true,
  },
  {
    id: 8,
    name: "Pepperoni Pizza",
    description:
      "Hand stretched dough topped with spicy pepperoni, melted mozzarella and a hint of oregano.",
    price: 15.5,
    imageUrl:
      "https://images.pexels.com/photos/803290/pexels-photo-803290.jpeg",
    category: "Pizza",
    rating: 4.8,
    prepTime: "20 min",
    calories: 880,
    tags: ["Bestseller"],
  },
  {
    id: 9,
    name: "Grilled Atlantic Salmon",
    description:
      "Sustainably sourced salmon fillet grilled to perfection, served with lemon butter sauce and seasonal greens.",
    price: 21.99,
    imageUrl:
      "https://images.pexels.com/photos/3763816/pexels-photo-3763816.jpeg",
    category: "Mains",
    rating: 4.9,
    prepTime: "25 min",
    calories: 540,
    tags: ["Healthy", "Gluten Free"],
    popular: true,
  },
  {
    id: 10,
    name: "Prime Beef Steak",
    description:
      "Char grilled prime ribeye, finished with herb butter and served with truffle mashed potatoes.",
    price: 27.5,
    imageUrl:
      "https://images.pexels.com/photos/675951/pexels-photo-675951.jpeg",
    category: "Mains",
    rating: 4.9,
    prepTime: "28 min",
    calories: 920,
    tags: ["Premium"],
  },
  {
    id: 11,
    name: "Chicken Shawarma Plate",
    description:
      "Marinated chicken shawarma with garlic toum, pickles, fresh pita and saffron rice.",
    price: 14.99,
    imageUrl:
      "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg",
    category: "Mains",
    rating: 4.7,
    prepTime: "20 min",
    calories: 760,
    tags: ["Middle Eastern"],
  },
  {
    id: 12,
    name: "Tiramisu",
    description:
      "Layers of espresso soaked ladyfingers and mascarpone cream, dusted with rich cocoa powder.",
    price: 7.5,
    imageUrl:
      "https://images.pexels.com/photos/6133305/pexels-photo-6133305.jpeg",
    category: "Desserts",
    rating: 4.9,
    prepTime: "5 min",
    calories: 410,
    tags: ["Sweet", "Coffee"],
    popular: true,
  },
  {
    id: 13,
    name: "Chocolate Lava Cake",
    description:
      "Warm chocolate cake with a molten center, served with a scoop of vanilla bean ice cream.",
    price: 8.25,
    imageUrl:
      "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg",
    category: "Desserts",
    rating: 4.9,
    prepTime: "12 min",
    calories: 520,
    tags: ["Decadent"],
  },
  {
    id: 14,
    name: "New York Cheesecake",
    description:
      "Velvety baked cheesecake on a buttery graham crust, topped with fresh strawberry compote.",
    price: 7.75,
    imageUrl:
      "https://images.pexels.com/photos/14705135/pexels-photo-14705135.jpeg",
    category: "Desserts",
    rating: 4.7,
    prepTime: "5 min",
    calories: 460,
    tags: ["Classic"],
  },
  {
    id: 15,
    name: "Fresh Mint Mojito",
    description:
      "Hand muddled mint and lime with cane sugar, topped with soda. Crisp, cool and refreshing.",
    price: 6.5,
    imageUrl:
      "https://images.pexels.com/photos/2480828/pexels-photo-2480828.jpeg",
    category: "Drinks",
    rating: 4.8,
    prepTime: "4 min",
    calories: 180,
    tags: ["Refreshing"],
  },
  {
    id: 16,
    name: "Iced Caramel Latte",
    description:
      "Double shot espresso with cold milk, caramel and a swirl of cream over ice.",
    price: 5.25,
    imageUrl:
      "https://images.pexels.com/photos/3020919/pexels-photo-3020919.jpeg",
    category: "Drinks",
    rating: 4.6,
    prepTime: "3 min",
    calories: 220,
    tags: ["Coffee"],
  },
  {
    id: 17,
    name: "Strawberry Smoothie",
    description:
      "Real strawberries blended with yogurt, banana and honey for a naturally sweet treat.",
    price: 5.75,
    imageUrl:
      "https://images.pexels.com/photos/1346155/pexels-photo-1346155.jpeg",
    category: "Drinks",
    rating: 4.7,
    prepTime: "4 min",
    calories: 240,
    tags: ["Healthy", "Fresh"],
  },
];
