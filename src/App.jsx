import { useState } from 'react'
import Counter from './Counter'
import TextToggle from './TextToggle'
import ColorSwitcher from './ColorSwitcher'

import './App.css'

function App() {

  return (
    <>

      <ColorSwitcher>
        <Counter></Counter>
        <TextToggle></TextToggle>
      </ColorSwitcher>

    </>

  )
}

export default App
