import React, { useState } from 'react'
//EDGE CASES OF HOOKS , STUCK INSIDE INFINE LOOP
const UseStateCase1 = () => {
    const[count,setCount]=useState(0)
    console.log(count)
    // const newval=()=>{
    //     setCount(count+1)
    // }
    // newval()
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={()=>{setCount(count+1)}}></button>
    </div>
  )
}
// if we need to pass another function as a parameter inside another function then we need to wrap that function i.e write it inside a callback function 

export default UseStateCase1
