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
 {title:'Värme och temperatur',text:'Temperatur beskriver hur varmt eller kallt något är. Värme är energi som överförs när två saker har olika temperatur. Energi förs från det varmare till det kallare, tills temperaturskillnaden minskar.',example:'En varm mugg på ett svalare bord avger värme till omgivningen.'},
 {title:'Material som leder värme bra',text:'Värmeledning innebär att energi överförs genom ett material eller mellan material som har kontakt. Metaller som koppar, aluminium och järn leder värme bra. Värme kan därför spridas snabbt genom metallen.',example:'Bottnen på en kastrull av metall fördelar värmen till innehållet.'},
 {title:'Material som isolerar',text:'En värmeisolator leder värme dåligt. Den bromsar värmeöverföringen. Trä, kork, plast, ull och skumplast är exempel på material som normalt isolerar bättre än metall. Inget vanligt material stoppar värmeöverföring helt.',example:'Ett handtag av trä eller värmetålig plast bromsar värmen från en varm kastrull.'},
 {title:'Stillastående luft kan isolera',text:'Luft leder värme dåligt när den hålls stilla. Material som ull och skumplast kan fånga små luftfickor, vilket minskar värmeöverföringen. Om luften rör sig mycket kan energi i stället transporteras med luftens rörelse.',example:'En jacka med många små luftfickor hjälper kroppen att behålla värmen.'},
 {title:'Tre sätt som värme kan överföras',text:'Värmeledning sker genom kontakt. Konvektion betyder att värme följer med till exempel luft eller vatten som rör sig. Värmestrålning kan värma något utan att det behöver röra vid värmekällan, till exempel när solen värmer jorden.',example:'Metallsked, stigande varm luft och solsken visar tre olika sätt.'},
 {title:'Varför känns metall kallare?',text:'Metall och trä i samma rum kan ha samma temperatur. När din hand rör vid föremålen leder metallen bort värme från handen snabbare. Då känns metallen kallare trots att föremålen har samma temperatur.',example:'Ett metallben på en stol kan kännas kallare än ett träbord.'},
 {title:'Isolering fungerar åt båda hållen',text:'Isolering bromsar värmeöverföringen oavsett riktning. Om något är varmt hjälper isolering det att svalna långsammare. Om något är kallt hjälper isolering det att värmas upp långsammare.',example:'En isolerad kylväska hjälper till att hålla kylvaror kalla.'}
];
const terms=[
 ['Temperatur','Hur varmt eller kallt något är.'],
 ['Värme','Energi som går från något varmt till något kallare.'],
 ['Värmeledning','När värme sprids genom ett material eller mellan saker som rör vid varandra.'],
 ['Värmeledare','Ett material som värme lätt kan spridas genom, till exempel metall.'],
 ['Värmeisolator','Ett material som gör att värme sprids långsamt, till exempel ull.'],
 ['Isolering','Att bromsa värmen så att något håller sig varmt eller kallt längre.'],
 ['Konvektion','När värme följer med luft eller vatten som rör sig.'],
 ['Värmestrålning','När värme sprids utan att saker behöver röra vid varandra, till exempel från solen.'],
 ['Material','Det som en sak är gjord av, till exempel trä eller metall.'],
 ['Temperaturskillnad','Hur mycket varmare eller kallare något är än något annat.']
];
const basic=[
 ['Åt vilket håll överförs värme av sig självt?','Från det varmare till det kallare.','Från det kallare till det varmare.','Alltid uppåt.','Värme överförs på grund av temperaturskillnaden, från varmare till kallare.'],
 ['Vilket material leder värme bra?','Koppar','Kork','Ull','Koppar är en metall som leder värme mycket bra.'],
 ['Vilket material leder värme dåligt?','Trä','Aluminium','Koppar','Trä leder värme sämre än metall och används därför ofta där värmen ska bromsas.'],
 ['Vad gör en värmeisolator?','Bromsar värmeöverföringen.','Skapar värme av ingenting.','Leder värme snabbare än metall.','En isolator bromsar överföringen av värme, men stoppar den inte helt.'],
 ['Varför kan en ulltröja hjälpa oss att hålla värmen?','Ullen fångar stillastående luft.','Ullen skapar värme.','Ullen leder bort kroppsvärmen snabbt.','Små luftfickor i ullen minskar värmeöverföringen från kroppen.'],
 ['Vilket material passar bra för att snabbt sprida värme?','Aluminium','Skumplast','Kork','Aluminium är en bra värmeledare.'],
 ['Vad kallas energiöverföring genom kontakt?','Värmeledning','Magnetism','Ljud','När föremål eller delar av ett material har kontakt kan energi överföras genom värmeledning.'],
 ['Vilken av följande är en värmeisolator?','Skumplast','Järn','Koppar','Skumplast innehåller många luftfickor som bromsar värmeöverföringen.'],
 ['Vad beskriver temperaturen?','Hur varmt eller kallt något är.','Hur tungt något är.','Hur starkt något lyser.','Temperatur är ett mått på hur varmt eller kallt något är.'],
 ['Kan isolering stoppa all värmeöverföring?','Nej, den bromsar den.','Ja, alltid.','Ja, om materialet är vitt.','Vanliga isoleringsmaterial bromsar värmeöverföringen men stoppar den inte fullständigt.'],
 ['Vilken är en metall?','Järn','Ull','Kork','Järn är en metall och leder värme bättre än många isolerande material.'],
 ['Vilket är ett exempel på värmestrålning?','När solen värmer huden.','När ett trähandtag leder värme.','När en termometer visar temperaturen.','Energi från solen transporteras genom strålning.']
];
const advanced=[
 ['Två föremål, ett av trä och ett av metall, har samma rumstemperatur. Varför känns metallen kallare?','Metallen leder bort värme från handen snabbare.','Metallen måste ha lägre temperatur.','Träet tillverkar värme.','Metall kan kännas kallare utan att ha lägre temperatur, eftersom din hand förlorar värme snabbare.'],
 ['Varför används metall i bottnen på en kastrull?','Den leder värme till innehållet.','Den hindrar all värme från att nå maten.','Den sänker spisens temperatur.','Metall överför värme effektivt från värmekällan till innehållet.'],
 ['Varför används ofta trä eller värmetålig plast i handtag?','De leder värme sämre än metall.','De leder värme snabbare än metall.','De gör att all värme försvinner.','Materialen bromsar värmeledningen mot handen.'],
 ['En kall kylväska står i ett varmt rum. Vad gör isoleringen?','Bromsar värmeöverföringen in i väskan.','Skapar kyla av ingenting.','Gör att värmen går snabbare in.','Isolering bromsar värmeöverföringen från den varmare omgivningen till det kallare innehållet.'],
 ['Vilken egenskap förklarar varför skumplast ofta isolerar bra?','Den har många små luftfickor.','Den har hög värmeledningsförmåga.','Den gör att värme alltid stiger.','Små luftfickor minskar värmeledning och hindrar större luftrörelser.'],
 ['En varm sak lämnas i ett svalare rum. Vad händer med tiden?','Temperaturskillnaden minskar.','Saken blir varmare utan ny energi.','Ingen värme överförs.','Värme överförs till omgivningen så att temperaturerna närmar sig varandra.'],
 ['Hur kan varm luft transportera värme?','Genom att röra sig, till exempel stiga när den är varmare än omgivningen.','Genom att omvandlas till metall.','Genom att alltid ligga helt stilla.','Detta är konvektion: rörlig gas eller vätska transporterar energi.'],
 ['Vilket påstående om en jacka är mest korrekt?','Jackan bromsar värmen som lämnar kroppen.','Jackan producerar alltid värme.','Jackan sänker kroppens temperatur genom att skapa kyla.','Kroppen producerar värme; jackans isolering minskar värmeförlusten.'],
 ['Du vill att värme ska spridas snabbt genom ett föremål. Vilken egenskap är viktig?','God värmeledningsförmåga.','Att materialet är mjukt.','Att det alltid är genomskinligt.','En hög värmeledningsförmåga innebär att energi lättare kan överföras genom materialet.'],
 ['Hur kan solens energi nå jorden genom rymden?','Genom strålning.','Bara genom värmeledning i metall.','Bara med rörlig luft.','Strålning behöver inte ett material för att överföra energi.'],
 ['Varför isolerar flera stillastående luftfickor bättre än en kraftig luftström?','Luftens rörelser transporterar mindre värme när luften hålls stilla.','Stillastående luft skapar kyla.','Luftens rörelser påverkar aldrig värmeöverföringen.','Att begränsa luftrörelser kan minska värmetransport med konvektion.'],
 ['Vilket påstående om isolering är korrekt?','Den kan bromsa både uppvärmning och avsvalning.','Den fungerar bara på kalla föremål.','Den fungerar bara på varma föremål.','Isolering bromsar värmeöverföringen oavsett åt vilket håll värmen överförs.']
];
const materials=[
 ['Koppar',true,'Koppar är en mycket god värmeledare.'],['Aluminium',true,'Aluminium leder värme bra.'],['Järn',true,'Järn leder värme bättre än vanliga isolatorer.'],['Stål',true,'Stål leder värme bättre än till exempel trä och ull.'],['Mässing',true,'Mässing är en metallblandning som leder värme relativt bra.'],
 ['Trä',false,'Torrt trä leder värme dåligt jämfört med metall.'],['Kork',false,'Kork innehåller många små luftfickor.'],['Ull',false,'Ull fångar stillastående luft som bromsar värmeöverföringen.'],['Skumplast',false,'Skumplast innehåller små luftfickor.'],['Vanlig plast',false,'Många vanliga plaster leder värme sämre än metall.']
];
function noHome(){back('NO',()=>subject('NO'));let p=panel();p.classList.add('no-hero');make('h2',topic,p);make('p','Vilka material leder värme? Vilka bromsar den? Här utforskar du hur materialens egenskaper påverkar värmeöverföring.',p);
let g=make('div',undefined,app,'so-grid no-grid');for(const [title,desc,icon,fn]of [['Läs och lär','Korta faktatexter och vardagliga exempel.','📖',readFacts],['Begreppsträning','Lär dig viktiga begrepp.','🧩',()=>levelMenu('terms')],['Sortera materialen','Vilka material leder värme bra eller dåligt?','⚖️',()=>levelMenu('materials')],['Kunskapsfrågor','Träna, utveckla och testa dina kunskaper.','⭐',()=>levelMenu('quiz')]]){let b=button(undefined,fn,g,'so-card');make('span',icon,b,'so-card-icon');make('strong',title,b);make('small',desc,b)}}
function readFacts(){back(topic,noHome);make('h2','Läs och lär');let flow=panel();flow.classList.add('no-flow');make('h3','Värme överförs från varmare till kallare',flow);let diagram=make('div',undefined,flow,'no-flow-diagram');make('div','Varmare',diagram,'no-warm');make('span','→',diagram,'no-flow-arrow');make('div','Kallare',diagram,'no-cold');make('p','Temperaturskillnaden driver överföringen av energi.',flow,'muted');
 let table=panel();make('h3','Jämför materialen',table);let pair=make('div',undefined,table,'no-comparison');let good=make('div',undefined,pair,'no-material-group no-conductor');make('h3','Leder värme bra',good);make('p','Koppar · Aluminium · Järn',good);make('p','Värmen sprids relativt snabbt.',good);let poor=make('div',undefined,pair,'no-material-group no-insulator');make('h3','Leder värme dåligt',poor);make('p','Trä · Kork · Ull · Skumplast',poor);make('p','Värmeöverföringen bromsas.',poor);
 for(const fact of facts){let p=panel();make('h3',fact.title,p);make('p',fact.text,p);let ex=make('div',undefined,p,'no-example');make('strong','Exempel',ex);make('p',fact.example,ex)}
 button('Gå till begreppsträningen →',()=>levelMenu('terms'),app,'primary')}
const kindName={terms:'Begreppsträning',materials:'Sortera materialen',quiz:'Kunskapsfrågor'};
function levelMenu(kind){back(topic,noHome);make('h2',kindName[kind]);make('p','Klara minst 8 av 10 rätt på första försöket för att låsa upp nästa nivå.');levels.forEach((name,l)=>{let p=panel(),open=available(kind,l);make('h3',(passed(kind,l)?'⭐ ':open?'':'🔒 ')+name,p);make('p',l===0?'Grundläggande frågor med förklaringar.':l===1?'Fördjupning och vardagliga exempel.':'Blandade uppgifter. Du får återkoppling efter testet.',p);let old=results[key(kind,l)];if(old)make('p','Bäst: '+old.score+'/10',p,'muted');let b=button(open?(passed(kind,l)?'Öva igen':'Börja '+name.toLowerCase()):'Klara '+levels[l-1]+' först',()=>round(kind,l),p,'primary');b.disabled=!open})}
function questionSet(kind,l){
 if(kind==='materials')return shuffle(materials).map(([m,lead,why])=>({prompt:(l===1?'Är '+m.toLowerCase()+' främst en värmeledare eller en isolator i vardagliga situationer?':'Hur leder '+m.toLowerCase()+' värme?'),answer:lead?'Leder värme bra':'Leder värme dåligt',options:['Leder värme bra','Leder värme dåligt'],why,hint:'Tänk på om materialet är metall eller isolerar bättre än metall.'}));
 if(kind==='terms')return shuffle(terms).map(([term,def])=>{let reverse=l===1||l===2&&Math.random()<.5;let answer=reverse?term:def,pool=terms.map(t=>t[reverse?0:1]);return {prompt:reverse?'Vilket begrepp passar? '+def:'Vad betyder '+term.toLowerCase()+'?',answer,options:shuffle([answer,...shuffle(pool.filter(x=>x!==answer)).slice(0,3)]),why:term+': '+def,hint:'Läs frågan och jämför begreppen med förklaringarna.'}});
 let pool=l===0?basic:l===1?advanced:[...basic,...advanced];return shuffle(pool).slice(0,10).map(([prompt,answer,a,b,why])=>({prompt,answer,options:shuffle([answer,a,b]),why,hint:'Tänk på hur värme överförs och vilka material som bromsar den.'}))
}
function popup(parent,ok,q,last,next){let dialog=make('dialog',undefined,parent,'math-answer-dialog so-next-dialog');dialog.setAttribute('aria-labelledby','no-popup-title');dialog.addEventListener('cancel',e=>e.preventDefault());make('div',ok?'✓':'✎',dialog,'math-dialog-symbol'+(ok?'':' solution'));let h=make('h2',ok?'Rätt!':'Rätt svar',dialog);h.id='no-popup-title';make('p',q.answer,dialog,'so-next-answer');make('p',q.why,dialog);let moved=false;let b=button(last?'Visa resultat':'Nästa →',()=>{if(moved)return;moved=true;if(dialog.open)dialog.close();dialog.remove();next()},dialog,'primary');b.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(!e.repeat)b.click()}};make('p','Tryck Enter för att fortsätta',dialog,'muted math-dialog-hint');dialog.showModal();b.focus({preventScroll:true})}
function round(kind,l){if(!available(kind,l)){levelMenu(kind);return}let qList=questionSet(kind,l),i=0,score=0,review=[];
 function finish(){save({id:key(kind,l),title:topic+' – '+kindName[kind]+' – '+levels[l]},score,10);back('Nivåer',()=>levelMenu(kind));let p=panel();make('h2',score>=8?'⭐ Nivån är avklarad!':'Bra kämpat!',p);make('h3',score+' av 10 rätt på första försöket',p);make('p',score>=8?(l<2?'Du har låst upp '+levels[l+1]+'.':'Du har klarat alla nivåer.'):'8 rätt krävs för nästa nivå.',p);if(window.portalLastStarGain>0)make('p','⭐ +'+window.portalLastStarGain+' stjärnor!',p,'good');let a=make('div',undefined,p,'actions');if(score>=8&&l<2)button('Nästa nivå',()=>round(kind,l+1),a,'primary');button('Öva igen',()=>round(kind,l),a);if(l===2){make('h3','Gå igenom dina svar',p);for(let r of review){let item=make('div',undefined,p,'so-review');make('p',r.q.prompt,item);make('p','Ditt svar: '+r.answer,item,r.ok?'good':'bad');if(!r.ok)make('p','Rätt svar: '+r.q.answer,item);make('p',r.q.why,item,'muted')}}}
 function render(){back('Nivåer',()=>levelMenu(kind));let p=panel(),q=qList[i];make('h2',kindName[kind]+' – '+levels[l],p);make('p','Fråga '+(i+1)+' av 10'+(l===2?'':' · '+score+' rätt'),p,'muted');let bar=make('div',undefined,p,'progress');make('span',undefined,bar).style.width=i*10+'%';make('h3',q.prompt,p);let g=make('div',undefined,p,'choices'),feedback=make('p','',p,'so-feedback');feedback.setAttribute('role','status');let locked=false,missed=false,choices=[],advanced=false;
 function advance(){if(advanced)return;advanced=true;if(++i===qList.length)finish();else render()}
 function complete(ok){locked=true;choices.forEach(b=>b.disabled=true);for(let b of controls.querySelectorAll('button'))b.disabled=true;popup(p,ok,q,i===qList.length-1,advance)}
 for(const val of q.options){choices.push(button(val,()=>{if(locked)return;let ok=val===q.answer;if(l===2){locked=true;if(ok)score++;review.push({q,answer:val,ok});advance();return}if(!ok){missed=true;feedback.textContent='Inte riktigt. Försök igen!';feedback.className='so-feedback bad';return}if(!missed)score++;complete(true)},g))}
 let controls=make('div',undefined,p,'actions');if(l!==2){button('Ledtråd',()=>{if(!locked){feedback.textContent=q.hint;feedback.className='so-feedback notice'}},controls);button('Visa svar / gå vidare',()=>{if(!locked)complete(false)},controls)}
 }render()
}
window.portalNOHome=noHome;
})();
