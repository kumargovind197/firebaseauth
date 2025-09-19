import React,{useContext} from "react";
import UserContext from "../context/themecontext";

const Profile=()=>{
    const {user}=useContext(UserContext)
    if (!user) {
        return(
            <div>Please Login</div>
        )
    }else{
        <div>Wellcome{user.username}</div>
    }
        
   
}
export default Profile