import React, { useState } from 'react'

function User() {
    const [name,setname]=useState('')
    const [password,setPassword]=useState('')
    const [submit,setSubmit]=useState(false)
    const handleSubmit=()=>{
        const valid=true
if(name.trim()===''){
    valid=false;
}
if(password.trim()===''){
    valid=false;
}
if(valid){
    setSubmit(true)
}
    }
  return (
    <div>
        <label htmlFor='name'>Name</label><br></br>
        <input onChange={(e)=>setname(e.target.value)}type='text' id='name' value={name}></input><br></br>
         <label htmlFor='password'>Password</label><br></br>
        <input type='password' onChange={(e)=>setPassword(e.target.value)} id= 'password'value={password}></input><br></br>
        <button onClick={handleSubmit}>Submit</button>

        {submit&&<div>Form submitted</div>}

    </div>
  )
}

export default User