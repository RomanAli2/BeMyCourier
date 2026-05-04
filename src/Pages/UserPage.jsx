import React, { useEffect, useState } from "react";
import '../App.css'
 function UserPage(){
    const [isShowUser,setIsShowUser]=useState(false)
    const [AddUserImage,setAddUserImage]=useState('')
    const [AddUserName,setAddUserName]=useState('');

    const [User,setUser] =useState([
  {
    id: 1,
    name: "Ali Khan",
    email: "ali.khan23@gmail.com",
    address: "Lahore, Pakistan",
    status: "verified",
    trip: 50,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvtdqfSJBBy8mY7Pgz4fc22dmxvzsMM-bYeQ&s",
  },
  {
    id: 2,
    name: "Ayesha Malik",
    email: "ayesha.malik78@gmail.com",
    address: "Karachi, Pakistan",
    status: "unverified",
    trip: 34,
    image: "https://funkypic.net/wp-content/uploads/2024/09/real-girl-pic15.jpg",
  },
  {
    id: 3,
    name: "Usman Tariq",
    email: "usman.tariq11@gmail.com",
    address: "Islamabad, Pakistan",
    status: "verified",
    trip: 20,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
  },
  {
    id: 4,
    name: "Fatima Noor",
    email: "fatima.noor99@gmail.com",
    address: "Multan, Pakistan",
    status: "verified",
    trip: 40,
    image: "https://pxfuel.in/wp-content/uploads/beautiful-cute-simple-girl-pic-12-years.jpg",
  },
  {
    id: 5,
    name: "Hassan Raza",
    email: "hassan.raza55@gmail.com",
    address: "Faisalabad, Pakistan",
    status: "unverified",
    trip: 20,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
  },
  {
    id: 6,
    name: "Zainab Ali",
    email: "zainab.ali22@gmail.com",
    address: "Peshawar, Pakistan",
    status: "verified",
    trip: 40,
    image: "https://photozdp.com/wp-content/uploads/2025/07/Shy-Girls-Dp.jpg",
  },
  {
    id: 7,
    name: "Bilal Ahmed",
    email: "bilal.ahmed77@gmail.com",
    address: "Quetta, Pakistan",
    status: "unverified",
    trip: 20,
    image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
  },
  {
    id: 8,
    name: "Sara Khan",
    email: "sara.khan10@gmail.com",
    address: "Hyderabad, Pakistan",
    status: "verified",
    trip: 40,
    image: "https://pinterestsaver.in/blog/wp-content/uploads/2025/03/Trendy-Fashion-Girl-Pic-3.jpg",
  }
]);
const [iditem,setid]=useState(null)
const [deleteUser,SetDeleteUser]=useState(false)
const [searchUser,setSearchUser]=useState('')
const [UserAddress,setUserAddress]=useState('')
const [UserEmail,setUserEmail]=useState('')
const [FilterArray,setFilterArray]=useState([])
function UploadUser(){
const newUser=  {
    id:User.length+1,
    name:AddUserName,
    image:AddUserImage,
    address:UserAddress,
    email:UserEmail,
    status:"unverified",
    trip:0

    
  };
  setUser([...User,newUser])
  setAddUserImage('')
  setAddUserName('')
  setIsShowUser(false)
};
useEffect(()=>{
   setFilterArray(User)
    if(searchUser!==''){
  setFilterArray((User)=>User.filter((item)=>item.name.toLocaleLowerCase().includes(searchUser.toLocaleLowerCase())))
}},[searchUser,User,[]])
function DeleteItem(){

setUser((User)=>User.filter((item)=>item.id!==iditem));
SetDeleteUser(false)}
const [ShowCards,setShowCards]=useState(false)
    return(
        <>
        <main className="ml-21 pt-35 md:pt-23 p-3">
        <div className="flex justify-between flex-wrap m-2">
        <span>
            <h1 className="text-2xl font-bold ">User</h1>
        </span>
        <span>
            <button onClick={()=>setIsShowUser(true)}  className="text-white text-sm bg-sky-400 cursor-pointer hover:bg-sky-500 p-2 rounded-md">
              <i class="fa-solid fa-circle-plus"></i>  Add User
            </button>
        </span>
        </div>
        {isShowUser&&(
            <div className="fixed inset-0 z-50 bg-black/40 justify-center flex flex-col items-center">
            <div className="bg-blue-500 rounded-t-2xl h-14 w-90 md:w-130 ">
                <h1 className="m-3 text-white font-bold">Add User</h1>
            </div>
            <div className="bg-white w-90 md:w-130 h-95 flex flex-col justify-center items-center rounded-b-2xl">
            <span>
                <h1 className="font-semibold">Upload Image</h1>
               <label className="w-28 h-28 rounded-full border border-sky-200 flex items-center justify-center cursor-pointer hover:bg-gray-100 transition">
    
    <i className="fa-solid fa-upload text-3xl text-sky-500"></i>

    <input  accept=".jpg,.jpeg,.png" onChange={(e)=>{
    const file = e.target.files[0]
    
    if(file){
      setAddUserImage(URL.createObjectURL(file))
    }
  }}  type="file" className="hidden" />
  </label>
            </span>
            <span className="w-80 md:w-120 m-3 ">
                
               
                <input value={AddUserName} onChange={(e)=>setAddUserName(e.target.value)} type="text" className="w-full m-2 outline-2 py-1.5 p-2 outline-sky-300 rounded-sm" placeholder="Name" />
                <input value={UserEmail} onChange={(e)=>setUserEmail(e.target.value)} type="email" className="w-full m-2 outline-2 py-1.5 p-2 outline-sky-300 rounded-sm" placeholder="Email" />
                <input value={UserAddress} onChange={(e)=>setUserAddress(e.target.value)} type="text" className="w-full m-2 outline-2 py-1.5 p-2 outline-sky-300 rounded-sm" placeholder="Address" />

            
            </span>
            <span className="flex gap-2">
                <button onClick={()=>setIsShowUser(false)} className="py-1 cursor-pointer hover:bg-gray-200 p-2 px-3 rounded-md border border-gray-400">Cencel</button>
                <button onClick={UploadUser} className="py-1.5 cursor-pointer p-2 px-4 rounded-md border text-white border-sky-400 bg-sky-400">Save</button>
            
            </span>

            </div>
            </div>
        )}

        <div className="bg-gray-200/85 h-25  rounded-md m-3">
        <div className="p-3 flex justify-between items-center">
            <span className="">
                <h1 className="text-semibold">What are you looking for?</h1>
                <input type="text" value={searchUser} onChange={(e)=>setSearchUser(e.target.value)} className="bg-white mt-2 px-6 focus:outline-sky-200 py-2 border border-white rounded-sm" placeholder="Search User.."/>
            </span>
            <span className="hidden md:block">
            <h1 className="border rounded-lg w-20 border-gray-400 p-1 text-center"><i className="fa-solid fa-filter"></i>filter</h1>
            </span>
        </div>
        </div>

 <div className="border border-gray-300 rounded-md m-3">
    <div className="m-3 flex justify-between">
        <span className="font-semibold">User</span>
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
        alt={item.name}
        className="w-full h-45 object-cover"
      />

      {/* Content */}
      <div className="p-4 space-y-2">
        <h1 className="text-2xl font-bold text-gray-800">
          {item.email}
        </h1>

        <p className="text-sm text-gray-500">
          <button className={item.status==="verified"?"bg-green-400 p-1 rounded-md":"bg-red-400 p-1 rounded-md"}>{item.status}</button>
        </p>

        <div className="flex justify-between text-sm mt-3">
          <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-lg">
            Total: {item.totalOrders}
          </span>

          <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-lg">
            Active: {item.activeOrders}
          </span>
        </div>

        <div className="mt-2">
          <span className="bg-green-100 text-green-700 px-2 py-1 rounded-lg text-sm">
            Delivered: {item.deliveredOrders}
          </span>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-5">
          <button onClick={()=>{setid(item.id),SetDeleteUser(true)}} className="flex-1 cursor-pointer bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl transition">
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
        <th className="p-3 text-left">Email</th>
        <th className="p-3 text-left">Address</th>
        <th className="p-3 text-left">Status</th>
        <th className="p-3 text-left">Trip</th>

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
              alt={item.name}
              className="w-12 h-12 rounded-lg object-cover"
            />
          </td>

          <td className="p-3 font-medium">{item.name}</td>

          <td className="p-3 text-gray-500">
            {item.email}
          </td>

          <td className="p-3">{item.address}</td>

          <td className="p-3">
          <button className={item.status==="verified"?"bg-green-400 p-1 w-20 rounded-md":"w-20 bg-red-400 p-1 rounded-md"}>{item.status}</button>

          </td>

          <td className="p-3">{item.trip}</td>

          {/* Actions */}
          <td className="p-3">
            <div className="flex items-center justify-center gap-4">
              
              <button onClick={()=>{setid(item.id),SetDeleteUser(true)}} className="cursor-pointer text-red-500 hover:text-red-700">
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
  {deleteUser&&(
    
<div className=" fixed inset-0 flex justify-center items-center z-50  flex-col bg-black/40 ">
<div className="flex flex-col  ">
<div className="bg-sky-400 rounded-t-2xl h-12  w-80"><h1 className="text-lg m-3 font-bold text-white">Delete</h1></div>
</div>
<div className="bg-white w-80 h-35 rounded-b-2xl text-center"><br/>
    <p className="text-center">You can only temporarily delete items. Permanent delete is only allowed for admin</p>
    <div className="flex gap-3 mt-3 justify-center">
        <button onClick={()=>SetDeleteUser(false)} className=" border hover:bg-gray-200 cursor-pointer border-gray-300 rounded-md px-3 p-2">Cencel</button>
        <button onClick={DeleteItem} className=" border border-yellow-400 rounded-md hover:bg-yellow-500  cursor-pointer px-3 bg-yellow-400 p-2">Delete</button>

    </div>
</div>
</div>
)}
        </main>
        </>
    )
 }


 export default UserPage