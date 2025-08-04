import { useMemo } from "react"
import type { OrderItem } from "../types"
import { formatCurrency } from "../helpers"

type orderTotalProps = {
	order: OrderItem[],
	tip: number,
    placeHolder: () => void
}
export default function OrderTotal({order, tip, placeHolder}:orderTotalProps){

    const subTotalAmount = useMemo(() => order.reduce((total, item) => total + (item.quantity * item.price), 0) , [order])

    const tipAmount = useMemo(() => subTotalAmount * tip, [subTotalAmount, tip]);

    const totalAmount = useMemo(() => subTotalAmount + tipAmount, [subTotalAmount, tipAmount]);

	return(
		<>
			<div className="space-y-3">
                <h1 className="font-black text-2xl">Totales y propina</h1>
                <p>Subtotal a pagar: {' '}
                    <span className="font-bold">{formatCurrency(subTotalAmount)}</span>
                </p>
                <p>Propina: {' '}
                    <span className="font-bold">{formatCurrency(tipAmount)}</span>
                </p>
                <p>Total a pagar: {' '}
                    <span className="font-bold">{formatCurrency(totalAmount)}</span>
                </p>
			</div>
            <button 
                disabled={totalAmount === 0}
                className="bg-emerald-600 text-white p-2 rounded-md w-[95%] mx-auto cursor-pointer hover:scale-105 duration-200 disabled:opacity-10"
                onClick={placeHolder}
            >Guardar Orden</button>
		</>
	)
}