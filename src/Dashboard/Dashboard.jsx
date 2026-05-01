import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import HeaderSection from "../components/HeaderSection";
import ApiContext from '../context/index.js'
function Dashboard(){
    const [Users,setUsers]=useState([])
    useEffect(()=>{
        ApiCall()
    },[])

const ApiCall=async ()=>{
    const data =await fetch('https://my-backend-jade-phi.vercel.app/');
    const result= await data.json()
    setUsers(result)
    console.log(result)

}
    return(
        <ApiContext.Provider value={Users}>
       <Sidebar/>
       <HeaderSection/>
       <Outlet/>
        </ApiContext.Provider>
    )
}

export default Dashboard