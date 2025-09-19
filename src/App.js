


import "./App.css";
import { Helmet } from "react-helmet";
import { Button } from 'react-bootstrap';
import Router from "./router";
// import Myprovider from "./context/userCintextProvider";
import LoginDesign from "./Logindesign";




function App() {
  return (
   <div>
      <LoginDesign/>
      <Router />
  
   </div>
    
  );
}

export default App;