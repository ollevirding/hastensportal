/* NO – Kraft och rörelse. Årskurs 4–5. Låst tills arbetsområdet börjar. */
(()=>{
'use strict';
// Lås upp arbetsområdet först när läraren ber om det.
const RELEASED=false;
const topic='Kraft och rörelse';
const make=(tag,txt,p=app,c='')=>el(tag,txt,p,c);
const button=(txt,fn,p=app,c='')=>btn(txt,fn,p,c);
const levels=['Träna','Utveckla','Testa'];
const key=(kind,l)=>'no-v1-kraft-'+kind+'-'+l;
function passed(kind,l){let r=results[key(kind,l)];return r?.total===10&&r.score>=8}
function available(kind,l){return RELEASED&&(l===0||passed(kind,l-1)&&available(kind,l-1))}
function back(text,fn){clear();button('← '+text,fn)}
const facts=[
  {
    "title": "Vad är en kraft?",
    "text": "En kraft är en påverkan som kan få ett föremål att ändra fart, ändra riktning eller ändra form. Du kan till exempel knuffa eller dra i något. Flera krafter kan verka samtidigt.",
    "example": "När du sparkar på en boll påverkar din fot bollen med en kraft."
  },
  {
    "title": "Fart och rörelse",
    "text": "Ett föremål är i rörelse när dess läge ändras jämfört med något annat. Fart beskriver hur snabbt föremålet rör sig. Om farten ökar, minskar eller rörelsens riktning ändras, förändras rörelsen.",
    "example": "En cyklist som svänger ändrar sin rörelse även om farten är densamma."
  },
  {
    "title": "Tyngdkraft",
    "text": "Jordens dragningskraft drar föremål mot jordens centrum. Nära jordytan säger vi ofta att tyngdkraften verkar nedåt. Den verkar även på saker som står stilla.",
    "example": "När en boll släpps faller den mot marken på grund av tyngdkraften."
  },
  {
    "title": "Friktion och luftmotstånd",
    "text": "Friktion uppstår mellan ytor som rör sig eller försöker röra sig mot varandra. Den kan bromsa glidning eller ge oss grepp. Luftmotstånd är en kraft som motverkar rörelsen genom luften.",
    "example": "Skor med bra grepp gör det lättare att gå på ett golv utan att halka."
  },
  {
    "title": "Krafter i balans",
    "text": "När krafterna tillsammans tar ut varandra ändras inte föremålets rörelse. Ett föremål som står stilla kan fortsätta stå stilla; ett föremål i rörelse kan fortsätta med samma fart i samma riktning.",
    "example": "En bok som ligger stilla på bordet påverkas av tyngdkraft nedåt och en lika stor kraft från bordet uppåt."
  },
  {
    "title": "Balans och tyngdpunkt",
    "text": "Tyngdpunkten är den punkt där vi kan tänka oss att föremålets tyngd är samlad. Ett föremål står oftast stadigare när tyngdpunkten är låg och rakt ovanför dess stödyta.",
    "example": "Det är lättare att stå stadigt när du har fötterna en bit ifrån varandra."
  },
  {
    "title": "Tröghet",
    "text": "Tröghet betyder att ett föremål inte ändrar sin rörelse av sig självt. Det krävs en obalanserad kraft för att ändra hur det rör sig.",
    "example": "När en buss bromsar vill kroppen fortsätta framåt. Bältet hjälper till att bromsa kroppen."
  }
];
const terms=[
  [
    "Kraft",
    "En påverkan som kan ändra ett föremåls rörelse eller form."
  ],
  [
    "Rörelse",
    "När något ändrar läge jämfört med något annat."
  ],
  [
    "Fart",
    "Hur snabbt något rör sig."
  ],
  [
    "Tyngdkraft",
    "Jordens kraft som drar föremål mot jordens centrum."
  ],
  [
    "Friktion",
    "En kraft mellan ytor som motverkar att de glider mot varandra."
  ],
  [
    "Luftmotstånd",
    "En kraft från luften som motverkar rörelse genom luften."
  ],
  [
    "Krafter i balans",
    "När krafterna tar ut varandra och rörelsen inte förändras."
  ],
  [
    "Tyngdpunkt",
    "Punkten där man kan tänka sig att föremålets tyngd är samlad."
  ],
  [
    "Stödyta",
    "Området mellan och under de punkter där ett föremål har stöd mot underlaget."
  ],
  [
    "Tröghet",
    "Att ett föremål har en tendens att behålla sitt stillastående eller sin rörelse."
  ]
];
const basic=[
  [
    "Vad kan en kraft göra med en boll?",
    "Ändra bollens fart eller riktning.",
    "Ta bort bollens massa.",
    "Göra att tiden stannar.",
    "En kraft kan förändra rörelsen, till exempel när du sparkar på bollen."
  ],
  [
    "Vad beskriver fart?",
    "Hur snabbt något rör sig.",
    "Hur varmt något är.",
    "Hur stort något är.",
    "Fart handlar om hur snabbt läget ändras."
  ],
  [
    "Vilken kraft gör att en släppt penna faller?",
    "Tyngdkraften.",
    "Magnetism.",
    "Luftmotståndet.",
    "Jordens tyngdkraft drar pennan mot marken."
  ],
  [
    "Varför kan en låda vara svår att skjuta över en sträv matta?",
    "Friktionen motverkar glidningen.",
    "Lådan blir osynlig.",
    "Mattans färg ändrar lådans tyngd.",
    "Friktion mellan lådan och mattan motverkar glidning."
  ],
  [
    "Vilken kraft bromsar en cyklist som åker genom luften?",
    "Luftmotstånd.",
    "Ljus.",
    "Magnetism från solen.",
    "Luften påverkar cyklisten med en kraft som motverkar rörelsen genom den."
  ],
  [
    "En bil ökar farten. Vad händer med rörelsen?",
    "Bilen rör sig snabbare.",
    "Bilen står stilla.",
    "Bilen måste byta färg.",
    "När farten ökar förändras rörelsen."
  ],
  [
    "Vad händer med en mjuk svamp när du trycker ihop den?",
    "Den ändrar form.",
    "Den förlorar all massa.",
    "Den blir alltid hårdare än sten.",
    "En kraft kan ändra formen på ett föremål."
  ],
  [
    "Vilken enhet används ofta för fart på en cykel?",
    "Kilometer per timme.",
    "Kilogram.",
    "Liter.",
    "Kilometer per timme beskriver hur långt något färdas per timme om farten är jämn."
  ],
  [
    "Vad gör friktionen mellan skorna och marken när du går?",
    "Den hjälper dig att få grepp.",
    "Den gör att tyngdkraften försvinner.",
    "Den gör att marken alltid rör sig.",
    "Friktion hjälper fötterna att få grepp mot marken."
  ],
  [
    "Vad betyder tyngdpunkt?",
    "Punkten där man kan tänka sig att tyngden är samlad.",
    "Föremålets varmaste punkt.",
    "Den punkt som alltid ligger högst upp.",
    "Tyngdpunkten används för att beskriva föremålets balans."
  ],
  [
    "Två lika stora krafter verkar åt motsatta håll längs samma linje på en stillastående låda. Inga andra krafter ändrar rörelsen. Vad händer?",
    "Lådan fortsätter stå stilla.",
    "Lådan måste åka åt höger.",
    "Lådan måste åka åt vänster.",
    "Krafter som tar ut varandra förändrar inte rörelsen."
  ],
  [
    "Vilket är ett exempel på rörelse jämfört med marken?",
    "En boll som rullar.",
    "En parkerad cykel.",
    "En sten som ligger stilla.",
    "Den rullande bollen ändrar läge jämfört med marken."
  ]
];
const advanced=[
  [
    "En buss bromsar. Varför vill kroppen fortsätta framåt?",
    "På grund av tröghet.",
    "Tyngdkraften börjar dra framåt.",
    "Kroppen tappar sin massa.",
    "Kroppen har redan en rörelse framåt; en kraft behövs för att bromsa den."
  ],
  [
    "En bok ligger stilla på ett bord. Vilka krafter verkar på boken?",
    "Tyngdkraft nedåt och en kraft från bordet uppåt.",
    "Bara tyngdkraften.",
    "Inga krafter alls.",
    "Krafterna är i balans, därför ligger boken stilla."
  ],
  [
    "En cyklist svänger med samma fart. Har rörelsen ändrats?",
    "Ja, eftersom riktningen ändras.",
    "Nej, eftersom farten är densamma.",
    "Nej, så länge cykeln har två hjul.",
    "Rörelse förändras även när bara riktningen ändras."
  ],
  [
    "Varför bromsas en fallskärmshoppare av en öppen fallskärm?",
    "Fallskärmen ökar luftmotståndet.",
    "Fallskärmen tar bort tyngdkraften.",
    "Fallskärmen gör luften viktlös.",
    "En stor fallskärm påverkas av stort luftmotstånd som kan minska fallfarten."
  ],
  [
    "En pulka glider på snö och saktar in när ingen drar i den. Varför?",
    "Krafter som friktion och luftmotstånd bromsar pulkan.",
    "Pulkor förlorar sin massa när de glider.",
    "Tyngdkraften försvinner.",
    "Motverkande krafter minskar pulkans fart."
  ],
  [
    "Hur gör du oftast för att stå stadigare?",
    "Ha fötterna lite längre isär.",
    "Stå med fötterna tätt ihop på tå.",
    "Luta dig långt utanför fötterna.",
    "En bredare stödyta gör det oftast lättare att hålla balansen."
  ],
  [
    "En låda glider rakt fram med jämn fart. Krafterna tar ut varandra. Vad händer sedan medan de är i balans?",
    "Den fortsätter med samma fart och riktning.",
    "Den stannar omedelbart.",
    "Den svänger av sig själv.",
    "Balanserade krafter förändrar inte rörelsen."
  ],
  [
    "En kraft är större än den motverkande kraften i motsatt riktning. Vad händer med föremålets rörelse?",
    "Föremålets fart eller riktning förändras.",
    "Rörelsen förändras aldrig.",
    "Föremålet förlorar all massa.",
    "Obalanserade krafter förändrar rörelsen."
  ],
  [
    "Varför är en låg, bred pall ofta svårare att välta än en hög, smal pall?",
    "Den har ofta lägre tyngdpunkt och bredare stödyta.",
    "Den påverkas inte av tyngdkraft.",
    "Den saknar friktion.",
    "Låg tyngdpunkt och bred stödyta gör ofta föremål stadigare."
  ],
  [
    "En cyklist bromsar. Vilken roll har bromsarna?",
    "De skapar en bromsande kraft som minskar farten.",
    "De tar bort cykelns tyngd.",
    "De ökar alltid cykelns fart.",
    "Bromsarna ger friktion som kan minska cykelns fart."
  ],
  [
    "En boll rullar åt höger och får en liten knuff från sidan. Vad kan hända?",
    "Bollens riktning kan ändras.",
    "Bollen måste stanna direkt.",
    "Bollen kan aldrig ändra riktning.",
    "Krafter kan ändra rörelsens riktning."
  ],
  [
    "Varför är det svårare att få grepp på hal is än på en sträv väg?",
    "Friktionen är ofta mindre på isen.",
    "Tyngdkraften stängs av på is.",
    "Luften blir tyngre under skorna.",
    "Mindre friktion innebär ofta sämre grepp."
  ]
];

function entry(){
 let p=panel();p.classList.add('no-entry');
 make('h3',topic,p);
 if(!RELEASED){
   make('strong','🔒 Denna del är låst!',p);
   make('p','Vi ska snart börja arbeta med det här området. Du kommer att få lära dig om krafter, hur saker rör sig, varför vi inte svävar iväg, vad som gör att vi halkar och hur vi kan hålla balansen.',p);
   make('p','Vi utforskar tyngdkraft, friktion, luftmotstånd, fart och balans.',p,'muted');
   const b=button('🔒 Kommer snart',()=>{},p);b.disabled=true;return;
 }
 make('p','Upptäck vad som får saker att röra sig, stanna, svänga och hålla balansen.',p);
 button('Öppna området →',noHome,p,'primary');
}
function noHome(){
 if(!RELEASED){subject('NO');return}
 back('NO',()=>subject('NO'));let p=panel();p.classList.add('no-hero');make('h2',topic,p);
 make('p','Utforska fart, krafter, friktion, tyngdkraft och balans i vardagen.',p);
 let g=make('div',undefined,app,'so-grid no-grid');
 for(const [title,desc,icon,fn]of [['Läs och lär','Korta faktatexter och vardagliga exempel.','📖',readFacts],['Begreppsträning','Lär dig viktiga begrepp.','🧩',()=>levelMenu('terms')],['Kunskapsfrågor','Träna, utveckla och testa dina kunskaper.','⭐',()=>levelMenu('quiz')]]){
 let b=button(undefined,fn,g,'so-card');make('span',icon,b,'so-card-icon');make('strong',title,b);make('small',desc,b)}
}
function readFacts(){
 if(!RELEASED){subject('NO');return}
 back(topic,noHome);make('h2','Läs och lär');
 for(const fact of facts){let p=panel();make('h3',fact.title,p);make('p',fact.text,p);let ex=make('div',undefined,p,'no-example');make('strong','Exempel',ex);make('p',fact.example,ex)}
 let glossary=panel();make('h3','Begreppslista',glossary);let dl=make('dl',undefined,glossary);for(const [term,def]of terms){make('dt',term,dl).style.fontWeight='700';make('dd',def,dl).style.margin='4px 0 14px'}
 button('Gå till begreppsträningen →',()=>levelMenu('terms'),app,'primary');
}
const kindName={terms:'Begreppsträning',quiz:'Kunskapsfrågor'};
function levelMenu(kind){if(!RELEASED){subject('NO');return}back(topic,noHome);make('h2',kindName[kind]);make('p','Klara minst 8 av 10 rätt på första försöket för att låsa upp nästa nivå.');let g=make('div',undefined,app,'level-card-grid');levels.forEach((name,l)=>{let p=panel(g),open=available(kind,l);make('h3',(passed(kind,l)?'⭐ ':open?'':'🔒 ')+name,p);make('p',l===0?'Grundläggande frågor med förklaringar.':l===1?'Fördjupning och vardagliga exempel.':'Blandade uppgifter. Du får återkoppling efter testet.',p);let old=results[key(kind,l)];if(old)make('p','Bäst: '+old.score+'/10',p,'muted');let b=button(open?(passed(kind,l)?'Öva igen':'Börja '+name.toLowerCase()):'Klara '+levels[l-1]+' först',()=>round(kind,l),p,'primary');b.disabled=!open})}
function questionSet(kind,l){

 if(kind==='terms')return shuffle(terms).map(([term,def])=>{let reverse=l===1||l===2&&Math.random()<.5;let answer=reverse?term:def,pool=terms.map(t=>t[reverse?0:1]);return {prompt:reverse?'Vilket begrepp passar? '+def:'Vad betyder '+term.toLowerCase()+'?',answer,options:shuffle([answer,...shuffle(pool.filter(x=>x!==answer)).slice(0,3)]),why:term+': '+def,hint:'Läs frågan och jämför begreppen med förklaringarna.'}});
 let pool=l===0?basic:l===1?advanced:[...basic,...advanced];return shuffle(pool).slice(0,10).map(([prompt,answer,a,b,why])=>({prompt,answer,options:shuffle([answer,a,b]),why,hint:'Tänk på vilka krafter som påverkar föremålet och hur rörelsen förändras.'}))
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
window.portalKraftEntry=entry;
})();
