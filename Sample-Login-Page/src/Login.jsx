
import { Link, NavLink } from "react-router-dom";
import {BiUser} from "react-icons/bi";
import {AiOutlineUnlock} from "react-icons/ai";

function Login() {
    return (
        <div>
            <div className="bg-slat-800 border border-slat-400 rounded-md p-8 shadow-lg backdrop-filter backdrop-blur-sm bg-opacity-30 relative ">
                <h1 className="text-4xl text-white font-bold text-center mb-6">Login</h1>
                <form action="">
                    <div className="relative my-7">
                        <input type="email"className="block w-72 py-2.3 pl-2 px-0 text-base text-white bg-transparent border-0 border-b-2 border-[#3E6B5E] appearance-none focus:outline-none focus:text-white focus:ring-0 focus:border-[#3af889] peer" placeholder=""
                        />
                        <label htmlFor="" className="absolute text-sm text-white duration-300 transform -translate-y-6 scale-75 top-0 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#3af889] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                            Your Email
                        </label>
                        <BiUser className="absolute top-0 right-2 " />
                    </div>

                    <div className="relative my-7">
                        <input type="password" className="block w-72 py-2.3 pl-2 px-0 text-base text-white bg-transparent border-0 border-b-2 border-[#3E6B5E] appearance-none focus:outline-none focus:text-white focus:ring-0 focus:border-[#3af889] peer" placeholder=""
                        />
                        <label htmlFor="" className="absolute text-sm text-white duration-300 transform -translate-y-6 scale-75 top-0 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#3af889] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                            Your Password
                        </label>
                        <AiOutlineUnlock className="absolute top-0 right-2 " />
                    </div>

                    <div className="flex justify-between text-sm text-white">
                        <div className="flex gap-2 items-center">
                            <input type="checkbox" name="" id="" className="accent-[#3af889]" />
                            <label htmlFor="">Remember Me</label>
                        </div>
                        <span className="text-[#3af889] hover:text-[#31d374]" > <Link to="#">Forgot Password</Link></span>
                    </div>
                    <button type="submit" className="w-full mb-4 text-[18px] mt-6 rounded-full bg-white text-emerald-800 hover:bg-[#27AE60] active:bg-[#155530] hover:text-white py-2 transition-colors duration-500 cursor-pointer">Login</button>
                    <div >
                        <span className="flex gap-3 ml-5 ">Don't have an account? <Link to="/Register" className="text-[#3af889] hover:text-[#31d374] ">Register</Link></span>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Login