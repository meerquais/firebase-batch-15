import { auth } from "./firebase.js";

import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-auth.js";



document.getElementById("signupBtn").addEventListener("click", async ()=>{



    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const userCredential  = await createUserWithEmailAndPassword(auth, email, password)
        console.log("Signup Complete!" , userCredential.user);
        alert("User Created: " + userCredential.user.email)
    } catch (error) {
        console.log("Error:" , error.message);
        alert(error.message)
    }





})