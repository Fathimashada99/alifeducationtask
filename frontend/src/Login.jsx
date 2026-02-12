import React,{useState} from 'react';
import api from "./api";
import { useNavigate } from 'react-router-dom';
function Login() {
    const [username,setUsername]=useState("");
    const[password,setPassword]=useState("");
    const navigate=useNavigate();

    const login=async()=>{
        
             if (username && password) {
           // const res=await api.post("/login",{username,password});
            localStorage.setItem("token", "dummy-token");
            navigate("/users"); 
        } else {
            alert("Please enter username and password");
        }
            
    }
  return (
    <div>
      <h2>Login</h2>
      <input placeholder='Username' value={username} onChange={e=>setUsername(e.target.value)}/>
      <input type='password' value={password} placeholder='password' onChange={e=>setPassword(e.target.value)}/>
      <button onClick={login}>Login</button>
    </div>
  )
}

export default Login;
