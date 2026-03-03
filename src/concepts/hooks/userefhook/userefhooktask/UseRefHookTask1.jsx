
import React, { useRef } from 'react'
import "./userefhooktask.css"
const UseRefHookTask1 = () => {
  const themeRef=useRef()
  const changeTheme=()=>{
    themeRef.current.classList.toggle("dark")
  }
  return (
    <div className='homepage demo remo' ref={themeRef}>
      <button onClick={changeTheme}>Theme</button>
      <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Reprehenderit mollitia qui rem maxime explicabo. Impedit perspiciatis modi facilis maiores, nisi quaerat ducimus voluptate natus laboriosam accusantium omnis vel. Nihil, neque?</p>
    </div>
  )
}

export default UseRefHookTask1
