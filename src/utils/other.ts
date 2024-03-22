import {orderHistoryData} from "@/helpers/orders";
import {dishesData} from "@/helpers/dishes";

export const orderRows = orderHistoryData.map((order) => {
    return {
        ...order,
        dish: dishesData.find((dish) => dish.id == order.dishId),
    }
})