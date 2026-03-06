import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "../form.css";

function Login(){

const navigate = useNavigate();

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const handleLogin = () => {

const savedUser = JSON.parse(localStorage.getItem("user"));

if(!savedUser){
  alert("No account found. Please signup first.");
  return;
}

if(email === savedUser.email && password === savedUser.password){
  navigate("/profile");
}else{
  alert("Invalid email or password");
}

};

return(

<div>

<div className="form-title">
Signin to your PopX account
</div>

<p style={{color:"#777",fontSize:"14px",marginBottom:"25px"}}>
Lorem ipsum dolor sit amet,<br/>
consectetur adipiscing elit
</p>

<div className="form-group">
<label>Email Address</label>
<input
type="text"
placeholder="Enter email address"
onChange={(e)=>setEmail(e.target.value)}
/>
</div>

<div className="form-group">
<label>Password</label>
<input
type="password"
placeholder="Enter password"
onChange={(e)=>setPassword(e.target.value)}
/>
</div>

<button
className="submit-btn"
onClick={handleLogin}
>
Login
</button>

</div>

)

}

export default Login