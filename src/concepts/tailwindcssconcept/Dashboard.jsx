import React from 'react'
import { IoHomeOutline,IoCardOutline  } from "react-icons/io5";
import { LuFileSpreadsheet } from "react-icons/lu";
import { RiPieChart2Line } from "react-icons/ri";
import { SiModal } from "react-icons/si";
import { GiPowerButton } from "react-icons/gi";
import { LiaTableSolid } from "react-icons/lia";
import { MdPages } from "react-icons/md";
import Upper from './Upper';
import CardDashboard from './CardDashboard';


const Dashboard = () => {
    const menus = [
    { id: 1, name: "Dashboard", icon: IoHomeOutline },
    { id: 2, name: "Forms", icon: LuFileSpreadsheet  },
    { id: 3, name: "Cards", icon: IoCardOutline  },
    {id:4,name:"Charts",icon:RiPieChart2Line},
    {id:5,name:"Buttons",icon:GiPowerButton},
    {id:6,name:"Models",icon:SiModal},
    {id:7,name:"Tables",icon:LiaTableSolid },
    {id:8,name:"Pages",icon:MdPages}
  ];

  return (
    <div className='flex h-screen'>
      <div className='w-1/5  flex flex-col'>
      <div className='text-2xl font-bold pl-6 pt-2'>Windmill</div>
      <ul className='flex flex-col font-semibold gap-4 pl-6 pt-6'>
          {menus.map((menu) => {
            const Icon = menu.icon;  
            return (
              <li
                key={menu.id}
                className="flex items-center gap-3 p-2 rounded hover:bg-violet-500 cursor-pointer transition"
              >
                <Icon size={20} />
                {menu.name}
              </li>
            );
          })}
        </ul>
       <div className=' p-6'>
          <button className='w-full h-12 bg-violet-500 text-white rounded-lg hover:bg-violet-700 transition'>
            Create Account
          </button>
        </div>
        </div>
      <div className='w-4/5 bg-gray-100 flex flex-col'>
      <Upper/>
      <CardDashboard/>
     </div>
    </div>
  )
}

export default Dashboard
