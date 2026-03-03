import React, { useCallback, useState } from 'react'
import Child from './Child'


const UseCallBack = () => {
    const [count,SetCount]=useState(0)
    console.log("parent");

    const deletuser =useCallback(()=>{
        console.log( "user deleted");
        
    },[])
    
  return (
    <div>
        usecallback
        <h1>{count}</h1>
         <button className='bg-amber-600 p-2' onClick={()=>{SetCount(count+1)}}>update</button>
            <hr/>
      <Child data={deletuser}/>
    </div>
  )
}

export default UseCallBack