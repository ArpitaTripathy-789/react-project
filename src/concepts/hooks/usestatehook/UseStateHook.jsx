// import React, { useState } from 'react'

// const UseStateHook = () => {
//     const[count,setCount]=useState(0)
//     const updateValue=()=>{
//         setCount(count+1)
//     }
//     const sub=()=>{
//       setCount(count-1)
//     }
//     const reset=()=>{
//       setCount(0)
//     }
//     console.log("hello")
    
//   return (
//     <div>
//       <h1>{count}</h1>
//    <button onClick={updateValue}>+1</button>
//    <button onClick={sub}>-1</button>
//    <button onClick={reset}>reset</button>
//     </div>
//   )
// }

// export default UseStateHook
 
// // diff between nrml variable and useState variable is that nrml variable cant update in real time and update it in UI 
// // rednering component means component is alredy loaded we need to update the component 
// // loading means firts tym loading of component
// //  continuous updation (infite loop) is rerendring 

import React from 'react'
import UseStateHookTask1 from './useStateHookTask/UseStateHookTask1'

const UseStateHook = () => {
  return (
    <div>
      <UseStateHookTask1/>
    </div>
  )
}

export default UseStateHook
