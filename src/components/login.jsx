import React,{useContext,useState} from "react";
import UserContext from "../context/themecontext";


const LogIn=()=>{
    const [username,setusername] = useState('')
    const [password,setpassword] = useState('')
    const {Setuser} = useContext (UserContext)
    const Submit=(e)=>{
       e.preventDefault()
       Setuser({username,password})
    }
    return(
        <div>
            <h2>
                Login
            </h2>
            <input type="text" 
            value={username} onChange={(e)=>setusername(e.target.value)} placeholder="Username"/><br/><br/>
            <input type="password" 
            value={password} onChange={(e)=>setpassword(e.target.value)} placeholder="password"/><br/><br/>
            <button onClick={Submit}>Submit</button>
        </div>
    )
}
export default LogIn