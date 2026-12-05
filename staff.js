let currentStaff=null,staffRole=null;
auth.onAuthStateChanged(async user=>{
 if(!user){location.replace("login.html");return;}
 try{
  const snap=await db.collection("users").doc(user.uid).get();
  if(!snap.exists)throw new Error("Staff profile not found");
  currentStaff=user;staffRole=snap.data().role;
  const page=location.pathname.split("/").pop();
  const allowed={admin:"admin",shop:"shop",rider:"rider"};
  if(allowed[page]!==staffRole){location.replace(({admin:"admin.html",shop:"shop.html",rider:"rider.html"})[staffRole]||"login.html");}
 }catch(e){alert(e.message);await auth.signOut();location.replace("login.html");}
});
document.getElementById("logoutBtn")?.addEventListener("click",()=>auth.signOut().then(()=>location.replace("login.html")));