import React from "react";
import {
  PieChart, Pie, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  ResponsiveContainer,
   LineChart,
  Line,
  Legend,
} from "recharts";
function HomePage(){
    const companydetail=[
        {
    Title: 'Company Revenue',
    icon: 'fa-solid fa-arrow-up-right-dots text-green-400',
    dollar: 5300
  },
  {
    Title: 'Total Packages',
    icon: 'fa-solid fa-box text-blue-400',
    dollar: 1546
  },
  {
    Title: 'Total Delivered',
    icon: 'fa-solid fa-truck-fast text-purple-400',
    dollar: 412
  },
  {
    Title: 'Total Trips',
    icon: 'fa-solid fa-plane-departure text-orange-400',
    dollar: 2115
  }
    ];
    const data = [
  { name: "Free Users", value: 590, fill: "blue" },
  { name: "Subscribers", value: 200, fill: "#eab308" },
];
const data3 = [
  { name: "Jan", uv: 400, pv: 240 },
  { name: "Feb", uv: 300, pv: 139 },
  { name: "Mar", uv: 200, pv: 980 },
  { name: "Apr", uv: 278, pv: 390 },
  { name: "May", uv: 189, pv: 480 },
];
const data2 = [
  { name: "trips", value: 700 ,fill: "#eab308" },
  { name: "couriers", value: 320 ,fill: "blue" },
  { name: "trips", value: 400 ,fill: "#eab308" },
  { name: "couriers", value: 900,fill: "blue" },
];

const COLORS = ["#3b82f6", "#facc15"]; // blue-500, yellow-400
    return(
        <>
<main className="ml-21 p-3">
    <div><h1 className="text-2xl font-bold">Dashboard</h1></div><br/>

    <div className="">
        <div className="flex flex-col justify-center md:justify-start">
            <div className="flex gap-4 flex-wrap">
               {companydetail.map((items,index)=>(
                <span key={index} className="bg-gray-200/85 w-50 m-2 p-2 rounded-md items-center justify-between flex gap-1">
                <span className="m-2">
                    <p className="text-xs">{items.Title}</p>
                    <h1 className="text-lg font-bold">${items.dollar}</h1>
                </span>
                <span className="text-3xl bg-gray-100 p-1 rounded-sm">
                    <i className={items.icon}></i>
                </span>

                </span>
               ))}
            </div>
         
<div className=" m-2 flex flex-wrap gap-4">

  {/* Pie Chart Card */}
  <div className="bg-gray-200/85 w-full sm:w-[48%] lg:w-[30%] h-80 rounded-2xl p-3">
    <h1 className="text-lg font-bold mb-2">Total Subscriber</h1>

    <ResponsiveContainer width="100%" height="90%">
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          cx="50%"
          cy="50%"
          outerRadius={80}
        />
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  </div>

  {/* Bar Chart Card */}
  <div className="bg-gray-200/85 w-full  sm:w-[48%] lg:w-[60%] h-80 rounded-2xl p-3">
    <h1 className="text-lg font-bold mb-2">Revenue Earned</h1>

    <ResponsiveContainer width="100%" height="90%">
      <BarChart data={data2}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="value" fill="#3b82f6" radius={[8,8,0,0]} />
      </BarChart>
    </ResponsiveContainer>
  </div>

</div>
            </div>
           <div className="w-180 bg-gray-200/85 p-2 rounded-2xl h-80">
  <LineChart width={600} height={300} data={data3}>
    <XAxis dataKey="name" />
    <YAxis />
    <Tooltip />

    <Line
      type="monotone"
      dataKey="uv"
      stroke="blue"
      strokeWidth={3}
      dot={false}
    />

    <Line
      type="monotone"
      dataKey="pv"
      stroke="#eab308"
      strokeWidth={3}
      dot={false}
    />
  </LineChart>
</div>
        </div>
    
</main>
        </>
    )
}

export default HomePage