/* Local writing portfolio. Text never leaves this browser. */
(()=>{
'use strict';
const KEY='hastens-blog-v1';
const tasks=[
 {id:'story',label:'Berättande text',icon:'✎',color:'peach',title:'Skriv en berättelse',intro:'En helt vanlig dag händer något oväntat. Vad händer sedan?',tips:['Presentera platsen och huvudpersonen.','Låt något oväntat hända och bygg upp spänningen.','Avsluta så att läsaren förstår vad som förändrades.']},
 {id:'argument',label:'Argumenterande text',icon:'☷',color:'green',title:'Övertyga din läsare',intro:'Vad skulle du vilja förändra i skolan eller på din fritid? Skriv en text som övertygar.',tips:['Presentera din åsikt tydligt.','Ge minst två argument och förklara varför.','Avsluta med en uppmaning.']},
 {id:'review',label:'Bokrecension',icon:'▤',color:'blue',title:'Tipsa om en bok',intro:'Skriv om en bok du har läst. Skulle du rekommendera den till någon annan?',tips:['Berätta vad boken heter och vem som skrivit den.','Beskriv handlingen utan att avslöja slutet.','Motivera vad du tyckte och vem boken passar för.']},
 {id:'fact',label:'Faktatext',icon:'✦',color:'purple',title:'Berätta något spännande',intro:'Välj ett ämne du vill lära andra om. Sortera fakta och förklara med egna ord.',tips:['Inled med vad texten handlar om.','Använd mellanrubriker för att sortera fakta.','Kontrollera fakta och skriv vilka källor du använt.']}
];
const today=()=>new Date().toISOString();
const displayDate=d=>{try{return new Intl.DateTimeFormat('sv-SE',{dateStyle:'medium',timeZone:'Europe/Stockholm'}).format(new Date(d))}catch{return ''}};
const uid=()=>globalThis.crypto?.randomUUID?.()||'post-'+Date.now()+'-'+Math.random().toString(36).slice(2);
const blank=task=>({id:uid(),task:task||'',genre:'',title:'',body:'',created:today(),updated:today(),published:null});
const byTask=id=>tasks.find(t=>t.id===id);
const label=(id,genre)=>byTask(id)?.label||((typeof genre==='string'&&genre.trim())?genre.trim():'Övrigt');
const fresh=()=>({posts:[]});
let state=fresh(),storageOK=true;
try{const raw=localStorage.getItem(KEY);if(raw){const data=JSON.parse(raw);if(Array.isArray(data.posts))state.posts=data.posts.filter(p=>p&&typeof p.id==='string'&&typeof p.title==='string'&&typeof p.body==='string').map(p=>({...p,task:typeof p.task==='string'?p.task:'',genre:typeof p.genre==='string'?p.genre:'',published:p.published&&typeof p.published.title==='string'&&typeof p.published.body==='string'?p.published:null}))}}catch{storageOK=false}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state));storageOK=true;return true}catch{storageOK=false;return false}}
function find(id){return state.posts.find(p=>p.id===id)}
function dirty(p){return !p.published||p.title!==p.published.title||p.body!==p.published.body||p.task!==p.published.task||(!p.task&&(p.genre||'')!==(p.published.genre||''))}
function hasDraft(p){return dirty(p)&&(p.title.trim()||p.body.trim()||p.genre?.trim()||p.published)}
function wordCount(text){return text.replace(/[*#]/g,'').trim().split(/\s+/).filter(Boolean).length}
const make=(tag,txt,parent,cls='')=>el(tag,txt,parent,cls);
function button(txt,fn,parent,cls=''){return btn(txt,fn,parent,cls)}
function top(back=()=>subject('Svenska'),label='Svenska'){clear();button('← '+label,back,app,'blog-back')}
function storageNote(parent){make('p',storageOK?'Endast på den här enheten. Inga inlägg delas på internet.':'Kunde inte spara i webbläsaren. Kopiera din text innan du stänger sidan.',parent,'blog-privacy'+(storageOK?'':' blog-storage-error'))}
let filter='published';
function homeBlog(nextFilter=filter){
 filter=nextFilter;top();let hero=make('section',undefined,app,'blog-hero');
 let lead=make('div',undefined,hero,'blog-hero-copy');make('h2','Min blogg',lead);make('p','Skriv, bearbeta och samla dina texter.',lead);
 let actions=make('div',undefined,hero,'blog-actions');button('＋ Skriv nytt',()=>edit(),actions,'blog-primary');button('Skrivuppgifter',assignmentList,actions,'blog-secondary');
 let counts=make('div',undefined,hero,'blog-counts');
 for(const [n,t] of [[state.posts.filter(p=>p.published).length,'Publicerade'],[state.posts.filter(hasDraft).length,'Utkast']]){let box=make('div',undefined,counts);make('strong',String(n),box);make('span',t,box)}
 storageNote(app);
 let head=make('div',undefined,app,'blog-list-head');make('h3','Mina inlägg',head);let tabs=make('div',undefined,head,'blog-tabs');tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Filtrera blogginlägg');
 for(const [id,name] of [['published','Publicerade'],['draft','Utkast'],['all','Alla']]){const b=button(name,()=>homeBlog(id),tabs,'blog-tab');b.setAttribute('aria-pressed',String(filter===id))}
 const cards=make('div',undefined,app,'blog-post-grid');let posts=state.posts.filter(p=>filter==='published'?p.published:filter==='draft'?hasDraft(p):p.published||hasDraft(p)).sort((a,b)=>String(b.updated).localeCompare(String(a.updated)));
 if(!posts.length){let empty=make('div',undefined,cards,'blog-empty');make('span','✎',empty,'blog-empty-icon');make('h3',filter==='draft'?'Inga utkast ännu':'Här börjar din skrivberättelse',empty);make('p',filter==='draft'?'En påbörjad text hamnar här tills du är redo att publicera.':'Din första publicerade text kommer att visas här.',empty);button('Välj en skrivuppgift',assignmentList,empty,'blog-primary')}
 for(const p of posts)postCard(cards,p,filter==='draft')
}
function excerpt(s){const clean=s.replace(/^[#\-]\s*/gm,'').replace(/\*\*/g,'').replace(/\*/g,'').replace(/\s+/g,' ').trim();return clean.length>150?clean.slice(0,147)+'…':clean}
function postCard(parent,p,draftOnly){
 const published=!draftOnly&&p.published, data=published?p.published:p,t=byTask(data.task);
 const card=make('article',undefined,parent,'blog-post');const cover=make('div',undefined,card,'blog-post-cover blog-color-'+(t?.color||'sand'));
 make('span',t?.icon||'✎',cover,'blog-post-symbol');make('span',label(data.task,data.genre),cover,'blog-post-category');
 const c=make('div',undefined,card,'blog-post-content');make('span',published?'Publicerad':'Utkast',c,'blog-status '+(published?'is-published':'is-draft'));if(published&&hasDraft(p))make('span',' · Ändringar i utkast',c,'blog-small');
 make('h3',data.title.trim()||'Inlägg utan rubrik',c);make('p',excerpt(data.body)||'Ingen text ännu.',c,'blog-excerpt');make('p',displayDate(published?data.date:p.updated)+' · '+wordCount(data.body)+' ord',c,'blog-small');
 let a=make('div',undefined,c,'blog-actions');button(published?'Läs inlägg':'Fortsätt skriva',()=>published?read(p.id):edit(p.id),a,'blog-primary');if(published)button('Redigera',()=>edit(p.id),a,'blog-secondary');button('Ta bort',()=>removePost(p.id),a,'blog-danger')
}
function assignmentList(){top(()=>homeBlog(),'Min blogg');make('h2','Skrivuppgifter',app,'blog-section-title');let g=make('div',undefined,app,'blog-task-grid');let free=make('article',undefined,g,'blog-task blog-task-free');let copy=make('div',undefined,free,'blog-task-free-copy');make('span','✎',copy,'blog-task-icon');make('h3','Övrigt – skriv helt fritt',copy);make('p','Välj egen genre, rubrik och vad din text ska handla om.',copy);button('Välj Övrigt →',()=>edit(),free,'blog-primary');for(const t of tasks){let p=make('article',undefined,g,'blog-task blog-color-'+t.color);make('span',t.icon,p,'blog-task-icon');make('p',t.label,p,'blog-small');make('h3',t.title,p);make('p',t.intro,p);button('Börja skriva →',()=>edit(undefined,t.id),p,'blog-primary')}}
function removePost(id){if(!find(id))return;if(!confirm('Vill du ta bort hela inlägget, inklusive eventuellt utkast?'))return;state.posts=state.posts.filter(p=>p.id!==id);persist();homeBlog()}
function safeInline(parent,s){
 let re=/(\*\*([^*\n]+)\*\*|\*([^*\n]+)\*)/g,last=0;
 for(const m of s.matchAll(re)){parent.append(document.createTextNode(s.slice(last,m.index)));make(m[2]?'strong':'em',m[2]||m[3],parent);last=m.index+m[0].length}
 parent.append(document.createTextNode(s.slice(last)))
}
function renderBody(parent,body){
 let paragraph=[],list=null;function flush(){if(paragraph.length){let p=make('p',undefined,parent);safeInline(p,paragraph.join('\n'));paragraph=[]}}
 for(const line of body.replace(/\r/g,'').split('\n')){let m=line.match(/^(#{1,2})\s+(.+)$/),li=line.match(/^[-•]\s+(.+)$/);if(!line.trim()){flush();list=null;continue}if(m){flush();list=null;safeInline(make('h3',undefined,parent),m[2])}else if(li){flush();if(!list)list=make('ul',undefined,parent);safeInline(make('li',undefined,list),li[1])}else{list=null;paragraph.push(line)}}flush()
}
function article(parent,data,preview=false){
 let t=byTask(data.task),wrap=make('article',undefined,parent,'blog-reading');
 let banner=make('div',undefined,wrap,'blog-reading-banner blog-color-'+(t?.color||'sand'));make('span',t?.icon||'✎',banner,'blog-post-symbol');make('span',label(data.task,data.genre),banner);
 let page=make('div',undefined,wrap,'blog-reading-page');make('h2',data.title.trim()||'Inlägg utan rubrik',page);make('p',(preview?'Förhandsvisning':displayDate(data.date))+' · '+wordCount(data.body)+' ord',page,'blog-small');let content=make('div',undefined,page,'blog-prose');if(data.body.trim())renderBody(content,data.body);else make('p','Din text visas här.',content,'blog-small');return wrap
}
function read(id){let p=find(id);if(!p?.published){homeBlog();return}top(()=>homeBlog(),'Min blogg');article(app,p.published);let actions=make('div',undefined,app,'blog-actions blog-reading-actions');button('Redigera',()=>edit(id),actions,'blog-secondary');button('Till mina inlägg',()=>homeBlog(),actions,'blog-primary');storageNote(app)}
function edit(id,task){
 let p=id?find(id):blank(task);if(!p){homeBlog();return}let isNew=!id;
 top(()=>{if(!isNew||p.title.trim()||p.body.trim()||p.genre?.trim()){saveDraft()}homeBlog(hasDraft(p)?'draft':'published')},'Min blogg');
 let head=make('div',undefined,app,'blog-editor-head');make('h2',id?'Redigera inlägg':'Nytt inlägg',head);let saveStatus=make('p',p.published?'Publicerat · redigera en ny version':'Nytt utkast',head,'blog-small');saveStatus.setAttribute('role','status');
 let grid=make('div',undefined,app,'blog-editor-grid'),paper=make('section',undefined,grid,'blog-paper');
 let titleLabel=make('label','Rubrik',paper);let title=make('input',undefined,titleLabel,'blog-title-input');title.type='text';title.maxLength=160;title.value=p.title;title.placeholder='Ge din text en rubrik';
 let typeLabel=make('label','Genre',paper);let type=make('select',undefined,typeLabel);for(const [v,t] of [...tasks.map(t=>[t.id,t.label]),['','Övrigt – egen genre']]){let op=make('option',t,type);op.value=v}type.value=p.task;
 let genreLabel=make('label','Egen genre',paper);let genre=make('input',undefined,genreLabel);genre.type='text';genre.maxLength=80;genre.placeholder='Till exempel dikt, novell eller dagbok';genre.value=p.genre||'';genreLabel.hidden=!!type.value;
 let toolbar=make('div',undefined,paper,'blog-toolbar');toolbar.setAttribute('role','group');toolbar.setAttribute('aria-label','Textformatering');
 let bodyLabel=make('label','Din text',paper);let body=make('textarea',undefined,bodyLabel,'blog-writing');body.placeholder='Börja skriva här…';body.maxLength=30000;body.value=p.body;body.spellcheck=true;
 let stats=make('div',undefined,paper,'blog-writing-stats'),words=make('span','',stats),chars=make('span','',stats);
 let actions=make('div',undefined,paper,'blog-actions blog-editor-actions');button('Spara utkast',()=>{saveDraft();homeBlog('draft')},actions,'blog-secondary');button('Förhandsgranska',preview,actions,'blog-secondary');button('Publicera',publish,actions,'blog-primary');let validation=make('p','',paper,'blog-validation');validation.setAttribute('role','status');
 let aside=make('aside',undefined,grid,'blog-sidebar');
 function paintTips(){aside.replaceChildren();let t=byTask(type.value);make('h3',t?.label||'Skrivtips',aside);if(t){make('p',t.intro,aside);make('h4','Tänk på att…',aside);let list=make('ul',undefined,aside);for(const tip of t.tips)make('li',tip,list)}else{let list=make('ul',undefined,aside);for(const tip of ['Välj en tydlig rubrik.','Dela upp texten i stycken.','Läs igenom och förbättra texten innan du publicerar.'])make('li',tip,list)}
 make('div','Tips: använd formateringsknapparna för mellanrubriker, fetstil och listor. Se resultatet i förhandsvisningen.',aside,'blog-tip');storageNote(aside)}
 function updateStats(){words.textContent=wordCount(body.value)+' ord';chars.textContent=body.value.length+'/30000 tecken'}
 function saveDraft(){p.title=title.value;p.body=body.value;p.task=type.value;p.genre=type.value?'':genre.value;p.updated=today();if(!state.posts.some(x=>x.id===p.id)){if(!p.title.trim()&&!p.body.trim()&&!p.genre.trim())return true;state.posts.push(p);isNew=false}let ok=persist();saveStatus.textContent=ok?(p.published&&!dirty(p)?'Publicerad':'Utkast sparat på den här enheten'):'Kunde inte spara – kopiera din text';saveStatus.className='blog-small'+(ok?'':' blog-storage-error');return ok}
 function changed(){validation.textContent='';updateStats();saveDraft()}
 title.oninput=changed;body.oninput=changed;genre.oninput=changed;type.onchange=()=>{genreLabel.hidden=!!type.value;changed();paintTips()};
 function format(before,after=''){let a=body.selectionStart??body.value.length,b=body.selectionEnd??a,selected=body.value.slice(a,b);body.setRangeText(before+selected+after,a,b,'end');if(!selected&&after)body.setSelectionRange(a+before.length,a+before.length);body.focus();changed()}
 for(const [name,before,after,aria] of [['Fet','**','**','Fetstil'],['Kursiv','*','*','Kursiv'],['Rubrik','\n## ','','Mellanrubrik'],['• Lista','\n- ','','Punktlista']]){let b=button(name,()=>format(before,after),toolbar,'blog-format');b.setAttribute('aria-label',aria);b.onmousedown=e=>e.preventDefault()}
 function preview(){saveDraft();let dialog=make('dialog',undefined,app,'blog-preview-dialog');dialog.setAttribute('aria-label','Förhandsgranska inlägg');let bar=make('div',undefined,dialog,'blog-preview-bar');make('strong','Förhandsvisning',bar);let close=button('Stäng ×',()=>dialog.close(),bar,'blog-secondary');dialog.addEventListener('close',()=>dialog.remove(),{once:true});article(dialog,{title:title.value,body:body.value,task:type.value,genre:type.value?'':genre.value},true);dialog.showModal();close.focus()}
 function publish(){if(!title.value.trim()){validation.textContent='Skriv en rubrik innan du publicerar.';title.focus();return}if(!type.value&&!genre.value.trim()){validation.textContent='Skriv vilken genre du har valt innan du publicerar.';genre.focus();return}if(!body.value.trim()){validation.textContent='Skriv din text innan du publicerar.';body.focus();return}saveDraft();if(!storageOK){validation.textContent='Publicering kunde inte sparas. Kopiera texten innan du stänger.';return}const old=p.published;p.published={title:p.title.trim(),body:p.body.trim(),task:p.task,genre:p.task?'':p.genre.trim(),date:today()};p.title=p.published.title;p.body=p.published.body;p.genre=p.published.genre;p.updated=today();if(!persist()){p.published=old;validation.textContent='Publicering kunde inte sparas. Försök igen.';return}const stars=window.portalSyncStars?.()||0;top(()=>homeBlog('published'),'Min blogg');let box=make('section',undefined,app,'blog-success');make('span','✓',box,'blog-success-icon');make('h2','Ditt inlägg är publicerat!',box);make('p','Texten finns nu i din blogg på den här enheten.',box);if(stars)make('p','⭐ +'+stars+' stjärnor!',box,'blog-status is-published');let a=make('div',undefined,box,'blog-actions');button('Läs mitt inlägg',()=>read(p.id),a,'blog-primary');button('Till min blogg',()=>homeBlog('published'),a,'blog-secondary')}
 paintTips();updateStats();
}
window.portalBlogHome=()=>homeBlog('published');window.portalBlogAssignments=assignmentList;
})();
