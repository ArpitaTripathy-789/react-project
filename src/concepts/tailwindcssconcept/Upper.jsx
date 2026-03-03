import { FaMoon } from "react-icons/fa"
import { FiSearch } from "react-icons/fi"
import { IoNotifications } from "react-icons/io5"


const Upper=()=>{
    return(
        <div className="w-full h-15 bg-white px-7 flex items-center justify-between">
            <div className="w-4/6 bg-gray-300 flex items-center px-4 py-2 rounded-lg">
                <FiSearch className="text-xl text-gray-700" />
                <input type="text" placeholder="search here" className="w-full text-sm ml-3 outline-none bg-transparent"/>
            </div>
            <div className="flex items-center gap-5">
                <FaMoon className="cursor-pointer text-2xl text-purple-900" />
                <IoNotifications className="cursor-pointer text-2xl text-purple-900" />
                <img src="https://i.pinimg.com/736x/8d/cd/48/8dcd488ac17b506f644e643cf78e3ab5.jpg" className="w-10 h-10 rounded-full object-cover"/>


            </div>

        </div>

    )
}
export default Upper