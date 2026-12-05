document.getElementById("loginBtn").onclick=async()=>{
 const email=document.getElementById("email").value.trim(),password=document.getElementById("password").value;
 const btn=document.getElementById("loginBtn");btn.disabled=true;showMessage("loginMessage","ಲಾಗಿನ್ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ…");
 try{
  const cred=await auth.signInWithEmailAndPassword(email,password);
  const snap=await db.collection("users").doc(cred.user.uid).get();
  if(!snap.exists)throw new Error("ಈ ಖಾತೆಗೆ staff role ಸೆಟ್ ಆಗಿಲ್ಲ. Firebase users collection ಪರಿಶೀಲಿಸಿ.");
  const role=snap.data().role;
  const routes={admin:"admin.html",shop:"shop.html",rider:"rider.html"};
  if(!routes[role])throw new Error("ಅಮಾನ್ಯ staff role.");
  location.href=routes[role];
 }catch(e){showMessage("loginMessage",e.message);await auth.signOut();}
 finally{btn.disabled=false;}
};