const defaultProducts=[
 {id:"p1",name:"CIT Nonroot Basic",category:"nonroot",desc:"Produk digital kategori Non root.",price:"Rp 25.000"},
 {id:"p2",name:"CIT Root Pro",category:"root",desc:"Produk digital yang membutuhkan akses Root.",price:"Rp 40.000"},
 {id:"p3",name:"CIT Web Access",category:"web",desc:"Akses melalui browser Android / iOS.",price:"Rp 30.000"},
 {id:"p4",name:"CIT PC Edition",category:"pc",desc:"Produk untuk PC / emulator dan perangkat sejenis.",price:"Rp 50.000"},
 {id:"p5",name:"CIT iOS Edition",category:"ios",desc:"Produk untuk perangkat iOS.",price:"Rp 45.000"}
];

const KEY="lipxiter_products";
function getProducts(){
  try{const x=JSON.parse(localStorage.getItem(KEY));return Array.isArray(x)?x:defaultProducts}
  catch(e){return defaultProducts}
}
let products=getProducts();
const grid=document.getElementById("productGrid"), empty=document.getElementById("empty");

function card(p){
 return `<article class="product glass">
   <div class="product-art"><b>${escapeHtml((p.name||"LX").slice(0,2).toUpperCase())}</b></div>
   <div class="product-body">
    <h3>${escapeHtml(p.name||"Produk")}</h3>
    <p>${escapeHtml(p.desc||"Produk digital LipXiter.")}</p>
    <div class="product-foot"><span class="price">${escapeHtml(p.price||"Hubungi admin")}</span><a class="buy" href="${escapeAttr(p.link||"#")}" target="_blank" rel="noopener">Lihat Produk</a></div>
   </div>
 </article>`
}
function render(cat="all"){
 const list=cat==="all"?products:products.filter(p=>p.category===cat);
 grid.innerHTML=list.map(card).join("");
 empty.style.display=list.length?"none":"block";
 requestAnimationFrame(()=>{
  document.querySelectorAll(".product").forEach((el,i)=>setTimeout(()=>el.classList.add("show"),i*90));
 });
}
function escapeHtml(v){return String(v??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}
function escapeAttr(v){return escapeHtml(v)}
document.querySelectorAll(".cat").forEach(btn=>{
 btn.addEventListener("click",()=>{
  document.querySelectorAll(".cat").forEach(x=>x.classList.remove("active"));
  btn.classList.add("active");render(btn.dataset.cat);
 });
});
const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("show")}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(x=>observer.observe(x));
document.getElementById("year").textContent=new Date().getFullYear();
window.addEventListener("load",()=>setTimeout(()=>document.getElementById("loader").classList.add("hide"),900));
render();
