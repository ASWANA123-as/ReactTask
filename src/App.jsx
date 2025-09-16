import { useState } from 'react'
import Employee from './components/employee'
import User from './components/User'
import Switch from './components/Switch'
import RandomNumber from './components/RandomNumber'
import RealTime from './components/RealTime'
import ColourButton from './components/ColourButton'
import MessageComponent from './components/MessageComponent'


function App() {
  const [count, setCount] = useState(0)
  const message='Good'

  return (
    <>
    {/* <Employee/> */}
    {/* <User/> */}
    {/* 
     */}
     {/* <RandomNumber/>
      */}
      {/* <RealTime/> */}
      {/* <ColourButton/> */}
      <MessageComponent state={message}/>
    </>
  )
}

export default App
