import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "./App";

export default function Login(){
  const [username, setUsername] = useState("");
  const { setToken } = useContext(AuthContext);
  const navigate = useNavigate();

  async function submit(e){
    e.preventDefault();
    const res = await fetch("/auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username})});
    const data = await res.json();
    if(data.token){
      setToken(data.token);
      navigate("/chat");
    }
  }

  return(
    <form onSubmit={submit}>
      <input value={username} onChange={(e)=>setUsername(e.target.value)} placeholder="username"/>
      <button>Login</button>
    </form>
  );
}
