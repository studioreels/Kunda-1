function initAdmin(){
 db.collection("products").orderBy("name").onSnapshot(s=>{
  const el=document.getElementById("adminProducts");
  el.innerHTML=s.docs.map(d=>{const p=d.data();return `<div class="card"><b>${esc(p.name)}</b> <span class="pill">${esc(p.category)}</span><p class="muted">${esc(p.weightInfo||"")}</p><div class="row"><input type="number" min="1" max="100000" id="price-${d.id}" value="${Number(p.price)}" style="max-width:130px"><span>${p.inStock?"In Stock":"Out of Stock"}</span></div><div class="actions"><button class="btn" data-price="${d.id}">Update Price</button><button class="btn orange" data-stock="${d.id}" data-next="${!p.inStock}">${p.inStock?"Out of Stock":"In Stock"}</button><button class="btn" data-active="${d.id}" data-next="${!p.active}">${p.active?"Deactivate":"Activate"}</button></div></div>`;}).join("")||"<p class='muted'>ಉತ್ಪನ್ನಗಳಿಲ್ಲ.</p>";
 },e=>showMessage("adminMsg",e.message));
 db.collection("orders").orderBy("createdAt","desc").limit(100).onSnapshot(s=>{
  document.getElementById("adminOrders").innerHTML=s.docs.map(d=>{const o=d.data();return `<div class="card"><div class="row"><b>${esc(o.customerName)} · ${esc(o.phone)}</b>${statusPill(o.status)}</div><p class="muted">${esc(o.zone)} | ${esc(o.address)}</p><p>${(o.items||[]).map(i=>`${esc(i.name)} (${esc(i.cut)}) × ${i.qty}`).join(", ")}</p><b>${money(o.totalAmount)}</b><div class="actions"><button class="btn" data-order="${d.id}" data-status="Sent to Shop">Send to Shop</button><button class="btn orange" data-order="${d.id}" data-status="Out for Delivery">Out for Delivery</button><button class="btn" data-order="${d.id}" data-status="Delivered">Delivered</button></div></div>`;}).join("")||"<p class='muted'>ಇನ್ನೂ ಆರ್ಡರ್ ಇಲ್ಲ.</p>";
 },e=>showMessage("adminMsg",e.message));
}
document.getElementById("addProductBtn").onclick=async()=>{
 const category=document.getElementById("pCat").value,name=document.getElementById("pName").value.trim(),weightInfo=document.getElementById("pWeight").value.trim(),price=Number(document.getElementById("pPrice").value);
 if(!name||!Number.isFinite(price)||price<=0||price>100000){showMessage("adminMsg","ಹೆಸರು ಮತ್ತು ಸರಿಯಾದ ಬೆಲೆ ನಮೂದಿಸಿ.");return;}
 try{await db.collection("products").add({category,name,weightInfo,price,inStock:true,active:true,createdAt:firebase.firestore.FieldValue.serverTimestamp()});document.getElementById("pName").value="";document.getElementById("pWeight").value="";document.getElementById("pPrice").value="";showMessage("adminMsg","ಉತ್ಪನ್ನ ಸೇರಿಸಲಾಗಿದೆ.");}catch(e){showMessage("adminMsg",e.message);}
};
document.getElementById("adminProducts").addEventListener("click",async e=>{
 const b=e.target.closest("button");if(!b)return;try{
 if(b.dataset.price){const v=Number(document.getElementById("price-"+b.dataset.price).value);if(v<=0||v>100000)throw Error("Invalid price");await db.collection("products").doc(b.dataset.price).update({price:v});}
 if(b.dataset.stock)await db.collection("products").doc(b.dataset.stock).update({inStock:b.dataset.next==="true"});
 if(b.dataset.active)await db.collection("products").doc(b.dataset.active).update({active:b.dataset.next==="true"});
 }catch(err){alert(err.message);}
});
document.getElementById("adminOrders").addEventListener("click",async e=>{const b=e.target.closest("[data-order]");if(!b)return;try{await db.collection("orders").doc(b.dataset.order).update({status:b.dataset.status,updatedAt:firebase.firestore.FieldValue.serverTimestamp()});}catch(err){alert(err.message);}});
const adminWait=setInterval(()=>{if(staffRole==="admin"){clearInterval(adminWait);initAdmin();}},250);
