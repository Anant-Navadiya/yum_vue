import type { DishType, IdType } from "@/types/food";
import type { Icon } from "lucide-vue-next";
import type { RouteParamsRaw } from "vue-router";

export type LanguageType = {
    image: string
    name: string
}

export type NotificationItem = {
    id: number
    name: string
    subText: string
    avatar: string
    createdAt: Date
}

export type TestimonialType = {
    id: IdType
    reviewerName: string
    reviewerImage: string
    stars: number
    review: string
}

export type StatusType = 'paid' | 'cancelled' | 'refunded' | 'pending'

export type AnalyticsOverviewCardType = {
    name: string
    amount: number
    change: number
}

export type OrderType = {
    id: string
    date: string
    dishId: DishType['id']
    dish?: DishType
    amount: DishType['price']
    status: StatusType
}

export type AdminDishType = {
    dishId: DishType['id']
    dish?: DishType
    createBy: string
    status: 'draft' | 'published' | 'reviewing'
}

export type TransactionType = {
    asset: string
    type: 'shopping' | 'grocery' | 'restaurant' | 'food'
    date: string
    status: StatusType
    amount: number
}

export type CardType = {
    id: IdType
    cardNo: number
    expiryDate: string
    cardHolderName: string
    provider: string
}

export type DropdownOptionsType = {
    icon: Icon
    name: string;
    route: string;
    params?: RouteParamsRaw;
}

export type UserDropdownType = {
    icon: Icon;
    dropdownOptions: DropdownOptionsType[]
}
