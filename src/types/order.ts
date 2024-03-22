import type {Icon} from "lucide-vue-next";
import pizza from "@/assets/images/dishes/small/pizza.png";


export type OrderStatusType = 'refund'|'paid'|'cancel';

export type OrderHistoryType =  {
    date: string,
    orderId: number,
    menu: {
        image: string,
        name: string,
        rating: number,
        totalReview: number
    },
    amount: number,
    status: OrderStatusType
}


export type OrderStatType = {

    icon: Icon | any;
    iconColor: string;
    title: string;
    number: number;
    prefix?: string;
    postfix?: string;
}
