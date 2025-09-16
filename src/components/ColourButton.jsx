import React from 'react'
import { useState } from 'react'
// import './colourButton.css'
function ColourButton() {
    const[background, setBackground]=useState('lightBlue')
    const handleSumit=()=>{
setBackground(prev => (prev === 'lightBlue' ? 'lightGreen' : 'lightBlue'))
    }
  return (
    <div>
        <div className='background'>
             <button onClick={handleSumit} style={{height:"100px",backgroundColor:background}}>Click me</button>
        </div>
       
    </div>
  )
}

export default ColourButton