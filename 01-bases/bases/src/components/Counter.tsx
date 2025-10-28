import useCounter from "../hooks/useCounter"

const Counter = () => {

    const { count, increaseBy } = useCounter();
    return (
        <>
            <h3 className="text-2">Contador: <small className="font-bold">{count}</small></h3>
            <div>
                <button className="p-2 bg-blue-600 rounded-xl w-10 m-2 text-white hover:bg-blue-700"
                    onClick={() => increaseBy(1)}>+1</button>
                <button className="p-2 bg-blue-600 rounded-xl w-10 m-2 text-white hover:bg-blue-700"
                    onClick={() => increaseBy(-1)}>-1</button>
            </div>
        </>
    )
}

export default Counter
