// ADMIN_PASSWORD=كلمة_سر node server.js
const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto'),vm=require('vm');
const PORT=process.env.PORT||3000,PASS=process.env.ADMIN_PASSWORD;
if(!PASS){console.error('لازم تحدد ADMIN_PASSWORD');process.exit(1)}
const PUB=path.join(__dirname,'public'),DATA=process.env.DATA_DIR||__dirname,DBF=path.join(DATA,'db.json'),UP=path.join(DATA,'uploads');
fs.mkdirSync(UP,{recursive:true});
const MIME={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.webp':'image/webp'};
const save=()=>{fs.writeFileSync(DBF+'.tmp',JSON.stringify(db,null,1));fs.renameSync(DBF+'.tmp',DBF)};
let db;
if(fs.existsSync(DBF))db=JSON.parse(fs.readFileSync(DBF,'utf8'));
else{const m=vm.runInNewContext(fs.readFileSync(path.join(PUB,'data.js'),'utf8')+';MENU_DATA');
 db={settings:{name:m.restaurant.name,phone:m.restaurant.phone,deliveryFee:0,open:true},categories:m.categories,dishes:m.dishes.map(d=>({...d,available:true})),orders:[],nextId:1,nextDish:1000};save()}
const json=(r,c,o)=>{r.writeHead(c,{'Content-Type':'application/json;charset=utf-8','Cache-Control':'no-store'});r.end(JSON.stringify(o))};
const body=q=>new Promise((ok,no)=>{let s='';q.on('data',c=>{s+=c;if(s.length>3e6){q.destroy();no()}});q.on('end',()=>{try{ok(JSON.parse(s||'{}'))}catch{no()}})});
const str=(v,n=200)=>String(v??'').trim().slice(0,n),num=v=>Math.max(0,+v||0),hash=s=>crypto.createHash('sha256').update(String(s)).digest();
const digits=s=>String(s??'').replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/\D/g,'');
const sessions=new Map(),tries=new Map();
function dish(b,old={}){
 const d={name:str(b.name),nameEn:str(b.nameEn),desc:str(b.desc,300),category:str(b.category,30),available:b.available!==false,photo:old.photo||''};
 if(!d.name)throw'اسم الصنف مطلوب';
 if(b.variants?.length)d.variants=b.variants.slice(0,10).map(v=>({label:str(v.label,40),price:num(v.price)}));else d.price=num(b.price);
 if(b.includes?.length)d.includes=b.includes.map(x=>str(x,40)).filter(Boolean).slice(0,12);
 if(b.removePhoto)d.photo='';
 if(b.photoData){const m=/^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/.exec(b.photoData);if(!m)throw'صورة غير صالحة';
  const f=crypto.randomBytes(8).toString('hex')+'.jpg';fs.writeFileSync(path.join(UP,f),Buffer.from(m[1],'base64'));d.photo='/uploads/'+f}
 return d}
function order(b){
 if(!db.settings.open)throw'المطعم مغلق حالياً';
 const type=b.type==='pickup'?'pickup':'delivery',name=str(b.name,60),phone=digits(b.phone).slice(0,15),address=str(b.address,250);
 if(!name||phone.length<10)throw'بيانات ناقصة';
 if(type==='delivery'&&!address)throw'العنوان مطلوب';
 const items=(b.items||[]).slice(0,60).map(it=>{const d=db.dishes.find(x=>x.id===+it.id);if(!d||!d.available)throw'صنف غير متاح حالياً';
  const v=d.variants?.find(v=>v.label===it.variant);if(d.variants&&!v)throw'صنف غير صحيح';
  return{id:d.id,name:v?`${d.name} (${v.label})`:d.name,price:v?v.price:d.price,qty:Math.min(99,Math.max(1,parseInt(it.qty)||1))}});
 if(!items.length)throw'السلة فارغة';
 const subtotal=items.reduce((s,i)=>s+i.price*i.qty,0),fee=type==='delivery'?num(db.settings.deliveryFee):0;
 const o={id:db.nextId++,createdAt:new Date().toISOString(),status:'new',type,name,phone,address:type==='delivery'?address:'',pickupTime:type==='pickup'?str(b.pickupTime,30):'',note:str(b.note),items,subtotal,fee,total:subtotal+fee};
 db.orders.push(o);save();return o}
http.createServer(async(q,r)=>{try{
 const p=new URL(q.url,'http://x').pathname,M=q.method;
 if(p.startsWith('/api/')){
  if(p==='/api/menu'){const{settings,categories,dishes}=db;return json(r,200,{settings,categories,dishes})}
  if(p==='/api/orders'&&M==='POST')return json(r,201,order(await body(q)));
  if(p==='/api/login'&&M==='POST'){const ip=q.socket.remoteAddress,t=tries.get(ip)||{n:0,at:Date.now()};
   if(Date.now()-t.at>6e5){t.n=0;t.at=Date.now()}
   if(t.n>=5)return json(r,429,{error:'محاولات كتير، جرّب بعد شوية'});
   if(!crypto.timingSafeEqual(hash((await body(q)).password),hash(PASS))){t.n++;tries.set(ip,t);return json(r,401,{error:'كلمة السر غلط'})}
   const k=crypto.randomBytes(24).toString('hex');sessions.set(k,Date.now()+432e5);return json(r,200,{token:k})}
  if(!(sessions.get((q.headers.authorization||'').slice(7))>Date.now()))return json(r,401,{error:'unauthorized'});
  if(p==='/api/admin/orders')return json(r,200,db.orders.slice().reverse());
  if(p==='/api/admin/settings'&&M==='PUT'){const b=await body(q);db.settings={name:str(b.name,60)||db.settings.name,phone:digits(b.phone)||db.settings.phone,deliveryFee:num(b.deliveryFee),open:!!b.open};save();return json(r,200,db.settings)}
  if(p==='/api/admin/dishes'&&M==='POST'){const b=await body(q),d={id:db.nextDish++,...dish(b)};db.dishes.push(d);save();return json(r,201,d)}
  const m=p.match(/^\/api\/admin\/(orders|dishes)\/(\d+)$/);
  if(m){const list=db[m[1]],i=list.findIndex(x=>x.id===+m[2]);if(i<0)throw'غير موجود';
   if(m[1]==='orders'&&M==='PATCH'){const s=(await body(q)).status;if(!['new','preparing','ready','done','cancelled'].includes(s))throw'حالة غلط';list[i].status=s}
   else if(m[1]==='dishes'&&M==='PUT'){const b=await body(q);list[i]={id:list[i].id,...dish(b,list[i])}}
   else if(m[1]==='dishes'&&M==='DELETE')list.splice(i,1);else throw'غير مسموح';
   save();return json(r,200,{ok:true})}
  return json(r,404,{error:'not found'})}
 const up=p.startsWith('/uploads/'),root=up?UP:PUB;
 const fp=path.join(root,up?path.basename(p):p==='/'?'index.html':p==='/admin'?'admin.html':p);
 if(!fp.startsWith(root+path.sep)||!fs.existsSync(fp)||fs.statSync(fp).isDirectory()){r.writeHead(404);return r.end('Not found')}
 r.writeHead(200,{'Content-Type':MIME[path.extname(fp)]||'application/octet-stream','Cache-Control':'no-cache'});fs.createReadStream(fp).pipe(r)
}catch(e){json(r,400,{error:typeof e==='string'?e:'طلب غير صحيح'})}}).listen(PORT,()=>console.log('http://localhost:'+PORT+'  |  /admin'));
