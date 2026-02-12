import React from 'react';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Login from "./Login";
import Users from "./Users";
import CreateUser from "./CreateUser";
import Audit from "./Audit";

function App() {
  return (
    
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login/>}/>
      <Route path="/users" element={<Users/>}/>
      <Route path="/create" element={<CreateUser/>}/>
      <Route path="/audit" element={<Audit/>}/>
    </Routes>
    </BrowserRouter>
  
  );
}

export default App;

