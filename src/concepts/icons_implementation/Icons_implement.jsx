import React from 'react'
import { FaHome } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import POOL from "../../assests/poolwater.png"
 const Icons_implement = () => {
  return (
    <div>
      <h1><FaHome size={100} color='pink' fill='green'/></h1>
      <h1>
        <FaInstagram fill='red'/></h1>
        <img src={POOL} alt="" width={300} height={250} />
      </div>
  )
}
export default Icons_implement