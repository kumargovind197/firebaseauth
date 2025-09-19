// import React,{useState} from "react";
// import '../styles/styles.css'
// import {createUserWithEmailAndPassword } from "firebase/auth";
// import { auth } from "../init-firebase/init-firebase";
// import { useNavigate } from "react-router-dom";

// const SignUp=()=>{
//     const navigate = useNavigate()

//     const [email,setemail]=useState('')
//     const [password,setpassword]=useState('')

//     const RegisterFirst=()=>{
//     if (email && password) {
//         alert('congrats')
//         createUserWithEmailAndPassword(auth, email, password)
//   .then((userCredential) => {
//     // Signed up 
//     const user = userCredential.user;
//     console.log(user)
//     window.location.href='Home'
//   })
//   .catch((error) => {
//     const errorCode = error.code;
//     const errorMessage = error.message;
//     console.log(errorMessage)
//   });
//     }
//     else{
//         alert('fill the data first')
//         // window.location.href='signup'
        
//     }
//     }
//     return(
//        <div className="form-box">
//              <h2>Sign Up</h2>
//         <form  action="#" method="POST">
//             <div className="input-box">
//             <input type="email" name="email" value={email} onChange={(e)=>setemail(e.target.value)} />
//             </div>
//             <div className="input-box">
//             <input type="password" name="password" value={password} onChange={(e)=>setpassword(e.target.value)}/>
//             </div>
           
            
//             <div className="submit-btn">
//             <button onClick={RegisterFirst}>Register Now</button>
//             </div>      
//             <div className="login-link">
//                 <p>Already have an account? <button onClick={()=>navigate('/Login')}>login</button></p>
//             </div>
//         </form>

//        </div>
       
        
        
   
//     )

// }

// export default SignUp 


// import React, { useState } from "react";
// import '../styles/styles.css';
// import { createUserWithEmailAndPassword } from "firebase/auth";
// import { auth } from "../init-firebase/init-firebase";
// import { useNavigate } from "react-router-dom";

// const SignUp = () => {
//     const navigate = useNavigate();

//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');
//     const [error, setError] = useState('');  // State to store error message
//     const [isLoading, setIsLoading] = useState(false);  // State for loading indicator

//     const RegisterFirst = async (e) => {
//         e.preventDefault();  // Prevent default form submission

//         if (!email || !password) {
//             setError('Please fill in all fields');  // Error handling for empty fields
//             return;
//         }

//         setIsLoading(true);  // Set loading state to true when request is being processed
//         try {
//             const userCredential = await createUserWithEmailAndPassword(auth, email, password);
//             const user = userCredential.user;
//             console.log(user);  // Log user details
//             setIsLoading(false);  // Reset loading state
//             navigate('/home');  // Redirect to home page after successful signup
//         } catch (error) {
//             setIsLoading(false);  // Reset loading state
//             setError(error.message);  // Display error message
//             console.error(error.message);  // Log error message
//         }
//     };

//     return (
//         <div className="form-box">
//             <h2>Sign Up</h2>
//             <form onSubmit={RegisterFirst}> {/* Use onSubmit instead of onClick */}
//                 <div className="input-box">
//                     <input 
//                         type="email" 
//                         placeholder="Enter your email" 
//                         value={email} 
//                         onChange={(e) => setEmail(e.target.value)} 
//                         required 
//                     />
//                 </div>
//                 <div className="input-box">
//                     <input 
//                         type="password" 
//                         placeholder="Enter your password" 
//                         value={password} 
//                         onChange={(e) => setPassword(e.target.value)} 
//                         required 
//                     />
//                 </div>

//                 {/* Display error message if there's an error */}
//                 {error && <div style={{ color: 'red', textAlign: 'center', marginBottom: '10px' }}>{error}</div>}

//                 <div className="submit-btn">
//                     <button type="submit" disabled={isLoading}>
//                         {isLoading ? 'Registering...' : 'Register Now'} {/* Show loading state */}
//                     </button>
//                 </div>

//                 <div className="login-link">
//                     <p>Already have an account? <button onClick={() => navigate('/Login')}>Login</button></p>
//                 </div>
//             </form>
//         </div>
//     );
// };

// export default SignUp;


import React from "react";
import { Helmet } from "react-helmet";
import { SignupComp } from "../components/signup-login";


function Signup() {
  return (
    <div className="AppHome">
      <Helmet>
        <title>Signup</title>
      </Helmet>
      <SignupComp></SignupComp>
    </div>
  );
}

export { Signup };