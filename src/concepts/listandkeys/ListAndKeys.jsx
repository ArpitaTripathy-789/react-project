import React, { Fragment } from 'react'

const ListAndKeys = () => {
    let arr=['sundari','sheela','maala']
  return (
    <div>
      {
        arr.map((ele,index)=>{
            return(
                // <h1 key={index}>{ele}</h1>
                <Fragment key={index}>
                  <h1 key={index}>{ele}</h1>
                  <p>ii</p>
                </Fragment>
            )
        })
      }
    </div>
  )
}   

export default ListAndKeys
// when ever we are using frgamnent wrappr container i.e empty fragment <></> or react fragment i.e <fragment></frgamnent> and we are iterating a map we go for react fragment coz empty fragmnent wont accept any attribute including key prop 
// and it is imp that we pass a key prop value to parent Container, if we wont prblm will arise in production level..coz key makes the elemnt unique
