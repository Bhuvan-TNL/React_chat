import { useEffect, useState, useContext } from "react";
import { io } from "socket.io-client";
import { AuthContext } from "./App";

export default function Chat(){
  const { token } = useContext(AuthContext);
  const [msg,setMsg] = useState("");
  const [list,setList] = useState([]);

  useEffect(()=>{
    const socket = io("/",{auth:{token}});
    socket.on("message:new",(m)=>setList(l=>[...l,m]));
    return ()=>socket.disconnect();
  },[token]);

  return(
    <div>
      {list.map((m,i)=><div key={i}>{m.from}: {m.text}</div>)}
      <input value={msg} onChange={e=>setMsg(e.target.value)} />
    </div>
  );
}
