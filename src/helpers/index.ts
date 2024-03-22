
export const currentCurrency = "$";


import { pizzaBanner1Img, pizzaBanner2Img, pizzaBanner3Img, pizzaBanner4Img } from "@/helpers/images";


export const pizzaData = [
  {
    id: 113,
    categoriesId: 4,
    name: "Italian Pizza",
    price: 79,
    images: pizzaBanner1Img,
    type: "non-veg",
    tags: ["Pizza", "Hot & Spicy", "Meal", "Bread"],
    quantity: 16,
    review: {
      count: 231,
      stars: 4.5,
    },
  },
  {
    id: 114,
    categoriesId: 4,
    name: "Margarita Pizza",
    price: 14,
    images: pizzaBanner2Img,
    type: "veg",
    tags: ["Pizza", "Hot & Spicy", "Meal", "Bread"],
    quantity: 4,
    review: {
      count: 12,
      stars: 4,
    },
  },
  {
    id: 115,
    categoriesId: 4,
    name: "Vegetarian Pizza",
    price: 25,
    images: pizzaBanner3Img,
    type: "veg",
    tags: ["Pizza", "Meal", "Bread"],
    quantity: 12,
    review: {
      count: 188,
      stars: 5,
    },
  },
  {
    id: 116,
    categoriesId: 4,
    name: "Turkish Pizza",
    price: 16,
    images: pizzaBanner4Img,
    type: "veg",
    tags: ["Pizza", "Hot & Spicy", "Meal", "Bread"],
    quantity: 23,
    review: {
      count: 19,
      stars: 4,
    },
    isPopular: true,
  },
];



