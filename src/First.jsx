import React, { useState } from 'react'
// import './First.css'

import { ToastContainer, toast } from 'react-toastify';
const First = () => {
    const [userName,setUserName]=useState('')
    const [userDetails,setUserDetails]=useState()
    const getUserName=(e)=>{
        setUserName(e.target.value)
    }
    const getdetails=()=>{
        setUserDetails(userName)
    }
    const notify = () => toast("Wow so easy!");
  return (
   <section className='formsec'>
    <div className='formdiv'>
        <form onSubmit={(e)=>e.preventDefault()}>
       <h1>hello!!{userDetails}</h1>
       <ToastContainer />
        <input type="text" placeholder="Enter your name" onChange={getUserName} />
        <br/>
        <button className='subbut' onClick={getdetails}>Submit</button>
        </form></div>
   </section>
  )
}

export default First

