// import React,{useState} from "react";
// import '../styles/styles.css'
// import {signInWithEmailAndPassword  } from "firebase/auth";
// import { auth } from "../init-firebase/init-firebase";
// import { useNavigate } from "react-router-dom";

// const LoginExistUser=()=>{
//     const navigate = useNavigate();

//     const [email,setemail]=useState('')
//     const [password,setpassword]=useState('')

//     const RegisterExistUser=()=>{
//         navigate('/login')
//     if (email && password) {
//         alert('congrats')
//         signInWithEmailAndPassword(auth, email, password)
//   .then((userCredential) => {
//     // Signed in 
//     const user = userCredential.user;
//     console.log(user)
//     // window.location.href='Home'
//   })
//   .catch((error) => {
//     const errorCode = error.code;
//     const errorMessage = error.message;
//     console.log(errorCode+errorMessage)

//   });
       
//     }
//     else{
//         alert('fill the data first')
//         // window.location.href='signup'
        
//     }
//     }
//     return(
//         <div className="form-box">
//         <h2>Login</h2>
//         <form method="POST">
//             <div className="input-box">
//               <input type="email" name="email" value={email} onChange={(e)=>setemail(e.target.value)} />
//             </div>
//             <div className="input-box">
//                <input type="password" name="password" value={password} onChange={(e)=>setpassword(e.target.value)} />
//             </div>
//             <div className="forgot-password">
//                 <a href="signup">Forgot Password?</a>
//             </div>
//             <div className="submit-btn">
//                 <button onClick={RegisterExistUser}>Login</button>
//             </div>
//             <div className="signup-link">
//                 <p>Don't have an account? <button onClick={()=>navigate('/Signup')}>Sign Up</button></p>
//             </div>
//         </form>
//     </div>


    
//     )

// }

// export default LoginExistUser
import React from "react";
import { Helmet } from "react-helmet";
import { LoginComp } from "../components/signup-login";


function Login() {
  return (
    <div className="AppHome">
      <Helmet>
        <title>Login</title>
      </Helmet>
      <LoginComp></LoginComp>
    </div>
  );
}

export { Login };