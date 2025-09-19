 import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
 import { getAuth } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-auth.js"
 
 
 // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "keyhere",
    authDomain: "authdomainhere",
    projectId: "projectID",
    storageBucket: "storageBucketHere",
    messagingSenderId: "MessageingSenderIdHere",
    appId: "webStoreIDHEre"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);