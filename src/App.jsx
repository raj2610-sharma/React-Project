import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import SingleToDoApp from './Component/SingleToDoApp'

import ToDo from './Component/ToDo'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* <SingleToDoApp /> */}
    <ToDo />
    </>
  )
}

export default App



