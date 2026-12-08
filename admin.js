const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const ST={new:'جديد',preparing:'قيد التحضير',ready:'جاهز',done:'تم',cancelled:'ملغي'};
let tk=sessionStorage.getItem('tk'),tab='menu',orders=[],menu,last=null;
const en=s=>String(s).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c));
async function api(p,method='GET',b){const r=await fetch('/api/'+p,{method,headers:{Authorization:'Bearer '+tk},body:b&&JSON.stringify(b)}),j=await r.json();
 if(r.status===401&&p!=='login'){sessionStorage.clear();location.reload()}if(!r.ok){$('#msg').textContent=j.error;throw j.error}return j}
async function pull(){orders=await api('admin/orders');menu=await api('menu');const id=orders[0]?.id||0;
 if(last!==null&&id>last){try{const a=new AudioContext(),o=a.createOscillator();o.connect(a.destination);o.start();o.stop(a.currentTime+.3)}catch{}if(tab==='orders')show()}last=id}
const card=d=>`<div class="c" data-id="${d.id||''}"><img src="${esc(d.photo||'logo.png')}" alt=""> <input name="name" value="${esc(d.name)}" placeholder="اسم الصنف"><input name="nameEn" value="${esc(d.nameEn)}" placeholder="English"><input name="desc" value="${esc(d.desc)}" placeholder="الوصف">
<select name="category">${menu.categories.filter(c=>c.id!=='all').map(c=>`<option value="${esc(c.id)}" ${c.id===d.category?'selected':''}>${esc(c.name)}</option>`).join('')}</select>
${d.variants?d.variants.map(v=>`<label>${esc(v.label)} <input class="vp" data-l="${esc(v.label)}" value="${v.price}" inputmode="decimal"></label>`).join(''):`<label>السعر <input name="price" value="${d.price??''}" inputmode="decimal"></label>`}
<label>الصورة <input type="file" accept="image/*"></label><label><input type="checkbox" name="available" ${d.available!==false?'checked':''}> متاح</label><button data-save>حفظ</button>${d.id?'<button data-del>حذف</button><button data-nophoto>رجّع اللوجو</button>':''}</div>`;
function show(){const v=$('#v');$('#msg').textContent='';
 if(tab==='menu')v.innerHTML='<button data-new>＋ صنف جديد</button>'+menu.dishes.map(card).join('');
 if(tab==='orders')v.innerHTML=orders.map(o=>`<div class="c"><b>#${o.id} ${esc(o.name)}</b> <a href="tel:${esc(o.phone)}" style="color:#f2b705">${esc(o.phone)}</a><p>${new Date(o.createdAt).toLocaleString('ar-EG')}<br>${o.type==='delivery'?'توصيل: '+esc(o.address):'استلام: '+esc(o.pickupTime)}<br>${o.items.map(i=>`${esc(i.name)} × ${i.qty}`).join('<br>')}<br>${esc(o.note)}<br>الإجمالي ${o.total} ج.م</p><select data-o="${o.id}">${Object.entries(ST).map(([k,x])=>`<option value="${k}" ${k===o.status?'selected':''}>${x}</option>`).join('')}</select></div>`).join('')||'لا توجد طلبات';
 if(tab==='stats'){const ok=orders.filter(o=>o.status!=='cancelled'),sum=a=>a.reduce((s,o)=>s+o.total,0),top={};ok.forEach(o=>o.items.forEach(i=>top[i.name]=(top[i.name]||0)+i.qty));
  v.innerHTML=`<div class="c">إجمالي المبيعات: ${sum(ok)}<br>مبيعات اليوم: ${sum(ok.filter(o=>new Date(o.createdAt).toDateString()===new Date().toDateString()))}<br>عدد الطلبات: ${ok.length}</div><div class="c">الأكثر طلباً<br>${Object.entries(top).sort((a,b)=>b[1]-a[1]).slice(0,7).map(([n,q])=>`${esc(n)}: ${q}`).join('<br>')}</div>`}
 if(tab==='set'){const s=menu.settings;v.innerHTML=`<div class="c"><label>الاسم <input id="sn" value="${esc(s.name)}"></label><label>واتساب <input id="sp" value="${esc(s.phone)}"></label><label>التوصيل <input id="sf" value="${s.deliveryFee}"></label><label><input type="checkbox" id="so" ${s.open?'checked':''}> مفتوح</label><button data-set>حفظ</button></div>`}}
const shrink=async f=>{const b=await createImageBitmap(f),k=Math.min(1,800/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*k;c.height=b.height*k;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(b,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.82)};
document.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(b.id==='in'){const j=await api('login','POST',{password:$('#pw').value});sessionStorage.setItem('tk',tk=j.token);return start()}
 if(d.t){tab=d.t;return show()}
 if('new'in d){b.insertAdjacentHTML('afterend',card({name:'',category:menu.categories[1]?.id}));return}
 const c=b.closest('.c');
 if('set'in d)await api('admin/settings','PUT',{name:$('#sn').value,phone:en($('#sp').value),deliveryFee:+en($('#sf').value),open:$('#so').checked});
 else if('del'in d){if(!confirm('حذف الصنف؟'))return;await api('admin/dishes/'+c.dataset.id,'DELETE')}
 else if('save'in d||'nophoto'in d){const old=menu.dishes.find(x=>x.id==c.dataset.id)||{},f=n=>c.querySelector(`[name=${n}]`),file=c.querySelector('[type=file]').files[0];
  const body={...old,name:f('name').value,nameEn:f('nameEn').value,desc:f('desc').value,category:f('category').value,available:f('available').checked,removePhoto:'nophoto'in d};
  const prices=[...c.querySelectorAll('.vp'),...c.querySelectorAll('[name=price]')];
  if(prices.some(i=>!(+en(i.value)>0)))return alert('اكتب سعر صحيح');
  if(old.variants)body.variants=[...c.querySelectorAll('.vp')].map(i=>({label:i.dataset.l,price:+en(i.value)}));else body.price=+en(f('price').value);
  if(file&&!body.removePhoto)body.photoData=await shrink(file);
  await api(old.id?'admin/dishes/'+old.id:'admin/dishes',old.id?'PUT':'POST',body)}
 else return;
 await pull();show();$('#msg').textContent='✓ تم الحفظ';alert('✓ تم الحفظ')};
document.onchange=async e=>{if(e.target.dataset.o){await api('admin/orders/'+e.target.dataset.o,'PATCH',{status:e.target.value});await pull()}};
async function start(){await pull();$('#nav').hidden=false;show();setInterval(pull,10000)}
if(tk)start();
