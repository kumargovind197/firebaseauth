import React , { useContext, useState } from "react";
import { Helmet } from "react-helmet";
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import InputGroup from 'react-bootstrap/InputGroup';
import { useNavigate } from 'react-router-dom';
import Mycontext from "../context/themecontext";



function LoginComp() {
    const navigate = useNavigate()
    return (
    <div className="_AppLogin">
      <Helmet>
        <title>Login</title>
      </Helmet>
      <section className="_InputSection">
      <p className="fs-4">Sign In <br />
      
      <span style={{fontSize: "12px"}}>Welcome, please sign in to continue</span>
      </p>
      <InputGroup className="mb-3">
        <Form.Control
          aria-label="Default"
          type="email"
          placeholder="Email :"
          className="_inputs"
          aria-describedby="inputGroup-sizing-default"
        />
      </InputGroup>
      <InputGroup className="mb-3">
        <Form.Control
          aria-label="Default"
          placeholder="Password :"
          type="password"
          className="_inputs"
          aria-describedby="inputGroup-sizing-default"
        />
      </InputGroup>
      <Button variant="primary" type="button">Sign In</Button>
      <p>You don't have an already account ?</p><b onClick={()=> navigate("/signup")}><a href="#">SignUp</a></b>
      </section>
    </div>
  );
}

function SignupComp() {
  const { SignUpEmailAndPassword , userName , setuserName , 
    email , setemail , password , setpassword } = useContext(Mycontext);
    console.log(userName)
    console.log(email)
    console.log(password)
  const navigate = useNavigate()
  return (
    <div className="AppSignup">
      <Helmet>
        <title>Sign-Up</title>
      </Helmet>
      <div className="_AppLogin">
      <section className="_InputSection">
      <p className="fs-4">Sign Up <br />
      
      <span style={{fontSize: "12px"}}>Welcome, please sign up to continue</span>
      </p>
      <InputGroup className="mb-3">
        <Form.Control
          onChange={(e)=> setuserName(e.target.value)}
          value={userName}
          aria-label="Default"
          type="text"
          placeholder="Name :"
          className="_inputs"
          aria-describedby="inputGroup-sizing-default"
        />
      </InputGroup>
      <InputGroup className="mb-3">
        <Form.Control
          onChange={(e)=> setemail(e.target.value)}
          value={email}
          aria-label="Default"
          type="email"
          placeholder="Email :"
          className="_inputs"
          aria-describedby="inputGroup-sizing-default"
        />
      </InputGroup>
      <InputGroup className="mb-3">
        <Form.Control
          onChange={(e)=> setpassword(e.target.value)}
          value={password}
          aria-label="Default"
          placeholder="Password :"
          type="password"
          className="_inputs"
          aria-describedby="inputGroup-sizing-default"
        />
      </InputGroup>
      <Button variant="primary" type="button" onClick={()=> SignUpEmailAndPassword()}>Sign Up</Button>
      <p>You have an already account ?</p><b onClick={()=> navigate("/")}><a href="#">SignIn</a></b>
      </section>
    </div>
    </div>
  );
}

export { LoginComp , SignupComp };