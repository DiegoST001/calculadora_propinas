import type { MenuItem, OrderItem } from "../types"
import { formatCurrency } from "../helpers/index"

type OrderContentProps ={
    item: OrderItem
    rmOrder: (id:MenuItem['id']) => void
}
export default function OrderContent({item, rmOrder}: OrderContentProps){

    const { id, name, price,  quantity} = item;

    return(
        <div className="flex justify-between items-center pr-4 pl-4 border-t border-gray-500 py-5 last-of-type:border-b">
            <div>
                <h2 className="text-lg">{name} - {formatCurrency(price)}</h2>
                <h2 className="font-black">Cantidad: {quantity} - {formatCurrency(price * quantity)}</h2>
            </div>

            <button
                onClick={()=>rmOrder(id)}
                className="bg-red-500 h-8 w-8 rounded-full text-white font-black grid place-items-center hover:bg-red-600 duration-200 cursor-pointer">
                x
            </button>
        </div>
    )
}