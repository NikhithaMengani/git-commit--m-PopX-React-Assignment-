import { useNavigate } from "react-router-dom";

function Landing(){

const navigate = useNavigate();

return(
<div style={{
height:"100%",
display:"flex",
flexDirection:"column",
justifyContent:"flex-end",
marginBottom:"60px"
}}>


<h2>Welcome to PopX</h2>

<p style={{color:"#777",fontSize:"14px"}}>
Lorem ipsum dolor sit amet,<br/>
consectetur adipiscing elit
</p>

<button
onClick={()=>navigate("/signup")}
style={{
width:"100%",
padding:"12px",
background:"#6C25FF",
color:"white",
border:"none",
borderRadius:"6px",
marginTop:"20px",
fontWeight:"bold"
}}
>
Create Account
</button>

<button
onClick={()=>navigate("/login")}
style={{
width:"100%",
padding:"12px",
background:"#E7DBFF",
border:"none",
borderRadius:"6px",
marginTop:"10px",
fontWeight:"bold"
}}
>
Already Registered? Login
</button>

</div>
)
}

export default Landing