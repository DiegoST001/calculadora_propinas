const tipeOptions = [
    {
        id: 'tip-10',
        value: .10,
        label: '10%'
    },
    {
        id: 'tip-20',
        value: .20,
        label: '20%'
    },
    {
        id: 'tip-50',
        value: .50,
        label: '50%'
    },
]
type TipeProcentageFormProps = {
    setTip: React.Dispatch<React.SetStateAction<number>>,
    tip: number
}

export default function TipeProcentageForm({setTip, tip}: TipeProcentageFormProps) {


    return(
        <>
        <h1 className="font-black text-2xl">Selecciona la propina</h1>
        <form>
            {
                tipeOptions.map((item) => (
                    <div key={item.id} className="flex items-center gap-4">
                        <label htmlFor={item.id}>{item.label}</label>
                        <input type="radio" id={item.id} name="tip" value={item.value} onChange={(e) => setTip(Number(e.target.value))} checked={item.value === tip}/>
                    </div>
                ))
            }
        </form>

        </>
    )
}