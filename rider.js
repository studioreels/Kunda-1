let riderUnsub=null;
function loadRider(){
 const zone=document.getElementById("riderZone").value;if(riderUnsub)riderUnsub();
 riderUnsub=db.collection("orders").where("zone","==",zone).onSnapshot(s=>{
  const rows=s.docs.filter(d=>["Ready for Pickup","Out for Delivery"].includes(d.data().status));
  document.getElementById("riderOrders").innerHTML=rows.map(d=>{const o=d.data();return `<div class="card"><div class="row"><b>${esc(o.customerName)}</b>${statusPill(o.status)}</div><p>📞 ${esc(o.phone)}</p><p>🏠 ${esc(o.address)}</p><p>${(o.items||[]).map(i=>esc(i.name)+" × "+i.qty).join(", ")}</p><b>Collect: ${money(o.totalAmount)}</b><div class="actions"><a class="btn" href="tel:${encodeURIComponent(o.phone)}">Call</a><a class="btn outline" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.address)}">Map</a>${o.status==="Ready for Pickup"?`<button class="btn orange" data-pick="${d.id}">Picked Up</button>`:`<button class="btn" data-deliver="${d.id}">Delivered</button>`}</div></div>`;}).join("")||"<div class='card muted'>ಈ Zone‌ನಲ್ಲಿ ಈಗ Delivery ಇಲ್ಲ.</div>";
 },e=>document.getElementById("riderOrders").textContent=e.message);
}
document.getElementById("riderZone").onchange=loadRider;
document.getElementById("riderOrders").addEventListener("click",async e=>{const p=e.target.closest("[data-pick]"),d=e.target.closest("[data-deliver]");try{if(p)await db.collection("orders").doc(p.dataset.pick).update({status:"Out for Delivery",updatedAt:firebase.firestore.FieldValue.serverTimestamp()});if(d&&confirm("ಹಣ ಪಡೆದು ಆರ್ಡರ್ ತಲುಪಿಸಿದ್ದೀರಾ?"))await db.collection("orders").doc(d.dataset.deliver).update({status:"Delivered",updatedAt:firebase.firestore.FieldValue.serverTimestamp()});}catch(err){alert(err.message);}});
const riderWait=setInterval(()=>{if(staffRole==="rider"){clearInterval(riderWait);loadRider();}},250);