import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", path: "/Dashboard", icon: "fa-house" },
  { name: "Categories", path: "/Categories", icon: "fa-layer-group" },
  { name: "Package", path: "/Packages", icon: "fa-box" },
  { name: "Trip", path: "/Trip", icon: "fa-plane" },
  { name: "Orders", path: "/Orders", icon: "fa-cart-shopping" },
  { name: "Users", path: "/Users", icon: "fa-users" },
  { name: "Sport Tickets", path: "/SportTickets", icon: "fa-ticket" },
  { name: "Setting", path: "/Setting", icon: "fa-gear" },
  
];

function Sidebar() {
  const [isHover, setHovered] = useState(null);

  return (
    <div className="bg-gray-100  rounded-r-2xl h-screen fixed w-20 flex flex-col items-center py-5">

      {/* Logo */}
      <img className="w-12 mb-10" src="/logo/Group 2370.png" />

      {/* Menu */}
      <div className="flex flex-col gap-3 md:gap-5">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            onMouseEnter={() => setHovered(item.name)}
            onMouseLeave={() => setHovered(null)}
            className={({ isActive }) =>
              `relative flex justify-center items-center  h-10 w-full   rounded-l-full transition ${
                isActive
                  ? "bg-white w-full px-7.5   text-sky-400 "
                  : "text-gray-500 hover:bg-gray-200"
              }`
            }
          >
            <i className={`fa-solid ${item.icon}`}></i>

            {/* Tooltip */}
            {isHover === item.name && (
              <span className="absolute z-50 left-16 mt-4 bg-black text-white text-xs px-2 py-1 rounded-md whitespace-nowrap">
                {item.name}
              </span>
            )}
          </NavLink>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;