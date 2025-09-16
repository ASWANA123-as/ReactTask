import React from 'react'
import { useState } from 'react';
function RandomNumber() {
    const [number, setNumber] = useState(null);
    const handleSubmit=()=>{
        const random=Math.random()*100+1
        setNumber(random)
    }
  return (
    
    <div>
        <button onClick={handleSubmit}>
            Random Number
        </button>
        <p>number{number}</p>
    </div>
  )
}

export default RandomNumber