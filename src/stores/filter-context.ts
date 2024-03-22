import {defineStore} from "pinia";

import {ref} from "vue";
import {useUrlSearchParams, useBrowserLocation} from '@vueuse/core'

import type {FilterState} from "@/types/state";
import type {CategoryType, RestaurantType} from "@/types/food";
import router from "@/router";


const searchParams = useUrlSearchParams('history')
const location = useBrowserLocation()


const INIT_FILTER_STATE: FilterState = {
    categories: searchParams.categories ? (searchParams.categories as string)?.split(',').map((id: string) => Number(id)) : [],
    restaurants: searchParams.restaurants ? (searchParams.restaurants as string).split(',').map((id: string) => Number(id)) : [],
    search: searchParams.search ? (searchParams.search as string) : undefined,
    minPrice: searchParams.minPrice ? Number(searchParams.minPrice) : undefined,
    maxPrice: searchParams.maxPrice ? Number(searchParams.maxPrice) : undefined,
    rating: searchParams.rating ? Number(searchParams.rating) : undefined,
    updateCategory: () => {
    },
    updateRestaurant: () => {
    },
    updateSearch: () => {
    },
    updateMinPrice: () => {
    },
    updateMaxPrice: () => {
    },
    updateRating: () => {
    },
}

const addQueryToUrl = (value: object) => {
    router.replace({
        query: {
            ...router.currentRoute.value.query,
            ...value
        }
    })
}


export const useFilterContext = defineStore('filter_context_store', () => {

    const state = ref<FilterState>(INIT_FILTER_STATE)


    const updateState = (changes: Partial<FilterState>): void => {
        state.value = {...state.value, ...changes}
        updateRoute()
    }

    const updateCategory = (categoryId: CategoryType['id']) => {
        const categories = state.value.categories
        if (!categories.length || !categories.includes(categoryId)) {
            categories.push(categoryId)
            updateState({categories})
        } else if (categories.includes(categoryId)) {
            updateState({categories: categories.filter((id: CategoryType['id']) => id != categoryId)})
        }
    }

    const updateRestaurant = (restaurantId: RestaurantType['id']) => {
        const restaurants = state.value.restaurants
        if (!restaurants.length || !restaurants.includes(restaurantId)) {
            restaurants.push(restaurantId)
            updateState({restaurants})
        } else if (restaurants.includes(restaurantId)) {
            updateState({restaurants: restaurants.filter((id: RestaurantType['id']) => id != restaurantId)})
        }
    }

    const updateSearch = (search: string) => updateState({search})

    const updateMinPrice = (minPrice: number) => updateState({minPrice})

    const updateMaxPrice = (maxPrice: number) => updateState({maxPrice})

    const updateRating = (rating: number) => updateState({rating})

    const updateRoute = () => {
        if (!(!state.value.categories || !state.value.categories.length)) {
            const categories = state.value.categories?.join(',')
            addQueryToUrl({'categories': categories})
        }
        if (!(!state.value.restaurants || !state.value.restaurants.length)) {
            const restaurants = state.value.restaurants?.join(',')
            addQueryToUrl({'restaurants': restaurants})
        }
        if (state.value.minPrice) {
            const minPrice = state.value.minPrice.toString()
            addQueryToUrl({'minPrice': minPrice})
        }
        if (state.value.maxPrice) {
            const maxPrice = state.value.maxPrice.toString()
            addQueryToUrl({'maxPrice': maxPrice})
        }
        if (state.value.rating) {
            const rating = state.value.rating.toString()
            addQueryToUrl({'rating': rating})
        }
        if (state.value.search && state.value.search.length != 0) {
            const search = state.value.search
            addQueryToUrl({'search': search})
        }
    }

    return {
        state, updateCategory, updateRestaurant, updateSearch, updateMinPrice, updateMaxPrice, updateRating
    }
})

