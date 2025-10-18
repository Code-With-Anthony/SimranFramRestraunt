import { db } from "./db";
import { menuItems } from "@shared/schema";

const menuData = [
  // Tawa Special
  {
    name: "Tawa Chicken",
    description: "Succulent chicken pieces with caramelized onions and peppers",
    price: "450.00",
    category: "Tawa Special",
    isChefSpecial: true,
  },
  {
    name: "Tawa Paneer",
    description: "Fresh cottage cheese cooked with aromatic spices",
    price: "380.00",
    category: "Tawa Special",
    isChefSpecial: false,
  },
  {
    name: "Tawa Fish",
    description: "Fresh fish fillet grilled to perfection",
    price: "520.00",
    category: "Tawa Special",
    isChefSpecial: true,
  },
  
  // Mutton
  {
    name: "Mutton Rogan Josh",
    description: "Tender mutton in rich aromatic gravy",
    price: "580.00",
    category: "Mutton",
    isChefSpecial: true,
  },
  {
    name: "Mutton Korma",
    description: "Creamy mutton curry with cashew paste",
    price: "550.00",
    category: "Mutton",
    isChefSpecial: false,
  },
  {
    name: "Mutton Keema",
    description: "Minced mutton with peas and spices",
    price: "480.00",
    category: "Mutton",
    isChefSpecial: false,
  },
  
  // Dal
  {
    name: "Dal Makhani",
    description: "Black lentils cooked overnight with butter and cream",
    price: "280.00",
    category: "Dal",
    isChefSpecial: true,
  },
  {
    name: "Dal Tadka",
    description: "Yellow lentils tempered with cumin and garlic",
    price: "240.00",
    category: "Dal",
    isChefSpecial: false,
  },
  {
    name: "Dal Fry",
    description: "Mixed lentils with onions and tomatoes",
    price: "220.00",
    category: "Dal",
    isChefSpecial: false,
  },
  
  // Rice (Non-Veg)
  {
    name: "Chicken Biryani",
    description: "Fragrant basmati rice with tender chicken",
    price: "420.00",
    category: "Rice (Non-Veg)",
    isChefSpecial: true,
  },
  {
    name: "Mutton Biryani",
    description: "Premium basmati rice with succulent mutton",
    price: "520.00",
    category: "Rice (Non-Veg)",
    isChefSpecial: true,
  },
  {
    name: "Egg Biryani",
    description: "Aromatic rice with perfectly boiled eggs",
    price: "280.00",
    category: "Rice (Non-Veg)",
    isChefSpecial: false,
  },
  
  // Rice (Veg)
  {
    name: "Vegetable Biryani",
    description: "Mixed vegetables with fragrant basmati rice",
    price: "320.00",
    category: "Rice (Veg)",
    isChefSpecial: false,
  },
  {
    name: "Jeera Rice",
    description: "Basmati rice tempered with cumin",
    price: "180.00",
    category: "Rice (Veg)",
    isChefSpecial: false,
  },
  {
    name: "Vegetable Pulao",
    description: "Mildly spiced rice with garden fresh vegetables",
    price: "240.00",
    category: "Rice (Veg)",
    isChefSpecial: false,
  },
  
  // Indian Bread
  {
    name: "Butter Naan",
    description: "Soft leavened bread brushed with butter",
    price: "60.00",
    category: "Indian Bread",
    isChefSpecial: false,
  },
  {
    name: "Garlic Naan",
    description: "Naan topped with fresh garlic and cilantro",
    price: "80.00",
    category: "Indian Bread",
    isChefSpecial: true,
  },
  {
    name: "Tandoori Roti",
    description: "Whole wheat bread from the tandoor",
    price: "40.00",
    category: "Indian Bread",
    isChefSpecial: false,
  },
];

async function seed() {
  console.log("Seeding database...");
  
  // Check if menu items already exist
  const existing = await db.select().from(menuItems);
  
  if (existing.length > 0) {
    console.log("Database already seeded. Skipping...");
    return;
  }
  
  await db.insert(menuItems).values(menuData);
  
  console.log(`Seeded ${menuData.length} menu items`);
}

seed()
  .then(() => {
    console.log("Seeding complete!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Error seeding database:", error);
    process.exit(1);
  });
