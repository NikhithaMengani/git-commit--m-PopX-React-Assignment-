import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "../form.css";

function Signup() {

const navigate = useNavigate();

const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const handleSignup = () => {

const user = {
name:name,
email:email,
password:password
};

localStorage.setItem("user", JSON.stringify(user));

navigate("/profile");

};

return(

<div>

<div className="form-title">
Create your PopX account
</div>

<div className="form-group">
<label>Full Name*</label>
<input
type="text"
onChange={(e)=>setName(e.target.value)}
/>
</div>

<div className="form-group">
<label>Email address*</label>
<input
type="text"
onChange={(e)=>setEmail(e.target.value)}
/>
</div>

<div className="form-group">
<label>Password*</label>
<input
type="password"
onChange={(e)=>setPassword(e.target.value)}
/>
</div>

<div className="form-group">
<label>Company name</label>
<input type="text"/>
</div>

<button
className="submit-btn"
onClick={handleSignup}
>
Create Account
</button>

</div>

)

}

export default Signup