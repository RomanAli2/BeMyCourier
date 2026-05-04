import React, { useEffect, useState } from "react";
import '../App.css'
 function OrdersPage(){
    const [isShowOrders,setIsShowOrders]=useState(false)
    const [AddOrdersImage,setAddOrdersImage]=useState('')
    const [AddOrdersTitle,setAddOrdersTitle]=useState('');
 const OrderDetails=[
        {
    Title: 'Total Orders',
    icon: 'fa-solid fa-arrow-up-right-dots text-green-400',
    dollar: 893
  },
  {
    Title: 'Cenceled Orders',
    icon: 'fa-solid fa-box text-blue-400',
    dollar: 146
  },
  {
    Title: 'Total Delivered',
    icon: 'fa-solid fa-truck-fast text-purple-400',
    dollar: 412
  },
  {
    Title: 'In Progress Order',
    icon: 'fa-solid fa-plane-departure text-orange-400',
    dollar: 215
  }
    ];
    const [Orders,setOrders] =useState([
  {
    id: 1,
    title: "Eye Shades",
    pickup: "Islamabad, Pakistan",
    dropoff: "Australia",
    deliveryDate: "22 Sep 2025",
    status: "pending",
    value: "$32",
    image:
      "https://clazonabeauty.com/cdn/shop/files/Slide19.jpg?v=1740661329",
  },
  {
    id: 2,
    title: "Zara Jewellery",
    pickup: "Lahore, Pakistan",
    dropoff: "Canada",
    deliveryDate: "25 Sep 2025",
    status: "delivered",
    value: "$45",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRu5k0fhUM3cjCqujASaOVIdb-2bqhdA5PIZQ&s",
  },
  {
    id: 3,
    title: "Clothes",
    pickup: "Karachi, Pakistan",
    dropoff: "Germany",
    deliveryDate: "28 Sep 2025",
    status: "canceled",
    value: "$67",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
  },
  {
    id: 4,
    title: "Gaming Console",
    pickup: "Multan, Pakistan",
    dropoff: "Dubai",
    deliveryDate: "30 Sep 2025",
    status: "pending",
    value: "$54",
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e",
  },
  {
    id: 5,
    title: "Girl Shoes",
    pickup: "Peshawar, Pakistan",
    dropoff: "Turkey",
    deliveryDate: "03 Oct 2025",
    status: "delivered",
    value: "$29",
    image:
      "https://i.pinimg.com/736x/8a/c2/43/8ac243946c040e035a707dbe76bef5e2.jpg",
  },
  {
    id: 6,
    title: "Perfume",
    pickup: "Faisalabad, Pakistan",
    dropoff: "United Kingdom",
    deliveryDate: "06 Oct 2025",
    status: "pending",
    value: "$38",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUUo6uV8xCypw-5NVGw9homIpiViuz1LCwrg&s",
  },
  {
    id: 7,
    title: "Sports Watch",
    pickup: "Quetta, Pakistan",
    dropoff: "USA",
    deliveryDate: "10 Oct 2025",
    status: "canceled",
    value: "$73",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOeibI-qLMt0f2NSrGmW7uNBA6IDIhNzBvPA&s",
  },
  {
    id: 8,
    title: "Makeup Kit",
    pickup: "Rawalpindi, Pakistan",
    dropoff: "France",
    deliveryDate: "14 Oct 2025",
    status: "delivered",
    value: "$41",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
  },
]);
const [iditem,setid]=useState(null)
const [deleteOrders,SetDeleteOrders]=useState(false)
const [searchOrders,setSearchOrders]=useState('')
const [FilterArray,setFilterArray]=useState([])
function UploadOrders(){
const newOrders=  {
    id:Orders.length+1,
    title:AddOrdersTitle,
    image:AddOrdersImage,
    pickup:Date.now(),
    deliveryDate:0,
    offerRequest:0,
    dropoff:0

    
  };
  setOrders([...Orders,newOrders])
  setAddOrdersImage('')
  setAddOrdersTitle('')
  setIsShowOrders(false)
};
useEffect(()=>{
   setFilterArray(Orders)
    if(searchOrders!==''){
  setFilterArray((Orders)=>Orders.filter((item)=>item.title.toLocaleLowerCase().includes(searchOrders.toLocaleLowerCase())))
}},[searchOrders,Orders,[]])
function DeleteItem(){

setOrders((Orders)=>Orders.filter((item)=>item.id!==iditem));
SetDeleteOrders(false)}
const [ShowCards,setShowCards]=useState(false)
    return(
        <>
        <main className="ml-21 pt-35 md:pt-23 p-3">
        <div className="flex justify-between flex-wrap m-2">
        <span>
            <h1 className="text-2xl font-bold ">Orders</h1>
        </span>
        </div>
             <div className="flex gap-4 flex-wrap">
               {OrderDetails.map((items,index)=>(
                <span key={index} className="bg-gray-200/85 w-50 m-2 p-2 rounded-md items-center justify-between flex gap-1">
                <span className="m-2">
                    <p className="text-xs">{items.Title}</p>
                    <h1 className="text-lg font-bold">{items.dollar}</h1>
                </span>
                <span className="text-3xl bg-gray-100 p-1 rounded-sm">
                    <i className={items.icon}></i>
                </span>

                </span>
               ))}
            </div>

        <div className="bg-gray-200/85 h-25  rounded-md m-3">
        <div className="p-3 flex justify-between items-center">
            <span className="">
                <h1 className="text-semibold">What are you looking for?</h1>
                <input type="text" value={searchOrders} onChange={(e)=>setSearchOrders(e.target.value)} className="bg-white mt-2 px-6 focus:outline-sky-200 py-2 border border-white rounded-sm" placeholder="Search Orders.."/>
            </span>
            <span className="hidden md:block">
            <h1 className="border rounded-lg w-20 border-gray-400 p-1 text-center"><i className="fa-solid fa-filter"></i>filter</h1>
            </span>
        </div>
        </div>

 <div className="border border-gray-300 rounded-md m-3">
    <div className="m-3 flex justify-between">
        <span className="font-semibold">Orders</span>
        <span className="flex gap-4 p-2 rounded-md bg-gray-200"><button className={`cursor-pointer ${ShowCards?'bg-transparent':'bg-white p-1 rounded-sm'}`} onClick={()=>setShowCards(false)}> <i className='fa-solid fa-list text-gray-600'></i></button><button className={`${ShowCards?'bg-white  p-1 rounded-sm':'bg-transparent'} cursor-pointer`} onClick={()=>setShowCards(true)} > <i className='fa-solid fa-table-cells-large text-gray-600 '></i></button></span>
    </div>
 {ShowCards?<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 p-5">
  {FilterArray.map((item) => (
    <div
      key={item.id}
      className="bg-white shadow-lg rounded-2xl overflow-hidden border border-gray-200  transition-all duration-300"
    >
    
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-45 object-cover"
      />

      {/* Content */}
      <div className="p-4 space-y-2">
        <h1 className="text-2xl font-bold text-gray-800">
          {item.title}
        </h1>

        <p className="text-sm text-gray-500">
          Pick Up: {item.pickup}
        </p>

        <div className="flex justify-between text-sm mt-3">
          <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-lg">
            Drop Off: {item.dropoff}
          </span>

          <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-lg">
            {item.deliveryDate}
          </span>
        </div>

        <div className="mt-2">
          <span className="bg-green-100 px-2 py-1 rounded-lg text-sm">
           Status: <button  className={item.status==="pending"?"bg-green-400 p-1 rounded-md w-20":item.status==='canceled'?"bg-red-400 p-1 rounded-md w-20":"bg-yellow-400 p-1 rounded-md w-20"}>{item.status}</button>
          </span>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-5">
          <button onClick={()=>{setid(item.id),SetDeleteOrders(true)}} className="flex-1 cursor-pointer bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl transition">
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
        <th className="p-3 text-left">Image</th>
        <th className="p-3 text-left">Name</th>
        <th className="p-3 text-left">Pick Up</th>
        <th className="p-3 text-left">Drop Off</th>
        <th className="p-3 text-left">Delivery Date</th>
        <th className="p-3 text-left">Status</th>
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

          <td className="p-3">
            <img
              src={item.image}
              alt={item.title}
              className="w-12 h-12 rounded-lg object-cover"
            />
          </td>

          <td className="p-3 font-medium">{item.title}</td>

          <td className="p-3 text-gray-500">
            {item.pickup}
          </td>

          <td className="p-3">{item.dropoff}</td>

          <td className="p-3">{item.deliveryDate}</td>

          <td className="p-3"><button  className={item.status==="pending"?"bg-green-400 p-1 rounded-md w-20":item.status==='canceled'?"bg-red-400 p-1 rounded-md w-20":"bg-yellow-400 p-1 rounded-md w-20"}>{item.status}</button></td>
          <td className="p-3">{item.value}</td>


          {/* Actions */}
          <td className="p-3">
            <div className="flex items-center justify-center gap-4">
              
              <button onClick={()=>{setid(item.id),SetDeleteOrders(true)}} className="cursor-pointer text-red-500 hover:text-red-700">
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
  {deleteOrders&&(
    
<div className=" fixed inset-0 flex justify-center items-center z-50  flex-col bg-black/40 ">
<div className="flex flex-col  ">
<div className="bg-sky-400 rounded-t-2xl h-12  w-80"><h1 className="text-lg m-3 font-bold text-white">Delete</h1></div>
</div>
<div className="bg-white w-80 h-35 rounded-b-2xl text-center"><br/>
    <p className="text-center">You can only temporarily delete items. Permanent delete is only allowed for admin</p>
    <div className="flex gap-3 mt-3 justify-center">
        <button onClick={()=>SetDeleteOrders(false)} className=" border hover:bg-gray-200 cursor-pointer border-gray-300 rounded-md px-3 p-2">Cencel</button>
        <button onClick={DeleteItem} className=" border border-yellow-400 rounded-md hover:bg-yellow-500  cursor-pointer px-3 bg-yellow-400 p-2">Delete</button>

    </div>
</div>
</div>
)}
        </main>
        </>
    )
 }


 export default OrdersPage