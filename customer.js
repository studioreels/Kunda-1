let products=[], cart=[], selectedCategory="fish", customerUid=null, productUnsub=null, ordersUnsub=null;
const productList=document.getElementById("productList");
auth.signInAnonymously().then(async cred=>{
 customerUid=cred.user.uid;
 loadProducts(); loadMyOrders();
}).catch(err=>{productList.innerHTML=`<div class="card">Login/session error: ${esc(err.message)}</div>`;});
function loadProducts(){
 if(productUnsub)productUnsub();
 productUnsub=db.collection("products").where("active","==",true).onSnapshot(snap=>{
  products=snap.docs.map(d=>({id:d.id,...d.data()}));renderProducts();
 },err=>productList.innerHTML=`<div class="card">Products load ಆಗಲಿಲ್ಲ: ${esc(err.message)}</div>`);
}
function renderProducts(){
 const list=products.filter(p=>p.category===selectedCategory&&p.inStock===true);
 if(!list.length){productList.innerHTML='<div class="card muted">ಈ ವಿಭಾಗದಲ್ಲಿ ಸದ್ಯಕ್ಕೆ ಸ್ಟಾಕ್ ಇಲ್ಲ. ದಯವಿಟ್ಟು ನಂತರ ಪ್ರಯತ್ನಿಸಿ.</div>';return;}
 productList.innerHTML=list.map(p=>`<article class="card product"><div><h3>${esc(p.name)}</h3><div class="muted">${esc(p.weightInfo||"")}</div><div class="price">${money(p.price)}</div></div>
 <label>ಕಟಿಂಗ್ ಆಯ್ಕೆ</label><select id="cut-${p.id}"><option value="Curry Cut">Curry Cut (ಸಾರಿಗೆ)</option><option value="Fry Cut">Fry Cut (ಫ್ರೈ)</option><option value="Whole Cleaned">Whole Cleaned</option></select>
 <button class="btn addBtn" data-id="${p.id}">+ Cart‌ಗೆ ಸೇರಿಸಿ</button></article>`).join("");
}
document.querySelectorAll(".category").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".category").forEach(x=>x.classList.remove("active"));b.classList.add("active");selectedCategory=b.dataset.cat;document.getElementById("catalogTitle").textContent=selectedCategory==="fish"?"ಇವತ್ತಿನ ತಾಜಾ ಮೀನು":"ತಾಜಾ ಚಿಕನ್";renderProducts();}));
productList.addEventListener("click",e=>{const b=e.target.closest(".addBtn");if(!b)return;const p=products.find(x=>x.id===b.dataset.id);if(!p||!p.inStock)return;const cut=document.getElementById("cut-"+p.id).value;const old=cart.find(x=>x.id===p.id&&x.cut===cut);if(old)old.qty++;else cart.push({id:p.id,name:p.name,price:Number(p.price),cut,qty:1});renderCart();});
document.getElementById("refreshBtn").onclick=loadProducts;
function renderCart(){const qty=cart.reduce((s,x)=>s+x.qty,0),sub=cart.reduce((s,x)=>s+x.price*x.qty,0);document.getElementById("cartBar").classList.toggle("hidden",!qty);document.getElementById("cartCount").textContent=qty+" Items";document.getElementById("cartTotal").textContent=money(sub);}
document.getElementById("checkoutBtn").onclick=()=>{
 if(!cart.length)return;
 const sub=cart.reduce((s,x)=>s+x.price*x.qty,0),fee=sub>=FREE_DELIVERY_MIN?0:DELIVERY_FEE;
 document.getElementById("cartSummary").innerHTML=cart.map((x,i)=>`<div class="orderitem row"><span>${esc(x.name)} (${esc(x.cut)})<br><small>${money(x.price)} × ${x.qty}</small></span><span>${money(x.price*x.qty)} <button class="btn outline" data-remove="${i}">−</button><button class="btn outline" data-add="${i}">+</button></span></div>`).join("");
 document.getElementById("billSummary").textContent=`Subtotal ${money(sub)} + Delivery ${fee?money(fee):"FREE"} = Total ${money(sub+fee)}`;
 document.getElementById("checkoutModal").classList.remove("hidden");
};
document.getElementById("cartSummary").addEventListener("click",e=>{if(e.target.dataset.remove!==undefined){const i=+e.target.dataset.remove;cart[i].qty--;if(cart[i].qty<=0)cart.splice(i,1);if(!cart.length){closeModal("checkoutModal");}else document.getElementById("checkoutBtn").click();renderCart();}if(e.target.dataset.add!==undefined){cart[+e.target.dataset.add].qty++;document.getElementById("checkoutBtn").click();renderCart();}});
document.getElementById("placeOrderBtn").onclick=async()=>{
 const btn=document.getElementById("placeOrderBtn");if(btn.disabled)return;
 const name=document.getElementById("custName").value.trim(),phone=document.getElementById("custPhone").value.replace(/\D/g,""),address=document.getElementById("custAddress").value.trim(),note=document.getElementById("orderNote").value.trim(),zone=document.getElementById("zoneSelect").value;
 if(!name||!/^[6-9]\d{9}$/.test(phone)||!address){alert("ಸರಿಯಾದ ಹೆಸರು, 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ನಂಬರ್ ಮತ್ತು ವಿಳಾಸ ನಮೂದಿಸಿ.");return;}
 if(!ACTIVE_ZONES.includes(zone)){alert("ಈ ಪ್ರದೇಶದಲ್ಲಿ ಸೇವೆ ಇನ್ನೂ ಆರಂಭವಾಗಿಲ್ಲ.");return;}
 if(!cart.length)return;
 btn.disabled=true;btn.textContent="ಆರ್ಡರ್ ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ…";
 try{
  const safeItems=cart.map(x=>({productId:x.id,name:x.name,price:x.price,cut:x.cut,qty:x.qty}));
  const subtotal=safeItems.reduce((s,x)=>s+x.price*x.qty,0),delivery=subtotal>=FREE_DELIVERY_MIN?0:DELIVERY_FEE,total=subtotal+delivery;
  const ref=await db.collection("orders").add({customerUid,customerName:name,phone,address,note,zone,items:safeItems,subTotal:subtotal,deliveryCharge:delivery,totalAmount:total,status:"Pending",createdAt:firebase.firestore.FieldValue.serverTimestamp()});
  const lines=safeItems.map((x,i)=>`${i+1}. ${x.name} (${x.cut}) x${x.qty} = ₹${x.price*x.qty}`).join("\n");
  const msg=`KundaFresh Order\nOrder ID: ${ref.id}\nName: ${name}\nPhone: ${phone}\nZone: ${zone}\nAddress: ${address}\nItems:\n${lines}\nDelivery: ₹${delivery}\nTotal: ₹${total}\nNote: ${note}`;
  cart=[];renderCart();closeModal("checkoutModal");loadMyOrders();
  if(/^91\d{10}$/.test(ADMIN_WHATSAPP)){window.open("https://wa.me/"+ADMIN_WHATSAPP+"?text="+encodeURIComponent(msg),"_blank");}
  else alert("ಆರ್ಡರ್ ಯಶಸ್ವಿಯಾಗಿ ದಾಖಲಾಗಿದೆ. Admin WhatsApp ನಂಬರ್ ಇನ್ನೂ ಸೆಟ್ ಮಾಡಿಲ್ಲ. Order ID: "+ref.id);
  alert("ಆರ್ಡರ್ ದಾಖಲಾಗಿದೆ. Order ID: "+ref.id);
 }catch(err){alert("ಆರ್ಡರ್ ಸಲ್ಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ: "+err.message);}
 finally{btn.disabled=false;btn.textContent="ಆರ್ಡರ್ ದೃಢೀಕರಿಸಿ";}
};
function loadMyOrders(){
 if(ordersUnsub)ordersUnsub();
 ordersUnsub=db.collection("orders").where("customerUid","==",customerUid).onSnapshot(s=>{
  const el=document.getElementById("myOrders");
  if(s.empty){el.innerHTML='<p class="muted">ಇನ್ನೂ ಯಾವುದೇ ಆರ್ಡರ್ ಇಲ್ಲ.</p>';return;}
  const docs=s.docs.sort((a,b)=>(b.data().createdAt?.seconds||0)-(a.data().createdAt?.seconds||0));
  el.innerHTML=docs.map(d=>{const o=d.data();return `<div class="orderitem"><b>Order #${d.id.slice(0,8).toUpperCase()}</b> ${statusPill(o.status)}<br><small>${esc(o.zone)} · ${money(o.totalAmount)}</small><br><small>${(o.items||[]).map(i=>esc(i.name)+" × "+i.qty).join(", ")}</small></div>`;}).join("");
 },e=>document.getElementById("myOrders").textContent="Order history error: "+e.message);
}
