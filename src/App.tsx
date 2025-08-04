import { useState } from "react"
import MenuItem from "./components/MenuItem"
import { menuItems } from "./data/db"
import { useOrder } from "./hooks/useOrder"
import OrderContent  from "./components/OrderContent"
import OrderTotal from "./components/OrderTotal"
import TipeProcentageForm from "./components/TipeProcentageForm"


function App() {

  const [data] = useState(menuItems)
  //setMenus
  const { order, tip, setTip, addItem, rmOrder, placeHolder } = useOrder()
  return (
    <>
      <h1 className=" text-4xl font-black text-center p-4 border-b-2 border-b-emerald-600 mb-4">Calculadora de propinas y consumo</h1>
      <main className="py-20 gap-2 grid md:grid-cols-2">
        <article className=""> 
          <h2 className=" pl-4 font-black text-4xl">Menu</h2>
          <div className="mt-10 space-y-4 text-center">
            {data.map((item) => (
              <MenuItem 
                key={ item.id }
                item={ item }
                addItem={ addItem }
              />
            ))}
          </div>
        </article>
        <article className="mt-10">
          <h2 className=" pl-4 font-black text-4xl">Consumo</h2>
          <div className="mt-10 space-y-4 ">
            {order.length === 0?
              <p className="text-center">No hay orden</p>
              :(
                <>
                  {order.map(item => (
                    <OrderContent 
                      key={item.id}
                      item={item}
                      rmOrder={rmOrder}
                    />
                  ))}

                  <TipeProcentageForm 
                    setTip={setTip}
                    tip={tip}
                  />

                  <OrderTotal 
                    order={order}
                    tip={tip}
                    placeHolder={placeHolder}
                  />
                </>
              )}

          </div>
        </article>
      </main>
    </>
  )
}

export default App
