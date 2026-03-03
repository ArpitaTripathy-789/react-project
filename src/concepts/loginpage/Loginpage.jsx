import React, { useRef } from 'react'
// import "./Loginpage.css"
import { toast } from 'react-toastify'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const Loginpage = () => {

  const usernameRef = useRef(null)
  const passwordRef = useRef(null)
  const maleRef=useRef(null)
  const femaleRef=useRef(null)
  const othersRef=useRef(null)
  const handleform = (e) => {
    e.preventDefault()

    const username = usernameRef.current.value
    const password = passwordRef.current.value

    if (!username || !password) {
      toast.error('All fields are required', { position: "top-center" })
      setTimeout(()=>{
        usernameRef.current.style.outline="none"
      },2000)
      return
    }

   
    console.log("Username:", username)
    console.log("Password:", password)
    const data={
      username,
      password
    }
    // localStorage.setItem("details",JSON.stringify(data))
    //  toast.success("Login Successful ", { position: "top-center" })
    usernameRef.current.value = ""
    passwordRef.current.value = ""

  }

  return (
    // <div className='mainpage'>
    //   <ToastContainer />

    //   <div className='loginpage'>
    //     <div className='leftlogin'>
    //       <h1>LOGIN</h1>
    //       <p>How to get started ipsum lorem?</p>

    //       <form onSubmit={handleform}>
    //         <div className='inputboxes'>
    //           <input
    //             type='text'
    //             placeholder='Username'
    //             ref={usernameRef}
    //           />
    //           <input
    //             type='password'
    //             placeholder='Password'
    //             ref={passwordRef}
    //           />
    //         </div>

    //         <div className='buttons'>
    //           <button className='fstbtn' type="submit">
    //             Login Now
    //           </button>

    //           <button type="button">
    //             <span>Login</span> with Others
    //           </button>

    //           <button type="button">
    //             Login with <span>Google</span>
    //           </button>

    //           <button type="button">
    //             Login with <span>Facebook</span>
    //           </button>
    //         </div>
    //       </form>
    //     </div>

    //     <div className='pic'>
    //       <div className='mainpic'></div>
    //     </div>
    //   </div>
    // </div>
    <>
    <form onSubmit={handleform}>
     <input type='text' placeholder='enter your name' ref={usernameRef}/>
     <input type='password' placeholder='enter your password' ref={passwordRef}/>
     <br />
     <label htmlFor="male">
      <input type='radio' value="male" id='male' name='gender' ref={maleRef}/>male
     </label>
      <label htmlFor="female">
      <input type='radio' value="female" id='female' name='gender' ref={femaleRef}/>Female
     </label>
      <label htmlFor="others">
      <input type='radio' value="others" id='others' name='gender' ref={othersRef}/>others
     </label>
     <br />
     <button>Submit</button>
    </form>
    </>
  )
}

export default Loginpage
