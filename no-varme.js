/* NO: Material, värme och isolering. Grade 4–6 practice; no construction or experiment instructions. */
(()=>{
'use strict';
const topic='Material, värme och isolering';
const make=(tag,txt,p=app,c='')=>el(tag,txt,p,c);
const button=(txt,fn,p=app,c='')=>btn(txt,fn,p,c);
const levels=['Träna','Utveckla','Testa'];
const key=(kind,l)=>'no-v1-varme-'+kind+'-'+l;
function passed(kind,l){let r=results[key(kind,l)];return r?.total===10&&r.score>=8}
function available(kind,l){return l===0||passed(kind,l-1)&&available(kind,l-1)}
function back(text,fn){clear();button('← '+text,fn)}
const facts=[
 {title:'Värme och temperatur',text:'Temperatur beskriver hur varmt eller kallt något är. Värme är energi som överförs när två saker har olika temperatur. Energi går från det som är varmare till det som är kallare. Om inget annat värmer eller kyler dem närmar de sig samma temperatur.',example:'En varm mugg på ett svalare bord avger värme till omgivningen.'},
 {title:'Material som leder värme bra',text:'Värmeledning är när värme sprids genom ett material utan att materialet behöver förflytta sig. Värme kan också ledas mellan två föremål som rör vid varandra. Metaller som koppar, aluminium och järn leder värme bra. Värme kan därför spridas snabbt genom metallen.',example:'Bottnen på en kastrull av metall fördelar värmen till innehållet.'},
 {title:'Material som isolerar',text:'En värmeisolator leder värme dåligt. Den bromsar värmeöverföringen. Trä, kork, plast, ull och skumplast är exempel på material som normalt isolerar bättre än metall. Inget vanligt material stoppar värmeöverföring helt.',example:'Ett handtag av trä eller värmetålig plast bromsar värmen från en varm kastrull.'},
 {title:'Stillastående luft kan isolera',text:'Luft leder värme dåligt. När luften fångas i små fickor i exempelvis ull eller skumplast kan den inte röra sig lika fritt. Då bromsas både värmeledning och värmen som annars följer med rörlig luft.',example:'En jacka med många små luftfickor hjälper kroppen att behålla värmen.'},
 {title:'Tre sätt som värme kan överföras',text:'Värmeledning sker genom kontakt. Konvektion betyder att värme följer med till exempel luft eller vatten som rör sig. Värmestrålning är energi som färdas som strålning. Den kan till och med färdas genom tomrum, till exempel från solen genom rymden till jorden.',example:'Metallsked, stigande varm luft och solsken visar tre olika sätt.'},
 {title:'Varför känns metall kallare?',text:'Metall och trä i samma rum kan ha samma temperatur. Om din hand är varmare än föremålen leder metallen bort värme från handen snabbare än träet. Då känns metallen kallare trots att föremålen har samma temperatur.',example:'Ett metallben på en stol kan kännas kallare än ett träbord.'},
 {title:'Isolering fungerar åt båda hållen',text:'Isolering bromsar värmeöverföringen oavsett riktning. Om något är varmt hjälper isolering det att svalna långsammare. Om något är kallt hjälper isolering det att värmas upp långsammare.',example:'En isolerad kylväska hjälper till att hålla kylvaror kalla.'}
];
const terms=[
 ['Temperatur','Hur varmt eller kallt något är.'],
 ['Värme','Energi som går från något varmare till något kallare.'],
 ['Värmeledning','När värme sprids i ett material, till exempel genom en metallsked, eller mellan saker som rör vid varandra.'],
 ['Värmeledare','Ett material som leder värme bra, till exempel koppar.'],
 ['Värmeisolator','Ett material som leder värme dåligt, till exempel ull.'],
 ['Isolering','Att använda något som bromsar värmeöverföringen, så att saker håller sig varma eller kalla längre.'],
 ['Konvektion','När värme följer med luft eller vatten som rör sig.'],
 ['Värmestrålning','När energi förs över genom strålning, till exempel från solen genom rymden.'],
 ['Material','Det som en sak är gjord av, till exempel trä eller metall.'],
 ['Temperaturskillnad','Hur mycket varmare eller kallare något är än något annat.']
];
const basic=[
 ['Två föremål har olika temperatur. Åt vilket håll går värmen av sig själv?','Från det varmare till det kallare.','Från det kallare till det varmare.','Alltid uppåt.','Värme överförs på grund av temperaturskillnaden, från varmare till kallare.'],
 ['Vilket av materialen leder värme bäst?','Koppar','Kork','Ull','Koppar är en metall som leder värme mycket bra.'],
 ['Vilket av materialen leder värme sämst?','Trä','Aluminium','Koppar','Trä leder värme sämre än metall och används därför ofta där värmen ska bromsas.'],
 ['Vad gör en värmeisolator?','Bromsar värmeöverföringen.','Skapar värme av ingenting.','Leder värme snabbare än metall.','En isolator bromsar överföringen av värme, men stoppar den inte helt.'],
 ['Varför kan en ulltröja hjälpa oss att hålla värmen?','Ullen fångar stillastående luft.','Ullen skapar värme.','Ullen leder bort kroppsvärmen snabbt.','Små luftfickor i ullen minskar värmeöverföringen från kroppen.'],
 ['Vilket material passar bra för att snabbt sprida värme?','Aluminium','Skumplast','Kork','Aluminium är en bra värmeledare.'],
 ['Vad kallas det när värme sprids mellan två föremål som rör vid varandra?','Värmeledning','Magnetism','Ljud','När föremål eller delar av ett material har kontakt kan energi överföras genom värmeledning.'],
 ['Vilken av följande är en värmeisolator?','Skumplast','Järn','Koppar','Skumplast innehåller många luftfickor som bromsar värmeöverföringen.'],
 ['Vad beskriver temperaturen?','Hur varmt eller kallt något är.','Hur tungt något är.','Hur starkt något lyser.','Temperatur är ett mått på hur varmt eller kallt något är.'],
 ['Vad gäller för vanliga isoleringsmaterial, som ull och kork?','De bromsar värmeöverföringen, men stoppar den inte helt.','De stoppar all värmeöverföring.','De skapar värme om materialet är vitt.','Vanliga isoleringsmaterial bromsar värmeöverföringen men stoppar den inte fullständigt.'],
 ['Vilken är en metall?','Järn','Ull','Kork','Järn är en metall och leder värme bättre än många isolerande material.'],
 ['Vilket är ett exempel på värmestrålning?','När solen värmer huden.','När ett trähandtag leder värme.','När en termometer visar temperaturen.','Energi från solen transporteras genom strålning.']
];
const advanced=[
 ['En metallsked och en träsked har samma temperatur, men är svalare än din hand. Varför känns metallskeden kallare?','Metallen leder bort värme från handen snabbare.','Metallen måste ha lägre temperatur.','Träet tillverkar värme.','Metall kan kännas kallare utan att ha lägre temperatur, eftersom din hand förlorar värme snabbare.'],
 ['Varför används metall i bottnen på en kastrull?','Den leder värme till innehållet.','Den hindrar all värme från att nå maten.','Den sänker spisens temperatur.','Metall överför värme effektivt från värmekällan till innehållet.'],
 ['Varför kan en varm kastrull ha ett handtag av trä eller värmetålig plast?','De leder värme sämre än metall.','De leder värme snabbare än metall.','De gör att all värme försvinner.','Materialen bromsar värmeledningen mot handen.'],
 ['En kall kylväska står i ett varmt rum. Vad gör isoleringen?','Bromsar värmeöverföringen in i väskan.','Skapar kyla av ingenting.','Gör att värmen går snabbare in.','Isolering bromsar värmeöverföringen från den varmare omgivningen till det kallare innehållet.'],
 ['Vilken egenskap förklarar varför skumplast ofta isolerar bra?','Den har många små luftfickor.','Den har hög värmeledningsförmåga.','Den gör att värme alltid stiger.','Små luftfickor minskar värmeledning och hindrar större luftrörelser.'],
 ['En varm sak lämnas i ett svalare rum. Vad händer med tiden?','Temperaturskillnaden minskar.','Saken blir varmare utan ny energi.','Ingen värme överförs.','Värme överförs till omgivningen så att temperaturerna närmar sig varandra.'],
 ['Hur kan konvektion föra med sig värme i ett rum?','När varm luft rör sig kan den föra med sig energi.','Genom att omvandlas till metall.','Genom att alltid ligga helt stilla.','Detta är konvektion: rörlig gas eller vätska transporterar energi.'],
 ['Vilket påstående om en jacka är mest korrekt?','Jackan bromsar värmen som lämnar kroppen.','Jackan producerar alltid värme.','Jackan sänker kroppens temperatur genom att skapa kyla.','Kroppen producerar värme; jackans isolering minskar värmeförlusten.'],
 ['Du vill att värme snabbt ska spridas genom ett föremål. Vad ska materialet kunna göra?','Leda värme bra.','Att materialet är mjukt.','Att det alltid är genomskinligt.','I en bra värmeledare går värmen lätt från den varmare delen till den kallare.'],
 ['Hur kan solens energi nå jorden genom rymden?','Genom strålning.','Bara genom värmeledning i metall.','Bara med rörlig luft.','Strålning behöver inte ett material för att överföra energi.'],
 ['Varför hjälper små luftfickor i en jacka till att hålla kroppen varm?','Luften hålls nästan stilla och för inte bort lika mycket värme från kroppen.','Stillastående luft skapar kyla.','Luften gör att kroppen slutar avge värme helt.','När luften hålls stilla i små fickor minskar värmen som följer med rörlig luft. Luften leder dessutom värme dåligt.'],
 ['Vilket påstående om isolering är korrekt?','Den kan bromsa både uppvärmning och avsvalning.','Den fungerar bara på kalla föremål.','Den fungerar bara på varma föremål.','Isolering bromsar värmeöverföringen oavsett åt vilket håll värmen överförs.']
];
const materials=[
 ['Koppar',true,'Koppar är en mycket god värmeledare.'],['Aluminium',true,'Aluminium leder värme bra.'],['Järn',true,'Järn leder värme bättre än vanliga isolatorer.'],['Stål',true,'Stål leder värme bättre än till exempel trä och ull.'],['Mässing',true,'Mässing är en metallblandning som leder värme relativt bra.'],
 ['Torrt trä',false,'Torrt trä leder värme dåligt jämfört med metall.'],['Kork',false,'Kork innehåller många små luftfickor.'],['Ull',false,'Ull fångar stillastående luft som bromsar värmeöverföringen.'],['Skumplast',false,'Skumplast innehåller små luftfickor.'],['Vanlig plast',false,'Många vanliga plaster leder värme sämre än metall.']
];

// Original AI-generated teaching photos; no external image requests.
const noPhotos=[
 'Mugg på ett bord','Kopparplåt','Aluminiumplåt','Korkbit',
 'Stickad ulltröja','Metallsked och träsked','Kastrull på en spis','Kastrull med trähandtag',
 'Kylväska','Skumplast','Vinterjacka','Solbelyst trädgård',
 'Termometer','Träbit','Stålskruvar','Matlåda av plast'
];
const materialPhotos={'Koppar':1,'Aluminium':2,'Stål':14,'Torrt trä':13,'Kork':3,'Ull':4,'Skumplast':9,'Vanlig plast':15};
const termPhotos={'Temperatur':12,'Material':13};
const quizPhotos=[
 [basic[4][0],4],[basic[8][0],12],
 [advanced[0][0],5],[advanced[1][0],6],[advanced[2][0],7],
 [advanced[3][0],8],[advanced[4][0],9],[advanced[5][0],0],[advanced[7][0],10],
 [advanced[9][0],11],[advanced[10][0],10]
];
const quizPhotoMap=new Map(quizPhotos);
function questionPhoto(parent,id){
 if(!Number.isInteger(id)||id<0||id>=noPhotos.length)return;
 let img=make('div',undefined,parent,'no-question-photo');
 img.style.backgroundPosition=(id%4)*100/3+'% '+Math.floor(id/4)*100/3+'%';
 img.setAttribute('role','img');img.setAttribute('aria-label',noPhotos[id]);
}

function noHome(){back('NO',()=>subject('NO'));let p=panel();p.classList.add('no-hero');make('h2',topic,p);make('p','Vilka material leder värme? Vilka bromsar den? Här utforskar du hur materialens egenskaper påverkar värmeöverföring.',p);
let g=make('div',undefined,app,'so-grid no-grid');for(const [title,desc,icon,fn]of [['Läs och lär','Korta faktatexter och vardagliga exempel.','📖',readFacts],['Begreppsträning','Lär dig viktiga begrepp.','🧩',()=>levelMenu('terms')],['Sortera materialen','Vilka material leder värme bra eller dåligt?','⚖️',()=>levelMenu('materials')],['Kunskapsfrågor','Träna, utveckla och testa dina kunskaper.','⭐',()=>levelMenu('quiz')]]){let b=button(undefined,fn,g,'so-card');make('span',icon,b,'so-card-icon');make('strong',title,b);make('small',desc,b)}}
function readFacts(){back(topic,noHome);make('h2','Läs och lär');let flow=panel();flow.classList.add('no-flow');make('h3','Värme överförs från varmare till kallare',flow);let diagram=make('div',undefined,flow,'no-flow-diagram');make('div','Varmare',diagram,'no-warm');make('span','→',diagram,'no-flow-arrow');make('div','Kallare',diagram,'no-cold');make('p','Temperaturskillnaden driver överföringen av energi.',flow,'muted');
 let table=panel();make('h3','Jämför materialen',table);let pair=make('div',undefined,table,'no-comparison');let good=make('div',undefined,pair,'no-material-group no-conductor');make('h3','Leder värme bra',good);make('p','Koppar · Aluminium · Järn',good);make('p','Värmen sprids relativt snabbt.',good);let poor=make('div',undefined,pair,'no-material-group no-insulator');make('h3','Leder värme dåligt',poor);make('p','Trä · Kork · Ull · Skumplast',poor);make('p','Värmeöverföringen bromsas.',poor);
 for(const fact of facts){let p=panel();make('h3',fact.title,p);make('p',fact.text,p);let ex=make('div',undefined,p,'no-example');make('strong','Exempel',ex);make('p',fact.example,ex)}
 let glossary=panel();make('h3','Begreppslista',glossary);let dl=make('dl',undefined,glossary);for(const [term,def]of terms){make('dt',term,dl).style.fontWeight='700';make('dd',def,dl).style.margin='4px 0 14px'}let sources=make('p',undefined,glossary,'muted');make('span','Källor för faktakontroll: ',sources);for(const [name,url]of [['OpenStax – värmeöverföring','https://openstax.org/books/university-physics-volume-2/pages/1-6-mechanisms-of-heat-transfer'],['U.S. Department of Energy – isolering','https://bsesc.energy.gov/energy-basics/heat-flow']]){let a=make('a',name,sources);a.href=url;a.target='_blank';a.rel='noopener';a.style.color='inherit';sources.append(document.createTextNode(' · '))}button('Gå till begreppsträningen →',()=>levelMenu('terms'),app,'primary')}
const kindName={terms:'Begreppsträning',materials:'Sortera materialen',quiz:'Kunskapsfrågor'};
function levelMenu(kind){back(topic,noHome);make('h2',kindName[kind]);make('p','Klara minst 8 av 10 rätt på första försöket för att låsa upp nästa nivå.');let g=make('div',undefined,app,'level-card-grid');levels.forEach((name,l)=>{let p=panel(g),open=available(kind,l);make('h3',(passed(kind,l)?'⭐ ':open?'':'🔒 ')+name,p);make('p',l===0?'Grundläggande frågor med förklaringar.':l===1?'Fördjupning och vardagliga exempel.':'Blandade uppgifter. Du får återkoppling efter testet.',p);let old=results[key(kind,l)];if(old)make('p','Bäst: '+old.score+'/10',p,'muted');let b=button(open?(passed(kind,l)?'Öva igen':'Börja '+name.toLowerCase()):'Klara '+levels[l-1]+' först',()=>round(kind,l),p,'primary');b.disabled=!open})}
function questionSet(kind,l){
 if(kind==='materials')return shuffle(materials).map(([m,lead,why])=>({prompt:'Vilken grupp hör '+m.toLowerCase()+' till?',photo:materialPhotos[m],answer:lead?'Värmeledare – leder värme bra':'Värmeisolator – leder värme dåligt',options:['Värmeledare – leder värme bra','Värmeisolator – leder värme dåligt'],why,hint:'Tänk på om materialet är metall eller isolerar bättre än metall.'}));
 if(kind==='terms')return shuffle(terms).map(([term,def])=>{let reverse=l===1||l===2&&Math.random()<.5;let answer=reverse?term:def,pool=terms.map(t=>t[reverse?0:1]);return {prompt:reverse?'Vilket begrepp passar? '+def:'Vad betyder '+term.toLowerCase()+'?',photo:reverse?undefined:termPhotos[term],answer,options:shuffle([answer,...shuffle(pool.filter(x=>x!==answer)).slice(0,3)]),why:term+': '+def,hint:'Läs frågan och jämför begreppen med förklaringarna.'}});
 let pool=l===0?basic:l===1?advanced:[...basic,...advanced];return shuffle(pool).slice(0,10).map(([prompt,answer,a,b,why])=>({prompt,photo:quizPhotoMap.get(prompt),answer,options:shuffle([answer,a,b]),why,hint:'Tänk på hur värme överförs och vilka material som bromsar den.'}))
}
function popup(parent,ok,q,last,next){let dialog=make('dialog',undefined,parent,'math-answer-dialog so-next-dialog');dialog.setAttribute('aria-labelledby','no-popup-title');dialog.addEventListener('cancel',e=>e.preventDefault());make('div',ok?'✓':'✎',dialog,'math-dialog-symbol'+(ok?'':' solution'));let h=make('h2',ok?'Rätt!':'Rätt svar',dialog);h.id='no-popup-title';make('p',q.answer,dialog,'so-next-answer');make('p',q.why,dialog);let moved=false;let b=button(last?'Visa resultat':'Nästa →',()=>{if(moved)return;moved=true;if(dialog.open)dialog.close();dialog.remove();next()},dialog,'primary');b.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(!e.repeat)b.click()}};make('p','Tryck Enter för att fortsätta',dialog,'muted math-dialog-hint');dialog.showModal();b.focus({preventScroll:true})}
function round(kind,l){if(!available(kind,l)){levelMenu(kind);return}let qList=questionSet(kind,l),i=0,score=0,review=[];
 function finish(){save({id:key(kind,l),title:topic+' – '+kindName[kind]+' – '+levels[l]},score,10);back('Nivåer',()=>levelMenu(kind));let p=panel();make('h2',score>=8?'⭐ Nivån är avklarad!':'Bra kämpat!',p);make('h3',score+' av 10 rätt på första försöket',p);make('p',score>=8?(l<2?'Du har låst upp '+levels[l+1]+'.':'Du har klarat alla nivåer.'):'8 rätt krävs för nästa nivå.',p);if(window.portalLastStarGain>0)make('p','⭐ +'+window.portalLastStarGain+' stjärnor!',p,'good');let a=make('div',undefined,p,'actions');if(score>=8&&l<2)button('Nästa nivå',()=>round(kind,l+1),a,'primary');button('Öva igen',()=>round(kind,l),a);if(l===2){make('h3','Gå igenom dina svar',p);for(let r of review){let item=make('div',undefined,p,'so-review');make('p',r.q.prompt,item);make('p','Ditt svar: '+r.answer,item,r.ok?'good':'bad');if(!r.ok)make('p','Rätt svar: '+r.q.answer,item);make('p',r.q.why,item,'muted')}}}
 function render(){back('Nivåer',()=>levelMenu(kind));let p=panel(),q=qList[i];make('h2',kindName[kind]+' – '+levels[l],p);make('p','Fråga '+(i+1)+' av 10'+(l===2?'':' · '+score+' rätt'),p,'muted');let bar=make('div',undefined,p,'progress');make('span',undefined,bar).style.width=i*10+'%';make('h3',q.prompt,p);questionPhoto(p,q.photo);let g=make('div',undefined,p,'choices'),feedback=make('p','',p,'so-feedback');feedback.setAttribute('role','status');let locked=false,missed=false,choices=[],advanced=false;
 function advance(){if(advanced)return;advanced=true;if(++i===qList.length)finish();else render()}
 function complete(ok){locked=true;choices.forEach(b=>b.disabled=true);for(let b of controls.querySelectorAll('button'))b.disabled=true;popup(p,ok,q,i===qList.length-1,advance)}
 for(const val of q.options){choices.push(button(val,()=>{if(locked)return;let ok=val===q.answer;if(l===2){locked=true;if(ok)score++;review.push({q,answer:val,ok});advance();return}if(!ok){missed=true;feedback.textContent='Inte riktigt. Försök igen!';feedback.className='so-feedback bad';return}if(!missed)score++;complete(true)},g))}
 let controls=make('div',undefined,p,'actions');if(l!==2){button('Ledtråd',()=>{if(!locked){feedback.textContent=q.hint;feedback.className='so-feedback notice'}},controls);button('Visa svar / gå vidare',()=>{if(!locked)complete(false)},controls)}
 }render()
}
window.portalNOHome=noHome;
})();
