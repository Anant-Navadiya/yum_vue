import {defineStore} from "pinia";
import {useLocalStorage} from "@vueuse/core";
import type {CartType, ShoppingState, WishlistType} from "@/types/state";
import type {DishType} from "@/types/food";
import {calculateDiscount} from "@/helpers/product";

const INIT_STATE: ShoppingState = {
    cartItems: [], wishlists: [], toggleToWishlist: () => {
    }, isInWishlist: () => false, isInCart: () => false, updateQuantity: () => {
    }, getCalculatedOrder: () => {
        return {
            orderTotal: 0, tax: 0, total: 0, totalDiscount: 0,
        }
    }, getCartItemById: () => undefined,
}

export const useShoppingContext = defineStore('context_store', () => {
    const state = useLocalStorage<ShoppingState>('__Yum_Next_Session__', INIT_STATE);

    const getCalculatedOrder = () => {
        let cartTotal = 0,
            cartDiscount = 0

        state.value.cartItems.forEach((cart) => {
            cartDiscount += calculateDiscount(cart.dish!) * cart.quantity
            cartTotal += cart.dish!.price * cart.quantity
        })

        const cartAmount = cartTotal - cartDiscount
        const tax = cartAmount * 0.18

        return {
            total: cartTotal,
            totalDiscount: cartDiscount,
            tax: tax,
            orderTotal: cartAmount + tax,
        }
    }

    const updateState = (changes: Partial<ShoppingState>): void => {
        state.value = {...state.value, ...changes}
    }

    const updateQuantity = (dish: DishType, qty: number):void => {
        let cartItems = []
        if(qty<0)
            return;
        if(qty==0){
            cartItems = state.value.cartItems.filter((cart: CartType) => cart.dishId != dish.id)
        }else{

            if (isInCart(dish)) {
                cartItems = state.value.cartItems.map((cart: CartType) => {
                    if(cart.dishId == dish.id){
                        return {
                            ...cart,
                            quantity: qty
                        }
                    }
                    return cart;
                })
            }else {
                cartItems = state.value.cartItems;
                cartItems.push({
                    id: state.value.cartItems.length + 1, dish: dish, quantity: qty, dishId: dish.id,
                });
            }
        }
        updateState({cartItems})
    }


    const isInCart = (dish: DishType): boolean => {
        return state.value.cartItems.find((cartItem: CartType) => cartItem?.dishId == dish?.id) != null
    }

    const isInWishlist = (dish: DishType): boolean => {
        return state.value.wishlists.find((wishlistDish: WishlistType) => wishlistDish?.id == dish?.id) != null
    }

    const getCartItemById = (dish: DishType): CartType | undefined => {
        return state.value.cartItems.find((item: CartType) => item.dishId == dish.id)
    }

    const toggleToWishlist = (dish: DishType): void => {
        let wishlists = state.value.wishlists
        if (isInWishlist(dish)) {
            wishlists = wishlists.filter((p: WishlistType) => p.id != dish.id)
        } else {
            wishlists.push(dish)
        }
        updateState({wishlists})
    }

    return {
        state,
        isInCart,
        updateQuantity,
        isInWishlist,
        getCartItemById,
        toggleToWishlist,
        getCalculatedOrder
    }
})
