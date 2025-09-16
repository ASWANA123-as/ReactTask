import React from 'react'
import { useState } from 'react';
import Component1 from './Component1';
import Component2 from './Component2';

function Switch() {
    const [showEmployee, setShowEmployee] = useState(true);
    const handleSubmit=()=>{

    }
  return (
    <div>
        <button onClick={() => setShowEmployee(!showEmployee)}>Component switch</button>
         <div style={{ marginTop: "20px" }}>
        {showEmployee ? <Component1/>: <Component2/>}
      </div>
    </div>
    
  )
}

export default Switch