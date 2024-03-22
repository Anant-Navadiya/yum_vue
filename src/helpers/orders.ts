import type { OrderStatType} from "@/types/order";
import {BanknoteIcon, StarIcon, WalletIcon} from "lucide-vue-next";
import type {OrderType} from "@/types/other";

export const orderHistoryData: OrderType[] = [
    {
        date: '12/03/2022',
        id: '#c0e4f7',
        amount: 359.69,
        status: 'refunded',
        dishId: 1001,
    },
    {
        date: '04/25/2023',
        id: '#12939f',
        amount: 350.3,
        status: 'paid',
        dishId: 1002,
    },
    {
        date: '06/20/2023',
        id: '#9f36ca',
        amount: 67.99,
        status: 'cancelled',
        dishId: 1003,
    },
    {
        date: '03/02/2023',
        id: '#a657a0',
        amount: 21.49,
        status: 'paid',
        dishId: 1005,
    },
    {
        date: '05/05/2023',
        id: '#8cd211',
        amount: 463.61,
        status: 'refunded',
        dishId: 1004,
    },
    {
        date: '06/07/2023',
        id: '#5191a8',
        amount: 333.31,
        status: 'refunded',
        dishId: 1006,
    },
    {
        date: '08/23/2023',
        id: '#6af783',
        amount: 391.0,
        status: 'paid',
        dishId: 1007,
    },
    {
        date: '05/02/2023',
        id: '#a6c5aa',
        amount: 150.63,
        status: 'paid',
        dishId: 1008,
    },
    {
        date: '05/22/2023',
        id: '#b07041',
        amount: 24.81,
        status: 'cancelled',
        dishId: 1009,
    },
    {
        date: '04/13/2023',
        id: '#94516a',
        amount: 72.21,
        status: 'paid',
        dishId: 1010,
    },
]

export const orderStatData: OrderStatType[] = [
    {
        icon: BanknoteIcon,
        iconColor: 'primary',
        title: 'Food Delivered',
        number: 23568,
    },
    {
        icon: WalletIcon,
        iconColor: 'yellow-500',
        title: 'Your Balance',
        number: 8904.80,
        prefix: '$',
    },
    {
        icon: StarIcon,
        iconColor: 'green-500',
        title: 'Satisfaction Rating',
        number: 98,
        postfix: '%'
    },
]
