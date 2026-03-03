import React, { useEffect, useState } from "react";

const TableDashboard=()=>{
  const [clients, setClients] = useState([]);
   const statusStyle = {
    primary: "bg-blue-100 text-blue-600",
    danger: "bg-red-100 text-red-600",
    success: "bg-green-100 text-green-600",
    warning: "bg-orange-100 text-orange-600"
  }
  useEffect(() => {
  fetch("https://api.github.com/users")
    .then(res => res.json())
    .then(data => {

      const formatted = data.map(user => ({
        img: user.avatar_url,       
        name: user.login,          
        about: user.html_url,      
        amount: "$0",
        status: "primary",
        date: "Today"
      }));

      setClients(formatted);
    })
    .catch(err => console.log(err));

}, []);
    return(
         <div className="bg-white rounded-xl shadow-sm p-6 mt-8">
          <div className="max-h-[300px] overflow-y-auto">
            <table className="w-full">
                 <thead className="text-gray-500 text-sm border-b">
                    <tr>
            <th className="text-left pb-3">Client</th>
            <th className="text-left pb-3">Amount</th>
            <th className="text-left pb-3">Status</th>
            <th className="text-left pb-3">Date</th>
          </tr>
                 </thead>
                  <tbody>
          {clients.map((client, i) => (
            <tr key={i} className="border-b last:border-none">
                <td className="py-2 flex items-center gap-3">
                <img
                  src={client.img}
                  alt={client.name}
                  className="w-9 h-9 rounded-full object-cover"
                />
                 <div>
                  <p className="font-semibold text-gray-800">
                    {client.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {client.about}
                  </p>
                </div>
              </td>
                            <td className="text-gray-700 font-medium">
                {client.amount}
              </td>

               <td>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${statusStyle[client.status]}`}
                >
                  {client.status}
                </span>
              </td>
              <td className="text-gray-600">
                {client.date}
              </td>

            </tr>
          ))}
        </tbody>
            </table>
         </div>
         </div>

    )
}
export default TableDashboard