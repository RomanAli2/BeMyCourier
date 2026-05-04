import React, { useEffect, useState } from "react";
import '../App.css'
 function TripsPage(){
    const [isShowTrips,setIsShowTrips]=useState(false)
    const [AddTripsImage,setAddTripsImage]=useState('')
    const [AddTripsTitle,setAddTripsTitle]=useState('');

    const [Trips,setTrips] =useState([
  {
    id: 1,
    title: "Solo Tour Canada",
    departure: "Atlanta, GA",
    spaceAvailable: "56kg",
    pricePerKg: "$12",
    deliveryDate: "22 Sep 2025",
    offerRequest: 213,
    value: "$32",
  },
  {
    id: 2,
    title: "Solo Tour Australia",
    departure: "Atlanta, GA",
    spaceAvailable: "56kg",
    pricePerKg: "$12",
    deliveryDate: "25 Sep 2025",
    offerRequest: 180,
    value: "$45",
  },
  {
    id: 3,
    title: "Solo Tour Germany",
    departure: "Atlanta, GA",
    spaceAvailable: "56kg",
    pricePerKg: "$12",
    deliveryDate: "28 Sep 2025",
    offerRequest: 156,
    value: "$67",
  },
  {
    id: 4,
    title: "Solo Tour Dubai",
    departure: "Atlanta, GA",
    spaceAvailable: "56kg",
    pricePerKg: "$12",
    deliveryDate: "30 Sep 2025",
    offerRequest: 298,
    value: "$54",
  },
  {
    id: 5,
    title: "Solo Tour Turkey",
    departure: "Atlanta, GA",
    spaceAvailable: "56kg",
    pricePerKg: "$12",
    deliveryDate: "03 Oct 2025",
    offerRequest: 132,
    value: "$29",
  },
  {
    id: 6,
    title: "Solo Tour UK",
    departure: "Atlanta, GA",
    spaceAvailable: "56kg",
    pricePerKg: "$12",
    deliveryDate: "06 Oct 2025",
    offerRequest: 201,
    value: "$38",
  },
  {
    id: 7,
    title: "Solo Tour USA",
    departure: "Atlanta, GA",
    spaceAvailable: "56kg",
    pricePerKg: "$12",
    deliveryDate: "10 Oct 2025",
    offerRequest: 264,
    value: "$73",
  },
  {
    id: 8,
    title: "Solo Tour France",
    departure: "Atlanta, GA",
    spaceAvailable: "56kg",
    pricePerKg: "$12",
    deliveryDate: "14 Oct 2025",
    offerRequest: 175,
    value: "$41",
  },
]);
const [iditem,setid]=useState(null)
const [deleteTrips,SetDeleteTrips]=useState(false)
const [searchTrips,setSearchTrips]=useState('')
const [FilterArray,setFilterArray]=useState([])
function UploadTrips(){
const newTrips=  {
    id:Trips.length+1,
    title:AddTripsTitle,
    image:AddTripsImage,
    pickup:Date.now(),
    deliveryDate:0,
    offerRequest:0,
    dropoff:0

    
  };
  setTrips([...Trips,newTrips])
  setAddTripsImage('')
  setAddTripsTitle('')
  setIsShowTrips(false)
};
useEffect(()=>{
   setFilterArray(Trips)
    if(searchTrips!==''){
  setFilterArray((Trips)=>Trips.filter((item)=>item.title.toLocaleLowerCase().includes(searchTrips.toLocaleLowerCase())))
}},[searchTrips,Trips,[]])
function DeleteItem(){

setTrips((Trips)=>Trips.filter((item)=>item.id!==iditem));
SetDeleteTrips(false)}
const [ShowCards,setShowCards]=useState(false)
    return(
        <>
        <main className="ml-21 pt-35 md:pt-23 p-3">
        <div className="flex justify-between flex-wrap m-2">
        <span>
            <h1 className="text-2xl font-bold ">Trips</h1>
        </span>
    
        </div>
      

        <div className="bg-gray-200/85 h-25  rounded-md m-3">
        <div className="p-3 flex justify-between items-center">
            <span className="">
                <h1 className="text-semibold">What are you looking for?</h1>
                <input type="text" value={searchTrips} onChange={(e)=>setSearchTrips(e.target.value)} className="bg-white mt-2 px-6 focus:outline-sky-200 py-2 border border-white rounded-sm" placeholder="Search Trips.."/>
            </span>
            <span className="hidden md:block">
            <h1 className="border rounded-lg w-20 border-gray-400 p-1 text-center"><i className="fa-solid fa-filter"></i>filter</h1>
            </span>
        </div>
        </div>

 <div className="border border-gray-300 rounded-md m-3">
    <div className="m-3 flex justify-between">
        <span className="font-semibold">Trips</span>
        <span className="flex gap-4 p-2 rounded-md bg-gray-200"><button className={`cursor-pointer ${ShowCards?'bg-transparent':'bg-white p-1 rounded-sm'}`} onClick={()=>setShowCards(false)}> <i className='fa-solid fa-list text-gray-600'></i></button><button className={`${ShowCards?'bg-white  p-1 rounded-sm':'bg-transparent'} cursor-pointer`} onClick={()=>setShowCards(true)} > <i className='fa-solid fa-table-cells-large text-gray-600 '></i></button></span>
    </div>
 {ShowCards?<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 p-5">
  {FilterArray.map((item) => (
    <div
      key={item.id}
      className="bg-white shadow-lg rounded-2xl overflow-hidden border border-gray-200  transition-all duration-300"
    >
    
    

      {/* Content */}
      <div className="p-4 space-y-2">
        <h1 className="text-2xl font-bold text-gray-800">
          {item.title}
        </h1>

        <p className="text-sm text-gray-500">
         Value: {item.value}
        </p>

        <div className="flex justify-between text-sm mt-3">
          <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-lg">
            Departure: {item.departure}
          </span>

          <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-lg">
            Delivery Date: {item.deliveryDate}
          </span>
        </div>

        <div className="mt-2">
          <span className="bg-green-100 text-green-700 px-2 py-1 rounded-lg text-sm">
            Offer Request: {item.offerRequest}
          </span>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-5">
          <button onClick={()=>{setid(item.id),SetDeleteTrips(true)}} className="flex-1 cursor-pointer bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl transition">
            Delete
          </button>

          <button onClick={()=>alert("This feature is only for admin")} className="flex-1 bg-blue-500 hover:bg-blue-600 cursor-pointer text-white py-2 rounded-xl transition">
            Edit
          </button>
        </div>
     
      </div>
      
    </div>

  ))}
</div>:

<div className="overflow-x-auto bg-white rounded-2xl shadow-md p-4">
  <table className="w-full overflow-x-scroll border-collapse">
    
    {/* Table Head */}
    <thead>
      <tr className="bg-gray-100 text-gray-700 text-sm">
        <th className="p-3 text-left">ID</th>
       
        <th className="p-3 text-left">Title</th>
        <th className="p-3 text-left">Departure </th>
        <th className="p-3 text-left">Space Available</th>
        <th className="p-3 text-left">Price/Kg</th>
        <th className="p-3 text-left">Offer Request</th>
        <th className="p-3 text-left">Value</th>

        <th className="p-3 text-center">Actions</th>
      </tr>
    </thead>

    {/* Table Body */}
    <tbody>
      {FilterArray.map((item) => (
        <tr
          key={item.id}
          className="border-b hover:bg-gray-50 transition"
        >
          <td className="p-3">{item.id}</td>

        

          <td className="p-3 font-medium">{item.title}</td>

          <td className="p-3 text-gray-500">
            {item.departure}
          </td>

          <td className="p-3">{item.spaceAvailable}</td>

          <td className="p-3">{item.pricePerKg}</td>

          <td className="p-3">{item.offerRequest}</td>
          <td className="p-3">{item.value}</td>


          {/* Actions */}
          <td className="p-3">
            <div className="flex items-center justify-center gap-4">
              
              <button onClick={()=>{setid(item.id),SetDeleteTrips(true)}} className="cursor-pointer text-red-500 hover:text-red-700">
                <i className="fa-solid fa-trash"></i>
              </button>

              <button onClick={()=>alert("This feature is only for admin")} className="text-blue-500 cursor-pointer hover:text-blue-700">
                <i className="fa-solid fa-pen"></i>
              </button>

            </div>
          </td>
        
        </tr>
        
      ))}
    </tbody>

  </table>

</div>}</div> 
  {deleteTrips&&(
    
<div className=" fixed inset-0 flex justify-center items-center z-50  flex-col bg-black/40 ">
<div className="flex flex-col  ">
<div className="bg-sky-400 rounded-t-2xl h-12  w-80"><h1 className="text-lg m-3 font-bold text-white">Delete</h1></div>
</div>
<div className="bg-white w-80 h-35 rounded-b-2xl text-center"><br/>
    <p className="text-center">You can only temporarily delete items. Permanent delete is only allowed for admin</p>
    <div className="flex gap-3 mt-3 justify-center">
        <button onClick={()=>SetDeleteTrips(false)} className=" border hover:bg-gray-200 cursor-pointer border-gray-300 rounded-md px-3 p-2">Cencel</button>
        <button onClick={DeleteItem} className=" border border-yellow-400 rounded-md hover:bg-yellow-500  cursor-pointer px-3 bg-yellow-400 p-2">Delete</button>

    </div>
</div>
</div>
)}
        </main>
        </>
    )
 }


 export default TripsPage