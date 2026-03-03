import React from 'react'

const Tailwindcssconcept = () => {
    const arr=[1,2,3,4,5,6,7,8,9,10]
  return (
    <div className="flex flex-wrap gap-4 p-4">
      {/* <h1 className="bg-[green] text-red-500 text-[30px] uppercase">Tailwindcssconcept</h1> */}
      {arr.map((ele,index)=>{
        return( 
        <div key={index} className='w-50 h-50 bg-amber-200 border-2 border-red-500  rounded-full
        flex items-center justify-center shadow-lg shadow-amber-700 cursor-pointer hover:bg-amber-500 hover:scale-105
        transition-all duration-[2s] '>
          {ele}</div>
        )
        })
        }
     
    </div>
  )
}

export default Tailwindcssconcept
