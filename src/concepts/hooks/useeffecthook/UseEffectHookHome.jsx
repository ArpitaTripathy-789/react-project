import React, { useEffect, useState } from 'react'

const UseEffectHookHome = () => {
    const [count,setCount]=useState(0)
    const[val,setVal]=useState(0)
    const fdata=()=>{
        console.log("fdata function")
    }
    useEffect(()=>{
        fdata(),[]
    }) 
    // without dependency

    // with empty dependency
//   useEffect(()=>{
//     fdata()
//   },[])

  //with dependency
  // useEffect(()=>{
  //   fdata()
  // },[count,val])

  // useEffect(()=>{
  //   fdata()
  // })
  return (
    <div>
      <h1>UseEffectHookHome</h1>
      <h2>{count}</h2>
      <button onClick={()=>setCount(count+1)}>update</button>
      <button onClick={()=>setInterval(val+10)}>update val</button>
    </div>
  )
}

export default UseEffectHookHome
