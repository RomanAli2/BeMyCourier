import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function HeaderSection(){
    const userEmail=JSON.parse(localStorage.getItem("userEmail"))
    const [msg,setMessage]=useState('')
    const [MassegeBox,setMessageBox]=useState(false)
    const name=userEmail.slice(0,6)
    const [logoutBox,setlogoutBox]=useState(false)
    const [logoutBox2,setlogoutBox2]=useState(false)
    const navigate=useNavigate()
    const handleCheckMsg=()=>{
        setMessageBox(!MassegeBox)
        if(MassegeBox){
            setMessage(false)
        }
    }
    const AddWidgets=()=>{
        alert("This feature is only for admin")
    }
    const hanldeLogout=()=>{
        if(userEmail){
            localStorage.removeItem('userEmail')
            navigate('/')

        }

    }
    useEffect(()=>{
        if(userEmail){
            setMessage(true)
        }
    },[])
    return(
        <>
<header className="border-b ml-21  shadow border-gray-300">
    <div className="flex justify-start  md:justify-between flex-wrap p-2  items-center">
        <div className="m-3  font-sans">
            <h1 className="text-xs md:text-sm font-bold">Hi, {userEmail}</h1>
            <p className="text-xs mt-1">Welcome back, You have new updates and notifications. 
</p>
        </div>
        <div className="m-3 flex gap-1 flex-wrap  items-center">
            <span>
                <button onClick={AddWidgets} className="p-2 cursor-pointer text-xs md:text-sm border rounded-md border-sky-400 text-sky-400"><i className="fa-solid fa-plus"></i> Add widgets</button>
            </span>
            <span className="hidden md:block">
                <input type="text" className="p-1.5 focus:outline focus:outline-sky-300 rounded-md border border-gray-200" placeholder="Search.." />
            </span>
            <span className="flex relative  ">
                <i onClick={handleCheckMsg} className={`fa-solid fa-bell hover:text-gray-400 cursor-pointer ${msg?"text-red-400 animate-pulse inline-flex":"text-gray-500"}`}></i>
                <div className="h-3 w-3 rounded-full"></div>
           {MassegeBox && (
  <div style={{ animationIterationCount: 1 }} className="absolute right-1 top-10 z-50 bg-white border border-gray-300 shadow rounded-sm h-60 w-50 md:h-80 md:w-70">
       <h1 className="text-sm m-2 font-bold">Inbox</h1>
    <div className="p-2 m-2 border text-black font-semibold shadow border-sky-100 animate-pulse">
      <p className="text-xs">
        Welcome back 👋 {userEmail}
      </p>
    </div>

  </div>
)}
               
            </span>
            <span className="flex items-center gap-2">
            <div>
                <img className="h-7  w-7" src='/logo/images.png' />
            </div>
            <div className=""> 
                <h1 className="font-bold text-sm">{name}. </h1>
                <p className="text-xs mb-0.5">User </p>
            </div>
            <div className="cursor-pointer relative" >
                <i onClick={()=>setlogoutBox(!logoutBox)} class="fa-solid fa-angle-down bg-gray-100"></i>
    {logoutBox && (
  <div style={{ animationIterationCount: 1 }} className="absolute right-1 top-10 z-30 bg-white border border-gray-300 shadow rounded-sm h-20 w-40">
    <div className="p-2 m-2  text-black font-semibold animate-pulse">
    <button onClick={()=>{setlogoutBox2(true);setlogoutBox(false)}} className="p-2 px-3 cursor-pointer rounded-lg bg-gray-100 hover:bg-gray-200">Logout <i class="fa-solid fa-arrow-right-from-bracket"></i></button>
    </div>

  </div>
)}
{logoutBox2&&(
    
<div className=" fixed inset-0 flex justify-center items-center z-50  flex-col bg-black/40 ">
<div className="flex flex-col  ">
<div className="bg-sky-400 rounded-t-2xl h-12  w-80"><h1 className="text-lg m-3 font-bold text-white">Logout</h1></div>
</div>
<div className="bg-white w-80 h-30 rounded-b-2xl text-center"><br/>
    <p>Are you sure that you want to <strong>Logout ?</strong></p>
    <div className="flex gap-3 mt-2 justify-center">
        <button onClick={()=>setlogoutBox2(false)} className=" border cursor-pointer border-gray-300 rounded-md px-3 p-2">Cencel</button>
        <button onClick={hanldeLogout} className=" border border-yellow-400 rounded-md  cursor-pointer px-3 bg-yellow-400 p-2">Logout</button>

    </div>
</div>
</div>
)}
            </div>
            </span>
        </div>
    </div>
</header>
        </>
    )
}

export default HeaderSection