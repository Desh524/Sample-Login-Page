
import { Routes, Route } from "react-router-dom";
import loginBg from './assets/Loginbg.jpg';
import Login from './Login';
import Register from "./Register";


function App() {

  return (
    <div className="text-white h-[100vh] flex justify-center items-center relative w-screen h-screen overflow-hidden">
      

      <img
        src={loginBg}
        alt="Login Background"
        className="absolute inset-0 w-full h-full object-cover -z-10"

      />
      <Routes>
        <Route path="Login" element={<Login/>}></Route>
        <Route path="Register" element={<Register/>}></Route>
      </Routes>
     
      
      
    </div>
    
    
  );
}

export default App;
