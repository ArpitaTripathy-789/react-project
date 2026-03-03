import React, { createContext } from 'react'
import C1 from './C1'
import C4 from './C4'
import A1 from './A1'
 export const GlobalContext=createContext()
const ContextApiConcept = () => {
    const data={
        username:"sundari",
        message:"i love you"
    }
  return (
    <div>
        <GlobalContext.Provider value={data}>
             <C4/>
        </GlobalContext.Provider>
     <A1/>
    </div>
  )
}

export default ContextApiConcept
