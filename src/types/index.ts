export type MenuItem = {
    id: number;
    name: string;
    price: number;
    // current: string;
}
export type OrderItem = MenuItem & {
    quantity: number;
}
/*
        const orderItemExist = order.find(orderItem => orderItem.id === item.id);
        if(orderItemExist){
            const updateOrder = order.map(orderItem => 
                orderItem.id === item.id 
                    ?{...orderItem, quantity: orderItem.quantity +1}
                    :orderItem
            );
            setOrder(updateOrder);
        }else{
            setOrder([...order, {...item, quantity: 1}]);
        } */     