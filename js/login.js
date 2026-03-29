import { auth, db } from "./firebase.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import {
  doc,
  getDoc,
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

// Safety: Ensure the script runs only after the page is ready
document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("loginBtn");

  if (!loginBtn) {
    console.error("Login button not found in HTML!");
    return;
  }

  loginBtn.onclick = async () => {
    const roleSelected = document.getElementById("role").value;
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    loginBtn.innerText = "Logging in...";
    loginBtn.disabled = true;

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );
      const user = userCredential.user;

      const userDocRef = doc(db, "users", user.uid);
      const userDocSnap = await getDoc(userDocRef);

      if (!userDocSnap.exists()) {
        alert("Account profile not found.");
        loginBtn.disabled = false;
        loginBtn.innerText = "Login";
        return;
      }

      const userData = userDocSnap.data();
      const userRole = userData.role.trim();

      if (userRole !== roleSelected) {
        alert("Selected role does not match your account type.");
        loginBtn.disabled = false;
        loginBtn.innerText = "Login";
        return;
      }

      // Successful login redirect
      if (userRole === "moneylender") {
        window.location.href = "../ml/dashboard.html";
      } else if (userRole === "borrower") {
        window.location.href = "../borrower/home.html";
      }
    } catch (error) {
      alert("Login Error: " + error.message);
      loginBtn.disabled = false;
      loginBtn.innerText = "Login";
    }
  };
});
