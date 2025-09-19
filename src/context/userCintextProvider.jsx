import React,{useState} from "react";
import Mycontext from "./themecontext";
import { auth,createUserWithEmailAndPassword, } from "../init-firebase/init-firebase";
import { updateProfile } from "firebase/auth/web-extension";

const Myprovider=({children})=>{
    const [username,setusername]=useState('')
    const [email,setemail]=useState('')
    const [password,setpassword]=useState('')


     const SignUpEmailAndPassword=()=>{
        createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        alert("Then Working");
        // Signed up
        const user = userCredential.user;
        console.log(user);
        updateProfile(auth.currentUser, {
          displayName: username,
        });
      })
      .catch((error) => {
        alert("Error Working");
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorMessage);
      });
     }
     return (
        <Mycontext.Provider
          value={{
            SignUpEmailAndPassword,
            username,
            setusername,
            email,
            setemail,
            password,
            setpassword,
          }}
        >
          {children}
        </Mycontext.Provider>
      );
}
export default Myprovider