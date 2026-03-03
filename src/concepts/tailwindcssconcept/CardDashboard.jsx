import { MdAttachMoney, MdChat, MdPeople, MdShoppingCart } from "react-icons/md"

import TableDashboard from "./TableDashboard"

const CardDashboard=()=>{
    const cards=[
        { title: "Total clients", value: "6389", icon: <MdPeople />, bg: "bg-orange-100",color: "text-orange-600"},
        {title: "Account balance", value: "$ 46,760.89", icon: <MdAttachMoney />, bg: "bg-green-100",  color: "text-green-600"},
        {title: "New sales",value: "376",icon: <MdShoppingCart />,bg: "bg-blue-100",color: "text-blue-600"},
        {title: "Pending contacts", value: "35", icon: <MdChat />, bg: "bg-blue-100",color: "text-blue-600"}
         ]
    return(
        <div className="p-6">
            <h1 className="text-xl font-bold text-gray-800 relative inline-block mb-2">Dashboard</h1>
<div className= "w-250 h-15 bg-purple-600 text-white rounded-xl p-5 flex justify-between items-center">
        <p>* Star this Project on GitHub</p>
        <button className=" color-white px-4 py-2 rounded-lg">
          View more
        </button>
      </div>
            <div className="grid grid-cols-4 gap-6 mt-3">
        {cards.map((item, i) => (
          <div key={i} className="bg-white p-4 rounded-xl shadow-sm shadow-gray-400 flex justify-evenly">
             <div className={`w-12 h-12 flex items-center justify-center rounded-full text-2xl ${item.bg} ${item.color}`}>
              {item.icon}
            </div>
            <div>
              <p className="text-gray-600 text-sm">{item.title}</p>
              <h2 className="font-bold text-xl">{item.value}</h2>
            </div>
           
          </div>
        ))}
      </div>
      
         <TableDashboard/>
     
       

        </div>
       

    )
}
export default CardDashboard