import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import HeaderSection from "../components/HeaderSection";
function Dashboard(){
    return(
        <>
       <Sidebar/>
       <HeaderSection/>
       <Outlet/>
        </>
    )
}

export default Dashboard