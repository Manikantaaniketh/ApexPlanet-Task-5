(()=>{const e=document.getElementById("productGrid"),
    t=document.getElementById("q"),
    n=document.getElementById("cat"),
    r=document.getElementById("sort"),
    o=document.getElementById("cartBtn"),
    a=document.getElementById("cartCount"),
    s=document.getElementById("cartDrawer"),
    i=document.getElementById("cartItems"),
    c=document.getElementById("cartTotal"),
    d=document.getElementById("closeCart"),
    u=document.getElementById("clearCart"),
    l=document.getElementById("checkout"),
    m=document.getElementById("shown"),
    p=document.getElementById("storageBadge");
    let g=JSON.parse(localStorage.getItem("ms_cart")||"{}");
    function f(){a.textContent=Object.values(g).reduce((e,t)=>e+t.qty,0)}
    function v(){localStorage.setItem("ms_cart",JSON.stringify(g));f();renderCart()}
    const  h=[{id:1,name:"Classic T-Shirt",cat:"clothing",price:20,rating:4.5,
        img:"https://picsum.photos/id/1011/600/400"},
        {id:2,name:"Noise Cancelling Headphones",cat:"electronics",price:120,rating:4.7,
            img:"https://picsum.photos/id/1080/600/400"},
            {id:3,name:"Running Shoes",cat:"clothing",price:65,rating:4.3,
                img:"https://picsum.photos/id/21/600/400"},
                {id:4,name:"Compact Laptop",cat:"electronics",price:799,rating:4.8,
                    img:"https://picsum.photos/id/180/600/400"},
                    {id:5,name:"Bestseller Book",cat:"books",price:14,rating:4.9,
                        img:"https://picsum.photos/id/1060/600/400"},
                        {id:6,name:"Wireless Mouse",cat:"electronics",price:25,rating:4.4,
                            img:"https://picsum.photos/id/33/600/400"}];
                            function render(products)
                            {e.innerHTML=products.map(p=>`<article class="card" data-id="${p.id}" role="article">
                                <img class="thumb" loading="lazy" src="${p.img}?w=600&auto=format" srcset="${p.img}?w=400 400w, ${p.img}?w=600 800w, ${p.img}?w=1000 1200w" alt="${p.name}">
                                <div class="card-body">
                                <div class="title">
                                ${p.name}</div>
                                <div class="meta">${p.cat} · ⭐ ${p.rating}</div>
                                <div class="row"><div class="price">$${p.price}</div>
                                <button class="btn add" data-id="${p.id}">Add</button>
                                </div>
                                </div>
                                </article>`).join("");m.textContent=products.length}
                                function getFiltered()
                                {const q=t.value.trim().toLowerCase(),cat=n.value,sort=r.value;
                                    let out=h.filter(p=>(cat==="all"||p.cat===cat)&&(p.name.toLowerCase().includes(q)||p.cat.includes(q)));
                                    if(sort==="rating")out.sort((a,b)=>b.rating-a.rating);
                                    else if(sort==="priceLow")out.sort((a,b)=>a.price-b.price);
                                    else if(sort==="priceHigh")out.sort((a,b)=>b.price-a.price);
                                    return out}function onGridClick(ev)
                                    {const btn=ev.target.closest(".add");
                                        if(!btn) return;const id=btn.dataset.id,prod=h.find(x=>String(x.id)===String(id));if(!g[id])g[id]={...prod,qty:0};
                                        g[id].qty+=1;v();showToast(`${prod.name} added`) }
                                        function renderCart(){i.innerHTML="";const keys=Object.keys(g);
                                            if(!keys.length){i.innerHTML='<div class="empty">Your cart is empty</div>';
                                                c.textContent="Total: $0";return}
                                                let total=0;keys.forEach(k=>{
                                                    const it=g[k];total+=it.price*it.qty;
                                                    const div=document.createElement("div");
                                                    div.className="cart-item";
                                                    div.innerHTML=`<div style="flex:1">
                                                    <div style="font-weight:600">${it.name}</div>
                                                    <div class="meta">${it.cat} · $${it.price} × ${it.qty}</div></div>
                                                    <div class="qty">
                                                    <button data-op="dec" data-id="${k}" class="small">−</button>
                                                    <button data-op="inc" data-id="${k}" class="small">+</button>
                                                    <button data-op="rem" data-id="${k}" class="small">✕</button></div>`;
                                                    i.appendChild(div)});
                                                    c.textContent=`Total: $${total}` }
                                                    function cartControls(ev){
                                                        const t=ev.target;
                                                        const op=t.dataset.op,id=t.dataset.id;
                                                        if(!op) return; 
                                                        if(op==="inc"){g[id].qty+=1;v()}
                                                        else if(op==="dec"){g[id].qty=Math.max(0,g[id].qty-1);
                                                            if(g[id].qty===0)delete g[id];v()}
                                                            else if(op==="rem"){delete g[id];v()} }
                                                            function clearCart(){g={};v();showToast("Cart cleared")}function checkout()
                                                            {if(!Object.keys(g).length)
                                                                {showToast("Cart empty");return}showToast("Checkout — (demo): purchase simulated");g={};v()}
                                                                let toastTimer=0;
                                                                function showToast(msg){
                                                                    const tEl=document.createElement("div");
                                                                    tEl.textContent=msg;
                                                                    tEl.style.cssText="position:fixed;left:50%;transform:translateX(-50%);bottom:24px;background:#111;color:#fff;padding:10px 14px;border-radius:8px;box-shadow:0 8px 30px rgba(2,6,23,0.2);z-index:9999";
                                                                    document.body.appendChild(tEl);
                                                                    clearTimeout(toastTimer);
                                                                    toastTimer=setTimeout(()=>{tEl.remove()},2600)}const deb=(fn,wait=220)=>{let ti;return(...a)=>{clearTimeout(ti);ti=setTimeout(()=>fn(...a),wait)}};
                                                                    const update=deb(()=>{render(getFiltered())},160);
                                                                    e.addEventListener("click",onGridClick);
                                                                    e.addEventListener("click",ev=>{const btn=ev.target.closest("[data-op]");
                                                                        if(btn)cartControls(ev)});
                                                                        o.addEventListener("click",()=>{s.classList.toggle("open");
                                                                            o.setAttribute("aria-expanded",String(s.classList.contains("open")))});
                                                                            d.addEventListener("click",()=>{s.classList.remove("open");o.setAttribute("aria-expanded","false")});
                                                                            u.addEventListener("click",clearCart);
                                                                            l.addEventListener("click",checkout);
                                                                            t.addEventListener("input",update);
                                                                            n.addEventListener("change",update);
                                                                            r.addEventListener("change",update);window.addEventListener("load",()=>{render(getFiltered());
                                                                                f();renderCart();
                                                                                if("onLine"in navigator)storageBadge():p.innerText="offline"});
                                                                                function storageBadge()
                                                                                {p.textContent=navigator.onLine?"online":"offline";window.addEventListener("online",()=>p.textContent="online");
                                                                                    window.addEventListener("offline",()=>p.textContent="offline")} })();