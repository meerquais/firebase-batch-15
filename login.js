import { auth } from "./firebase.js";

import { signInWithEmailAndPassword , signOut } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-auth.js";


document.getElementById("loginBtn").addEventListener("click",async ()=>{


    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        console.log("Login Successfully!", userCredential.user);
        alert("User Logged In: " + userCredential.user.email);
        
    } catch (error) {
        console.log("Error: " , error.message);
        alert(error.message)        
    }




} )



document.getElementById("logoutBtn").addEventListener("click", async ()=>{

 try {

    await signOut(auth);
    alert("User logged out successfully!");
    
 } catch (error) {
    console.log("Error: ", error.message );
    alert(error.message)
    
 }

})



document.getElementById("checkBtn").addEventListener("click", async ()=>{


    const user = auth.currentUser;

    if(user){
        alert("Current User: " + user.email);
    }else{
        alert("No user logged in!");
    }

})