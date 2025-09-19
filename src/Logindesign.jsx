import React ,{useState}from "react";

import '../src/desi.css'
const LoginDesign=()=>{

    const [username,setusername]=useState('')
    const [email,setemail]=useState('')
    const [password,setpassword]=useState('')

    const Signup=()=>{
        if (username,email,password) {
            alert('Congrats')
            
        }
        else{
            alert('Fill the inputs first')
        }
    }
    return(
        <div class="section">
		<div class="container">
			<div class="row full-height justify-content-center">
				<div class="col-12 text-center align-self-center py-5">
					<div class="section pb-5 pt-5 pt-sm-2 text-center">
						<h6 class="mb-0 pb-3"><span>Log In </span><span>Sign Up</span></h6>
			          	<input class="checkbox" type="checkbox" id="reg-log" name="reg-log"/>
			          	<label for="reg-log"></label>
						<div class="card-3d-wrap mx-auto">
							<div class="card-3d-wrapper">
								<div class="card-front">
									<div class="center-wrap">
										<div class="section text-center">
											<h4 class="mb-4 pb-3">Log In</h4>
											<div class="form-group">
                                                <input type="email" name="email" className="form-style" value={email} onChange={(e)=>setemail(e.target.value)} placeholder="Enter Your Email" autoComplete="off" />
												<i class="input-icon uil uil-at"></i>
											</div>	
											<div class="form-group mt-2">
                                                <input type="password" name="password" className="form-style" value={password} onChange={(e)=>setpassword(e.target.value)} placeholder="Enter Your Password" autoComplete="off" />
												<i class="input-icon uil uil-lock-alt"></i>
											</div>
											<a href="#" class="btn mt-4">submit</a>
                            				<p class="mb-0 mt-4 text-center"><a href="#0" class="link">Forgot your password?</a></p>
				      					</div>
			      					</div>
			      				</div>
								<div class="card-back">
									<div class="center-wrap">
										<div class="section text-center">
											<h4 class="mb-4 pb-3">Sign Up</h4>
											<div class="form-group">
												{/* <input type="text" name="logname" class="form-style" placeholder="Your Full Name" id="logname" autocomplete="off"> */}
                                                <input type="text" name="text" value={username} onChange={(e)=>setusername(e.target.value)} className="form-style" placeholder="Enter Your Name" autoComplete="off" />
												<i class="input-icon uil uil-user"></i>
											</div>	
											<div class="form-group mt-2">
												{/* <input type="email" name="logemail" class="form-style" placeholder="Your Email" id="logemail" autocomplete="off"> */}
                                                <input type="email" name="email" className="form-style" value={email} onChange={(e)=>setemail(e.target.value)} placeholder="Enter Your Email" autoComplete="off" />
												<i class="input-icon uil uil-at"></i>
											</div>	
											<div class="form-group mt-2">
												{/* <input type="password" name="logpass" class="form-style" placeholder="Your Password" id="logpass" autocomplete="off"> */}
                                                <input type="password" name="password" className="form-style" value={password} onChange={(e)=>setpassword(e.target.value)} placeholder="Enter Your Password" autoComplete="off" />
												<i class="input-icon uil uil-lock-alt"></i>
											</div>
											<a href="#" class="btn mt-4" onClick={Signup}>submit</a>
				      					</div>
			      					</div>
			      				</div>
			      			</div>
			      		</div>
			      	</div>
		      	</div>
	      	</div>
	    </div>
	</div>
    )
}

export default LoginDesign