const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const T={ar:{brand:'أم هاشم',search:'🔍 ابحث عن أكلة...',cart:'🛒 السلة',empty:'سلتك فاضية',cur:'ج.م',next:'إتمام الطلب',set:'الإعدادات',lang:'اللغة',dark:'الوضع الداكن',install:'تحميل التطبيق',hint:'من قائمة المتصفح اختر «إضافة إلى الشاشة الرئيسية»',del:'توصيل',pick:'استلام من المطعم',name:'الاسم',phone:'رقم الموبايل',addr:'العنوان بالتفصيل',time:'ميعاد الاستلام',note:'ملاحظات',send:'تأكيد الطلب',done:'تم استلام طلبك رقم',wa:'أرسل على واتساب',fail:'مفيش اتصال بالسيرفر، ابعت الطلب على واتساب',open:'🟢 مفتوح الآن',closed:'🔴 مغلق حالياً',off:'غير متاح',close:'إغلاق',fee:'التوصيل',bad:'اكمل البيانات برقم موبايل صحيح'},
en:{brand:'Om Hashem',search:'🔍 Search dishes...',cart:'🛒 Cart',empty:'Your cart is empty',cur:'EGP',next:'Checkout',set:'Settings',lang:'Language',dark:'Dark mode',install:'Install app',hint:'Use the browser menu: “Add to Home Screen”',del:'Delivery',pick:'Pickup',name:'Name',phone:'Mobile',addr:'Full address',time:'Pickup time',note:'Notes',send:'Place order',done:'Order received, number',wa:'Send on WhatsApp',fail:'No server connection, send your order on WhatsApp',open:'🟢 Open now',closed:'🔴 Closed',off:'Unavailable',close:'Close',fee:'Delivery fee',bad:'Fill in the details with a valid mobile'}};
let lang=get('lang','ar'),theme=get('theme',matchMedia('(prefers-color-scheme:light)').matches?'light':'dark'),menu=get('menu',null),cart=get('cart2',[]),cat='all',prompt_;
const t=k=>T[lang][k],nm=x=>lang==='en'&&x.nameEn||x.name,img=d=>esc(d?.photo||'logo.png'),dish=id=>menu.dishes.find(d=>d.id===id);
const price=c=>{const d=dish(c.id);return d?.variants?d.variants.find(v=>v.label===c.v)?.price:d?.price};
const total=()=>cart.reduce((s,c)=>s+price(c)*c.qty,0);
function render(){
 Object.assign(document.documentElement,{lang,dir:lang==='ar'?'rtl':'ltr'});document.documentElement.dataset.theme=theme;
 $('#brand').textContent=t('brand');$('#q').placeholder=t('search');if(!menu)return;
 cart=cart.filter(c=>dish(c.id)?.available!==false&&price(c)!=null);set('cart2',cart);
 $('#state').textContent=t(menu.settings.open?'open':'closed');
 const cats=[{id:'all',name:'الكل',nameEn:'All'},...menu.categories.filter(c=>c.id!=='all')];
 $('#cats').innerHTML=cats.map(c=>`<button data-c="${esc(c.id)}" class="${c.id===cat?'on':''}">${esc(nm(c))}</button>`).join('');
 grid();fab()}
function grid(){const q=$('#q').value.trim().toLowerCase();
 $('#grid').innerHTML=menu.dishes.filter(d=>(cat==='all'||d.category===cat)&&`${d.name} ${d.nameEn||''}`.toLowerCase().includes(q)).map((d,i)=>`<article class="cd" style="animation-delay:${Math.min(i,12)*50}ms"><img src="${img(d)}" alt="" loading="lazy"><div><b>${esc(nm(d))}</b><p>${esc(d.desc)}${d.includes?'<br>'+esc(d.includes.join('، ')):''}</p>${(d.variants||[{label:'',price:d.price}]).map(v=>`<button class="add" data-add="${d.id}" data-v="${esc(v.label)}" ${d.available===false?'disabled':''}><span>${d.available===false?t('off'):'＋ '+esc(v.label)}</span><span>${v.price} ${t('cur')}</span></button>`).join('')}</div></article>`).join('')}
function fab(){$('#fab').innerHTML=`<span>${t('cart')} (${cart.reduce((s,c)=>s+c.qty,0)})</span><span>${total()} ${t('cur')}</span>`}
function modal(h){const d=$('#dlg');d.innerHTML=h+`<button class="go" data-x style="background:#777">${t('close')}</button>`;if(!d.open)d.showModal()}
function showCart(){modal(`<h2>${t('cart')}</h2>`+(cart.map((c,i)=>`<div class="row it"><img src="${img(dish(c.id))}" alt=""><span>${esc(nm(dish(c.id)))} ${esc(c.v)}<br>${price(c)*c.qty} ${t('cur')}</span><button data-q="${i}" data-n="-1">−</button><b>${c.qty}</b><button data-q="${i}" data-n="1">＋</button></div>`).join('')||`<p>${t('empty')}</p>`)+(cart.length?`<button class="go" data-ck>${t('next')} (${total()} ${t('cur')})</button>`:''))}
function settings(){modal(`<h2>${t('set')}</h2><div class="row"><b>${t('lang')}</b><div class="seg">${['ar','en'].map(l=>`<button data-l="${l}" class="${l===lang?'on':''}">${l==='ar'?'عربي':'English'}</button>`).join('')}</div></div>
<div class="row"><b>${t('dark')}</b><button class="ink" role="switch" aria-label="${t('dark')}" aria-checked="${theme==='dark'}"><i></i><b></b></button></div>
<button id="dl" aria-label="${t('install')}"><svg viewBox="0 0 84 84"><circle cx="42" cy="42" r="36" stroke="#8884"/><circle class="p" cx="42" cy="42" r="36"/><path class="a" stroke="currentColor" d="M42 26v28m-11-11 11 11 11-11"/></svg></button><p id="hint" style="text-align:center">${t('install')}</p>`)}
function checkout(){modal(`<h2>${t('next')}</h2><form id="f"><div class="row"><label><input type="radio" name="type" value="delivery" checked style="width:auto"> ${t('del')}</label><label><input type="radio" name="type" value="pickup" style="width:auto"> ${t('pick')}</label></div>
<input name="name" placeholder="${t('name')}"><input name="phone" inputmode="tel" placeholder="${t('phone')}"><input name="address" placeholder="${t('addr')}"><input name="pickupTime" placeholder="${t('time')}"><textarea name="note" placeholder="${t('note')}"></textarea><p>${t('fee')}: ${menu.settings.deliveryFee} ${t('cur')}</p><p id="err" style="color:var(--g)"></p><button class="go">${t('send')}</button></form>`);
 const f=$('#f'),sync=()=>{const p=f.type.value==='pickup';f.address.hidden=p;f.pickupTime.hidden=!p};f.onchange=sync;sync();
 f.onsubmit=async e=>{e.preventDefault();const b=Object.fromEntries(new FormData(f)),btn=f.querySelector('.go');
  b.phone=b.phone.replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/\D/g,'');
  if(!b.name.trim()||b.phone.length<10||(b.type==='delivery'&&!b.address.trim()))return $('#err').textContent=t('bad');
  b.items=cart.map(c=>({id:c.id,variant:c.v,qty:c.qty}));
  const text=[`طلب من ${b.name} - ${b.phone}`,b.type==='pickup'?'استلام '+b.pickupTime:'توصيل: '+b.address,...cart.map(c=>`${dish(c.id).name} ${c.v} × ${c.qty}`),`الإجمالي: ${total()+(b.type==='delivery'?+menu.settings.deliveryFee:0)} ج.م`,b.note].join('\n');
  const wa=n=>`<a class="go" target="_blank" href="https://wa.me/${esc(menu.settings.phone)}?text=${encodeURIComponent((n?'#'+n+'\n':'')+text)}">${t('wa')}</a>`;
  btn.disabled=true;let r,j;
  try{r=await fetch('/api/orders',{method:'POST',body:JSON.stringify(b)});j=await r.json()}catch{return modal(`<p>${t('fail')}</p>`+wa())}
  if(!r.ok){btn.disabled=false;return $('#err').textContent=j.error}
  modal(`<h2>✅ ${t('done')} ${j.id}</h2>`+wa(j.id));cart=[];set('cart2',cart);fab()}}
document.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(b.id==='menuBtn')settings();else if(b.id==='fab')showCart();else if('x'in d)$('#dlg').close();else if('ck'in d)checkout();
 else if(d.c){cat=d.c;render()}
 else if(d.add){const c=cart.find(c=>c.id===+d.add&&c.v===d.v);c?c.qty=Math.min(99,c.qty+1):cart.push({id:+d.add,v:d.v,qty:1});set('cart2',cart);fab();$('#fab').classList.remove('bump');void $('#fab').offsetWidth;$('#fab').classList.add('bump')}
 else if(d.q){const c=cart[d.q];c.qty=Math.min(99,c.qty+ +d.n);if(c.qty<1)cart.splice(d.q,1);set('cart2',cart);fab();showCart()}
 else if(d.l){set('lang',lang=d.l);render();settings()}
 else if(b.matches('.ink')){set('theme',theme=theme==='dark'?'light':'dark');b.setAttribute('aria-checked',theme==='dark');document.documentElement.dataset.theme=theme}
 else if(b.id==='dl'){b.classList.add('on');setTimeout(()=>{if(prompt_){prompt_.prompt();prompt_=null}else $('#hint').textContent=t('hint')},1200)}};
$('#q').oninput=()=>menu&&grid();
addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt_=e});
async function load(){try{const r=await fetch('/api/menu');if(!r.ok)return;const m=await r.json();if(JSON.stringify(m)!==JSON.stringify(menu)){set('menu',menu=m);render()}}catch{}}
render();load();setInterval(load,15000);
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
