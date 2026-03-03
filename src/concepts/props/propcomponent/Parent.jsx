import React from 'react'
import Child from './Child'

 const Parent = () => {
  return (
    // id is attribute name and 'parent' is attribute value, in html and jsx attribute names are predefinded
    // inside child which is the component name is prop name(key) and "sundari" is prop value
    // advantages of prop is reusabilty of components like here we created Child component 1 time but called inside parent component 3 times.
    <div id='parent' className='parent'> 
        <Child name="Sundari" age={22} email="sundari@gmail.com"/>
        <Child name="Leela" age={23} email="leela@gmail.com"/>
        <Child name="Mala" age={24} email="mala@gmail.com"/>
    </div>
  )
}

export default Parent
