import type {CategoryType, DishType, RestaurantType} from "@/types/food";
import { sleep } from '@/utils/promise'
import type {FilterState} from "@/types/state";
import {categoriesData, dishesData} from "@/helpers/dishes";
import {calculatedPrice} from "@/helpers/product";
import {orderHistoryData} from "@/helpers/orders";
import type {OrderType} from "@/types/other";
import {restaurantData, sellerData} from "@/helpers/other";


export const getFilteredProducts = (
    filter: Pick<FilterState, 'categories' | 'restaurants' | 'minPrice' | 'maxPrice' | 'rating' | 'search'>
): DishType[] => {
    const products: DishType[] = dishesData
    filter = filter ?? {}
    return products.filter((dish) => {
        return !(
            (filter.categories && !!filter.categories.length && !filter.categories.includes(dish.categoryId)) ||
            (filter.restaurants && !!filter.restaurants.length && !filter.restaurants.includes(dish.restaurantId)) ||
            (filter.minPrice && !(calculatedPrice(dish) >= filter.minPrice)) ||
            (filter.maxPrice && !(calculatedPrice(dish) <= filter.maxPrice)) ||
            (filter.search && !dish.name.toLowerCase().includes(filter.search.toLowerCase())) ||
            (filter.rating && !(dish.review.stars >= filter.rating))
        )
    })
}

export const getAllDishes = async () => {
    // You can fetch your products from your server here
    await sleep(200)
    return dishesData
}

export const getAllCategories = async () => {
    // You can fetch data from your server here
    await sleep(200)
    return categoriesData
}

export const getAllRestaurants = async () => {
    // You can fetch data from your server here
    await sleep(200)
    return restaurantData
}

export const getAllSellers = async () => {
    // You can fetch data from your server here
    await sleep(200)
    return sellerData
}

export const getAllOrders = async () => {
    await sleep(200)
    return orderHistoryData
}

export const getDishById = async (id: DishType['id']) => {
    // You can fetch data from your server here
    await sleep(200)
    const dish = dishesData.find((dish) => dish.id == id)
    return dish
}

export const getCategoryById = async (id: CategoryType['id']) => {
    // You can fetch data from your server here
    await sleep(200)
    return categoriesData.find((category) => category.id == id)
}

export const getRestaurantById = async (id: RestaurantType['id'], options: { dummyDelay: boolean } = { dummyDelay: true }) => {
    // You can fetch data from your server here
    if (options.dummyDelay) {
        await sleep(200)
    }
    return restaurantData.find((restaurant) => restaurant.id == id)
}

export const getSellerById = async (id: RestaurantType['id']) => {
    // You can fetch data from your server here
    await sleep(200)
    return sellerData.find((seller) => seller.id == id)
}

export const getOrderById = async (id: OrderType['id']) => {
    // You can fetch data from your server here
    await sleep(200)
    return orderHistoryData.find((order) => order.id == id)
}

export const getOrderHistoryById = async (id: OrderType['id']) => {
    // You can fetch data from your server here
    await sleep(200)
    return orderHistoryData.find((order) => order.id == id)
}