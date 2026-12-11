import { useState } from "react"

function ColorSwitcher({ children }) {
    const [background, setBackground] = useState(false);

    function handleChangeColor() {
        setBackground(!background)
    }

    return (
        <div className={background ? "container" : "container red"}>
            <button onClick={handleChangeColor}>
                поменять фон
            </button>
            {children}
        </div>
    )
}

export default ColorSwitcher