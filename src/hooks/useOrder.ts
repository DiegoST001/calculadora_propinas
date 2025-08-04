import { useState } from "react"
import type { MenuItem, OrderItem } from "../types"

export function useOrder () {
    const [order, setOrder] = useState<OrderItem[]>([])
    const [tip, setTip] = useState<number>(0)

    function addItem(item: MenuItem){
        
        const orderItemExist = order.findIndex(orderItem => orderItem.id === item.id);
        if(orderItemExist >= 0){
            const updateOrder = [...order]
            updateOrder[orderItemExist].quantity++;
            setOrder(updateOrder);
        }else{
            console.log("Agrengando");
            setOrder([...order, {...item, quantity: 1}]);
        }
        
    }

    function rmOrder(id:MenuItem['id']){
        setOrder(order.filter(item => item.id !== id));
    }

    const placeHolder = () => {
        setOrder([]);
        setTip(0);
        alert("Orden guardada correctamente");
    }
    

    console.log(order);
    return{
        order,
        tip,
        setTip,
        addItem,
        rmOrder,
        placeHolder
    }
}