import { useEffect, useState } from "react";

function Profile(){

const [user,setUser] = useState(null);

useEffect(()=>{

const savedUser = JSON.parse(localStorage.getItem("user"));

setUser(savedUser);

},[]);

return(

<div>

<h2>Account Settings</h2>

<img
src="https://i.pravatar.cc/100"
alt="profile"
/>

<h3>{user?.name}</h3>

<p>{user?.email}</p>

<p>
Lorem ipsum dolor sit amet, consectetur adipiscing elit.
</p>

</div>

)

}

export default Profile