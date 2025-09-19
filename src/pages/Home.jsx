import React, { useState,useEffect } from 'react';
import { database, ref, push, set, auth, db } from '../init-firebase/init-firebase';  
import { doc, onSnapshot } from "firebase/firestore";
import '../styles/home.css'
import { signOut, GoogleAuthProvider, signInWithPopup ,  FacebookAuthProvider    } from "firebase/auth";


function Home() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const SignInwithGoogle=()=>{
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider)
  .then((result) => {
    // This gives you a Google Access Token. You can use it to access the Google API.
    const credential = GoogleAuthProvider.credentialFromResult(result);
    const token = credential.accessToken;
    // The signed-in user info.
    const user = result.user;
    console.log(user)
    // IdP data available using getAdditionalUserInfo(result)
    // ...
  }).catch((error) => {
    // Handle Errors here.
    const errorCode = error.code;
    const errorMessage = error.message;
    // The email of the user's account used.
    const email = error.customData.email;
    // The AuthCredential type that was used.
    const credential = GoogleAuthProvider.credentialFromError(error);
    // ...
  });

  }
const Signout=()=>{
    signOut(auth).then(() => {
        // Sign-out successful.
        alert('signout !')
        window.location.href='signup'
      }).catch((error) => {
        // An error happened.
        alert('sorry')
      });
}

  return (
    <div>
      <h1>User Data Form</h1>
      <form  className='.form-container'>
        <div>
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}  
            required
          />
        </div>
        <div>
          <label htmlFor="email" >Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}  
            required
          />
        </div>
        <div>
          <label htmlFor="phone">Phone:</label>
          <input
            type="tel"
            id="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}  
            required
          />
        </div>
        <button type="submit">Submit</button><br/><br/>
        <button onClick={Signout}> SignOut</button><br/><br/>
        <button onClick={ SignInwithGoogle}>Login with google</button><br/><br/>



      </form>
    </div>
  );
}

export default Home;
