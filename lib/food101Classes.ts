// Food-101 Dataset Classes with Spanish translations and typical weights

export interface Food101Class {
  id: number;
  nameEn: string;
  nameEs: string;
  category: string;
  typicalWeightGrams: number;
  variancePercent: number;
}

export const FOOD_101_CLASSES: Record<string, Food101Class> = {
  apple_pie: { id: 0, nameEn: "Apple Pie", nameEs: "Pay de Manzana", category: "dessert", typicalWeightGrams: 150, variancePercent: 30 },
  baby_back_ribs: { id: 1, nameEn: "Baby Back Ribs", nameEs: "Costillas", category: "meat", typicalWeightGrams: 400, variancePercent: 40 },
  baklava: { id: 2, nameEn: "Baklava", nameEs: "Baklava", category: "dessert", typicalWeightGrams: 80, variancePercent: 25 },
  beef_carpaccio: { id: 3, nameEn: "Beef Carpaccio", nameEs: "Carpaccio de Res", category: "meat", typicalWeightGrams: 100, variancePercent: 30 },
  beef_tartare: { id: 4, nameEn: "Beef Tartare", nameEs: "Tartar de Res", category: "meat", typicalWeightGrams: 120, variancePercent: 25 },
  beet_salad: { id: 5, nameEn: "Beet Salad", nameEs: "Ensalada de Remolacha", category: "salad", typicalWeightGrams: 200, variancePercent: 35 },
  beignets: { id: 6, nameEn: "Beignets", nameEs: "Buñuelos", category: "dessert", typicalWeightGrams: 60, variancePercent: 20 },
  bibimbap: { id: 7, nameEn: "Bibimbap", nameEs: "Bibimbap", category: "main", typicalWeightGrams: 450, variancePercent: 30 },
  bread_pudding: { id: 8, nameEn: "Bread Pudding", nameEs: "Pudín de Pan", category: "dessert", typicalWeightGrams: 180, variancePercent: 30 },
  breakfast_burrito: { id: 9, nameEn: "Breakfast Burrito", nameEs: "Burrito de Desayuno", category: "main", typicalWeightGrams: 300, variancePercent: 35 },
  bruschetta: { id: 10, nameEn: "Bruschetta", nameEs: "Bruschetta", category: "appetizer", typicalWeightGrams: 80, variancePercent: 25 },
  caesar_salad: { id: 11, nameEn: "Caesar Salad", nameEs: "Ensalada César", category: "salad", typicalWeightGrams: 250, variancePercent: 35 },
  cannoli: { id: 12, nameEn: "Cannoli", nameEs: "Cannoli", category: "dessert", typicalWeightGrams: 100, variancePercent: 20 },
  caprese_salad: { id: 13, nameEn: "Caprese Salad", nameEs: "Ensalada Caprese", category: "salad", typicalWeightGrams: 200, variancePercent: 30 },
  carrot_cake: { id: 14, nameEn: "Carrot Cake", nameEs: "Pastel de Zanahoria", category: "dessert", typicalWeightGrams: 150, variancePercent: 30 },
  ceviche: { id: 15, nameEn: "Ceviche", nameEs: "Ceviche", category: "seafood", typicalWeightGrams: 200, variancePercent: 30 },
  cheese_plate: { id: 16, nameEn: "Cheese Plate", nameEs: "Tabla de Quesos", category: "appetizer", typicalWeightGrams: 150, variancePercent: 40 },
  cheesecake: { id: 17, nameEn: "Cheesecake", nameEs: "Cheesecake", category: "dessert", typicalWeightGrams: 150, variancePercent: 25 },
  chicken_curry: { id: 18, nameEn: "Chicken Curry", nameEs: "Curry de Pollo", category: "main", typicalWeightGrams: 350, variancePercent: 35 },
  chicken_quesadilla: { id: 19, nameEn: "Chicken Quesadilla", nameEs: "Quesadilla de Pollo", category: "main", typicalWeightGrams: 250, variancePercent: 30 },
  chicken_wings: { id: 20, nameEn: "Chicken Wings", nameEs: "Alitas de Pollo", category: "appetizer", typicalWeightGrams: 300, variancePercent: 35 },
  chocolate_cake: { id: 21, nameEn: "Chocolate Cake", nameEs: "Pastel de Chocolate", category: "dessert", typicalWeightGrams: 150, variancePercent: 30 },
  chocolate_mousse: { id: 22, nameEn: "Chocolate Mousse", nameEs: "Mousse de Chocolate", category: "dessert", typicalWeightGrams: 120, variancePercent: 25 },
  churros: { id: 23, nameEn: "Churros", nameEs: "Churros", category: "dessert", typicalWeightGrams: 100, variancePercent: 30 },
  clam_chowder: { id: 24, nameEn: "Clam Chowder", nameEs: "Sopa de Almejas", category: "soup", typicalWeightGrams: 300, variancePercent: 30 },
  club_sandwich: { id: 25, nameEn: "Club Sandwich", nameEs: "Sándwich Club", category: "sandwich", typicalWeightGrams: 250, variancePercent: 30 },
  crab_cakes: { id: 26, nameEn: "Crab Cakes", nameEs: "Tortas de Cangrejo", category: "seafood", typicalWeightGrams: 150, variancePercent: 30 },
  creme_brulee: { id: 27, nameEn: "Crème Brûlée", nameEs: "Crema Catalana", category: "dessert", typicalWeightGrams: 150, variancePercent: 20 },
  croque_madame: { id: 28, nameEn: "Croque Madame", nameEs: "Croque Madame", category: "sandwich", typicalWeightGrams: 200, variancePercent: 30 },
  cup_cakes: { id: 29, nameEn: "Cupcakes", nameEs: "Cupcakes", category: "dessert", typicalWeightGrams: 70, variancePercent: 20 },
  deviled_eggs: { id: 30, nameEn: "Deviled Eggs", nameEs: "Huevos Rellenos", category: "appetizer", typicalWeightGrams: 50, variancePercent: 20 },
  donuts: { id: 31, nameEn: "Donuts", nameEs: "Donas", category: "dessert", typicalWeightGrams: 60, variancePercent: 20 },
  dumplings: { id: 32, nameEn: "Dumplings", nameEs: "Dumplings", category: "appetizer", typicalWeightGrams: 150, variancePercent: 30 },
  edamame: { id: 33, nameEn: "Edamame", nameEs: "Edamame", category: "appetizer", typicalWeightGrams: 120, variancePercent: 25 },
  eggs_benedict: { id: 34, nameEn: "Eggs Benedict", nameEs: "Huevos Benedict", category: "breakfast", typicalWeightGrams: 200, variancePercent: 30 },
  escargots: { id: 35, nameEn: "Escargots", nameEs: "Caracoles", category: "appetizer", typicalWeightGrams: 100, variancePercent: 30 },
  falafel: { id: 36, nameEn: "Falafel", nameEs: "Falafel", category: "main", typicalWeightGrams: 150, variancePercent: 30 },
  filet_mignon: { id: 37, nameEn: "Filet Mignon", nameEs: "Filete Mignon", category: "meat", typicalWeightGrams: 200, variancePercent: 25 },
  fish_and_chips: { id: 38, nameEn: "Fish and Chips", nameEs: "Pescado con Papas", category: "main", typicalWeightGrams: 400, variancePercent: 35 },
  foie_gras: { id: 39, nameEn: "Foie Gras", nameEs: "Foie Gras", category: "appetizer", typicalWeightGrams: 80, variancePercent: 30 },
  french_fries: { id: 40, nameEn: "French Fries", nameEs: "Papas Fritas", category: "side", typicalWeightGrams: 150, variancePercent: 35 },
  french_onion_soup: { id: 41, nameEn: "French Onion Soup", nameEs: "Sopa de Cebolla Francesa", category: "soup", typicalWeightGrams: 300, variancePercent: 30 },
  french_toast: { id: 42, nameEn: "French Toast", nameEs: "Tostadas Francesas", category: "breakfast", typicalWeightGrams: 180, variancePercent: 30 },
  fried_calamari: { id: 43, nameEn: "Fried Calamari", nameEs: "Calamares Fritos", category: "seafood", typicalWeightGrams: 200, variancePercent: 30 },
  fried_rice: { id: 44, nameEn: "Fried Rice", nameEs: "Arroz Frito", category: "main", typicalWeightGrams: 300, variancePercent: 35 },
  frozen_yogurt: { id: 45, nameEn: "Frozen Yogurt", nameEs: "Yogurt Helado", category: "dessert", typicalWeightGrams: 150, variancePercent: 30 },
  garlic_bread: { id: 46, nameEn: "Garlic Bread", nameEs: "Pan de Ajo", category: "side", typicalWeightGrams: 80, variancePercent: 25 },
  gnocchi: { id: 47, nameEn: "Gnocchi", nameEs: "Gnocchi", category: "main", typicalWeightGrams: 250, variancePercent: 30 },
  greek_salad: { id: 48, nameEn: "Greek Salad", nameEs: "Ensalada Griega", category: "salad", typicalWeightGrams: 250, variancePercent: 35 },
  grilled_cheese_sandwich: { id: 49, nameEn: "Grilled Cheese Sandwich", nameEs: "Sándwich de Queso", category: "sandwich", typicalWeightGrams: 150, variancePercent: 25 },
  grilled_salmon: { id: 50, nameEn: "Grilled Salmon", nameEs: "Salmón a la Parrilla", category: "seafood", typicalWeightGrams: 200, variancePercent: 30 },
  guacamole: { id: 51, nameEn: "Guacamole", nameEs: "Guacamole", category: "appetizer", typicalWeightGrams: 100, variancePercent: 30 },
  gyoza: { id: 52, nameEn: "Gyoza", nameEs: "Gyoza", category: "appetizer", typicalWeightGrams: 120, variancePercent: 25 },
  hamburger: { id: 53, nameEn: "Hamburger", nameEs: "Hamburguesa", category: "main", typicalWeightGrams: 250, variancePercent: 30 },
  hot_and_sour_soup: { id: 54, nameEn: "Hot and Sour Soup", nameEs: "Sopa Agripicante", category: "soup", typicalWeightGrams: 300, variancePercent: 30 },
  hot_dog: { id: 55, nameEn: "Hot Dog", nameEs: "Hot Dog", category: "main", typicalWeightGrams: 150, variancePercent: 25 },
  huevos_rancheros: { id: 56, nameEn: "Huevos Rancheros", nameEs: "Huevos Rancheros", category: "breakfast", typicalWeightGrams: 250, variancePercent: 30 },
  hummus: { id: 57, nameEn: "Hummus", nameEs: "Hummus", category: "appetizer", typicalWeightGrams: 100, variancePercent: 30 },
  ice_cream: { id: 58, nameEn: "Ice Cream", nameEs: "Helado", category: "dessert", typicalWeightGrams: 120, variancePercent: 30 },
  lasagna: { id: 59, nameEn: "Lasagna", nameEs: "Lasaña", category: "main", typicalWeightGrams: 350, variancePercent: 35 },
  lobster_bisque: { id: 60, nameEn: "Lobster Bisque", nameEs: "Bisque de Langosta", category: "soup", typicalWeightGrams: 300, variancePercent: 30 },
  lobster_roll_sandwich: { id: 61, nameEn: "Lobster Roll Sandwich", nameEs: "Sándwich de Langosta", category: "sandwich", typicalWeightGrams: 200, variancePercent: 30 },
  macaroni_and_cheese: { id: 62, nameEn: "Macaroni and Cheese", nameEs: "Macarrones con Queso", category: "main", typicalWeightGrams: 300, variancePercent: 35 },
  macarons: { id: 63, nameEn: "Macarons", nameEs: "Macarons", category: "dessert", typicalWeightGrams: 40, variancePercent: 20 },
  miso_soup: { id: 64, nameEn: "Miso Soup", nameEs: "Sopa Miso", category: "soup", typicalWeightGrams: 250, variancePercent: 30 },
  mussels: { id: 65, nameEn: "Mussels", nameEs: "Mejillones", category: "seafood", typicalWeightGrams: 200, variancePercent: 35 },
  nachos: { id: 66, nameEn: "Nachos", nameEs: "Nachos", category: "appetizer", typicalWeightGrams: 200, variancePercent: 40 },
  omelette: { id: 67, nameEn: "Omelette", nameEs: "Omelette", category: "breakfast", typicalWeightGrams: 150, variancePercent: 25 },
  onion_rings: { id: 68, nameEn: "Onion Rings", nameEs: "Aros de Cebolla", category: "side", typicalWeightGrams: 150, variancePercent: 30 },
  oysters: { id: 69, nameEn: "Oysters", nameEs: "Ostras", category: "seafood", typicalWeightGrams: 80, variancePercent: 30 },
  pad_thai: { id: 70, nameEn: "Pad Thai", nameEs: "Pad Thai", category: "main", typicalWeightGrams: 350, variancePercent: 35 },
  paella: { id: 71, nameEn: "Paella", nameEs: "Paella", category: "main", typicalWeightGrams: 400, variancePercent: 40 },
  pancakes: { id: 72, nameEn: "Pancakes", nameEs: "Panqueques", category: "breakfast", typicalWeightGrams: 150, variancePercent: 30 },
  panna_cotta: { id: 73, nameEn: "Panna Cotta", nameEs: "Panna Cotta", category: "dessert", typicalWeightGrams: 120, variancePercent: 20 },
  peking_duck: { id: 74, nameEn: "Peking Duck", nameEs: "Pato Pequinés", category: "meat", typicalWeightGrams: 300, variancePercent: 35 },
  pho: { id: 75, nameEn: "Pho", nameEs: "Pho", category: "soup", typicalWeightGrams: 400, variancePercent: 35 },
  pizza: { id: 76, nameEn: "Pizza", nameEs: "Pizza", category: "main", typicalWeightGrams: 300, variancePercent: 40 },
  pork_chop: { id: 77, nameEn: "Pork Chop", nameEs: "Chuleta de Cerdo", category: "meat", typicalWeightGrams: 200, variancePercent: 30 },
  poutine: { id: 78, nameEn: "Poutine", nameEs: "Poutine", category: "main", typicalWeightGrams: 350, variancePercent: 35 },
  prime_rib: { id: 79, nameEn: "Prime Rib", nameEs: "Costilla Prime", category: "meat", typicalWeightGrams: 400, variancePercent: 40 },
  pulled_pork_sandwich: { id: 80, nameEn: "Pulled Pork Sandwich", nameEs: "Sándwich de Cerdo Desmenuzado", category: "sandwich", typicalWeightGrams: 250, variancePercent: 35 },
  ramen: { id: 81, nameEn: "Ramen", nameEs: "Ramen", category: "soup", typicalWeightGrams: 400, variancePercent: 35 },
  ravioli: { id: 82, nameEn: "Ravioli", nameEs: "Ravioli", category: "main", typicalWeightGrams: 250, variancePercent: 30 },
  red_velvet_cake: { id: 83, nameEn: "Red Velvet Cake", nameEs: "Pastel Red Velvet", category: "dessert", typicalWeightGrams: 150, variancePercent: 30 },
  risotto: { id: 84, nameEn: "Risotto", nameEs: "Risotto", category: "main", typicalWeightGrams: 300, variancePercent: 30 },
  samosa: { id: 85, nameEn: "Samosa", nameEs: "Samosa", category: "appetizer", typicalWeightGrams: 80, variancePercent: 25 },
  sashimi: { id: 86, nameEn: "Sashimi", nameEs: "Sashimi", category: "seafood", typicalWeightGrams: 100, variancePercent: 25 },
  scallops: { id: 87, nameEn: "Scallops", nameEs: "Vieiras", category: "seafood", typicalWeightGrams: 150, variancePercent: 30 },
  seaweed_salad: { id: 88, nameEn: "Seaweed Salad", nameEs: "Ensalada de Algas", category: "salad", typicalWeightGrams: 100, variancePercent: 30 },
  shrimp_and_grits: { id: 89, nameEn: "Shrimp and Grits", nameEs: "Camarones con Sémola", category: "main", typicalWeightGrams: 300, variancePercent: 35 },
  spaghetti_bolognese: { id: 90, nameEn: "Spaghetti Bolognese", nameEs: "Espagueti Boloñesa", category: "main", typicalWeightGrams: 350, variancePercent: 35 },
  spaghetti_carbonara: { id: 91, nameEn: "Spaghetti Carbonara", nameEs: "Espagueti Carbonara", category: "main", typicalWeightGrams: 350, variancePercent: 35 },
  spring_rolls: { id: 92, nameEn: "Spring Rolls", nameEs: "Rollos Primavera", category: "appetizer", typicalWeightGrams: 100, variancePercent: 30 },
  steak: { id: 93, nameEn: "Steak", nameEs: "Bistec", category: "meat", typicalWeightGrams: 250, variancePercent: 35 },
  strawberry_shortcake: { id: 94, nameEn: "Strawberry Shortcake", nameEs: "Pastel de Fresa", category: "dessert", typicalWeightGrams: 150, variancePercent: 30 },
  sushi: { id: 95, nameEn: "Sushi", nameEs: "Sushi", category: "seafood", typicalWeightGrams: 150, variancePercent: 30 },
  tacos: { id: 96, nameEn: "Tacos", nameEs: "Tacos", category: "main", typicalWeightGrams: 200, variancePercent: 35 },
  takoyaki: { id: 97, nameEn: "Takoyaki", nameEs: "Takoyaki", category: "appetizer", typicalWeightGrams: 120, variancePercent: 25 },
  tiramisu: { id: 98, nameEn: "Tiramisu", nameEs: "Tiramisú", category: "dessert", typicalWeightGrams: 150, variancePercent: 25 },
  tuna_tartare: { id: 99, nameEn: "Tuna Tartare", nameEs: "Tartar de Atún", category: "seafood", typicalWeightGrams: 100, variancePercent: 25 },
  waffles: { id: 100, nameEn: "Waffles", nameEs: "Waffles", category: "breakfast", typicalWeightGrams: 150, variancePercent: 30 },
};

// Array of classes in order for model predictions
export const CLASS_NAMES = Object.keys(FOOD_101_CLASSES);

// Get class info by name
export function getClassInfo(className: string): Food101Class | null {
  return FOOD_101_CLASSES[className] || null;
}

// Get class info by ID
export function getClassById(id: number): Food101Class | null {
  const className = CLASS_NAMES[id];
  return className ? FOOD_101_CLASSES[className] : null;
}
