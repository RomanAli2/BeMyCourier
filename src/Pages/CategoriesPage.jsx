import React, { useEffect, useState } from "react";
import '../App.css'
 function CategoriesPage(){
    const [isShowCategories,setIsShowCategories]=useState(false)
    const [AddCategoriesImage,setAddCategoriesImage]=useState('')
    const [AddCategoriesTitle,setAddCategoriesTitle]=useState('');

    const [categories,setCategories] =useState([
  {
    id: 1,
    title: "Electronics",
    addedDate: "02-12-2025",
    totalOrders: 343,
    activeOrders: 324,
    deliveredOrders: 432,
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
  },
  {
    id: 2,
    title: "Fashion",
    addedDate: "05-12-2025",
    totalOrders: 289,
    activeOrders: 190,
    deliveredOrders: 250,
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050",
  },
  {
    id: 3,
    title: "Furniture",
    addedDate: "07-12-2025",
    totalOrders: 198,
    activeOrders: 121,
    deliveredOrders: 170,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
  },
  {
    id: 4,
    title: "Gaming",
    addedDate: "09-12-2025",
    totalOrders: 410,
    activeOrders: 298,
    deliveredOrders: 380,
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e",
  },
  {
    id: 5,
    title: "Shoes",
    addedDate: "11-12-2025",
    totalOrders: 156,
    activeOrders: 102,
    deliveredOrders: 130,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
  },
  {
    id: 6,
    title: "Books",
    addedDate: "13-12-2025",
    totalOrders: 267,
    activeOrders: 145,
    deliveredOrders: 220,
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794",
  },
  {
    id: 7,
    title: "Sports",
    addedDate: "15-12-2025",
    totalOrders: 322,
    activeOrders: 201,
    deliveredOrders: 290,
    image:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b",
  },
  {
    id: 8,
    title: "Beauty",
    addedDate: "18-12-2025",
    totalOrders: 178,
    activeOrders: 111,
    deliveredOrders: 160,
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
  },
]);
const [iditem,setid]=useState(null)
const [deleteCategories,SetDeleteCategories]=useState(false)
const [searchCategories,setSearchCategories]=useState('')
const [FilterArray,setFilterArray]=useState([])
function UploadCategories(){
const newCategories=  {
    id:categories.length+1,
    title:AddCategoriesTitle,
    image:AddCategoriesImage,
    addedDate:Date.now(),
    activeOrders:0,
    deliveredOrders:0,
    totalOrders:0

    
  };
  setCategories([...categories,newCategories])
  setAddCategoriesImage('')
  setAddCategoriesTitle('')
  setIsShowCategories(false)
};
useEffect(()=>{
   setFilterArray(categories)
    if(searchCategories!==''){
  setFilterArray((categories)=>categories.filter((item)=>item.title.toLocaleLowerCase().includes(searchCategories.toLocaleLowerCase())))
}},[searchCategories,categories,[]])
function DeleteItem(){

setCategories((categories)=>categories.filter((item)=>item.id!==iditem));
SetDeleteCategories(false)}
const [ShowCards,setShowCards]=useState(false)
    return(
        <>
        <main className="ml-21 pt-35 md:pt-23 p-3">
        <div className="flex justify-between flex-wrap m-2">
        <span>
            <h1 className="text-2xl font-bold ">Categories</h1>
        </span>
        <span>
            <button onClick={()=>setIsShowCategories(true)}  className="text-white text-sm bg-sky-400 cursor-pointer hover:bg-sky-500 p-2 rounded-md">
              <i class="fa-solid fa-circle-plus"></i>  Add Categories
            </button>
        </span>
        </div>
        {isShowCategories&&(
            <div className="fixed inset-0 z-50 bg-black/40 justify-center flex flex-col items-center">
            <div className="bg-blue-500 rounded-t-2xl h-14 w-90 md:w-130 ">
                <h1 className="m-3 text-white font-bold">Add Categories</h1>
            </div>
            <div className="bg-white w-90 md:w-130 h-80 flex flex-col justify-center items-center rounded-b-2xl">
            <span>
                <h1 className="font-semibold">Upload Image</h1>
               <label className="w-28 h-28 rounded-full border border-sky-200 flex items-center justify-center cursor-pointer hover:bg-gray-100 transition">
    
    <i className="fa-solid fa-upload text-3xl text-sky-500"></i>

    <input  accept=".jpg,.jpeg,.png" onChange={(e)=>{
    const file = e.target.files[0]
    
    if(file){
      setAddCategoriesImage(URL.createObjectURL(file))
    }
  }}  type="file" className="hidden" />
  </label>
            </span>
            <span className="w-80 md:w-120 m-3 ">
                <label className="m-2 font-semibold">Title</label>
                <input value={AddCategoriesTitle} onChange={(e)=>setAddCategoriesTitle(e.target.value)} type="text" className="w-full m-2 outline-2 py-1 p-2 outline-sky-300 rounded-sm" placeholder="Tilte" />
            </span>
            <span className="flex gap-2">
                <button onClick={()=>setIsShowCategories(false)} className="py-1 cursor-pointer hover:bg-gray-200 p-2 px-3 rounded-md border border-gray-400">Cencel</button>
                <button onClick={UploadCategories} className="py-1.5 cursor-pointer p-2 px-4 rounded-md border text-white border-sky-400 bg-sky-400">Save</button>
            
            </span>

            </div>
            </div>
        )}

        <div className="bg-gray-200/85 h-25  rounded-md m-3">
        <div className="p-3 flex justify-between items-center">
            <span className="">
                <h1 className="text-semibold">What are you looking for?</h1>
                <input type="text" value={searchCategories} onChange={(e)=>setSearchCategories(e.target.value)} className="bg-white mt-2 px-6 focus:outline-sky-200 py-2 border border-white rounded-sm" placeholder="Search Categories.."/>
            </span>
            <span className="hidden md:block">
            <h1 className="border rounded-lg w-20 border-gray-400 p-1 text-center"><i className="fa-solid fa-filter"></i>filter</h1>
            </span>
        </div>
        </div>

 <div className="border border-gray-300 rounded-md m-3">
    <div className="m-3 flex justify-between">
        <span className="font-semibold">Categories</span>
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
          Added Date: {item.addedDate}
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
          <button onClick={()=>{setid(item.id),SetDeleteCategories(true)}} className="flex-1 cursor-pointer bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl transition">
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
        <th className="p-3 text-left">Added Date</th>
        <th className="p-3 text-left">Total Orders</th>
        <th className="p-3 text-left">Active Orders</th>
        <th className="p-3 text-left">Delivered Orders</th>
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
            {item.addedDate}
          </td>

          <td className="p-3">{item.totalOrders}</td>

          <td className="p-3">{item.activeOrders}</td>

          <td className="p-3">{item.deliveredOrders}</td>

          {/* Actions */}
          <td className="p-3">
            <div className="flex items-center justify-center gap-4">
              
              <button onClick={()=>{setid(item.id),SetDeleteCategories(true)}} className="cursor-pointer text-red-500 hover:text-red-700">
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
  {deleteCategories&&(
    
<div className=" fixed inset-0 flex justify-center items-center z-50  flex-col bg-black/40 ">
<div className="flex flex-col  ">
<div className="bg-sky-400 rounded-t-2xl h-12  w-80"><h1 className="text-lg m-3 font-bold text-white">Delete</h1></div>
</div>
<div className="bg-white w-80 h-35 rounded-b-2xl text-center"><br/>
    <p className="text-center">You can only temporarily delete items. Permanent delete is only allowed for admin</p>
    <div className="flex gap-3 mt-3 justify-center">
        <button onClick={()=>SetDeleteCategories(false)} className=" border hover:bg-gray-200 cursor-pointer border-gray-300 rounded-md px-3 p-2">Cencel</button>
        <button onClick={DeleteItem} className=" border border-yellow-400 rounded-md hover:bg-yellow-500  cursor-pointer px-3 bg-yellow-400 p-2">Delete</button>

    </div>
</div>
</div>
)}
        </main>
        </>
    )
 }


 export default CategoriesPage