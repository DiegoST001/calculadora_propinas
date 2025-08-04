import type { MenuItem } from "../types"

type ConsumoProps = {
    item: MenuItem,
    addItem: (item:MenuItem) => void
}

export default function MenuItem({item, addItem} : ConsumoProps) {

    const { name, price} = item

    return (
        <button 
            className="border border-emerald-600 w-[90%] hover:scale-105 duration-200 cursor-pointer rounded-md p-2"
            onClick={() => addItem(item)}    
        >
            <h2>{name}</h2>
            <h2>{price}</h2>
        </button>
    )
}