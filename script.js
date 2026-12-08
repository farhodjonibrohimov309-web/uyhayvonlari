const products = [
{id:1,name:"Premium itlar yemi",category:"Itlar uchun",price:89000,rating:4.9,emoji:"🐶",image:"https://images.unsplash.com/photo-1589924691995-400dc9ecc?auto=format&fit=crop&w=700&q=80",desc:"Kundalik ovqatlanish uchun muvozanatli quruq yem. Itingizning yoshi va vazniga mos porsiyani tanlang."},
{id:2,name:"Mushuklar uchun mazali yem",category:"Mushuklar uchun",price:65000,rating:4.8,image:"https://images.unsplash.com/photo-1589924691995-400dc9ecc?auto=format&fit=crop&w=700&q=80",desc:"Mushuklar uchun mazali kundalik yem. Qadoqdagi tavsiya etilgan miqdorga amal qiling."},
{id:3,name:"Rangli koptoklar to‘plami",category:"O‘yinchoqlar",price:35000,rating:4.7,image:"https://images.unsplash.com/photo-1535294435445-d7249524ef2e?auto=format&fit=crop&w=700&q=80",desc:"Faol o‘yinlar uchun yengil va rangli koptoklar to‘plami."},
{id:4,name:"Mushuklar uchun yumshoq yotoq",category:"Aksessuarlar",price:145000,rating:4.9,image:"https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=700&q=80",desc:"Uy hayvoningiz dam olishi uchun qulay va yumshoq yotoq."},
{id:5,name:"Mushuk qumi",category:"Parvarish",price:48000,rating:4.6,image:"https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=700&q=80",desc:"Mushuklar gigiyenasi uchun qulay qum. Ishlatish bo‘yicha qadoq ko‘rsatmasini o‘qing."},
{id:6,name:"Itlar uchun bo‘yinbog‘",category:"Aksessuarlar",price:55000,rating:4.8,image:"https://images.unsplash.com/photo-1551717743-49959800b1f6?auto=format&fit=crop&w=700&q=80",desc:"Sayr paytida qulay foydalanish uchun sozlanadigan bo‘yinbog‘."},
{id:7,name:"Mushukcha o‘yinchoq tayoqchasi",category:"O‘yinchoqlar",price:29000,rating:4.7,image:"https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=700&q=80",desc:"Mushuklar bilan birgalikdagi faol o‘yinlar uchun."},
{id:8,name:"Qushlar uchun urug‘ aralashmasi",category:"Qushlar uchun",price:42000,rating:4.6,image:"https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=700&q=80",desc:"Uy qushlari uchun urug‘lar aralashmasi. Qush turiga mosligini tekshiring."},
{id:9,name:"Akvarium dekoratsiyasi",category:"Baliqlar uchun",price:76000,rating:4.5,image:"https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&w=700&q=80",desc:"Akvariumingiz uchun dekorativ bezak. Suvda ishlatishga mo‘ljallanganini tanlang."},
{id:10,name:"Kuchukcha uchun yumshoq o‘yinchoq",category:"O‘yinchoqlar",price:39000,rating:4.8,image:"https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=700&q=80",desc:"Kuchukchalar bilan o‘ynash uchun yumshoq o‘yinchoq."},
{id:11,name:"Suv va yem idishi",category:"Aksessuarlar",price:62000,rating:4.7,image:"https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=700&q=80",desc:"Kundalik ovqat va suv uchun qulay idish."},
{id:12,name:"Parvarish cho‘tkasi",category:"Parvarish",price:51000,rating:4.8,image:"https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=700&q=80",desc:"Uy hayvoningiz junini parvarish qilish uchun cho‘tka."}
];
const categories=[["🐕","Itlar uchun"],["🐈","Mushuklar uchun"],["🐦","Qushlar uchun"],["🐠","Baliqlar uchun"],["🧸","O‘yinchoqlar"],["🦴","Aksessuarlar"],["🧴","Parvarish"]];
const money=n=>new Intl.NumberFormat("uz-UZ").format(n)+" so‘m";
const $=s=>document.querySelector(s);
let cart=JSON.parse(localStorage.getItem("pet_cart")||"[]");
let favorites=JSON.parse(localStorage.getItem("pet_favorites")||"[]");
let activeCategory="all";
const imageFallback="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=700&q=80";
function save(){localStorage.setItem("pet_cart",JSON.stringify(cart));localStorage.setItem("pet_favorites",JSON.stringify(favorites));updateCounts()}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2300)}
function updateCounts(){$("#cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);$("#favCount").textContent=favorites.length}
function renderCategories(){
  $("#categoryGrid").innerHTML=categories.map(([emoji,name])=>`<button class="category-card ${activeCategory===name?"active":""}" data-category="${name}"><span class="category-emoji">${emoji}</span><b>${name}</b><small>${products.filter(p=>p.category===name).length} mahsulot</small></button>`).join("");
  $("#categoryFilter").innerHTML='<option value="all">Barcha kategoriyalar</option>'+categories.map(([,n])=>`<option value="${n}">${n}</option>`).join("");
}
function renderProducts(){
 const query=$("#searchInput").value.trim().toLocaleLowerCase("uz");
 let list=products.filter(p=>(activeCategory==="all"||p.category===activeCategory)&&($("#categoryFilter").value==="all"||p.category===$("#categoryFilter").value)&&(p.name.toLocaleLowerCase("uz").includes(query)||p.category.toLocaleLowerCase("uz").includes(query)));
 const sort=$("#sortSelect").value;if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);if(sort==="rating")list.sort((a,b)=>b.rating-a.rating);
 $("#productTotal").textContent=`${list.length} ta mahsulot`;
 $("#emptyState").hidden=list.length>0;
 $("#productGrid").innerHTML=list.map(p=>`<article class="product-card">
 <div class="product-image" data-view="${p.id}"><img src="${p.image}" alt="${p.name}" onerror="this.src='${imageFallback}'"><button class="heart ${favorites.includes(p.id)?"active":""}" data-fav="${p.id}" aria-label="Sevimlilarga qo‘shish">${favorites.includes(p.id)?"♥":"♡"}</button></div>
 <div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><div class="rating">★ ${p.rating} <span style="color:#9aa39a">• Mavjud</span></div><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}" aria-label="Savatga qo‘shish">+</button></div></div></article>`).join("");
}
function addToCart(id){const p=products.find(x=>x.id===id);const found=cart.find(x=>x.id===id);if(found)found.qty++;else cart.push({id,qty:1});save();renderCart();toast("Mahsulot savatga qo‘shildi!")}
function renderCart(){
 const host=$("#cartItems");if(!cart.length){host.innerHTML='<div class="drawer-empty"><div style="font-size:45px">🛒</div><h3>Savatingiz hozircha bo‘sh</h3><p>Yoqtirgan mahsulotingizni tanlang.</p></div>'}else{
 host.innerHTML=cart.map(item=>{const p=products.find(x=>x.id===item.id);if(!p)return "";return `<div class="cart-row"><img src="${p.image}" onerror="this.src='${imageFallback}'" alt=""><div><h4>${p.name}</h4><small>${money(p.price*item.qty)}</small><div class="qty"><button data-qty="${p.id}" data-delta="-1">−</button><b>${item.qty}</b><button data-qty="${p.id}" data-delta="1">+</button></div></div><button class="remove" data-remove="${p.id}">×</button></div>`}).join("");
 }
 const total=cart.reduce((s,x)=>s+(products.find(p=>p.id===x.id)?.price||0)*x.qty,0);$("#cartTotal").textContent=money(total);$("#checkoutTotal").textContent=money(total);$("#checkoutBtn").disabled=!cart.length;$("#checkoutBtn").style.opacity=cart.length?1:.5;
}
function renderFavorites(){const host=$("#favoriteItems");const list=products.filter(p=>favorites.includes(p.id));host.innerHTML=list.length?list.map(p=>`<div class="cart-row"><img src="${p.image}" onerror="this.src='${imageFallback}'" alt=""><div><h4>${p.name}</h4><small>${money(p.price)}</small><button class="add-btn" style="width:auto;height:auto;padding:5px 9px;font-size:12px;margin-top:7px" data-add="${p.id}">Savatga +</button></div><button class="remove" data-fav="${p.id}">♥</button></div>`).join(""):'<div class="drawer-empty">♡<h3>Sevimlilar hozircha bo‘sh</h3></div>'}
function openDrawer(id){closeAll();$("#overlay").classList.add("show");$(id).classList.add("open")}
function closeAll(){$("#overlay").classList.remove("show");document.querySelectorAll(".drawer").forEach(x=>x.classList.remove("open"));document.querySelectorAll(".modal-wrap").forEach(x=>x.classList.remove("show"))}
function openProduct(id){const p=products.find(x=>x.id===id);if(!p)return;$("#productModalContent").innerHTML=`<div class="product-modal-content"><img src="${p.image}" onerror="this.src='${imageFallback}'" alt="${p.name}"><div><span class="product-category">${p.category}</span><h2>${p.name}</h2><div class="rating">★ ${p.rating} / 5</div><p>${p.desc}</p><div class="modal-price">${money(p.price)}</div><button class="btn primary full" data-add="${p.id}">🛒 Savatga qo‘shish</button></div></div>`;$("#productModal").classList.add("show")}
document.addEventListener("click",e=>{
 const cat=e.target.closest("[data-category]");if(cat){activeCategory=cat.dataset.category;$("#categoryFilter").value="all";renderCategories();renderProducts();$("#shop").scrollIntoView({behavior:"smooth"})}
 const add=e.target.closest("[data-add]");if(add){addToCart(Number(add.dataset.add));}
 const fav=e.target.closest("[data-fav]");if(fav){const id=Number(fav.dataset.fav);favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];save();renderProducts();renderFavorites();toast(favorites.includes(id)?"Sevimlilarga qo‘shildi":"Sevimlilardan olib tashlandi")}
 const view=e.target.closest("[data-view]");if(view&&!e.target.closest("[data-fav]"))openProduct(Number(view.dataset.view));
 const qty=e.target.closest("[data-qty]");if(qty){const id=Number(qty.dataset.qty),item=cart.find(x=>x.id===id);if(item){item.qty+=Number(qty.dataset.delta);if(item.qty<=0)cart=cart.filter(x=>x.id!==id);save();renderCart()}}
 const rem=e.target.closest("[data-remove]");if(rem){cart=cart.filter(x=>x.id!==Number(rem.dataset.remove));save();renderCart()}
 if(e.target.closest("#cartBtn")){renderCart();openDrawer("#cartDrawer")}
 if(e.target.closest("#favoritesBtn")){renderFavorites();openDrawer("#favoritesDrawer")}
 if(e.target.closest("[data-close]")||e.target.id==="overlay")closeAll();
 if(e.target.closest("#checkoutBtn")&&!e.target.closest("#checkoutBtn").disabled){$("#checkoutTotal").textContent=$("#cartTotal").textContent;closeAll();$("#checkoutModal").classList.add("show")}
 if(e.target.closest("#themeToggle")){document.body.classList.toggle("dark");localStorage.setItem("pet_theme",document.body.classList.contains("dark")?"dark":"light")}
 if(e.target.closest("#menuToggle"))$("#nav").classList.toggle("open");
 if(e.target.closest("#nav a"))$("#nav").classList.remove("open");
});
$("#searchInput").addEventListener("input",renderProducts);$("#categoryFilter").addEventListener("change",()=>{activeCategory="all";renderCategories();renderProducts()});$("#sortSelect").addEventListener("change",renderProducts);
$("#checkoutForm").addEventListener("submit",e=>{
 e.preventDefault();if(!cart.length){toast("Savatingiz bo‘sh");return}
 const data=Object.fromEntries(new FormData(e.currentTarget).entries());
 const order={number:"PW"+Date.now().toString().slice(-7),...data,items:cart.map(x=>({...x})),total:cart.reduce((s,x)=>s+(products.find(p=>p.id===x.id)?.price||0)*x.qty,0),date:new Date().toISOString(),status:"Yangi"};
 const orders=JSON.parse(localStorage.getItem("pet_orders")||"[]");orders.unshift(order);localStorage.setItem("pet_orders",JSON.stringify(orders));cart=[];save();renderCart();e.currentTarget.reset();closeAll();toast("Buyurtmangiz qabul qilindi! № "+order.number);
});
$("#themeToggle").textContent=localStorage.getItem("pet_theme")==="dark"?"☀":"☾";if(localStorage.getItem("pet_theme")==="dark")document.body.classList.add("dark");
$("#year").textContent=new Date().getFullYear();renderCategories();renderProducts();renderCart();updateCounts();
