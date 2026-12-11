const PRODUCTS = [
 {id:"belyash",name:"Беляш",price:5000,category:"savory",tag:"ҮЙ ӨНИМИ",symbol:"🥟",image:"https://dobryanka-rus.ru/storage/goods/254882_qSQ1i.jpg",description:"Жаңа таярланған, иши шырынды беляш."},
 {id:"samsa",name:"Самса",price:5000,category:"savory",tag:"ДӘМЛИ ТАҢЛАЎ",symbol:"🥐",image:"https://wowfood.club/uploads/collections/samsajpg.jpg",description:"Алтын түске дейин писирилген самса."},
 {id:"medovik-whole",name:"Медовик торт",price:130000,category:"cake",tag:"ПҮТКИЛ ТОРТ",symbol:"🍰",image:"https://elmascakery.com/cdn/shop/files/7A002FDC-E4D2-419B-B2E1-E3D052E349A6.jpg?v=1706998735",description:"Нәзиқ қатламлы медовик торты."},
 {id:"boomer-whole",name:"Бумер торт",price:130000,category:"cake",tag:"ПҮТКИЛ ТОРТ",symbol:"🎂",image:"https://celebritycakestudio.com/cdn/shop/products/20220623_105519.jpg?v=1709340960&width=1967",description:"Мерекелик дастурханға арнаўлы торт."},
 {id:"medovik-slice",name:"Медовик торт бөлими",price:15000,category:"cake",tag:"1 БӨЛИМ",symbol:"🍰",image:"https://elmascakery.com/cdn/shop/files/7A002FDC-E4D2-419B-B2E1-E3D052E349A6.jpg?v=1706998735",description:"Шай менен ишиўге унамлы медовик."},
 {id:"boomer-slice",name:"Бумер торт бөлими",price:15000,category:"cake",tag:"1 БӨЛИМ",symbol:"🍰",image:"https://celebritycakestudio.com/cdn/shop/products/20220623_105519.jpg?v=1709340960&width=1967",description:"Бумер тортынан бир бөлим."}
];
const cart = {};
const money = n => new Intl.NumberFormat("ru-RU").format(n) + " сум";
const productsEl = document.getElementById("products");
function renderProducts(filter="all"){
 productsEl.innerHTML = PRODUCTS.filter(p=>filter==="all"||p.category===filter).map(p=>`
 <article class="product">
  <div class="product-art ${p.category}" style="background-image:linear-gradient(180deg,#241b1608,#241b1620),url('${p.image}');"><span class="product-tag">${p.tag}</span></div>
  <div class="product-info"><h3>${p.name}</h3><p>${p.description}</p>
   <div class="product-bottom"><span class="price">${money(p.price)} <small>/ дана</small></span><button class="add-btn" data-add="${p.id}" aria-label="Себетке қосыў">+</button></div>
  </div>
 </article>`).join("");
}
function updateCart(){
 const count=Object.values(cart).reduce((a,b)=>a+b,0);
 const total=PRODUCTS.reduce((sum,p)=>sum+p.price*(cart[p.id]||0),0);
 document.getElementById("cartDock").hidden=count===0;
 document.getElementById("cartCount").textContent=count;
 document.getElementById("cartTotal").textContent=money(total);
 document.getElementById("modalTotal").textContent=money(total);
 document.getElementById("cartItems").innerHTML=PRODUCTS.filter(p=>cart[p.id]).map(p=>`
  <div class="cart-line"><span>${p.name}<br><small>${money(p.price)} × ${cart[p.id]}</small></span>
  <span class="qty-controls"><button data-minus="${p.id}">−</button>${cart[p.id]}<button data-plus="${p.id}">+</button></span></div>`).join("");
 const summary=PRODUCTS.filter(p=>cart[p.id]).map(p=>`${p.name}: ${cart[p.id]} дана`).join(", ");
 const message=`Сәлеметсиз бе! BON APPETIT-тен буйыртпа бермекшимен: ${summary}. Жәми: ${money(total)}.`;
 document.getElementById("callOrder").href="tel:+998913731286";
 document.getElementById("callOrder").setAttribute("aria-label",message);
}
productsEl.addEventListener("click",e=>{const id=e.target.dataset.add;if(id){cart[id]=(cart[id]||0)+1;updateCart();}});
document.getElementById("cartItems").addEventListener("click",e=>{const plus=e.target.dataset.plus,minus=e.target.dataset.minus;if(plus)cart[plus]=(cart[plus]||0)+1;if(minus){cart[minus]--;if(cart[minus]<=0)delete cart[minus];}updateCart();});
document.getElementById("openCart").addEventListener("click",()=>document.getElementById("cartModal").hidden=false);
document.getElementById("closeCart").addEventListener("click",()=>document.getElementById("cartModal").hidden=true);
document.getElementById("cartModal").addEventListener("click",e=>{if(e.target.id==="cartModal")e.currentTarget.hidden=true;});
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");renderProducts(btn.dataset.filter);}));
document.querySelector(".menu-toggle").addEventListener("click",()=>document.querySelector(".nav").classList.toggle("open"));
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".nav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
document.addEventListener("contextmenu",e=>{if(e.target.closest(".product-art,.hero-photo"))e.preventDefault();});
document.addEventListener("dragstart",e=>{if(e.target.closest(".product-art,.hero-photo"))e.preventDefault();});
renderProducts();updateCart();