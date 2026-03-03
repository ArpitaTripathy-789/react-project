import React, { Fragment } from 'react'

const ReactFragment = () => {
    let arr=['sundari','leela','mala']
  return (
   <>
   {/* <ul>
    {
        arr.map((ele)=>{
            return(
                <>
                <li>{ele}</li>
                <a href="">{ele}</a>
                </>
            )
        })
    }
   </ul> */}
   <Fragment>
    <h1>hii</h1>
   </Fragment>
   </>
    // <> <h1>{arr[0]}</h1> </> fragment are wrapper container but wont create a node in the dom ,fragments wont accept any attribute...
  )
}

export default ReactFragment
