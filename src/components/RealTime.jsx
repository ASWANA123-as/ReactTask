import React, { useState } from 'react'

function RealTime() {
    const[input,setInput]=useState('')
  return (
    <div>
        <input type='text' value={input} onChange={(e)=>setInput(e.target.value)}></input>
        <div>{input}</div>
    </div>

  )
}

export default RealTime