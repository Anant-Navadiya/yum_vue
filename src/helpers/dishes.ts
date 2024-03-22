// icons category
import burger1IconCategoryImg from '@/assets/images/icons/category/burger-1.svg'
import cupIconCategoryImg from '@/assets/images/icons/category/cup.svg'
import dessertIconCategoryImg from '@/assets/images/icons/category/dessert.svg'
import noodlesIconCategoryImg from '@/assets/images/icons/category/noodles.svg'
import pizzaIconCategoryImg from '@/assets/images/icons/category/pizza.svg'
import skewerIconCategoryImg from '@/assets/images/icons/category/skewer.svg'
import tacoIconCategoryImg from '@/assets/images/icons/category/taco.svg'

// dishes
import burgerImg from '@/assets/images/dishes/burger.png'
import butterCookiesImg from '@/assets/images/dishes/butter-cookies.png'
import chickpeaHummusImg from '@/assets/images/dishes/chickpea-hummus.png'
import hotChocolateImg from '@/assets/images/dishes/hot-chocolate.png'
import noodlesImg from '@/assets/images/dishes/noodles.png'
import pizzaImg from '@/assets/images/dishes/pizza.png'
import redVelvetPastryImg from '@/assets/images/dishes/red-velvet-pastry.png'
import spaghettiImg from '@/assets/images/dishes/spaghetti.png'
import steamedDumplingImg from '@/assets/images/dishes/steamed-dumpling.png'
import vegRiceImg from '@/assets/images/dishes/veg-rice.png'

import type {CategoryType, DishType, UpcomingMenuItemType} from "@/types/food";
import redVelvetPastry from "@/assets/images/dishes/red-velvet-pastry.png";
import burritoBowl from "@/assets/images/dishes/burrito-bowl.png";
import burger from "@/assets/images/dishes/burger.png";
import butterCookies from "@/assets/images/dishes/butter-cookies.png";
import hotChocolate from "@/assets/images/dishes/hot-chocolate.png";
import {
    appetizerBanner1Img,
    appetizerBanner2Img,
    appetizerBanner3Img,
    appetizerBanner4Img,
    burgerBanner1Img,
    burgerBanner2Img,
    burgerBanner3Img,
    burgerBanner4Img,
    cakeBanner1Img,
    cakeBanner2Img,
    cakeBanner3Img,
    cakeBanner4Img,
    coffeeBanner1Img,
    coffeeBanner2Img,
    coffeeBanner3Img,
    coffeeBanner4Img,
    noodlesBanner1Img,
    noodlesBanner2Img,
    pizzaBanner1Img,
    pizzaBanner2Img,
    pizzaBanner3Img,
    pizzaBanner4Img,
    wrapsBanner1Img,
    wrapsBanner2Img,
    wrapsBanner3Img,
    wrapsBanner4Img
} from './images'

export const categoriesData: CategoryType[] = [
    {
        id: 1,
        name: 'Coffee',
        image: cupIconCategoryImg,
    },
    {
        id: 2,
        name: 'Burger',
        image: burger1IconCategoryImg,
    },
    {
        id: 3,
        name: 'Noodles',
        image: noodlesIconCategoryImg,
    },
    {
        id: 4,
        name: 'Pizza',
        image: pizzaIconCategoryImg,
    },
    {
        id: 5,
        name: 'Wrap',
        image: tacoIconCategoryImg,
    },
    {
        id: 6,
        name: 'Appetizers',
        image: skewerIconCategoryImg,
    },
    {
        id: 7,
        name: 'Dessert',
        image: dessertIconCategoryImg,
    },
]

export const dishesData: DishType[] = ([
        {
            id: 1001,
            categoryId: 4,
            restaurantId: 901,
            name: 'Italian Pizza',
            images: [pizzaImg],
            price: 79,
            category: {
                id: 4,
                name: 'Pizza',
                image: pizzaIconCategoryImg,
            },
            type: 'non-veg',
            tags: ['Pizza', 'Hot & Spicy', 'Meal', 'Bread'],
            quantity: 16,
            review: {
                count: 231,
                stars: 5,
            },
            sale: {
                discount: 50,
                type: 'percent',
            },
            isPopular: true,
        },
        {
            id: 1002,
            categoryId: 2,
            restaurantId: 902,
            name: 'Veg Burger',
            price: 488,
            category: {
                id: 2,
                name: 'Burger',
                image: burger1IconCategoryImg,
            },
            images: [burgerImg],
            type: 'veg',
            tags: ['Burger', 'Meal', 'Bread'],
            quantity: 20,
            review: {
                count: 523,
                stars: 5,
            },
            sale: {
                discount: 5,
                type: 'amount',
            },
            isPopular: true,
        },
        {
            id: 1003,
            categoryId: 3,
            restaurantId: 903,
            name: 'Spaghetti',
            price: 23,
            category: {
                id: 3,
                name: 'Noodles',
                image: noodlesIconCategoryImg,
            },
            images: [noodlesImg],
            type: 'veg',
            tags: ['Noodles', 'Hot & Spicy', 'Meal'],
            quantity: 10,
            review: {
                count: 6667,
                stars: 5,
            },
            isPopular: true,
        },
        {
            id: 1004,
            categoryId: 7,
            restaurantId: 904,
            name: 'Red Velvet Cake',
            price: 350,
            category: {
                id: 7,
                name: 'Dessert',
                image: dessertIconCategoryImg,
            },
            images: [redVelvetPastryImg],
            type: 'veg',
            tags: ['Sweeties', 'Finishers', 'Dessert'],
            quantity: 230,
            review: {
                count: 6667,
                stars: 4,
            },
            sale: {
                discount: 12,
                type: 'amount',
            },
            isPopular: true,
        },
        {
            id: 1005,
            categoryId: 6,
            restaurantId: 905,
            name: 'Mix Salad',
            price: 645.2,
            category: {
                id: 6,
                name: 'Appetizers',
                image: skewerIconCategoryImg,
            },
            images: [spaghettiImg],
            type: 'non-veg',
            tags: ['Meal', 'Hot & Spicy'],
            quantity: 0,
            review: {
                count: 4325,
                stars: 4,
            },
        },
        {
            id: 1006,
            categoryId: 1,
            restaurantId: 906,
            name: 'Espresso Coffee',
            price: 419.45,
            category: {
                id: 1,
                name: 'Coffee',
                image: cupIconCategoryImg,
            },
            images: [hotChocolateImg],
            type: 'veg',
            tags: ['Beverages', 'Coffee'],
            quantity: 23,
            review: {
                count: 1055,
                stars: 3,
            },
        },
        {
            id: 1007,
            categoryId: 6,
            restaurantId: 907,
            name: 'Steamed Dumplings',
            price: 58.5,
            category: {
                id: 6,
                name: 'Appetizers',
                image: skewerIconCategoryImg,
            },
            images: [steamedDumplingImg],
            type: 'veg',
            tags: ['Meal'],
            quantity: 34,
            review: {
                count: 1221,
                stars: 3,
            },
        },
        {
            id: 1008,
            categoryId: 6,
            restaurantId: 908,
            name: 'Gujarati Thali',
            price: 58.5,
            category: {
                id: 6,
                name: 'Appetizers',
                image: skewerIconCategoryImg,
            },
            images: [vegRiceImg],
            type: 'veg',
            tags: ['Meal'],
            quantity: 34,
            review: {
                count: 1221,
                stars: 4,
            },
            sale: {
                discount: 40,
                type: 'percent',
            },
        },
        {
            id: 1009,
            categoryId: 6,
            restaurantId: 901,
            name: 'Chickenpea Hummus',
            price: 58.5,
            category: {
                id: 6,
                name: 'Appetizers',
                image: skewerIconCategoryImg,
            },
            images: [chickpeaHummusImg],
            type: 'eggetarian',
            tags: ['Meal'],
            quantity: 34,
            review: {
                count: 1221,
                stars: 3,
            },
        },
        {
            id: 1010,
            categoryId: 7,
            restaurantId: 902,
            name: 'Butter Cookies',
            price: 665,
            category: {
                id: 7,
                name: 'Dessert',
                image: dessertIconCategoryImg,
            },
            images: [butterCookiesImg],
            type: 'veg',
            tags: ['Sweeties', 'Finishers', 'Dessert'],
            quantity: 209,
            review: {
                count: 223,
                stars: 5,
            },
        },
    ] as DishType[]
).map((dish) => {
    return {
        ...dish,
        category: categoriesData[dish.categoryId - 1],
    }
})

export const specialMenuData: DishType[] = (
    [
        {
            id: 101,
            categoryId: 1,
            name: 'Cappuccino',
            price: 419.45,
            images: [coffeeBanner1Img],
            type: 'veg',
            tags: ['Beverages', 'Coffee'],
            quantity: 23,
            review: {
                count: 1055,
                stars: 5,
            },
        },
        {
            id: 102,
            categoryId: 1,
            name: 'Espresso Coffee',
            price: 40.14,
            images: [coffeeBanner2Img],
            type: 'veg',
            tags: ['Beverages', 'Coffee'],
            quantity: 34,
            review: {
                count: 680,
                stars: 5,
            },
            isPopular: true,
        },
        {
            id: 103,
            categoryId: 1,
            name: 'Iced Cold Coffee',
            price: 49.75,
            images: [coffeeBanner3Img],
            type: 'veg',
            tags: ['Beverages', 'Coffee'],
            quantity: 0,
            review: {
                count: 2394,
                stars: 4.5,
            },
        },
        {
            id: 104,
            categoryId: 1,
            name: 'Flat White',
            price: 14.99,
            images: [coffeeBanner4Img],
            type: 'veg',
            tags: ['Beverages', 'Coffee'],
            quantity: 230,
            review: {
                count: 588,
                stars: 5,
            },
        },
        {
            id: 105,
            categoryId: 2,
            name: 'Cheese Burger',
            price: 23,
            images: [burgerBanner1Img],
            type: 'veg',
            tags: ['Burger', 'Bread'],
            quantity: 390,
            review: {
                count: 650,
                stars: 5,
            },
        },
        {
            id: 106,
            categoryId: 2,
            name: 'Fried Egg Burger',
            price: 39.75,
            images: [burgerBanner2Img],
            type: 'eggetarian',
            tags: ['Burger', 'Bread'],
            quantity: 209,
            review: {
                count: 129,
                stars: 5,
            },
        },
        {
            id: 107,
            categoryId: 2,
            name: 'Meat Burger',
            price: 488,
            images: [burgerBanner3Img],
            type: 'non-veg',
            tags: ['Burger', 'Meal', 'Bread'],
            quantity: 20,
            review: {
                count: 523,
                stars: 5,
            },
        },
        {
            id: 108,
            categoryId: 2,
            name: 'Gourmet cheeseburger',
            price: 549,
            images: [burgerBanner4Img],
            type: 'non-veg',
            tags: ['Burger', 'Meal', 'Hot & Spicy', 'Bread'],
            quantity: 14,
            review: {
                count: 241,
                stars: 5,
            },
            isPopular: true,
        },
        {
            id: 109,
            categoryId: 3,
            name: 'Asian Noodles',
            price: 119,
            images: [noodlesBanner1Img],
            type: 'veg',
            tags: ['Noodles', 'Hot & Spicy', 'Meal'],
            quantity: 45,
            review: {
                count: 4325,
                stars: 5,
            },
            isPopular: true,
        },
        {
            id: 110,
            categoryId: 3,
            name: 'Spaghetti',
            price: 23,
            images: [noodlesBanner2Img],
            type: 'veg',
            tags: ['Noodles', 'Hot & Spicy', 'Meal'],
            quantity: 10,
            review: {
                count: 6667,
                stars: 4.5,
            },
        },
        {
            id: 111,
            categoryId: 3,
            name: 'Veg Noodles',
            price: 108,
            images: [noodlesBanner1Img],
            type: 'veg',
            tags: ['Noodles', 'Meal'],
            quantity: 70,
            review: {
                count: 23,
                stars: 5,
            },
        },
        {
            id: 112,
            categoryId: 3,
            name: 'Italian Noodle Pasta',
            price: 223,
            images: [noodlesBanner2Img],
            type: 'veg',
            tags: ['Noodles', 'Hot & Spicy', 'Meal'],
            quantity: 67,
            review: {
                count: 223,
                stars: 5,
            },
        },
        {
            id: 113,
            categoryId: 4,
            name: 'Italian Pizza',
            price: 79,
            images: [pizzaBanner1Img],
            type: 'non-veg',
            tags: ['Pizza', 'Hot & Spicy', 'Meal', 'Bread'],
            quantity: 16,
            review: {
                count: 231,
                stars: 4.5,
            },
        },
        {
            id: 114,
            categoryId: 4,
            name: 'Margarita Pizza',
            price: 14,
            images: [pizzaBanner2Img],
            type: 'veg',
            tags: ['Pizza', 'Hot & Spicy', 'Meal', 'Bread'],
            quantity: 4,
            review: {
                count: 12,
                stars: 4,
            },
        },
        {
            id: 115,
            categoryId: 4,
            name: 'Vegetarian Pizza',
            price: 25,
            images: [pizzaBanner3Img],
            type: 'veg',
            tags: ['Pizza', 'Meal', 'Bread'],
            quantity: 12,
            review: {
                count: 188,
                stars: 5,
            },
        },
        {
            id: 116,
            categoryId: 4,
            name: 'Turkish Pizza',
            price: 16,
            images: [pizzaBanner4Img],
            type: 'veg',
            tags: ['Pizza', 'Hot & Spicy', 'Meal', 'Bread'],
            quantity: 23,
            review: {
                count: 19,
                stars: 4,
            },
            isPopular: true,
        },
        {
            id: 117,
            categoryId: 5,
            name: 'Asian wraps',
            price: 229,
            images: [wrapsBanner1Img],
            type: 'veg',
            tags: ['Wraps', 'Hot & Spicy'],
            quantity: 404,
            review: {
                count: 99,
                stars: 4.5,
            },
        },
        {
            id: 118,
            categoryId: 5,
            name: 'Meat wraps',
            price: 59,
            images: [wrapsBanner2Img],
            type: 'non-veg',
            tags: ['Wraps', 'Hot & Spicy', 'Meal'],
            quantity: 230,
            review: {
                count: 322,
                stars: 4.5,
            },
        },
        {
            id: 119,
            categoryId: 5,
            name: 'Frankie',
            price: 349,
            images: [wrapsBanner3Img],
            type: 'veg',
            tags: ['Wraps', 'Hot & Spicy'],
            quantity: 120,
            review: {
                count: 228,
                stars: 4.5,
            },
            isPopular: true,
        },
        {
            id: 120,
            categoryId: 5,
            name: 'Burrito wraps Pasta',
            price: 10.99,
            images: [wrapsBanner4Img],
            type: 'veg',
            tags: ['Wraps', 'Hot & Spicy', 'Meal'],
            quantity: 40,
            review: {
                count: 2134,
                stars: 5,
            },
        },
        {
            id: 121,
            categoryId: 6,
            name: 'Veg Salad',
            price: 58.5,
            images: [appetizerBanner1Img],
            type: 'veg',
            tags: ['Meal'],
            quantity: 34,
            review: {
                count: 1221,
                stars: 3,
            },
        },
        {
            id: 122,
            categoryId: 6,
            name: 'Chicken Skewers',
            price: 485.32,
            images: [appetizerBanner2Img],
            type: 'non-veg',
            tags: ['Meal', 'Hot & Spicy'],
            quantity: 23,
            review: {
                count: 523,
                stars: 5,
            },
        },
        {
            id: 123,
            categoryId: 6,
            name: 'Nachos Salsa Dip',
            price: 358,
            images: [appetizerBanner3Img],
            type: 'veg',
            tags: ['Meal', 'Hot & Spicy'],
            quantity: 34,
            review: {
                count: 241,
                stars: 5,
            },
        },
        {
            id: 124,
            categoryId: 6,
            name: 'Paneer tikka Skewers',
            price: 645.2,
            images: [appetizerBanner4Img],
            type: 'non-veg',
            tags: ['Meal', 'Hot & Spicy'],
            quantity: 0,
            review: {
                count: 4325,
                stars: 5,
            },
            isPopular: true,
        },
        {
            id: 125,
            categoryId: 7,
            name: 'Brownie Cake',
            price: 350,
            images: [cakeBanner1Img],
            type: 'veg',
            tags: ['Sweeties', 'Finishers', 'Dessert'],
            quantity: 230,
            review: {
                count: 6667,
                stars: 4.5,
            },
        },
        {
            id: 126,
            categoryId: 7,
            name: 'Berry Cheesecake',
            price: 420.8,
            images: [cakeBanner2Img],
            type: 'veg',
            tags: ['Finishers', 'Dessert'],
            quantity: 390,
            review: {
                count: 23,
                stars: 5,
            },
        },
        {
            id: 127,
            categoryId: 7,
            name: 'Chocolate Donuts',
            price: 665,
            images: [cakeBanner3Img],
            type: 'veg',
            tags: ['Sweeties', 'Finishers', 'Dessert'],
            quantity: 209,
            review: {
                count: 223,
                stars: 5,
            },
            isPopular: true,
        },
        {
            id: 128,
            categoryId: 7,
            name: 'Carrot Cake',
            price: 509,
            images: [cakeBanner4Img],
            type: 'veg',
            tags: ['Finishers', 'Dessert'],
            quantity: 20,
            review: {
                count: 231,
                stars: 4.5,
            },
        },
    ] as DishType[]
).map((dish) => {
    return {
        ...dish,
        category: categoriesData[dish.categoryId - 1],
    }
})

export const upComingMenuData: UpcomingMenuItemType[] = [
    {
        image: redVelvetPastry,
        title: 'Red Velvet Pastry',
        description: 'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi'
    },
    {
        image: burritoBowl,
        title: 'Burrito Bowl',
        description: 'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi'
    },
    {
        image: burger,
        title: 'Burger',
        description: 'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi'
    },
    {
        image: butterCookies,
        title: 'Butter Cookies',
        description: 'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi'
    },
    {
        image: hotChocolate,
        title: 'Hot Chocolate',
        description: 'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi'
    },
];

export const dishTags = [
    "Pizza",
    "Burger",
    "Cake",
    "Desserts",
    "Coffee & Tea",
    "Juices",
    "Italian Food",
    "Beverages",
    "Noodles",
    "Momos",
    "Sandwich",
    "Frankie",
];