import React, { useState,useEffect  } from 'react'
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
 function forgetPassword() {
    const [showPassword,setShowPassword]=useState(false)
    const [ChangeBG,setChangeBG] =useState(true)
    const [email,setEmail]=useState('')
    const handleShowPassword=()=>{
        setShowPassword(!showPassword)
      
    }
    const navigate=useNavigate()
   

setTimeout(()=>{
    setChangeBG(!ChangeBG)
},3000)
  
  return (
    <>
        <div className='flex flex-col m-0 md:m-2 md:flex-row h-screen justify-center items-center bg-gray-200'>
       {ChangeBG?(
         <div className='bg-yellow-400 rounded-l-4xl w-0 md:w-10   h-0 md:h-120'>
        </div>
       ):( <div className='bg-sky-400 rounded-l-4xl w-0 md:w-10   h-0 md:h-120'>
        </div>)}
          
        <div className='bg-white h-140 w-full md:w-120  border border-white rounded-3xl'>
        <span className='m-5 flex gap-2 items-center'>
            <img className='h-12 w-12' src='/logo/Group 1000007039.png'/>
            <h1 className='text-md font-bold'>Be My Courier</h1>
        </span>
        <br/>
        <div className='m-6'>
            <form onSubmit={(e) => {
  e.preventDefault();
   if(email =='admincourier@gmail.com'){
            navigate("/Otp")
   }

    else if(email!=='admincourier@gmail.com'){
        alert("Invalid Email")
    }
    else{
        alert("Please Enter Your Email")
    }
   
        }}>
        <h1 className='text-2xl font-semibold'>Login Into Your Account</h1><br/><br/>
        <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder='Enter Your Email Address' className='w-full outline outline-sky-200 px-4 py-2 rounded-md'/>

            
              <br/> <br/><br/>
             <button type='submit' className='w-full bg-sky-500 hover:bg-sky-600 text-white rounded-md py-2'>
                SIGN IN
             </button>
             <Link className='text-center flex justify-center items-center g-3 mt-2' to='/' >
              <i class="fa-solid fa-arrow-left"></i>  Back to login
             </Link>
            </form><br/>
        </div>
        </div>
       {ChangeBG?(
         <div className='bg-yellow-400 min-h-70 md:h-120  w-full md:mt-0  md:w-80 rounded-none order-first md:order-last md:rounded-r-4xl'><br/>
          <div className='m-5 flex mt-10 md:justify-start md:text-start md:items-start justify-center flex-col gap-1 md:gap-3 items-center text-center'>

            <img className=' w-32 md:w-50 object-contain xl:w-60' src='/login/pick up  1.png'/>
           
            <h1 className=' text-md md:text-xl  font-bold'>Send Your
Courier</h1>
<p className='text-xs md:text-md '>
    Deliver packages effortlessly with a click. Say goodbye to slow courier services and ensure swift, secure shipments that reach their destination 
in record time.
</p>
          </div>
        </div>
       ):( <div className='bg-sky-400 text-white min-h-70 md:h-120  w-full  md:mt-0  md:w-80 rounded-none order-first md:order-last md:rounded-r-4xl'><br/>
          <div className='m-6 flex mt-10 md:justify-start md:text-start md:items-start justify-center flex-col gap-1 md:gap-3 items-center text-center'>

            <img className=' w-32 md:w-50 object-contain ' src='/login/image 67 1.png'/>
           <br/>
            <h1 className=' text-md md:text-xl  font-bold'>Take Parcel and
Earn</h1>
<p className='text-xs md:text-md font-bold '>
  Travel, deliver, and earn. Combine your journeys with package delivery, enabling you to earn while transporting items to their intended recipients.
</p>
          </div>
        </div>)}
        </div>
    </>
  )
}

export default forgetPassword