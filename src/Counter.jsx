import { useState } from "react";

function Counter() {
    const [num, setNum] = useState(0)

    function handlePlusBtn() {
        setNum(num + 1)
    }

    function handleMinusBtn() {
        setNum(num - 1)
    }

    return (
        <>
            <button onClick={handleMinusBtn}>
                Minus
            </button>
            <button onClick={handlePlusBtn}>
                Plus
            </button>
            <h1>{num}</h1>
        </>
    )
}

export default Counter