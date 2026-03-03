import React, { useState } from 'react'
import UseStateHook from './usestatehook/UseStateHook'
import UseStateCase1 from './usestatehook/UseStateCase1'
import StateWithPropsHome from './usestatehook/statewithprops/StateWithPropsHome'
import UseRefHookHome from './usestatefhook/UseRefHookHome'
import UseRefHookTask1 from './userefhook/userefhooktask/UseRefHookTask1'
import UseEffectHookHome from './useeffecthook/UseEffectHookHome'
import UseMemoHook from './usememohook/UseMemoHook'

const HooksHome = () => {
//   UseStateHook is used to store data and update the data dynamically
// we can change the nameed export by alising 
// import React, { useState  as demo} from 'react' --> aliasing
// when evr if calleed a usestate hook it will return an arr consist of 2 values 
useState
  return (
    <div>
      {/* <UseStateHook/>
      <UseStateCase1/>
      <StateWithPropsHome/> */}
      {/* <UseRefHookHome/> */}
      {/* <UseRefHookTask1/> */}
      {/* <UseRefHookHome/> */}
      {/* <UseEffectHookHome/> */}
      <UseMemoHook/>

    </div>
  )
}

export default HooksHome
