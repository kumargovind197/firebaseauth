
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "../pages/about";
import Home from "../pages/Home";

import Adddata from "../pages/adddata";
import App from "../App";
import { Signup } from "../pages/signup";
import { Login } from "../pages/login";
import LoginDesign from "../Logindesign";


const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<App />} />
        <Route path="/data" element={<Adddata/>}/>
        <Route path="/login" element={<Login/>}  />
        <Route path="/home" element={<Home />} />
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/designlogin" element={<LoginDesign/>}/>
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
