import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from '../components/api';
import { jwtDecode } from "jwt-decode";

function Login() {
  // const[email, setEmail] = useState("");
  // const[password, setPassword] = useState("");
  const location = useLocation();
  const [logindata, setLogindata] = useState({
    email:" ",
    password:" "
  })
  const navigate = useNavigate();
  function handlechange(e){
    e.preventDefault();
    setLogindata({
      ...logindata,
      [e.target.name]:e.target.value
  })
  }
  const formsubmit = async (e) => {
    // const registerdata = location.state
    e.preventDefault();
    try{
            const response = await API.post("/api/auth/login", logindata)
            if(response.data.success === true){
                localStorage.setItem("token",response.data.token)
                const decode = jwtDecode(response.data.token)
                if(decode.role === "admin"){
                  alert("login successfull")
                navigate("/admin/userDetails", {state: response.data.message})
                }
                else{
                  alert("Login successful")
                  navigate("/dashboard"),{state: response.data.message}
                }
            }
        }
        catch(error){
            console.log(error.response.data)
        }
  }
  return (
    <div className="h-screen bg-pink-100 flex justify-center items-center">
    {/* <input type="email" placeholder="Enter your email" required value={email} onChange={(e) => setEmail(e.target.value)} />
    <input type="password" placeholder="Enter your password" required value={password} onChange={(e) => setPassword(e.target.value)} />
    <button type="submit" onClick={ console.log({ email, password })}>Submit</button>
    <button type="submit" onClick={() => print()}>Submit</button>
    */}
    <form onSubmit={formsubmit} className="bg-white p-6 rounded-3xl shadow-2xl w-full max-w-sm " >
      <h2 className="text-2xl font-bold text-bold text-center mb-2"> Login</h2>
      <input type="email" placeholder="Enter your email" required name="email" onChange={handlechange} className="w-full border border-gray-300 p-1 mb-4 rounded-lg mb-1 text-sm" />
      <input type="password" placeholder="Enter your password" required name="password" onChange={handlechange} className="w-full border border-gray-300 p-1 mb-4 rounded-lg mb-1 text-sm" />
      <button type="submit" className="w-full bg-pink-500 text-white p-3 rounded-3xl hover:bg-blue-600">Submit</button> 
    </form>
    </div>
    );
}

export default Login