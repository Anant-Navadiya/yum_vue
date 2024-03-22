import {dishesData} from "@/helpers/dishes";
import {calculatedPrice} from "@/helpers/product";

export const usePriceRange = () => {
    const prices = dishesData.map((product) => calculatedPrice(product))
    return {
        minPrice: Math.min(...prices),
        maxPrice: Math.max(...prices),
    }
}