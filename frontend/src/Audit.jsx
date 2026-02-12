import React,{useEffect,useState} from 'react';
import api from "./api";

function Audit() {
    const[logs,setLogs]=useState([]);
    useEffect(()=>{
        api.get("/audit").then(res=>setLogs(res.data));
    },[]);
  return (
    <div>
      <h2>Audit Logs</h2>
       {logs.map(l=><div key={l.id}>{l.action}-{l.performedBy}-{l.targetUser}-{new Date(l.timestamp).toLocaleString()}</div>)}
    </div>
  );
}

export default Audit;
