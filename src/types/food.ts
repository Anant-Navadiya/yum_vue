export type IdType = number

export type CategoryType = {
    id: IdType
    name: string
    image: string
}

export type ReviewType = {
    count: number
    stars: number
}

export type SaleType = {
    endsOn: Date
} & (
    | {
    type: 'percent'
    discount: number
}
    | {
    type: 'amount'
    discount: number
})

export type DishType = {
    id: IdType
    categoryId: CategoryType['id']
    restaurantId: RestaurantType['id']
    category: CategoryType
    restaurant?: RestaurantType
    name: string
    images: string[]
    tags: string[]
    sale?: SaleType
    isPopular?: boolean
    isNew?: boolean
    price: number
    review: ReviewType
    quantity: number
    type: 'veg' | 'non-veg' | 'eggetarian',
}


export type UserType = {
    id: IdType
    name: string
    photo: string
    contactNo: number
    email: string
    location: string
    orderTotal: number
    orders: number
    joiningDate: string
    joiningTime: string
    status: 'active' | 'blocked'
}

export type CustomerType = UserType

export type SellerType = UserType

export type RestaurantType = {
    id: IdType
    sellerId: SellerType['id']
    seller?: SellerType
    name: string
    logo: string
    categories: CategoryType['id'][]
    totalDishes: number
    totalSales: number
    address: string
    email: string
    contactNo: number
}

export type UpcomingMenuItemType = {
    image: string;
    title: string;
    description: string;
}
