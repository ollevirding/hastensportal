/* Shared, browser-local stars and cosmetic themes. No learning content is gated by purchases. */
(()=>{
'use strict';
const KEY='hastens-themes-v1';
const themes=[
 // id, name, price, background, surface, soft/tiles, text, muted, accent, border, decorative secondary
 ['original','Original',0,'#f8f5ee','#fff9ed','#e7ddcc','#40382e','#70675b','#654c37','#d8cdbb','#dce8d5'],
 ['dark','Mörkt läge',0,'#171a22','#242833','#303744','#f0f3f8','#b9c3d2','#9fc0ed','#4b5565','#8796b3'],
 ['pastel','Pastell',5,'#faedf6','#fffaff','#e9dff5','#433650','#655670','#9a4c86','#dbc7e2','#bfe0df'],
 ['ocean','Havsbris',5,'#eaf6fa','#f8fdff','#d0eaf4','#183f57','#4b6577','#256d89','#a3cbd9','#83c8d2'],
 ['lavender','Lavendeldröm',5,'#f4edff','#fffaff','#e8d9f9','#48345e','#695779','#7750a2','#d5bfe9','#b39bd8'],
 ['sunset','Solnedgång',10,'#fff0e3','#fff9f1','#ffd7b6','#603a35','#80594f','#a54c38','#e4b59f','#f3a5ab'],
 ['sakura','Sakura',10,'#fff0f4','#fffafd','#f8dce8','#603249','#805568','#a44475','#e9b9cf','#e5a1c4'],
 ['candy','Godisland',10,'#fff1f8','#fffaff','#ffc9e6','#562b63','#755781','#a13284','#e9aed2','#b5eee7'],
 ['ice','Iskristall',10,'#edfaff','#fbfdff','#d5edf8','#25415a','#49657c','#386d9b','#accede','#a3d8f6'],
 ['forest','Förtrollad skog',15,'#e3ebdb','#f5f8ee','#c6d7b8','#2b452e','#53664c','#3d6c44','#aebfa0','#8caa7d'],
 ['rainbow','Regnbåge',15,'#fff6ed','#fffdf8','#fbe5be','#443850','#66566e','#8052a5','#ded0df','#bde9dc'],
 ['retro','Retro 8-bit',15,'#242039','#312b4a','#40375f','#fff2dd','#d0c3e3','#f4c66b','#7b6894','#ed7894'],
 ['autumn','Höstmys',15,'#f8e9d4','#fff7e6','#e9c79e','#5b3827','#77533d','#9c502a','#d2aa84','#cf8c5f'],
 ['neon','Neon Cyber',20,'#100f1c','#1d1b32','#2c2846','#f3f3ff','#c6c1df','#00f5ff','#b14bcd','#ff36c6'],
 ['blue-neon','Blå neon',20,'#07182c','#10263e','#193c5f','#eff8ff','#b7d8f0','#4adeff','#387eb1','#80a6ff'],
 ['halloween','Halloween',20,'#25192f','#35263d','#4b3253','#fff4e6','#dec5da','#ffab56','#925ea1','#b6d66e'],
 ['night','Stjärnnatt',20,'#151c38','#252e52','#384570','#f0edff','#c5c6e7','#f2df9d','#6d79bd','#9b9ceb'],
 ['galaxy','Galax',25,'#1b1033','#30234d','#453267','#f7efff','#d3c3ed','#e1b5ff','#8d65b7','#6ec5f0'],
 ['kawaii','Kawaii',25,'#fff1f8','#fffaff','#f8dbea','#66405e','#79576f','#a74e86','#e8c1da','#b9e8d6'],
 ['gold','Guld',30,'#221b11','#32281b','#49391e','#fff4d6','#e2cfa5','#f2ce76','#a78547','#e2b355']
].map(([id,name,price,bg,surface,soft,ink,muted,accent,border,extra])=>({id,name,price,bg,surface,soft,ink,muted,accent,border,extra}));
const catalog=new Map(themes.map(t=>[t.id,t]));
const awardsForMath=[1,2,3],blogTasks=new Set(['story','argument','review','fact','']);
const modes=['discover','recognise','match','remember','listen','use','reading','master'];
function read(key){try{return JSON.parse(localStorage.getItem(key)||'null')}catch{return null}}
const blank=()=>({awards:{},purchases:{},selected:'original'});
let state=blank();const prior=read(KEY);
if(prior&&typeof prior==='object'){if(prior.awards&&typeof prior.awards==='object')for(const [k,v] of Object.entries(prior.awards))if(/^(math|blog|english|chess|so|no):/.test(k)&&Number.isInteger(v)&&v>0&&v<=3)state.awards[k]=v;if(prior.purchases&&typeof prior.purchases==='object')for(const [k,v] of Object.entries(prior.purchases))if(catalog.has(k)&&catalog.get(k).price>0&&Number.isInteger(v)&&v>=0&&v<=30)state.purchases[k]=v;if(catalog.has(prior.selected))state.selected=prior.selected}
function owns(id){const t=catalog.get(id);return !!t&&(t.price===0||Object.hasOwn(state.purchases,id))}
if(!owns(state.selected))state.selected='original';
const earned=()=>Object.values(state.awards).reduce((a,b)=>a+b,0);
const spent=()=>Object.values(state.purchases).reduce((a,b)=>a+b,0);
const balance=()=>Math.max(0,earned()-spent());
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state));return true}catch{return false}}
function contrastText(hex){let [r,g,b]=hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b>.179?'#15151b':'#ffffff'}
function setPalette(t,node){for(const [k,v] of Object.entries({bg:t.bg,surface:t.surface,soft:t.soft,ink:t.ink,muted:t.muted,accent:t.accent,border:t.border,extra:t.extra,'on-accent':contrastText(t.accent)}))node.style.setProperty('--theme-'+k,v)}
function apply(){const t=catalog.get(state.selected)||themes[0];document.documentElement.dataset.portalTheme=t.id;setPalette(t,document.documentElement);updateHeader()}
function updateHeader(){let b=document.querySelector('#theme-wallet');if(b){b.textContent='⭐ '+balance()+' · Teman';b.setAttribute('aria-label','Temabutik, '+balance()+' stjärnor')}}
function sync(){
 const old={...state.awards};let gained=0;
 function add(key,n){if(!Object.hasOwn(state.awards,key)){state.awards[key]=n;gained+=n}}
 // Each level and task is rewarded once, including progress made before this update.
 for(const [id,r] of Object.entries(results||{})){const m=id.match(/^matte-v7-(\d+)-([012])$/);if(m&&Number(m[1])<16&&r?.total===10&&r.score>=8)add('math:'+m[1]+':'+m[2],awardsForMath[+m[2]]);if(/^chess-v4-\d+$/.test(id)&&r?.score===1&&r.total===1)add('chess:'+id,2);const so=id.match(/^so-v1-(geo|hist|soc|rel)-(map|silhouette|flag|terms|quiz)-([012])$/);if(so&&r?.total===10&&r.score>=8)add('so:'+id,awardsForMath[+so[3]]);if(id==='so-v1-hist-timeline'&&r?.total===6&&r.score===6)add('so:'+id,2);const no=id.match(/^no-v1-varme-(terms|materials|quiz)-([012])$/);if(no&&r?.total===10&&r.score>=8)add('no:'+id,awardsForMath[+no[2]])}
 const blog=read('hastens-blog-v1');if(Array.isArray(blog?.posts))for(const p of blog.posts){const pub=p?.published;if(pub&&typeof pub.title==='string'&&pub.title.trim()&&typeof pub.body==='string'&&pub.body.trim()&&blogTasks.has(pub.task))add('blog:'+(pub.task||'other'),3)}
 const english=read('hastens-english-v1');for(let n=1;n<=20;n++)if(modes.every(mode=>english?.done?.['avatar2-'+n+':'+mode]))add('english:'+n,2);
 if(gained&&!persist()){state.awards=old;gained=0}
 updateHeader();return gained
}
const originalSave=save;
save=function(...args){const result=originalSave(...args);window.portalLastStarGain=sync();return result};
window.portalSyncStars=sync;
let chosen=state.selected;
function selectTheme(id){if(!owns(id))return false;let old=state.selected;state.selected=id;if(!persist()){state.selected=old;return false}apply();return true}
function purchase(id){const t=catalog.get(id);if(!t||owns(id)||balance()<t.price)return false;const old=state.selected;state.purchases[id]=t.price;state.selected=id;if(!persist()){delete state.purchases[id];state.selected=old;return false}apply();return true}
const make=(tag,txt,parent,cls)=>el(tag,txt,parent,cls);
function shop(id=chosen,message=''){
 sync();chosen=catalog.has(id)?id:state.selected;clear();setPortalNav(null);btn('← Startsida',home,app);const head=make('section',undefined,app,'theme-shop-head');
 const copy=make('div',undefined,head);make('h2','Temabutiken',copy);make('p','Tjäna stjärnor och gör Hästens Portal till din egen.',copy);let wallet=make('div',undefined,head,'theme-wallet-card');make('strong','⭐ '+balance(),wallet);make('span','Stjärnor att använda',wallet);
 if(message){let status=make('p',message,app,'theme-status');status.setAttribute('role','status')}
 const t=catalog.get(chosen),preview=make('section',undefined,app,'theme-feature');const display=make('div',undefined,preview,'theme-preview');setPalette(t,display);display.dataset.previewTheme=t.id;
 const bar=make('div',undefined,display,'theme-preview-header');make('strong','🐴 Hästens Portal',bar);make('span','⭐ '+balance(),bar);const mini=make('div',undefined,display,'theme-preview-grid');for(const name of ['➗ Matematik','🌍 Engelska','📖 Svenska','♞ Schack'])make('div',name,mini,'theme-preview-tile');
 const desc=make('div',undefined,preview,'theme-feature-info');make('h3',t.name,desc);make('p',t.id===state.selected?'Ditt aktiva tema':owns(t.id)?'Upplåst – byt när du vill':t.price+' stjärnor',desc);
 if(t.id===state.selected){const b=btn('Aktivt tema ✓',()=>{},desc,'theme-buy');b.disabled=true}else if(owns(t.id))btn('Använd tema',()=>shop(t.id,selectTheme(t.id)?'Temat har ändrats!':'Kunde inte spara temat.'),desc,'theme-buy');else{let b=btn('Lås upp · ⭐ '+t.price,()=>shop(t.id,purchase(t.id)?'Du har låst upp '+t.name+'!':'Kunde inte låsa upp temat.'),desc,'theme-buy');b.disabled=balance()<t.price;if(b.disabled)make('small','Du behöver '+(t.price-balance())+' stjärnor till.',desc)}
 make('h3','Alla färgteman',app,'theme-catalog-heading');const grid=make('div',undefined,app,'theme-catalog');for(const item of themes){let tile=btn(undefined,()=>shop(item.id),grid,'theme-tile');tile.setAttribute('aria-pressed',String(item.id===chosen));tile.setAttribute('aria-label',item.name+', '+(item.id===state.selected?'aktivt':owns(item.id)?'upplåst':item.price+' stjärnor'));const sw=make('div',undefined,tile,'theme-swatches');for(const color of [item.bg,item.soft,item.accent,item.extra]){let block=make('span',undefined,sw);block.style.background=color}make('strong',item.name,tile);make('small',item.id===state.selected?'✓ Aktivt':owns(item.id)?'✓ Upplåst':'🔒 '+item.price+' ⭐',tile)}
 const rules=make('details',undefined,app,'theme-rules');make('summary','Så tjänar du stjärnor',rules);const list=make('ul',undefined,rules);for(const row of ['Matematik: Träna +1, Utveckla +2, Testa +3 vid godkänt resultat.','Svenska: +3 första gången en skrivuppgiftstyp publiceras (inklusive Övrigt).','Engelska: +2 när alla åtta uppdrag i ett avsnitt är avklarade.','Schack: +2 per löst problem.','SO: +1, +2 och +3 för godkända nivåer. +2 för en felfri tidslinje.','NO: +1, +2 och +3 för godkända nivåer.','Varje belöning kan tjänas en gång. Hästskor i Horse Ranch är separat valuta.'])make('li',row,list);make('p','Stjärnor och teman sparas på den här enheten.',rules,'muted');
}
window.portalThemeShop=()=>shop(state.selected);
const wallet=document.querySelector('#theme-wallet');if(wallet)wallet.onclick=window.portalThemeShop;
sync();apply();
})();
