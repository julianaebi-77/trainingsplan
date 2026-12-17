{
'use strict';
/* =================================================================
   Trainingsplan – Entwurf 2
   Alles läuft lokal auf dem iPhone. Gespeichert wird nur verschlüsselt.
   ================================================================= */

/* ================= Muskeln und Übungen ================= */
const MUSCLES=[
 {id:'brustOben',name:'Obere Brust'},{id:'brustUnten',name:'Brust Mitte/unten'},
 {id:'schulterVorne',name:'Vord. Schulter'},{id:'schulterSeite',name:'Seitl. Schulter'},{id:'schulterHinten',name:'Hint. Schulter'},
 {id:'lat',name:'Lat'},{id:'ruecken',name:'Oberer Rücken'},{id:'rueckenUnten',name:'Unterer Rücken'},
 {id:'bizeps',name:'Bizeps'},{id:'trizeps',name:'Trizeps'},{id:'unterarme',name:'Unterarme'},{id:'bauch',name:'Bauch'},
 {id:'gesaess',name:'Gesäss'},{id:'beine',name:'Oberschenkel'},{id:'waden',name:'Waden'},{id:'schienbein',name:'Schienbein'}];
const MID=MUSCLES.map(m=>m.id),mName=id=>(MUSCLES.find(m=>m.id===id)||{name:id}).name;
const EX={};
// ex(id, Name, update-Gerät, Hauptmuskeln, Hilfsmuskeln, Optionen, Anleitung (Schritte mit |), Tipp)
const ex=(id,name,code,p,s,o,how,tip)=>{o=o||{};EX[id]={id,name,code,p:p.split(' '),s:s?s.split(' '):[],inc:o.inc!=null?o.inc:2.5,compound:!!o.c,assisted:!!o.a,bw:!!o.bw,img:o.draw||o.noimg?null:id,draw:o.draw||null,imgNote:o.note||'',how:how?how.split('|'):[],tip:tip||'',lib:true,alt:!!o.alt};};
ex('schraegbank_lh','Schrägbankdrücken mit Langhantel','10h Bankdrücken Schrägbank','brustOben','schulterVorne trizeps',{c:1},'Bank auf 30–45° stellen, Schulterblätter zusammen und nach unten ziehen, Füsse fest am Boden.|Stange etwas breiter als schulterbreit greifen und kontrolliert zur oberen Brust senken.|Unten ohne Pause kräftig nach oben drücken.','Hintern bleibt auf der Bank, kein starkes Hohlkreuz.');
ex('latzug_breit','Latzug mit breitem Griff','12b Latzug','lat','bizeps ruecken',{c:1},'Oberschenkel unter die Polster klemmen, Stange breit greifen.|Brust heraus, Stange zur oberen Brust ziehen, Ellbogen nach unten und hinten.|Langsam hoch, bis die Arme ganz gestreckt sind.','Nicht mit dem Oberkörper nach hinten schwingen.');
ex('rudermaschine','Rudermaschine im Sitzen','11a Ruderzug geführt','ruecken','lat bizeps schulterHinten',{c:1},'Brust ans Polster, Sitzhöhe so, dass die Griffe auf Brusthöhe sind.|Griffe zum Körper ziehen, Schulterblätter am Ende zusammendrücken.|Langsam nach vorne lassen.','Ellbogen nah am Körper = mehr Lat, weit aussen = mehr oberer Rücken.');
ex('kabel_kreuz','Kabelzug über Kreuz','10l Butterfly am Kabelzug','brustUnten','schulterVorne',{},'Seilzüge auf Schulterhöhe oder etwas höher, einen Schritt nach vorne.|Arme leicht gebeugt in einem Bogen vor der Brust zusammenführen.|Kontrolliert öffnen, bis die Brust gedehnt ist.','Der Ellbogenwinkel bleibt die ganze Zeit gleich.');
ex('seitheben_kabel','Einarmiges seitliches Heben mit dem Kabel','Kabelzug (sonst 13a Seitheben)','schulterSeite','',{inc:1.25,note:'Foto zeigt die beidarmige Variante im Sitzen.'},'Seilzug ganz unten, Griff mit der Hand fassen, die vom Gerät weg zeigt.|Arm seitlich bis Schulterhöhe heben, der Ellbogen führt.|Langsam senken, der Zug bleibt auch unten auf dem Muskel.','Mit der freien Hand am Gerät festhalten, Oberkörper bleibt ruhig.');
ex('bayesian','Bayesian Kabelcurl','16b Bizeps am Kabelzug','bizeps','',{inc:1.25,draw:'bayesian'},'Mit dem Rücken zum Seilzug stehen, Seilzug unten, Griff in einer Hand.|Arm hängt leicht hinter dem Körper. Unterarm nach oben beugen, der Oberarm bleibt hinten.|Langsam strecken, bis der Bizeps gedehnt ist.','Schrittstellung gibt Halt. Die Dehnung hinten ist der Sinn der Übung.');
ex('trizeps_ueberkopf','Trizepsstrecker über Kopf mit Kabel','15g Trizeps über Kopf am Kabelzug','trizeps','',{},'Seil am Seilzug, mit dem Rücken zum Gerät stehen, leicht nach vorne lehnen.|Hände hinter dem Kopf, Ellbogen zeigen nach vorne oben.|Arme über dem Kopf strecken, dann langsam zurück in die Dehnung.','Die Ellbogen bleiben eng und bewegen sich kaum.');
ex('waden_sitzend','Wadenhebermaschine im Sitzen','6c Wadenpresse sitzend (oder 6ap)','waden','',{inc:5},'Polster auf die Oberschenkel kurz vor dem Knie, Fussballen auf die Kante.|Fersen so tief wie möglich senken.|Auf die Zehenspitzen drücken und oben eine Sekunde halten.','Volle Bewegung statt schweres Wippen.');
ex('tibialis','Tibialis Raises','an der Wand, ohne Gerät','schienbein','',{inc:0,bw:1,draw:'tibialis'},'Mit dem Rücken an die Wand lehnen, Füsse etwa 30 cm vor der Wand, Beine gestreckt.|Fersen bleiben am Boden, Fussspitzen so weit wie möglich anheben.|Langsam absenken, ohne dass die Zehen ganz aufliegen.','Je weiter die Füsse von der Wand weg, desto schwerer. Stärkt das Schienbein gegen Schmerzen beim Laufen.');
ex('bank_lh','Bankdrücken mit Langhantel','10g Bankdrücken Flachbank','brustUnten','brustOben schulterVorne trizeps',{c:1},'Auf der Flachbank liegen, Augen unter der Stange, Schulterblätter zusammen.|Stange kontrolliert zur Brustmitte senken, Ellbogen etwa 45° vom Körper.|Kräftig nach oben drücken.','Füsse fest am Boden, Hintern bleibt auf der Bank.');
ex('klimmzug_unterst','Klimmzüge mit Unterstützung','12g Klimmzug breiter Griff zur Brust','lat','bizeps ruecken unterarme',{c:1,a:1,note:'Foto zeigt die Variante mit Band.'},'Am Gerät mit Gegengewicht knien, Stange breit greifen.|Brust zur Stange ziehen, Ellbogen nach unten führen.|Langsam ablassen, bis die Arme ganz gestreckt sind.','Mehr Gegengewicht = leichter. Ziel: das Gegengewicht über die Wochen senken.');
ex('kh_schraeg','Bankdrücken mit Kurzhanteln auf Schrägbank','10k Brustpresse Schrägbank mit Kurzhanteln','brustOben','schulterVorne trizeps',{c:1,inc:2},'Bank auf 30–45°, Hanteln auf den Oberschenkeln mitnehmen und hinlegen.|Hanteln seitlich der Brust absenken, Unterarme senkrecht.|Nach oben drücken, oben leicht zusammenführen.','Tiefer absenken als mit der Langhantel – für mehr Dehnung.');
ex('tbar','T-Bar Rudern','11i Stehendes Rudern mit LH an T-Bar','ruecken','lat bizeps schulterHinten rueckenUnten',{c:1},'Über die Stange stellen, Knie leicht gebeugt, Oberkörper ca. 45° vorgebeugt, Rücken gerade.|Griff zur unteren Brust ziehen, Ellbogen nah am Körper.|Langsam senken, bis die Arme gestreckt sind.','Rücken bleibt gerade, kein Schwung aus den Beinen.');
ex('seitenhebemaschine','Seitenhebemaschine','13a Seitheben','schulterSeite','',{note:'Foto zeigt die Variante mit Kurzhanteln.'},'Sitzhöhe so, dass die Schultern auf Höhe der Drehachse sind.|Arme an die Polster, seitlich bis Schulterhöhe heben.|Langsam wieder senken.','Schultern nicht hochziehen.');
ex('curl_schraeg','Bizepscurl mit Kurzhantel auf der Schrägbank','16g Bizeps mit Kurzhantel','bizeps','',{inc:2},'Bank auf ca. 45°, zurücklehnen, Arme hängen senkrecht nach unten.|Hanteln nach oben beugen, die Oberarme bleiben still.|Langsam ganz ablassen.','Die Dehnung unten macht diese Variante so wirksam.');
ex('trizeps_seil','Trizepsdrücken am Kabelzug mit Seil','15a Trizeps am Kabelzug','trizeps','',{},'Seil am Seilzug oben, aufrecht stehen, Ellbogen am Körper.|Seil nach unten drücken und unten auseinanderziehen.|Kontrolliert zurück, bis die Unterarme etwa waagrecht sind.','Die Ellbogen wandern nicht nach vorne.');
ex('waden_stehend','Wadenhebermaschine im Stehen','6b Wadenpresse stehend','waden','',{inc:5},'Schultern unter die Polster, Fussballen auf die Kante.|Fersen tief absenken, bis die Wade gedehnt ist.|Hoch auf die Zehenspitzen und kurz halten.','Knie fast gestreckt, aber nicht durchgedrückt.');
ex('schraegbrustpresse','Schrägbrustpresse','10e Brustpresse schräg (oder 10ep)','brustOben','schulterVorne trizeps',{c:1,inc:5},'Sitzhöhe so, dass die Griffe auf Höhe der oberen Brust sind.|Griffe nach vorne oben drücken, bis die Arme fast gestreckt sind.|Langsam zurück in die Dehnung.','Schulterblätter bleiben hinten am Polster.');
ex('brust_dips','Brust Dips','15h Dips mit Eigengewicht (Gegengewicht)','brustUnten','trizeps schulterVorne',{c:1,a:1},'Am Dip-Gerät mit Gegengewicht die Griffe fassen.|Oberkörper leicht nach vorne neigen und absenken, bis die Oberarme etwa waagrecht sind.|Nach oben drücken.','Nach vorne lehnen = mehr Brust, aufrecht = mehr Trizeps.');
ex('seitheben_kh','Seitheben mit Kurzhantel','13f Seitheben mit Kurzhanteln','schulterSeite','',{inc:1},'Aufrecht stehen, Hanteln seitlich, Ellbogen leicht gebeugt.|Arme seitlich bis Schulterhöhe heben, die Ellbogen führen.|Langsam senken.','Lieber leichter und sauber – Schwung nimmt dem Muskel die Arbeit ab.');
ex('butterfly_reverse','Butterfly Reverse','11b Reverse Butterfly','schulterHinten','ruecken',{},'Brust ans Polster der Butterfly-Maschine, Griffe auf Schulterhöhe.|Arme fast gestreckt nach hinten aussen führen.|Langsam zurück nach vorne.','Schultern unten lassen, nicht mit dem Nacken ziehen.');
ex('scottcurl','Scottcurl mit Langhantel','16f Bizeps mit SZ-Stange auf Ablage','bizeps','unterarme',{},'Oberarme flach auf das Scott-Pult, Stange im Untergriff.|Stange nach oben beugen.|Langsam ablassen, bis die Arme fast gestreckt sind.','Unten nicht fallen lassen.');
ex('trizeps_lh_liegen','Trizepsdrücken mit Langhantel im Liegen','15l Stirndrücken','trizeps','',{},'Auf der Flachbank liegen, SZ-Stange mit gestreckten Armen über der Brust.|Nur die Ellbogen beugen und die Stange zur Stirn oder hinter den Kopf senken.|Arme wieder strecken.','Die Oberarme bleiben fast senkrecht.');
ex('hammercurl','Hammercurls mit Kurzhantel','Kurzhanteln','bizeps','unterarme',{inc:2},'Aufrecht stehen, Hanteln im neutralen Griff (Daumen oben).|Hanteln nach oben beugen, die Oberarme bleiben am Körper.|Langsam senken.','Trainiert auch Unterarm und den Muskel unter dem Bizeps.');
ex('bauchmaschine','Bauchmuskelmaschine im Sitzen','20c Bauchgerät','bauch','',{inc:5},'Sitzhöhe einstellen, Griffe oder Polster fassen.|Oberkörper einrollen, Rippen Richtung Becken ziehen.|Langsam zurück, ohne das Gewicht abzusetzen.','Aus dem Bauch rollen, nicht mit den Armen ziehen.');
/* Alternativen zum Tauschen */
ex('maschine_bank','Brustpresse an der Maschine','','brustUnten','schulterVorne trizeps',{c:1,inc:5,alt:1},'Sitzhöhe so, dass die Griffe auf Höhe der Brustmitte sind.|Griffe nach vorne drücken.|Langsam zurück in die Dehnung.','Guter Ersatz für Bankdrücken.');
ex('kh_bank','Bankdrücken mit Kurzhanteln','','brustUnten','schulterVorne trizeps',{c:1,inc:2,alt:1},'Auf der Flachbank liegen, Hanteln über der Brust.|Seitlich der Brust absenken, Unterarme senkrecht.|Nach oben drücken.','Mehr Bewegungsumfang als mit der Langhantel.');
ex('butterfly','Butterfly an der Maschine','','brustUnten','schulterVorne',{alt:1},'Rücken ans Polster, Griffe auf Brusthöhe.|Arme vor der Brust zusammenführen.|Langsam öffnen bis zur Dehnung.','Ersatz für Kabelzug über Kreuz.');
ex('liegestuetz','Liegestütze','','brustUnten','trizeps schulterVorne bauch',{c:1,bw:1,inc:0,alt:1},'Hände etwas breiter als schulterbreit, Körper gerade wie ein Brett.|Brust bis knapp über den Boden senken.|Hochdrücken.','Schwerer: Füsse erhöht.');
ex('latzug_eng','Latzug mit engem Griff','','lat','bizeps ruecken',{c:1,alt:1},'Enger Griff, V-Griff oder Stange schulterbreit.|Zur Brust ziehen, Ellbogen nah am Körper nach unten.|Langsam hoch, Arme ganz strecken.','Gute Lat-Dehnung oben.');
ex('kh_rudern','Einarmiges Kurzhantelrudern','','lat','ruecken bizeps',{c:1,inc:2,alt:1},'Knie und Hand auf der Bank abstützen, Rücken gerade.|Hantel zur Hüfte ziehen, Ellbogen nah am Körper.|Langsam ablassen und unten strecken.','Zur Hüfte ziehen = mehr Lat.');
ex('lh_rudern','Langhantelrudern vorgebeugt','','ruecken','lat bizeps rueckenUnten schulterHinten',{c:1,alt:1},'Knie leicht gebeugt, Oberkörper weit vorgebeugt, Rücken gerade.|Stange zum Bauchnabel ziehen.|Kontrolliert ablassen.','Wird der Rücken rund, leichter wählen.');
ex('kabel_rudern','Rudern am Kabelzug sitzend','','ruecken','lat bizeps',{c:1,alt:1},'Sitzen, Füsse an der Fussplatte, Knie leicht gebeugt.|Griff zum Bauch ziehen, Brust heraus.|Langsam nach vorne lassen.','Oberkörper bleibt aufrecht, kein Schaukeln.');
ex('high_row','High Row an der Maschine','','lat','ruecken bizeps',{c:1,alt:1},'Sitzhöhe so, dass die Griffe über dem Kopf sind.|Griffe schräg nach unten zur Brust ziehen.|Langsam zurück.','Ersatz für den Latzug.');
ex('kh_schulterdruecken','Schulterdrücken mit Kurzhanteln','','schulterVorne','schulterSeite trizeps',{c:1,inc:2,alt:1},'Aufrecht sitzen, Hanteln auf Schulterhöhe.|Nach oben drücken.|Langsam zurück auf Schulterhöhe.','Rückenlehne nutzen, kein Hohlkreuz.');
ex('schulterpresse','Schulterpresse an der Maschine','','schulterVorne','schulterSeite trizeps',{c:1,inc:5,alt:1},'Sitzhöhe so, dass die Griffe auf Schulterhöhe sind.|Nach oben drücken.|Langsam zurück.','Die vordere Schulter arbeitet beim Bankdrücken schon mit.');
ex('face_pull','Face Pull','','schulterHinten','ruecken',{alt:1},'Seil am Seilzug auf Kopfhöhe.|Seil zum Gesicht ziehen, Hände dabei auseinander, Ellbogen hoch.|Langsam zurück.','Gut für hintere Schulter und Haltung.');
ex('kabel_reverse','Reverse Fly am Kabelzug','','schulterHinten','ruecken',{inc:1.25,alt:1},'Seilzüge auf Schulterhöhe, Kabel überkreuzt greifen.|Arme fast gestreckt nach hinten aussen ziehen.|Langsam zurück.','Leicht wählen, sauber ausführen.');
ex('lh_curl','Langhantelcurl','','bizeps','unterarme',{alt:1},'Aufrecht stehen, Stange im Untergriff schulterbreit.|Stange nach oben beugen, Ellbogen am Körper.|Langsam ablassen.','Kein Schwung aus dem Rücken.');
ex('kabel_curl','Bizepscurl am Kabelzug','16b Bizeps am Kabelzug','bizeps','',{alt:1},'Seilzug unten, Stange im Untergriff.|Nach oben beugen.|Langsam ablassen.','Gleichmässiger Zug über die ganze Bewegung.');
ex('trizeps_stange','Trizepsdrücken mit Stange','','trizeps','',{alt:1},'Seilzug oben, Stange im Obergriff, Ellbogen am Körper.|Nach unten drücken, bis die Arme gestreckt sind.|Kontrolliert zurück.','Ersatz für die Variante mit Seil.');
ex('trizeps_dips','Dips für den Trizeps','','trizeps','brustUnten schulterVorne',{c:1,a:1,alt:1},'Am Dip-Gerät, Oberkörper aufrecht.|Absenken, bis die Oberarme etwa waagrecht sind.|Nach oben drücken.','Aufrecht bleiben für mehr Trizeps.');
ex('kabel_crunch','Crunch am Kabelzug','','bauch','',{alt:1},'Vor dem Seilzug knien, Seil neben dem Kopf halten.|Oberkörper nach unten einrollen.|Langsam zurück.','Die Hüfte bleibt still, nur der Rumpf rollt ein.');
ex('beinheben','Beinheben hängend','','bauch','',{bw:1,inc:0,alt:1},'An einer Stange hängen.|Beine nach vorne oben heben, Becken einrollen.|Langsam senken, ohne zu schwingen.','Leichter: mit gebeugten Knien.');
ex('plank','Unterarmstütz (Plank)','','bauch','',{bw:1,inc:0,alt:1},'Auf Unterarme und Zehen stützen.|Körper gerade wie ein Brett, Bauch anspannen.|Halten.','Bei «Wiederholungen» die Sekunden eintragen.');
ex('wadenpresse','Wadenheben an der Beinpresse','','waden','',{inc:5,alt:1},'In die Beinpresse sitzen, Fussballen unten an die Plattform.|Fersen tief, dann die Plattform mit den Zehen wegdrücken.|Langsam zurück in die Dehnung.','Knie fast gestreckt.');
const DRAW={
 tibialis:'<svg class="dfig" viewBox="0 0 150 100" aria-hidden="true"><line x1="36" y1="4" x2="36" y2="93" class="wall"/><line x1="10" y1="93" x2="140" y2="93" class="wall"/><line x1="60" y1="73" x2="72" y2="88" class="hl"/><circle cx="47" cy="16" r="7"/><line x1="44" y1="23" x2="45" y2="56"/><line x1="45" y1="29" x2="54" y2="50"/><line x1="45" y1="56" x2="74" y2="90"/><g class="f0"><line x1="74" y1="90" x2="90" y2="91"/></g><g class="f1"><line x1="74" y1="90" x2="86" y2="77"/></g></svg>',
 bayesian:'<svg class="dfig" viewBox="0 0 150 100" aria-hidden="true"><rect x="126" y="6" width="12" height="87" rx="2" class="mach"/><line x1="10" y1="93" x2="140" y2="93" class="wall"/><line x1="59" y1="30" x2="69" y2="45" class="hl"/><circle cx="58" cy="16" r="7"/><line x1="58" y1="23" x2="60" y2="58"/><line x1="60" y1="58" x2="50" y2="92"/><line x1="60" y1="58" x2="74" y2="92"/><line x1="58" y1="28" x2="70" y2="47"/><g class="f0"><line x1="70" y1="47" x2="84" y2="62"/><line x1="84" y1="62" x2="126" y2="70" class="cable"/></g><g class="f1"><line x1="70" y1="47" x2="66" y2="29"/><line x1="66" y1="29" x2="126" y2="70" class="cable"/></g></svg>'};
function registerCustom(list){
 Object.keys(EX).forEach(k=>{if(EX[k].custom)delete EX[k];});
 (list||[]).forEach(c=>{EX[c.id]={id:c.id,name:c.name,code:c.code,p:c.p,s:c.s,inc:c.inc,compound:c.c,assisted:false,bw:false,img:null,draw:null,imgNote:'',how:[],tip:'',custom:true,hidden:!!c.hidden};});
}
const musclesOf=id=>{const o=state&&state.exMuscles&&state.exMuscles[id];if(o)return o;const e=EX[id];return e?{p:e.p,s:e.s}:{p:[],s:[]};};
/* Bilderpaket update Fitness: verschlüsselt (AES-256-GCM), Schlüssel nur in den verschlüsselten Einstellungen */
let PACK=null,packBusy=false,packErr='',packFailed='';
async function loadPack(k){
 const raw=Uint8Array.from(atob(k.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-k.length%4)%4)),c=>c.charCodeAt(0));
 if(raw.length!==32)throw new Error('key');
 const res=await fetch('pack-update.bin',{cache:'no-cache'});if(!res.ok)throw new Error('fetch');
 const b=await res.json(),key=await crypto.subtle.importKey('raw',raw,{name:'AES-GCM'},false,['decrypt']);
 const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:fromB64(b.iv),additionalData:te.encode('tp|pack|v1')},key,fromB64(b.ct));
 const o=JSON.parse(td.decode(pt)),out={};
 const blob=d=>{const m=/^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(String(d));if(!m)return '';const u=fromB64(m[2]);return URL.createObjectURL(new Blob([u],{type:m[1]}));};
 Object.keys(o.ex||{}).forEach(id=>{const e=o.ex[id];if(!EX[id]||!okObj(e))return;out[id]={name:cs(e.name,80),code:cs(e.code,10),start:{img:blob(e.start&&e.start.img),txt:cs(e.start&&e.start.txt,600)},end:{img:blob(e.end&&e.end.img),txt:cs(e.end&&e.end.txt,600)}};});
 return out;
}
function dropPack(){if(PACK)Object.values(PACK).forEach(p=>{[p.start.img,p.end.img].forEach(u=>{if(u)URL.revokeObjectURL(u);});});PACK=null;}
function ensurePack(){
 const k=state&&state.settings.packKey;if(!k||PACK||packBusy||packFailed===k)return;
 packBusy=true;packErr='';
 loadPack(k).then(p=>{PACK=p;}).catch(e=>{packFailed=k;packErr=e&&e.message==='fetch'?'Paket nicht gefunden':'Schlüssel passt nicht';}).finally(()=>{packBusy=false;if(!state)return;render();if(state.active&&!sheet.hidden)drawLogger();});
}
const pk=id=>PACK&&PACK[id]&&PACK[id].start.img?PACK[id]:null;
const dev=id=>{const p=pk(id);if(p&&p.code)return p.code;const m=/^(\d{1,2}[a-z]{1,2})\b/.exec((EX[id]&&EX[id].code)||'');return m?m[1]:'';};
const devName=id=>{const p=pk(id);if(p&&p.name)return p.name;const c=(EX[id]&&EX[id].code)||'';return c.replace(/^\d{1,2}[a-z]{1,2}\s*/,'');};
const devb=id=>dev(id)?`<span class="devb">${esc(dev(id))}</span>`:'';
const thumbSrc=id=>{const p=pk(id),e=EX[id];return p?p.start.img:(e&&e.img?`img/${e.img}-0.jpg`:'');};
function anim(id,mode){
 const p=pk(id);
 if(p){const cls=mode==='big'?'big':(mode==='still'?'still':'');return `<div class="anim upd ${cls}"><img src="${p.start.img}" alt="${esc(EX[id].name)}: Ausgangslage">${mode==='still'||!p.end.img?'':`<img class="f1" src="${p.end.img}" alt="Endlage">`}</div>`;}
 const e=EX[id];if(!e)return '';
 const cls=mode==='big'?'big':(mode==='still'?'still':'');
 if(e.img)return `<div class="anim ${cls}"><img src="img/${e.img}-0.jpg" alt="${esc(e.name)}: Startposition"${mode==='big'?'':' loading="lazy"'}>${mode==='still'?'':`<img class="f1" src="img/${e.img}-1.jpg" alt="Endposition"${mode==='big'?'':' loading="lazy"'}>`}</div>`;
 if(e.draw&&DRAW[e.draw])return `<div class="anim draw ${cls}">${DRAW[e.draw]}</div>`;
 return `<div class="anim none ${cls}">${I.dumbbell}</div>`;
}
const it=(label,id,sets,rmin,rmax)=>({label,ex:id,sets,rmin,rmax});
const TEMPLATES=[
 {id:'A',title:'Training A',focus:'Brust und Lat-Breite',optional:false,min:50,items:[it('1','schraegbank_lh',3,6,10),it('2','latzug_breit',3,8,12),it('3','rudermaschine',3,8,12),it('4a','kabel_kreuz',2,12,15),it('4b','seitheben_kabel',3,12,20),it('5a','bayesian',3,10,15),it('5b','trizeps_ueberkopf',3,10,15),it('6a','waden_sitzend',3,12,20),it('6b','tibialis',2,15,25)]},
 {id:'B',title:'Training B',focus:'Brust und Rückendicke',optional:false,min:55,items:[it('1','bank_lh',3,6,10),it('2','klimmzug_unterst',3,6,10),it('3','kh_schraeg',2,8,12),it('4','tbar',3,8,12),it('5','seitenhebemaschine',3,12,20),it('6a','curl_schraeg',3,8,12),it('6b','trizeps_seil',3,10,15),it('7a','waden_stehend',3,10,15),it('7b','tibialis',2,15,25)]},
 {id:'C',title:'Training C',focus:'Arme und Schultern',optional:true,min:50,items:[it('1','schraegbrustpresse',3,8,12),it('2','brust_dips',3,6,12),it('3a','seitheben_kh',3,12,20),it('3b','butterfly_reverse',3,12,20),it('4a','scottcurl',3,8,12),it('4b','trizeps_lh_liegen',3,8,12),it('5','hammercurl',2,10,12),it('6','bauchmaschine',3,10,15)]}];
const tpl=id=>TEMPLATES.find(t=>t.id===id);

/* ================= Hilfen ================= */
const DAY=86400000,pad=n=>String(n).padStart(2,'0');
const key=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parseKey=s=>{const p=String(s).split('-').map(Number);return new Date(p[0],p[1]-1,p[2]);};
const sod=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate());
const addDays=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const dayIdx=d=>(d.getDay()+6)%7;
const weekStart=d=>addDays(sod(d),-dayIdx(d));
const weeksBetween=(a,b)=>Math.round((weekStart(b)-weekStart(a))/(7*DAY));
const WD=['Mo','Di','Mi','Do','Fr','Sa','So'],WDL=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'];
const MON=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const fmtDM=d=>`${d.getDate()}.${d.getMonth()+1}.`;
const fmtLong=d=>`${WDL[dayIdx(d)]}, ${d.getDate()}. ${MON[d.getMonth()]}`;
const fmtShort=d=>`${WD[dayIdx(d)]} ${d.getDate()}.${d.getMonth()+1}.`;
const num=v=>Math.abs(v-Math.round(v))<0.001?String(Math.round(v)):String(Math.round(v*100)/100).replace('.',',');
const kg=v=>num(v)+' kg',km=v=>num(v)+' km';
const mmss=s=>`${Math.floor(s/60)}:${pad(Math.round(s)%60)}`;
const hm=m=>`${Math.floor(m/60)}:${pad(Math.round(m)%60)} h`;
const hrs=h=>{const t=Math.round(h*60);return `${Math.floor(t/60)}:${pad(t%60)}`;};
const parseNum=t=>{const v=parseFloat(String(t==null?'':t).trim().replace(',','.'));return isFinite(v)?v:null;};
const parseTime=t=>{const m=String(t||'').trim().match(/^(\d{1,3}):([0-5]\d)(?::([0-5]\d))?$/);if(!m)return null;return m[3]!=null?(+m[1])*3600+(+m[2])*60+(+m[3]):(+m[1])*60+(+m[2]);};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
const rand=n=>crypto.getRandomValues(new Uint8Array(n));
const SV=p=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const I={
 dumbbell:SV('<path d="M6 7v10M3 9.5v5M18 7v10M21 9.5v5M6 12h12"/>'),
 track:SV('<rect x="2.5" y="6" width="19" height="12" rx="6"/><rect x="7" y="9.5" width="10" height="5" rx="2.5"/>'),
 bed:SV('<path d="M3 18V8M3 14h18v4M21 14v-1.5a3 3 0 0 0-3-3h-7V14"/><circle cx="7" cy="11" r="1.6"/>'),
 flag:SV('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
 fire:SV('<path d="M12 22c4 0 7-2.7 7-6.8 0-3.2-2-5.6-3.6-7.2-.3 2-1.3 3.2-2.4 3.6.3-3.5-1.3-6.4-4-8.6.2 3.7-4 6.6-4 11.4C5 18.9 8 22 12 22z"/>'),
 check:SV('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
 swap:SV('<path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>'),
 next:SV('<path d="M5 12h14M13 6l6 6-6 6"/>'),
 play:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/></svg>',
 plus:SV('<path d="M12 5v14M5 12h14"/>'),
 timer:SV('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>'),
 pen:SV('<path d="M4 20h4L19 9l-4-4L4 16z"/>'),
 edit:SV('<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
 x:SV('<path d="M6 6l12 12M18 6L6 18"/>'),
 lock:SV('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
 face:SV('<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M9 9v1M15 9v1M12 9v4h-1M9 16c1.7 1.3 4.3 1.3 6 0"/>'),
 chev:SV('<path d="M9 6l6 6-6 6"/>'),
 more:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.8" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.8" fill="currentColor" stroke="none"/></svg>',
 bulb:SV('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>')};

/* ================= Tempi aus der 10-km-Zeit (Daniels-VDOT) =================
   VO2(v) = −4,60 + 0,182258·v + 0,000104·v²        (v in m/min)
   %VO2max(t) = 0,8 + 0,1894393·e^(−0,012778·t) + 0,2989558·e^(−0,1932605·t)   (t in min)
   VDOT = VO2(v) / %VO2max(t)
   Trainingstempo = Geschwindigkeit, bei der VO2 = Anteil × VDOT (quadratische Gleichung nach v aufgelöst) */
const vo2At=v=>-4.6+0.182258*v+0.000104*v*v;
const pctMax=t=>0.8+0.1894393*Math.exp(-0.012778*t)+0.2989558*Math.exp(-0.1932605*t);
const vdotOf=(m,sec)=>{const t=sec/60;return vo2At(m/t)/pctMax(t);};
const velAt=vo2=>(-0.182258+Math.sqrt(0.182258*0.182258+4*0.000104*(4.6+vo2)))/(2*0.000104);
const spk=v=>Math.round(60000/v);
function predictSec(vd,m){let lo=5,hi=900;for(let i=0;i<60;i++){const mid=(lo+hi)/2;if(vdotOf(m,mid*60)>vd)lo=mid;else hi=mid;}return Math.round((lo+hi)/2*60);}
function paces(s){
 const vd=vdotOf(10000,s.pb10k);
 return {vd,ef:345,es:375,thr:280,thr2:285,int:255,int2:270,mp:Math.floor(s.target*60/42.195),pred:predictSec(vd,42195),predHM:predictSec(vd,21097.5)};
}

/* ================= Marathonplan Zürich 2027 (Julians Plan, feste Daten) =================
   3 Läufe pro Woche: Di Intervalle · Do Z2 oder Tempo/MP · Sa Long Run. Intervalle, Tempo und MP: je 2 km ein- und auslaufen in Z2. */
const KIND={locker:{t:'Zone-2-Lauf',p:2,hard:false},intervall:{t:'Intervalle',p:3,hard:true},tempo:{t:'Tempolauf',p:3,hard:true},mp:{t:'Marathontempo',p:3,hard:true},longRun:{t:'Long Run',p:4,hard:true},test:{t:'Test / Rennen',p:4,hard:true},erholung:{t:'Erholungslauf',p:1,hard:false},wettkampf:{t:'Marathon',p:5,hard:true}};
const RUN=(kind,dist,details,opt)=>({type:'run',kind,km:dist,details,opt:!!opt});
const GYM=t=>({type:'gym',t}),REST={type:'rest'},HYROX={type:'hyrox'};
const prio=s=>s.type==='run'?(s.opt?0:KIND[s.kind].p):(s.type==='rest'?-1:9);
const wtr=(d,c)=>weeksBetween(d,c.race);
/* [Datum, Art, Wert] – I: [Wdh, Meter, Pace s/km, Pause m] · M/T: km im Tempo · Z: km Z2 (+Steigerungen) · L: km Long Run */
const PLAN_ROWS=[
 ['2027-01-02','L',14],
 ['2027-01-05','I',[8,400,255,200]],['2027-01-07','Z',8,4],['2027-01-09','L',16],
 ['2027-01-12','I',[6,800,260,400]],['2027-01-14','Z',10],['2027-01-16','L',18],
 ['2027-01-19','I',[5,1000,260,400]],['2027-01-21','M',6],['2027-01-23','L',20],
 ['2027-01-26','I',[6,400,255,200]],['2027-01-28','Z',8],['2027-01-30','L',15],
 ['2027-02-02','I',[4,1200,260,400]],['2027-02-04','Z',10],['2027-02-06','L',22],
 ['2027-02-09','I',[3,1600,265,600]],['2027-02-11','T',6],['2027-02-13','L',24],
 ['2027-02-16','I',[6,800,255,400]],['2027-02-18','Z',12],['2027-02-20','L',26,'last6'],
 ['2027-02-23','I',[5,1000,260,400]],['2027-02-25','Z',8],['2027-02-27','HM'],
 ['2027-03-02','I',[4,1600,265,600]],['2027-03-04','M',10],['2027-03-06','LOC'],
 ['2027-03-09','I',[3,2000,270,600]],['2027-03-11','Z',12],['2027-03-13','L',30,'mp18'],
 ['2027-03-16','I',[6,1000,255,400]],['2027-03-18','M',8],['2027-03-20','L',32,'food'],
 ['2027-03-23','I',[5,1200,260,400]],['2027-03-25','M',10],['2027-03-27','L',25,'last10'],
 ['2027-03-30','I',[5,1000,260,400]],['2027-04-01','M',6],['2027-04-03','L',18],
 ['2027-04-06','MI'],['2027-04-08','Z',6,4],['2027-04-10','Z20'],
 ['2027-04-11','RACE']];
const PLAN_WEEKS=[['2026-12-28','Start'],['2027-01-04','W1 · Basis'],['2027-01-11','W2'],['2027-01-18','W3'],['2027-01-25','W4 · Entlastung'],['2027-02-01','W5 · Aufbau'],['2027-02-08','W6'],['2027-02-15','W7'],['2027-02-22','W8 · Test'],['2027-03-01','W9 · Spezifisch'],['2027-03-08','W10'],['2027-03-15','W11 · Peak'],['2027-03-22','W12'],['2027-03-29','W13 · Taper'],['2027-04-05','W14 · Rennwoche']];
const PLAN_MAP={};PLAN_ROWS.forEach(r=>{PLAN_MAP[r[0]]=r;});
const PLAN_FIRST=PLAN_ROWS[0][0],PLAN_COUNT=PLAN_ROWS.filter(r=>r[1]!=='RACE').length;
const planWeek=d=>{const k=key(weekStart(d));const w=PLAN_WEEKS.find(x=>x[0]===k);return w?w[1]:'';};
const Z2='Zone 2, 5:45–6:15 /km – der Puls zählt, die Pace ist Richtwert.';
function planRun(row,c){
 const p=c.p,mp=mmss(p.mp),[,t,v,x]=row;
 if(t==='I'){const [n,m,pc,pa]=v,dist=`${m} m`,kmT=Math.round((4+n*m/1000+(n-1)*pa/1000)*10)/10;
  return RUN('intervall',kmT,`${n} × ${dist} @ ${mmss(pc)} · P ${pa} m — 2 km einlaufen in Z2, ${n} × ${dist} in ${mmss(pc)} /km, dazwischen ${pa} m locker traben, 2 km auslaufen. Bei Schienbein-Schmerzen auf der Finnenbahn oder als Z2-Lauf.`);}
 if(t==='M')return RUN('mp',v+4,`${v} km @ MP ${mp} — 2 km einlaufen, ${v} km im Marathontempo ${mp} /km, 2 km auslaufen.`);
 if(t==='T')return RUN('tempo',v+4,`${v} km Tempo · 4:40–4:45 — 2 km einlaufen, ${v} km in 4:40–4:45 /km, 2 km auslaufen.`);
 if(t==='Z')return RUN('locker',v,`${v} km Z2${x?` + ${x} Steigerungen`:''} — ${Z2}${x?` Am Schluss ${x} × 100 m Steigerungen.`:''}`);
 if(t==='Z20')return RUN('locker',3.5,`20 min Z2 + 3 Steigerungen — Vorbelastung vor dem Rennen: 20 min ganz locker, dann 3 × 100 m Steigerungen.`);
 if(t==='MI')return RUN('mp',7.8,`3 × 1 km @ MP ${mp} · P 400 m — 2 km einlaufen, 3 × 1 km im Marathontempo ${mp} /km mit 400 m Trabpause, 2 km auslaufen.`);
 if(t==='HM')return RUN('test',21.1,`HM-Test · Ziel ≤ 1:41 — Halbmarathon auf Zeit, Ziel 1:41 oder schneller (4:47 /km). Ein- und auslaufen locker. ≤ 1:41 → 3:30 realistisch, ab 1:43 → Ziel 3:35–3:40 (MP 5:05–5:10).`);
 if(t==='LOC')return RUN('test',28,`Locarno HM · Pacer < 2:00 — Run The Sun: 4 km einlaufen, Halbmarathon als Pacer unter 2:00, 3 km auslaufen = 28 km.`);
 if(t==='RACE')return RUN('wettkampf',42.2,`${c.raceName} · Ziel ${hm(c.target)} — Pace ${mp} /km, Halbmarathon bei ca. ${hm(c.target/2)}. Viel Erfolg!`);
 if(t==='L'){const extra=x==='last6'?['26 km, letzte 6 km @ MP',`Erst Z2, die letzten 6 km im Marathontempo ${mp} /km.`]:x==='mp18'?['30 km, km 18–28 @ MP',`Erst Z2, von km 18 bis 28 im Marathontempo ${mp} /km, dann auslaufen.`]:x==='last10'?['25 km, letzte 10 km @ MP',`Erst Z2, die letzten 10 km im Marathontempo ${mp} /km.`]:x==='food'?['32 km · Verpflegung testen',`${Z2} Gels und Getränke wie am Renntag testen.`]:[`${v} km · Zone 2`,Z2];
  return RUN('longRun',v,`${extra[0]} — ${extra[1]}`);}
 return REST;
}
/* ================= Wochenplan, Tauschen, Verschieben, Hyrox ================= */
function basePlan(d,c){
 const i=dayIdx(d),D=c.days,row=PLAN_MAP[key(d)];
 if(row)return planRun(row,c);
 if(i===D.A)return GYM('A'); if(i===D.B)return GYM('B');
 return REST;
}
const effective=(d,c,ov)=>ov[key(d)]||basePlan(d,c);
const weekDates=d=>{const s=weekStart(d);return [0,1,2,3,4,5,6].map(i=>addDays(s,i));};
const laterDays=d=>weekDates(d).filter(x=>x>sod(d));
function makeDraft(c,ov){const merged=Object.assign({},ov),updates={};return {get:d=>effective(d,c,merged),set:(d,s)=>{merged[key(d)]=s;updates[key(d)]=s;},updates};}
const runName=r=>(r.opt?'Optionaler ':'')+KIND[r.kind].t;
const KSHORT={locker:'Zone 2',intervall:'Intervall',tempo:'Tempo',mp:'MP',longRun:'Long Run',test:'Test',erholung:'Erholung',wettkampf:'Marathon'};
function brief(r){
 const d=r.details||'';let m;
 {const i=d.indexOf(' — ');if(i>=0){let b=d.slice(0,i);const j=b.lastIndexOf('. ');if(j>=0)b=b.slice(j+2);return b;}}
 if(r.kind==='wettkampf')return 'Rennen · Pace '+((/Pace (\d+:\d\d)/.exec(d)||[])[1]||'');
 if((m=/darin (\d+) × (\d+) km im Marathontempo/.exec(d)))return `locker + ${m[1]} × ${m[2]} km MP`;
 if((m=/(\d+) × 800 m in (\d+:\d\d)/.exec(d)))return `${m[1]} × 800 m · ${m[2]}`;
 if((m=/(\d+) × (\d+) km im Marathontempo (\d+:\d\d)/.exec(d)))return `${m[1]} × ${m[2]} km MP · ${m[3]}`;
 if((m=/(\d+) km (?:gleichmässig )?im Schwellentempo (\d+:\d\d)/.exec(d)))return `${m[1]} km Schwelle · ${m[2]}`;
 if((m=/Statt Intervallen: 2 km einlaufen, (\d+) km/.exec(d)))return `${m[1]} km Schwelle`;
 if((m=/letzten? (\d+) km im Marathontempo/.exec(d)))return `${r.kind==='longRun'?'lang':'locker'}, letzte ${m[1]} km MP`;
 if(r.kind==='longRun'&&/Taper/.test(d))return 'lang · Taper';
 if((m=/(\d+) km im Marathontempo (\d+:\d\d)/.exec(d)))return `${m[1]} km MP · ${m[2]}`;
 if(/Entlastungswoche/.test(d))return 'Entlastung · locker';
 if(/Steigerungen/.test(d))return 'locker + Steigerungen';
 if(r.kind==='erholung')return 'sehr locker';
 if(r.kind==='longRun')return 'lang · Zone 2';
 return 'locker · Zone 2';
}
/* Regeln für einen verdrängten Lauf:
   1. nächster spätere Tag dieser Woche, der frei ist oder einen weniger wichtigen Lauf hat
      (Marathon > Long Run > Intervalle/Tempo > locker > Erholung > optional); Gym- und Hyrox-Tage bleiben
   2. eine harte Einheit nie direkt nach Hyrox oder einem harten Lauf und nie am Tag vor dem Long Run
   3. ein verdrängter Lauf rutscht nach denselben Regeln weiter
   4. findet eine harte Einheit keinen Platz, kommt sie als lockerer Lauf; sonst fällt sie diese Woche weg */
const hardDay=s=>!!s&&((s.type==='run'&&!s.opt&&KIND[s.kind].hard)||s.type==='hyrox');
function moveRun(r,d,dr,depth){
 depth=depth||0;
 const days=laterDays(d),quality=KIND[r.kind].hard&&r.kind!=='longRun'&&r.kind!=='wettkampf';
 const fits=(x,rr)=>{const cur=dr.get(x);return cur.type==='rest'||(cur.type==='run'&&prio(cur)<prio(rr));};
 const okHard=x=>{const n=dr.get(addDays(x,1));return !hardDay(dr.get(addDays(x,-1)))&&!(n.type==='run'&&n.kind==='longRun');};
 const place=(x,rr,why)=>{
  const cur=dr.get(x);dr.set(x,rr);
  let m=`${runName(r)} → ${WDL[dayIdx(x)]}${why?` (${why})`:''}.`;
  if(cur.type==='run'){if(!cur.opt&&depth<4)m+='\n'+moveRun(cur,x,dr,depth+1);else m+=`\n${runName(cur)} am ${WDL[dayIdx(x)]} entfällt.`;}
  return m;
 };
 for(const x of days){if(quality&&!okHard(x))continue;if(fits(x,r))return place(x,r);}
 if(quality){const easy=RUN('locker',Math.max(5,Math.round(r.km*0.8)),`Statt ${KIND[r.kind].t}: locker, Puls Zone 2.`);for(const x of days)if(fits(x,easy))return place(x,easy,'nur locker – diese Woche passt keine harte Einheit mehr');}
 return `${runName(r)} fällt diese Woche weg – kein passender Tag mehr frei.`;
}
function moveGym(t,d,dr){
 for(const x of laterDays(d))if(dr.get(x).type==='rest'){dr.set(x,GYM(t));return `Training ${t} → ${WDL[dayIdx(x)]}.`;}
 for(const x of laterDays(d)){const cur=dr.get(x);if(cur.type==='run'&&cur.opt){dr.set(x,GYM(t));return `Training ${t} → ${WDL[dayIdx(x)]} (statt optionalem Lauf).`;}}
 return `Training ${t} hat diese Woche keinen freien Tag mehr. Tipp: nach einem lockeren Lauf am selben Tag machen.`;
}
function displace(orig,d,dr){
 if(orig.type==='run')return moveRun(orig,d,dr);
 if(orig.type==='gym')return moveGym(orig.t,d,dr);
 return '';
}
function planHyrox(d,c,ov){const dr=makeDraft(c,ov),orig=dr.get(d);dr.set(d,HYROX);const m=[`${WDL[dayIdx(d)]}: Hyrox.`,displace(orig,d,dr)].filter(Boolean);return {updates:dr.updates,msg:m.join('\n')};}
function gymInstead(d,t,c,ov){
 const dr=makeDraft(c,ov),orig=dr.get(d),notes=[`${WDL[dayIdx(d)]}: Training ${t}.`];
 dr.set(d,GYM(t));
 for(const x of laterDays(d)){const s=dr.get(x);if(s.type==='gym'&&s.t===t){dr.set(x,REST);notes.push(`${WDL[dayIdx(x)]}: Training ${t} entfällt (ist jetzt am ${WDL[dayIdx(d)]}).`);break;}}
 if(orig.type==='run')notes.push(moveRun(orig,d,dr));
 return {updates:dr.updates,msg:notes.join('\n')};
}
function moveLater(d,c,ov){
 const dr=makeDraft(c,ov),orig=dr.get(d);
 if(orig.type==='rest')return {updates:{},msg:'An diesem Tag ist sowieso Ruhetag.'};
 if(orig.type==='hyrox'){dr.set(d,REST);return {updates:dr.updates,msg:'Hyrox entfernt.'};}
 dr.set(d,REST);
 return {updates:dr.updates,msg:displace(orig,d,dr)};
}
function swapDays(a,b,c,ov){
 const dr=makeDraft(c,ov),sa=dr.get(a),sb=dr.get(b);
 dr.set(a,sb);dr.set(b,sa);
 const nm=s=>s.type==='run'?runName(s):(s.type==='gym'?`Training ${s.t}`:(s.type==='hyrox'?'Hyrox':'Ruhetag'));
 return {updates:dr.updates,msg:`${nm(sa)} → ${WDL[dayIdx(b)]}${sb.type!=='rest'?`, ${nm(sb)} → ${WDL[dayIdx(a)]}`:''}.`};
}
const suggestedTpl=done=>!done.has('A')?'A':(!done.has('B')?'B':'C');

/* ================= Erholung: Garmin-Werte und Bereitschaft =================
   S_Schlaf = clamp((h − 4) ÷ 4, 0, 1) · 100
   S_HRV    = clamp(50 + 250 · (HRV − HRV̄₇) ÷ HRV̄₇, 0, 100)   (−20 % → 0, +20 % → 100)
   Abzug    = max(0, Ruhepuls − Ruhepuls̄₇ − 3) · 4
   mit HRV:  R = 0,45·BB + 0,30·S_Schlaf + 0,25·S_HRV − Abzug
   ohne HRV: R = 0,60·BB + 0,40·S_Schlaf − Abzug
   x̄₇ = Mittel der 7 Tage davor (mindestens 3 Werte) */
const sleepScore=h=>Math.min(Math.max((h-4)/4,0),1)*100;
function baseline(field,dk){
 const d=parseKey(dk),vals=[];
 for(let i=1;i<=7;i++){const e=state.readiness[key(addDays(d,-i))];if(e&&e[field]>0)vals.push(e[field]);}
 return vals.length>=3?vals.reduce((a,b)=>a+b,0)/vals.length:null;
}
function readiness(e,dk){
 if(!e)return null;
 const sS=sleepScore(e.sleep),hb=baseline('hrv',dk),rb=baseline('rhr',dk);
 const sH=e.hrv>0&&hb?Math.min(Math.max(50+250*(e.hrv-hb)/hb,0),100):null;
 const pen=e.rhr>0&&rb?Math.max(0,e.rhr-rb-3)*4:0;
 const R=Math.max(0,Math.min(100,(sH!=null?0.45*e.bb+0.30*sS+0.25*sH:0.6*e.bb+0.4*sS)-pen));
 const lv=(R<35||e.sleep<4.5)?'rot':(R<60?'gelb':(R>=80?'top':'gruen'));
 return {R,lv,sS,sH,hb,rb,pen};
}
const LEVEL={rot:{t:'Rot',d:'Erholung zuerst',c:'var(--bad)'},gelb:{t:'Gelb',d:'etwas zurücknehmen',c:'var(--warn)'},gruen:{t:'Grün',d:'wie geplant',c:'var(--good)'},top:{t:'Top',d:'voll erholt',c:'var(--top)'}};
const half=v=>Math.round(v*2)/2;
function shinRecent(){const lim=key(addDays(new Date(),-10));return state.runs.filter(r=>r.day>=lim&&r.shin>=3).sort((a,b)=>a.day<b.day?1:-1)[0]||null;}
function adapt(s,rd,shin){
 const out={s,note:null,changed:false};
 if(s.type==='run'&&s.kind==='intervall'&&shin){out.s=RUN('locker',s.km,`${s.km} km Z2 statt Intervalle — Schienbein schonen: locker in Zone 2 – oder die Intervalle auf der Finnenbahn.`,s.opt);out.note=`Schienbein meldete am ${fmtDM(parseKey(shin.day))} ${shin.shin}/10 – heute keine schnellen Intervalle.`;out.changed=true;s=out.s;}
 if(!rd){if(!out.note)out.note='Noch kein Check-in heute – der Plan gilt ohne Anpassung.';return out;}
 const lv=rd.lv,add=n=>{out.note=out.note?out.note+' '+n:n;};
 if(s.type==='rest')return out;
 if(s.type==='gym'){if(lv==='rot'){add('Wenig Erholung: pro Übung 1 Satz weniger, alles mit 2 Wdh. Reserve.');out.changed=true;}else if(lv==='gelb')add('Grundübungen mit 2 Wdh. Reserve, der Rest normal.');return out;}
 if(s.type==='hyrox'){if(lv==='rot'){add('Wenig Erholung: Hyrox locker angehen oder auslassen.');out.changed=true;}return out;}
 if(s.kind==='wettkampf'){add('Renntag – viel Erfolg!');return out;}
 const hard=KIND[s.kind].hard;
 if(lv==='rot'){
  if(hard){const d=s.kind==='longRun'?half(s.km*0.6):Math.min(half(s.km*0.6),8);out.s=RUN('locker',d,`Statt ${KIND[s.kind].t}: nur locker, Puls Zone 2, kein Tempo.`,s.opt);add('Schlechte Erholung: harte Einheit in lockeren Lauf umgewandelt.');}
  else{out.s=RUN('erholung',half(s.km*0.6),'Sehr locker – oder heute ganz pausieren.',s.opt);add('Schlechte Erholung: Lauf gekürzt.');}
  out.changed=true;return out;
 }
 if(lv==='gelb'){
  if(hard){out.s=RUN(s.kind,half(s.km*0.85),s.kind==='longRun'?'Long Run um 15 % gekürzt, durchgehend locker.':'Ein Drittel weniger Wiederholungen. '+s.details,s.opt);add('Mittlere Erholung: Umfang um 15 % reduziert.');out.changed=true;}
  else add('Locker bleiben, Puls Zone 2.');
  return out;
 }
 if(lv==='top'){
  let det=s.details;
  if(s.kind==='locker'||s.kind==='erholung')det+=' Extra möglich: 4 × 100 m Steigerungen.';

  out.s=RUN(s.kind,s.km,det,s.opt);add('Top erholt – Plan wie vorgesehen, Extras optional.');
 }
 return out;
}

/* ================= Progression und Volumen ================= */
function lastSets(exId){
 let best=null;
 for(const ses of state.sessions){if(ses.sets.some(x=>x.ex===exId)&&(!best||ses.ts>best.ts))best=ses;}
 return best?best.sets.filter(x=>x.ex===exId).sort((a,b)=>a.n-b.n):[];
}
function suggest(item,last){
 if(!last.length)return null;
 const e=EX[item.ex],ws=last.map(x=>x.w),top=e.assisted?Math.min(...ws):Math.max(...ws);
 const hit=last.length>=item.sets&&last.every(x=>x.r>=item.rmax);
 if(e.bw)return hit?{w:top,t:'Alle Sätze geschafft – langsamer ausführen oder Füsse weiter weg.',up:true}:{w:top,t:'Ziel: mehr Wiederholungen.',up:false};
 if(hit){if(e.assisted){const w=Math.max(0,top-e.inc);return {w,t:`Gegengewicht auf ${kg(w)} senken.`,up:true};}const w=top+e.inc;return {w,t:`Gewicht auf ${kg(w)} erhöhen.`,up:true};}
 return {w:top,t:`${kg(top)} halten, Ziel: mehr Wiederholungen.`,up:false};
}
const summary=sets=>sets.length&&sets.every(x=>x.w===sets[0].w)?`${kg(sets[0].w)} × ${sets.map(x=>x.r).join(', ')}`:sets.map(x=>`${kg(x.w)} × ${x.r}`).join(', ');
const e1rm=(w,r)=>w*(1+r/30);
function muscleSets(sets){const v={};MID.forEach(m=>v[m]=0);sets.forEach(x=>{if(!EX[x.ex])return;const m=musclesOf(x.ex);m.p.forEach(k=>{if(k in v)v[k]+=1;});m.s.forEach(k=>{if(k in v)v[k]+=0.5;});});return v;}
function volume(since){return muscleSets([].concat(...state.sessions.filter(s=>s.ts>=since).map(s=>s.sets)));}
function planTargets(){const v={};MID.forEach(m=>v[m]=0);['A','B'].forEach(t=>tpl(t).items.forEach(it=>{const m=musclesOf(it.ex);m.p.forEach(k=>{if(k in v)v[k]+=it.sets;});m.s.forEach(k=>{if(k in v)v[k]+=it.sets*0.5;});}));return v;}

/* ================= Speicher: verschlüsselt =================
   Ein zufälliger Datenschlüssel (256 Bit) verschlüsselt alle Daten mit AES-GCM.
   Dieser Datenschlüssel liegt nur «eingepackt» im Speicher:
   – mit einem Schlüssel aus deinem Passwort (PBKDF2-SHA256, 600'000 Runden)
   – optional mit einem Schlüssel aus Face ID (Passkey, WebAuthn-PRF + HKDF-SHA256) */
const PLAIN='trainingsplan.data',STORE='trainingsplan.v3',OLD2='trainingsplan.v2',OLD1='trainingsplan.v1',FAILS='trainingsplan.fails',ITER=600000;
const te=new TextEncoder(),td=new TextDecoder();
const AAD={pw:te.encode('tp|pw|v3'),pk:te.encode('tp|pk|v3'),data:te.encode('tp|data|v3')};
let state=null,demo=false,dek=null,dekRaw=null,rec=null,storageOK=true,saveT=null,hiddenAt=0,authBusy=false,realState=null;
function toB64(u8){let s='';for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s);}
function fromB64(s){const b=atob(String(s)),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u;}
const clampIter=n=>Math.min(Math.max(parseInt(n,10)||ITER,100000),5000000);
async function kekFromPw(pw,salt,iter){const base=await crypto.subtle.importKey('raw',te.encode(String(pw).normalize('NFC')),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:iter,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);}
async function kekFromPrf(out,salt){const base=await crypto.subtle.importKey('raw',out,'HKDF',false,['deriveKey']);return crypto.subtle.deriveKey({name:'HKDF',hash:'SHA-256',salt,info:te.encode('trainingsplan dek wrap v3')},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);}
async function wrapKey(kek,raw,ad){const iv=rand(12);const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:ad},kek,raw);return {iv:toB64(iv),ct:toB64(new Uint8Array(ct))};}
async function unwrapKey(kek,w,ad){return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:fromB64(w.iv),additionalData:ad},kek,fromB64(w.ct)));}
const importDek=raw=>crypto.subtle.importKey('raw',raw,{name:'AES-GCM'},false,['encrypt','decrypt']);
async function sealData(obj){const iv=rand(12);const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:AAD.data},dek,te.encode(JSON.stringify(obj)));return {iv:toB64(iv),ct:toB64(new Uint8Array(ct))};}
async function openData(k,d){const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:fromB64(d.iv),additionalData:AAD.data},k,fromB64(d.ct));return JSON.parse(td.decode(pt));}
function readRaw(k){try{const r=localStorage.getItem(k);return r?JSON.parse(r):null;}catch(e){storageOK=false;return null;}}
const readRec=()=>{const r=readRaw(STORE);if(r&&r.v===3&&r.pw&&r.data)return r;const o=readRaw(OLD2);return o&&o.v===2?o:null;};
async function flush(){
 clearTimeout(saveT);saveT=null;
 if(demo||!state)return;
 try{localStorage.setItem(PLAIN,JSON.stringify(state));storageOK=true;}catch(e){storageOK=false;}
}
function save(){if(demo)return;clearTimeout(saveT);saveT=setTimeout(flush,300);}
/* Alte verschlüsselte Daten einmalig übernehmen, danach nur noch normal speichern */
async function finishMigration(){
 dek=null;if(dekRaw)dekRaw.fill(0);dekRaw=null;rec=null;await flush();
 if(storageOK)try{[STORE,OLD2,OLD1,FAILS].forEach(k=>localStorage.removeItem(k));}catch(e){}
}
async function newRecord(pw){
 dekRaw=rand(32);dek=await importDek(dekRaw);const salt=rand(16);
 rec={app:'trainingsplan',v:3,pw:Object.assign({kdf:'PBKDF2-SHA256',iter:ITER,salt:toB64(salt)},await wrapKey(await kekFromPw(pw,salt,ITER),dekRaw,AAD.pw)),pk:null,data:null};
}
async function openV2(b,pw){
 const it=clampIter(b.iter),k=await kekFromPw(pw,fromB64(b.salt),it);
 const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:fromB64(b.iv),additionalData:te.encode(`trainingsplan|2|${it}|${b.salt}`)},k,fromB64(b.ct));
 return JSON.parse(td.decode(pt));
}
async function unlockWithPw(pw){
 const r=readRec();if(!r)throw new Error('empty');
 if(r.v===2){const obj=await openV2(r,pw);await newRecord(pw);return {obj,migrated:true};}
 const raw=await unwrapKey(await kekFromPw(pw,fromB64(r.pw.salt),clampIter(r.pw.iter)),r.pw,AAD.pw);
 const k=await importDek(raw),obj=await openData(k,r.data);
 dekRaw=raw;dek=k;rec=r;return {obj,migrated:false};
}
const pkAvailable=()=>!!(window.PublicKeyCredential&&navigator.credentials&&window.isSecureContext);
async function prfGet(idB64,saltB64){
 authBusy=true;
 try{
  const a=await navigator.credentials.get({publicKey:{challenge:rand(32),rpId:location.hostname,allowCredentials:[{type:'public-key',id:fromB64(idB64)}],userVerification:'required',timeout:60000,extensions:{prf:{eval:{first:fromB64(saltB64)}}}}});
  const x=a.getClientExtensionResults(),out=x&&x.prf&&x.prf.results&&x.prf.results.first;
  if(!out)throw new Error('noprf');return new Uint8Array(out);
 }finally{setTimeout(()=>{authBusy=false;},1500);}
}
async function enrollFaceId(){
 authBusy=true;
 try{
  const salt=rand(32);
  const cred=await navigator.credentials.create({publicKey:{rp:{name:'Trainingsplan',id:location.hostname},user:{id:rand(16),name:'trainingsplan',displayName:'Trainingsplan'},challenge:rand(32),pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',residentKey:'preferred',userVerification:'required'},timeout:60000,extensions:{prf:{eval:{first:salt}}}}});
  const x=cred.getClientExtensionResults(),id=toB64(new Uint8Array(cred.rawId));
  if(x&&x.prf&&x.prf.enabled===false)throw new Error('noprf');
  let out=x&&x.prf&&x.prf.results&&x.prf.results.first;
  out=out?new Uint8Array(out):await prfGet(id,toB64(salt));
  rec.pk=Object.assign({id,salt:toB64(salt)},await wrapKey(await kekFromPrf(out,salt),dekRaw,AAD.pk));
  await flush();
 }finally{setTimeout(()=>{authBusy=false;},1500);}
}
async function unlockWithFaceId(){
 const r=readRec();if(!r||r.v!==3||!r.pk)throw new Error('nopk');
 const out=await prfGet(r.pk.id,r.pk.salt);
 const raw=await unwrapKey(await kekFromPrf(out,fromB64(r.pk.salt)),r.pk,AAD.pk);
 const k=await importDek(raw),obj=await openData(k,r.data);
 dekRaw=raw;dek=k;rec=r;return obj;
}
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});}catch(e){}

/* ================= Datenprüfung (alles aus Speicher oder Backup) ================= */
const DRE=/^\d{4}-\d{2}-\d{2}$/,TIDS=['A','B','C'];
const cs=(v,max)=>typeof v==='string'?v.slice(0,max):'';
const cn=(v,lo,hi,def)=>{const x=Number(v);return Number.isFinite(x)?Math.min(hi,Math.max(lo,x)):def;};
const okObj=o=>o&&typeof o==='object'&&!Array.isArray(o);
const DEFAULT_DAYS={A:0,B:2,Q:1,E:3,L:5,X:-1};const GYM_DAYS=[0,2,4,6];
const fresh=()=>({settings:{race:'2027-04-11',raceName:'Zürich Marathon',target:210,pb10k:2741,startLong:16,planStart:key(weekStart(new Date())),days:Object.assign({},DEFAULT_DAYS),gLast:0,gSeen:0,gKey:'',planV:2,startW:{}},sessions:[],runs:[],readiness:{},overrides:{},active:null,customEx:[],exMuscles:{},exNotes:{}});
function cleanDays(d){
 const out=Object.assign({},DEFAULT_DAYS);if(!okObj(d))return out;
 const a=Math.round(cn(d.A,0,6,0)),b=Math.round(cn(d.B,0,6,2));
 out.A=GYM_DAYS.includes(a)?a:0;out.B=GYM_DAYS.includes(b)&&b!==out.A?b:GYM_DAYS.find(x=>x!==out.A&&x!==4)||2;
 return out;
}
function cleanSession(x){
 if(!okObj(x))return null;
 if(x.type==='rest')return REST;
 if(x.type==='hyrox')return HYROX;
 if(x.type==='gym'&&TIDS.includes(x.t))return GYM(x.t);
 if(x.type==='run'&&KIND[x.kind])return RUN(x.kind,cn(x.km,0,100,0),cs(x.details,400),!!x.opt);
 return null;
}
function cleanActive(a){
 if(!okObj(a)||!TIDS.includes(a.t)||!Array.isArray(a.rows))return null;
 let items=Array.isArray(a.items)?a.items.slice(0,40).filter(x=>okObj(x)&&EX[x.ex]).map(x=>({label:cs(x.label,4)||'?',ex:x.ex,sets:Math.round(cn(x.sets,1,20,3)),rmin:Math.round(cn(x.rmin,1,100,8)),rmax:Math.round(cn(x.rmax,1,100,12))})):[];
 if(!items.length)items=tpl(a.t).items.map(i=>Object.assign({},i));
 return {t:a.t,ts:cn(a.ts,0,4e12,Date.now()),rest:cn(a.rest,0,4e12,0),restLen:cn(a.restLen,0,600,0),beeped:!!a.beeped,view:a.view==='ex'?'ex':'list',cur:Math.round(cn(a.cur,0,items.length-1,0)),paused:cn(a.paused,0,4e12,0),pauseMs:cn(a.pauseMs,0,864e5,0),items,
  rows:a.rows.slice(0,400).filter(r=>okObj(r)&&EX[r.ex]).map(r=>({label:cs(r.label,4),ex:r.ex,n:Math.round(cn(r.n,1,30,1)),w:cs(String(r.w==null?'':r.w),10),r:cs(String(r.r==null?'':r.r),5),hint:cs(String(r.hint==null?'':r.hint),12),done:!!r.done}))};
}
function sanitize(o){
 const f=fresh();if(!okObj(o))return f;
 const s=okObj(o.settings)?o.settings:{};
 const sw={};if(okObj(s.startW))Object.keys(s.startW).forEach(k=>{if(EX[k])sw[k]=cn(s.startW[k],0,500,0);});
 f.settings={race:DRE.test(s.race)?s.race:f.settings.race,raceName:cs(s.raceName,60)||f.settings.raceName,target:Math.round(cn(s.target,150,330,210)),pb10k:Math.round(cn(s.pb10k,1800,5400,2741)),startLong:Math.round(cn(s.startLong,8,30,16)),planStart:DRE.test(s.planStart)?s.planStart:f.settings.planStart,days:cleanDays(s.days),gLast:cn(s.gLast,0,4e12,0),gSeen:cn(s.gSeen,0,4e12,0),gKey:/^[A-Za-z0-9_-]{43}$/.test(s.gKey||'')?s.gKey:'',planV:2,packKey:cs(s.packKey,100),startW:sw};
 const cleanM=(a,max)=>Array.isArray(a)?[...new Set(a.filter(x=>MID.includes(x)))].slice(0,max||16):[];
 const seen=new Set();
 f.customEx=(Array.isArray(o.customEx)?o.customEx:[]).slice(0,200).filter(c=>okObj(c)&&/^c[a-z0-9]{1,20}$/.test(c.id)&&!seen.has(c.id)&&seen.add(c.id)&&cs(c.name,60).trim()).map(c=>({id:c.id,name:cs(c.name,60).trim(),code:cs(c.code,60),p:cleanM(c.p,1),s:cleanM(c.s),inc:cn(c.inc,0,20,2.5),c:!!c.c,hidden:!!c.hidden})).filter(c=>c.p.length);
 registerCustom(f.customEx);
 if(okObj(o.exMuscles))Object.keys(o.exMuscles).slice(0,500).forEach(k=>{const v=o.exMuscles[k];if(EX[k]&&okObj(v)){const p=cleanM(v.p,4),q=cleanM(v.s).filter(x=>!p.includes(x));if(p.length)f.exMuscles[k]={p,s:q};}});
 if(okObj(o.exNotes))Object.keys(o.exNotes).slice(0,500).forEach(k=>{if(EX[k]&&typeof o.exNotes[k]==='string'&&o.exNotes[k].trim())f.exNotes[k]=cs(o.exNotes[k],200);});
 let i=0;const id=(v,p)=>cs(v,40).replace(/[^\w-]/g,'')||(p+Date.now()+'_'+(i++));
 f.sessions=(Array.isArray(o.sessions)?o.sessions:[]).slice(0,5000).filter(x=>okObj(x)&&TIDS.includes(x.t)).map(x=>({id:id(x.id,'s'),ts:cn(x.ts,0,4e12,Date.now()),t:x.t,dur:Math.round(cn(x.dur,0,86400,0)),sets:(Array.isArray(x.sets)?x.sets:[]).slice(0,300).filter(y=>okObj(y)&&EX[y.ex]).map(y=>({ex:y.ex,n:Math.round(cn(y.n,1,20,1)),w:cn(y.w,0,1000,0),r:Math.round(cn(y.r,0,500,0))}))}));
 f.runs=(Array.isArray(o.runs)?o.runs:[]).slice(0,5000).filter(x=>okObj(x)&&DRE.test(x.day)&&KIND[x.kind]).map(x=>({id:id(x.id,'r'),day:x.day,kind:x.kind,km:cn(x.km,0,500,0),min:cn(x.min,0,6000,0),shin:Math.round(cn(x.shin,0,10,0)),note:cs(x.note,300),ts:cn(x.ts,0,4e12,0),gid:cs(String(x.gid==null?'':x.gid),24).replace(/\D/g,''),hr:Math.round(cn(x.hr,0,250,0))}));
 if(okObj(o.readiness))Object.keys(o.readiness).slice(0,5000).forEach(k=>{const r=o.readiness[k];if(DRE.test(k)&&okObj(r))f.readiness[k]={sleep:cn(r.sleep,0,14,7),bb:Math.round(cn(r.bb,0,100,60)),hrv:Math.round(cn(r.hrv,0,250,0)),rhr:Math.round(cn(r.rhr,0,150,0)),vo2:cn(r.vo2,0,90,0),src:cs(r.src,20)};});
 if(s.planV===2&&okObj(o.overrides))Object.keys(o.overrides).slice(0,5000).forEach(k=>{const v=cleanSession(o.overrides[k]);if(DRE.test(k)&&v)f.overrides[k]=v;});
 f.active=cleanActive(o.active);
 return f;
}
const isEmpty=s=>!s.sessions.length&&!s.runs.length&&!Object.keys(s.readiness).length&&!s.active;
const ctx=()=>{const s=state.settings;return {race:parseKey(s.race),raceName:s.raceName,target:s.target,startLong:s.startLong,planStart:parseKey(s.planStart),days:s.days,p:paces(s),shin:!!shinRecent()};};

/* ================= Beispieldaten (nur Ansicht, nie gespeichert) ================= */
function demoState(){
 const s=fresh(),now=new Date(),ws=weekStart(now);
 s.settings.planStart=key(addDays(ws,-14));
 const c={race:parseKey(s.settings.race),raceName:s.settings.raceName,target:210,startLong:16,planStart:parseKey(s.settings.planStart),days:s.settings.days,p:paces(s.settings),shin:false};
 const base={schraegbank_lh:55,latzug_breit:60,rudermaschine:55,kabel_kreuz:15,seitheben_kabel:7.5,bayesian:10,trizeps_ueberkopf:20,waden_sitzend:40,tibialis:0,bank_lh:65,klimmzug_unterst:25,kh_schraeg:22,tbar:40,seitenhebemaschine:30,curl_schraeg:12,trizeps_seil:22.5,waden_stehend:60};
 [-2,-1].forEach((wk,wi)=>{
  const mon=addDays(ws,wk*7);
  [['A',0],['B',3]].forEach(([t,off])=>{
   const d=addDays(mon,off),sets=[];
   tpl(t).items.forEach(item=>{const e=EX[item.ex];const w=e.bw?0:(e.assisted?base[item.ex]-wi*e.inc:base[item.ex]+wi*e.inc);for(let n=1;n<=item.sets;n++)sets.push({ex:item.ex,n,w,r:Math.max(item.rmin,item.rmax-n+wi)});});
   s.sessions.push({id:'demo'+t+wk,ts:new Date(d.getFullYear(),d.getMonth(),d.getDate(),18,10).getTime(),t,dur:(tpl(t).min-3)*60,sets});
  });
  [1,2,5].forEach(i=>{const d=addDays(mon,i),p=basePlan(d,c);if(p.type==='run')s.runs.push({id:'demoR'+wk+i,day:key(d),kind:p.kind,km:p.km,min:Math.round(p.km*(p.kind==='intervall'||p.kind==='tempo'?5.0:5.8)),shin:p.kind==='intervall'?2:0,note:i===5&&wk===-1?'Schienbein ruhig, gutes Gefühl.':'',ts:d.getTime()});});
 });
 const hrv=[58,61,57,63,60,55,59,62,60,57,64,61,58,52],rhr=[48,47,49,47,48,50,48,47,47,49,46,47,48,51],sl=[7.4,7.8,6.9,7.6,8.1,6.5,7.2,7.7,7.9,7,8.2,7.5,7.1,6],bb=[72,80,64,78,85,58,70,76,82,66,88,74,69,48];
 for(let i=13;i>=0;i--)s.readiness[key(addDays(now,-i))]={sleep:sl[13-i],bb:bb[13-i],hrv:hrv[13-i],rhr:rhr[13-i],vo2:i%7===0?49:0,src:'beispiel'};
 return s;
}

/* ================= Gemeinsame Bausteine ================= */
const sessionsOn=d=>state.sessions.filter(x=>key(new Date(x.ts))===key(d));
const runsOn=d=>state.runs.filter(x=>x.day===key(d));
const isDone=(s,d)=>s.type==='gym'?(()=>{const a=weekStart(d).getTime(),b=a+7*DAY;return state.sessions.some(x=>x.t===s.t&&x.ts>=a&&x.ts<b);})():(s.type==='run'?runsOn(d).length>0:false);
function info(s){
 if(s.type==='gym'){const t=tpl(s.t);return {cls:'gym',dot:'k-gym',icon:I.dumbbell,kicker:'Gym',title:t.title,big:'',details:t.focus,chips:[`${t.items.length} Übungen`,`ca. ${t.min} min`]};}
 if(s.type==='run')return {cls:'run',dot:s.opt?'k-opt':'k-run',icon:s.kind==='wettkampf'?I.flag:I.track,kicker:s.kind==='wettkampf'?'Renntag':(s.opt?'Laufen · optional':'Laufen'),title:KIND[s.kind].t,big:num(s.km),details:s.details,chips:[]};
 if(s.type==='hyrox')return {cls:'hyrox',dot:'k-hyrox',icon:I.fire,kicker:'Hyrox',title:'Hyrox mit Kollegen',big:'',details:'Zählt als harte Einheit für die Beine.',chips:[]};
 return {cls:'rest',dot:'k-rest',icon:I.bed,kicker:'Ruhetag',title:'Erholung',big:'',details:'Optional: Training C (Arme und Schultern).',chips:[]};
}
const shortName=s=>s.type==='gym'?`Training ${s.t}`:(s.type==='run'?`${runName(s)} · ${km(s.km)}`:(s.type==='hyrox'?'Hyrox':'Ruhetag'));
function ring(rd){
 const sc=rd?rd.R:0,C=2*Math.PI*40,off=C*(1-sc/100);
 return `<svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" class="rbg"/><circle cx="50" cy="50" r="40" class="rfg" transform="rotate(-90 50 50)" style="stroke:${rd?LEVEL[rd.lv].c:'var(--fill)'};stroke-dasharray:${C.toFixed(1)};stroke-dashoffset:${off.toFixed(1)}"/><text x="50" y="60" text-anchor="middle" class="rnum">${rd?Math.round(sc):'–'}</text></svg>`;
}
function spark(vals){
 const pts=vals.map((v,i)=>({v,i})).filter(p=>p.v>0);
 if(pts.length<2)return '<svg viewBox="0 0 100 24" aria-hidden="true"></svg>';
 const lo=Math.min(...pts.map(p=>p.v)),hi=Math.max(...pts.map(p=>p.v)),rg=hi-lo||1,n=vals.length-1;
 const d=pts.map((p,j)=>`${j?'L':'M'}${(p.i/n*100).toFixed(1)} ${(hi===lo?12:21-(p.v-lo)/rg*18).toFixed(1)}`).join(' ');
 return `<svg viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true"><path class="spark" d="${d}"/></svg>`;
}
function series(field,days,end){const e=end||new Date(),out=[];for(let i=days-1;i>=0;i--){const r=state.readiness[key(addDays(e,-i))];out.push(r&&r[field]>0?r[field]:0);}return out;}
function lastVal(field){const ks=Object.keys(state.readiness).sort().reverse();for(const k of ks){const v=state.readiness[k][field];if(v>0)return {v,k};}return null;}
const banner=()=>(demo?`<div class="demo"><span>Beispieldaten – hier wird nichts gespeichert.</span><button class="lnk" data-act="clearDemo">Zu meinen Daten</button></div>`:'')+(storageOK?'':`<div class="demo"><span>Speichern ist in dieser Ansicht nicht möglich – öffne die App von deinem Homescreen.</span></div>`);

/* ================= Ansicht: Heute ================= */
function runChips(r,p){
 const easy=(p.ef+p.es)/2,out=[];
 if(['locker','erholung','longRun'].includes(r.kind)){out.push(`Z2 ${mmss(p.ef)}–${mmss(p.es)} /km`);out.push(`≈ ${hm(r.km*easy/60)}`);}
 if(r.kind==='intervall')out.push(`Intervalle ${mmss(p.int)}–${mmss(p.int2)} /km`);
 if(r.kind==='tempo')out.push(`Tempo ${mmss(p.thr)}–${mmss(p.thr2)} /km`);
 if(r.kind==='mp')out.push(`MP ${mmss(p.mp)} /km`);
 if(r.kind!=='locker'&&r.kind!=='longRun'&&r.kind!=='erholung'&&r.kind!=='wettkampf'&&r.kind!=='test')out.push('2 km ein / 2 km aus');
 if(r.kind==='wettkampf')out.push(`Pace ${mmss(p.mp)} /km`);
 return out;
}
let selDay=null;
function vToday(){
 const c=ctx(),today=sod(new Date()),tk=key(today),planned=effective(today,c,state.overrides),e=state.readiness[tk],rd=readiness(e,tk),ad=adapt(planned,rd,shinRecent()),f=info(ad.s);
 let acts='';
 if(isDone(planned,today))acts=`<span class="donechip">${I.check} Erledigt</span><button class="btn sec" data-act="dayMenu" data-k="${tk}">${I.edit} Ändern</button>`;
 else if(planned.type==='gym')acts=`<button class="btn pri" data-act="start" data-t="${planned.t}">${I.play} Starten</button><button class="btn sec" data-act="dayMenu" data-k="${tk}">${I.edit} Ändern</button>`;
 else if(planned.type==='run')acts=`<button class="btn pri" data-act="logRun" data-k="${tk}">${I.pen} Eintragen</button><button class="btn sec" data-act="dayMenu" data-k="${tk}">${I.edit} Ändern</button>`;
 else if(planned.type==='hyrox')acts=`<button class="btn sec" data-act="dayMenu" data-k="${tk}">${I.edit} Ändern</button>`;
 else acts=sessionsOn(today).some(x=>x.t==='C')?`<span class="donechip">${I.check} Training C erledigt</span>`:`<button class="btn pri" data-act="start" data-t="C">${I.plus} Training C</button><button class="btn sec" data-act="dayMenu" data-k="${tk}">${I.edit} Ändern</button>`;
 const chips=(ad.s.type==='run'?runChips(ad.s,c.p):f.chips).map(x=>`<span class="chip">${esc(x)}</span>`).join('');
 const hero=`<section class="hero ${f.cls}${ad.s.type==='run'?' kh-'+ad.s.kind:''}"><div class="hk">${f.icon}<span>${esc(f.kicker)}</span></div><div class="hrow"><h2>${esc(f.title)}</h2>${f.big?`<div class="hbig num">${f.big}<small>km</small></div>`:''}</div>${ad.s.type==='run'?`<p class="hbrief">${esc(brief(ad.s))}</p><details class="hdet"><summary>Ablauf</summary><p>${esc(f.details)}</p></details>`:`<p>${esc(f.details)}</p>`}${chips?`<div class="chips">${chips}</div>`:''}${ad.note?`<p class="note">${esc(ad.note)}</p>`:''}<div class="acts">${acts}</div></section>`;
 const tile=(label,val,unit,field,fmt,extra)=>{const sv=series(field,7);return `<div class="tile"><span>${label}</span><b class="num">${val}${unit?`<small>${unit}</small>`:''}</b><em>${extra||'&nbsp;'}</em>${spark(sv)}</div>`;};
 const dev=(v,b)=>v>0&&b?`${v>=b?'↑':'↓'} Ø ${Math.round(b)}`:'Ø fehlt';
 const vo2=lastVal('vo2');
 const tiles=`<div class="tiles">${tile('Body Battery',e?e.bb:'–','','bb')}${tile('Schlaf',e?hrs(e.sleep):'–',e?'h':'','sleep')}${tile('HRV',e&&e.hrv?e.hrv:'–',e&&e.hrv?'ms':'','hrv',null,e&&e.hrv?dev(e.hrv,rd.hb):'')}${tile('Ruhepuls',e&&e.rhr?e.rhr:'–',e&&e.rhr?'bpm':'','rhr',null,e&&e.rhr?dev(e.rhr,rd.rb):'')}${tile('VO₂max',vo2?num(vo2.v):'–','','vo2',null,vo2?'am '+fmtDM(parseKey(vo2.k)):'')}<div class="tile"><span>Bereitschaft</span><b class="num">${rd?Math.round(rd.R):'–'}</b><em>${rd?LEVEL[rd.lv].t:'kein Check-in'}</em>${spark([6,5,4,3,2,1,0].map(i=>{const k=key(addDays(today,-i)),x=state.readiness[k];const r=readiness(x,k);return r?r.R:0;}))}</div></div>`;
 const recov=`<section class="card"><div class="chead"><h3>Erholung</h3><button class="lnk" data-act="checkin">${e?'Werte ändern':'Check-in'}</button></div>${(!state.settings.gKey&&(!e||e.src!=='garmin'))?`<button class="btn accent full gbtn" data-act="garminPaste">${I.check} Garmin-Daten übernehmen</button>`:''}<div class="rec">${ring(rd)}<div>${rd?`<div class="lvl" style="color:${LEVEL[rd.lv].c}">${LEVEL[rd.lv].t} – ${LEVEL[rd.lv].d}</div><p class="mut sm" style="margin:4px 0 0">${e.src==='garmin'?'Von Garmin':'Von Hand eingetragen'}${rd.sH!=null?' · mit HRV':''}${rd.pen?` · Ruhepuls erhöht (−${Math.round(rd.pen)})`:''}</p>`:`<div class="lvl">Noch kein Check-in</div><p class="mut sm" style="margin:4px 0 0">Garmin-Werte übernehmen oder von Hand eintragen.</p>`}</div></div>${tiles}</section>`;
 if(!selDay||weekStart(parseKey(selDay)).getTime()!==weekStart(today).getTime())selDay=tk;
 const SHORT={locker:'Z2',intervall:'Interv.',tempo:'Tempo',mp:'MP',longRun:'Long',test:'Test',erholung:'Erhol.',wettkampf:'Rennen'};
 let wkKm=0;
 const days=weekDates(today).map(d=>{const s=effective(d,c,state.overrides),k=key(d),dn=isDone(s,d);if(s.type==='run'&&!s.opt)wkKm+=s.km;
  const tag=s.type==='gym'?`<b>Gym</b><small>${s.t}</small>`:(s.type==='run'?`<b>${s.opt?'opt.':SHORT[s.kind]}</b><small>${num(s.km)} km</small>`:(s.type==='hyrox'?'<b>Hyrox</b>':'<b>Frei</b>'));
  const cls=s.type==='gym'?'t-gym':(s.type==='run'?(s.opt?'t-opt kc-'+s.kind:'t-run kc-'+s.kind):(s.type==='hyrox'?'t-hyx':'t-rest'));
  return `<button class="dayb ${k===tk?'today':''} ${k===selDay?'sel':''} ${d<today?'past':''}" data-act="selDay" data-k="${k}" aria-label="${WDL[dayIdx(d)]}: ${esc(shortName(s))}${dn?', erledigt':''}"><span class="wl">${WD[dayIdx(d)]}</span><span class="dn num">${d.getDate()}</span><span class="dtag ${cls} ${dn?'dn-ok':''}">${dn?`<i class="okm">${I.check}</i>`:''}${tag}</span></button>`;}).join('');
 const sd=parseKey(selDay),ss=effective(sd,c,state.overrides),moved=!!state.overrides[selDay];
 const detail=`<div class="seld"><div><b>${WDL[dayIdx(sd)]} · ${esc(shortName(ss))}</b><small>${esc(ss.type==='run'?brief(ss):info(ss).details)}</small>${isDone(ss,sd)?`<span class="badge">${I.check} erledigt</span>`:(moved?`<span class="badge moved">${I.swap} geändert</span>`:'')}</div>${sd>=today?`<button class="btn line" data-act="dayMenu" data-k="${selDay}">Ändern</button>`:''}</div>`;
 return hero+recov+`<section class="card"><div class="chead"><h3>Diese Woche</h3><span class="mut sm num">${num(Math.round(wkKm*10)/10)} km Laufen</span></div><div class="strip">${days}</div>${detail}</section>`;
}

/* ================= Ansicht: Gym ================= */
function exRow(item){
 const e=EX[item.ex],last=lastSets(item.ex),sg=suggest(item,last),sw=state.settings.startW[item.ex],note=state.exNotes[item.ex];
 return `<li><div class="exh"><button class="thumbb sm" data-act="exInfo" data-ex="${item.ex}" aria-label="Anleitung: ${esc(e.name)}">${anim(item.ex,'still')}</button><div><span class="lbl">${item.label}</span><button class="exn" data-act="exInfo" data-ex="${item.ex}">${esc(e.name)}</button><div class="mut sm">${item.sets} × ${item.rmin}–${item.rmax}${e.code?' · '+esc(e.code):''}</div>${note?`<div class="sm notel">${esc(note)}</div>`:''}</div></div>${last.length?`<div class="sm">Zuletzt: ${e.bw?last.map(x=>x.r).join(', ')+' Wdh.':summary(last)}</div>`:(e.bw?'':`<label class="swrow" for="sw-${item.ex}-${item.label}"><span>${e.assisted?'Start-Gegengewicht':'Startgewicht'}</span><input id="sw-${item.ex}-${item.label}" data-sw="${item.ex}" inputmode="decimal" value="${sw!=null?num(sw):''}" placeholder="–"><span class="mut">kg</span></label>`)}${sg?`<p class="sg ${sg.up?'up':''}">${esc(sg.t)}</p>`:''}</li>`;
}
function vGym(){
 const ws=weekStart(new Date()).getTime(),done=new Set(state.sessions.filter(s=>s.ts>=ws).map(s=>s.t));
 const cards=TEMPLATES.map(t=>{const last=state.sessions.filter(s=>s.t===t.id).sort((a,b)=>b.ts-a.ts)[0],act=state.active&&state.active.t===t.id;
  const strip=t.items.map(it=>{const e=EX[it.ex];return `<button class="exs" data-act="exInfo" data-ex="${it.ex}" aria-label="${esc(e.name)}"><span class="exsimg">${anim(it.ex,'thumb')}${devb(it.ex)}</span><small>${esc(e.name)}</small></button>`;}).join('');
  return `<section class="tcard2"><div class="tch"><span class="tag${t.optional?' opt':''}">${t.id}</span><div class="tct"><h3>${t.title}${t.optional?' <span class="pill">optional</span>':''}</h3><p>${esc(t.focus)} · ${t.items.length} Übungen · ${t.min} min</p></div>${done.has(t.id)?`<span class="okchip">${I.check} diese Woche</span>`:(last?`<span class="mut sm nowrap">${fmtShort(new Date(last.ts))}</span>`:'')}</div><div class="exstrip">${strip}</div><button class="btn accent full" data-act="start" data-t="${t.id}">${I.play} ${act?'Training fortsetzen':'Training starten'}</button></section>`;}).join('');
 const hist=state.sessions.slice().sort((a,b)=>b.ts-a.ts).slice(0,8);
 const h=hist.length?`<ul class="list">${hist.map(s=>`<li><button class="row" data-act="showSession" data-id="${esc(s.id)}"><span><b>Training ${esc(s.t)}</b><small>${s.sets.length} Sätze · ${Math.round(s.dur/60)} min</small></span><span class="mut">${fmtShort(new Date(s.ts))} ${I.chev}</span></button></li>`).join('')}</ul>`:'<p class="empty">Noch keine Trainings.</p>';
 const lock=PACK||packBusy?'':`<section class="card packc"><h3>${I.lock||''} Deine update-Bilder</h3><p class="sm mut">${state.settings.packKey&&packErr?esc(packErr)+'. ':''}Sie sind verschlüsselt. Schlüssel einmal eingeben, dann erscheinen sie überall.</p><label class="field" for="gym-pack"><span>Bilder-Schlüssel</span><input type="password" id="gym-pack" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Schlüssel einfügen"></label></section>`;
 return lock+cards+`<section class="card"><div class="chead"><h3>Verlauf</h3><span class="mut sm">${state.sessions.length} Trainings</span></div>${h}</section><div class="grid2 gbtns"><button class="btn line" data-act="browse">Alle Übungen</button><button class="btn line" data-act="newEx" data-mode="browse">${I.plus} Eigene Übung</button></div>`;
}

/* ================= Ansicht: Laufen ================= */
function weekBlock(ws,c,title){
 const items=weekDates(ws).map(d=>({d,s:effective(d,c,state.overrides)})).filter(x=>x.s.type==='run'||x.s.type==='hyrox');
 const tot=items.reduce((a,x)=>a+(x.s.type==='run'&&!x.s.opt?x.s.km:0),0),today=sod(new Date());
 if(!items.length)return `<div class="wkhead"><h3>${title}</h3></div><p class="mut sm">${key(ws)<PLAN_FIRST?'Keine Läufe geplant – dein Marathonplan startet am Sa 2. Jan mit 14 km.':'Keine Läufe geplant.'}</p>`;
 return `<div class="wkhead"><h3>${title}</h3><span class="num">${km(tot)}</span></div><ul class="rlist">${items.map(x=>{const r=x.s,k=key(x.d),can=x.d>=today,hy=r.type==='hyrox',kc=hy?'hyrox':r.kind,done=isDone(r,x.d),tag=can?'button':'div';
  return `<li><${tag} class="rrow kc-${kc}${r.opt?' opt':''}${done?' done':''}"${can?` data-act="dayMenu" data-k="${k}"`:''}><span class="rday"><b>${WD[dayIdx(x.d)]}</b><small>${fmtDM(x.d)}</small></span><span class="rmid"><span class="rpill">${hy?'Hyrox':(r.opt?'Optional':KSHORT[r.kind])}</span><small>${hy?'harte Einheit':esc(brief(r))}${state.overrides[k]?' · geändert':''}</small></span><span class="rkm num">${hy?'':num(r.km)}${hy?'':'<small>km</small>'}${done?`<i class="rok">${I.check}</i>`:''}</span></${tag}></li>`;}).join('')}</ul>`;
}
function vRun(){
 const c=ctx(),p=c.p,today=sod(new Date()),days=Math.round((sod(c.race)-today)/DAY),thisW=weekStart(today);
 const weeks=PLAN_WEEKS.map(w=>parseKey(w[0]));
 const lk=w=>Math.max(0,...weekDates(w).map(d=>{const r=PLAN_MAP[key(d)];if(!r)return 0;const x=planRun(r,c);return ['longRun','test','wettkampf'].includes(x.kind)?x.km:0;}));
 const peakK=Math.max(...weeks.slice(0,-1).map(lk));
 const cols=weeks.map(w=>{const L=lk(w),now=key(w)===key(thisW),race=key(w)===PLAN_WEEKS[PLAN_WEEKS.length-1][0],h=Math.max(4,Math.min(L,42.2)/42.2*100).toFixed(1),lab=race?'42':(now||L===peakK?String(Math.round(L)):'');
  return `<div class="col ${now?'now':''} ${race?'fin':''} ${/Entlastung|Taper/.test(planWeek(w))?'rec':''}"><div class="bar" style="height:${h}%"></div>${lab?`<span class="v num" style="bottom:calc(${h}% + 2px)">${lab}</span>`:''}</div>`;}).join('');
 const stairs=`<section class="card"><h3>Long Run bis zum Rennen</h3><div class="stairs" style="grid-template-columns:repeat(${weeks.length},minmax(0,1fr))">${cols}</div><div class="axis"><span>${fmtDM(parseKey(PLAN_FIRST))}</span><span>${esc(c.raceName)} ${fmtDM(c.race)}</span></div></section>`;
 const doneN=PLAN_ROWS.filter(r=>r[1]!=='RACE'&&r[0]<=key(today)).filter(r=>{const d=parseKey(r[0]),x=effective(d,c,state.overrides);return x.type==='run'&&isDone(x,d);}).length;
 const rest=weeks.filter(w=>w>addDays(thisW,7));
 const wt=w=>{const n=planWeek(w);return n?`${n} · ab ${fmtDM(w)}`:`Ab ${fmtDM(w)}`;};
 const recent=state.runs.slice().sort((a,b)=>b.day<a.day?-1:(b.day>a.day?1:b.ts-a.ts)).slice(0,10);
 const gap=(c.target*60-p.pred)/p.pred*100;
 const predTxt=`Prognose <span class="num pb">${hm(p.pred/60)}</span> · ${gap<-3?'Ziel ambitioniert':(gap>3?'Ziel vorsichtig':'Ziel passt')}`;
 return `<section class="race"><div class="rtop"><div class="big num">${Math.max(0,days)}</div><div><b>${days>=0?'Tage bis zum':'Vorbei:'} ${esc(c.raceName)}</b><p>${fmtLong(c.race)} ${c.race.getFullYear()} · Ziel ${hm(c.target)}</p></div></div><div class="pred"><span>${predTxt}</span><span class="pdone">Erledigt <span class="num pb">${doneN}/${PLAN_COUNT}</span></span></div></section>
<div class="paces"><div class="pc kc-mp"><span>MP</span><b class="num">${mmss(p.mp)}</b></div><div class="pc kc-locker"><span>Zone 2</span><b class="num">${mmss(p.ef)}–${mmss(p.es)}</b></div><div class="pc kc-tempo"><span>Tempo</span><b class="num">${mmss(p.thr)}–${mmss(p.thr2)}</b></div><div class="pc kc-intervall"><span>Intervalle</span><b class="num">${mmss(p.int)}–${mmss(p.int2)}</b></div></div>
${stairs}
<button class="btn pri full" data-act="logRun">${I.pen} Lauf eintragen</button>
<section class="card">${weekBlock(thisW,c,planWeek(thisW)?'Diese Woche · '+planWeek(thisW):'Diese Woche')}<div class="klegend"><span class="kc-intervall">Intervall</span><span class="kc-tempo">Tempo</span><span class="kc-mp">MP</span><span class="kc-locker">Zone 2</span><span class="kc-longRun">Long Run</span><span class="kc-test">Test/Rennen</span></div></section>
<section class="card">${weekBlock(addDays(thisW,7),c,planWeek(addDays(thisW,7))?'Nächste Woche · '+planWeek(addDays(thisW,7)):'Nächste Woche')}${rest.length?`<details><summary>Alle Wochen bis zum Rennen</summary>${rest.map(w=>`<div style="margin-top:14px">${weekBlock(w,c,wt(w))}</div>`).join('')}</details>`:''}</section>
<section class="card"><h3>Letzte Läufe</h3>${recent.length?`<ul class="runs">${recent.map(r=>`<li><div class="rlog"><b>${WD[dayIdx(parseKey(r.day))]}</b><div>${esc(KIND[r.kind].t)} · ${fmtDM(parseKey(r.day))}<small>${r.min?`${Math.round(r.min)} min · ${mmss(Math.round(r.min*60/r.km))} /km`:'ohne Zeit'}${r.shin?` · Schienbein ${r.shin}/10`:''}${r.note?' · '+esc(r.note):''}</small></div><span class="k num">${km(r.km)}<button class="del" data-act="delRun" data-id="${esc(r.id)}" aria-label="Lauf löschen">${I.x}</button></span></div></li>`).join('')}</ul>`:'<p class="empty">Noch keine Läufe eingetragen.</p>'}</section>
<details class="card"><summary>Regeln aus deinem Plan</summary><div class="formula"><p><b>Tempi:</b> Intervalle 4:15–4:30, Tempo 4:40–4:45, MP = Zielzeit ÷ 42,195 km = ${mmss(p.mp)}, Zone 2 und Long Run 5:45–6:15 /km. Zone 2 = Garmin-Pulszone 2, Plaudertempo – der Puls zählt.</p><p><b>Intervalle, Tempo und MP:</b> je 2 km ein- und auslaufen in Z2 (in den Kilometern eingerechnet).</p><p><b>Schienbein schonen:</b> Wadenheben und Fussheber im Gym. Meldest du nach einem Lauf 3/10 oder mehr, werden Intervalle 10 Tage lang zu Z2-Läufen – oder du machst sie auf der Finnenbahn.</p><p><b>Einheit verschoben?</b> Nie zwei harte Tage am Stück. Im Zweifel die Einheit als Z2-Lauf machen.</p><p><b>HM-Test 27.2.:</b> ≤ 1:41 → 3:30 realistisch. Ab 1:43 → Ziel 3:35–3:40, MP 5:05–5:10 /km.</p><p><b>Prognose:</b> aus der 10-km-Bestzeit nach Daniels (VDOT ${num(Math.round(p.vd*10)/10)}).</p></div></details>`;
}

/* ================= Ansicht: Statistik ================= */
let statsEx='',progRO=null;
/* Körperkarte: Muskelformen aus react-body-highlighter (MIT-Lizenz, Copyright (c) 2020 GV79) */
/* 3D-Körper: gerenderte Figur (MakeHuman, CC0) + Muskelkarte; Färbung im Canvas */
let B3=null;
function b3load(){
 if(B3)return B3;
 const ld=src=>new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=no;im.src=src;});
 const data=im=>{const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d');x.drawImage(im,0,0);return x.getImageData(0,0,c.width,c.height);};
 B3=Promise.all(['front','back'].map(v=>Promise.all([ld(`img/body-${v}.webp`),ld(`img/body-${v}-m.png`)]).then(([b,m])=>{const bd=data(b),md=data(m),L=new Uint8Array(bd.width*bd.height);for(let i=0;i<L.length;i++)L[i]=Math.round(md.data[i*4]/15);return {v,w:bd.width,h:bd.height,base:bd.data,L};}))).then(a=>({front:a[0],back:a[1]})).catch(e=>{B3=null;throw e;});
 return B3;
}
const B3C={};
function b3ramp(r){const S=[[251,146,60],[220,38,38],[127,29,29]],t=Math.min(Math.max(r,0),1)*2,i=Math.min(Math.floor(t),1),f=t-i;return S[i].map((c,k)=>c+(S[i+1][k]-c)*f);}
function b3paint(A,R){
 const {w,h,base,L}=A,out=new Uint8ClampedArray(base),col=R.map(r=>r>0?b3ramp(r):null);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const p=y*w+x,q=p*4;if(base[q+3]<8)continue;const l=L[p],c=l?col[l-1]:null;
  let edge=false,act=false;
  for(const d of [1,-1,w,-w]){const n=p+d;if(n<0||n>=L.length)continue;if(L[n]!==l&&base[n*4+3]>8){edge=true;if(c||(L[n]&&col[L[n]-1]))act=true;}}
  if(c){const k=Math.min(1.45,Math.pow((base[q]/255)/0.55,1.15));for(let j=0;j<3;j++)out[q+j]=base[q+j]*0.3+c[j]*k*0.7;}
  if(edge){if(act&&c){for(let j=0;j<3;j++)out[q+j]=c[j]*0.55+255*0.45;}else{for(let j=0;j<3;j++)out[q+j]=out[q+j]*0.45+255*0.55;}}}
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;cv.getContext('2d').putImageData(new ImageData(out,w,h),0,0);return cv;
}
function paintBodies(root){
 const list=[...(root||document).querySelectorAll('.b3d canvas:not([data-done])')];if(!list.length)return;
 b3load().then(D=>{for(const cv of list){const key=cv.parentNode.dataset.r,v=cv.dataset.v,A=D[v];if(!A)continue;
  const ck=v+'|'+key;if(!B3C[ck]){B3C[ck]=b3paint(A,key.split(',').map(n=>+n/100));const ks=Object.keys(B3C);if(ks.length>12)delete B3C[ks[0]];}
  cv.width=A.w;cv.height=A.h;cv.getContext('2d').drawImage(B3C[ck],0,0);cv.dataset.done='1';}}).catch(()=>{});
}
function bodyMap(v,ratio){
 const r=MID.map(id=>Math.round(Math.min(Math.max(ratio(id)||0,0),1)*100)).join(',');
 return `<div class="b3d" data-r="${r}" role="img" aria-label="Körper vorne und hinten, trainierte Muskeln farbig"><canvas data-v="front"></canvas><canvas data-v="back"></canvas><span>vorne</span><span>hinten</span><div class="b3g"><span>wenig</span><i></i><span>viel</span></div></div>`;
}
function progressPoints(id){
 const e=EX[id];if(!e)return [];
 return state.sessions.filter(s=>s.sets.some(x=>x.ex===id)).sort((a,b)=>a.ts-b.ts).map(s=>{const xs=s.sets.filter(x=>x.ex===id);return {ts:s.ts,v:e.assisted?Math.min(...xs.map(x=>x.w)):Math.max(...xs.map(x=>e1rm(x.w,x.r)))};});
}
function vStats(){
 const ws=weekStart(new Date()),v=volume(Date.now()-7*DAY);
 const tg=planTargets();
 const rows=MUSCLES.filter(m=>tg[m.id]>0||v[m.id]>0).map(m=>{const T=tg[m.id],mx=Math.max(T*1.5,v[m.id],1);return `<div class="mr"><span>${esc(m.name)}</span><div class="tr"><i style="width:${(v[m.id]/mx*100).toFixed(1)}%"></i>${T?`<b style="left:${(T/mx*100).toFixed(1)}%"></b>`:''}</div><em class="num">${num(v[m.id])}${T?' / '+num(T):''}</em></div>`;}).join('');
 const wk=[];for(let i=7;i>=0;i--){const s=addDays(ws,-7*i),e=addDays(s,7);wk.push({s,k:state.runs.filter(r=>{const d=parseKey(r.day);return d>=s&&d<e;}).reduce((a,r)=>a+r.km,0)});}
 const mk=Math.max(10,...wk.map(x=>x.k));
 const kms=wk.map(x=>{const h=(x.k/mk*100).toFixed(1);return `<div class="col"><div class="bar" style="height:${h}%"></div>${x.k?`<span class="v num" style="bottom:calc(${h}% + 2px)">${num(Math.round(x.k))}</span>`:''}</div>`;}).join('');
 const logged=Object.keys(EX).filter(id=>state.sessions.some(s=>s.sets.some(x=>x.ex===id)));
 if(!logged.includes(statsEx))statsEx=logged[0]||'';
 const pts=progressPoints(statsEx),thisWeek=state.sessions.filter(s=>s.ts>=ws.getTime()).length;
 const tr=(label,field,unit,fmt)=>{const s=series(field,28),vals=s.filter(x=>x>0),last=vals.length?vals[vals.length-1]:0,avg=vals.length?vals.reduce((a,b)=>a+b,0)/vals.length:0;return `<div class="tile"><span>${label}</span><b class="num">${last?fmt(last):'–'}${last&&unit?`<small>${unit}</small>`:''}</b><em>${vals.length?`Ø 28 T. ${fmt(avg)}`:'noch keine Werte'}</em>${spark(s)}</div>`;};
 const n1=x=>num(Math.round(x)),n2=x=>hrs(x);
 return `<section class="card"><h3>Muskeln der letzten 7 Tage</h3><p class="mut sm">Sätze pro Muskel: Hauptmuskel zählt 1, Hilfsmuskel 0,5. Strich = Plan aus A + B.</p><div class="body">${bodyMap(v,id=>tg[id]>0?v[id]/tg[id]:v[id]/4)}<div class="mrows">${rows}</div></div></section>
<section class="card"><h3>Erholung, letzte 28 Tage</h3><div class="trend">${tr('HRV','hrv','ms',n1)}${tr('Ruhepuls','rhr','bpm',n1)}${tr('Schlaf','sleep','h',n2)}${tr('Body Battery','bb','',n1)}${tr('VO₂max','vo2','',x=>num(Math.round(x*10)/10))}<div class="tile"><span>Gym diese Woche</span><b class="num">${thisWeek}</b><em>${state.sessions.length} insgesamt</em></div></div></section>
<section class="card"><h3>Laufumfang, letzte 8 Wochen</h3><div class="kms">${kms}</div><div class="kaxis">${wk.map((x,i)=>`<span>${i===7?'jetzt':(i%2===1?fmtDM(x.s):'')}</span>`).join('')}</div></section>
<section class="card"><h3>Kraftentwicklung</h3>${logged.length?`<label class="field" for="st-ex"><span>Übung</span><select id="st-ex">${logged.map(id=>`<option value="${id}" ${id===statsEx?'selected':''}>${esc(EX[id].name)}</option>`).join('')}</select></label><div class="fig"><svg id="prog" aria-label="Verlauf"></svg></div><p class="mut sm">${EX[statsEx]&&EX[statsEx].assisted?'Gegengewicht in kg – weniger ist besser.':'Geschätztes 1RM nach Epley: 1RM = Gewicht × (1 + Wdh. ÷ 30), bester Satz pro Training.'}${pts.length?` Aktuell: <b>${kg(Math.round(pts[pts.length-1].v*10)/10)}</b>.`:''}</p>`:'<p class="empty">Nach dem ersten Training erscheint hier dein Verlauf.</p>'}</section>`;
}
function drawProgress(){
 const s=$('#prog');if(progRO){progRO.disconnect();progRO=null;}if(!s)return;
 const pts=progressPoints(statsEx);
 const draw=()=>{
  const W=s.clientWidth,H=s.clientHeight;if(!W||!pts.length){s.innerHTML='';return;}
  const vals=pts.map(p=>p.v);let lo=Math.min(...vals),hi=Math.max(...vals);if(hi-lo<2){lo-=1;hi+=1;}
  const L=46,R=14,T=14,B=26,x=i=>pts.length===1?(L+(W-L-R)/2):L+i*(W-L-R)/(pts.length-1),y=v=>T+(hi-v)*(H-T-B)/(hi-lo);
  const path=pts.map((p,i)=>`${i?'L':'M'}${x(i).toFixed(1)} ${y(p.v).toFixed(1)}`).join(' ');
  s.innerHTML=`<line x1="${L}" x2="${W-R}" y1="${y(hi).toFixed(1)}" y2="${y(hi).toFixed(1)}" stroke="var(--line)"/><line x1="${L}" x2="${W-R}" y1="${y(lo).toFixed(1)}" y2="${y(lo).toFixed(1)}" stroke="var(--line)"/><text x="${L-6}" y="${(y(hi)+4).toFixed(1)}" text-anchor="end">${num(Math.round(hi))}</text><text x="${L-6}" y="${(y(lo)+4).toFixed(1)}" text-anchor="end">${num(Math.round(lo))}</text><path d="${path}" fill="none" stroke="var(--gym)" stroke-width="3" stroke-linejoin="round"/>${pts.map((p,i)=>`<circle cx="${x(i).toFixed(1)}" cy="${y(p.v).toFixed(1)}" r="4.5" fill="var(--gym)"/>`).join('')}<text x="${L}" y="${H-6}">${fmtDM(new Date(pts[0].ts))}</text>${pts.length>1?`<text x="${W-R}" y="${H-6}" text-anchor="end">${fmtDM(new Date(pts[pts.length-1].ts))}</text>`:''}`;
 };
 progRO=new ResizeObserver(draw);progRO.observe(s);
}

/* ================= Ansicht: Mehr ================= */
const ROLE_LABEL={A:'Gym A',B:'Gym B',Q:'Qualitätslauf',E:'Lockerer Lauf',L:'Long Run',X:'Optionaler Lauf'};
function vMore(){
 const s=state.settings,c=ctx(),standalone=(window.navigator.standalone===true)||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches);
 const roleSel=r=>`<label for="role-${r}"><span>${ROLE_LABEL[r]}</span><select id="role-${r}" data-role="${r}">${GYM_DAYS.map(i=>`<option value="${i}" ${s.days[r]===i?'selected':''}>${WDL[i]}</option>`).join('')}</select></label>`;
 return `<section class="card"><h3>Wochenrhythmus</h3><p class="mut sm">Läufe liegen fest nach deinem Marathonplan: Di, Do, Sa. Die Gym-Tage wählst du hier, einzelne Tage änderst du in der Wochenleiste.</p><div class="roles">${['A','B'].map(roleSel).join('')}</div></section>
<section class="card"><h3>Marathon</h3>
<label class="field" for="set-rname"><span>Rennen</span><input type="text" id="set-rname" value="${esc(s.raceName)}" maxlength="60"></label>
<label class="field" for="set-race"><span>Renntag</span><input type="date" id="set-race" value="${esc(s.race)}"></label>
<div class="step"><span>Zielzeit<br><b class="num">${hm(s.target)}</b></span><div class="btns"><button class="btn line" data-act="target" data-d="-5" aria-label="5 Minuten schneller">−5</button><button class="btn line" data-act="target" data-d="5" aria-label="5 Minuten langsamer">+5</button></div></div>
<label class="field" for="set-pb"><span>Bestzeit 10 km (mm:ss)</span><input type="text" id="set-pb" inputmode="numeric" value="${mmss(s.pb10k)}"></label>
<p class="mut sm">Daraus: VDOT ${num(Math.round(c.p.vd*10)/10)}, Prognose Marathon ${hm(c.p.pred/60)}.</p>
<p class="mut sm">Nach dem HM-Test am 27.2.: ≤ 1:41 → Ziel 3:30 lassen. Ab 1:43 → Ziel auf 3:35–3:40 stellen, das Marathontempo passt sich an.</p></section>
<section class="card"><h3>Datenschutz</h3><p class="sm">Deine Daten liegen nur auf diesem iPhone, im Speicher dieser App. Wer die Webseite öffnet, bekommt eine leere App. Geschützt sind sie durch die Sperre deines iPhones. Die App sendet nichts an fremde Server.</p></section>
<section class="card"><h3>Bilder von update Fitness</h3><div class="status ${PACK?'':'off'}"><i></i>${PACK?`${Object.keys(PACK).length} Übungen mit Bildern`:(packBusy?'wird geladen …':(s.packKey?esc(packErr||'nicht geladen'):'nicht eingerichtet'))}</div><p class="sm mut">Die Bilder liegen verschlüsselt im App-Ordner, damit sie auf GitHub nicht öffentlich sind. Mit dem Schlüssel entsperrst du sie auf diesem iPhone.</p>${s.packKey?`<div class="stack"><button class="btn line" data-act="delPack">Schlüssel entfernen</button></div>`:''}<label class="field" for="set-pack"><span>${s.packKey?'Neuen Schlüssel eintragen':'Schlüssel für das Bilderpaket'}</span><input type="password" id="set-pack" autocomplete="off" autocapitalize="off" spellcheck="false" value="" placeholder="Schlüssel einfügen"></label></section>
<section class="card"><h3>Garmin fēnix 8</h3><div class="status ${s.gLast?'':'off'}"><i></i>${s.gLast?'Garmin-Daten von '+fmtShort(new Date(s.gLast))+' '+new Date(s.gLast).toTimeString().slice(0,5):'Noch keine Garmin-Daten'}</div>${s.gKey?`<p class="sm">Automatisch: GitHub holt deine Daten jede Stunde, die App übernimmt sie beim Öffnen.</p><div class="stack"><button class="btn accent" data-act="gSyncNow">Jetzt aktualisieren</button><button class="btn line" data-act="gAuto">Schlüssel und Anleitung</button><button class="lnk" data-act="gOff">Automatik ausschalten</button></div>`:`<p class="sm">Am bequemsten: GitHub holt deine Garmin-Daten jede Stunde automatisch, verschlüsselt.</p><div class="stack"><button class="btn accent" data-act="gAuto">Automatik einrichten</button><button class="btn line" data-act="garminPaste">Von Kurzbefehl übernehmen</button><button class="lnk" data-act="garminHelp">Anleitung Kurzbefehl</button></div>`}</section>
<section class="card"><h3>So rechnet die Bereitschaft</h3><div class="formula"><p>S_Schlaf = clamp((h − 4) ÷ 4, 0, 1) × 100</p><p>S_HRV = clamp(50 + 250 × (HRV − Ø7) ÷ Ø7, 0, 100)</p><p>Abzug = max(0, Ruhepuls − Ø7 − 3) × 4</p><p>R = 0,45·BB + 0,30·S_Schlaf + 0,25·S_HRV − Abzug (ohne HRV: 0,6·BB + 0,4·S_Schlaf − Abzug)</p><p><b style="color:var(--bad)">Rot</b> &lt; 35 · <b style="color:var(--warn)">Gelb</b> &lt; 60 · <b style="color:var(--good)">Grün</b> &lt; 80 · <b style="color:var(--top)">Top</b> ab 80</p></div></section>
<section class="card"><h3>Daten sichern</h3><p class="mut sm">Das Backup enthält alle deine Daten im Klartext. Bewahre es privat auf, zum Beispiel in deinen Dateien auf dem iPhone.</p><div class="stack"><button class="btn line" data-act="copyBackup">Backup kopieren</button>${inViewer?'':'<button class="btn line" data-act="fileBackup">Backup als Datei</button>'}</div>
<label class="field" for="imp"><span>Backup wiederherstellen</span><textarea id="imp" placeholder="Backup hier einfügen" autocapitalize="off" spellcheck="false"></textarea></label><div class="stack"><button class="btn line" data-act="import">Wiederherstellen</button><button class="btn line" data-act="resetPlan">Alle Tagesänderungen zurücksetzen</button><button class="btn danger" data-act="wipe">Alle Daten löschen</button></div></section>
<section class="card"><h3>Als App installieren</h3><p class="sm">${standalone?'Läuft als App vom Homescreen.':'In Safari auf Teilen tippen, dann «Zum Home-Bildschirm». Daten nur in der Homescreen-App eintragen – sie hat einen eigenen Speicher.'}</p>${(!demo&&isEmpty(state))?`<button class="btn line full" data-act="showDemo">Beispieldaten ansehen</button>`:''}</section>`;
}

/* ================= Rahmen ================= */
const inViewer=/claude|anthropic/.test(location.hostname);
const TITLES={heute:'Heute',gym:'Gym',laufen:'Laufen',statistik:'Statistik',mehr:'Mehr'};
let tab='heute',backupCache='';
const view=$('#view'),sheet=$('#sheet'),modal=$('#modal'),toastEl=$('#toast'),gate=$('#gate');
function render(){
 if(!state)return;
 registerCustom(state.customEx);
 ensurePack();
 const today=new Date();
 $('#title').textContent=TITLES[tab];
 $('#subtitle').textContent=tab==='heute'?fmtLong(today):(tab==='gym'?'Training A, B und C':(tab==='laufen'?state.settings.raceName:(tab==='statistik'?'Muskeln, Erholung, Kilometer':'Plan, Garmin, Daten')));
 document.querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-current',b.dataset.tab===tab?'page':'false'));
 const fn={heute:vToday,gym:vGym,laufen:vRun,statistik:vStats,mehr:vMore}[tab];
 view.innerHTML=banner()+fn();paintBodies(view);
 if(tab==='statistik')drawProgress();
 backupCache='';
 if(tab==='mehr'&&!demo)backupCache=JSON.stringify({app:'trainingsplan',v:4,exported:new Date().toString(),state});
}
function go(t){tab=TITLES[t]?t:'heute';try{if(location.hash.slice(1)!==tab)history.replaceState(null,'','#'+tab);}catch(e){}render();window.scrollTo(0,0);}
let toastT=null;
function toast(msg){toastEl.textContent=msg;toastEl.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>{toastEl.hidden=true;},2600);}
let pending=null;
function showModal(html){modal.innerHTML=`<div class="mbox" role="dialog" aria-modal="true">${html}</div>`;modal.hidden=false;}
function closeModal(){modal.hidden=true;modal.innerHTML='';pending=null;}
function infoBox(title,text){showModal(`<h3>${esc(title)}</h3>${String(text).split('\n').map(l=>`<p>${esc(l)}</p>`).join('')}<div class="mact"><button class="btn pri" data-act="closeModal">OK</button></div>`);}
function confirmBox(title,text,ok,fn,danger){showModal(`<h3>${esc(title)}</h3><p>${esc(text)}</p><div class="mact"><button class="btn line" data-act="closeModal">Abbrechen</button><button class="btn ${danger?'danger':'pri'}" data-act="okModal">${esc(ok)}</button></div>`);pending=fn;}
function demoBlock(){confirmBox('Beispieldaten aktiv','Im Beispielmodus wird nichts gespeichert. Jetzt zu deinen eigenen Daten wechseln?','Zu meinen Daten',()=>A.clearDemo());}
function commit(fn){if(!state)return false;if(demo){demoBlock();return false;}fn();save();render();return true;}
function applyChange(ch){if(commit(()=>{Object.assign(state.overrides,ch.updates);}))infoBox('Plan angepasst',ch.msg);}

/* ================= Tag ändern ================= */
function dayMenu(k){
 const c=ctx(),d=parseKey(k),today=sod(new Date()),s=effective(d,c,state.overrides),f=info(s),ws=weekStart(d);
 const chips=weekDates(d).map(x=>{const xk=key(x),xs=effective(x,c,state.overrides);return `<button data-act="swapTo" data-a="${k}" data-b="${xk}" ${xk===k||x<today?'disabled':''} aria-label="Tauschen mit ${WDL[dayIdx(x)]}"><span>${WD[dayIdx(x)]}</span><small>${esc(xs.type==='gym'?xs.t:(xs.type==='run'?num(xs.km):(xs.type==='hyrox'?'HX':'–')))}</small></button>`;}).join('');
 const gymBtns=TEMPLATES.map(t=>`<button class="btn line" data-act="gymInstead" data-k="${k}" data-t="${t.id}">Gym ${t.id}</button>`).join('');
 const isToday=k===key(today);
 let top='';
 if(s.type==='run'&&d<=today)top=`<button class="btn pri" data-act="logRun" data-k="${k}">${I.pen} Lauf eintragen</button>`;
 if(s.type==='gym'&&isToday)top=`<button class="btn pri" data-act="start" data-t="${s.t}">${I.play} Training ${s.t} starten</button>`;
 showModal(`<h3>${WDL[dayIdx(d)]}, ${d.getDate()}. ${MON[d.getMonth()]}</h3><p class="mut">${esc(shortName(s))}${state.overrides[k]?' · geändert':''}</p>${top?`<div class="stack">${top}</div>`:''}
<div class="msec"><b>Tauschen mit</b><div class="daychips">${chips}</div></div>
<div class="msec"><b>Ersetzen</b><div class="stack"><button class="btn line" data-act="hyrox" data-k="${k}">${I.fire} Hyrox an diesem Tag</button><div class="grid3">${gymBtns}</div><button class="btn line" data-act="later" data-k="${k}">${I.next} Auf später verschieben</button><button class="btn line" data-act="skip" data-k="${k}">Ausfallen lassen</button>${state.overrides[k]?`<button class="btn line" data-act="resetDay" data-k="${k}">Wie geplant (zurücksetzen)</button>`:''}</div></div>
<p class="mut sm" style="margin-top:12px">Hyrox oder Gym schieben einen geplanten Lauf automatisch auf den nächsten passenden Tag dieser Woche. «Gym A/B/C» setzt das Training an diesen Tag.</p><div class="mact"><button class="btn line" data-act="closeModal">Schliessen</button></div>`);
}

/* ================= Training mitschreiben ================= */
let tickH=null,actx=null;
function unlockAudio(){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume();}catch(e){}}
function beep(){try{if(!actx)return;[0,0.3].forEach(t=>{const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=880;g.gain.value=0.12;o.connect(g);g.connect(actx.destination);o.start(actx.currentTime+t);o.stop(actx.currentTime+t+0.18);});}catch(e){}}
function buildRows(items){
 const rows=[];
 items.forEach(item=>{const last=lastSets(item.ex),sg=suggest(item,last),e=EX[item.ex],sw=state.settings.startW[item.ex];
  for(let n=1;n<=item.sets;n++){const ls=last.find(x=>x.n===n),w=sg?sg.w:(ls?ls.w:(sw!=null?sw:null));rows.push({label:item.label,ex:item.ex,n,w:w==null?(e.bw?'0':''):num(w),r:'',hint:ls?String(ls.r):`${item.rmin}–${item.rmax}`,done:false});}});
 return rows;
}
function startWorkout(t){
 if(state.active&&state.active.t!==t){confirmBox('Laufendes Training ersetzen?',`Training ${state.active.t} ist noch offen. Neu mit Training ${t} beginnen?`,'Neu beginnen',()=>{state.active=null;startWorkout(t);},true);return;}
 closeModal();
 if(!state.active){const items=tpl(t).items.map(i=>Object.assign({},i));state.active={t,ts:Date.now(),rest:0,restLen:0,beeped:true,view:'list',cur:0,paused:0,pauseMs:0,items,rows:buildRows(items)};save();}
 openLogger();
}
function openLogger(){sheet.hidden=false;document.body.classList.add('lock');drawLogger();clearInterval(tickH);tickH=setInterval(tick,1000);tick();}
function closeLogger(){clearInterval(tickH);tickH=null;sheet.hidden=true;sheet.innerHTML='';document.body.classList.remove('lock');}
function drawLogger(){
 const a=state.active;if(!a)return;
 if(a.view==='ex'&&a.items[a.cur])drawExercise();else drawOverview();
}
const elapsed=a=>{const now=Date.now();return Math.max(0,now-a.ts-(a.pauseMs||0)-(a.paused?now-a.paused:0));};
const clock=ms=>{const t=Math.floor(ms/1000),h=Math.floor(t/3600);return h?`${h}:${pad(Math.floor(t/60)%60)}:${pad(t%60)}`:`${pad(Math.floor(t/60))}:${pad(t%60)}`;};
const rowsOf=(a,item)=>a.rows.map((r,i)=>({r,i})).filter(o=>o.r.label===item.label);
const restFor=item=>/a$/.test(item.label)?0:(EX[item.ex]&&EX[item.ex].compound?120:75);
function loggerHead(left){
 const a=state.active;
 return `<header class="shead">${left}<button class="tpill num" data-act="pauseW" aria-label="${a.paused?'Training fortsetzen':'Training pausieren'}">${a.paused?I.play:'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>'}<span id="tclock">${clock(elapsed(a))}</span></button><button class="lnk" data-act="saveW">Fertig</button></header><div class="tbar off" id="tbar"></div>`;
}
function drawOverview(){
 const a=state.active,T=tpl(a.t);
 let doneAll=0,total=0;
 const li=a.items.map((item,ii)=>{const e=EX[item.ex];if(!e)return '';const rs=rowsOf(a,item),d=rs.filter(o=>o.r.done).length,ok=rs.length&&d===rs.length;doneAll+=d;total+=rs.length;
  return `<li class="${ok?'ok':''}"><button class="exli" data-act="openEx" data-ii="${ii}"><span class="exnum">${ok?I.check:esc(item.label)}</span><span class="pth">${thumbSrc(item.ex)?`<img src="${thumbSrc(item.ex)}" alt="" loading="lazy">`:(e.draw?DRAW[e.draw]:I.dumbbell)}</span><span class="exlt"><b>${esc(e.name)}</b><small>${devb(item.ex)}${d}/${rs.length} Sätze</small></span></button><button class="more" data-act="exMenu" data-ii="${ii}" aria-label="Optionen: ${esc(e.name)}">${I.more}</button></li>`;}).join('');
 sheet.innerHTML=loggerHead(`<button class="lnk" data-act="cancelW">Abbrechen</button>`)+`<div class="sbody"><div class="ovh"><h2>${esc(T.title)}</h2><span class="mut num">${doneAll}/${total} Sätze</span></div><div class="ovbar"><i style="width:${total?(doneAll/total*100).toFixed(1):0}%"></i></div><ul class="exlist">${li}</ul><div class="stack pad"><button class="btn line" data-act="addEx">${I.plus} Übungen hinzufügen</button><button class="btn ${doneAll&&doneAll===total?'go':'pri'}" data-act="saveW">${I.check} Training abschliessen und speichern</button></div></div>`;
 tick();
}
function setCard(r,i,item,isNext){
 const e=EX[item.ex];
 if(r.done)return `<div class="setc done" id="set-${i}"><div class="sch"><b>Satz ${r.n}</b><span class="num sv">${e.bw&&!(parseNum(r.w)>0)?'':esc(r.w||'0')+' kg × '}${esc(r.r)}${e.bw&&!(parseNum(r.w)>0)?' Wdh.':''}</span><span class="badge">${I.check}</span><button class="lnk" data-act="toggleSet" data-i="${i}">Ändern</button></div></div>`;
 return `<div class="setc ${isNext?'next':''}" id="set-${i}"><div class="sch"><b>Satz ${r.n}</b><button class="more" data-act="setMenu" data-i="${i}" aria-label="Optionen Satz ${r.n}">${I.more}</button></div>
<div class="stp"><span class="sl">${e.assisted?'Gegengewicht (kg)':(e.bw?'Zusatzgewicht (kg)':'Gewicht (kg)')}</span><div class="stc"><button class="pm" data-act="stepW" data-i="${i}" data-d="-1" aria-label="Gewicht weniger">−</button><input id="w-${i}" class="big num" inputmode="decimal" data-i="${i}" data-f="w" value="${esc(r.w)}" placeholder="0" aria-label="Gewicht Satz ${r.n}"><button class="pm" data-act="stepW" data-i="${i}" data-d="1" aria-label="Gewicht mehr">+</button></div></div>
<div class="stp"><span class="sl">Wiederholungen${/^\d+$/.test(r.hint)?'':' · Ziel '+esc(r.hint)}</span><div class="stc"><button class="pm" data-act="stepR" data-i="${i}" data-d="-1" aria-label="Eine Wiederholung weniger">−</button><input id="r-${i}" class="big num" inputmode="numeric" data-i="${i}" data-f="r" value="${esc(r.r)}" placeholder="${esc(/^\d+$/.test(r.hint)?r.hint:String(item.rmin))}" aria-label="Wiederholungen Satz ${r.n}"><button class="pm" data-act="stepR" data-i="${i}" data-d="1" aria-label="Eine Wiederholung mehr">+</button></div></div>
<button class="btn go full" data-act="toggleSet" data-i="${i}">Satz abschliessen</button></div>`;
}
function drawExercise(){
 const a=state.active,ii=a.cur,item=a.items[ii],e=EX[item.ex],last=lastSets(item.ex),sg=suggest(item,last),note=state.exNotes[item.ex]||'',rest=restFor(item);
 const rs=rowsOf(a,item),nextIdx=(rs.find(o=>!o.r.done)||{}).i;
 const dots=a.items.map((x,j)=>{const xr=rowsOf(a,x),ok=xr.length&&xr.every(o=>o.r.done);return `<i class="${j===ii?'on':''} ${ok?'ok':''}"></i>`;}).join('');
 const partner=/[ab]$/.test(item.label)?a.items.find(x=>x!==item&&x.label.slice(0,-1)===item.label.slice(0,-1)):null;
 const st=sheet.scrollTop,same=sheet.dataset.ex===String(ii);
 sheet.innerHTML=loggerHead(`<button class="lnk" data-act="toList">‹ Übersicht</button>`)+`<div class="sbody" id="expage"><div class="dots" aria-hidden="true">${dots}</div>
<button class="herob" data-act="exInfo" data-ex="${item.ex}" aria-label="Anleitung: ${esc(e.name)}">${anim(item.ex,'big')}</button><div class="exhead"><div><h3><span class="lbl">${esc(item.label)}</span>${esc(e.name)}</h3><p class="mut sm">${I.timer.replace('class="i"','class="i s"')} ${rest?'Pause '+mmss(rest):'Ohne Pause weiter'}${partner?' · Supersatz mit '+esc(partner.label):''}</p>${dev(item.ex)?`<p class="devline">${devb(item.ex)} ${esc(devName(item.ex))}</p>`:''}</div></div>
<div class="seg3 two"><button data-act="exInfo" data-ex="${item.ex}">Anleitung</button><button data-act="exInfo" data-ex="${item.ex}" data-tab="hist">Verlauf</button></div>
${pk(item.ex)&&(pk(item.ex).start.txt||pk(item.ex).end.txt)?`<div class="tipbox pos">${posText(pk(item.ex))}</div>`:(e.tip?`<div class="tipbox">${I.bulb}<div><b>Trainertipp</b><p>${esc(e.tip)}</p></div></div>`:'')}
${last.length||sg?`<p class="sm lastl">${last.length?'Letztes Mal: '+(e.bw?last.map(x=>x.r).join(', ')+' Wdh.':summary(last)):''}${sg?`<br><span class="sg ${sg.up?'up':''}">${esc(sg.t)}</span>`:''}</p>`:''}
${rs.map(o=>setCard(o.r,o.i,item,o.i===nextIdx)).join('')}
<button class="lnk addset" data-act="addSet" data-ii="${ii}">${I.plus} Satz hinzufügen</button>
<input class="noteinp" type="text" data-note="${item.ex}" maxlength="200" value="${esc(note)}" placeholder="Notiz, z. B. Sitzhöhe 4" aria-label="Notiz: ${esc(e.name)}">
<div class="exnav"><button class="btn line" data-act="prevEx" ${ii===0?'disabled':''}>‹ Zurück</button><button class="btn pri" data-act="nextEx">${ii===a.items.length-1?'Zur Übersicht':'Nächste Übung ›'}</button></div></div>`;
 sheet.dataset.ex=String(ii);
 sheet.scrollTop=same?st:0;tick();
}
function goEx(ii){const a=state.active;if(!a)return;if(ii<0)return;if(ii>=a.items.length){a.view='list';}else{a.view='ex';a.cur=ii;}save();sheet.dataset.ex='';drawLogger();}
function completeSet(i){
 unlockAudio();
 const a=state.active,r=a&&a.rows[i];if(!r)return;
 if(r.done){r.done=false;save();drawLogger();return;}
 if(!String(r.r).trim()){if(/^\d+$/.test(r.hint))r.r=r.hint;else{const inp=$('#r-'+i);if(inp)inp.focus();toast('Bitte Wiederholungen eintragen');return;}}
 if(!(parseInt(r.r,10)>0)){toast('Bitte Wiederholungen eintragen');return;}
 r.done=true;
 const item=a.items.find(x=>x.label===r.label),rest=item?restFor(item):75;
 if(rest){a.restLen=rest;a.rest=Date.now()+rest*1000;a.beeped=false;}else a.rest=0;
 // Supersatz: a → b, nach b zurück zu a
 if(item&&/[ab]$/.test(item.label)){
  const other=a.items.findIndex(x=>x!==item&&x.label.slice(0,-1)===item.label.slice(0,-1));
  if(other>=0&&a.rows.some(x=>x.label===a.items[other].label&&!x.done)){a.cur=other;save();sheet.dataset.ex='';drawLogger();toast(`Supersatz: weiter mit ${EX[a.items[other].ex].name}`);return;}
 }
 save();drawLogger();
 const rs=rowsOf(a,item),nx=rs.find(o=>!o.r.done);
 if(nx){const el=$('#set-'+nx.i);if(el)el.scrollIntoView({behavior:'smooth',block:'center'});}
 else toast(a.cur<a.items.length-1?'Übung erledigt – weiter mit «Nächste Übung»':'Alle Übungen erledigt – mit «Fertig» speichern');
}
function stepVal(i,f,d){
 const a=state.active,r=a&&a.rows[i];if(!r)return;
 const e=EX[r.ex],item=a.items.find(x=>x.label===r.label);
 if(f==='w'){const inc=e.inc||2.5,v=parseNum(r.w)||0;r.w=num(Math.max(0,Math.round((v+d*inc)*100)/100));}
 else{const base=parseInt(r.r,10)>0?parseInt(r.r,10):(/^\d+$/.test(r.hint)?parseInt(r.hint,10):(item?item.rmin:8));r.r=String(Math.max(0,Math.min(500,String(r.r).trim()?base+d:base)));}
 save();const inp=$(`#${f}-${i}`);if(inp)inp.value=r[f];
}
function exMenu(ii){
 const a=state.active,item=a.items[ii],e=EX[item.ex];
 showModal(`<h3>${esc(e.name)}</h3><div class="stack"><button class="btn line" data-act="exInfo" data-ex="${item.ex}">Anleitung und Verlauf</button><div class="grid2"><button class="btn line" data-act="moveEx" data-ii="${ii}" data-d="-1" ${ii===0?'disabled':''}>Nach oben</button><button class="btn line" data-act="moveEx" data-ii="${ii}" data-d="1" ${ii===a.items.length-1?'disabled':''}>Nach unten</button></div><button class="btn danger" data-act="removeEx" data-ii="${ii}">Aus diesem Training entfernen</button></div><div class="mact"><button class="btn line" data-act="closeModal">Schliessen</button></div>`);
}
function setMenu(i){
 const a=state.active,r=a.rows[i];if(!r)return;
 showModal(`<h3>Satz ${r.n}</h3><div class="stack"><button class="btn line" data-act="copyNext" data-i="${i}">Gewicht in die folgenden Sätze übernehmen</button><button class="btn danger" data-act="delSet" data-i="${i}">Satz löschen</button></div><div class="mact"><button class="btn line" data-act="closeModal">Schliessen</button></div>`);
}
let swipeX=null,swipeY=null;
sheet.addEventListener('touchstart',e=>{if(!state||!state.active||state.active.view!=='ex'||e.touches.length!==1||e.target.closest('input,.anim'))return;swipeX=e.touches[0].clientX;swipeY=e.touches[0].clientY;},{passive:true});
sheet.addEventListener('touchend',e=>{if(swipeX==null)return;const t=e.changedTouches[0],dx=t.clientX-swipeX,dy=t.clientY-swipeY;swipeX=null;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.6){const a=state&&state.active;if(!a)return;if(dx<0&&a.cur<a.items.length-1)goEx(a.cur+1);else if(dx>0&&a.cur>0)goEx(a.cur-1);}},{passive:true});
function addExercise(id){
 const a=state.active,e=EX[id];if(!a||!e)return;
 const nums=a.items.map(i=>parseInt(i.label,10)).filter(n=>n>0),label=String((nums.length?Math.max(...nums):0)+1);
 const item={label,ex:id,sets:3,rmin:e.bw?10:8,rmax:e.bw?20:12};
 a.items.push(item);a.rows.push(...buildRows([item]));save();drawLogger();toast(`${e.name} hinzugefügt`);
 setTimeout(()=>{sheet.scrollTop=sheet.scrollHeight;},40);
}
function swapExercise(ii,id){
 const a=state.active,item=a&&a.items[ii];if(!item||!EX[id])return;
 const n=a.rows.filter(r=>r.label===item.label).length;item.ex=id;
 a.rows=a.rows.filter(r=>r.label!==item.label).concat(buildRows([Object.assign({},item,{sets:Math.max(1,n)})]));
 save();drawLogger();toast(`Getauscht: ${EX[id].name}`);
}
function tick(){
 const a=state&&state.active;if(!a){clearInterval(tickH);return;}
 const c=$('#tclock');if(c)c.textContent=clock(elapsed(a));
 const bar=$('#tbar');if(!bar)return;const now=Date.now();
 if(a.rest&&a.rest>now){const left=Math.ceil((a.rest-now)/1000),pct=a.restLen?Math.max(0,Math.min(100,(a.rest-now)/(a.restLen*1000)*100)):0;bar.className='tbar on';bar.innerHTML=`${I.timer}<b class="num">Pause ${mmss(left)}</b><button class="lnk" data-act="restPlus">+30 s</button><button class="lnk" data-act="stopRest">Überspringen</button><i style="width:${pct.toFixed(1)}%"></i>`;}
 else{if(a.rest&&!a.beeped){a.beeped=true;beep();toast('Pause vorbei – nächster Satz');}bar.className='tbar off';bar.innerHTML='';}
}
function saveWorkout(){
 const a=state.active,sets=[],cnt={};
 a.rows.forEach(r=>{const reps=parseInt(String(r.r).trim(),10);if(reps>0&&EX[r.ex]){cnt[r.ex]=(cnt[r.ex]||0)+1;sets.push({ex:r.ex,n:cnt[r.ex],w:cn(parseNum(r.w)||0,0,1000,0),r:Math.min(reps,500)});}});
 if(!sets.length){infoBox('Noch keine Sätze','Trage mindestens bei einem Satz die Wiederholungen ein – oder brich das Training ab.');return;}
 const id='s'+Date.now();
 state.sessions.push({id,ts:a.ts,t:a.t,dur:Math.round(elapsed(a)/1000),sets});
 state.active=null;save();closeLogger();render();openSummary(id,true);if(demo)toast('Beispielmodus: wird nicht dauerhaft gespeichert');
}

/* ================= Übungen: Anleitung, Muskeln, Auswahl, eigene Übungen ================= */
function exDetail(id,keepScroll){
 const e=EX[id];if(!e)return;
 const box=modal.querySelector('.mbox'),st=keepScroll&&box?box.scrollTop:0;
 const m=musclesOf(id),ov=!!state.exMuscles[id];
 const chip=mid=>{const s=m.p.includes(mid)?'p':(m.s.includes(mid)?'s':'');return `<button class="mchip ${s}" data-act="cycleMuscle" data-ex="${id}" data-m="${mid}" aria-pressed="${!!s}">${esc(mName(mid))}${s==='p'?' · Haupt':(s==='s'?' · Hilfs':'')}</button>`;};
 const hist=state.sessions.filter(s=>s.sets.some(x=>x.ex===id)).sort((a,b)=>b.ts-a.ts).slice(0,5).map(s=>{const ss=s.sets.filter(x=>x.ex===id).sort((a,b)=>a.n-b.n);return `<li><span>${fmtShort(new Date(s.ts))}</span><span class="num">${e.bw?ss.map(x=>x.r).join(', ')+' Wdh.':summary(ss)}</span></li>`;}).join('');
 const P=pk(id),ptx=P&&(P.start.txt||P.end.txt);
 showModal(`<div class="mtop"><h3>${esc(e.name)}</h3><button class="lnk" data-act="closeModal">Schliessen</button></div>${anim(id,'big')}${e.imgNote&&!P?`<p class="mut sm">${esc(e.imgNote)}</p>`:''}${dev(id)?`<p class="devline">${devb(id)} ${esc(devName(id))}</p>`:''}
${ptx?posText(P):(e.how.length?`<ol class="how">${e.how.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:'')}${e.tip?`<p class="tip">${esc(e.tip)}</p>`:''}
<div class="msec"><b>Muskeln</b><span class="mut sm">Antippen: Haupt → Hilfs → aus</span><div class="mchips">${MID.map(chip).join('')}</div>${ov?`<button class="lnk" data-act="resetMuscles" data-ex="${id}">Standard wiederherstellen</button>`:''}</div>
${!e.bw&&!state.sessions.some(s=>s.sets.some(x=>x.ex===id))?`<label class="field" for="sw-d"><span>${e.assisted?'Start-Gegengewicht':'Startgewicht'} (kg)</span><input type="text" inputmode="decimal" id="sw-d" data-sw="${id}" value="${state.settings.startW[id]!=null?num(state.settings.startW[id]):''}" placeholder="–"></label>`:''}<label class="field" for="note-d"><span>Notiz</span><input type="text" id="note-d" data-note="${id}" maxlength="200" value="${esc(state.exNotes[id]||'')}" placeholder="z. B. Sitzhöhe 4, enger Griff"></label>
${hist?`<div class="msec"><b>Letzte Trainings</b><ul class="hist">${hist}</ul></div>`:''}
${e.custom?`<div class="stack"><button class="btn line" data-act="hideCustom" data-ex="${id}">Aus der Bibliothek entfernen</button></div>`:''}${P?'<p class="mut sm" style="margin-top:12px">Bilder und Texte: update Fitness</p>':(e.img?'<p class="mut sm" style="margin-top:12px">Fotos: Free Exercise DB, gemeinfrei</p>':'')}`);
 const nb=modal.querySelector('.mbox');if(nb&&st)nb.scrollTop=st;
}
function posText(P){return `<dl class="pos">${P.start.txt?`<dt>Ausgangslage</dt><dd>${esc(P.start.txt)}</dd>`:''}${P.end.txt?`<dt>Endlage</dt><dd>${esc(P.end.txt)}</dd>`:''}</dl>`;}
function picker(mode,ii){
 const a=state.active,cur=mode==='swap'&&a&&a.items[ii]?a.items[ii].ex:null,curM=cur?musclesOf(cur).p[0]:null;
 const list=Object.values(EX).filter(e=>!e.hidden);
 const order=MUSCLES.map(m=>m.id).sort((x,y)=>(y===curM)-(x===curM));
 const groups=order.map(mid=>{const xs=list.filter(e=>musclesOf(e.id).p[0]===mid).sort((x,y)=>(x.alt-y.alt)||x.name.localeCompare(y.name,'de'));if(!xs.length)return '';
  return `<div class="pkg"><h5>${esc(mName(mid))}${mid===curM?' · gleicher Muskel':''}</h5><ul class="pkl">${xs.map(e=>`<li data-q="${esc((e.name+' '+e.code+' '+musclesOf(e.id).p.concat(musclesOf(e.id).s).map(mName).join(' ')).toLowerCase())}"><button class="pkrow" data-act="pick" data-ex="${e.id}" data-mode="${mode}" data-ii="${ii==null?'':ii}" ${e.id===cur?'disabled':''}><span class="pth">${thumbSrc(e.id)?`<img src="${thumbSrc(e.id)}" alt="" loading="lazy">`:(e.draw?DRAW[e.draw]:I.dumbbell)}</span><span><b>${esc(e.name)}</b><small>${esc(e.code||(e.custom?'eigene Übung':'Alternative'))}</small></span></button></li>`).join('')}</ul></div>`;}).join('');
 showModal(`<div class="mtop"><h3>${mode==='swap'?'Übung tauschen':(mode==='add'?'Übung hinzufügen':'Übungen')}</h3><button class="lnk" data-act="closeModal">Schliessen</button></div><input type="search" id="pk-q" class="inp" placeholder="Suchen, z. B. Brust oder Kabel" autocomplete="off" style="margin-top:10px"><div class="stack"><button class="btn line" data-act="newEx" data-mode="${mode}" data-ii="${ii==null?'':ii}">${I.plus} Eigene Übung anlegen</button></div>${groups}`);
}
function filterPicker(q){
 q=q.trim().toLowerCase();
 modal.querySelectorAll('.pkl li').forEach(li=>{li.hidden=!!q&&!li.dataset.q.includes(q);});
 modal.querySelectorAll('.pkg').forEach(g=>{g.hidden=![...g.querySelectorAll('li')].some(li=>!li.hidden);});
}
function customForm(mode,ii){
 showModal(`<h3>Eigene Übung</h3><form id="cx-form" data-mode="${mode}" data-ii="${ii==null?'':ii}"><label class="field" for="cx-name"><span>Name</span><input type="text" id="cx-name" maxlength="60" autocomplete="off"></label><label class="field" for="cx-code"><span>update-Gerät (optional)</span><input type="text" id="cx-code" maxlength="60" placeholder="z. B. 10e Brustpresse" autocomplete="off"></label><label class="field" for="cx-p"><span>Hauptmuskel</span><select id="cx-p">${MUSCLES.map(m=>`<option value="${m.id}">${esc(m.name)}</option>`).join('')}</select></label><div class="msec"><b>Hilfsmuskeln</b><div class="mchips">${MID.map(mid=>`<button type="button" class="mchip" data-act="toggleChip" data-m="${mid}" aria-pressed="false">${esc(mName(mid))}</button>`).join('')}</div></div><div class="grid2"><label class="field" for="cx-inc"><span>Gewichtsschritt (kg)</span><input type="text" inputmode="decimal" id="cx-inc" value="2,5"></label><label class="field chk2" for="cx-c"><span>Grundübung (2 min Pause)</span><input type="checkbox" id="cx-c"></label></div><p class="gerr" id="cx-err" role="alert"></p><div class="mact"><button class="btn line" type="button" data-act="closeModal">Abbrechen</button><button class="btn pri" type="submit">Speichern</button></div></form>`);
 setTimeout(()=>{const f=$('#cx-name');if(f)f.focus();},50);
}
function saveCustom(form){
 const name=$('#cx-name').value.trim(),err=$('#cx-err');
 if(!name){err.textContent='Bitte einen Namen eingeben.';return;}
 if(demo){demoBlock();return;}
 const p=MID.includes($('#cx-p').value)?$('#cx-p').value:'bauch';
 const s=[...form.querySelectorAll('.mchip[aria-pressed=true]')].map(b=>b.dataset.m).filter(m=>MID.includes(m)&&m!==p);
 const id='c'+Date.now().toString(36);
 state.customEx.push({id,name:cs(name,60),code:cs($('#cx-code').value.trim(),60),p:[p],s,inc:cn(parseNum($('#cx-inc').value),0,20,2.5),c:$('#cx-c').checked,hidden:false});
 registerCustom(state.customEx);save();
 const mode=form.dataset.mode,ii=form.dataset.ii===''?null:+form.dataset.ii;
 closeModal();
 if(mode==='add'&&state.active)addExercise(id);
 else if(mode==='swap'&&state.active&&ii!=null)swapExercise(ii,id);
 else{render();toast('Übung angelegt');}
}
function cycleMuscle(id,mid){
 if(demo){demoBlock();return;}
 const cur=musclesOf(id),p=cur.p.slice(),s=cur.s.slice();
 if(p.includes(mid)){if(p.length===1){toast('Mindestens ein Hauptmuskel');return;}p.splice(p.indexOf(mid),1);s.push(mid);}
 else if(s.includes(mid))s.splice(s.indexOf(mid),1);
 else p.push(mid);
 state.exMuscles[id]={p,s};save();exDetail(id,true);
 if(!sheet.hidden&&state.active)drawLogger();
}

/* ================= Trainingsübersicht ================= */
function prevSetsBefore(exId,ts){let best=null;for(const ses of state.sessions){if(ses.ts<ts&&ses.sets.some(x=>x.ex===exId)&&(!best||ses.ts>best.ts))best=ses;}return best?best.sets.filter(x=>x.ex===exId).sort((a,b)=>a.n-b.n):[];}
function bestBefore(exId,ts){let b=0;state.sessions.forEach(s=>{if(s.ts<ts)s.sets.forEach(x=>{if(x.ex===exId)b=Math.max(b,e1rm(x.w,x.r));});});return b;}
function compareSets(exId,sets,ts){
 const prev=prevSetsBefore(exId,ts),e=EX[exId];if(!prev.length||!e)return {t:'neu',c:''};
 const tw=Math.max(...sets.map(x=>x.w)),pw=Math.max(...prev.map(x=>x.w));
 if(!e.bw&&Math.abs(tw-pw)>0.001){const up=e.assisted?tw<pw:tw>pw;return {t:`${up?'↑':'↓'} ${num(Math.abs(tw-pw))} kg`,c:up?'up':'down'};}
 const k=Math.min(sets.length,prev.length),tr=sets.slice(0,k).reduce((a,x)=>a+x.r,0),pr=prev.slice(0,k).reduce((a,x)=>a+x.r,0);
 if(tr!==pr)return {t:`${tr>pr?'↑':'↓'} ${Math.abs(tr-pr)} Wdh.`,c:tr>pr?'up':'down'};
 return {t:'= wie letztes Mal',c:''};
}
function sessionView(s){
 const exs=[...new Set(s.sets.map(x=>x.ex))].filter(id=>EX[id]),v=muscleSets(s.sets);
 const vol=s.sets.reduce((a,x)=>a+x.w*x.r,0),reps=s.sets.reduce((a,x)=>a+x.r,0);
 const rows=MUSCLES.filter(m=>v[m.id]>0).sort((a,b)=>v[b.id]-v[a.id]).map(m=>`<div class="mr"><span>${esc(m.name)}</span><div class="tr"><i style="width:${Math.min(100,v[m.id]/6*100).toFixed(1)}%"></i></div><em class="num">${num(v[m.id])}</em></div>`).join('');
 const list=exs.map(id=>{const e=EX[id],ss=s.sets.filter(x=>x.ex===id).sort((a,b)=>a.n-b.n),cmp=compareSets(id,ss,s.ts),bb=bestBefore(id,s.ts);
  const pr=!e.bw&&!e.assisted&&bb>0&&Math.max(...ss.map(x=>e1rm(x.w,x.r)))>bb+0.01;
  return `<li><button class="row" data-act="exInfo" data-ex="${id}"><span><b>${esc(e.name)}</b><small class="num">${e.bw?ss.map(x=>x.r).join(', ')+' Wdh.':summary(ss)}</small></span><span class="cmp ${pr?'up':cmp.c}">${pr?'★ Bestwert':esc(cmp.t)}</span></button></li>`;}).join('');
 return `<div class="kv" style="margin-top:12px"><div><b class="num">${Math.round(s.dur/60)}</b><span>Minuten</span></div><div><b class="num">${s.sets.length}</b><span>Sätze</span></div><div><b class="num">${reps}</b><span>Wiederholungen</span></div><div><b class="num">${Math.round(vol).toLocaleString('de-CH')}</b><span>kg bewegt</span></div></div>
<section class="lb"><h4>Trainierte Muskeln</h4><p class="mut sm">Sätze pro Muskel (Hilfsmuskel zählt halb)</p><div class="body">${bodyMap(v,id=>v[id]/4)}<div class="mrows">${rows}</div></div></section>
<section class="lb"><h4>Übungen</h4><p class="mut sm">Vergleich mit dem letzten Mal</p><ul class="list">${list}</ul></section>`;
}
function openSummary(id,isNew){
 const s=state.sessions.find(x=>x.id===id);if(!s)return;
 closeModal();clearInterval(tickH);tickH=null;
 sheet.hidden=false;document.body.classList.add('lock');
 sheet.innerHTML=`<header class="shead"><span></span><b>Training ${esc(s.t)} · ${fmtShort(new Date(s.ts))}</b><button class="lnk" data-act="closeSheet">${isNew?'Fertig':'Schliessen'}</button></header><div class="sbody">${isNew?`<div class="doneh">${I.check} Training gespeichert</div>`:''}${sessionView(s)}${isNew?`<div class="stack pad"><button class="btn pri" data-act="closeSheet">Fertig</button></div>`:`<div class="stack pad"><button class="btn danger" data-act="delSession" data-id="${esc(s.id)}">Training löschen</button></div>`}</div>`;
 paintBodies(sheet);
 sheet.scrollTop=0;
}

/* ================= Formulare ================= */
function runForm(k){
 if(demo){demoBlock();return;}
 const c=ctx(),d=k?parseKey(k):sod(new Date()),e=state.readiness[key(d)],ad=adapt(effective(d,c,state.overrides),readiness(e,key(d)),shinRecent()),pre=ad.s.type==='run'?ad.s:null;
 showModal(`<h3>Lauf eintragen</h3><label class="field" for="rl-day"><span>Datum</span><input type="date" id="rl-day" value="${key(d)}"></label><label class="field" for="rl-kind"><span>Art</span><select id="rl-kind">${Object.keys(KIND).map(x=>`<option value="${x}" ${pre&&pre.kind===x?'selected':''}>${KIND[x].t}</option>`).join('')}</select></label><div class="grid2"><label class="field" for="rl-km"><span>Distanz (km)</span><input type="text" inputmode="decimal" id="rl-km" value="${pre?num(pre.km):''}"></label><label class="field" for="rl-min"><span>Dauer (min)</span><input type="text" inputmode="decimal" id="rl-min" placeholder="z. B. 62"></label></div><p class="mut sm" id="rl-pace">Pace erscheint, sobald Distanz und Dauer stehen.</p><label class="field" for="rl-shin"><span>Schienbein danach: <output id="o-shin">0</output>/10</span><input type="range" id="rl-shin" min="0" max="10" step="1" value="0"></label><p class="mut sm">Ab 3/10 ersetzt die App die nächsten Intervalle für 10 Tage durch ruhigere Tempoläufe.</p><label class="field" for="rl-note"><span>Notiz</span><input type="text" id="rl-note" maxlength="300" placeholder="Gefühl, Strecke …"></label><div class="mact"><button class="btn line" data-act="closeModal">Abbrechen</button><button class="btn pri" data-act="saveRun">Speichern</button></div>`);
}
function updatePace(){const k=parseNum(($('#rl-km')||{}).value),m=parseNum(($('#rl-min')||{}).value),o=$('#rl-pace');if(!o)return;o.textContent=k>0&&m>0?`Pace ${mmss(Math.round(m*60/k))} /km`:'Pace erscheint, sobald Distanz und Dauer stehen.';}
function checkinForm(){
 if(demo){demoBlock();return;}
 const tk=key(new Date()),e=state.readiness[tk]||{sleep:7,bb:60,hrv:0,rhr:0,vo2:0};
 showModal(`<h3>Check-in am Morgen</h3><p class="mut sm">Werte aus Garmin Connect. HRV, Ruhepuls und VO₂max sind optional – mit HRV wird die Bereitschaft genauer.</p><label class="field" for="ci-sleep"><span>Schlaf: <output id="o-sleep" class="num">${hrs(e.sleep)}</output> h</span><input type="range" id="ci-sleep" min="0" max="12" step="0.25" value="${e.sleep}"></label><label class="field" for="ci-bb"><span>Body Battery: <output id="o-bb" class="num">${e.bb}</output></span><input type="range" id="ci-bb" min="0" max="100" step="1" value="${e.bb}"></label><div class="grid3"><label class="field" for="ci-hrv"><span>HRV (ms)</span><input type="text" inputmode="numeric" id="ci-hrv" value="${e.hrv||''}" placeholder="–"></label><label class="field" for="ci-rhr"><span>Ruhepuls</span><input type="text" inputmode="numeric" id="ci-rhr" value="${e.rhr||''}" placeholder="–"></label><label class="field" for="ci-vo2"><span>VO₂max</span><input type="text" inputmode="decimal" id="ci-vo2" value="${e.vo2?num(e.vo2):''}" placeholder="–"></label></div><div class="mact"><button class="btn line" data-act="closeModal">Abbrechen</button><button class="btn pri" data-act="saveCheck">Speichern</button></div>`);
}
function showSession(id){openSummary(id,false);}

/* ================= Sperre: Einrichten, Entsperren, Face ID ================= */
const userField='<input class="vh" type="text" name="username" autocomplete="username" value="Trainingsplan" tabindex="-1" aria-hidden="true">';
function strength(pw){
 let pool=0;if(/[0-9]/.test(pw))pool+=10;if(/[a-zäöü]/.test(pw))pool+=26;if(/[A-ZÄÖÜ]/.test(pw))pool+=26;if(/[^0-9a-zA-ZäöüÄÖÜ]/.test(pw))pool+=33;
 const bits=Math.round(pw.length*Math.log2(Math.max(pool,1)));
 return {bits,label:bits<30?'schwach – schützt nur vor neugierigen Blicken':(bits<50?'mittel':'stark')};
}
function showGate(mode,msg){
 closeLogger();closeModal();view.innerHTML='';toastEl.hidden=true;document.body.classList.remove('shielded');document.body.classList.add('gated');gate.hidden=false;window.scrollTo(0,0);
 if(mode==='setup'){
  gate.innerHTML=`<form class="gbox" id="g-setup"><div class="glogo">${I.lock}</div><h1>Trainingsplan schützen</h1><p>Deine Daten werden auf diesem iPhone mit deinem Passwort verschlüsselt. Danach kannst du Face ID einschalten.</p>${userField}<label class="field" for="g-pw1"><span>Passwort</span><input type="password" id="g-pw1" autocomplete="new-password" autocapitalize="off" spellcheck="false" required></label><p class="sm mut" id="g-strength">Mindestens 6 Zeichen. Empfohlen: 10 und mehr Zeichen oder ein Satz aus mehreren Wörtern.</p><label class="field" for="g-pw2"><span>Passwort wiederholen</span><input type="password" id="g-pw2" autocomplete="new-password" autocapitalize="off" spellcheck="false" required></label><p class="gerr" id="g-err" role="alert">${msg?esc(msg):''}</p><button class="btn pri full" type="submit" id="g-go">Verschlüsseln und starten</button><button class="btn line full" type="button" data-act="setupDemo">Erst Beispieldaten ansehen</button><p class="sm mut">Vergisst du das Passwort, lassen sich die Daten nicht wiederherstellen.</p></form>`;
 }else if(mode==='lock'){
  const r=readRec(),pk=!!(r&&r.v===3&&r.pk);
  gate.innerHTML=`<form class="gbox" id="g-lock"><div class="glogo">${I.lock}</div><h1>Ein letztes Mal entsperren</h1><p>Die App-Sperre ist abgeschaltet. Entsperre noch einmal, damit deine Daten übernommen werden. Danach fragt die App nie mehr nach Face ID oder Passwort.</p>${pk?`<button class="btn accent full" type="button" data-act="faceUnlock" id="g-face">${I.face} Mit Face ID entsperren</button><div class="or">oder mit Passwort</div>`:''}${userField}<label class="field" for="g-pw"><span>Passwort</span><input type="password" id="g-pw" autocomplete="current-password" autocapitalize="off" spellcheck="false"></label><p class="gerr" id="g-err" role="alert">${msg?esc(msg):''}</p><button class="btn ${pk?'line':'pri'} full" type="submit" id="g-go">Entsperren</button><button class="lnk" type="button" data-act="forgot">Passwort vergessen?</button></form>`;
  const fb=gate.querySelector('[data-act=forgot]');if(fb)fb.remove();gate.querySelector('form').insertAdjacentHTML('beforeend','<button class="lnk" type="button" data-act="freshStart">Alte Daten verwerfen und neu beginnen</button>');
 }else{
  gate.innerHTML=`<div class="gbox"><div class="glogo">${I.lock}</div><h1>Nicht sicher geöffnet</h1><p>Die Verschlüsselung ist nur über eine sichere Verbindung (https) verfügbar. Öffne die App über ihre https-Adresse oder vom Homescreen.</p></div>`;
 }
 if(mode==='setup')setTimeout(()=>{const f=$('#g-pw1');if(f)f.focus();},60);
}
function hideGate(){gate.hidden=true;gate.innerHTML='';document.body.classList.remove('gated');}
function busy(on,txt){const b=$('#g-go');if(b){b.disabled=on;if(txt)b.textContent=txt;}}
const getFails=()=>{try{const f=JSON.parse(localStorage.getItem(FAILS)||'{}');return {n:f.n|0,until:+f.until||0};}catch(e){return {n:0,until:0};}};
const setFails=(n,until)=>{try{if(n)localStorage.setItem(FAILS,JSON.stringify({n,until}));else localStorage.removeItem(FAILS);}catch(e){}};
async function afterUnlock(){setFails(0,0);await finishMigration();hideGate();go(tab);toast('Fertig – die App fragt nie mehr nach Face ID');if(state.active)openLogger();}
async function doSetup(){
 const p1=$('#g-pw1').value,p2=$('#g-pw2').value,err=$('#g-err');
 if(p1.length<6){err.textContent='Bitte mindestens 6 Zeichen.';return;}
 if(p1!==p2){err.textContent='Die beiden Passwörter stimmen nicht überein.';return;}
 busy(true,'Verschlüssele …');
 try{
  await newRecord(p1);
  let base=fresh();try{const old=localStorage.getItem(OLD1);if(old)base=sanitize(JSON.parse(old));}catch(e){}
  state=base;demo=false;realState=null;await flush();
  try{localStorage.removeItem(OLD1);localStorage.removeItem(OLD2);}catch(e){}
  setFails(0,0);hideGate();go('heute');
  if(pkAvailable()&&!inViewer)showModal(`<h3>Face ID einschalten?</h3><p>Dann entsperrst du die App mit einem Blick, statt das Passwort zu tippen. Das Passwort bleibt als Ersatz.</p><div class="mact"><button class="btn line" data-act="closeModal">Später</button><button class="btn accent" data-act="enrollFaceId">${I.face} Einschalten</button></div>`);
  else toast('Geschützt – alles wird verschlüsselt gespeichert');
 }catch(e){dek=null;dekRaw=null;rec=null;err.textContent='Verschlüsselung nicht möglich.';busy(false,'Verschlüsseln und starten');}
}
async function doUnlock(){
 const err=$('#g-err'),f=getFails();
 if(f.until>Date.now()){err.textContent=`Zu viele Fehlversuche. Warte noch ${Math.ceil((f.until-Date.now())/1000)} s.`;return;}
 const pw=$('#g-pw').value;if(!pw){err.textContent='Bitte Passwort eingeben.';return;}
 if(!readRec()){showGate('setup');return;}
 busy(true,'Entschlüssele …');
 try{
  const r=await unlockWithPw(pw);state=sanitize(r.obj);demo=false;realState=null;
  if(r.migrated){await flush();try{localStorage.removeItem(OLD2);}catch(e){}}
  afterUnlock();
 }catch(e){
  const n=f.n+1,until=n>=5?Date.now()+Math.min(15*60000,30000*2**(n-5)):0;setFails(n,until);
  err.textContent=n>=5?`Falsches Passwort. Nächster Versuch in ${Math.round((until-Date.now())/1000)} s.`:'Falsches Passwort.';
  $('#g-pw').value='';busy(false,'Entsperren');
 }
}
async function doFaceUnlock(){
 const err=$('#g-err'),b=$('#g-face');if(b)b.disabled=true;
 try{const obj=await unlockWithFaceId();state=sanitize(obj);demo=false;realState=null;afterUnlock();}
 catch(e){if(err)err.textContent=e&&e.name==='NotAllowedError'?'Face ID abgebrochen. Nochmals versuchen oder Passwort nutzen.':'Face ID hat nicht geklappt – bitte Passwort nutzen.';if(b)b.disabled=false;}
}

function wipeAll(){dropPack();try{[PLAIN,STORE,OLD2,OLD1,FAILS].forEach(k=>localStorage.removeItem(k));}catch(e){}if(dekRaw)dekRaw.fill(0);dek=null;dekRaw=null;rec=null;realState=null;demo=false;state=fresh();flush();hideGate();go('heute');toast('Alle Daten gelöscht');}
async function doChangePw(){
 const p1=$('#pw-n1').value,p2=$('#pw-n2').value,err=$('#pw-err');
 if(p1.length<6){err.textContent='Bitte mindestens 6 Zeichen.';return;}
 if(p1!==p2){err.textContent='Die beiden Passwörter stimmen nicht überein.';return;}
 try{const salt=rand(16);rec.pw=Object.assign({kdf:'PBKDF2-SHA256',iter:ITER,salt:toB64(salt)},await wrapKey(await kekFromPw(p1,salt,ITER),dekRaw,AAD.pw));await flush();closeModal();render();toast('Passwort geändert');}
 catch(e){err.textContent='Ändern nicht möglich.';}
}
let pendingBlob=null;
async function doImportPw(){
 const err=$('#imp-err'),pw=$('#imp-pw').value,b=pendingBlob;
 try{
  let obj;
  if(b.v===3){const raw=await unwrapKey(await kekFromPw(pw,fromB64(b.pw.salt),clampIter(b.pw.iter)),b.pw,AAD.pw);obj=await openData(await importDek(raw),b.data);raw.fill(0);}
  else obj=await openV2(b,pw);
  pendingBlob=null;closeModal();askReplace(sanitize(obj));
 }catch(e){err.textContent='Falsches Passwort oder beschädigtes Backup.';}
}
function askReplace(obj){confirmBox('Backup wiederherstellen?','Deine aktuellen Daten auf diesem Gerät werden ersetzt.','Wiederherstellen',async()=>{obj.active=null;state=obj;await flush();render();toast('Backup wiederhergestellt');},true);}

/* ================= Garmin über iPhone-Kurzbefehl =================
   Der Kurzbefehl ruft die Garmin Personal API auf (Safari darf das wegen CORS nicht)
   und kopiert die Antworten, je mit «@@@<URL>» davor, in die Zwischenablage. */
const GAPI='https://personal.connectapi.garmin.com';
function jsonObjs(t){
 t=String(t||'').trim();if(!t)return [];
 try{const v=JSON.parse(t);return Array.isArray(v)?v:[v];}catch(e){}
 const out=[];let d=0,st=-1,q=false,esc2=false;
 for(let i=0;i<t.length;i++){const c=t[i];
  if(q){if(esc2)esc2=false;else if(c==='\\')esc2=true;else if(c==='"')q=false;continue;}
  if(c==='"'){q=true;continue;}
  if(c==='{'){if(d===0)st=i;d++;}else if(c==='}'&&d>0){d--;if(d===0&&st>=0){try{out.push(JSON.parse(t.slice(st,i+1)));}catch(e){}st=-1;}}}
 return out;
}
function gFind(o,keys,lo,hi){
 const q=[o],seen=new Set();let n=0;
 for(const k of keys){q.length=0;q.push(o);seen.clear();n=0;
  while(q.length&&n<5000){const x=q.shift();n++;if(!x||typeof x!=='object'||seen.has(x))continue;seen.add(x);
   if(!Array.isArray(x)&&Object.prototype.hasOwnProperty.call(x,k)){const v=Number(x[k]);if(Number.isFinite(v)&&v>=lo&&v<=hi)return v;}
   for(const v of Object.values(x))if(v&&typeof v==='object')q.push(v);}}
 return null;
}
function parseGarmin(txt){
 const t=String(txt||'');if(t.length>3000000||t.indexOf('@@@')<0)return null;
 const sec={sleep:[],hrv:[],sum:[],act:[]};let day=null;
 t.split('@@@').slice(1).forEach(part=>{
  const nl=part.search(/\s/),url=(nl<0?part:part.slice(0,nl)).trim(),body=nl<0?'':part.slice(nl);
  if(url.indexOf(GAPI+'/')!==0)return;
  const dm=/(\d{4}-\d{2}-\d{2})/.exec(url);if(dm&&!day)day=dm[1];
  const k=/dailySleep/.test(url)?'sleep':(/\/hrv-service\//.test(url)?'hrv':(/usersummary\/daily/.test(url)?'sum':(/activitylist-service/.test(url)?'act':null)));
  if(k)sec[k]=sec[k].concat(jsonObjs(body));
 });
 const all=[].concat(sec.sleep,sec.hrv,sec.sum);
 const r={day:DRE.test(day||'')?day:key(new Date())};
 const sl=gFind(sec.sleep,['sleepTimeSeconds'],0,16*3600);if(sl!=null)r.sleep=Math.round(sl/36)/100;
 const hv=gFind(sec.hrv,['lastNightAvg','lastNight'],5,250);r.hrv=hv!=null?hv:gFind(sec.sleep,['avgOvernightHrv'],5,250);
 r.rhr=gFind([].concat(sec.sum,sec.sleep),['restingHeartRate','restingHeartRateValue'],25,130);
 r.bb=gFind(all,['bodyBatteryAtWakeTime','bodyBatteryHighestValue'],0,100);
 const runs=[];let vo2=null;
 sec.act.forEach(a=>{if(!okObj(a))return;const ty=String((a.activityType&&a.activityType.typeKey)||'');if(!/run/i.test(ty))return;
  const id=String(a.activityId==null?'':a.activityId).replace(/\D/g,'');const st=String(a.startTimeLocal||'');const d=st.slice(0,10);
  const km=Number(a.distance)/1000,min=Number(a.duration||a.movingDuration)/60;
  if(!id||!DRE.test(d)||!(km>0.3)||!(km<100))return;
  if(vo2==null&&Number(a.vO2MaxValue)>20&&Number(a.vO2MaxValue)<90)vo2=Number(a.vO2MaxValue);
  runs.push({gid:id,day:d,km:Math.round(km*100)/100,min:Number.isFinite(min)?Math.round(min*10)/10:0,hr:Math.round(cn(a.averageHR,0,250,0)),name:cs(a.activityName,60)});});
 r.vo2=vo2;r.runs=runs;
 r.ok=r.sleep!=null||r.hrv!=null||r.rhr!=null||r.bb!=null||runs.length>0;
 return r;
}
/* Übernimmt {days:{datum:{sleep,hrv,rhr,bb}},vo2,runs:[]} – von Hand eingetragene Tage bleiben */
function mergeGarmin(g){
 let nRun=0,nDay=0;const lim=key(addDays(new Date(),-21));
 Object.keys(g.days||{}).filter(d=>DRE.test(d)&&d>=lim).sort().forEach(d=>{const v=g.days[d]||{},old=state.readiness[d];
  if(old&&old.src==='manuell')return;
  const has=['sleep','bb','hrv','rhr'].some(k=>Number.isFinite(v[k]));if(!has)return;
  const o=old||{};const e={sleep:Number.isFinite(v.sleep)?cn(v.sleep,0,14,7):(o.sleep!=null?o.sleep:7),bb:Number.isFinite(v.bb)?Math.round(cn(v.bb,0,100,60)):(o.bb!=null?o.bb:60),hrv:Number.isFinite(v.hrv)?Math.round(cn(v.hrv,0,250,0)):(o.hrv||0),rhr:Number.isFinite(v.rhr)?Math.round(cn(v.rhr,0,150,0)):(o.rhr||0),vo2:o.vo2||0,src:'garmin'};
  if(!old||JSON.stringify(old)!==JSON.stringify(e)){state.readiness[d]=e;nDay++;}});
 const tk=key(new Date());if(Number.isFinite(g.vo2)&&g.vo2>20&&g.vo2<90&&state.readiness[tk]&&state.readiness[tk].vo2!==g.vo2){state.readiness[tk].vo2=g.vo2;nDay++;}
 (Array.isArray(g.runs)?g.runs:[]).forEach(r0=>{if(!okObj(r0))return;const r={gid:String(r0.gid||'').replace(/\D/g,'').slice(0,24),day:String(r0.day||''),km:cn(r0.km,0,100,0),min:cn(r0.min,0,6000,0),hr:Math.round(cn(r0.hr,0,250,0)),name:cs(r0.name,60)};
  if(!r.gid||!DRE.test(r.day)||r.day<lim||!(r.km>0.3)||state.runs.some(x=>x.gid===r.gid))return;
  const twin=state.runs.find(x=>!x.gid&&x.day===r.day&&Math.abs(x.km-r.km)<=Math.max(0.6,r.km*0.15));
  if(twin){twin.gid=r.gid;if(!twin.min&&r.min)twin.min=r.min;twin.hr=r.hr;return;}
  const sd=effective(parseKey(r.day),ctx(),state.overrides);
  state.runs.push({id:'g'+r.gid,day:r.day,kind:sd.type==='run'?sd.kind:'locker',km:Math.round(r.km*100)/100,min:r.min,shin:0,note:r.name,ts:Date.now(),gid:r.gid,hr:r.hr});nRun++;});
 return {nRun,nDay};
}
function applyGarmin(txt){
 const g=parseGarmin(txt);
 if(!g){showGarminPaste('Das sind keine Garmin-Daten aus dem Kurzbefehl. Führe zuerst den Kurzbefehl aus.');return;}
 if(!g.ok){infoBox('Keine Werte erhalten','Garmin hat nichts geliefert. Meist ist der Schlüssel im Kurzbefehl falsch oder abgelaufen. Erstelle auf connect.garmin.com einen neuen und setze ihn im Kurzbefehl ein.');return;}
 let res={nRun:0};const parts=[];
 commit(()=>{res=mergeGarmin({days:{[g.day]:{sleep:g.sleep,hrv:g.hrv,rhr:g.rhr,bb:g.bb}},vo2:g.vo2,runs:g.runs});state.settings.gLast=Date.now();});
 if(g.sleep!=null)parts.push('Schlaf '+hrs(g.sleep)+' h');if(g.hrv!=null)parts.push('HRV '+Math.round(g.hrv));if(g.rhr!=null)parts.push('Ruhepuls '+Math.round(g.rhr));if(g.bb!=null)parts.push('Body Battery '+Math.round(g.bb));
 if(res.nRun)parts.push(res.nRun===1?'1 Lauf':res.nRun+' Läufe');
 closeModal();toast(parts.length?'Übernommen: '+parts.join(' · '):'Übernommen');
 try{navigator.clipboard.writeText('').catch(()=>{});}catch(e){}
}
/* ===== Automatisch: GitHub Actions legt garmin.bin (AES-256-GCM) auf die Webseite ===== */
let gSyncAt=0,gBusy=false;
async function syncGarmin(force){
 if(demo||!state||!state.settings.gKey||gBusy)return;
 if(!force&&Date.now()-gSyncAt<5*60000)return;
 gBusy=true;gSyncAt=Date.now();
 try{
  const r=await fetch('garmin.bin?t='+Date.now(),{cache:'no-store'});
  if(!r.ok){if(force)infoBox('Noch keine Garmin-Daten','Auf der Webseite liegen noch keine Garmin-Daten. Prüfe auf GitHub unter «Actions», ob der Ablauf «Garmin und Webseite» grün durchläuft.');return;}
  const o=await r.json();if(!okObj(o)||o.v!==1||typeof o.iv!=='string'||typeof o.ct!=='string')throw new Error('format');
  const k=await crypto.subtle.importKey('raw',fromB64u(state.settings.gKey),'AES-GCM',false,['decrypt']);
  const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:fromB64(o.iv),additionalData:te.encode('tp|garmin|v1')},k,fromB64(o.ct));
  const g=JSON.parse(new TextDecoder().decode(pt));if(!okObj(g))throw new Error('inhalt');
  const ts=cn(g.ts,0,4e12,0);
  if(ts&&ts===state.settings.gSeen&&!force)return;
  const res=mergeGarmin(g);state.settings.gSeen=ts;state.settings.gLast=ts||Date.now();save();
  if(res.nDay||res.nRun||force)render();
  if(res.nRun)toast(res.nRun===1?'Garmin: 1 Lauf eingetragen':`Garmin: ${res.nRun} Läufe eingetragen`);else if(force)toast('Garmin-Daten sind aktuell');
 }catch(e){if(force)infoBox('Entschlüsseln nicht möglich','Der Schlüssel in GitHub (TP_DATA_KEY) passt nicht zu dem in der App. Kopiere ihn unter Mehr → Garmin nochmals nach GitHub.');}
 finally{gBusy=false;}
}
function fromB64u(s){return fromB64(String(s).replace(/-/g,'+').replace(/_/g,'/'));}
function newGKey(){return toB64(rand(32)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
function gSetup(){
 const k=state.settings.gKey;
 showModal(`<h3>Garmin automatisch</h3><p class="sm">GitHub holt deine Garmin-Daten jede Stunde (6–22 Uhr), verschlüsselt sie mit diesem Schlüssel und legt sie auf deine Webseite. Nur diese App kann sie lesen.</p><label class="field" for="gk-show"><span>Daten-Schlüssel für GitHub</span><input id="gk-show" type="text" readonly value="${esc(k)}" autocapitalize="off" spellcheck="false"></label><button class="btn line full" data-act="copyGKey">Schlüssel kopieren</button><ol class="ghelp"><li>GitHub → dein Repository → <b>Settings → Secrets and variables → Actions → New repository secret</b></li><li>Name <code>TP_DATA_KEY</code>, Wert: dieser Schlüssel</li><li>Nochmals <b>New repository secret</b>: Name <code>GARMIN_API_KEY</code>, Wert: dein Garmin-Schlüssel</li><li><b>Settings → Pages</b> → Source: <b>GitHub Actions</b></li><li><b>Actions → Garmin und Webseite → Run workflow</b></li></ol><div class="mact"><button class="btn pri" data-act="closeModal">Fertig</button></div>`);
}
function showGarminPaste(msg){showModal(`<h3>Garmin-Daten einfügen</h3><p class="sm">${esc(msg||'Die Zwischenablage liess sich nicht lesen. Tippe ins Feld, dann «Einsetzen».')}</p><label class="field" for="gm-txt"><span>Daten aus dem Kurzbefehl</span><textarea id="gm-txt" autocapitalize="off" spellcheck="false" placeholder="Hier einsetzen"></textarea></label><div class="mact"><button class="btn line" data-act="closeModal">Abbrechen</button><button class="btn pri" data-act="garminApply">Übernehmen</button></div>`);}
function garminHelp(){
 const urls=[`${GAPI}/sleep-service/sleep/dailySleep?date=TAG`,`${GAPI}/hrv-service/hrv/TAG`,`${GAPI}/usersummary-service/usersummary/daily?calendarDate=TAG`,`${GAPI}/activitylist-service/activities/search/activities?start=0&limit=10`];
 const st=(n,t,d)=>`<li><b>${t}</b>${d?`<br><span class="sm">${d}</span>`:''}</li>`;
 showModal(`<h3>Kurzbefehl einrichten</h3><p class="sm mut">Einmalig, ca. 10 Minuten. App «Kurzbefehle» → + → Aktionen in dieser Reihenfolge hinzufügen:</p><ol class="ghelp">
${st(1,'Text','Deinen Garmin-API-Schlüssel einsetzen.')}
${st(2,'Variable festlegen','Name: Key')}
${st(3,'Inhalte von URL abrufen',`URL: <code>${GAPI}/personalapitoken-service/personal-api/personal-api-key/token</code><br>Methode: POST · Header: <code>Authorization</code> = <code>ApiKey </code> + Variable Key`)}
${st(4,'Variable festlegen','Name: Token')}
${st(5,'Datum formatieren','Datum: Aktuelles Datum · Format: Eigenes · <code>yyyy-MM-dd</code>')}
${st(6,'Variable festlegen','Name: Tag')}
${st(7,'Liste','Diese 4 Zeilen, statt TAG jeweils die Variable Tag einsetzen:<br>'+urls.map(u=>`<code>${esc(u)}</code>`).join('<br>'))}
${st(8,'Wiederholen mit jedem Objekt','in Liste')}
${st(9,'Inhalte von URL abrufen','URL: Wiederholungsobjekt · Methode: GET · Header: <code>Authorization</code> = <code>Bearer </code> + Variable Token')}
${st(10,'Text','<code>@@@</code> + Wiederholungsobjekt, neue Zeile, dann Inhalte von URL')}
${st(11,'Ende Wiederholen → Text kombinieren','Wiederholungsergebnisse · Trennzeichen: Neue Zeile')}
${st(12,'In Zwischenablage kopieren','')}
${st(13,'Mitteilung anzeigen','«Garmin-Daten kopiert»')}
</ol><p class="sm">Dann unter <b>Automation → Tageszeit</b> z. B. 7:30 täglich wählen, «Sofort ausführen» und diesen Kurzbefehl. Danach öffnest du die App und tippst auf «Garmin-Daten übernehmen».</p><div class="mact"><button class="btn line" data-act="copyGUrls">URLs kopieren</button><button class="btn pri" data-act="closeModal">OK</button></div>`);
}
/* ================= Aktionen ================= */
const today0=()=>sod(new Date());
const A={
 start:d=>startWorkout(d.t),
 dayMenu:d=>{if(demo){demoBlock();return;}dayMenu(d.k);},
 selDay:d=>{selDay=d.k;render();},
 swapTo:d=>{closeModal();applyChange(swapDays(parseKey(d.a),parseKey(d.b),ctx(),state.overrides));},
 hyrox:d=>{closeModal();applyChange(planHyrox(parseKey(d.k),ctx(),state.overrides));},
 gymInstead:d=>{closeModal();applyChange(gymInstead(parseKey(d.k),d.t,ctx(),state.overrides));},
 later:d=>{closeModal();applyChange(moveLater(parseKey(d.k||key(today0())),ctx(),state.overrides));},
 skip:d=>{closeModal();const s=effective(parseKey(d.k),ctx(),state.overrides);if(commit(()=>{state.overrides[d.k]=REST;}))toast(`${shortName(s)} fällt aus`);},
 resetDay:d=>{closeModal();if(commit(()=>{delete state.overrides[d.k];}))toast('Tag wie geplant');},
 logRun:d=>{closeModal();runForm(d.k);},
 checkin:()=>checkinForm(),
 saveCheck:()=>{const tk=key(new Date()),e={sleep:cn(parseNum($('#ci-sleep').value),0,14,7),bb:Math.round(cn(parseNum($('#ci-bb').value),0,100,60)),hrv:Math.round(cn(parseNum($('#ci-hrv').value)||0,0,250,0)),rhr:Math.round(cn(parseNum($('#ci-rhr').value)||0,0,150,0)),vo2:cn(parseNum($('#ci-vo2').value)||0,0,90,0),src:'manuell'};closeModal();if(commit(()=>{state.readiness[tk]=e;}))toast('Check-in gespeichert');},
 saveRun:()=>{const day=$('#rl-day').value,k=parseNum($('#rl-km').value);if(!DRE.test(day)||!(k>0)){const o=$('#rl-pace');if(o)o.textContent='Bitte Datum und Distanz angeben.';return;}const kind=KIND[$('#rl-kind').value]?$('#rl-kind').value:'locker';const run={id:'r'+Date.now(),day,kind,km:cn(k,0,500,0),min:cn(parseNum($('#rl-min').value)||0,0,6000,0),shin:Math.round(cn(parseNum($('#rl-shin').value),0,10,0)),note:cs($('#rl-note').value.trim(),300),ts:Date.now()};closeModal();if(commit(()=>{state.runs.push(run);}))toast(run.shin>=3?`Gespeichert – Schienbein ${run.shin}/10: Intervalle werden 10 Tage ersetzt`:'Lauf gespeichert');},
 delRun:d=>confirmBox('Lauf löschen?','Der Eintrag wird entfernt.','Löschen',()=>commit(()=>{state.runs=state.runs.filter(r=>r.id!==d.id);}),true),
 showSession:d=>showSession(d.id),
 delSession:d=>{closeLogger();render();confirmBox('Training löschen?','Alle Sätze dieses Trainings werden entfernt.','Löschen',()=>commit(()=>{state.sessions=state.sessions.filter(s=>s.id!==d.id);}),true);},
 toggleSet:d=>completeSet(+d.i),
 stopRest:()=>{if(state&&state.active){state.active.rest=0;save();tick();}},
 restPlus:()=>{const a=state&&state.active;if(a&&a.rest){a.rest+=30000;a.restLen+=30;save();tick();}},
 pauseW:()=>{const a=state.active;if(!a)return;if(a.paused){a.pauseMs=(a.pauseMs||0)+Date.now()-a.paused;a.paused=0;}else a.paused=Date.now();save();drawLogger();},
 openEx:d=>goEx(+d.ii),
 toList:()=>{const a=state.active;if(a){a.view='list';save();drawLogger();sheet.scrollTop=0;}},
 prevEx:()=>goEx(state.active.cur-1),
 nextEx:()=>goEx(state.active.cur+1),
 stepW:d=>stepVal(+d.i,'w',+d.d),
 stepR:d=>stepVal(+d.i,'r',+d.d),
 exMenu:d=>exMenu(+d.ii),
 setMenu:d=>setMenu(+d.i),
 moveEx:d=>{const a=state.active,i=+d.ii,j=i+ +d.d;if(!a||j<0||j>=a.items.length)return;[a.items[i],a.items[j]]=[a.items[j],a.items[i]];closeModal();save();drawLogger();},
 removeEx:d=>{const a=state.active,item=a&&a.items[+d.ii];if(!item)return;closeModal();confirmBox('Übung entfernen?',`${EX[item.ex].name} wird aus diesem Training entfernt, samt eingetragenen Sätzen.`,'Entfernen',()=>{a.items.splice(+d.ii,1);a.rows=a.rows.filter(r=>r.label!==item.label);a.cur=Math.min(a.cur,Math.max(0,a.items.length-1));a.view='list';save();drawLogger();},true);},
 copyNext:d=>{const a=state.active,r=a&&a.rows[+d.i];if(!r)return;a.rows.forEach(x=>{if(x.label===r.label&&x.n>r.n&&!x.done)x.w=r.w;});closeModal();save();drawLogger();toast('Gewicht übernommen');},
 delSet:d=>{const a=state.active,r=a&&a.rows[+d.i];if(!r)return;closeModal();if(a.rows.filter(x=>x.label===r.label).length<=1){toast('Mindestens ein Satz bleibt');return;}a.rows.splice(+d.i,1);let n=0;a.rows.forEach(x=>{if(x.label===r.label)x.n=++n;});save();drawLogger();},
 saveW:()=>saveWorkout(),
 cancelW:()=>confirmBox('Training verwerfen?','Alle Einträge dieses Trainings gehen verloren.','Verwerfen',()=>{state.active=null;save();closeLogger();render();},true),
 closeModal:()=>closeModal(),
 closeSheet:()=>{closeLogger();render();},
 exInfo:d=>{if(EX[d.ex])exDetail(d.ex);},
 cycleMuscle:d=>cycleMuscle(d.ex,d.m),
 resetMuscles:d=>{if(demo){demoBlock();return;}delete state.exMuscles[d.ex];save();exDetail(d.ex,true);if(!sheet.hidden&&state.active)drawLogger();},
 hideCustom:d=>{if(demo){demoBlock();return;}const c=state.customEx.find(x=>x.id===d.ex);if(c){c.hidden=true;registerCustom(state.customEx);save();}closeModal();render();toast('Übung entfernt');},
 browse:()=>picker('browse',null),
 newEx:d=>customForm(d.mode||'browse',d.ii===''||d.ii==null?null:+d.ii),
 pick:d=>{if(d.mode==='swap'){closeModal();swapExercise(+d.ii,d.ex);}else if(d.mode==='add'){closeModal();addExercise(d.ex);}else exDetail(d.ex);},
 toggleChip:(d,el)=>{const on=el.getAttribute('aria-pressed')!=='true';el.setAttribute('aria-pressed',String(on));el.classList.toggle('s',on);},
 addSet:d=>{const a=state.active,item=a&&a.items[+d.ii];if(!item)return;const rs=a.rows.filter(r=>r.label===item.label),l=rs[rs.length-1];if(rs.length>=20)return;a.rows.push({label:item.label,ex:item.ex,n:l?l.n+1:1,w:l?l.w:'',r:'',hint:`${item.rmin}–${item.rmax}`,done:false});save();drawLogger();},
 remSet:d=>{const a=state.active,item=a&&a.items[+d.ii];if(!item)return;const idx=a.rows.map((r,i)=>r.label===item.label&&!r.done?i:-1).filter(i=>i>=0);if(a.rows.filter(r=>r.label===item.label).length<=1||!idx.length){toast('Mindestens ein Satz bleibt');return;}a.rows.splice(idx[idx.length-1],1);save();drawLogger();},
 swapEx:d=>picker('swap',+d.ii),
 addEx:()=>picker('add',null),
 okModal:()=>{const f=pending;closeModal();if(f)f();},
 clearDemo:()=>{demo=false;if(realState){state=realState;realState=null;}else{const p=readRaw(PLAIN);state=okObj(p)?sanitize(p):fresh();}go('heute');},
 garminPaste:async()=>{if(demo){demoBlock();return;}let t='';try{if(navigator.clipboard&&navigator.clipboard.readText)t=await navigator.clipboard.readText();}catch(e){}if(t&&t.indexOf('@@@')>=0)applyGarmin(t);else showGarminPaste(t?'In der Zwischenablage sind keine Garmin-Daten. Führe zuerst den Kurzbefehl aus oder setze die Daten hier ein.':'');},
 garminApply:()=>{const v=($('#gm-txt')||{}).value||'';applyGarmin(v);},
 garminHelp:()=>garminHelp(),
 copyGUrls:()=>{const u=[`${GAPI}/personalapitoken-service/personal-api/personal-api-key/token`,`${GAPI}/sleep-service/sleep/dailySleep?date=TAG`,`${GAPI}/hrv-service/hrv/TAG`,`${GAPI}/usersummary-service/usersummary/daily?calendarDate=TAG`,`${GAPI}/activitylist-service/activities/search/activities?start=0&limit=10`].join('\n');try{navigator.clipboard.writeText(u).then(()=>toast('URLs kopiert'),()=>toast('Kopieren nicht möglich'));}catch(e){toast('Kopieren nicht möglich');}},
 gAuto:()=>{if(demo){demoBlock();return;}if(!state.settings.gKey)commit(()=>{state.settings.gKey=newGKey();});gSetup();},
 copyGKey:()=>{try{navigator.clipboard.writeText(state.settings.gKey).then(()=>toast('Schlüssel kopiert'),()=>toast('Kopieren nicht möglich – Feld antippen und kopieren'));}catch(e){toast('Kopieren nicht möglich');}},
 gSyncNow:()=>syncGarmin(true),
 gOff:()=>confirmBox('Automatik ausschalten?','Die App holt keine Garmin-Daten mehr von der Webseite. Lösche auf GitHub auch die Secrets.','Ausschalten',()=>commit(()=>{state.settings.gKey='';state.settings.gSeen=0;}),true),
 freshStart:()=>confirmBox('Neu beginnen?','Die alten, verschlüsselten Daten werden gelöscht. Du startest mit einem leeren Plan.','Neu beginnen',()=>{try{[STORE,OLD2,OLD1,FAILS].forEach(k=>localStorage.removeItem(k));}catch(e){}state=fresh();flush();hideGate();go('heute');},true),
 showDemo:()=>{realState=state;demo=true;state=demoState();go('heute');},
 setupDemo:()=>{realState=null;demo=true;state=demoState();hideGate();go('heute');},
 target:d=>commit(()=>{state.settings.target=Math.min(330,Math.max(150,state.settings.target+ +d.d));}),
 faceUnlock:()=>doFaceUnlock(),
 enrollFaceId:async()=>{closeModal();if(demo||!dek){demoBlock();return;}if(!pkAvailable()||inViewer){infoBox('Face ID nicht verfügbar','In dieser Ansicht geht das nicht. Öffne die App von deinem Homescreen (iOS 18 oder neuer).');return;}try{await enrollFaceId();render();toast('Face ID eingeschaltet');}catch(e){infoBox('Face ID nicht möglich',e&&e.name==='NotAllowedError'?'Abgebrochen. Du kannst es jederzeit unter «Mehr» erneut versuchen.':'Dieses Gerät unterstützt die nötige Passkey-Funktion (PRF) nicht. Tipp: Lass dein Passwort im iOS-Schlüsselbund speichern – dann füllt Face ID es aus.');}},
 removeFaceId:()=>confirmBox('Face ID ausschalten?','Danach entsperrst du nur noch mit dem Passwort. Den Passkey kannst du in den iOS-Einstellungen unter Passwörter löschen.','Ausschalten',async()=>{rec.pk=null;await flush();render();toast('Face ID ausgeschaltet');},true),
 forgot:()=>confirmBox('Passwort vergessen?','Ohne Passwort oder Face ID lassen sich die Daten nicht entschlüsseln. Du kannst alles löschen und neu beginnen und danach ein früheres Backup mit dessen Passwort wiederherstellen.','Alles löschen',()=>wipeAll(),true),
 changePw:()=>showModal(`<h3>Passwort ändern</h3><form id="pw-form">${userField}<label class="field" for="pw-n1"><span>Neues Passwort</span><input type="password" id="pw-n1" autocomplete="new-password" autocapitalize="off" spellcheck="false"></label><label class="field" for="pw-n2"><span>Wiederholen</span><input type="password" id="pw-n2" autocomplete="new-password" autocapitalize="off" spellcheck="false"></label><p class="sm mut">Face ID bleibt aktiv. Alte Backups behalten ihr altes Passwort.</p><p class="gerr" id="pw-err" role="alert"></p><div class="mact"><button class="btn line" type="button" data-act="closeModal">Abbrechen</button><button class="btn pri" type="submit">Ändern</button></div></form>`),
 delPack:()=>{state.settings.packKey='';dropPack();save();render();toast('Schlüssel entfernt');},
 copyBackup:()=>{if(demo){demoBlock();return;}if(!backupCache){infoBox('Einen Moment','Bitte nochmals tippen.');render();return;}try{navigator.clipboard.writeText(backupCache).then(()=>toast('Backup kopiert'),()=>infoBox('Kopieren nicht möglich','Diese Ansicht erlaubt kein Kopieren. Öffne die App vom Homescreen.'));}catch(e){infoBox('Kopieren nicht möglich','Diese Ansicht erlaubt kein Kopieren.');}},
 fileBackup:()=>{if(demo){demoBlock();return;}if(!backupCache){infoBox('Einen Moment','Bitte nochmals tippen.');render();return;}try{const b=new Blob([backupCache],{type:'application/json'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=`trainingsplan-backup-${key(new Date())}.json`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);}catch(e){infoBox('Speichern nicht möglich','Nutze «Backup kopieren».');}},
 import:()=>{if(demo){demoBlock();return;}const t=$('#imp').value.trim();if(t.length>20000000){infoBox('Backup zu gross','Diese Datei ist kein Trainingsplan-Backup.');return;}let o;try{o=JSON.parse(t);}catch(e){infoBox('Backup ungültig','Der eingefügte Text ist kein gültiges Backup.');return;}
  if(okObj(o)&&((o.v===3&&okObj(o.pw)&&okObj(o.data))||(o.v===2&&o.ct))){pendingBlob=o;showModal(`<h3>Backup entschlüsseln</h3><form id="imp-form">${userField}<p>Gib das Passwort ein, mit dem dieses Backup erstellt wurde.</p><label class="field" for="imp-pw"><span>Passwort des Backups</span><input type="password" id="imp-pw" autocomplete="current-password" autocapitalize="off" spellcheck="false"></label><p class="gerr" id="imp-err" role="alert"></p><div class="mact"><button class="btn line" type="button" data-act="closeModal">Abbrechen</button><button class="btn pri" type="submit">Entschlüsseln</button></div></form>`);return;}
  if(okObj(o)&&o.v===4&&okObj(o.state)){askReplace(sanitize(o.state));return;}
  if(okObj(o)&&Array.isArray(o.sessions)&&Array.isArray(o.runs)){askReplace(sanitize(o));return;}
  infoBox('Backup ungültig','Im Backup fehlen Trainings oder Läufe.');},
 resetPlan:()=>confirmBox('Tagesänderungen zurücksetzen?','Verschiebungen, Tausche und Hyrox-Tage werden gelöscht – Trainings und Läufe bleiben.','Zurücksetzen',()=>commit(()=>{state.overrides={};}),true),
 wipe:()=>confirmBox('Alle Daten löschen?','Trainings, Läufe, Check-ins und Einstellungen werden von diesem Gerät gelöscht.','Alles löschen',()=>wipeAll(),true)
};

document.addEventListener('click',e=>{
 const tb=e.target.closest('.tab');if(tb){if(state)go(tb.dataset.tab);return;}
 const el=e.target.closest('[data-act]');
 if(el&&A[el.dataset.act]&&!el.disabled){e.preventDefault();A[el.dataset.act](el.dataset,el);return;}
 if(e.target===modal)closeModal();
});
document.addEventListener('submit',e=>{
 e.preventDefault();const id=e.target.id;
 if(id==='g-setup')doSetup();else if(id==='g-lock')doUnlock();else if(id==='pw-form')doChangePw();else if(id==='imp-form')doImportPw();else if(id==='cx-form')saveCustom(e.target);
});
document.addEventListener('input',e=>{
 const t=e.target;
 if(t.id==='g-pw1'){const o=$('#g-strength');if(o){const st=strength(t.value);o.textContent=t.value?`Stärke ≈ ${st.bits} Bit (Länge × log₂ Zeichenvorrat): ${st.label}.`:'Mindestens 6 Zeichen. Empfohlen: 10 und mehr Zeichen oder ein Satz aus mehreren Wörtern.';}return;}
 if(!state)return;
 if(t.id==='ci-sleep'){$('#o-sleep').textContent=hrs(parseFloat(t.value));return;}
 if(t.id==='ci-bb'){$('#o-bb').textContent=t.value;return;}
 if(t.id==='pk-q'){filterPicker(t.value);return;}
 if(t.id==='rl-shin'){$('#o-shin').textContent=t.value;return;}
 if(t.dataset&&t.dataset.i!=null&&state.active){const row=state.active.rows[+t.dataset.i];if(row&&(t.dataset.f==='w'||t.dataset.f==='r')){row[t.dataset.f]=cs(t.value,10);save();}return;}
 if(t.id==='rl-km'||t.id==='rl-min')updatePace();
});
document.addEventListener('change',e=>{
 const t=e.target;if(!state)return;
 if(t.dataset&&t.dataset.role){const r=t.dataset.role,v=parseInt(t.value,10);if(!(r==='A'||r==='B')||!GYM_DAYS.includes(v))return;commit(()=>{const D=state.settings.days,o=r==='A'?'B':'A';if(D[o]===v)D[o]=D[r];D[r]=v;});return;}
 if(t.dataset&&t.dataset.sw){if(demo){demoBlock();return;}const v=parseNum(t.value),id=t.dataset.sw;if(v==null||v<0)delete state.settings.startW[id];else state.settings.startW[id]=cn(v,0,500,0);document.querySelectorAll(`[data-sw="${id}"]`).forEach(x=>{if(x!==t)x.value=t.value;});save();toast('Startgewicht gespeichert');return;}
 if(t.dataset&&t.dataset.note){if(demo){demoBlock();return;}const id=t.dataset.note,v=cs(t.value.trim(),200);if(!EX[id])return;if(v)state.exNotes[id]=v;else delete state.exNotes[id];document.querySelectorAll('[data-note]').forEach(x=>{if(x!==t&&x.dataset.note===id)x.value=v;});save();toast('Notiz gespeichert');return;}
 if(t.id==='set-race'&&DRE.test(t.value))commit(()=>{state.settings.race=t.value;});
 if(t.id==='set-rname'&&t.value.trim())commit(()=>{state.settings.raceName=cs(t.value.trim(),60);});
 if(t.id==='set-pb'){const s=parseTime(t.value);if(s&&s>=1800&&s<=5400)commit(()=>{state.settings.pb10k=s;});else{infoBox('Zeit nicht erkannt','Bitte als mm:ss eingeben, z. B. 45:41.');render();}}
 if(t.id==='set-pack'||t.id==='gym-pack'){const v=t.value.trim();t.value='';if(!/^[A-Za-z0-9_-]{40,60}$/.test(v)){toast('Schlüssel ungültig');return;}state.settings.packKey=v;dropPack();packErr='';packFailed='';save();render();ensurePack();return;}
 if(t.id==='st-ex'&&EX[t.value]){statsEx=t.value;render();}
});
window.addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(state&&TITLES[h]&&h!==tab){tab=h;render();}});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){flush();return;}
 syncGarmin(false);
 if(state){render();if(state.active&&!sheet.hidden)tick();}
});
window.addEventListener('pagehide',()=>{flush();});

tab=TITLES[location.hash.slice(1)]?location.hash.slice(1):'heute';
(function boot(){
 const p=readRaw(PLAIN);
 if(okObj(p)){state=sanitize(p);go(tab);syncGarmin(false);return;}
 if(readRec()&&window.isSecureContext&&window.crypto&&crypto.subtle){showGate('lock');return;}
 let base=fresh();try{const old=localStorage.getItem(OLD1);if(old)base=sanitize(JSON.parse(old));}catch(e){}
 state=base;flush();go(tab);
})();
try{if('serviceWorker' in navigator&&location.protocol==='https:'&&!inViewer)navigator.serviceWorker.register('sw.js').catch(()=>{});}catch(e){}
}
