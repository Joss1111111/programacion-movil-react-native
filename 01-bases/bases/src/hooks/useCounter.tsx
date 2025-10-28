import { useState } from "react"

const useCounter = () => {
    const [count, setCount] = useState<number>(1);
    const increaseBy = (value: number) => {
        setCount(count + value)
    }
    return {
        count,
        increaseBy,
    };
}
export default useCounter
