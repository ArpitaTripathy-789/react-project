import React, { useState } from 'react'
import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa6";
import { FaHeartCrack } from "react-icons/fa6";



const UseStateHookTask1 = () => {
    const[proposal,Setproposal]=useState(<CiHeart />)
    const acceptProposal=()=>{
        Setproposal(<FaHeart fill='red' />)
    }
    const rejectproposal=()=>{
        Setproposal(<FaHeartCrack fill='red' />)
    }
    const reset=()=>{
        Setproposal(<CiHeart />)
    }
  return (
    <div className='mainbox'>
    
    <div className="box">
  <div className="heart">
    {proposal}
  </div>

  <div className="btn">
    <button onClick={acceptProposal}>Accept😍</button>
    <button onClick={rejectproposal}>Reject😣</button>
    <button onClick={reset}>Change your mind??</button>
  </div>
</div>
</div>
  )
}

export default UseStateHookTask1
