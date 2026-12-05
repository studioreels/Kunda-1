const ACTIVE_ZONES = [
 "Bagvadi - Hemmadi - Noojadi - Haklady",
 "Kundapura - Koteshwara - Tekkatte"
];
const DELIVERY_FEE = 30, FREE_DELIVERY_MIN = 399;
// ನಿಮ್ಮ ಅಧಿಕೃತ WhatsApp Business ನಂಬರ್ country code ಸಹಿತ, + ಅಥವಾ space ಇಲ್ಲದೆ ಹಾಕಿ.
const ADMIN_WHATSAPP = "91XXXXXXXXXX";
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function money(n){return "₹"+Number(n||0).toLocaleString("en-IN");}
function showMessage(id,msg){const el=document.getElementById(id);if(el)el.textContent=msg;}
function statusPill(status){let cls=status==="Delivered"?"green":status==="Ready for Pickup"?"green":status==="Out for Delivery"?"blue":"";return `<span class="pill ${cls}">${esc(status)}</span>`;}
function closeModal(id){document.getElementById(id)?.classList.add("hidden");}
document.addEventListener("click",e=>{const id=e.target?.dataset?.close;if(id)closeModal(id);});
