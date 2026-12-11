import { use, useState } from "react"

function TextToggle() {
    const [text, setText] = useState('Первый текст')
    const [flag, setFlag] = useState(false)

    function handleToggleText() {
        setText(flag ? 'Первый текст' : 'Второй текст')
        setFlag(!flag)
    }

    return (
        <>
            <button onClick={handleToggleText}>
                Сменить текст
            </button>
            <h2>{text}</h2>
        </>
    )
}

export default TextToggle