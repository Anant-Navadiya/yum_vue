import type {CategoryType, RestaurantType} from "@/types/food";
import type {DishType, IdType} from "@/types/food";

export type FilterState = {
    categories: Array<CategoryType['id']>
    restaurants: Array<RestaurantType['id']>
    search: string | undefined
    minPrice: number | undefined
    maxPrice: number | undefined
    rating: number | undefined
    updateCategory: (categoryId: CategoryType['id']) => void
    updateRestaurant: (restaurantId: RestaurantType['id']) => void
    updateSearch: (search: string) => void
    updateMinPrice: (minPrice: number) => void
    updateMaxPrice: (maxPrice: number) => void
    updateRating: (rating: number) => void
}

export type CartType = {
    id: IdType
    dishId: IdType
    dish?: DishType
    quantity: number
}

export type WishlistType = DishType

export type CalculatedOrder = {
    total: number
    totalDiscount: number
    tax: number
    orderTotal: number
}

export type ShoppingState = {
    cartItems: CartType[]
    wishlists: WishlistType[]
    toggleToWishlist: (dish: DishType) => void
    isInWishlist: (dish: DishType) => boolean
    isInCart: (dish: DishType) => boolean
    updateQuantity: (dish: DishType, quantity: number) => void,
    getCalculatedOrder: () => CalculatedOrder
    getCartItemById: (dishId: DishType) => CartType | undefined
}
