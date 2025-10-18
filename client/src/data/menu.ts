import { MenuCategory } from "@shared/schema";

// This file now only contains the category structure
// Menu items are fetched from the database via API

export const menuCategoryIds = [
  "Tawa Special",
  "Mutton",
  "Dal",
  "Rice (Non-Veg)",
  "Rice (Veg)",
  "Indian Bread",
];

export const menuCategoryNames: Record<string, string> = {
  "Tawa Special": "Tawa Special",
  "Mutton": "Mutton Delicacies",
  "Dal": "Dal",
  "Rice (Non-Veg)": "Rice (Non-Veg)",
  "Rice (Veg)": "Rice (Veg)",
  "Indian Bread": "Indian Bread",
};
