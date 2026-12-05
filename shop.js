let shopUnsub=null;
function loadShop(){
 const zone=document.getElementById("shopZone").value;if(shopUnsub)shopUnsub();
 shopUnsub=db.collection("orders").where("zone","==",zone).onSnapshot(s=>{
  const rows=s.docs.filter(d=>["Pending","Sent to Shop"].includes(d.data().status));
  document.getElementById("shopOrders").innerHTML=rows.map(d=>{const o=d.data();return `<div class="card"><div class="row"><b>Order #${d.id.slice(0,8).toUpperCase()}</b>${statusPill(o.status)}</div><p><b>${esc(o.customerName)}</b> · ${esc(o.phone)}</p>${(o.items||[]).map(i=>`<div class="orderitem">${esc(i.name)} — <b>${esc(i.cut)}</b> · Qty ${i.qty}</div>`).join("")}<button class="btn full" data-ready="${d.id}">✅ Cutting & Packing Ready</button></div>`;}).join("")||"<div class='card muted'>ಈ Zone‌ನಲ್ಲಿ ತಯಾರಿಸಬೇಕಾದ ಆರ್ಡರ್ ಇಲ್ಲ.</div>";
 },e=>document.getElementById("shopOrders").textContent=e.message);
}
document.getElementById("shopZone").onchange=loadShop;
document.getElementById("shopOrders").addEventListener("click",async e=>{const b=e.target.closest("[data-ready]");if(!b)return;try{await db.collection("orders").doc(b.dataset.ready).update({status:"Ready for Pickup",updatedAt:firebase.firestore.FieldValue.serverTimestamp()});}catch(err){alert(err.message);}});
const shopWait=setInterval(()=>{if(staffRole==="shop"){clearInterval(shopWait);loadShop();}},250);