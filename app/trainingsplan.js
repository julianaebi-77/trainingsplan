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
const ex=(id,name,code,p,s,o,how,tip)=>{o=o||{};EX[id]={id,name,code,p:p.split(' '),s:s?s.split(' '):[],inc:o.inc!=null?o.inc:2.5,compound:!!o.c,assisted:!!o.a,bw:!!o.bw,img:o.draw||o.noimg?null:id,draw:o.draw||null,imgNote:o.note||'',pnote:o.pnote||'',how:how?how.split('|'):[],tip:tip||'',lib:true,alt:!!o.alt};};
ex('schraegbank_lh','Schrägbankdrücken mit Langhantel','10h Bankdrücken Schrägbank','brustOben','schulterVorne trizeps',{c:1},'Bank auf 30–45° stellen, Schulterblätter zusammen und nach unten ziehen, Füsse fest am Boden.|Stange etwas breiter als schulterbreit greifen und kontrolliert zur oberen Brust senken.|Unten ohne Pause kräftig nach oben drücken.','Hintern bleibt auf der Bank, kein starkes Hohlkreuz.');
ex('latzug_breit','Latzug mit breitem Griff','12b Latzug','lat','bizeps ruecken',{c:1},'Oberschenkel unter die Polster klemmen, Stange breit greifen.|Brust heraus, Stange zur oberen Brust ziehen, Ellbogen nach unten und hinten.|Langsam hoch, bis die Arme ganz gestreckt sind.','Nicht mit dem Oberkörper nach hinten schwingen.');
ex('rudermaschine','Rudermaschine im Sitzen','11a Ruderzug geführt','ruecken','lat bizeps schulterHinten',{c:1},'Brust ans Polster, Sitzhöhe so, dass die Griffe auf Brusthöhe sind.|Griffe zum Körper ziehen, Schulterblätter am Ende zusammendrücken.|Langsam nach vorne lassen.','Ellbogen nah am Körper = mehr Lat, weit aussen = mehr oberer Rücken.');
ex('kabel_kreuz','Kabelzug über Kreuz','10l Butterfly am Kabelzug','brustUnten','schulterVorne',{},'Seilzüge auf Schulterhöhe oder etwas höher, einen Schritt nach vorne.|Arme leicht gebeugt in einem Bogen vor der Brust zusammenführen.|Kontrolliert öffnen, bis die Brust gedehnt ist.','Der Ellbogenwinkel bleibt die ganze Zeit gleich.');
ex('seitheben_kabel','Einarmiges seitliches Heben mit dem Kabel','Kabelzug (sonst 13a Seitheben)','schulterSeite','',{inc:1.25,note:'Foto zeigt die beidarmige Variante im Sitzen.',pnote:'Die Bilder zeigen das Gerät 13a. Am Kabel einarmig gleich: seitlich bis Schulterhöhe, Ellbogen führt, Schultern tief.'},'Seilzug ganz unten, Griff mit der Hand fassen, die vom Gerät weg zeigt.|Arm seitlich bis Schulterhöhe heben, der Ellbogen führt.|Langsam senken, der Zug bleibt auch unten auf dem Muskel.','Mit der freien Hand am Gerät festhalten, Oberkörper bleibt ruhig.');
ex('bayesian','Bayesian Kabelcurl','16b Bizeps am Kabelzug','bizeps','',{inc:1.25,draw:'bayesian',pnote:'Die Bilder zeigen den normalen Kabelcurl am 16b. Beim Bayesian stehst du mit dem Rücken zum Gerät, der Oberarm bleibt hinter dem Körper.'},'Mit dem Rücken zum Seilzug stehen, Seilzug unten, Griff in einer Hand.|Arm hängt leicht hinter dem Körper. Unterarm nach oben beugen, der Oberarm bleibt hinten.|Langsam strecken, bis der Bizeps gedehnt ist.','Schrittstellung gibt Halt. Die Dehnung hinten ist der Sinn der Übung.');
ex('trizeps_ueberkopf','Trizepsstrecker über Kopf mit Kabel','15g Trizeps über Kopf am Kabelzug','trizeps','',{},'Seil am Seilzug, mit dem Rücken zum Gerät stehen, leicht nach vorne lehnen.|Hände hinter dem Kopf, Ellbogen zeigen nach vorne oben.|Arme über dem Kopf strecken, dann langsam zurück in die Dehnung.','Die Ellbogen bleiben eng und bewegen sich kaum.');
ex('waden_sitzend','Wadenhebermaschine im Sitzen','6c Wadenpresse sitzend (oder 6ap)','waden','',{inc:5},'Polster auf die Oberschenkel kurz vor dem Knie, Fussballen auf die Kante.|Fersen so tief wie möglich senken.|Auf die Zehenspitzen drücken und oben eine Sekunde halten.','Volle Bewegung statt schweres Wippen.');
ex('tibialis','Tibialis Raises','an der Wand, ohne Gerät','schienbein','',{inc:0,bw:1,draw:'tibialis'},'Mit dem Rücken an die Wand lehnen, Füsse etwa 30 cm vor der Wand, Beine gestreckt.|Fersen bleiben am Boden, Fussspitzen so weit wie möglich anheben.|Langsam absenken, ohne dass die Zehen ganz aufliegen.','Je weiter die Füsse von der Wand weg, desto schwerer. Stärkt das Schienbein gegen Schmerzen beim Laufen.');
ex('bank_lh','Bankdrücken mit Langhantel','10g Bankdrücken Flachbank','brustUnten','brustOben schulterVorne trizeps',{c:1},'Auf der Flachbank liegen, Augen unter der Stange, Schulterblätter zusammen.|Stange kontrolliert zur Brustmitte senken, Ellbogen etwa 45° vom Körper.|Kräftig nach oben drücken.','Füsse fest am Boden, Hintern bleibt auf der Bank.');
ex('klimmzug_unterst','Klimmzüge mit Unterstützung','12g Klimmzug breiter Griff zur Brust','lat','bizeps ruecken unterarme',{c:1,a:1,note:'Foto zeigt die Variante mit Band.'},'Am Gerät mit Gegengewicht knien, Stange breit greifen.|Brust zur Stange ziehen, Ellbogen nach unten führen.|Langsam ablassen, bis die Arme ganz gestreckt sind.','Mehr Gegengewicht = leichter. Ziel: das Gegengewicht über die Wochen senken.');
ex('kh_schraeg','Bankdrücken mit Kurzhanteln auf Schrägbank','10k Brustpresse Schrägbank mit Kurzhanteln','brustOben','schulterVorne trizeps',{c:1,inc:2},'Bank auf 30–45°, Hanteln auf den Oberschenkeln mitnehmen und hinlegen.|Hanteln seitlich der Brust absenken, Unterarme senkrecht.|Nach oben drücken, oben leicht zusammenführen.','Tiefer absenken als mit der Langhantel – für mehr Dehnung.');
ex('tbar','T-Bar Rudern','11i Stehendes Rudern mit LH an T-Bar','ruecken','lat bizeps schulterHinten rueckenUnten',{c:1},'Über die Stange stellen, Knie leicht gebeugt, Oberkörper ca. 45° vorgebeugt, Rücken gerade.|Griff zur unteren Brust ziehen, Ellbogen nah am Körper.|Langsam senken, bis die Arme gestreckt sind.','Rücken bleibt gerade, kein Schwung aus den Beinen.');
ex('seitenhebemaschine','Seitenhebemaschine','13a Seitheben','schulterSeite','',{},'Sitzhöhe so, dass die Schultern auf Höhe der Drehachse sind.|Arme an die Polster, seitlich bis Schulterhöhe heben.|Langsam wieder senken.','Schultern nicht hochziehen.');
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
/* Beine (Training B, Mittwoch) – Nummern von update Fitness folgen */
ex('beinpresse','Beinpresse','1b Beinpresse','beine','gesaess',{c:1,inc:5,draw:'beinpresse'},'Rücken und Gesäss fest ans Polster, Füsse schulterbreit in der Mitte der Plattform.|Sicherung lösen und die Plattform kontrolliert ablassen, bis die Knie etwa 90° gebeugt sind.|Über die ganzen Füsse wegdrücken, die Knie oben nicht ganz durchstrecken.','Für Läufer: 2–3 Wiederholungen in Reserve lassen, nicht bis zum Muskelversagen. Knie zeigen in Richtung Fussspitzen.');
ex('rdl_kh','Rumänisches Kreuzheben mit Kurzhanteln','Kurzhanteln','beine','gesaess rueckenUnten',{c:1,inc:2,draw:'rdl',alt:1},'Aufrecht stehen, Kurzhanteln vor den Oberschenkeln, Knie leicht gebeugt.|Hüfte nach hinten schieben und die Hanteln nah an den Beinen bis knapp unter die Knie senken, Rücken gerade.|Hüfte nach vorne bringen, aufrichten und das Gesäss anspannen.','Du spürst die Dehnung hinten im Oberschenkel. Kräftigt Beinbeuger und Gesäss und schützt beim Laufen vor Zerrungen.');
ex('split_squat','Bulgarian Split Squat','Kurzhanteln und Flachbank','beine','gesaess',{c:1,inc:2,draw:'split',alt:1},'Mit dem Rücken zur Bank stehen, einen Fuss mit dem Rist hinten auf die Bank legen, Kurzhanteln seitlich.|Senkrecht nach unten gehen, bis das hintere Knie fast den Boden berührt.|Über die vordere Ferse hochdrücken. Erst alle Wiederholungen mit einem Bein, dann wechseln.','Wiederholungen gelten pro Bein. Am Anfang ohne Gewicht. Trainiert Gleichgewicht und Hüftstabilität wie beim Laufschritt.');
ex('beinbeuger','Beinbeuger sitzend','2a Beinbeuger sitzend','beine','',{draw:'beinbeuger'},'Sitz so einstellen, dass die Knie auf der Drehachse liegen. Polster über den Knöcheln, Oberschenkelpolster fest.|Unterschenkel kontrolliert nach unten und hinten ziehen.|Langsam in 2–3 Sekunden zurück.','Die langsame Rückbewegung ist das Wichtigste: Sie beugt Zerrungen hinten im Oberschenkel vor.');
ex('abduktoren','Abduktorenmaschine','4a Abduktion am Gerät','gesaess','',{inc:5,draw:'abduktoren'},'Hinsetzen, Polster aussen an den Knien, Rücken anlehnen.|Beine gegen den Widerstand nach aussen drücken.|Kurz halten und langsam zurück.','Kräftigt den mittleren Gesässmuskel. Er hält Becken und Knie beim Laufen stabil und beugt dem Läuferknie vor.');
ex('rueckenstrecker','Rückenstrecker','21c Rückenstrecker','rueckenUnten','gesaess',{inc:5,draw:'rdl'},'Ganz nach hinten sitzen, Gesäss immer am Polster, Beine locker.|Oberkörper mit geradem Rücken gegen das Polster nach hinten drücken, bis er leicht überstreckt ist.|Langsam zurück.','Kräftigt den unteren Rücken. Hält den Rumpf auf langen Läufen stabil, wenn die Haltung müde wird.');
ex('einbeinstand','Einbeinstand (Balance)','ohne Gerät','waden','schienbein gesaess',{bw:1,inc:0,draw:'einbeinstand'},'Barfuss oder in Socken auf einem Bein stehen, Knie leicht gebeugt.|Becken gerade halten, 30–45 Sekunden ruhig stehen, dann Bein wechseln.|Schwerer: Augen schliessen oder auf ein weiches Kissen (Balance-Pad) stehen.','Bei «Wiederholungen» die Sekunden pro Bein eintragen. Stärkt die kleinen Fuss- und Unterschenkelmuskeln und beugt Shin Splints vor.');
/* Alternativen zum Tauschen */
ex('kniebeuge','Kniebeuge an der Multipresse','1g Multipresse','beine','gesaess rueckenUnten',{c:1,draw:'squat'},'Stange im Nacken, Schulterblätter zusammen, Füsse schulterbreit auf Höhe der Führungsstange.|Gesäss nach hinten, so tief in die Knie gehen wie es mit geradem Rücken geht.|Kräftig über die ganzen Füsse hochdrücken.','Für Läufer: 2–3 Wiederholungen in Reserve lassen, nie bis zum Muskelversagen. Die schwerste Übung des Tages, darum zuerst.');
ex('beinstrecker','Beinstrecker','1a Beinstrecker','beine','',{inc:5,draw:'beinstrecker'},'Sitz so einstellen, dass die Knie auf der Drehachse liegen, Polster vorne über den Knöcheln.|Beine kontrolliert ganz strecken, oben kurz halten.|Langsam in 2–3 Sekunden zurück.','Kräftigt den vorderen Oberschenkel. Er federt beim Laufen jeden Schritt ab, besonders bergab.');
ex('ausfallschritte','Ausfallschritte mit Kurzhanteln','','beine','gesaess',{c:1,inc:2,alt:1},'Aufrecht stehen, Hanteln seitlich.|Grossen Schritt nach vorne, hinteres Knie Richtung Boden.|Zurückdrücken und Bein wechseln.','Wiederholungen pro Bein.');
ex('step_up','Step-ups auf die Bank','','beine','gesaess',{c:1,inc:2,alt:1},'Einen Fuss ganz auf die Bank stellen, Hanteln seitlich.|Über das vordere Bein hochsteigen, ohne mit dem hinteren abzustossen.|Langsam zurück, dann Seite wechseln.','Wiederholungen pro Bein.');
ex('hip_thrust','Hip Thrust mit Langhantel','','gesaess','beine',{c:1,alt:1},'Oberer Rücken an die Bank, Stange mit Polster über der Hüfte, Füsse hüftbreit.|Hüfte hochdrücken, bis der Körper von Schulter bis Knie gerade ist.|Oben Gesäss anspannen, langsam senken.','');
ex('adduktoren','Adduktorenmaschine','5a Adduktion am Gerät','beine','',{inc:5,draw:'adduktoren'},'Hinsetzen, Polster innen an den Knien, Rücken anlehnen.|Beine gegen den Widerstand zusammendrücken, kurz halten.|Langsam öffnen.','Kräftigt die Innenseite der Oberschenkel. Zusammen mit den Abduktoren hält sie Becken und Knie beim Laufen stabil.');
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
ex('wadenpresse','Wadenpresse sitzend','6c Wadenpresse sitzend (oder Beinpresse)','waden','schienbein',{inc:5,draw:'wadenpresse'},'Rücken ans Polster, Vorfuss auf den Balken, Knie fast gestreckt.|Fersen tief in die Dehnung, dann mit den Zehen wegdrücken.|Langsam in 3 Sekunden zurück.','Geht auch in der Beinpresse direkt nach der Beinpresse. Knie fast gestreckt. Die langsame Rückbewegung kräftigt Wade und Achillessehne und hilft gegen Shin Splints.');
const DRAW={
 squat:'<svg class="dfig" viewBox="0 0 150 100" aria-hidden="true"><line x1="10" y1="93" x2="140" y2="93" class="wall"/><line x1="44" y1="4" x2="44" y2="93" class="wall"/><line x1="106" y1="4" x2="106" y2="93" class="wall"/><g class="f0"><line x1="50" y1="22" x2="100" y2="22" class="mach"/><circle cx="75" cy="12" r="7"/><line x1="75" y1="19" x2="75" y2="52"/><line x1="75" y1="52" x2="76" y2="72" class="hl"/><line x1="75" y1="52" x2="76" y2="72"/><line x1="76" y1="72" x2="75" y2="92"/></g><g class="f1"><line x1="50" y1="44" x2="100" y2="44" class="mach"/><circle cx="70" cy="34" r="7"/><line x1="72" y1="41" x2="82" y2="68"/><line x1="82" y1="68" x2="62" y2="70" class="hl"/><line x1="82" y1="68" x2="62" y2="70"/><line x1="62" y1="70" x2="70" y2="92"/></g></svg>',
 adduktoren:'<svg class="dfig" viewBox="0 0 150 100" aria-hidden="true"><line x1="10" y1="93" x2="140" y2="93" class="wall"/><line x1="52" y1="60" x2="98" y2="60" class="wall"/><circle cx="75" cy="14" r="7"/><line x1="75" y1="21" x2="75" y2="56"/><line x1="75" y1="28" x2="60" y2="46"/><line x1="75" y1="28" x2="90" y2="46"/><g class="f0"><line x1="71" y1="58" x2="52" y2="68" class="hl"/><line x1="79" y1="58" x2="98" y2="68" class="hl"/><line x1="71" y1="58" x2="52" y2="68"/><line x1="52" y1="68" x2="50" y2="90"/><line x1="79" y1="58" x2="98" y2="68"/><line x1="98" y1="68" x2="100" y2="90"/><line x1="59" y1="62" x2="59" y2="74" class="mach"/><line x1="91" y1="62" x2="91" y2="74" class="mach"/></g><g class="f1"><line x1="71" y1="58" x2="68" y2="70" class="hl"/><line x1="79" y1="58" x2="82" y2="70" class="hl"/><line x1="71" y1="58" x2="68" y2="70"/><line x1="68" y1="70" x2="67" y2="92"/><line x1="79" y1="58" x2="82" y2="70"/><line x1="82" y1="70" x2="83" y2="92"/><line x1="73" y1="64" x2="73" y2="76" class="mach"/><line x1="77" y1="64" x2="77" y2="76" class="mach"/></g></svg>',
 wadenpresse:'<svg class="dfig" viewBox="0 0 150 100" aria-hidden="true"><line x1="14" y1="34" x2="58" y2="84" class="wall"/><line x1="10" y1="93" x2="140" y2="93" class="wall"/><circle cx="26" cy="36" r="7"/><line x1="31" y1="43" x2="52" y2="72"/><line x1="36" y1="50" x2="50" y2="58"/><line x1="52" y1="72" x2="80" y2="60"/><line x1="80" y1="60" x2="104" y2="50" class="hl"/><line x1="80" y1="60" x2="104" y2="50"/><g class="f0"><line x1="104" y1="50" x2="100" y2="40"/><line x1="96" y1="34" x2="110" y2="62" class="mach"/></g><g class="f1"><line x1="104" y1="50" x2="114" y2="44"/><line x1="106" y1="30" x2="120" y2="58" class="mach"/></g></svg>',
 einbeinstand:'<svg class="dfig" viewBox="0 0 150 100" aria-hidden="true"><line x1="10" y1="93" x2="140" y2="93" class="wall"/><circle cx="75" cy="13" r="7"/><line x1="75" y1="20" x2="75" y2="52"/><line x1="75" y1="52" x2="74" y2="72" class="hl"/><line x1="75" y1="52" x2="74" y2="72"/><line x1="74" y1="72" x2="75" y2="92"/><line x1="75" y1="52" x2="88" y2="64"/><line x1="88" y1="64" x2="84" y2="78"/><g class="f0"><line x1="75" y1="28" x2="56" y2="40"/><line x1="75" y1="28" x2="94" y2="40"/></g><g class="f1"><line x1="75" y1="28" x2="54" y2="34"/><line x1="75" y1="28" x2="96" y2="44"/></g></svg>',
 beinstrecker:'<svg class="dfig" viewBox="0 0 150 100" aria-hidden="true"><line x1="10" y1="93" x2="140" y2="93" class="wall"/><line x1="36" y1="64" x2="78" y2="64" class="wall"/><line x1="36" y1="64" x2="30" y2="28" class="wall"/><line x1="78" y1="64" x2="78" y2="93" class="wall"/><circle cx="40" cy="24" r="7"/><line x1="42" y1="31" x2="46" y2="60"/><line x1="44" y1="38" x2="60" y2="50"/><line x1="46" y1="60" x2="78" y2="58" class="hl"/><line x1="46" y1="60" x2="78" y2="58"/><g class="f0"><line x1="78" y1="58" x2="82" y2="88"/><circle cx="88" cy="82" r="5" class="mach"/></g><g class="f1"><line x1="78" y1="58" x2="106" y2="54"/><circle cx="104" cy="62" r="5" class="mach"/></g></svg>',
 beinpresse:'<svg class="dfig" viewBox="0 0 150 100" aria-hidden="true"><line x1="14" y1="34" x2="58" y2="84" class="wall"/><line x1="10" y1="93" x2="140" y2="93" class="wall"/><circle cx="26" cy="36" r="7"/><line x1="31" y1="43" x2="52" y2="72"/><line x1="36" y1="50" x2="50" y2="58"/><g class="f0"><line x1="52" y1="72" x2="70" y2="50" class="hl"/><line x1="52" y1="72" x2="70" y2="50"/><line x1="70" y1="50" x2="90" y2="64"/><line x1="84" y1="50" x2="98" y2="76" class="mach"/></g><g class="f1"><line x1="52" y1="72" x2="82" y2="58" class="hl"/><line x1="52" y1="72" x2="82" y2="58"/><line x1="82" y1="58" x2="108" y2="48"/><line x1="102" y1="34" x2="116" y2="60" class="mach"/></g></svg>',
 rdl:'<svg class="dfig" viewBox="0 0 150 100" aria-hidden="true"><line x1="10" y1="93" x2="140" y2="93" class="wall"/><g class="f0"><circle cx="72" cy="12" r="7"/><line x1="72" y1="19" x2="72" y2="50"/><line x1="72" y1="25" x2="72" y2="54"/><line x1="66" y1="54" x2="78" y2="54"/><line x1="72" y1="50" x2="74" y2="72" class="hl"/><line x1="72" y1="50" x2="74" y2="72"/><line x1="74" y1="72" x2="74" y2="92"/></g><g class="f1"><circle cx="44" cy="34" r="7"/><line x1="51" y1="37" x2="80" y2="52"/><line x1="56" y1="40" x2="58" y2="70"/><line x1="52" y1="70" x2="64" y2="70"/><line x1="80" y1="52" x2="76" y2="72" class="hl"/><line x1="80" y1="52" x2="76" y2="72"/><line x1="76" y1="72" x2="74" y2="92"/></g></svg>',
 split:'<svg class="dfig" viewBox="0 0 150 100" aria-hidden="true"><line x1="10" y1="93" x2="140" y2="93" class="wall"/><rect x="100" y="70" width="34" height="7" rx="2" class="mach"/><line x1="106" y1="77" x2="106" y2="93" class="wall"/><line x1="128" y1="77" x2="128" y2="93" class="wall"/><g class="f0"><circle cx="72" cy="13" r="7"/><line x1="72" y1="20" x2="72" y2="50"/><line x1="72" y1="26" x2="72" y2="50"/><line x1="72" y1="50" x2="62" y2="71" class="hl"/><line x1="72" y1="50" x2="62" y2="71"/><line x1="62" y1="71" x2="57" y2="92"/><line x1="72" y1="50" x2="92" y2="66"/><line x1="92" y1="66" x2="108" y2="70"/></g><g class="f1"><circle cx="72" cy="28" r="7"/><line x1="72" y1="35" x2="74" y2="64"/><line x1="72" y1="41" x2="72" y2="64"/><line x1="74" y1="64" x2="54" y2="72" class="hl"/><line x1="74" y1="64" x2="54" y2="72"/><line x1="54" y1="72" x2="56" y2="92"/><line x1="74" y1="64" x2="88" y2="88"/><line x1="88" y1="88" x2="108" y2="70"/></g></svg>',
 beinbeuger:'<svg class="dfig" viewBox="0 0 150 100" aria-hidden="true"><line x1="10" y1="93" x2="140" y2="93" class="wall"/><line x1="36" y1="64" x2="78" y2="64" class="wall"/><line x1="36" y1="64" x2="30" y2="28" class="wall"/><line x1="60" y1="52" x2="82" y2="52" class="mach"/><circle cx="40" cy="24" r="7"/><line x1="42" y1="31" x2="46" y2="60"/><line x1="44" y1="38" x2="60" y2="48"/><line x1="46" y1="60" x2="78" y2="58" class="hl"/><line x1="46" y1="60" x2="78" y2="58"/><g class="f0"><line x1="78" y1="58" x2="106" y2="62"/><circle cx="104" cy="55" r="5" class="mach"/></g><g class="f1"><line x1="78" y1="58" x2="80" y2="86"/><circle cx="87" cy="82" r="5" class="mach"/></g></svg>',
 abduktoren:'<svg class="dfig" viewBox="0 0 150 100" aria-hidden="true"><line x1="10" y1="93" x2="140" y2="93" class="wall"/><line x1="52" y1="60" x2="98" y2="60" class="wall"/><circle cx="75" cy="14" r="7"/><line x1="75" y1="21" x2="75" y2="56"/><line x1="75" y1="28" x2="60" y2="46"/><line x1="75" y1="28" x2="90" y2="46"/><g class="f0"><line x1="71" y1="58" x2="66" y2="70" class="hl"/><line x1="79" y1="58" x2="84" y2="70" class="hl"/><line x1="71" y1="58" x2="66" y2="70"/><line x1="66" y1="70" x2="66" y2="92"/><line x1="79" y1="58" x2="84" y2="70"/><line x1="84" y1="70" x2="84" y2="92"/><line x1="60" y1="64" x2="60" y2="76" class="mach"/><line x1="90" y1="64" x2="90" y2="76" class="mach"/></g><g class="f1"><line x1="71" y1="58" x2="52" y2="68" class="hl"/><line x1="79" y1="58" x2="98" y2="68" class="hl"/><line x1="71" y1="58" x2="52" y2="68"/><line x1="52" y1="68" x2="50" y2="90"/><line x1="79" y1="58" x2="98" y2="68"/><line x1="98" y1="68" x2="100" y2="90"/><line x1="45" y1="62" x2="45" y2="74" class="mach"/><line x1="105" y1="62" x2="105" y2="74" class="mach"/></g></svg>',
 tibialis:'<svg class="dfig" viewBox="0 0 150 100" aria-hidden="true"><line x1="36" y1="4" x2="36" y2="93" class="wall"/><line x1="10" y1="93" x2="140" y2="93" class="wall"/><line x1="60" y1="73" x2="72" y2="88" class="hl"/><circle cx="47" cy="16" r="7"/><line x1="44" y1="23" x2="45" y2="56"/><line x1="45" y1="29" x2="54" y2="50"/><line x1="45" y1="56" x2="74" y2="90"/><g class="f0"><line x1="74" y1="90" x2="90" y2="91"/></g><g class="f1"><line x1="74" y1="90" x2="86" y2="77"/></g></svg>',
 bayesian:'<svg class="dfig" viewBox="0 0 150 100" aria-hidden="true"><rect x="126" y="6" width="12" height="87" rx="2" class="mach"/><line x1="10" y1="93" x2="140" y2="93" class="wall"/><line x1="59" y1="30" x2="69" y2="45" class="hl"/><circle cx="58" cy="16" r="7"/><line x1="58" y1="23" x2="60" y2="58"/><line x1="60" y1="58" x2="50" y2="92"/><line x1="60" y1="58" x2="74" y2="92"/><line x1="58" y1="28" x2="70" y2="47"/><g class="f0"><line x1="70" y1="47" x2="84" y2="62"/><line x1="84" y1="62" x2="126" y2="70" class="cable"/></g><g class="f1"><line x1="70" y1="47" x2="66" y2="29"/><line x1="66" y1="29" x2="126" y2="70" class="cable"/></g></svg>'};
function registerCustom(list){
 Object.keys(EX).forEach(k=>{if(EX[k].custom)delete EX[k];});
 (list||[]).forEach(c=>{EX[c.id]={id:c.id,name:c.name,code:c.code,p:c.p,s:c.s,inc:c.inc,compound:c.c,assisted:false,bw:false,img:null,draw:null,imgNote:'',how:[],tip:'',custom:true,hidden:!!c.hidden};});
}
const musclesOf=id=>{const o=state&&state.exMuscles&&state.exMuscles[id];if(o)return o;const e=EX[id];return e?{p:e.p,s:e.s}:{p:[],s:[]};};
/* Bilderpaket update Fitness: verschlüsselt (AES-256-GCM), Schlüssel nur in den verschlüsselten Einstellungen */
let PACK=null,PREV={},packBusy=false,packErr='',packFailed='';
async function loadPack(k){
 const raw=Uint8Array.from(atob(k.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-k.length%4)%4)),c=>c.charCodeAt(0));
 if(raw.length!==32)throw new Error('key');
 const res=await fetch('daten/fitness-bilder.bin',{cache:'no-cache'});if(!res.ok)throw new Error('fetch');
 const b=await res.json(),key=await crypto.subtle.importKey('raw',raw,{name:'AES-GCM'},false,['decrypt']);
 const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:fromB64(b.iv),additionalData:te.encode('tp|pack|v1')},key,fromB64(b.ct));
 const o=JSON.parse(td.decode(pt)),out={};
 const blob=d=>{const m=/^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(String(d));if(!m)return '';const u=fromB64(m[2]);return URL.createObjectURL(new Blob([u],{type:m[1]}));};
 Object.keys(o.ex||{}).forEach(id=>{const e=o.ex[id];if(!EX[id]||!okObj(e))return;out[id]={name:cs(e.name,80),code:cs(e.code,10),start:{img:blob(e.start&&e.start.img),txt:cs(e.start&&e.start.txt,600)},end:{img:blob(e.end&&e.end.img),txt:cs(e.end&&e.end.txt,600)}};});
 /* bisherige Gewichte aus der update-App (nur im verschlüsselten Paket) */
 const pv={};if(okObj(o.prev))Object.keys(o.prev).forEach(id=>{const a=o.prev[id];if(EX[id]&&Array.isArray(a))pv[id]=a.slice(0,10).filter(x=>Array.isArray(x)).map((x,i)=>({ex:id,n:i+1,w:cn(x[0],0,500,0),r:Math.round(cn(x[1],0,500,0)),imp:1})).filter(x=>x.r>0);});
 PREV=pv;
 return out;
}
function dropPack(){PREV={};if(PACK)Object.values(PACK).forEach(p=>{[p.start.img,p.end.img].forEach(u=>{if(u)URL.revokeObjectURL(u);});});PACK=null;}
function ensurePack(){
 const k=state&&state.settings.packKey;if(!k||PACK||packBusy||packFailed===k)return;
 packBusy=true;packErr='';
 loadPack(k).then(p=>{PACK=p;}).catch(e=>{packFailed=k;packErr=e&&e.message==='fetch'?'Paket nicht gefunden':'Schlüssel passt nicht';}).finally(()=>{packBusy=false;if(!state)return;render();if(state.active&&!sheet.hidden)drawLogger();});
}
const pk=id=>PACK&&PACK[id]&&PACK[id].start.img?PACK[id]:null;
const dev=id=>{const p=pk(id);if(p&&p.code)return p.code;const m=/^(\d{1,2}[a-z]{1,2})\b/.exec((EX[id]&&EX[id].code)||'');return m?m[1]:'';};
const devName=id=>{const p=pk(id);if(p&&p.name)return p.name;const c=(EX[id]&&EX[id].code)||'';return c.replace(/^\d{1,2}[a-z]{1,2}\s*/,'');};
const devb=id=>dev(id)?`<span class="devb">${esc(dev(id))}</span>`:'';
const thumbSrc=id=>{const p=pk(id),e=EX[id];return p?p.start.img:(e&&e.img?`bilder/uebungen/${e.img}-0.jpg`:'');};
function anim(id,mode){
 const p=pk(id);
 if(p){const cls=mode==='big'?'big':(mode==='still'?'still':'');return `<div class="anim upd ${cls}"><img src="${p.start.img}" alt="${esc(EX[id].name)}: Ausgangslage">${mode==='still'||!p.end.img?'':`<img class="f1" src="${p.end.img}" alt="Endlage">`}</div>`;}
 const e=EX[id];if(!e)return '';
 const cls=mode==='big'?'big':(mode==='still'?'still':'');
 if(e.img)return `<div class="anim ${cls}"><img src="bilder/uebungen/${e.img}-0.jpg" alt="${esc(e.name)}: Startposition"${mode==='big'?'':' loading="lazy"'}>${mode==='still'?'':`<img class="f1" src="bilder/uebungen/${e.img}-1.jpg" alt="Endposition"${mode==='big'?'':' loading="lazy"'}>`}</div>`;
 if(e.draw&&DRAW[e.draw])return `<div class="anim draw ${cls}">${DRAW[e.draw]}</div>`;
 return `<div class="anim none ${cls}">${I.dumbbell}</div>`;
}
const it=(label,id,sets,rmin,rmax)=>({label,ex:id,sets,rmin,rmax});
const TEMPLATES=[
 {id:'A',title:'Training A',focus:'Brust und Lat-Breite',optional:false,min:50,items:[it('1','schraegbank_lh',3,6,10),it('2','latzug_breit',3,8,12),it('3','rudermaschine',3,8,12),it('4','kabel_kreuz',2,12,15),it('5','seitheben_kabel',3,12,20),it('6','bayesian',3,10,15),it('7','trizeps_ueberkopf',3,10,15),it('8','waden_sitzend',3,12,20),it('9','tibialis',2,15,25)]},
 /* Mittwoch: Beine für Läufer (schwer, wenig Sätze, 2–3 Wdh. Reserve) + Schultern und Bauch. Dienstag Intervalle, Donnerstag ruhiger Lauf, Samstag Long Run */
 {id:'B',title:'Training B',focus:'Beine, Waden und Stabilität',optional:false,min:60,items:[it('1','kniebeuge',3,6,8),it('2','beinpresse',2,8,12),it('3','wadenpresse',3,12,20),it('4','beinbeuger',3,10,15),it('5','beinstrecker',2,10,15),it('6','adduktoren',2,12,20),it('7','abduktoren',2,12,20),it('8','rueckenstrecker',2,12,15),it('9','bauchmaschine',3,10,15),it('10','tibialis',2,15,25),it('11','einbeinstand',2,30,45)]},
 {id:'C',title:'Training C',focus:'Brust und Rückendicke',optional:false,min:55,items:[it('1','bank_lh',3,6,10),it('2','klimmzug_unterst',3,6,10),it('3','kh_schraeg',2,8,12),it('4','tbar',3,8,12),it('5','seitenhebemaschine',3,12,20),it('6','curl_schraeg',3,8,12),it('7','trizeps_seil',3,10,15),it('8','waden_stehend',3,10,15),it('9','tibialis',2,15,25)]}];
['schraegbrustpresse','brust_dips','scottcurl','trizeps_lh_liegen','hammercurl'].forEach(k=>{if(EX[k])EX[k].alt=true;});
/* Beine in ruhigen Wochen zurücknehmen: Entlastung/Taper 1 Satz weniger, Rennwoche nur 1 lockerer Satz */
const LEGM=['beine','gesaess'];
function weekItems(t,items){const w=planWeek(new Date());let note='';
 const out=items.map(i=>{const m=musclesOf(i.ex);if(!m.p.some(x=>LEGM.includes(x)))return i;
  if(/Rennwoche/.test(w)){note='Rennwoche: Beine nur 1 lockerer Satz.';return Object.assign({},i,{sets:1});}
  if(/Taper|Entlastung/.test(w)){note=`${w.split('·')[1].trim()}: Beine 1 Satz weniger.`;return Object.assign({},i,{sets:Math.max(1,i.sets-1)});}
  return i;});
 return {items:out,note};}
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
/* Marathonprognose: 1. Garmin-Prognose (falls geliefert), 2. Riegel aus deiner besten Leistung der letzten 120 Tage
   T_M = T_x · (42195 ÷ x)^k mit k = 1,06 (Halbmarathon), 1,07 (10 km), 1,08 (5 km) – konservativer als VO₂max-Formeln */
function marathonForecast(){
 const g=typeof mLast==='function'&&METRICS.prM?mLast('prM'):null;
 if(g&&g.k>=key(addDays(new Date(),-60)))return {sec:g.v,src:'Garmin-Prognose',sub:'laut Garmin Connect'};
 const lim=key(addDays(new Date(),-120)),runs=typeof allRuns==='function'?allRuns().filter(r=>r.day>=lim):[];
 for(const [m,l,k] of [[21097.5,'Halbmarathon',1.06],[10000,'10 km',1.07],[5000,'5 km',1.08]]){let best=null;
  runs.forEach(r=>{let t=null;if(r.a){const f=Object.keys(r.a).filter(x=>/^fastestSplit_\d+$/.test(x)).map(x=>[+x.split('_')[1],r.a[x]]).find(([d])=>Math.abs(d-m)<=m*0.003+2);if(f)t=f[1];}
   if(t==null&&r.km*1000>=m*0.995&&r.km*1000<=m*1.06&&r.sec>0)t=r.sec*m/(r.km*1000);if(t&&t>m/7&&(!best||t<best.t))best={t,day:r.day};});
  if(best)return {sec:Math.round(best.t*Math.pow(42195/m,k)),src:`aus ${l}`,sub:`aus deinen ${l} in ${fmtT(best.t)} (${fmtDM(parseKey(best.day))})`};}
 const pb=state&&state.settings.pb10k||2741;return {sec:Math.round(pb*Math.pow(4.2195,1.07)),src:'aus 10-km-Bestzeit',sub:`aus deiner 10-km-Zeit ${fmtT(pb)} (Einstellungen)`};
}
function predictSec(vd,m){let lo=5,hi=900;for(let i=0;i<60;i++){const mid=(lo+hi)/2;if(vdotOf(m,mid*60)>vd)lo=mid;else hi=mid;}return Math.round((lo+hi)/2*60);}
function paces(s){
 const vd=vdotOf(10000,s.pb10k);
 return {vd,ef:345,es:375,thr:280,thr2:285,int:255,int2:270,mp:Math.floor(s.target*60/42.195),pred:predictSec(vd,42195),predHM:predictSec(vd,21097.5)};
}

/* ================= Marathonplan Zürich 2027 (Julians Plan, feste Daten) =================
   3 Läufe pro Woche: Di Intervalle · Do Z2 oder Tempo/MP · Sa Long Run. Intervalle, Tempo und MP: je 2 km ein- und auslaufen in Z2. */
const KIND={locker:{t:'Zone-2-Lauf',p:2,hard:false},intervall:{t:'Intervalle',p:3,hard:true},tempo:{t:'Tempolauf',p:3,hard:true},mp:{t:'Marathontempo',p:3,hard:true},longRun:{t:'Long Run',p:4,hard:true},test:{t:'Test / Rennen',p:4,hard:true},erholung:{t:'Erholungslauf',p:1,hard:false},wettkampf:{t:'Marathon',p:5,hard:true}};
const RUN=(kind,dist,details,opt)=>({type:'run',kind,km:dist,details,opt:!!opt});
const GYM=(t,mk)=>mk?({type:'gym',t,mk:1}):({type:'gym',t}),REST={type:'rest'},HYROX={type:'hyrox'};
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
 if(i===D.A)return GYM('A'); if(i===D.B)return GYM('B'); if(D.C>=0&&i===D.C)return GYM('C');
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
/* Hyrox statt Gym: das Training wandert auf den Sonntag als Nachholtermin – gemacht wird es dort nur,
   wenn die Werte am Sonntagmorgen nicht wirklich schlecht sind (siehe adapt) */
function planHyrox(d,c,ov){
 const dr=makeDraft(c,ov),orig=dr.get(d);dr.set(d,HYROX);const m=[`${WDL[dayIdx(d)]}: Hyrox.`];
 const sun=addDays(weekStart(d),6);
 if(orig.type==='gym'&&sun>sod(d)&&dr.get(sun).type==='rest'){dr.set(sun,GYM(orig.t,1));m.push(`Training ${orig.t} → Sonntag als Nachholtermin – nur wenn deine Werte am Sonntag nicht schlecht sind.`);}
 else{const x=displace(orig,d,dr);if(x)m.push(x);}
 return {updates:dr.updates,msg:m.join('\n')};}
/* Hyrox automatisch erkennen: Garmin-Aktivität «Hyrox» (Name oder Sportart) oder HIIT an einem Gym-Tag,
   an dem kein Gym-Training gespeichert ist */
const isHyroxAct=a=>/hyrox/i.test(String(a.type||'')+' '+String(a.activityName||''))||String(a.type||'')==='hiit';
function autoHyrox(){
 if(!state||!GD||!Array.isArray(GD.acts))return;
 const c=ctx(),today=sod(new Date());let msg='';
 for(const d of weekDates(today)){if(d>today)break;const k=key(d);if(state.overrides[k])continue;
  const s=basePlan(d,c);if(s.type!=='gym')continue;
  if(!GD.acts.some(a=>String(a.startTimeLocal||'').slice(0,10)===k&&isHyroxAct(a)))continue;
  if(state.sessions.some(x=>x.t===s.t&&key(new Date(x.ts))===k))continue;
  const r=planHyrox(d,c,state.overrides);Object.assign(state.overrides,r.updates);msg=r.msg;}
 if(msg){save();render();infoBox('Hyrox erkannt',msg);}
}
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
function loadDay(dk){let A=[];try{A=GD&&Array.isArray(GD.acts)?GD.acts:[];}catch(e){}return A.filter(a=>String(a.startTimeLocal||'').slice(0,10)===dk).reduce((t,a)=>t+(Number(a.activityTrainingLoad)>0?Number(a.activityTrainingLoad):0),0);}
function readiness(e,dk){
 if(!e)return null;
 if(!(e.bb>0)&&!(e.sleep>0))return null;
 const sS=e.sleep>0?sleepScore(e.sleep):null,hb=baseline('hrv',dk),rb=baseline('rhr',dk);
 const sH=e.hrv>0&&hb?Math.min(Math.max(50+250*(e.hrv-hb)/hb,0),100):null;
 const pen=e.rhr>0&&rb?Math.max(0,e.rhr-rb-3)*4:0;
 /* gewichteter Mittelwert der vorhandenen Werte (BB 0,45 · Schlaf 0,30 · HRV 0,25); fehlt einer, zählen die anderen anteilig */
 const parts=[[e.bb>0?e.bb:null,0.45],[sS,0.30],[sH,0.25]].filter(x=>x[0]!=null),ws=parts.reduce((t,x)=>t+x[1],0);
 const R0=Math.max(0,Math.min(100,parts.reduce((t,x)=>t+x[0]*x[1],0)/ws-pen));
 /* heute: Training seit dem Aufwachen senkt die Bereitschaft wie auf der Uhr, Abzug = min(35, Trainingslast ÷ 6) */
 const tl=dk===key(new Date())?loadDay(dk):0,tr=Math.min(35,tl/6),R=Math.max(0,R0-tr);
 const lv=(R<35||(e.sleep>0&&e.sleep<4.5))?'rot':(R<60?'gelb':(R>=80?'top':'gruen'));
 return {R,R0,tr,tl,lv,sS,sH,hb,rb,pen};
}
const LEVEL={rot:{t:'Rot',d:'Erholung zuerst',c:'var(--bad)'},gelb:{t:'Gelb',d:'etwas zurücknehmen',c:'var(--warn)'},gruen:{t:'Grün',d:'wie geplant',c:'var(--good)'},top:{t:'Top',d:'voll erholt',c:'var(--top)'}};
const half=v=>Math.round(v*2)/2;
function shinRecent(){const lim=key(addDays(new Date(),-10));return state.runs.filter(r=>r.day>=lim&&r.shin>=3).sort((a,b)=>a.day<b.day?1:-1)[0]||null;}
function adapt(s,rd,shin){
 const out={s,note:null,changed:false};
 if(s.type==='run'&&s.kind==='intervall'&&shin){out.s=RUN('locker',s.km,`${s.km} km Z2 statt Intervalle — Schienbein schonen: locker in Zone 2 – oder die Intervalle auf der Finnenbahn.`,s.opt);out.note=`Schienbein meldete am ${fmtDM(parseKey(shin.day))} ${shin.shin}/10 – heute keine schnellen Intervalle.`;out.changed=true;s=out.s;}
 if(!rd){if(s.type==='gym'&&s.mk)out.note=`Nachholtermin für Training ${s.t}: Sobald Schlaf und HRV von heute da sind, entscheidet die App. Nur bei wirklich schlechten Werten fällt es aus.`;else if(!out.note)out.note='Noch kein Check-in heute – der Plan gilt ohne Anpassung.';return out;}
 const lv=rd.lv,add=n=>{out.note=out.note?out.note+' '+n:n;};
 if(s.type==='rest')return out;
 if(s.type==='gym'&&s.mk){const R0=rd.R0!=null?rd.R0:rd.R,bad=R0<35||(rd.sS!=null&&rd.sS<12.5);
  if(bad){out.s=Object.assign({},REST,{skipT:s.t});add(`Training ${s.t} (Nachholtermin) fällt aus: ${R0<35?`deine Bereitschaft ist heute wirklich schlecht (${Math.round(R0)})`:'du hast sehr wenig geschlafen'}. Erholung geht vor.`);out.changed=true;return out;}
  add(`Nachholtermin für Training ${s.t}: deine Werte passen${lv==='gelb'?' – mit 2 Wdh. Reserve':''}.`);return out;}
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
 return best?best.sets.filter(x=>x.ex===exId).sort((a,b)=>a.n-b.n):(PREV[exId]||[]);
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
function planTargets(){const v={};MID.forEach(m=>v[m]=0);TEMPLATES.filter(t=>!t.optional).map(t=>t.id).forEach(t=>tpl(t).items.forEach(it=>{const m=musclesOf(it.ex);m.p.forEach(k=>{if(k in v)v[k]+=it.sets;});m.s.forEach(k=>{if(k in v)v[k]+=it.sets*0.5;});}));return v;}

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
const DEFAULT_DAYS={A:0,B:2,C:4,Q:1,E:3,L:5,X:-1};const GYM_DAYS=[0,2,4,6];
const fresh=()=>({settings:{race:'2027-04-11',raceName:'Zürich Marathon',target:210,pb10k:2741,startLong:16,planStart:key(weekStart(new Date())),days:Object.assign({},DEFAULT_DAYS),gLast:0,gSeen:0,gKey:'',planV:2,startW:{}},sessions:[],runs:[],readiness:{},overrides:{},active:null,customEx:[],exMuscles:{},exNotes:{}});
function cleanDays(d){
 const out=Object.assign({},DEFAULT_DAYS);if(!okObj(d))return out;
 const a=Math.round(cn(d.A,0,6,0)),b=Math.round(cn(d.B,0,6,2));
 out.A=GYM_DAYS.includes(a)?a:0;out.B=GYM_DAYS.includes(b)&&b!==out.A?b:GYM_DAYS.find(x=>x!==out.A&&x!==4)||2;
 const cc=d.C===undefined?4:Math.round(cn(d.C,-1,6,-1));out.C=GYM_DAYS.includes(cc)&&cc!==out.A&&cc!==out.B?cc:-1;
 return out;
}
function cleanSession(x){
 if(!okObj(x))return null;
 if(x.type==='rest')return REST;
 if(x.type==='hyrox')return HYROX;
 if(x.type==='gym'&&TIDS.includes(x.t))return GYM(x.t,!!x.mk);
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
 f.settings={race:DRE.test(s.race)?s.race:f.settings.race,raceName:cs(s.raceName,60)||f.settings.raceName,target:Math.round(cn(s.target,150,330,210)),pb10k:Math.round(cn(s.pb10k,1800,5400,2741)),startLong:Math.round(cn(s.startLong,8,30,16)),planStart:DRE.test(s.planStart)?s.planStart:f.settings.planStart,days:cleanDays(s.days),gLast:cn(s.gLast,0,4e12,0),gSeen:cn(s.gSeen,0,4e12,0),gKey:/^[A-Za-z0-9_-]{43}$/.test(s.gKey||'')?s.gKey:'',planV:2,mapTiles:s.mapTiles===true,packKey:cs(s.packKey,100),startW:sw};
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
 if(s.type==='gym'){const t=tpl(s.t);return {cls:'gym g'+s.t,dot:'k-gym',icon:I.dumbbell,kicker:s.mk?'Gym · Nachholtermin':'Gym',title:t.title,big:'',details:s.mk?`${t.focus} – nachgeholt wegen Hyrox. Fällt aus, wenn deine Werte heute wirklich schlecht sind.`:t.focus,chips:[`${t.items.length} Übungen`,`ca. ${t.min} min`]};}
 if(s.type==='run')return {cls:'run',dot:s.opt?'k-opt':'k-run',icon:s.kind==='wettkampf'?I.flag:I.track,kicker:s.kind==='wettkampf'?'Renntag':(s.opt?'Laufen · optional':'Laufen'),title:KIND[s.kind].t,big:num(s.km),details:s.details,chips:[]};
 if(s.type==='hyrox')return {cls:'hyrox',dot:'k-hyrox',icon:I.fire,kicker:'Hyrox',title:'Hyrox mit Kollegen',big:'',details:'Zählt als harte Einheit für die Beine.',chips:[]};
 return {cls:'rest',dot:'k-rest',icon:I.bed,kicker:'Ruhetag',title:'Erholung',big:'',details:'Frei – lockeres Gehen oder Mobility tun gut.',chips:[]};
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
/* Tagesform-Analyse: Faktoren bewerten (+1 gut, 0 mittel, −1 schlecht), Stufe aus readiness(),
   dann Belastung (ACWR = Last 7 T ÷ (Last 28 T ÷ 4)) und Vortag berücksichtigen, Empfehlung über adapt() */
const LV_ORDER=['rot','gelb','gruen','top'];
function dayCheck(planned,today){
 const tk=key(today),e=state.readiness[tk],rd0=readiness(e,tk),g=gday(tk)||{},f=[],shin=shinRecent();
 const add=(t,v,q)=>f.push({t,v,q});
 if(e){
  if(g.sleepScore!=null){const v=g.sleepScore;add('Schlaf',`Score ${Math.round(v)}${g.sleepS?' · '+fmtH(g.sleepS)+' h':''}`,v>=80?1:(v>=60?0:-1));}
  else if(e.sleep>0)add('Schlaf',`${hrs(e.sleep)} h`,e.sleep>=7?1:(e.sleep>=6?0:-1));
  if(e.bb>0)add('Body Battery',`${Math.round(e.bb)} am Morgen`,e.bb>=70?1:(e.bb>=40?0:-1));
  const HSN={BALANCED:'ausgeglichen',UNBALANCED:'unausgeglichen',LOW:'niedrig',POOR:'schlecht'},HSQ={BALANCED:1,UNBALANCED:0,LOW:-1,POOR:-1};
  if(e.hrv>0&&rd0&&rd0.hb){const d=(e.hrv-rd0.hb)/rd0.hb*100;add('HRV',`${Math.round(e.hrv)} ms · ${d>=0?'+':'−'}${Math.abs(Math.round(d))} % zu Ø 7 T`,d>=-5?1:(d>=-12?0:-1));}
  else if(g.hrvStatus)add('HRV',`${g.hrv?Math.round(g.hrv)+' ms · ':''}${HSN[g.hrvStatus]||esc(g.hrvStatus.toLowerCase())}`,HSQ[g.hrvStatus]!=null?HSQ[g.hrvStatus]:0);
  if(e.rhr>0&&rd0&&rd0.rb){const d=e.rhr-rd0.rb;add('Ruhepuls',`${Math.round(e.rhr)} bpm · ${d>=0?'+':'−'}${Math.abs(Math.round(d))} zu Ø 7 T`,d<=2?1:(d<=5?0:-1));}
 }
 let ac=0,ch=0;for(let i=1;i<=28;i++){const v=loadOn(key(addDays(today,-i)));if(i<=7)ac+=v;ch+=v;}
 const r=ch>0?ac/(ch/4):null,yl=loadOn(key(addDays(today,-1))),avg=ch/28;
 if(r!=null)add('Belastung 7 Tage',`${Math.round(r*100)} % deines Schnitts`,r<=1.2?(r<0.7?0:1):(r<=1.45?0:-1));
 const yHard=yl>0&&avg>0&&yl>=avg*2.5;
 if(yHard)add('Gestern',`harte Einheit · Last ${Math.round(yl)}`,0);
 if(shin)add('Schienbein',`${shin.shin}/10 am ${fmtDM(parseKey(shin.day))}`,-1);
 let lv=rd0?rd0.lv:null;const hard=planned.type==='run'&&KIND[planned.kind]&&KIND[planned.kind].hard;
 const down=x=>LV_ORDER[Math.max(0,LV_ORDER.indexOf(x)-1)];
 if(r!=null&&r>1.45){lv=lv?(lv==='rot'?'rot':(LV_ORDER.indexOf(lv)>1?'gelb':lv)):'gelb';}
 if(yHard&&hard&&lv)lv=lv==='top'?'gruen':(lv==='gruen'&&rd0&&rd0.R<70?'gelb':lv);
 const rd=lv?Object.assign({},rd0||{R:null},{lv}):null;
 const ad=adapt(planned,rd,shin);
 const bad=f.filter(x=>x.q<0).map(x=>x.t),mid=f.filter(x=>x.q===0).map(x=>x.t);
 const list=a=>a.length>1?a.slice(0,-1).join(', ')+' und '+a[a.length-1]:a[0];
 let sum;
 if(!f.length)sum='Noch keine Werte von heute. Sobald Garmin synchronisiert hat, prüfe ich Schlaf, HRV, Body Battery, Ruhepuls und Belastung.';
 else if(ad.changed)sum=`${list(bad.length?bad:mid)} ${(bad.length?bad:mid).length>1?'sprechen':'spricht'} heute gegen die volle Einheit.`;
 else if(bad.length||mid.length)sum=`${list(bad.concat(mid))} nicht ganz optimal, aber im Rahmen – du kannst wie geplant trainieren.`;
 else sum='Alle Werte im grünen Bereich – trainiere wie geplant.';
 return {f,rd,lv,ad,sum,changed:ad.changed};
}
function recoBox(planned,dc){
 if(planned.type==='rest')return '';
 const a=dc.ad.s,L=dc.lv?LEVEL[dc.lv]:null;
 let main;
 if(planned.type==='run')main=dc.changed?`<b>${esc(KIND[a.kind].t)} · ${km(a.km)}</b><p>${esc(brief(a))}</p>`:`<b>Wie geplant</b><p>${esc(KIND[planned.kind].t)} · ${km(planned.km)}</p>`;
 else main=`<b>${dc.changed?'Angepasst':'Wie geplant'}</b>${dc.ad.note&&!/Check-in/.test(dc.ad.note)?`<p>${esc(dc.ad.note.replace(/^.*?:\s*/,'').replace(/^Wenig Erholung:\s*/,''))}</p>`:''}`;
 const why=dc.f.length?`<ul class="why">${dc.f.map(x=>`<li class="q${x.q<0?'b':(x.q>0?'g':'m')}"><span>${x.t}</span><em>${x.v}</em></li>`).join('')}</ul>`:'';
 return `<div class="reco${dc.changed?' chg':''}"><div class="rk"><span>Empfehlung nach Tagesform</span>${L?`<i style="background:${L.c}">${L.t}</i>`:''}</div>${main}<p class="rsum">${esc(dc.sum)}</p>${why}</div>`;
}
/* Zeitpunkt des letzten Garmin-Abrufs (GitHub) und wie alt er ist */
function gAge(){const t=GD&&GD.ts||state.settings.gLast;if(!t)return '';const m=Math.round((Date.now()-t)/60000),hh=new Date(t).toTimeString().slice(0,5);
 return `Garmin ${hh}${m<1?' · gerade eben':(m<60?` · vor ${m} min`:(m<1440?` · vor ${Math.floor(m/60)} h`:''))}`;}
/* Sprechblase über dem angetippten Balken/Punkt; mit dem Finger darüberfahren wechselt den Tag */
function chartPick(el){const svg=el.closest('svg'),w=el.closest('.cwrap');if(!svg||!w)return;const d=el.dataset;
 svg.querySelectorAll('.on').forEach(x=>x.classList.remove('on'));if(d.i!=null)svg.querySelectorAll(`.cbar[data-i="${d.i}"]`).forEach(x=>x.classList.add('on'));
 const m=svg.querySelector('.cmk');if(m&&d.cx){m.setAttribute('cx',d.cx);m.setAttribute('cy',d.cy);m.style.display='';}
 const parts=String(d.l||'').split('|'),hd=w.querySelector('.achh .cread');if(hd){hd.textContent=parts.join(': ');}
 let tip=w.querySelector('.ctip');if(!tip){tip=document.createElement('div');tip.className='ctip';w.appendChild(tip);}
 tip.innerHTML=parts.length>1?`<span>${esc(parts[0])}</span><b>${esc(parts[1])}</b>`:`<b>${esc(parts[0])}</b>`;
 const vb=svg.viewBox.baseVal,rs=svg.getBoundingClientRect(),rw=w.getBoundingClientRect(),x=rs.left-rw.left+(+d.cx)/vb.width*rs.width,y=rs.top-rw.top+(+d.cy)/vb.height*rs.height;
 tip.style.left=Math.max(4,Math.min(rw.width-tip.offsetWidth-4,x-tip.offsetWidth/2))+'px';tip.style.top=Math.max(0,y-tip.offsetHeight-12)+'px';tip.style.setProperty('--ax',(x-parseFloat(tip.style.left))+'px');tip.classList.add('show');}
document.addEventListener('pointermove',e=>{if(!(e.buttons||e.pointerType==='touch'))return;const svg=e.target.closest&&e.target.closest('.cwrap svg.chart');if(!svg)return;const hits=[...svg.querySelectorAll('.hit')];if(!hits.length)return;
 let best=null,bd=1e9;for(const h of hits){const r=h.getBoundingClientRect(),dx=Math.abs(r.left+r.width/2-e.clientX);if(dx<bd){bd=dx;best=h;}}if(best)chartPick(best);},{passive:true});
/* Tagesform: Bereitschaft gross, drei Ringe (Body Battery, Schlaf, HRV), darunter Zeilen mit Verlauf */
const sparkC=(vals,col,bar)=>{const p=vals.map((v,i)=>({v,i})).filter(x=>x.v!=null&&x.v>0);if(p.length<2)return '<span class="tfs none">noch kein Verlauf</span>';
 const lo=bar?0:Math.min(...p.map(x=>x.v)),hi=Math.max(...p.map(x=>x.v)),r=(hi-lo)||1,n=vals.length,X=i=>((i+.5)/n*300),Y=v=>(44-(v-lo)/r*38);
 if(bar)return `<svg class="tfs" viewBox="0 0 300 48" preserveAspectRatio="none" aria-hidden="true">${p.map(x=>`<rect x="${(X(x.i)-300/n*.32).toFixed(1)}" y="${Y(x.v).toFixed(1)}" width="${(300/n*.64).toFixed(1)}" height="${(46-Y(x.v)).toFixed(1)}" rx="2" fill="${col}" opacity="${x.i===n-1?1:.55}"/>`).join('')}</svg>`;
 const d=p.map((x,j)=>`${j?'L':'M'}${X(x.i).toFixed(1)},${Y(x.v).toFixed(1)}`).join(''),g='s'+Math.random().toString(36).slice(2,7),l=p[p.length-1];
 return `<svg class="tfs" viewBox="0 0 300 48" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".28"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs><path d="${d}L${X(l.i).toFixed(1)},48L${X(p[0].i).toFixed(1)},48Z" fill="url(#${g})"/><path d="${d}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/><circle cx="${X(l.i).toFixed(1)}" cy="${Y(l.v).toFixed(1)}" r="3.5" fill="${col}"/></svg>`;};
function tfRing(id,label,mid,sub,frac,col){const C=2*Math.PI*29,f=Math.max(0,Math.min(1,frac||0));
 return `<button class="tfg tbtn" data-act="metric" data-m="${id}"><svg viewBox="0 0 72 72" class="tfr" aria-hidden="true"><circle cx="36" cy="36" r="29" class="tfb"/><circle cx="36" cy="36" r="29" class="tff" style="stroke:${col}" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C*(1-f)).toFixed(1)}" transform="rotate(-90 36 36)"/></svg><b class="num">${mid}</b><span>${label}</span><em>${sub||'&nbsp;'}</em></button>`;}
/* Trainingszustand: Status, Belastung 7 Tage gegen Ø der letzten 4 Wochen (ACWR) als Skala, Erklärung, Balken 14 Tage */
const TZD={'Leistungsabbau':'Deutlich weniger Belastung als in den letzten Wochen – deine Form nimmt langsam ab.','Erholung':'Weniger Belastung als üblich – gut, um dich zu erholen.','Erhaltend':'Belastung im üblichen Rahmen – deine Form bleibt.','Produktiv':'Belastung passt und deine VO₂max steigt.','Unproduktiv':'Belastung ok, aber die VO₂max sinkt – evtl. zu wenig Erholung.','Überlastung':'Viel mehr Belastung als üblich – Verletzungsrisiko, Erholung einplanen.','Höchstform':'Gut erholt und in Form – ideal für Wettkämpfe.','Belastet':'Hohe Belastung, der Körper braucht Erholung.'};
function tzRow(ts,today){
 const col={'Produktiv':'#16a34a','Höchstform':'#16a34a','Erhaltend':'#2563eb','Erholung':'#0d9488','Unproduktiv':'#d97706','Leistungsabbau':'#d97706','Überlastung':'#dc2626','Belastet':'#dc2626'}[ts&&ts.t]||'#7c3aed';
 let ac=0,ch=0;for(let i=0;i<28;i++){const v=loadOn(key(addDays(today,-i)));if(i<7)ac+=v;ch+=v;}const avgW=ch/4,r=avgW?ac/avgW:null;
 const mx=2,pos=r==null?null:Math.min(r,mx)/mx*100;
 const zones=[[0,.8,'#cbd5e1'],[.8,1.3,'#22c55e'],[1.3,1.5,'#f59e0b'],[1.5,2,'#ef4444']];
 const gauge=r==null?'':`<div class="tzg"><div class="tzb">${zones.map(([a,b,c])=>`<i style="left:${a/mx*100}%;width:${(b-a)/mx*100}%;background:${c}"></i>`).join('')}<b style="left:${pos.toFixed(1)}%"></b></div><div class="tzl"><span>niedrig</span><span>optimal</span><span>hoch</span></div></div>
<div class="tzk"><div><span>Last 7 Tage</span><b class="num">${Math.round(ac)}</b></div><div><span>Ø Woche</span><b class="num">${Math.round(avgW)}</b></div><div><span>Verhältnis</span><b class="num">${Math.round(r*100)} %</b></div></div>`;
 return `<button class="tfrow tzrow tbtn" data-act="metric" data-m="load"><span class="tfl"><i style="background:${col}"></i><span><b>Trainingszustand</b><em>${ts?(ts.src==='Garmin'?'laut Garmin':'berechnet'):'zu wenig Daten'}</em></span></span><span class="tfv">${ts?`<span class="tzp" style="--c:${col}">${esc(ts.t)}</span>`:'<b>–</b>'}</span>${ts&&TZD[ts.t]?`<p class="tzd">${TZD[ts.t]}</p>`:''}${gauge}</button>`;
}
/* Bereiche und Farben wie auf der Garmin-Uhr (Trainingsbereitschaft, Schlaf, Body Battery, Stress, VO₂max Männer 20–29) */
const GZ={
 ready:{min:0,max:100,z:[[0,25,'#ef4444','Schlecht','Erhole dich'],[25,50,'#f59e0b','Niedrig','Nimm es ruhig'],[50,75,'#4ade80','Mässig','Höre auf deinen Körper'],[75,95,'#38bdf8','Hoch','Bereit fürs Training'],[95,100,'#c084fc','Optimal','Bereit für Höchstleistung']]},
 sleepScore:{min:0,max:100,z:[[0,60,'#ef4444','Schlecht'],[60,80,'#f59e0b','Mittelmässig'],[80,90,'#38bdf8','Gut'],[90,100,'#3b82f6','Ausgezeichnet']]},
 bb:{min:0,max:100,z:[[0,26,'#ef4444','Sehr niedrig'],[26,51,'#f59e0b','Niedrig'],[51,76,'#38bdf8','Mittel'],[76,100,'#3b82f6','Hoch']]},
 stress:{min:0,max:100,z:[[0,26,'#3b82f6','Ruhe'],[26,51,'#fbbf24','Gering'],[51,76,'#f59e0b','Mittel'],[76,100,'#ea580c','Hoch']]},
 vo2:{min:35,max:62,z:[[35,41.7,'#ef4444','Schlecht'],[41.7,45.4,'#f59e0b','Mässig'],[45.4,51.1,'#4ade80','Gut'],[51.1,55.4,'#38bdf8','Ausgezeichnet'],[55.4,62,'#c084fc','Überragend']]}};
const zoneOf=(id,v)=>{const g=typeof id==='string'?GZ[id]:id;if(!g||v==null)return null;const z=g.z.find(x=>v<x[1])||g.z[g.z.length-1];return {c:z[2],t:z[3],h:z[4]};};
/* Bogen wie auf der Uhr: 270°, farbige Bereiche, Strich beim Wert */
function zArc(id,v,size,center){const g=typeof id==='string'?GZ[id]:id,S=size||120,cx=S/2,cy=S/2,r=S*.4,sw=S*.085,a0=135,span=270,pol=a=>{const t=a*Math.PI/180;return [cx+r*Math.cos(t),cy+r*Math.sin(t)];};
 const ang=x=>a0+span*(Math.min(g.max,Math.max(g.min,x))-g.min)/(g.max-g.min),cur=zoneOf(id,v);
 const seg=g.z.map(([a,b,c])=>{const s0=ang(a)+1.6,s1=ang(b)-1.6,[x0,y0]=pol(s0),[x1,y1]=pol(s1);return `<path d="M${x0.toFixed(1)},${y0.toFixed(1)}A${r},${r} 0 ${s1-s0>180?1:0} 1 ${x1.toFixed(1)},${y1.toFixed(1)}" stroke="${c}" stroke-width="${sw.toFixed(1)}" fill="none" stroke-linecap="round" opacity="${v==null||(cur&&cur.c===c)?1:.32}"/>`;}).join('');
 let mk='';if(v!=null){const t=ang(v)*Math.PI/180,ri=r-sw*.95,ro=r+sw*.95;mk=`<line x1="${(cx+ri*Math.cos(t)).toFixed(1)}" y1="${(cy+ri*Math.sin(t)).toFixed(1)}" x2="${(cx+ro*Math.cos(t)).toFixed(1)}" y2="${(cy+ro*Math.sin(t)).toFixed(1)}" stroke="var(--card)" stroke-width="${(sw*.75).toFixed(1)}" stroke-linecap="round"/><line x1="${(cx+ri*Math.cos(t)).toFixed(1)}" y1="${(cy+ri*Math.sin(t)).toFixed(1)}" x2="${(cx+ro*Math.cos(t)).toFixed(1)}" y2="${(cy+ro*Math.sin(t)).toFixed(1)}" stroke="var(--ink)" stroke-width="${(sw*.32).toFixed(1)}" stroke-linecap="round"/>`;}
 return `<svg class="zarc" viewBox="0 0 ${S} ${S}" aria-hidden="true">${seg}${mk}${center||''}</svg>`;}
/* waagrechte Skala wie auf der Uhr (VO₂max, HRV) */
function zBar(zones,min,max,v){const pos=x=>((Math.min(max,Math.max(min,x))-min)/(max-min)*100).toFixed(1);
 return `<span class="zbar">${zones.map(([a,b,c])=>`<i style="left:${pos(a)}%;width:calc(${(pos(b)-pos(a)).toFixed(1)}% - 3px);background:${c}"></i>`).join('')}${v!=null?`<b style="left:${pos(v)}%"></b>`:''}</span>`;}
/* HRV wie auf der Uhr: Ausgangszustand grün, knapp darunter/darüber orange (unausgeglichen), weit darunter rot (niedrig).
   Strich = Ø 7 Tage (bestimmt den Status), Kreis = letzte Nacht */
function hrvRanges(lo,hi){const mn=Math.max(5,lo-15),mx=hi+15;return {mn,mx,z:[[mn,lo-7,'#ef4444'],[lo-7,lo,'#f59e0b'],[lo,hi,'#4ade80'],[hi,mx,'#f59e0b']]};}
function hrvBar(lo,hi,avg,night){const {mn,mx,z}=hrvRanges(lo,hi),pos=x=>((Math.min(mx,Math.max(mn,x))-mn)/(mx-mn)*100).toFixed(1);
 return `<span class="hbar" aria-label="Ausgangszustand ${Math.round(lo)}–${Math.round(hi)} ms"><span class="hseg">${z.map(([a,b,c])=>`<i style="left:${pos(a)}%;width:calc(${(pos(b)-pos(a)).toFixed(1)}% - 2px);background:${c}"></i>`).join('')}${night!=null?`<u style="left:${pos(night)}%"></u>`:''}${avg!=null?`<b style="left:${pos(avg)}%"></b>`:''}</span><span class="hticks"><em style="left:${pos(lo)}%">${Math.round(lo)}</em><em style="left:${pos(hi)}%">${Math.round(hi)}</em></span></span>`;}
function hrvChartZones(){const ks=GKEYS?GKEYS():[];for(let i=ks.length-1;i>=0;i--){const g=gday(ks[i]);if(g&&g.hrvBalLow&&g.hrvBalUp){const r=hrvRanges(g.hrvBalLow,g.hrvBalUp).z;r[0][0]=0;r[3][1]=300;return r;}}return null;}
function tagesform(rd,today){
 const T=key(today),G=gday(T)||{},lv=id=>mLast(id),HS={BALANCED:'Ausgeglichen',UNBALANCED:'Unausgeglichen',LOW:'Niedrig',POOR:'Schlecht'},HC={BALANCED:'var(--good)',UNBALANCED:'var(--warn)',LOW:'var(--bad)',POOR:'var(--bad)'};
 const hrvG=(G.hrvStatus||G.hrvBalLow?G:(()=>{const ks=GKEYS?GKEYS():[];for(let i=ks.length-1;i>=0;i--){const g=gday(ks[i]);if(g&&(g.hrvStatus||g.hrvBalLow))return g;}return {};})()),ts=trainStatus(),gR=G.trReady!=null?G.trReady:null;
 const vB=lv('bb'),vS=lv('sleepScore'),vSl=lv('sleep'),vH=lv('hrv'),vV=lv('vo2'),vSt=lv('steps'),vK=lv('kcal'),vW=lv('weight');
 const R=rd?Math.round(rd.R):null,zr=zoneOf('ready',R);
 const hero=`<button class="tfh2 tbtn" data-act="metric" data-m="ready"><span class="tft2">Trainingsbereitschaft</span>${zArc('ready',R,200,`<text x="100" y="104" text-anchor="middle" class="zn">${R!=null?R:'–'}</text><text x="100" y="134" text-anchor="middle" class="zt" style="fill:${zr?zr.c:'var(--mut)'}">${zr?zr.t:'keine Werte'}</text>`)}<span class="tfhint">${zr?zr.h:'Schlaf und HRV von heute fehlen noch'}</span>${rd&&rd.tr>=1?`<span class="mut sm">morgens ${Math.round(rd.R0)} · nach Training −${Math.round(rd.tr)}</span>`:''}<span class="lnk sm">Verlauf ›</span></button>`;
 const zb=vB?zoneOf('bb',vB.v):null,zs=vS?zoneOf('sleepScore',vS.v):null;
 const lo=hrvG.hrvBalLow,hi=hrvG.hrvBalUp;
 const HSC={BALANCED:'#4ade80',UNBALANCED:'#f59e0b',LOW:'#ef4444',POOR:'#ef4444'},hw=hrvG.hrvWeek||null;
 const old=k=>{const d=Math.round((parseKey(T)-parseKey(k))/864e5);return d===1?'von gestern':`vom ${fmtDM(parseKey(k))}`;};
 const tile=(id,label,arcId,v,mid,sub,z,st)=>`<button class="tfg2 tbtn${st?' stale':''}" data-act="metric" data-m="${id}">${zArc(arcId,v,96,`<text x="48" y="56" text-anchor="middle" class="zn2">${mid}</text>`)}<span>${label}</span><em style="color:${z?z.c:'var(--mut)'}">${z?z.t:'&nbsp;'}</em><small>${sub||'&nbsp;'}</small></button>`;
 /* HRV als Bogen wie Body Battery und Schlaf: Bereiche aus deinem Ausgangszustand, Strich = Ø 7 Tage (bestimmt den Status) */
 const hMain=hw||(vH&&vH.v),hg=lo&&hi?(()=>{const r=hrvRanges(lo,hi);return {min:r.mn,max:r.mx,z:r.z.map((z,i)=>[z[0],z[1],z[2],['Niedrig','Unausgeglichen','Ausgeglichen','Unausgeglichen'][i]])};})():null;
 const hSt=hrvG.hrvStatus?{c:HSC[hrvG.hrvStatus]||'var(--mut)',t:HS[hrvG.hrvStatus]||esc(hrvG.hrvStatus)}:(hg&&hMain?zoneOf(hg,hMain):null);
 const hSub=vH&&vH.k!==T?old(vH.k):(hw&&vH?`letzte Nacht ${Math.round(vH.v)}`:(lo&&hi?`Basis ${Math.round(lo)}–${Math.round(hi)}`:''));
 const hrvTile=`<button class="tfg2 tbtn${vH&&vH.k!==T?' stale':''}" data-act="metric" data-m="hrv">${hg?zArc(hg,hMain,96,`<text x="48" y="54" text-anchor="middle" class="zn2">${hMain?Math.round(hMain):'–'}</text><text x="48" y="69" text-anchor="middle" class="zu">ms</text>`):`<b class="hrvn num">${hMain?Math.round(hMain):'–'}</b>`}<span>HRV</span><em style="color:${hSt?hSt.c:'var(--mut)'}">${hSt?hSt.t:'&nbsp;'}</em><small>${hSub||'&nbsp;'}</small></button>`;
 const rings=`<div class="tfrings">${tile('bb','Body Battery','bb',vB?vB.v:null,vB?Math.round(vB.v):'–',vB&&vB.k!==T?old(vB.k):(G.bbNow>0&&G.bbWake>0?`morgens ${Math.round(G.bbWake)}`:''),zb,vB&&vB.k!==T)}${tile('sleepScore','Schlaf','sleepScore',vS?vS.v:null,vS?Math.round(vS.v):'–',vS&&vS.k!==T?old(vS.k):(G.sleepS?fmtH(G.sleepS)+' h':(vSl?hrs(vSl.v)+' h':'')),zs,vS&&vS.k!==T)}${hrvTile}</div>`;
 const TSC={'Produktiv':'var(--good)','Höchstform':'var(--good)','Erhaltend':'#2563eb','Erholung':'#0d9488','Unproduktiv':'var(--warn)','Leistungsabbau':'var(--warn)','Überlastung':'var(--bad)','Belastet':'var(--bad)'};
 const vo30=mSeries('vo2',45).find(p=>p.v!=null),voD=vV&&vo30?Math.round((vV.v-vo30.v)*10)/10:null;
 const w30=mSeries('weight',40).find(p=>p.v!=null),wD=vW&&w30&&w30.k!==vW.k?Math.round((vW.v-w30.v)*10)/10:null;
 const goal=G.stepGoal||10000,stT=vSt&&vSt.k===T?vSt.v:(vSt?vSt.v:0);
 const row=(id,label,val,unit,sub,col,extra,sp)=>`<button class="tfrow tbtn" data-act="metric" data-m="${id}"><span class="tfl"><i style="background:${col}"></i><span><b>${label}</b><em>${sub||'&nbsp;'}</em>${extra||''}</span></span><span class="tfv">${val}${unit?`<small>${unit}</small>`:''}</span>${sp||''}</button>`;
 const delta=(d,u,inv)=>d==null||d===0?'':`<span class="tfd ${(d>0)!==!!inv?'up':'dn'}">${d>0?'▲':'▼'} ${num(Math.abs(d))}${u}</span>`;
 const rows=[
  tzRow(ts,today),
  row('vo2','VO₂max',`<b class="num">${vV?num(Math.round(vV.v*10)/10):'–'}</b>`,'',vV?`<span style="color:${zoneOf('vo2',vV.v).c};font-weight:700">${zoneOf('vo2',vV.v).t}</span>${voD?' · 6 Wochen ':''}`:'',(vV?zoneOf('vo2',vV.v).c:'#ea580c'),voD?delta(voD,''):'',vV?zBar(GZ.vo2.z,GZ.vo2.min,GZ.vo2.max,vV.v).replace('class="zbar"','class="zbar wide"'):''),
  row('steps','Schritte',`<b class="num">${vSt?thou(stT):'–'}</b>`,'',vSt&&vSt.k===T?`heute · Ziel ${thou(goal)}`:(vSt?fmtDM(parseKey(vSt.k)):''),'#0ea5e9',vSt&&vSt.k===T?`<span class="tfbar"><i style="width:${Math.min(100,stT/goal*100).toFixed(0)}%"></i></span>`:'',sparkC(mSeries('steps',14).map(p=>p.v),'#0ea5e9',1)),
  row('kcal','Kalorien',`<b class="num">${vK?thou(vK.v):'–'}</b>`,'kcal',G.akcal!=null?`${thou(G.akcal)} aktiv`:'','#e11d48','',sparkC(mSeries('kcal',14).map(p=>p.v),'#e11d48',1)),
  row('weight','Gewicht',`<b class="num">${vW?num(Math.round(vW.v*10)/10):'–'}</b>`,'kg',vW?fmtDM(parseKey(vW.k)):'','#475569',wD?delta(wD,' kg',true):'',sparkC(mSeries('weight',90).map(p=>p.v),'#475569'))
 ].join('');
 return hero+rings+`<div class="tflist">${rows}</div>`;
}
let selDay=null;
function vToday(){
 const c=ctx(),today=sod(new Date()),tk=key(today),planned=effective(today,c,state.overrides),e=state.readiness[tk],dc=dayCheck(planned,today),rd=dc.rd||readiness(e,tk),f=info(planned),pdone=isDone(planned,today);
 let acts='';
 if(isDone(planned,today))acts=`<span class="donechip">${I.check} Erledigt</span><button class="btn sec" data-act="dayMenu" data-k="${tk}">${I.edit} Ändern</button>`;
 else if(planned.type==='gym')acts=`<button class="btn pri" data-act="start" data-t="${planned.t}">${I.play} Starten</button><button class="btn sec" data-act="dayMenu" data-k="${tk}">${I.edit} Ändern</button>`;
 else if(planned.type==='run')acts=`<button class="btn pri" data-act="logRun" data-k="${tk}">${I.pen} Eintragen</button><button class="btn sec" data-act="dayMenu" data-k="${tk}">${I.edit} Ändern</button>`;
 else if(planned.type==='hyrox')acts=`<button class="btn sec" data-act="dayMenu" data-k="${tk}">${I.edit} Ändern</button>`;
 else acts=sessionsOn(today).some(x=>x.t==='C')?`<span class="donechip">${I.check} Training C erledigt</span>`:`<button class="btn pri" data-act="start" data-t="C">${I.plus} Training C</button><button class="btn sec" data-act="dayMenu" data-k="${tk}">${I.edit} Ändern</button>`;
 const chips=(planned.type==='run'?runChips(planned,c.p):f.chips).map(x=>`<span class="chip">${esc(x)}</span>`).join('');
 const hero=`<section class="hero ${f.cls}${planned.type==='run'?' kh-'+planned.kind:''}"><div class="hk">${f.icon}<span>${planned.type!=='rest'?'Geplant · ':''}${esc(f.kicker)}</span></div><div class="hrow"><h2>${esc(f.title)}</h2>${f.big?`<div class="hbig num">${f.big}<small>km</small></div>`:''}</div>${planned.type==='run'?`<p class="hbrief">${esc(brief(planned))}</p><details class="hdet"><summary>Ablauf</summary><p>${esc(f.details)}</p></details>`:`<p>${esc(f.details)}</p>`}${chips?`<div class="chips">${chips}</div>`:''}${pdone?'':recoBox(planned,dc)}<div class="acts">${acts}</div></section>`;
 const recov=`<section class="card tf"><div class="chead"><h3>Tagesform</h3>${state.settings.gKey?(state.settings.gLast?`<span class="mut sm tfage">${gAge()}</span>`:''):`<button class="lnk" data-act="checkin">${e?'Werte ändern':'Check-in'}</button>`}</div>${(!state.settings.gKey&&(!e||e.src!=='garmin'))?`<button class="btn accent full gbtn" data-act="garminPaste">${I.check} Garmin-Daten übernehmen</button>`:''}${tagesform(rd,today)}</section>`;
 if(!selDay||weekStart(parseKey(selDay)).getTime()!==weekStart(today).getTime())selDay=tk;
 const SHORT={locker:'Z2',intervall:'Interv.',tempo:'Tempo',mp:'MP',longRun:'Long',test:'Test',erholung:'Erhol.',wettkampf:'Rennen'};
 let wkKm=0;
 const days=weekDates(today).map(d=>{const s=effective(d,c,state.overrides),k=key(d),dn=isDone(s,d);if(s.type==='run'&&!s.opt)wkKm+=s.km;
  const tag=s.type==='gym'?`<b>Gym</b><small>${s.t}</small>`:(s.type==='run'?`<b>${s.opt?'opt.':SHORT[s.kind]}</b><small>${num(s.km)} km</small>`:(s.type==='hyrox'?'<b>Hyrox</b>':'<b>Frei</b>'));
  const cls=s.type==='gym'?'t-gym g'+s.t+(s.mk?' t-mk':''):(s.type==='run'?(s.opt?'t-opt kc-'+s.kind:'t-run kc-'+s.kind):(s.type==='hyrox'?'t-hyx':'t-rest'));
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
  return `<section class="tcard2 g${t.id}"><div class="tch"><span class="tag${t.optional?' opt':''}">${t.id}</span><div class="tct"><h3>${t.title}${t.optional?' <span class="pill">optional</span>':''}</h3><p>${esc(t.focus)} · ${t.items.length} Übungen · ${t.min} min</p></div>${done.has(t.id)?`<span class="okchip">${I.check} diese Woche</span>`:(last?`<span class="mut sm nowrap">${fmtShort(new Date(last.ts))}</span>`:'')}</div><div class="exstrip">${strip}</div><button class="btn accent full" data-act="start" data-t="${t.id}">${I.play} ${act?'Training fortsetzen':'Training starten'}</button></section>`;}).join('');
 const hist=state.sessions.slice().sort((a,b)=>b.ts-a.ts).slice(0,8);
 const h=hist.length?`<ul class="list">${hist.map(s=>`<li><button class="row" data-act="showSession" data-id="${esc(s.id)}"><span><b>Training ${esc(s.t)}</b><small>${s.sets.length} Sätze · ${Math.round(s.dur/60)} min</small></span><span class="mut">${fmtShort(new Date(s.ts))} ${I.chev}</span></button></li>`).join('')}</ul>`:'<p class="empty">Noch keine Trainings.</p>';
 const lock=PACK||packBusy?'':`<section class="card packc"><h3>${I.lock||''} Deine update-Bilder</h3><p class="sm mut">${state.settings.packKey&&packErr?esc(packErr)+'. ':''}Sie sind verschlüsselt. Schlüssel einmal eingeben, dann erscheinen sie überall.</p><label class="field" for="gym-pack"><span>Bilder-Schlüssel</span><input type="password" id="gym-pack" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Schlüssel einfügen"></label></section>`;
 return cards+`<section class="card"><div class="chead"><h3>Verlauf</h3><span class="mut sm">${state.sessions.length} Trainings</span></div>${h}</section><div class="grid2 gbtns"><button class="btn line" data-act="browse">Alle Übungen</button><button class="btn line" data-act="newEx" data-mode="browse">${I.plus} Eigene Übung</button></div>`;
}

/* ================= Ansicht: Laufen ================= */
function weekBlock(ws,c,title){
 const items=weekDates(ws).map(d=>({d,s:effective(d,c,state.overrides)})).filter(x=>x.s.type==='run'||x.s.type==='hyrox');
 const tot=items.reduce((a,x)=>a+(x.s.type==='run'&&!x.s.opt?x.s.km:0),0),today=sod(new Date());
 if(!items.length)return `<div class="wkhead"><h3>${title}</h3></div><p class="mut sm">${key(ws)<PLAN_FIRST?'Keine Läufe geplant – dein Marathonplan startet am Sa 2. Jan mit 14 km.':'Keine Läufe geplant.'}</p>`;
 return `<div class="wkhead"><h3>${title}</h3><span class="num">${km(tot)}</span></div><ul class="rlist">${items.map(x=>{const r=x.s,k=key(x.d),can=x.d>=today,hy=r.type==='hyrox',kc=hy?'hyrox':r.kind,done=isDone(r,x.d),tag=can?'button':'div';
  return `<li><${tag} class="rrow kc-${kc}${r.opt?' opt':''}${done?' done':''}"${can?` data-act="dayMenu" data-k="${k}"`:''}><span class="rday"><b>${WD[dayIdx(x.d)]}</b><small>${fmtDM(x.d)}</small></span><span class="rmid"><span class="rpill">${hy?'Hyrox':(r.opt?'Optional':KSHORT[r.kind])}</span><small>${hy?'harte Einheit':esc(brief(r))}${state.overrides[k]?' · geändert':''}</small>${!hy&&k===key(today)&&!done?(()=>{const dc=dayCheck(r,today);return dc.changed?`<small class="radj">Heute nach Tagesform: ${esc(KIND[dc.ad.s.kind].t)} · ${km(dc.ad.s.km)}</small>`:'';})():''}</span><span class="rkm num">${hy?'':num(r.km)}${hy?'':'<small>km</small>'}${done?`<i class="rok">${I.check}</i>`:''}</span></${tag}></li>`;}).join('')}</ul>`;
}
/* Wo stehe ich? Plan bis heute gegen gelaufen, Wochenumfang, Prognose aus VO2max */
function standCard(c,today){
 const tk=key(today),runs=allRuns();
 const rows=PLAN_ROWS.filter(r=>r[1]!=='RACE');
 const due=rows.filter(r=>r[0]<=tk),done=due.filter(r=>{const d=parseKey(r[0]),x=effective(d,c,state.overrides);return x.type==='run'&&isDone(x,d);}).length;
 const planKm=due.reduce((a,r)=>a+planRun(r,c).km,0),ranKm=runs.filter(r=>r.day>=PLAN_FIRST&&r.day<=tk).reduce((a,r)=>a+r.km,0);
 const longest=runs.filter(r=>r.day>=PLAN_FIRST).reduce((m,r)=>Math.max(m,r.km),0);
 const weeks=PLAN_WEEKS.map(w=>parseKey(w[0]));
 const wk=weeks.map(w=>{const k0=key(w),k1=key(addDays(w,7));const plan=weekDates(w).map(d=>PLAN_MAP[key(d)]).filter(Boolean).reduce((a,r)=>a+planRun(r,c).km,0);const ran=runs.filter(r=>r.day>=k0&&r.day<k1).reduce((a,r)=>a+r.km,0);return {w,plan,ran,past:k0<=tk,now:k0<=tk&&tk<k1};});
 const mx=Math.max(10,...wk.map(x=>Math.max(x.plan,x.ran)));
 const bars=wk.map((x,i)=>`<div class="wcol${x.now?' now':''}"><div class="wbar"><i class="pl" style="height:${(x.plan/mx*100).toFixed(1)}%"></i>${x.past?`<i class="dn" style="height:${(x.ran/mx*100).toFixed(1)}%"></i>`:''}</div><span>${i===0?'Start':(i===wk.length-1?'Rennen':(i%3===0?'W'+i:''))}</span></div>`).join('');
 const fc=marathonForecast(),fd=Math.round((fc.sec-c.target*60)/60);const prog=`<button class="tbtn kfc" data-act="fcInfo"><span>Marathon-Prognose</span><b class="num">${hm(fc.sec/60)}</b><em>${fc.src==='Garmin-Prognose'?'Garmin':esc(fc.src)} · ${fd===0?'genau im Ziel':(fd<0?`${-fd} min schneller`:`${fd} min langsamer`)}</em></button>`;
 const pct=due.length?Math.round(done/due.length*100):0;
 return `<section class="card stand"><div class="chead"><h3>Wo du stehst</h3><span class="mut sm">${due.length?`${pct} % der fälligen Läufe`:'Plan startet am 2. Jan'}</span></div>
<div class="kpis flat k3s"><div><span>Läufe erledigt</span><b class="num">${done}/${PLAN_COUNT}</b><em>${due.length?`${due.length} fällig`:'noch keiner fällig'}</em></div><div><span>Kilometer</span><b class="num">${thou(ranKm)}</b><em>von ${thou(planKm)} geplant</em></div><div><span>Längster Lauf</span><b class="num">${longest?num(Math.round(longest*10)/10):'–'}</b><em>Ziel 32 km am 20.3.</em></div>${prog}</div>
<div class="chead" style="margin-top:12px"><h4 style="margin:0">Wochenumfang Plan</h4><span class="legend2"><i class="dn"></i>gelaufen <i class="pl"></i>geplant</span></div><div class="wchart plan15" style="grid-template-columns:repeat(${wk.length},1fr)">${bars}</div></section>`;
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
 const fc=marathonForecast(),gap=(c.target*60-fc.sec)/fc.sec*100;
 const predTxt=`Prognose <span class="num pb">${hm(fc.sec/60)}</span> · ${gap<-3?'Ziel ambitioniert':(gap>3?'Ziel vorsichtig':'Ziel passt')}`;
 return `<section class="race"><div class="rtop"><div class="big num">${Math.max(0,days)}</div><div><b>${days>=0?'Tage bis zum':'Vorbei:'} ${esc(c.raceName)}</b><p>${fmtLong(c.race)} ${c.race.getFullYear()} · Ziel ${hm(c.target)}</p></div></div><div class="pred"><span>${predTxt}</span><span class="pdone">Erledigt <span class="num pb">${doneN}/${PLAN_COUNT}</span></span></div></section>
<div class="paces"><div class="pc kc-mp"><span>MP</span><b class="num">${mmss(p.mp)}</b></div><div class="pc kc-locker"><span>Zone 2</span><b class="num">${mmss(p.ef)}–${mmss(p.es)}</b></div><div class="pc kc-tempo"><span>Tempo</span><b class="num">${mmss(p.thr)}–${mmss(p.thr2)}</b></div><div class="pc kc-intervall"><span>Intervalle</span><b class="num">${mmss(p.int)}–${mmss(p.int2)}</b></div></div>
<section class="card">${weekBlock(thisW,c,planWeek(thisW)?'Diese Woche · '+planWeek(thisW):'Diese Woche')}<div class="klegend"><span class="kc-intervall">Intervall</span><span class="kc-tempo">Tempo</span><span class="kc-mp">MP</span><span class="kc-locker">Zone 2</span><span class="kc-longRun">Long Run</span><span class="kc-test">Test/Rennen</span></div></section>
${standCard(c,today)}
${stairs}
<section class="card">${weekBlock(addDays(thisW,7),c,planWeek(addDays(thisW,7))?'Nächste Woche · '+planWeek(addDays(thisW,7)):'Nächste Woche')}${rest.length?`<details><summary>Alle Wochen bis zum Rennen</summary>${rest.map(w=>`<div style="margin-top:14px">${weekBlock(w,c,wt(w))}</div>`).join('')}</details>`:''}</section>
<section class="card"><h3>Letzte Läufe</h3>${recent.length?`<ul class="runs">${recent.map(r=>`<li${r.gid&&GD&&Array.isArray(GD.acts)&&GD.acts.some(x=>String(x.id)===String(r.gid))?` class="tap" data-act="openAct" data-id="${esc(r.gid)}"`:''}><div class="rlog"><b>${WD[dayIdx(parseKey(r.day))]}</b><div>${esc(KIND[r.kind].t)} · ${fmtDM(parseKey(r.day))}<small>${r.min?`${Math.round(r.min)} min · ${mmss(Math.round(r.min*60/r.km))} /km`:'ohne Zeit'}${r.shin?` · Schienbein ${r.shin}/10`:''}${r.note?' · '+esc(r.note):''}</small></div><span class="k num">${km(r.km)}<button class="del" data-act="delRun" data-id="${esc(r.id)}" aria-label="Lauf löschen">${I.x}</button></span></div></li>`).join('')}</ul>`:'<p class="empty">Noch keine Läufe eingetragen.</p>'}</section>
<details class="card"><summary>Regeln aus deinem Plan</summary><div class="formula"><p><b>Tempi:</b> Intervalle 4:15–4:30, Tempo 4:40–4:45, MP = Zielzeit ÷ 42,195 km = ${mmss(p.mp)}, Zone 2 und Long Run 5:45–6:15 /km. Zone 2 = Garmin-Pulszone 2, Plaudertempo – der Puls zählt.</p><p><b>Intervalle, Tempo und MP:</b> je 2 km ein- und auslaufen in Z2 (in den Kilometern eingerechnet).</p><p><b>Schienbein schonen:</b> Wadenheben und Fussheber im Gym. Meldest du nach einem Lauf 3/10 oder mehr, werden Intervalle 10 Tage lang zu Z2-Läufen – oder du machst sie auf der Finnenbahn.</p><p><b>Einheit verschoben?</b> Nie zwei harte Tage am Stück. Im Zweifel die Einheit als Z2-Lauf machen.</p><p><b>HM-Test 27.2.:</b> ≤ 1:41 → 3:30 realistisch. Ab 1:43 → Ziel 3:35–3:40, MP 5:05–5:10 /km.</p><p><b>Prognose:</b> aus der 10-km-Bestzeit nach Daniels (VDOT ${num(Math.round(p.vd*10)/10)}).</p></div></details>`;
}

/* ================= Ansicht: Statistik ================= */
let statsEx='',progRO=null;
/* Körperkarte: Muskelformen aus react-body-highlighter (MIT-Lizenz, Copyright (c) 2020 GV79) */
/* 3D-Körper: gerenderte Figur (MakeHuman, CC0) + Muskelflächen als Vektorpfade */
const BODY3={"front":{"w":473,"h":1144,"p":[["schulterVorne","M346.5,190L345.5,198L343.5,200L344.5,201.5L344.5,204L342,217L341.5,227.5L353,252.5L355,258.5L356,269L357.5,274L359.5,274L361.5,269.5L364,267L367,267L374,271.5L383,280L401.5,275.5L402.5,274.5L404,268.5L410.5,252L412.5,239L411.5,225L408.5,215L405,208L402.5,204.5L395,197.5L389,194L383.5,192L374,190L367.5,189.5L355,190L348,191.5Z"],["schulterVorne","M185,194L163.5,194L155.5,195.5L143.5,200.5L142.5,199.5L135.5,206L132,211L126.5,222.5L122.5,236.5L124,237L123.5,246.5L124.5,257L129,272.5L129.5,278L130.5,279.5L141.5,282.5L148.5,283.5L159.5,274L164,271L168.5,269.5L169,268.5L167,262L167.5,255.5L172.5,241.5L178.5,229L181.5,209.5L183,204.5L185,203L183.5,202Z"],["schulterSeite","M358,274.5L361.5,280.5L361.5,282.5L363.5,281.5L366,283.5L365.5,285L370,285L370.5,282L371,285L372,285L378,282L383.5,280.5L382,280L371.5,270L367,267.5L364,267.5L362,269.5L360,274L359,275Z M351,179L349,181.5L346.5,189.5L348,191L355,189.5L367.5,189L374,189.5L383.5,191.5L389,193.5L395,197L403,204.5L405.5,208L409,215L412,225L413,239L411,252L404.5,268.5L403,274.5L402,275.5L414.5,274L421.5,272L426,269L428,269.5L426,249.5L422.5,233L417,218L408.5,203.5L399,194.5L388,188.5L357,177.5L354.5,177.5Z"],["schulterSeite","M169,269L168,270.5L165,271L159.5,274.5L149.5,283.5L148,284L163.5,287.5L171,288L172,287L172,282.5Z M122.5,237L119.5,254.5L118.5,277.5L120.5,277L123,278.5L131,280L129,278L128.5,272.5L124,257L123,246.5L123.5,237Z M188.5,184L186.5,181.5L183.5,182L154,193L147,196.5L143,200L149.5,197L160,194L184.5,194L185.5,193Z"],["brust","M343.5,200.5L342.5,202L317.5,204.5L281.5,203.5L280,204.5L278.5,203L278.5,204.5L273.5,209L259.5,219L257,219L258,220L258,222.5L255.5,237L254,255.5L254.5,309.5L256,311.5L268.5,318L281.5,323L292,325L299.5,325L306,324L319,318.5L326,313.5L334.5,306L355.5,284.5L358,284L363,285L361.5,284L361,280.5L358.5,277L356,271L354.5,258.5L352.5,252.5L341,227.5L341.5,217L344,204Z"],["brust","M184.5,203.5L183,205.5L179,229L170,249L167.5,258.5L168,265L169.5,268.5L172.5,282.5L172.5,287L171.5,288L173.5,290L180,303L185,310L193.5,318L204,324L212.5,326L221,325.5L230,323L244,316.5L253.5,311L255,311L254,309.5L253.5,294.5L253.5,255.5L255,237L257.5,220L242.5,206.5L242.5,204L241.5,205L232.5,204.5L213,206.5L202,206.5L186.5,205.5Z"],["ruecken","M280.5,174.5L280.5,192L279,200.5L279,203.5L280,204L281.5,203L317.5,204L339.5,202L343,201L343,200L285,171.5L282.5,172Z"],["ruecken","M243.5,174L242.5,173L239.5,173.5L236,176.5L224,184L185.5,203L185,204L186.5,205L202,206L213,206L232.5,204L241.5,204.5L242.5,203.5L243.5,199.5L244.5,188.5L244.5,178Z"],["bauch","M253.5,311.5L255,312.5L255,358.5L257,360L286.5,358.5L308.5,356.5L310,355.5L310.5,353L306,327L306,325L307,324L299.5,325.5L292,325.5L285.5,324.5L273,320.5L255.5,311.5Z"],["bauch","M254.5,312.5L252.5,312L237,320.5L225.5,325L217.5,326.5L212.5,326.5L206.5,325L208,326.5L208,357L232.5,359.5L256.5,360L254.5,358.5Z"],["bauch","M310.5,355L308.5,357L279.5,359.5L254,360.5L255.5,362L256.5,401L278.5,401L306.5,398.5L313.5,397L314,385.5Z"],["bauch","M207,356L207,362L204.5,385L204.5,396.5L205.5,398L228.5,401L257,401.5L255.5,400L255.5,379L254.5,361L246.5,360L218,359L209,358Z"],["bauch","M314,396.5L313.5,397.5L310.5,398.5L297.5,400L269.5,402L254.5,402L256,403.5L256.5,441.5L278,441.5L311.5,438L313,436.5Z"],["bauch","M204.5,397L205,404.5L203.5,437L205,438.5L230,441.5L257,442L255.5,440.5L255,402.5L217.5,400.5L206.5,399Z"],["bauch","M313,437L311.5,438.5L296,440.5L269,442.5L254.5,442.5L256,444L255,459.5L255,482.5L253.5,484L275,483.5L280.5,482.5L290,470.5L293.5,468.5L293,467L312,445L313,442.5Z"],["bauch","M203.5,437.5L204,446L218.5,467L217.5,468.5L221,470.5L230,482.5L235,483.5L254,483.5L255.5,446.5L255,443L219,441L205,439Z"],["bauch","M369,285L355.5,285L334.5,306.5L326,314L319,319L312,322.5L308,323.5L306.5,325L311,353L313,376.5L314.5,385.5L313.5,442.5L310.5,447.5L293.5,467L294,468.5L357.5,469L359,467.5L356,453.5L351,436.5L346,404.5L345.5,395.5L347,386.5L354.5,367.5L367.5,321L370,305.5L370,285.5Z"],["bauch","M171,288.5L172.5,290L173.5,298.5L173.5,316L174.5,323L187.5,372L190,387L190,397.5L188.5,413L182,442.5L179.5,468L180.5,469L217,468.5L218,467L203,444.5L204.5,404.5L204,385L207,355.5L207.5,326.5L206,325L198,321.5L193.5,318.5L184.5,310L178,300.5L173,290Z"],["bizeps","M426,269.5L423.5,271.5L418.5,273.5L411.5,275L404,275.5L387,279.5L373,284.5L371.5,286L371.5,290.5L376,318L387,340L394,361.5L397.5,369.5L400,379.5L400,389.5L400,388.5L403,386L421,380L442,374.5L446.5,374L448,375L439.5,356.5L435.5,343L433.5,329L432,309.5L430,309L426,288L425,278L425,271Z"],["bizeps","M119,277.5L118,281L118,287L115.5,303.5L105,346L100,359.5L89,378L90.5,377.5L107.5,383L134,389.5L137,391.5L140.5,379.5L146.5,367.5L153,350L156.5,344L155.5,344L156,340.5L164.5,323L166.5,316L170,291.5L172,291L172,290L170.5,288.5L158.5,287L137,281.5L125,279.5Z"],["trizeps","M426.5,269.5L425.5,271L426.5,288L430.5,309L432,309L428,270Z"],["trizeps","M172,291.5L170.5,291.5L170.5,295L166,320L156.5,340.5L156,344L168,327L173,317L173,298.5Z"],["unterarme","M402,387L400.5,388.5L401,397.5L405.5,419.5L408,428L414.5,442L429,463.5L435,476.5L438.5,487.5L440,488L442.5,485L445,483.5L452.5,482.5L458.5,485L463,490.5L464,493.5L465,493.5L465.5,491.5L464.5,485L461.5,473L459,458L458.5,415L457.5,406L453.5,389.5L448,375.5L446.5,374.5L439.5,375.5L421,380.5Z"],["unterarme","M135.5,390.5L107.5,383.5L90.5,378L88,379.5L81.5,390L73.5,405.5L54.5,448L34.5,481L34.5,483L40,483L45,486L47.5,492.5L50,496L50.5,498.5L52.5,497.5L56,492.5L66,482L105.5,444L114,434L123.5,419.5L134,399.5L136.5,393L136.5,391.5Z"],["beine","M359.5,519.5L356.5,521L332.5,521L320,523.5L309,528L310.5,529L307,551.5L302.5,587L299.5,620.5L299,660.5L300,673L305,707L312,740L310.5,741L318,767L331,803L331,802L332,801.5L340,817.5L343,819.5L338,812L333.5,802.5L331,794.5L330.5,786.5L331.5,781L334,774.5L340.5,767L347.5,763.5L355.5,763L354.5,761.5L354.5,727L359.5,635L360.5,604L360,563L358,535L358,521Z"],["beine","M172,520.5L170,522L168.5,535.5L165,548L166.5,549.5L162.5,570L159.5,595L158,625.5L159,665.5L161.5,699.5L167,749L167.5,758L166.5,759.5L171,759.5L174.5,760.5L180,763.5L186,769L192.5,779.5L195.5,789L195.5,803L193,808.5L189,813L189.5,814L187,816L191,815.5L193,814L202.5,793L206.5,781L213,751L219,702.5L220,685L220,655.5L216,609L205,529.5L206.5,527.5L194.5,523L185.5,521Z"],["beine","M361.5,518L358.5,521L358.5,535L361,578.5L361,604L359.5,645L355.5,712.5L355,761.5L356,763L363.5,765L371,769.5L377.5,776L379.5,779L382,787L382,796.5L379.5,805.5L382,806L387.5,803L390.5,793.5L390.5,787.5L386,772L382.5,754.5L379.5,723.5L379.5,696L383.5,655.5L384.5,637L383.5,599.5L381.5,584L379,573.5L374,557.5L367,539L364.5,529L363,518Z"],["beine","M166,549L165,549L164,551L155,583L152.5,598L150.5,620L150,646.5L155,734.5L155,755.5L153.5,767L149,789.5L149,798L151,800.5L152.5,800L152.5,781L155.5,767.5L160.5,761.5L166,759.5L167,758L165.5,737.5L160,688L157.5,641.5L157.5,625.5L159,595L162,570Z"],["beine","M298.5,638L292.5,652.5L291,659.5L291,665L289,666.5L305,720L310.5,740L311.5,740L304.5,707L301,685.5L298.5,660.5Z"],["beine","M219,637L220.5,655.5L220.5,685L219,708L214.5,745L209,773L206,784.5L203,793L193.5,814L191.5,815.5L197.5,815.5L199.5,813.5L211.5,785.5L213.5,782.5L214.5,783.5L225.5,740L242.5,685L241,684.5L240.5,675.5L237.5,665.5L231.5,654Z"],["beine","M308.5,528L305.5,529.5L300.5,534.5L294.5,542.5L275.5,563L273.5,567.5L275.5,578L277.5,599.5L282.5,634.5L285.5,651.5L289,665.5L290.5,665L291,656.5L293.5,648L298.5,637.5L299.5,613L302,587L306,555L310,529Z"],["beine","M214,783L212,785.5L201,811.5L198,815.5L198.5,816L201,816L203.5,814L206,813.5L205,812L207,809L209.5,802.5Z M206.5,528L205.5,529.5L214.5,592.5L219,636.5L228,648L233.5,656.5L238,665.5L240,671.5L241.5,678.5L241.5,684.5L243,684.5L249,661L253,639L258.5,598L260.5,579L260.5,572.5L259,570.5L240.5,558L225.5,544.5L213,531L208,528Z"],["schienbein","M349,821L350.5,822L352,826L357.5,850L366,912L375,967.5L380.5,1020.5L381,1037.5L379.5,1038.5L382.5,1040L386,1040.5L398.5,1040.5L405,1039.5L407.5,1038.5L410,1035.5L408,1035L408,1030.5L409.5,1030L409.5,1016.5L408,1016L409.5,894L407.5,869.5L403.5,849L394.5,821.5L394.5,820L395.5,819L376.5,821.5Z"],["schienbein","M144,814L142.5,816L134.5,843L132,856.5L130.5,870.5L130,900L133.5,985L133.5,1018.5L132.5,1028L135,1030L140,1031L153.5,1031L155.5,1030.5L154,1029L175.5,826L176.5,818.5L178,817L158,817Z"],["waden","M337.5,819.5L337,822.5L340,833.5L342,845.5L345,881L349,909.5L353,926L364.5,960L372,987.5L377.5,1016L378.5,1025.5L378.5,1037.5L380,1038L380,1020.5L377,987L356,844.5L353.5,833L350,822L342.5,819.5Z M397.5,818.5L395,820L395,821.5L400.5,837L405,853L407.5,866L409.5,884L410,924.5L409,949L408.5,1016L410,1016L410.5,977L415,900L414.5,875.5L411.5,852L408.5,840L401,819.5L400,818.5Z"],["waden","M206.5,814L204.5,814L201,816.5L188.5,816L178.5,817L177,818.5L154.5,1029L156,1030.5L160,1029.5L165,1026L171.5,988L175,973L185.5,940.5L196.5,914L203,892L206.5,867.5Z"]]},"back":{"w":431,"h":1144,"p":[["schulterHinten","M163,180.5L162,182L146.5,186L130.5,192L119,198.5L110.5,206.5L106.5,212.5L102,221.5L98.5,232L96.5,244.5L96.5,258.5L97,264L98,265.5L115,268.5L141.5,269L150,272L153,275L153.5,276.5L155,276.5L157,271.5L161,252.5L166.5,236L170,219L170.5,208L169.5,199L170.5,197.5L168.5,195.5L166.5,187Z"],["schulterHinten","M335.5,184L338,199.5L336.5,201.5L337.5,202L338.5,204.5L340,218L348.5,255L348.5,266L346,276L346,279L347.5,279.5L353,275.5L363.5,272.5L389.5,272.5L398,271L399,270L400.5,271L399,254L395.5,238L390.5,225L383,211.5L375,203L365.5,196.5L342,185.5L342,187L337,186Z"],["schulterSeite","M162.5,179.5L160,178.5L125.5,191.5L114.5,198.5L108,205.5L101.5,217L96.5,231L93,249.5L91.5,269L92,267.5L94,266L98.5,266L96.5,264L96,258.5L96,244.5L97,237L101.5,221.5L106,212.5L110,206.5L117,199.5L123.5,195L140.5,187.5L162,181.5Z"],["bauch","M152.5,287.5L152,294L149.5,305L150,320L152.5,332.5L165,377L167,391.5L166.5,405L165,416.5L159,443.5L156,468L157,469L162.5,469L165.5,466.5L164,464.5L165,454.5L168.5,440L170.5,424L173.5,411L177.5,398.5L178.5,390L177,382L174,375L170,362L166.5,341.5L165,337L160,328.5L155.5,316L153.5,307L154,287.5Z"],["ruecken","M203,166L199,168.5L198.5,172L181.5,193L177,197.5L171,198L170,199L171,213L169.5,225.5L158,267L157,273L158.5,273.5L158.5,275.5L157.5,278.5L153.5,283L152.5,287L154,287L154.5,288.5L156,287L172.5,285.5L197.5,285.5L219.5,311L243.5,344.5L246,347L255.5,347.5L257,346L257.5,264.5L254.5,207L252,181.5L251,177.5L251,166.5L252.5,165L211.5,165Z"],["ruecken","M253,165L251.5,166.5L251.5,177.5L252.5,181.5L255,207L258,264.5L257.5,346L256,347.5L268.5,347.5L290.5,323L318.5,287.5L325,287L338.5,288L343,289.5L345,289L346.5,286L345,285L345,283.5L346,283L345,279.5L348,266L348,255L344.5,238L341,225.5L338.5,212L338,204.5L337,202L331.5,201L314,184.5L296.5,170.5L288.5,167L279,166Z"],["rueckenUnten","M254,398.5L253,398.5L192,456.5L192,464L190.5,465.5L192.5,467.5L193,481.5L192,483.5L193.5,484.5L194,486.5L251,487L253,488.5L254,487L256,487L254.5,485.5L254.5,460.5L253.5,442.5L253.5,409L254.5,402.5Z"],["rueckenUnten","M254,397.5L253.5,398L255,399L254,409L254,442.5L255.5,486.5L257.5,488.5L259.5,487L316.5,486.5L317,484.5L318.5,483.5L316.5,480.5L316,468L317.5,466.5L315.5,464.5L315.5,460L314.5,456.5L288,430.5L280,421.5L256.5,398Z"],["lat","M196.5,285.5L165.5,286.5L156,287.5L154.5,289L154,307L155,312L159,325L165.5,337L167,341.5L170.5,362L174.5,375L177.5,382L179,390L178,398.5L174,411L171,424L169,440L165.5,454.5L164.5,464.5L166,466L191,465L191.5,456.5L254,397L256,397.5L255,396L256.5,349.5L258,348L246,347.5L243,344.5L219,311L199,287.5Z"],["lat","M319.5,287.5L316.5,290L298.5,314L270,347L268.5,348L257.5,348.5L255.5,396L257,398.5L315,456.5L316.5,465.5L331.5,466L332.5,465L332,460L327.5,446L324.5,433L320.5,404.5L320.5,392.5L323.5,381.5L329.5,366.5L334.5,345.5L342.5,321L344.5,309.5L345,289.5L343,290L338.5,288.5Z"],["gesaess","M191.5,483.5L186.5,488L180,496.5L174.5,507L172.5,512.5L170.5,521.5L170,531L168.5,532L171,537.5L171.5,542L174,550L179,560.5L184.5,568.5L191.5,576L199,581.5L205,584.5L212,586.5L221.5,586.5L228,584.5L234.5,580L236,580.5L237,573.5L241.5,568.5L245.5,568.5L247.5,567.5L249.5,568L249,567L251,563L253,549.5L255,526.5L255.5,490.5L254.5,490.5L251,487.5L195,487.5Z"],["gesaess","M319,484L318,484L317,486.5L315.5,487.5L259.5,487.5L256,490.5L255,534L252,561L249.5,567L250.5,568.5L252,568.5L253,569.5L252.5,572L254.5,575.5L266.5,581.5L273.5,584L283,586L295,586L306.5,583L312.5,580L318,576L324,569.5L327,565L331.5,555L334,544L334.5,534.5L336,527.5L334.5,527L334.5,521.5L333,511L330,501L325.5,492Z"],["bizeps","M83,327.5L79.5,344L76,354.5L69,369L64,377L65.5,376L70,376.5L72,374.5L72.5,371L79.5,350Z"],["bizeps","M360,343L371,376.5L371.5,393L372.5,391.5L376,391L377.5,389L372.5,375L367,363Z"],["trizeps","M158,273.5L156.5,273.5L155.5,276.5L153.5,277L150,272.5L141.5,269.5L115,269L100.5,266.5L94,266.5L92.5,267.5L91.5,269.5L91.5,277L89.5,295.5L84.5,320L81,345.5L78,357L73,371L72.5,374.5L70.5,376.5L101,384L107,386L111.5,389L115,377.5L121,365L128,346L134.5,334.5L142.5,323L146,316L149.5,304.5L152.5,284L157,278.5Z"],["trizeps","M399.5,271L389.5,273L363.5,273L353,276L349.5,278L346.5,281.5L347.5,285L345.5,289.5L345.5,293L350.5,321L362.5,347.5L367.5,363L375,380L378,389L377,390.5L390.5,387.5L416.5,379.5L410.5,362L407,348.5L405.5,334.5L404.5,305L401.5,282L401,272.5Z"],["unterarme","M110,388L101,384.5L74,377.5L65.5,376.5L63.5,378L56.5,391L52,401.5L46.5,417L36,452L17.5,494L16.5,498.5L16.5,503.5L17.5,506.5L20,509.5L23,511L29,511L32.5,510L36,507L39,498L45,488.5L61.5,469L83.5,445.5L90.5,436.5L99,422L107,405L111.5,392.5L111.5,389.5Z"],["unterarme","M417,380L390.5,388L372.5,392L371.5,393.5L372.5,407L375.5,428L380,442L388.5,457L393.5,468.5L397,485.5L396,493.5L401,504L406.5,509L411.5,510.5L416,510.5L419.5,508L420.5,506L421.5,499L421.5,485L420,474.5L420,456.5L424,428.5L424.5,412.5L423.5,403L421,390.5L418.5,382Z"],["beine","M151,516L148.5,516.5L147.5,518L145,536.5L131.5,582.5L129,598L127,627L127.5,655.5L129.5,678L131.5,723L131.5,749.5L129,768L125.5,783.5L126.5,785L131,784.5L137.5,788L137,786.5L142.5,767L145.5,748.5L149.5,679L154,629.5L157,605.5L159,578.5L166.5,533L168,532L161,518.5Z"],["beine","M337,524.5L335.5,534L336.5,534L337.5,536L343.5,572L345,604L348,639L350,685.5L350,745L352.5,761L359,781.5L359,783L358,784L362,780.5L363,777.5L359,764L355.5,745.5L353.5,725L352.5,703L353.5,681.5L357.5,641.5L357,597L355.5,584.5L352,569L341,537L338.5,524.5Z"],["beine","M270.5,683L294.5,765.5L287,734L282,718.5L275.5,694Z"],["beine","M235.5,580.5L234.5,580.5L228,585L220.5,587L221.5,588L221.5,589.5L219.5,595.5L218,605.5L215.5,650.5L211.5,684L207.5,704L195,750.5L188,793L192.5,777.5L201.5,740L216,695L224.5,663L230,632L235.5,589Z"],["beine","M251.5,571.5L250.5,573L252.5,585L254.5,606L260,642L264.5,662.5L270,681.5L276,694L282.5,718.5L287.5,734L297,773L305,793.5L307,800.5L309,801L310,798.5L308.5,797.5L307.5,793L302.5,750L294,709L290,683.5L287,648.5L285.5,603.5L284,592L283,589.5L283,587.5L284,586.5L273.5,584.5L266.5,582L254.5,576Z"],["beine","M168.5,532.5L167,533L159.5,578.5L157.5,605.5L154.5,629.5L150,679L147.5,729L145.5,753L141.5,773.5L137.5,786.5L138.5,788L144,790L147.5,790L155,786.5L162,788.5L165,788.5L170,785L168.5,784L169,757L177.5,699L186,605.5L191,578.5L192.5,577.5L186,571L178.5,560.5L173.5,550L171,542L170.5,537.5Z"],["beine","M335,534.5L334,547L330.5,559L324.5,569.5L317.5,576.5L319,578L320.5,604.5L327.5,690L331.5,753.5L334,780.5L332.5,782L338.5,785L344.5,783L348,783L351,785L355.5,785.5L358.5,783L358.5,781.5L352,761L349.5,745L349,670.5L347,631.5L344.5,604L343.5,576.5L336.5,534.5Z"],["beine","M193,577.5L191.5,578.5L186.5,605.5L178.5,694.5L174.5,725.5L170.5,748.5L169,764L169,784L170.5,785L175,784L181,786L183,788.5L185,797L186.5,797L187.5,793.5L194.5,750.5L203.5,718L210.5,687L214.5,656.5L217.5,605.5L219,595.5L221,589.5L221,588L220,587L212,587L205,585L199,582Z"],["beine","M317.5,577L312.5,580.5L300.5,585.5L295,586.5L284.5,586.5L283.5,587.5L286,603.5L288,657L291,687.5L294.5,709L302.5,747L308.5,796L310,798L312.5,795L316,788L316.5,785.5L318.5,783.5L326,781L332.5,781.5L333.5,780.5L320.5,611.5L318.5,578Z"],["waden","M181.5,817.5L164,820L139.5,820L118.5,817.5L117,819.5L109,846L107,855.5L104,884.5L104,905.5L108,992.5L108,1034L109,1035.5L112,1037L124,1038.5L133.5,1038.5L137.5,1037.5L139.5,1034.5L145,1000.5L150,979L158.5,952.5L172,920L175.5,909L178.5,896L181,875.5L181,830.5L182.5,818.5Z"],["waden","M312.5,813.5L311.5,815.5L314.5,826L317,839.5L320.5,878L324,904L328,921L338,949.5L347,982L351.5,1007L352,1024L354.5,1026.5L362,1029L371,1029.5L379.5,1028L383.5,1025.5L384.5,958.5L388.5,896L388.5,876L387.5,861L385,845L381,830L374.5,813.5L373,812.5L369,814L358,815.5L331,815.5Z"]]}};
function paintBodies(){}
function b3ramp(r){const S=[[251,146,60],[220,38,38],[127,29,29]],t=Math.min(Math.max(r,0),1)*2,i=Math.min(Math.floor(t),1),f=t-i;return S[i].map((c,k)=>Math.round(c+(S[i+1][k]-c)*f));}
/* Muskelgrafik: js-rich-body-highlighter (MIT, github.com/crmapache/js-rich-body-highlighter),
   lokal gebündelt in app/muskelkarte.js, Körperbilder in bilder/koerper/. Eigene Muskeln → Masken der Bibliothek;
   Intensität = 22 + 48·r (r = Sätze ÷ Ziel, max. 1), also 22–70 % Deckkraft, untrainiert = grau. */
const RBH_MAP={front:{pectoralis:[['brustOben',1],['brustUnten',1]],deltoids:[['schulterVorne',1],['schulterSeite',.7]],biceps:[['bizeps',1]],forearms:[['unterarme',1]],rectus_abdominis:[['bauch',1]],obliques:[['bauch',.8]],trapezius:[['ruecken',.8]],quadriceps:[['beine',1]],calves:[['waden',1],['schienbein',1]]},
 back:{upper_back:[['ruecken',1]],lats:[['lat',1]],lower_back:[['rueckenUnten',1]],deltoids_back:[['schulterHinten',1],['schulterSeite',.7]],triceps:[['trizeps',1]],forearms_back:[['unterarme',1]],glutes:[['gesaess',1]],hamstrings:[['beine',1]],calves_back:[['waden',1]]}};
const RBH_NAME={pectoralis:'Brust',deltoids:'Schulter vorne',biceps:'Bizeps',forearms:'Unterarme',rectus_abdominis:'Bauch',obliques:'Seitlicher Bauch',trapezius:'Nacken / Trapez',quadriceps:'Oberschenkel vorne',calves:'Waden / Schienbein',upper_back:'Oberer Rücken',lats:'Lat',lower_back:'Unterer Rücken',deltoids_back:'Schulter hinten',triceps:'Trizeps',forearms_back:'Unterarme',glutes:'Gesäss',hamstrings:'Oberschenkel hinten',calves_back:'Waden'};
let bodySeq=0;const BODYDATA={};
function bodyMap(v,ratio){
 const rr=id=>Math.min(Math.max(ratio(id)||0,0),1),id='bm'+(++bodySeq);
 const hl={};['front','back'].forEach(view=>{hl[view]=Object.entries(RBH_MAP[view]).map(([mid,src])=>{const r=Math.max(...src.map(([m,f])=>rr(m)*f)),sets=Math.max(...src.map(([m])=>v[m]||0));return {id:mid,r,sets};});});
 BODYDATA[id]=hl;const ks=Object.keys(BODYDATA);if(ks.length>12)delete BODYDATA[ks[0]];
 return `<div class="b3d rb" role="img" aria-label="Körper vorne und hinten, trainierte Muskeln rot eingefärbt" data-body="${id}"><div class="rbv" data-view="front"></div><div class="rbv" data-view="back"></div><span>vorne</span><span>hinten</span><div class="b3g"><span>wenig</span><i></i><span>viel</span></div></div>`;
}
const bodyTheme=()=>{const t=document.documentElement.dataset.theme;return t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light';};
function mountBodies(root){
 if(!window.RBH)return;
 (root||document).querySelectorAll('.b3d.rb:not(.on)').forEach(el=>{const hl=BODYDATA[el.dataset.body];if(!hl)return;el.classList.add('on');
  el.querySelectorAll('.rbv').forEach(box=>{const view=box.dataset.view,list=hl[view];
   try{new RBH.MuscleMap(box,{gender:'male',view,theme:bodyTheme(),width:'100%',color:'#e0201b',hoverHighlight:false,
    highlights:list.filter(x=>x.r>0).map(x=>({id:x.id,intensity:Math.round(22+48*x.r)})),
    onMuscleClick:m=>{const x=list.find(y=>y.id===m.id);toast(`${RBH_NAME[m.id]||m.name}: ${x&&x.sets?num(Math.round(x.sets*10)/10)+' Sätze in 7 Tagen':'nicht trainiert'}`);}});}catch(e){}});});
}
new MutationObserver(()=>mountBodies()).observe(document.documentElement,{childList:true,subtree:true});
function progressPoints(id){
 const e=EX[id];if(!e)return [];
 return state.sessions.filter(s=>s.sets.some(x=>x.ex===id)).sort((a,b)=>a.ts-b.ts).map(s=>{const xs=s.sets.filter(x=>x.ex===id);return {ts:s.ts,v:e.assisted?Math.min(...xs.map(x=>x.w)):Math.max(...xs.map(x=>e1rm(x.w,x.r)))};});
}
/* ================= Garmin-Verlauf im Speicher ================= */
let GD=null;
const gday=k=>(GD&&GD.days&&GD.days[k])||null;
const GKEYS=()=>GD&&GD.days?Object.keys(GD.days).sort():[];
const fmtH=s=>{const m=Math.round(s/60);return `${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`;};
const fmtT=s=>{s=Math.round(s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return h?`${h}:${String(m).padStart(2,'0')}:${String(x).padStart(2,'0')}`:`${m}:${String(x).padStart(2,'0')}`;};
const thou=n=>Math.round(n).toLocaleString('de-CH');
/* Werte pro Tag: zuerst Garmin-Verlauf, sonst Check-in */
const METRICS={
 ready:{t:'Bereitschaft',u:'',c:'#16a34a',range:[0,100],get:k=>{const e=state.readiness[k];const r=e?readiness(e,k):null;return r?Math.round(r.R):null;},f:v=>Math.round(v),d:'Morgenwert: 0,45·Body Battery beim Aufwachen + 0,30·Schlaf + 0,25·HRV − Ruhepuls-Abzug. Heute zusätzlich: nach jedem Training − Trainingslast ÷ 6 (höchstens 35), wie die Uhr die Bereitschaft nach Belastung senkt. Frühere Tage zeigen den Morgenwert.'},
 bb:{t:'Body Battery',u:'',c:'#2563eb',range:[0,100],get:k=>{const g=gday(k);if(g&&k===key(new Date())&&g.bbNow>0)return g.bbNow;if(g&&g.bb>0)return g.bb;const e=state.readiness[k];return e&&e.bb>0?e.bb:null;},f:v=>Math.round(v),band:k=>{const g=gday(k);return g&&g.bbLow!=null&&g.bbHigh!=null?[g.bbLow,g.bbHigh]:null;},d:'Heute: aktueller Wert (so aktuell wie der letzte Garmin-Abruf). Frühere Tage: Wert beim Aufwachen. Band: Tiefst- und Höchstwert des Tages.'},
 sleep:{t:'Schlaf',u:'h',c:'#7c3aed',get:k=>{const g=gday(k);if(g&&g.sleepS)return g.sleepS/3600;const e=state.readiness[k];return e&&e.sleep>0?e.sleep:null;},f:v=>hrs(v),d:'Schlafdauer der Nacht vor diesem Tag.'},
 sleepScore:{t:'Schlaf-Score',u:'',c:'#7c3aed',range:[0,100],get:k=>{const g=gday(k);return g&&g.sleepScore!=null?g.sleepScore:null;},f:v=>Math.round(v)},
 hrv:{t:'HRV',u:'ms',c:'#0d9488',get:k=>{const g=gday(k);if(g&&g.hrv)return g.hrv;const e=state.readiness[k];return e&&e.hrv>0?e.hrv:null;},f:v=>Math.round(v),band:k=>{const g=gday(k);return g&&g.hrvBalLow&&g.hrvBalUp?[g.hrvBalLow,g.hrvBalUp]:null;},d:'Durchschnitt der letzten Nacht. Band: dein ausgeglichener Bereich laut Garmin.'},
 rhr:{t:'Ruhepuls',u:'bpm',c:'#dc2626',get:k=>{const g=gday(k);if(g&&g.rhr)return g.rhr;const e=state.readiness[k];return e&&e.rhr>0?e.rhr:null;},f:v=>Math.round(v),low:true},
 vo2:{t:'VO₂max',u:'',c:'#ea580c',get:k=>{const g=gday(k);if(g&&g.vo2)return g.vo2;const e=state.readiness[k];return e&&e.vo2>0?e.vo2:null;},f:v=>num(Math.round(v*10)/10),sparse:true},
 stress:{t:'Stress',u:'',c:'#ca8a04',range:[0,100],get:k=>{const g=gday(k);return g&&g.stress!=null?g.stress:null;},f:v=>Math.round(v),low:true,d:'Durchschnittlicher Stress des Tages (0–100).'},
 steps:{t:'Schritte',u:'',c:'#0ea5e9',bar:true,sum:true,get:k=>{const g=gday(k);return g&&g.steps!=null?g.steps:null;},f:v=>thou(v)},
 imin:{t:'Intensitätsminuten',u:'min',c:'#f97316',bar:true,sum:true,get:k=>{const g=gday(k);return g&&(g.modMin!=null||g.vigMin!=null)?(g.modMin||0)+2*(g.vigMin||0):null;},f:v=>Math.round(v),d:'Mässig + 2 × intensiv, wie bei Garmin. Empfehlung: 150 pro Woche.'},
 akcal:{t:'Aktive Kalorien',u:'kcal',c:'#e11d48',bar:true,sum:true,get:k=>{const g=gday(k);return g&&g.akcal!=null?g.akcal:null;},f:v=>thou(v)},
 weight:{t:'Gewicht',u:'kg',c:'#475569',get:k=>{const g=gday(k);return g&&g.weight?g.weight:null;},f:v=>num(Math.round(v*10)/10),sparse:true},
 kcal:{t:'Kalorienverbrauch',u:'kcal',c:'#e11d48',bar:true,sum:true,get:k=>{const g=gday(k);return g&&g.kcal!=null?g.kcal:null;},f:v=>thou(v),d:'Gesamtverbrauch des Tages (Grundumsatz + Aktivität).'},
 trReady:{t:'Trainingsbereitschaft',u:'',c:'#16a34a',get:k=>{const g=gday(k);if(g&&g.trReady!=null)return g.trReady;return METRICS.ready.get(k);},f:v=>Math.round(v),d:'Von Garmin, falls verfügbar. Sonst von der App berechnet: 0,45·Body Battery + 0,30·Schlaf + 0,25·HRV − Ruhepuls-Abzug.'},
 load:{t:'Trainingsbelastung',u:'',c:'#7c3aed',bar:true,sum:true,get:k=>{const v=loadOn(k);return v||null;},f:v=>Math.round(v),d:'Summe der Garmin-Trainingsbelastung pro Tag. Daraus berechnet die App den Trainingszustand: akute Belastung (7 Tage) im Verhältnis zur chronischen (28 Tage).'},
 resp:{t:'Atemfrequenz',u:'/min',c:'#64748b',get:k=>{const g=gday(k);return g&&g.resp?g.resp:null;},f:v=>num(Math.round(v*10)/10)},
 floors:{t:'Stockwerke',u:'',c:'#a16207',bar:true,sum:true,get:k=>{const g=gday(k);return g&&g.floors!=null?g.floors:null;},f:v=>Math.round(v)}
};
/* weitere Garmin-Felder: [id, Titel, Feld, Einheit, Farbe, Optionen] – Karte erscheint nur, wenn Werte da sind */
const G1=v=>num(Math.round(v*10)/10),G0=v=>Math.round(v),GT=v=>thou(v),GH=s=>fmtH(s),GMS=s=>fmtT(s);
[['deep','Tiefschlaf','deepS','h','#4338ca',{f:GH,sec:1}],['rem','REM-Schlaf','remS','h','#7c3aed',{f:GH,sec:1}],['light','Leichtschlaf','lightS','h','#a78bfa',{f:GH,sec:1}],['awake','Wach in der Nacht','awakeS','h','#94a3b8',{f:GH,sec:1,low:1}],
 ['sleepStress','Stress im Schlaf','sleepStress','','#ca8a04',{f:G0,low:1}],['restless','Unruhige Momente','restless','','#94a3b8',{f:G0,low:1}],['nap','Nickerchen','napS','h','#a78bfa',{f:GH,sec:1,bar:1}],
 ['hrMin','Puls tiefst','hrMin','bpm','#dc2626',{f:G0}],['hrMax','Puls höchst','hrMax','bpm','#b91c1c',{f:G0}],['rhr7','Ruhepuls Ø 7 Tage','rhr7','bpm','#dc2626',{f:G0,low:1}],
 ['stressMax','Stress höchst','stressMax','','#ca8a04',{f:G0,low:1}],['stHigh','Hoher Stress','stHigh','h','#dc2626',{f:GH,sec:1,bar:1,low:1}],['stRest','Erholung (Ruhezustand)','stRest','h','#16a34a',{f:GH,sec:1,bar:1}],
 ['bbCharged','Body Battery geladen','bbCharged','','#2563eb',{f:G0,bar:1}],['bbDrained','Body Battery verbraucht','bbDrained','','#1e3a8a',{f:G0,bar:1}],
 ['dist','Distanz zu Fuss','distM','km','#0ea5e9',{f:v=>num(Math.round(v/100)/10),bar:1,sum:1}],['act','Aktive Zeit','actS','h','#f97316',{f:GH,sec:1,bar:1,sum:1}],['sed','Sitzzeit','sedS','h','#78716c',{f:GH,sec:1,bar:1,low:1}]].forEach(([id,t,fld,u,c,o])=>{if(METRICS[id])return;METRICS[id]={t,u,c,get:k=>{const g=gday(k);const v=g?g[fld]:null;return v==null||!Number.isFinite(Number(v))?null:Number(v);},f:o.f,bar:!!o.bar,sum:!!o.sum,low:!!o.low,sparse:!!o.sparse,d:o.d};});
let LOADC=null,LOADK='';
function loadOn(k){const sig=GD?GD.ts:0;if(LOADK!==sig){LOADC={};(GD&&Array.isArray(GD.acts)?GD.acts:[]).forEach(a=>{const d=String(a.startTimeLocal||'').slice(0,10);const l=Number(a.activityTrainingLoad)||0;if(l)LOADC[d]=(LOADC[d]||0)+l;});LOADK=sig;}return LOADC[k]||0;}
const TSTAT={PRODUCTIVE:'Produktiv',MAINTAINING:'Erhaltend',RECOVERY:'Erholung',UNPRODUCTIVE:'Unproduktiv',DETRAINING:'Leistungsabbau',OVERREACHING:'Überlastung',PEAKING:'Höchstform',STRAINED:'Belastet',NO_STATUS:'Kein Status'};
function trainStatus(){
 const t=key(new Date()),g=gday(t)||gday(key(addDays(new Date(),-1)));
 if(g&&g.trStatus){const k=Object.keys(TSTAT).find(x=>g.trStatus.toUpperCase().startsWith(x));if(k)return {t:TSTAT[k],src:'Garmin'};}
 let ac=0,ch=0;for(let i=0;i<28;i++){const v=loadOn(key(addDays(new Date(),-i)));if(i<7)ac+=v;ch+=v;}
 if(!ch)return null;const r=ac/(ch/4);
 const vo=mSeries('vo2',42).filter(p=>p.v!=null),trend=vo.length>1?vo[vo.length-1].v-vo[0].v:0;
 const t2=r>1.5?'Überlastung':(r<0.6?'Leistungsabbau':(r<0.8?'Erholung':(trend>0.4?'Produktiv':(trend<-0.6?'Unproduktiv':'Erhaltend'))));
 return {t:t2,src:'berechnet',r};
}
function mSeries(id,n,end){const M=METRICS[id],e=end||new Date(),out=[];for(let i=n-1;i>=0;i--){const k=key(addDays(e,-i));const v=M.get(k);out.push({k,v:v==null||!Number.isFinite(v)?null:v});}return out;}
function mLast(id){const M=METRICS[id];for(let i=0;i<400;i++){const k=key(addDays(new Date(),-i));const v=M.get(k);if(v!=null&&Number.isFinite(v))return {k,v};}return null;}
const mAvg=pts=>{const v=pts.filter(p=>p.v!=null).map(p=>p.v);return v.length?v.reduce((a,b)=>a+b,0)/v.length:null;};
/* Diagramm: Linie mit Fläche oder Balken, optional Band */
function chart(pts,o){
 o=o||{};const W=340,Hh=o.h||150,pl=4,pr=o.mini?4:34,pt=o.mini?4:10,pb=o.mini?2:20,iw=W-pl-pr,ih=Hh-pt-pb,col=o.c||'var(--gym)';
 const vals=pts.filter(p=>p.v!=null).map(p=>p.v),bands=o.band?pts.map(p=>o.band(p.k)).filter(Boolean):[];
 if(!vals.length)return o.mini?`<svg class="chart" viewBox="0 0 340 ${o.h||64}"></svg>`:`<div class="nodata">Noch keine Werte in diesem Zeitraum</div>`;
 let lo=Math.min(...vals,...bands.map(b=>b[0])),hi=Math.max(...vals,...bands.map(b=>b[1]));if(o.bar||o.zero)lo=0;
 const pad=(hi-lo)*0.12||1;if(!(o.bar||o.zero))lo-=pad;hi+=pad;if(o.range){lo=o.range[0];hi=o.range[1];}
 const n=pts.length,X=i=>pl+(n===1?iw/2:i*iw/(n-1)),Y=v=>pt+ih-(v-lo)/(hi-lo)*ih,bw=Math.max(1.5,iw/n*0.62);
 const grid=o.mini?'':[0,0.5,1].map(f=>{const v=lo+(hi-lo)*(1-f),y=pt+ih*f;return `<line x1="${pl}" x2="${W-pr}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" class="cg"/><text x="${W-pr+4}" y="${(y+3.5).toFixed(1)}" class="cl">${o.fy?o.fy(v):Math.round(v)}</text>`;}).join('');
 let body='';
 if(o.zones&&!o.mini){body+=o.zones.map(([a,b,c])=>{const y1=Y(Math.min(b,hi)),y0=Y(Math.max(a,lo));return y0<=y1?'':`<rect x="${pl}" y="${y1.toFixed(1)}" width="${iw}" height="${(y0-y1).toFixed(1)}" fill="${c}" opacity=".11"/>`;}).join('');}
 if(o.band&&!o.zones){const seg=[];let cur=[];pts.forEach((p,i)=>{const b=o.band(p.k);if(b)cur.push([i,b]);else if(cur.length){seg.push(cur);cur=[];}});if(cur.length)seg.push(cur);
  body+=seg.map(s=>`<path d="M${s.map(([i,b])=>`${X(i).toFixed(1)},${Y(b[1]).toFixed(1)}`).join('L')}L${s.slice().reverse().map(([i,b])=>`${X(i).toFixed(1)},${Y(b[0]).toFixed(1)}`).join('L')}Z" fill="${col}" opacity=".13"/>`).join('');}
 if(o.bar){body+=pts.map((p,i)=>p.v==null?'':`<rect data-i="${i}" class="cbar" x="${(X(i)-bw/2).toFixed(1)}" y="${Y(p.v).toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(0,pt+ih-Y(p.v)).toFixed(1)}" rx="${Math.min(3,bw/2).toFixed(1)}" fill="${col}" opacity="${i===n-1?1:.78}"/>`).join('');
  if(o.goal&&o.goal<hi)body+=`<line x1="${pl}" x2="${W-pr}" y1="${Y(o.goal).toFixed(1)}" y2="${Y(o.goal).toFixed(1)}" class="cgoal"/>`;}
 else{const segs=[];let cur=[];pts.forEach((p,i)=>{if(p.v!=null)cur.push([i,p.v]);else if(cur.length&&!o.sparse){segs.push(cur);cur=[];}});if(cur.length)segs.push(cur);
  const gid='g'+Math.random().toString(36).slice(2,8);
  body+=`<defs><linearGradient id="${gid}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".28"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>`;
  body+=segs.map(s=>{const d=s.map(([i,v],j)=>`${j?'L':'M'}${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join('');return (s.length>1?`<path d="${d}L${X(s[s.length-1][0]).toFixed(1)},${pt+ih}L${X(s[0][0]).toFixed(1)},${pt+ih}Z" fill="url(#${gid})"/>`:'')+`<path d="${d}" fill="none" stroke="${col}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`;}).join('');
  const lp=[...pts.keys()].reverse().find(i=>pts[i].v!=null);if(lp!=null&&!o.mini)body+=`<circle cx="${X(lp).toFixed(1)}" cy="${Y(pts[lp].v).toFixed(1)}" r="4" fill="${col}" stroke="var(--card)" stroke-width="2"/>`;}
 if(o.tap&&!o.mini){const st=n>1?iw/(n-1):iw;body+=(o.bar?'':`<circle class="cmk" r="5.5" fill="${col}" stroke="var(--card)" stroke-width="2.5" style="display:none"/>`)+pts.map((p,i)=>p.v==null?'':`<rect class="hit" data-act="cpt" data-i="${i}" data-l="${esc(o.lab(p,i))}" data-cx="${X(i).toFixed(1)}" data-cy="${Y(p.v).toFixed(1)}" x="${(X(i)-st/2).toFixed(1)}" y="${pt}" width="${st.toFixed(1)}" height="${ih}" fill="transparent"/>`).join('');}
 const xl=(i,a)=>`<text x="${X(i).toFixed(1)}" y="${Hh-4}" class="cl" text-anchor="${a}">${fmtDM(parseKey(pts[i].k))}</text>`;
 return `<svg class="chart" viewBox="0 0 ${W} ${Hh}" ${o.mini?'preserveAspectRatio="none" aria-hidden="true"':`role="img" aria-label="${esc(o.label||'Verlauf')}"`}>${grid}${body}${o.mini?'':xl(0,'start')+(n>2?xl(n-1,'end'):'')}</svg>`;
}
/* Wochenmittel bei langen Zeiträumen */
function weekly(pts,sum){const out=[];for(let i=0;i<pts.length;i+=7){const w=pts.slice(i,i+7),v=w.filter(p=>p.v!=null).map(p=>p.v);out.push({k:w[0].k,v:v.length?(sum?v.reduce((a,b)=>a+b,0)/v.length:v.reduce((a,b)=>a+b,0)/v.length):null});}return out;}
const RANGES=[[7,'7 T'],[30,'30 T'],[90,'90 T'],[365,'1 J']];
let mOpen=null,mRange=30;
function metricSheet(id,r){
 const M=METRICS[id];if(!M)return;mOpen=id;if(r)mRange=r;
 let pts=mSeries(id,mRange);const raw=pts;if(mRange>90)pts=weekly(pts,M.sum);
 const last=mLast(id),avg=mAvg(raw),vals=raw.filter(p=>p.v!=null).map(p=>p.v);
 const prevAvg=mAvg(mSeries(id,mRange,addDays(new Date(),-mRange)));
 const delta=avg!=null&&prevAvg?Math.round((avg-prevAvg)/prevAvg*100):null;
 const tot=M.sum&&vals.length?vals.reduce((a,b)=>a+b,0):null;
 let extra='';
 if(id==='sleep'||id==='sleepScore'){const nights=mSeries('sleep',7).map(p=>({k:p.k,g:gday(p.k)}));const mx=Math.max(1,...nights.map(n=>n.g&&n.g.sleepS?n.g.sleepS:0));
  if(nights.some(n=>n.g&&n.g.deepS!=null))extra=`<h4>Schlafphasen, letzte 7 Nächte</h4><div class="stages">${nights.map(n=>{const g=n.g||{},T=g.sleepS||0;const seg=[['deepS','#4338ca'],['lightS','#818cf8'],['remS','#c084fc'],['awakeS','#f9a8d4']].map(([f,c])=>g[f]?`<i style="height:${(g[f]/mx*100).toFixed(1)}%;background:${c}"></i>`:'').join('');return `<div class="slc"><div class="slb">${seg}</div><span>${WD[dayIdx(parseKey(n.k))]}</span><b class="num">${T?fmtH(T):'–'}</b></div>`;}).join('')}</div><div class="slegend"><span style="--c:#4338ca">Tief</span><span style="--c:#818cf8">Leicht</span><span style="--c:#c084fc">REM</span><span style="--c:#f9a8d4">Wach</span></div>`;}
 if(id==='hrv'){const g=gday(key(new Date()))||gday(key(addDays(new Date(),-1)));if(g&&g.hrvStatus)extra=`<p class="mpill">Status: <b>${esc({BALANCED:'Ausgeglichen',UNBALANCED:'Unausgeglichen',LOW:'Niedrig',POOR:'Schlecht'}[g.hrvStatus]||g.hrvStatus)}</b>${g.hrvWeek?` · 7-Tage-Ø ${Math.round(g.hrvWeek)} ms`:''}</p>`;}
 showModal(`<div class="mhead"><div><span class="mk" style="--c:${M.c}">${esc(M.t)}</span><div class="mbig num">${last?M.f(last.v):'–'}<small>${last&&M.u?M.u:''}</small></div><p class="mut sm">${last?(last.k===key(new Date())?'heute':fmtShort(parseKey(last.k))):'noch keine Werte'}</p></div><button class="lnk" data-act="closeModal">Schliessen</button></div>
<div class="cwrap">${chart(pts,{zones:GZ[id]?GZ[id].z:(id==='hrv'?hrvChartZones():null),range:M.range,tap:true,lab:p=>`${mRange>90?'Woche ab '+fmtDM(parseKey(p.k)):(p.k===key(new Date())?`Heute${GD&&GD.ts?' · Stand '+new Date(GD.ts).toTimeString().slice(0,5):''}`:fmtLong(parseKey(p.k)))}|${mRange>90?'Ø ':''}${M.f(p.v)} ${M.u||({steps:'Schritte',floors:'Stockwerke',bb:'',sleepScore:'Punkte',ready:'Punkte',stress:''}[id]??'')}`,c:M.c,bar:M.bar,band:mRange<=90?M.band:null,sparse:M.sparse,goal:id==='steps'?(gday(key(new Date()))||{}).stepGoal||10000:null,fy:M.bar&&vals.length&&Math.max(...vals)>=1000?(v=>Math.round(v/100)/10+'k'):(M.bar?null:M.f),label:M.t})}<p class="mut sm ctap">Tippen oder mit dem Finger über das Diagramm fahren.</p></div>
<div class="mstats"><div><span>${M.sum?'Ø pro Tag':'Durchschnitt'}</span><b class="num">${avg!=null?M.f(avg):'–'}</b>${delta!=null&&Math.abs(delta)>=1?`<em class="${(delta>0)!==!!M.low?'up':'down'}">${delta>0?'+':''}${delta} % zur Vorperiode</em>`:''}</div>${tot!=null?`<div><span>Summe</span><b class="num">${M.f(tot)}</b></div>`:`<div><span>Tiefst</span><b class="num">${vals.length?M.f(Math.min(...vals)):'–'}</b></div><div><span>Höchst</span><b class="num">${vals.length?M.f(Math.max(...vals)):'–'}</b></div>`}</div>
${extra}${M.d?`<p class="mut sm">${esc(M.d)}</p>`:''}<div class="seg segbot" role="tablist">${RANGES.map(([d,l])=>`<button role="tab" aria-selected="${d===mRange}" data-act="mRange" data-r="${d}">${l}</button>`).join('')}</div>`);
 const mb=modal.querySelector('.mbox');if(mb)mb.classList.add('mwide');
}

/* ================= Aktivitäten und Bestzeiten ================= */
const SPORT={running:['Laufen','#ea580c'],treadmill_running:['Laufband','#f97316'],trail_running:['Trailrun','#c2410c'],track_running:['Bahn','#fb923c'],indoor_running:['Laufen indoor','#fdba74'],virtual_run:['Laufen virtuell','#fdba74'],
 strength_training:['Krafttraining','#5b3fd1'],cycling:['Velo','#0891b2'],road_biking:['Rennvelo','#0891b2'],mountain_biking:['Mountainbike','#0e7490'],indoor_cycling:['Indoor-Velo','#22d3ee'],gravel_cycling:['Gravel','#0e7490'],
 hiking:['Wandern','#16a34a'],walking:['Gehen','#4ade80'],lap_swimming:['Schwimmen','#2563eb'],open_water_swimming:['Freiwasser','#1d4ed8'],swimming:['Schwimmen','#2563eb'],indoor_rowing:['Rudern','#0d9488'],rowing:['Rudern','#0d9488'],
 padel:['Padel','#ca8a04'],tennis:['Tennis','#ca8a04'],resort_skiing:['Ski alpin','#64748b'],resort_skiing_snowboarding_ws:['Ski alpin','#64748b'],backcountry_skiing:['Skitouren','#64748b'],backcountry_skiing_snowboarding_ws:['Skitouren','#64748b'],cross_country_skiing_ws:['Langlauf','#64748b'],skate_skiing_ws:['Langlauf Skating','#64748b'],soccer:['Fussball','#dc2626'],basketball:['Basketball','#dc2626'],golf:['Golf','#65a30d'],disc_golf:['Disc Golf','#65a30d'],horseback_riding:['Reiten','#92400e'],fishing:['Fischen','#0e7490'],hunting:['Jagd','#57534e'],motorcycling:['Motorrad','#57534e'],paragliding:['Gleitschirm','#0284c7'],sky_diving:['Fallschirm','#0284c7'],skating:['Skaten','#f472b6'],breathwork:['Atemübung','#a855f7'],meditation:['Meditation','#a855f7'],obstacle_run:['Hindernislauf','#ea580c'],transition:['Wechsel','#64748b'],inline_skating:['Inlineskaten','#f472b6'],hiit:['HIIT','#e11d48'],yoga:['Yoga','#a855f7'],cardio:['Cardio','#f43f5e'],fitness_equipment:['Fitness','#8b5cf6'],multi_sport:['Multisport','#64748b'],other:['Andere','#94a3b8']};
/* Sportarten für die Statistik: Kategorie + Unterart */
const CATS=[
 {id:'run',t:'Laufen',c:'#ea580c',fix:1,m:t=>/run/.test(t)?({treadmill_running:'Laufband',trail_running:'Trail',track_running:'Bahn',indoor_running:'Indoor',ultra_run:'Ultra'}[t]||'Strasse'):null},
 {id:'racket',t:'Schlägersport',c:'#ca8a04',fix:1,m:t=>/padel|paddel|padle|paddle_?tennis|paddleball/.test(t)?'Padel':(/table_tennis|ping_pong/.test(t)?'Tischtennis':(/pickleball/.test(t)?'Pickleball':(/tennis/.test(t)?'Tennis':(/badminton/.test(t)?'Badminton':(/squash/.test(t)?'Squash':(/racquet|racket/.test(t)?'Andere':null))))))},
 {id:'gym',t:'Gym',c:'#5b3fd1',fix:1,m:t=>/strength|fitness_equipment|hiit|cardio|crossfit|bootcamp|elliptical|stair|floor_climb/.test(t)?({hiit:'HIIT',elliptical:'Crosstrainer',stair_climbing:'Treppen',indoor_cardio:'Cardio',cardio:'Cardio'}[t]||'Krafttraining'):null},
 {id:'bike',t:'Velo',c:'#0891b2',fix:1,m:t=>/e_bike|ebike|e_mountain/.test(t)?'E-Bike':(/road_biking|gravel|cyclocross|virtual_ride|track_cycling/.test(t)?'Rennvelo':(/mountain_biking|downhill_biking/.test(t)?'Mountainbike':(/indoor_cycling|spinning/.test(t)?'Indoor':(/cycl|biking|bmx|bike/.test(t)?'Velo':null))))},
 {id:'swim',t:'Schwimmen',c:'#2563eb',fix:1,m:t=>/swim/.test(t)?(/open_water/.test(t)?'Freiwasser':'Becken'):null},
 {id:'water',t:'Wassersport',c:'#0d9488',fix:1,m:t=>/kite/.test(t)?'Kiten':(/wing/.test(t)?'Wingen':(/windsurf/.test(t)?'Windsurfen':(/stand_up|^sup/.test(t)?'SUP':(/surf/.test(t)?'Surfen':(/sail/.test(t)?'Segeln':(/kayak|canoe|whitewater|paddl/.test(t)?'Kajak/Kanu':(/wake|water_ski/.test(t)?'Wakeboard':(/rowing_v2|^rowing$/.test(t)?'Rudern':null))))))))},
 {id:'dive',t:'Tauchen',c:'#0369a1',m:t=>/diving|dive|apnea|snorkel/.test(t)?(/apnea/.test(t)?'Apnoe':(/snorkel/.test(t)?'Schnorcheln':'Gerätetauchen')):null},
 {id:'winter',t:'Wintersport',c:'#64748b',m:t=>/backcountry|ski_tour|touring/.test(t)?'Skitouren':(/cross_country_ski|skate_ski|xc_ski|nordic/.test(t)?'Langlauf':(/snowboard/.test(t)&&!/skiing/.test(t)?'Snowboard':(/snow_shoe|snowshoe/.test(t)?'Schneeschuh':(/ski/.test(t)?'Ski alpin':(/ice_skat|skating_ice|hockey_ice/.test(t)?'Eislaufen':null)))))},
 {id:'mount',t:'Berg & Wandern',c:'#16a34a',m:t=>/hik|mountaineer|walk|via_ferrata/.test(t)?(/mountaineer/.test(t)?'Bergsteigen':(/walk/.test(t)?'Gehen':'Wandern')):null},
 {id:'climb',t:'Klettern',c:'#a16207',m:t=>/boulder|climb/.test(t)&&!/stair|floor/.test(t)?(/boulder/.test(t)?'Bouldern':(/indoor/.test(t)?'Halle':'Fels')):null},
 {id:'team',t:'Teamsport',c:'#dc2626',m:t=>/soccer|football|basketball|volleyball|handball|hockey|rugby|floorball|unihockey|lacrosse|cricket|baseball|softball/.test(t)?({soccer:'Fussball',football:'Fussball',basketball:'Basketball',volleyball:'Volleyball',handball:'Handball',floorball:'Unihockey',hockey:'Hockey',rugby:'Rugby'}[Object.keys({soccer:1,football:1,basketball:1,volleyball:1,handball:1,floorball:1,hockey:1,rugby:1}).find(k=>t.includes(k))]||'Andere'):null},
 {id:'mind',t:'Yoga & Mobility',c:'#a855f7',m:t=>/yoga|pilates|breath|mobility|stretch|meditat/.test(t)?(/pilates/.test(t)?'Pilates':(/yoga/.test(t)?'Yoga':'Mobility')):null},
 {id:'fight',t:'Kampfsport',c:'#9f1239',m:t=>/box|mma|martial|kickbox|judo|karate|fencing/.test(t)?(/box/.test(t)?'Boxen':'Kampfsport'):null}];
const catOf=t=>{t=String(t||'').toLowerCase();for(const C of CATS){const sub=C.m(t);if(sub)return {c:C,sub};}return null;};
const sportOf=t=>SPORT[t]||[String(t||'andere').replace(/_v\d+$|_ws$/,'').replace(/_/g,' ').replace(/^./,c=>c.toUpperCase()),'#a8a29e'];
const isRunT=t=>/run/i.test(String(t||''));
/* alle Läufe: Garmin-Verlauf + von Hand eingetragene */
function allRuns(){
 const out=[],seen=new Set();
 (GD&&Array.isArray(GD.acts)?GD.acts:[]).filter(a=>isRunT(a.type)&&a.distance>300).forEach(a=>{seen.add(String(a.id));out.push({day:String(a.startTimeLocal||'').slice(0,10),km:a.distance/1000,sec:a.duration||a.movingDuration||0,hr:a.averageHR||0,elev:a.elevationGain||0,a});});
 state.runs.forEach(r=>{if(r.gid&&seen.has(r.gid))return;out.push({day:r.day,km:r.km,sec:(r.min||0)*60,hr:r.hr||0,elev:0,a:null});});
 return out.filter(r=>DRE.test(r.day)).sort((a,b)=>a.day<b.day?1:-1);
}
const BEST=[[1000,'1 km'],[5000,'5 km'],[10000,'10 km'],[21097.5,'Halbmarathon'],[42195,'Marathon']];
function bests(){
 const runs=allRuns(),res={};
 BEST.forEach(([m,l])=>{let best=null;
  runs.forEach(r=>{let t=null,est=false;
   if(r.a){const f=Object.keys(r.a).filter(k=>/^fastestSplit_\d+$/.test(k)).map(k=>[+k.split('_')[1],r.a[k]]).find(([d])=>Math.abs(d-m)<=m*0.003+2);if(f)t=f[1];}
   if(t==null&&r.km*1000>=m*0.995&&r.sec>0&&r.km*1000<=m*1.06){t=r.sec*m/(r.km*1000);est=r.km*1000>m*1.01;}
   if(t!=null&&t>m/7&&(!best||t<best.t))best={t,day:r.day,est};});
  res[m]=best;});
 const longest=runs.reduce((b,r)=>!b||r.km>b.km?r:b,null);
 return {res,longest};
}

/* Datenstand: was Garmin geliefert hat (für die Fehlersuche, ohne Schlüssel) */
function garminDiag(){
 const D=GD.diag||{},acts=Array.isArray(GD.acts)?GD.acts:[],days=GKEYS(),ty=Array.isArray(D.types)?D.types:Object.entries(acts.reduce((m,a)=>{m[a.type]=(m[a.type]||0)+1;return m;},{})).sort((a,b)=>b[1]-a[1]);
 const old=acts.length?acts.reduce((m,a)=>String(a.startTimeLocal)<m?String(a.startTimeLocal):m,'9999').slice(0,10):null;
 const calls=D.calls?Object.entries(D.calls):[];
 return `<details class="card gdiag"><summary>Datenstand von Garmin</summary>
<div class="gdk"><div><span>Gesundheit ab</span><b>${days.length?fmtShort(parseKey(days[0])):'–'}</b><em>${days.length} Tage</em></div><div><span>Aktivitäten ab</span><b>${old?fmtShort(parseKey(old)):'–'}</b><em>${acts.length} Einheiten</em></div><div><span>Mit Karte</span><b>${(GD.detMap||[]).length}</b><em>von ${(GD.detIds||[]).length} geladenen Einheiten</em></div><div><span>Letzter Abruf</span><b>${GD.ts?new Date(GD.ts).toTimeString().slice(0,5):'–'}</b><em>${D.last?esc(D.last):''}</em></div></div>
<h4>Sportarten, wie Garmin sie nennt</h4><table class="atab"><tbody>${ty.map(([t,n])=>{const k=sportKey(t,(acts.find(a=>a.type===t)||{}).activityName);return `<tr><td><code>${esc(t)}</code></td><td class="num">${n}×</td><td>→ ${esc(k.t)}${k.sub&&k.sub!==k.t?' · '+esc(k.sub):''}</td></tr>`;}).join('')}</tbody></table>
${calls.length?`<h4>Abfragen (letzter Stand je Adresse)</h4><table class="atab"><tbody>${calls.map(([pth,st])=>`<tr><td><code>${esc(pth.replace(/^\/[a-z-]+-service\//,''))}</code></td><td>${Object.entries(st).map(([c,n])=>`<span class="hc ${c==='200'?'ok':'no'}">${esc(c)}${n>1?' ×'+n:''}</span>`).join(' ')}</td></tr>`).join('')}</tbody></table><p class="mut sm">200 = geliefert, 404 = gibt Garmin nicht heraus, 429 = zu viele Abfragen.</p>`:''}${Array.isArray(D.pg)&&D.pg.length?`<h4>Aktivitäten-Abruf</h4><table class="atab"><tbody>${D.pg.slice(0,40).map(x=>`<tr><td>${x.von?'ab '+esc(x.von):'Seite ab '+x.s}</td><td class="num">${x.n} geliefert</td><td class="num">${x.neu} neu</td><td>${x.bis?'bis '+esc(x.bis):''}</td></tr>`).join('')}</tbody></table>`:''}</details>`;
}
/* ================= Aktivität im Detail (wie in Garmin Connect) ================= */
let DET=null,DETTS=0,detBusy=false;
async function loadDet(){
 const want=GD&&GD.heavy||0;if(DET&&DETTS>=want)return DET;
 let r=await fetch('daten/garmin-details.bin?t='+Date.now(),{cache:'no-store'});if(!r.ok)r=await fetch('garmin-det.bin?t='+Date.now(),{cache:'no-store'});if(!r.ok){DET={};DETTS=want;return DET;}
 const o=await r.json();const k=await crypto.subtle.importKey('raw',fromB64u(state.settings.gKey),'AES-GCM',false,['decrypt']);
 const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:fromB64(o.iv),additionalData:te.encode('tp|garmin-det|v1')},k,fromB64(o.ct));
 const g=JSON.parse(new TextDecoder().decode(pt));DET=okObj(g)&&okObj(g.det)?g.det:{};DETTS=want;return DET;
}
const PCOL=['#2563eb','#0ea5e9','#22c55e','#f59e0b','#dc2626'];
/* Strecke in Web-Mercator; optional mit Kartenhintergrund von OpenStreetMap (nur wenn eingeschaltet) */
const SHADE=i=>['color-mix(in srgb,var(--sc,#0ea5e9) 30%,var(--card))','color-mix(in srgb,var(--sc,#0ea5e9) 50%,var(--card))','color-mix(in srgb,var(--sc,#0ea5e9) 72%,var(--card))','var(--sc,#0ea5e9)','color-mix(in srgb,var(--sc,#0ea5e9) 62%,#000)'][Math.max(0,Math.min(4,i))];
function routeSvg(pl,s,o){
 o=o||{};const PC=o.sc?[0,1,2,3,4].map(SHADE):PCOL;const tiles=!!(state&&state.settings.mapTiles),W=o.W||340,H=o.H||(tiles?300:240),P=o.full?40:18,TD=o.full?1:0;
 const mx=lon=>(lon+180)/360,my=lat=>{const r=lat*Math.PI/180;return (1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2;};
 const xs0=pl.map(p=>mx(p[1])),ys0=pl.map(p=>my(p[0])),bx0=Math.min(...xs0),bx1=Math.max(...xs0),by0=Math.min(...ys0),by1=Math.max(...ys0);
 let z=17;while(z>2&&((bx1-bx0)*256*2**z>W-2*P||(by1-by0)*256*2**z>H-2*P))z--;
 const sc=tiles?256*2**z:Math.min((W-2*P)/((bx1-bx0)||1e-9),(H-2*P)/((by1-by0)||1e-9)),cx=(bx0+bx1)/2*sc,cy=(by0+by1)/2*sc,ox=cx-W/2,oy=cy-H/2;
 const X=i=>(xs0[i]*sc-ox).toFixed(1),Y=i=>(ys0[i]*sc-oy).toFixed(1);
 let bg=`<rect width="${W}" height="${H}" fill="url(#ag)"/>`;
 if(tiles){const zt=Math.min(19,z+TD),ts=256/2**(zt-z),n=2**zt,t0x=Math.floor(ox/ts),t1x=Math.floor((ox+W)/ts),t0y=Math.floor(oy/ts),t1y=Math.floor((oy+H)/ts);bg='';
  for(let tx=t0x;tx<=t1x;tx++)for(let ty=t0y;ty<=t1y;ty++){if(ty<0||ty>=n)continue;const wx=((tx%n)+n)%n;bg+=`<image class="otile" href="https://tile.openstreetmap.org/${zt}/${wx}/${ty}.png" x="${(tx*ts-ox).toFixed(1)}" y="${(ty*ts-oy).toFixed(1)}" width="${ts+.5}" height="${ts+.5}"/>`;}}
 const all=pl.map((p,i)=>`${i?'L':'M'}${X(i)},${Y(i)}`).join('');
 let seg='';const sp=s&&s.sp?s.sp.filter(v=>v>0.5):[];
 if(sp.length>10){const q=[...sp].sort((a,b)=>a-b),qa=[.2,.4,.6,.8].map(f=>q[Math.floor(f*(q.length-1))]);const n=pl.length;
  for(let i=1;i<n;i++){const v=s.sp[Math.round(i/(n-1)*(s.sp.length-1))]||0,c=v<=qa[0]?0:(v<=qa[1]?1:(v<=qa[2]?2:(v<=qa[3]?3:4)));seg+=`<line x1="${X(i-1)}" y1="${Y(i-1)}" x2="${X(i)}" y2="${Y(i)}" stroke="${PC[c]}"/>`;}}
 const n=pl.length-1;
 return `<div class="amap${tiles?' osm':''}${o.full?' full':''}"><svg${o.full?' class="mzoom"':' data-act="mapFull"'} viewBox="0 0 ${W} ${H}" role="img" aria-label="Strecke aus GPS-Punkten"><defs><pattern id="ag" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="var(--line)" stroke-width=".6"/></pattern></defs>${bg}<path d="${all}" fill="none" stroke="${tiles?'#fff':'var(--card)'}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round" opacity=".95"/>${seg?`<g stroke-width="4.5" stroke-linecap="round">${seg}</g>`:`<path d="${all}" fill="none" stroke="${o.sc?'var(--sc)':'var(--run)'}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>`}<circle cx="${X(n)}" cy="${Y(n)}" r="6.5" fill="#dc2626" stroke="#fff" stroke-width="2.5"/><circle cx="${X(0)}" cy="${Y(0)}" r="6.5" fill="#16a34a" stroke="#fff" stroke-width="2.5"/>${tiles?`<text x="${W-6}" y="${H-6}" text-anchor="end" class="oattr">© OpenStreetMap</text>`:''}</svg>
${o.full?'':`<div class="aleg">${seg?`<span>langsam</span>${PC.map(c=>`<i style="background:${c}"></i>`).join('')}<span>schnell</span>`:''}</div><div class="abtn"><button class="btn line" data-act="mapFull">Vollbild</button><button class="btn line" data-act="mapTiles">${tiles?'Karte aus':'Karte einblenden'}</button></div>`}</div>`;
}
/* Verlauf über die Distanz, antippbar */
function xyChart(xs,ys,o){
 const p=xs.map((x,i)=>({x,y:ys[i]})).filter(q=>q.x!=null&&q.y!=null&&Number.isFinite(q.y));if(p.length<3)return '';
 const W=340,H=o.h||120,L=4,Rr=40,T=8,B=18,iw=W-L-Rr,ih=H-T-B;let lo=Math.min(...p.map(q=>q.y)),hi=Math.max(...p.map(q=>q.y));if(o.clip){const q=p.map(z=>z.y).sort((a,b)=>a-b);lo=q[Math.floor(q.length*.03)];hi=q[Math.floor(q.length*.97)];}
 const pad=(hi-lo)*.1||1;lo-=pad;hi+=pad;const xm=p[p.length-1].x||1,X=x=>L+x/xm*iw,Y=y=>{const f=(Math.min(Math.max(y,lo),hi)-lo)/(hi-lo);return T+(o.inv?f:1-f)*ih;};
 const d=p.map((q,i)=>`${i?'L':'M'}${X(q.x).toFixed(1)},${Y(q.y).toFixed(1)}`).join(''),gid='x'+Math.random().toString(36).slice(2,7);
 const nb=Math.min(60,p.length),hits=[...Array(nb).keys()].map(b=>{const q=p[Math.round(b/(nb-1)*(p.length-1))];return `<rect class="hit" data-act="cpt" data-l="${esc(`km ${num(Math.round(q.x/100)/10)}: ${o.f(q.y)}`)}" data-cx="${X(q.x).toFixed(1)}" data-cy="${Y(q.y).toFixed(1)}" x="${(L+b*iw/nb).toFixed(1)}" y="${T}" width="${(iw/nb+.5).toFixed(1)}" height="${ih}" fill="transparent"/>`;}).join('');
 const avg=p.reduce((a,q)=>a+q.y,0)/p.length;
 return `<div class="cwrap ach"><div class="achh"><b>${o.t}</b><p class="cread">Ø ${o.f(avg)}</p></div><svg class="chart" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="${gid}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${o.c}" stop-opacity=".3"/><stop offset="1" stop-color="${o.c}" stop-opacity="0"/></linearGradient></defs><line x1="${L}" x2="${W-Rr}" y1="${T}" y2="${T}" class="cg"/><line x1="${L}" x2="${W-Rr}" y1="${T+ih}" y2="${T+ih}" class="cg"/><text x="${W-Rr+4}" y="${T+4}" class="cl">${o.f(o.inv?lo:hi)}</text><text x="${W-Rr+4}" y="${T+ih+3}" class="cl">${o.f(o.inv?hi:lo)}</text><path d="${d}L${X(p[p.length-1].x).toFixed(1)},${T+ih}L${X(p[0].x).toFixed(1)},${T+ih}Z" fill="url(#${gid})"/><path d="${d}" fill="none" stroke="${o.c}" stroke-width="2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/><text x="${L}" y="${H-3}" class="cl">0</text><text x="${W-Rr}" y="${H-3}" class="cl" text-anchor="end">${num(Math.round(xm/100)/10)} km</text><circle class="cmk" r="5" fill="${o.c}" stroke="var(--card)" stroke-width="2.5" style="display:none"/>${hits}</svg></div>`;
}
function kmSplits(s){
 if(!s||!s.d||!s.t)return [];const out=[];let k=1,pi=0,ts0=0,hs=[],up=0,dn=0;
 for(let i=1;i<s.d.length;i++){const d0=s.d[i-1],d1=s.d[i];if(d0==null||d1==null)continue;if(s.hr&&s.hr[i])hs.push(s.hr[i]);if(s.el&&s.el[i]!=null&&s.el[i-1]!=null){const de=s.el[i]-s.el[i-1];if(de>0)up+=de;else dn-=de;}
  while(d1>=k*1000&&d1>d0){const f=(k*1000-d0)/(d1-d0),t=s.t[i-1]+(s.t[i]-s.t[i-1])*f;out.push({d:1000,t:t-ts0,hr:hs.length?hs.reduce((a,b)=>a+b,0)/hs.length:0,up,dn});ts0=t;hs=[];up=0;dn=0;k++;}}
 const last=s.d[s.d.length-1],rest=last-(k-1)*1000;if(rest>150)out.push({d:rest,t:s.t[s.t.length-1]-ts0,hr:hs.length?hs.reduce((a,b)=>a+b,0)/hs.length:0,up,dn});
 return out;
}
/* Aktivität als Vollbild-Seite (scrollt auf dem iPhone zuverlässig, wie das Training) */
function showPanel(html){let el=document.getElementById('apanel');if(!el){el=document.createElement('div');el.id='apanel';el.className='sheet apanel';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');document.body.appendChild(el);}
 el.innerHTML=`<header class="shead"><button class="lnk" data-act="closeAct">‹ Zurück</button><b>Aktivität</b><span></span></header><div class="apin">${html}</div>`;el.hidden=false;el.scrollTop=0;document.body.classList.add('lock');}
function closePanel(){const el=document.getElementById('apanel');if(el){el.hidden=true;el.innerHTML='';el.classList.remove('th');el.style.removeProperty('--sc');}if(sheet.hidden)document.body.classList.remove('lock');}
let curAct=null;
/* Karte im Vollbild: zwei Finger zoomen, ein Finger verschieben, Doppeltippen vergrössert */
function openMapFull(){
 const a=GD&&GD.acts?GD.acts.find(x=>String(x.id)===String(curAct)):null,d=a&&DET?DET[String(a.id)]:null;if(!d||!d.pl)return;
 let el=document.getElementById('mappanel');if(!el){el=document.createElement('div');el.id='mappanel';el.className='sheet mappanel';document.body.appendChild(el);}
 const W=Math.round(Math.min(innerWidth,700)),H=Math.round(innerHeight-120);
 el.innerHTML=`<header class="shead"><button class="lnk" data-act="mapClose">‹ Zurück</button><b>${esc(a.activityName||'Karte')}</b><button class="lnk" data-act="mapTiles">${state.settings.mapTiles?'Karte aus':'Karte ein'}</button></header>${routeSvg(d.pl,d.s,{full:1,W,H})}<p class="mhint">Mit zwei Fingern zoomen · Doppeltippen vergrössert</p>`;
 el.style.setProperty('--sc',sportKey(a.type,a.activityName).c);el.classList.add('th');
 el.hidden=false;document.body.classList.add('lock');
 const svg=el.querySelector('svg.mzoom');if(!svg)return;const vb0=svg.viewBox.baseVal,base={x:0,y:0,w:vb0.width,h:vb0.height};let v={...base};
 const set=()=>{v.w=Math.min(base.w,Math.max(base.w/8,v.w));v.h=v.w*base.h/base.w;v.x=Math.min(base.w-v.w*.2,Math.max(-v.w*.8,v.x));v.y=Math.min(base.h-v.h*.2,Math.max(-v.h*.8,v.y));svg.setAttribute('viewBox',`${v.x} ${v.y} ${v.w} ${v.h}`);};
 const pts=new Map();let last=null,lastTap=0;
 const toSvg=(cx,cy)=>{const r=svg.getBoundingClientRect();return {x:v.x+(cx-r.left)/r.width*v.w,y:v.y+(cy-r.top)/r.height*v.h};};
 const zoomAt=(cx,cy,f)=>{const p=toSvg(cx,cy);v.w/=f;v.h/=f;const r=svg.getBoundingClientRect();v.x=p.x-(cx-r.left)/r.width*v.w;v.y=p.y-(cy-r.top)/r.height*v.h;set();};
 svg.addEventListener('pointerdown',e=>{svg.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});last=null;
  if(pts.size===1){const t=Date.now();if(t-lastTap<300){zoomAt(e.clientX,e.clientY,2);lastTap=0;}else lastTap=t;}});
 svg.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;const prevP=pts.get(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});const r=svg.getBoundingClientRect();
  if(pts.size===1){v.x-=(e.clientX-prevP.x)/r.width*v.w;v.y-=(e.clientY-prevP.y)/r.height*v.h;set();}
  else if(pts.size===2){const [p1,p2]=[...pts.values()],dist=Math.hypot(p1.x-p2.x,p1.y-p2.y),cx=(p1.x+p2.x)/2,cy=(p1.y+p2.y)/2;if(last){zoomAt(cx,cy,dist/last.d);v.x-=(cx-last.cx)/r.width*v.w;v.y-=(cy-last.cy)/r.height*v.h;set();}last={d:dist,cx,cy};}});
 const up=e=>{pts.delete(e.pointerId);last=null;};svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
 svg.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.clientX,e.clientY,e.deltaY<0?1.2:1/1.2);},{passive:false});
}
function closeMapFull(){const el=document.getElementById('mappanel');if(el){el.hidden=true;el.innerHTML='';}const ap=document.getElementById('apanel');if((!ap||ap.hidden)&&sheet.hidden)document.body.classList.remove('lock');}
async function openAct(id){
 curAct=id;
 const a=GD&&Array.isArray(GD.acts)?GD.acts.find(x=>String(x.id)===String(id)):null;if(!a)return;
 const run=/run/i.test(a.type),has=GD.detIds&&GD.detIds.includes(String(a.id));
 if(has&&!DET){showPanel(`<h3 class="adh">${esc(a.activityName||'Aktivität')}</h3><p class="mut sm">Details werden geladen …</p>`);try{await loadDet();}catch(e){DET={};}const pe=document.getElementById('apanel');if(!pe||pe.hidden)return;}
 const d=has&&DET?DET[String(a.id)]:null,S=(d&&d.sum)||{},k=sportKey(a.type,a.activityName);
 const dist=a.distance||0,dur=a.duration||a.movingDuration||0,pace=dist>50&&dur?dur/(dist/1000):0,isSpd=/^(bike|water|winter)$/.test(k.id);
 const st=new Date(String(a.startTimeLocal).replace(' ','T'));
 const v=(x,f)=>x==null||x===''||!Number.isFinite(Number(x))||Number(x)===0?null:f(Number(x));
 const G=(arr)=>arr.filter(x=>x[1]!=null);
 const gHeart=G([['Ø Puls',v(a.averageHR,x=>Math.round(x)+' bpm')],['Max. Puls',v(a.maxHR,x=>Math.round(x)+' bpm')]]);
 const gTrain=G([['Belastung',v(a.activityTrainingLoad,x=>Math.round(x))],['VO₂max',v(a.vO2MaxValue,x=>num(x))],['Kalorien',v(a.calories,x=>thou(x)+' kcal')],['Body Battery',v(a.differenceBodyBattery,x=>(x>0?'+':'')+Math.round(x))],['Schweissverlust',v(a.waterEstimated,x=>thou(x)+' ml')]]);
 const gDyn=G([['Ø Kadenz',v(a.averageRunningCadenceInStepsPerMinute??S.averageRunCadence,x=>Math.round(x)+' spm')],['Schrittlänge',v(a.avgStrideLength??S.strideLength,x=>num(Math.round(x)/100)+' m')],['Bodenkontakt',v(a.avgGroundContactTime??S.groundContactTime,x=>Math.round(x)+' ms')],['Vert. Oszillation',v(a.avgVerticalOscillation??S.verticalOscillation,x=>num(Math.round(x*10)/10)+' cm')],['Vert. Verhältnis',v(a.avgVerticalRatio??S.verticalRatio,x=>num(Math.round(x*10)/10)+' %')],['Ø Leistung',v(a.avgPower??S.averagePower,x=>Math.round(x)+' W')]]);
 const gRoute=G([['Anstieg',v(a.elevationGain??S.elevationGain,x=>Math.round(x)+' m')],['Abstieg',v(a.elevationLoss??S.elevationLoss,x=>Math.round(x)+' m')],['Max. Tempo',v(a.maxSpeed??S.maxSpeed,x=>isSpd?num(Math.round(x*36)/10)+' km/h':mmss(Math.round(1000/x))+' /km')],['Bester km',v(a.fastestSplit_1000,x=>mmss(Math.round(x)))],['Temperatur',v(a.maxTemperature??S.averageTemperature,x=>Math.round(x)+' °C')]]);
 const TEL=x=>x<1?'kein Effekt':(x<2?'gering':(x<3?'erhaltend':(x<4?'verbessernd':(x<5?'stark verbessernd':'überlastend')))),TEC=x=>x<2?'#94a3b8':(x<3?'#3b82f6':(x<4?'#22c55e':(x<5?'#f59e0b':'#dc2626')));
 const te=[['Aerob',a.aerobicTrainingEffect??S.trainingEffect],['Anaerob',a.anaerobicTrainingEffect??S.anaerobicTrainingEffect]].filter(x=>x[1]!=null&&Number.isFinite(Number(x[1])));
 const teHtml=te.length?`<div class="ate">${te.map(([l,x])=>`<div><span>${l}</span><b class="num">${num(Math.round(x*10)/10)}</b><em>${TEL(x)}</em><i><b style="width:${Math.min(100,x/5*100).toFixed(0)}%;background:${TEC(x)}"></b></i></div>`).join('')}</div>`:'';
 const grid=arr=>arr.length?`<div class="atiles">${arr.map(([l,x])=>`<div><span>${l}</span><b class="num">${x}</b></div>`).join('')}</div>`:'';
 const sec=(t,html)=>html?`<section class="asec"><h4>${t}</h4>${html}</section>`:'';
 const ss=d&&d.s,sx=ss&&ss.d?ss.d:null,SC=k.c;
 const charts=sx?[
  ss.sp?xyChart(sx,ss.sp.map(x=>x>0.5?(isSpd?x*3.6:1000/x):null),isSpd?{t:'Tempo',c:'#0891b2',f:x=>num(Math.round(x*10)/10)+' km/h',clip:1}:{t:'Pace',c:'#0ea5e9',inv:1,clip:1,f:x=>mmss(Math.round(x))+' /km'}):'',
  ss.hr?xyChart(sx,ss.hr.map(x=>x||null),{t:'Herzfrequenz',c:'#dc2626',f:x=>Math.round(x)+' bpm'}):'',
  ss.el?xyChart(sx,ss.el,{t:'Höhe',c:'#16a34a',f:x=>Math.round(x)+' m'}):'',
  ss.cd?xyChart(sx,ss.cd.map(x=>x||null),{t:'Kadenz',c:'#a855f7',clip:1,f:x=>Math.round(x)+' spm'}):'',
  ss.pw?xyChart(sx,ss.pw.map(x=>x||null),{t:'Leistung',c:'#ca8a04',clip:1,f:x=>Math.round(x)+' W'}):''].join(''):'';
 let sp=run?kmSplits(ss):[];if(!sp.length&&d&&d.laps)sp=d.laps.filter(l=>l.d>50).map(l=>({d:l.d,t:l.t,hr:l.hr,up:l.up,dn:l.dn}));
 const full=sp.filter(x=>x.d>=900).map(x=>x.t/x.d),fast=full.length?Math.min(...full):0,slow=full.length?Math.max(...full):0,bw=x=>slow>fast?30+70*(slow-x)/(slow-fast):100;
 const spl=sp.length?`<h4>${run&&ss?'Kilometer':'Runden'}</h4><table class="atab"><thead><tr><th>${run&&ss?'km':'#'}</th><th>${isSpd?'Tempo':'Pace'}</th><th></th><th>Puls</th><th>Höhe</th></tr></thead><tbody>${sp.map((x,i)=>`<tr${x.d>=900&&Math.abs(x.t/x.d-fast)<1e-9?' class="best"':''}><td>${i+1}${x.d<950?` <small>${num(Math.round(x.d/10)/100)} km</small>`:''}</td><td class="num">${isSpd?num(Math.round(x.d/x.t*36)/10):mmss(Math.round(x.t/(x.d/1000)))}${x.d<950||Math.abs(x.d-1000)>30?` <small>${fmtT(x.t)}</small>`:''}</td><td><span class="pbar"><i style="width:${x.d>=900?bw(x.t/x.d).toFixed(0):30}%"></i></span></td><td class="num">${x.hr?Math.round(x.hr):'–'}</td><td class="num">${x.up!=null?`+${Math.round(x.up||0)}/−${Math.round(x.dn||0)}`:'–'}</td></tr>`).join('')}</tbody></table>`:'';
 const zs=d&&d.z&&d.z.length?d.z.map(z=>({n:z.n,s:z.s,lo:z.lo})).filter(z=>z.s>0||(z.n>=1&&z.n<=5)):[1,2,3,4,5].map(n=>({n,s:a['hrTimeInZone_'+n]||0})).filter(z=>z.s>0);
 const zt=zs.reduce((x,z)=>x+z.s,0),ZC=['#94a3b8','#3b82f6','#22c55e','#f59e0b','#dc2626'];
 const zon=zt?`<h4>Zeit in Pulszonen</h4><div class="azones">${zs.map(z=>`<div><span>${z.n===0?'unter Zone 1':'Zone '+z.n}${z.lo?` <small>ab ${Math.round(z.lo)}</small>`:''}</span><i><b style="width:${(z.s/zt*100).toFixed(1)}%;background:${z.n===0?'#cbd5e1':ZC[(z.n-1)%5]}"></b></i><em class="num">${fmtT(z.s)} · ${Math.round(z.s/zt*100)} %</em></div>`).join('')}</div>`:'';
 const gps=dist>300&&!/lap_swim|pool|indoor|virtual|treadmill/i.test(a.type);
 const note=gps&&!has?`<p class="mut sm anote asec">Karte, Verlauf und ${run?'Kilometer-Splits':'Runden'} kommen mit den nächsten grossen Garmin-Abrufen (stündlich, jeweils ein paar Aktivitäten).</p>`:(gps&&has&&d&&!d.pl&&!ss?`<p class="mut sm anote asec">Für diese Aktivität hat Garmin noch keine Strecke herausgegeben. Der Abruf versucht es an den nächsten Tagen nochmals über andere Wege (auch GPX-Export).</p>`:'');
showPanel(`<section class="ahero" style="--c:${k.c}"><span class="ak">${esc(k.t)}${k.sub&&k.sub!==k.t?' · '+esc(k.sub):''}</span><h2>${esc(a.activityName||k.sub)}</h2><p>${isNaN(st)?'':`${fmtLong(st)} ${st.getFullYear()} · ${String(st.getHours()).padStart(2,'0')}:${String(st.getMinutes()).padStart(2,'0')} Uhr`}${a.locationName?' · '+esc(a.locationName):''}</p>
<div class="ahs">${dist>50?`<div><span>Distanz</span><b class="num">${num(Math.round(dist/10)/100)}<small>km</small></b></div>`:''}<div><span>Zeit</span><b class="num">${fmtT(dur)}</b></div>${pace?`<div><span>${isSpd?'Ø Tempo':'Ø Pace'}</span><b class="num">${isSpd?num(Math.round(dist/dur*36)/10):mmss(Math.round(pace))}<small>${isSpd?'km/h':'/km'}</small></b></div>`:(a.averageHR?`<div><span>Ø Puls</span><b class="num">${Math.round(a.averageHR)}<small>bpm</small></b></div>`:'')}</div></section>
${d&&d.pl?`<section class="asec amapc">${routeSvg(d.pl,ss)}</section>`:''}${note}
${sec('Herzfrequenz',grid(gHeart)+(zon?zon.replace('<h4>Zeit in Pulszonen</h4>','<p class="asub">Zeit in Pulszonen</p>'):''))}
${sec('Trainingseffekt',teHtml+grid(gTrain))}
${charts?`<section class="asec"><h4>Verlauf</h4>${charts}</section>`:''}
${sec(run?'Kilometer':'Runden',spl.replace(/<h4>[^<]*<\/h4>/,''))}
${sec(run?'Laufdynamik':'Leistung',grid(gDyn))}
${sec('Strecke und Tempo',grid(gRoute))}`);
 const pe=document.getElementById('apanel');if(pe){pe.style.setProperty('--sc',k.c);pe.classList.add('th');}
}

/* ================= Ansicht: Statistik ================= */
let statSeg='gym',statYear=null;
const SEGS=[['sport','Sportarten'],['health','Gesundheit'],['best','Bestzeiten'],['year','Jahr']];
let statSport='gym';
/* Schlüssel je Sportart: feste Kategorien (mit Unterarten) oder eigene Garmin-Sportart */
function sportKey(type,name){const k=catOf(type)||(name?catOf(String(name).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z]+/g,'_')):null);if(k)return {id:k.c.id,t:k.c.t,c:k.c.c,sub:k.sub};const t=String(type||'other').toLowerCase(),sp=sportOf(t);return {id:'x_'+t,t:sp[0],c:sp[1],sub:sp[0]};}
function sportList(){
 const m={};(GD&&Array.isArray(GD.acts)?GD.acts:[]).forEach(a=>{const k=sportKey(a.type,a.activityName);const o=m[k.id]=m[k.id]||{id:k.id,t:k.t,c:k.c,sec:0};o.sec+=a.duration||a.movingDuration||0;});
 const fixed=[{id:'gym',t:'Gym',c:'#5b3fd1'},{id:'run',t:'Laufen',c:'#ea580c'}].concat(CATS.filter(C=>C.fix&&C.id!=='run'&&C.id!=='gym').map(C=>({id:C.id,t:C.t,c:C.c,sec:(m[C.id]||{}).sec||0})));
 return fixed.concat(Object.values(m).filter(x=>!fixed.some(f=>f.id===x.id)).sort((a,b)=>b.sec-a.sec));
}
function mCard(id,wide){
 const M=METRICS[id],l=mLast(id),pts=mSeries(id,14),avg=mAvg(mSeries(id,7));
 return `<button class="mcard${wide?' wide':''}" data-act="metric" data-m="${id}"><span class="mk" style="--c:${M.c}">${esc(M.t)}</span><b class="num">${l?M.f(l.v):'–'}${l&&M.u?`<small>${M.u}</small>`:''}</b><em>${avg!=null?`Ø 7 T. ${M.f(avg)}`:(l?fmtShort(parseKey(l.k)):'keine Werte')}</em>${chart(pts,{c:M.c,bar:M.bar,h:64,mini:true,sparse:M.sparse}).replace('class="chart"','class="chart mini"')}</button>`;
}
function vStats(){
 if(!SEGS.some(x=>x[0]===statSeg))statSeg='sport';
 const tabs=`<div class="segmain" role="tablist">${SEGS.map(([k,l])=>`<button role="tab" aria-selected="${k===statSeg}" data-act="statSeg" data-s="${k}">${l}</button>`).join('')}</div>`;
 if(statSeg==='sport'){const L=sportList();if(!L.some(x=>x.id===statSport))statSport='gym';
  const chips=`<div class="segbar sports2">${L.map(x=>`<button aria-selected="${x.id===statSport}" data-act="statSport" data-s="${esc(x.id)}"><i style="background:${x.c}"></i>${esc(x.t)}</button>`).join('')}</div>`;
  return tabs+chips+(statSport==='gym'?stGym():(statSport==='run'?stRun():stSport(statSport)));}
 const f={health:stHealth,best:stBest,year:stYear}[statSeg];
 return tabs+f();
}
function stGym(){
 const ws=weekStart(new Date()),v=volume(Date.now()-7*DAY),tg=planTargets();
 const rows=MUSCLES.filter(m=>tg[m.id]>0||v[m.id]>0).map(m=>{const T=tg[m.id],mx=Math.max(T*1.5,v[m.id],1);return `<div class="mr"><span>${esc(m.name)}</span><div class="tr"><i style="width:${(v[m.id]/mx*100).toFixed(1)}%"></i>${T?`<b style="left:${(T/mx*100).toFixed(1)}%"></b>`:''}</div><em class="num">${num(v[m.id])}${T?' / '+num(T):''}</em></div>`;}).join('');
 const wk=state.sessions.filter(s=>s.ts>=ws.getTime()),last7=state.sessions.filter(s=>s.ts>=Date.now()-7*DAY);
 const sets=last7.reduce((a,s)=>a+s.sets.length,0),vol=last7.reduce((a,s)=>a+s.sets.reduce((b,x)=>b+x.w*x.r,0),0);
 const yr=String(new Date().getFullYear()),ys=state.sessions.filter(x=>key(new Date(x.ts)).startsWith(yr)),gs=(GD&&Array.isArray(GD.acts)?GD.acts:[]).filter(a=>String(a.startTimeLocal).startsWith(yr)&&sportKey(a.type,a.activityName).id==='gym'),useG=gs.length>ys.length,yn=useG?gs.length:ys.length,yh=useG?gs.reduce((a,x)=>a+(x.duration||0),0):ys.reduce((a,x)=>a+(x.dur||0)*60,0);
 return `<section class="yhero" style="background:linear-gradient(135deg,#5b3fd1,color-mix(in srgb,#5b3fd1 45%,#111))"><span>Gym · ${yr}</span><b class="num">${yn}<small>${yn===1?'Training':'Trainings'}</small></b><em>${yh?fmtH(yh)+' h':''}${useG?' · laut Garmin':''}</em></section><div class="kpis"><div><span>Diese Woche</span><b class="num">${wk.length}</b><em>Trainings</em></div><div><span>7 Tage</span><b class="num">${sets}</b><em>Sätze</em></div><div><span>7 Tage</span><b class="num">${vol>=1000?num(Math.round(vol/100)/10)+'t':Math.round(vol)}</b><em>bewegt (kg × Wdh.)</em></div></div>
<section class="card"><h3>Muskeln der letzten 7 Tage</h3><p class="mut sm">Hauptmuskel zählt 1 Satz, Hilfsmuskel 0,5. Strich = Plan aus A + B.</p><div class="body">${bodyMap(v,id=>tg[id]>0?v[id]/tg[id]:v[id]/4)}<div class="mrows">${rows||'<p class="empty">Noch keine Trainings in den letzten 7 Tagen.</p>'}</div></div></section>`;
}
const HGROUPS=[['Erholung & Schlaf',['ready','bb','bbCharged','bbDrained','sleep','sleepScore','deep','rem','light','awake','nap','sleepStress','restless','hrv','rhr','rhr7','resp']],
 ['Stress & Belastung',['stress','stressMax','stHigh','stRest','trReady','load']],
 ['Aktivität',['steps','dist','floors','imin','act','sed','kcal','akcal']],
 ['Herz & Leistung',['vo2','hrMin','hrMax']],
 ['Körper',['weight']]];
function sleepPhases(){
 const l=['sleepS','deepS'].map(()=>0);let k=null;for(let i=0;i<4;i++){const kk=key(addDays(new Date(),-i)),g=gday(kk);if(g&&g.sleepS&&(g.deepS||g.remS||g.lightS)){k=kk;break;}}
 if(!k)return '';const g=gday(k),P=[['deepS','Tief','#4338ca'],['lightS','Leicht','#a78bfa'],['remS','REM','#7c3aed'],['awakeS','Wach','#cbd5e1']].filter(p=>g[p[0]]>0),tot=P.reduce((a,p)=>a+g[p[0]],0);
 return `<section class="card"><div class="chead"><h3>Schlafphasen</h3><span class="mut sm">${fmtShort(parseKey(k))} · ${fmtH(g.sleepS)} h</span></div><div class="sph">${P.map(p=>`<i style="flex:${g[p[0]]};background:${p[2]}"></i>`).join('')}</div><div class="sphl">${P.map(p=>`<span><i style="background:${p[2]}"></i>${p[1]} <b class="num">${fmtH(g[p[0]])}</b> <em>${Math.round(g[p[0]]/tot*100)} %</em></span>`).join('')}</div></section>`;
}
function stHealth(){
 if(!GD&&!Object.keys(state.readiness).length)return `<section class="card"><p class="empty">Hier erscheinen alle Gesundheitswerte von Garmin – Body Battery, Schlaf mit Phasen, HRV, Ruhepuls, Stress, SpO₂, Atmung, Schritte, VO₂max, Körperwerte und mehr, jeweils mit Verlauf über 7 Tage bis 1 Jahr. Sobald die Garmin-Automatik läuft (Einstellungen → Garmin), füllt sich das von selbst.</p></section>`;
 const has=id=>id==='ready'||!!mLast(id),missing=[];
 const out=HGROUPS.map(([t,ids])=>{const ok=ids.filter(id=>METRICS[id]&&has(id));ids.forEach(id=>{if(METRICS[id]&&!has(id))missing.push(METRICS[id].t);});
  if(!ok.length)return '';return `<h3 class="hgrp">${t}</h3>${t==='Erholung & Schlaf'?sleepPhases():''}<div class="mgrid">${ok.map(id=>mCard(id,id==='ready')).join('')}</div>`;}).join('');
 return out+`<p class="mut sm center">Antippen für den Verlauf über 7 Tage bis 1 Jahr.</p>${missing.length?`<details class="card hmiss"><summary>Noch keine Daten (${missing.length})</summary><p class="mut sm">${missing.map(esc).join(' · ')}</p><p class="mut sm">Diese Werte erscheinen automatisch, sobald Garmin sie liefert. SpO₂, Atmung, Trinkmenge, Fitnessalter, Rennprognose und Laktatschwelle gibt die Garmin-Schnittstelle nicht heraus, deshalb fragt die App sie gar nicht erst ab.</p></details>`:''}`;
}
function stRun(){
 const runs=allRuns(),c=ctx(),ws=weekStart(new Date());
 const wk=[];for(let i=11;i>=0;i--){const s=addDays(ws,-7*i),e=addDays(s,7),k0=key(s),k1=key(e);const done=runs.filter(r=>r.day>=k0&&r.day<k1).reduce((a,r)=>a+r.km,0);const plan=weekDates(s).map(d=>PLAN_MAP[key(d)]?planRun(PLAN_MAP[key(d)],c):null).filter(Boolean).reduce((a,r)=>a+r.km,0);wk.push({s,done,plan});}
 const mk=Math.max(10,...wk.map(x=>Math.max(x.done,x.plan)));
 const bars=wk.map((x,i)=>`<div class="wcol"><div class="wbar">${x.plan?`<i class="pl" style="height:${(x.plan/mk*100).toFixed(1)}%"></i>`:''}<i class="dn" style="height:${(x.done/mk*100).toFixed(1)}%"></i></div><span>${i===11?'jetzt':(i%3===2?fmtDM(x.s):'')}</span></div>`).join('');
 const yr=String(new Date().getFullYear()),ry=runs.filter(r=>r.day.startsWith(yr)),m4=runs.filter(r=>r.day>=key(addDays(new Date(),-28))&&r.sec>0);
 const pace=m4.length?m4.reduce((a,r)=>a+r.sec,0)/m4.reduce((a,r)=>a+r.km,0):0;
 const doneN=PLAN_ROWS.filter(r=>r[1]!=='RACE'&&r[0]<=key(new Date())).filter(r=>{const d=parseKey(r[0]),x=effective(d,c,state.overrides);return x.type==='run'&&isDone(x,d);}).length;
 const nR=LISTN.run||10,list=runs.slice(0,nR).map(r=>`<li${r.a?` class="tap" data-act="openAct" data-id="${esc(r.a.id)}"`:''}><div class="rl1"><b>${fmtShort(parseKey(r.day))}</b><small>${r.a&&r.a.activityName?esc(r.a.activityName):'Lauf'}</small></div><div class="rl2"><b class="num">${km(Math.round(r.km*10)/10)}</b><small>${r.sec?mmss(Math.round(r.sec/r.km))+' /km':''}${r.hr?' · '+Math.round(r.hr)+' bpm':''}</small></div></li>`).join('');
 const rsec=ry.reduce((a,r)=>a+r.sec,0),lng=ry.reduce((m,r)=>Math.max(m,r.km),0);
 return `<section class="yhero" style="background:linear-gradient(135deg,#ea580c,color-mix(in srgb,#ea580c 45%,#111))"><span>Laufen · ${yr}</span><b class="num">${thou(ry.reduce((a,r)=>a+r.km,0))}<small>km</small></b><em>${ry.length} Läufe${rsec?' · '+fmtH(rsec)+' h':''}</em></section><div class="kpis"><div><span>Längster Lauf</span><b class="num">${lng?num(Math.round(lng*10)/10):'–'}</b><em>km · ${yr}</em></div><div><span>Ø Pace 4 Wo.</span><b class="num">${pace?mmss(Math.round(pace)):'–'}</b><em>/km</em></div><div><span>Marathonplan</span><b class="num">${doneN}/${PLAN_COUNT}</b><em>erledigt</em></div></div>
<section class="card runc"><div class="chead"><h3>Wochenkilometer</h3><span class="legend2"><i class="dn"></i>gelaufen <i class="pl"></i>Plan</span></div><div class="wchart">${bars}</div></section>
<div class="mgrid">${mCard('vo2',true)}</div>
<section class="card"><h3>Letzte Läufe</h3>${list?`<ul class="rl">${list}</ul>${moreBtn('run',Math.min(nR,runs.length),runs.length)}`:'<p class="empty">Noch keine Läufe.</p>'}</section>`;
}
/* «Mehr laden» in den Listen: je Liste merken, wie viele Einträge sichtbar sind */
const LISTN={};
document.addEventListener('gesturestart',e=>{if(!(e.target.closest&&e.target.closest('.amap.full')))e.preventDefault();},{passive:false});
document.addEventListener('dblclick',e=>{if(!(e.target.closest&&e.target.closest('.amap.full')))e.preventDefault();},{passive:false});
function moreBtn(k,shown,total){return shown<total?`<button class="btn line loadmore" data-act="more" data-k="${esc(k)}">Mehr laden <small>${shown} von ${total}</small></button>`:(total>10?`<p class="mut sm moreall">Alle ${total} angezeigt</p>`:'');}
function stSport(id){
 const C=sportList().find(x=>x.id===id);if(!C)return '';
 if(!GD)return `<section class="card sempty"><span class="sdot" style="--c:${C.c}"></span><h3>${esc(C.t)}</h3><p class="mut">Hier erscheinen deine ${esc(C.t)}-Einheiten, sobald die Garmin-Automatik Daten geliefert hat (Einstellungen → Garmin).</p></section>`;
 const yr=String(new Date().getFullYear()),all=(GD&&Array.isArray(GD.acts)?GD.acts:[]).map(a=>({a,k:sportKey(a.type,a.activityName)})).filter(x=>x.k.id===id).sort((x,y)=>x.a.startTimeLocal<y.a.startTimeLocal?1:-1);
 if(!all.length)return `<section class="card sempty"><span class="sdot" style="--c:${C.c}"></span><h3>${C.t}</h3><p class="mut">Noch keine ${C.t==='Gym'?'Krafttrainings':C.t+'-Einheiten'} von Garmin. Sobald deine Uhr eine solche Aktivität aufzeichnet, erscheint sie hier.</p></section>`;
 const ya=all.filter(x=>String(x.a.startTimeLocal).startsWith(yr)),dur=x=>x.a.duration||x.a.movingDuration||0;
 const sec=ya.reduce((s,x)=>s+dur(x),0),dist=ya.reduce((s,x)=>s+(x.a.distance||0),0),hrs2=ya.filter(x=>x.a.averageHR),hr=hrs2.length?hrs2.reduce((s,x)=>s+x.a.averageHR,0)/hrs2.length:0,kc=ya.reduce((s,x)=>s+(x.a.calories||0),0);
 const subs={};ya.forEach(x=>{const o=subs[x.k.sub]=subs[x.k.sub]||{n:0,sec:0,m:0};o.n++;o.sec+=dur(x);o.m+=x.a.distance||0;});
 const sl=Object.entries(subs).sort((a,b)=>b[1].sec-a[1].sec),mx=Math.max(1,...sl.map(x=>x[1].sec));
 const mon=[...Array(12)].map((_,i)=>{const p=`${yr}-${String(i+1).padStart(2,'0')}`;return ya.filter(x=>String(x.a.startTimeLocal).startsWith(p)).reduce((s,x)=>s+dur(x),0)/3600;}),mm=Math.max(1,...mon),ML=['J','F','M','A','M','J','J','A','S','O','N','D'];
 const tile=(l,v,e)=>`<div><span>${l}</span><b class="num">${v}</b><em>${e||'&nbsp;'}</em></div>`;
 const nS=LISTN['s_'+id]||10,list=all.slice(0,nS).map(x=>{const a=x.a,d=String(a.startTimeLocal).slice(0,10);return `<li class="tap" data-act="openAct" data-id="${esc(a.id)}"><div class="rl1"><b>${fmtShort(parseKey(d))}</b><small>${esc(x.k.sub)}${a.activityName&&a.activityName!==x.k.sub?' · '+esc(a.activityName):''}</small></div><div class="rl2"><b class="num">${a.distance>50?km(Math.round(a.distance/100)/10):fmtH(dur(x))+' h'}</b><small>${a.distance>50?fmtH(dur(x))+' h':''}${a.averageHR?(a.distance>50?' · ':'')+Math.round(a.averageHR)+' bpm':''}</small></div></li>`;}).join('');
 return `<section class="yhero" style="background:linear-gradient(135deg,${C.c},color-mix(in srgb,${C.c} 45%,#111))"><span>${C.t} · ${yr}</span><b class="num">${fmtH(sec)}<small>h</small></b><em>${ya.length} ${ya.length===1?'Einheit':'Einheiten'}${dist>0?' · '+thou(dist/1000)+' km':''}</em></section>
<div class="kpis">${tile('Einheiten',ya.length,yr)}${tile('Ø Dauer',ya.length?fmtH(sec/ya.length):'–','h')}${dist>0?tile('Distanz',thou(dist/1000),'km'):tile('Kalorien',thou(kc),'kcal')}${hr?tile('Ø Puls',Math.round(hr),'bpm'):''}${dist>0&&kc?tile('Kalorien',thou(kc),'kcal'):''}${sec&&dist>0?tile('Ø Tempo',/^(bike|water|winter)$/.test(id)?num(Math.round(dist/sec*36)/10):mmss(Math.round(sec/(dist/1000))),/^(bike|water|winter)$/.test(id)?'km/h':'/km'):''}</div>
${sl.length>1?`<section class="card"><h3>Aufteilung ${yr}</h3><ul class="sports">${sl.map(([k,o])=>`<li><div class="sp1"><i style="background:${C.c}"></i><b>${esc(k)}</b><span class="num">${fmtH(o.sec)} h</span></div><div class="spbar"><i style="width:${(o.sec/mx*100).toFixed(1)}%;background:${C.c}"></i></div><small>${o.n} ${o.n===1?'Einheit':'Einheiten'}${o.m>50?' · '+thou(o.m/1000)+' km':''}</small></li>`).join('')}</ul></section>`:''}
<section class="card"><h3>Stunden pro Monat</h3><div class="mchart">${mon.map((v,i)=>`<div class="mcol"><div class="mbar"><i style="height:${(v/mm*100).toFixed(1)}%;background:${C.c}"></i></div><span>${ML[i]}</span>${v?`<em class="num">${v>=10?Math.round(v):num(Math.round(v*10)/10)}</em>`:''}</div>`).join('')}</div></section>
<section class="card"><h3>Letzte Einheiten</h3><ul class="rl">${list}</ul>${moreBtn('s_'+id,Math.min(nS,all.length),all.length)}</section>`;
}
function stBest(){
 const {res,longest}=bests();
 const goal={21097.5:'Plan: HM-Test ≤ 1:41',42195:`Ziel ${hm(state.settings.target)}`};
 const cards=BEST.map(([m,l])=>{const b=res[m];return `<div class="bcard b${String(m).replace('.','')}${b?'':' none'}"><span>${l}</span><b class="num">${b?fmtT(b.t):'–'}</b><em>${b?`${mmss(Math.round(b.t/(m/1000)))} /km · ${fmtShort(parseKey(b.day))} ${parseKey(b.day).getFullYear()}${b.est?' · aus Ø-Pace':''}`:(goal[m]||'noch keine Zeit')}</em>${b&&goal[m]?`<i>${goal[m]}</i>`:''}</div>`;}).join('');
 const vmax=GKEYS().map(k=>GD.days[k].vo2).filter(Number.isFinite);
 return `<div class="bgrid">${cards}<div class="bcard lr"><span>Längster Lauf</span><b class="num">${longest?km(Math.round(longest.km*10)/10):'–'}</b><em>${longest?`${fmtShort(parseKey(longest.day))} ${parseKey(longest.day).getFullYear()}${longest.sec?' · '+fmtT(longest.sec):''}`:'noch kein Lauf'}</em></div><div class="bcard vo"><span>Höchste VO₂max</span><b class="num">${vmax.length?num(Math.max(...vmax)):'–'}</b><em>${vmax.length?'laut Garmin':'noch keine Werte'}</em></div></div><p class="mut sm center">Bestzeiten aus deinen Garmin-Läufen (schnellster Abschnitt). «aus Ø-Pace» = aus einem längeren Lauf hochgerechnet.</p>`;
}
function stYear(){
 const yrs=[...new Set([String(new Date().getFullYear()),...GKEYS().map(k=>k.slice(0,4)),...state.runs.map(r=>r.day.slice(0,4)),...state.sessions.map(s=>String(new Date(s.ts).getFullYear()))])].filter(y=>/^\d{4}$/.test(y)).sort();
 if(!statYear||!yrs.includes(statYear))statYear=yrs[yrs.length-1];
 const Y=statYear,days=GKEYS().filter(k=>k.startsWith(Y)).map(k=>GD.days[k]);
 const sum=f=>days.reduce((a,d)=>a+(Number.isFinite(d[f])?d[f]:0),0),cnt=f=>days.filter(d=>Number.isFinite(d[f])).length,avg=f=>cnt(f)?sum(f)/cnt(f):null;
 const acts=(GD&&Array.isArray(GD.acts)?GD.acts:[]).filter(a=>String(a.startTimeLocal||'').startsWith(Y));
 const by={};acts.forEach(a=>{const k=sportKey(a.type,a.activityName),t=k.id;const o=by[t]=by[t]||{n:0,sec:0,m:0,subs:{},t:k.t,c:k.c};o.n++;o.sec+=a.duration||a.movingDuration||0;o.m+=a.distance||0;o.subs[k.sub]=(o.subs[k.sub]||0)+1;});
 const gymN=state.sessions.filter(s=>String(new Date(s.ts).getFullYear())===Y).length;
 const types=Object.entries(by).sort((a,b)=>b[1].sec-a[1].sec),mxs=Math.max(1,...types.map(t=>t[1].sec));
 const totalSec=types.reduce((a,t)=>a+t[1].sec,0);
 const runs=allRuns().filter(r=>r.day.startsWith(Y)),rkm=runs.reduce((a,r)=>a+r.km,0),rsec=runs.filter(r=>r.sec).reduce((a,r)=>a+r.sec,0),rkm2=runs.filter(r=>r.sec).reduce((a,r)=>a+r.km,0);
 const mon=[...Array(12)].map((_,i)=>{const p=`${Y}-${String(i+1).padStart(2,'0')}`;return runs.filter(r=>r.day.startsWith(p)).reduce((a,r)=>a+r.km,0);}),mm=Math.max(10,...mon);
 const ML=['J','F','M','A','M','J','J','A','S','O','N','D'];
 const months=[...Array(12)].map((_,i)=>{const p=`${Y}-${String(i+1).padStart(2,'0')}`;const parts=types.map(([t,o])=>[o.c,acts.filter(a=>String(a.startTimeLocal).startsWith(p)&&sportKey(a.type,a.activityName).id===t).reduce((s,a)=>s+(a.duration||a.movingDuration||0),0)/3600]).filter(x=>x[1]>0);const gs=state.sessions.filter(x=>key(new Date(x.ts)).startsWith(p)).reduce((s2,x)=>s2+x.dur,0)/3600;if(gs&&!by.gym)parts.push(['#5b3fd1',gs]);return {parts,tot:parts.reduce((s2,x)=>s2+x[1],0)};}),mmax=Math.max(1,...months.map(m=>m.tot));
 const tile=(l,v,s)=>`<div><span>${l}</span><b class="num">${v}</b><em>${s||'&nbsp;'}</em></div>`;
 return `<div class="segbar years">${yrs.map(y=>`<button aria-selected="${y===Y}" data-act="statYear" data-y="${y}">${y}</button>`).join('')}</div>
<section class="yhero"><span>${Y}</span><b class="num">${fmtH(totalSec)}<small>h</small></b><em>${acts.length} Aktivitäten · ${types.length} Sportarten${gymN?` · ${gymN} Gym-Trainings mit der App`:''}</em></section>
<div class="kpis k4">${tile('Schritte',cnt('steps')?thou(sum('steps')):'–',cnt('steps')?`Ø ${thou(avg('steps'))} pro Tag`:'')}${tile('Zu Fuss',cnt('distM')?thou(sum('distM')/1000)+' km':'–','alle Schritte')}${tile('Aktive kcal',cnt('akcal')?thou(sum('akcal')):'–','')}${tile('Intensitätsminuten',days.length?thou(sum('modMin')+2*sum('vigMin')):'–','')}${tile('Ø Schlaf',avg('sleepS')?fmtH(avg('sleepS'))+' h':'–','')}${tile('Ø Ruhepuls',avg('rhr')?Math.round(avg('rhr'))+' bpm':'–','')}${tile('Stockwerke',cnt('floors')?thou(sum('floors')):'–','')}${tile('Ø Stress',avg('stress')?Math.round(avg('stress')):'–','')}</div>
<section class="card"><h3>Sportarten</h3>${types.length?`<ul class="sports">${types.map(([t,o])=>{const n=o.t,c=o.c;return `<li><div class="sp1"><i style="background:${c}"></i><b>${esc(n)}</b><span class="num">${fmtH(o.sec)} h</span></div><div class="spbar"><i style="width:${(o.sec/mxs*100).toFixed(1)}%;background:${c}"></i></div><small>${o.n} ${o.n===1?'Einheit':'Einheiten'}${o.m>0?' · '+thou(o.m/1000)+' km':''}${Object.keys(o.subs).length>1?' · '+Object.entries(o.subs).map(([k,v])=>`${esc(k)} ${v}`).join(', '):''}</small></li>`;}).join('')}</ul>`:'<p class="empty">Keine Aktivitäten von Garmin in diesem Jahr.</p>'}</section>
<section class="card"><h3>Stunden pro Monat, alle Sportarten</h3><div class="mchart stack">${months.map((m,i)=>`<div class="mcol"><div class="mbar">${m.parts.map(([c,h])=>`<i style="height:${(h/mmax*100).toFixed(2)}%;background:${c}"></i>`).join('')}</div><span>${ML[i]}</span>${m.tot?`<em class="num">${m.tot>=10?Math.round(m.tot):num(Math.round(m.tot*10)/10)}</em>`:''}</div>`).join('')}</div><div class="slegend">${types.slice(0,8).map(([t,o])=>`<span style="--c:${o.c}">${esc(o.t)}</span>`).join('')}</div></section>
<section class="card"><h3>Laufen ${Y}</h3><div class="kpis k4 flat">${tile('Distanz',thou(rkm)+' km','')}${tile('Läufe',runs.length,'')}${tile('Ø Pace',rkm2?mmss(Math.round(rsec/rkm2))+' /km':'–','')}${tile('Längster',runs.length?km(Math.round(Math.max(...runs.map(r=>r.km))*10)/10):'–','')}</div></section>`;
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
const ROLE_LABEL={A:'Gym A',B:'Gym B',C:'Gym C',Q:'Qualitätslauf',E:'Lockerer Lauf',L:'Long Run',X:'Optionaler Lauf'};
function vMore(){
 const s=state.settings,c=ctx(),standalone=(window.navigator.standalone===true)||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches);
 const roleSel=r=>`<label for="role-${r}"><span>${ROLE_LABEL[r]}</span><select id="role-${r}" data-role="${r}">${r==='C'?`<option value="-1" ${s.days.C<0?'selected':''}>keiner</option>`:''}${GYM_DAYS.map(i=>`<option value="${i}" ${s.days[r]===i?'selected':''}>${WDL[i]}</option>`).join('')}</select></label>`;
 return `<section class="card"><h3>Wochenrhythmus</h3><p class="mut sm">Läufe liegen fest nach deinem Marathonplan: Di, Do, Sa. Die Gym-Tage wählst du hier, einzelne Tage änderst du in der Wochenleiste.</p><div class="roles">${['A','B','C'].map(roleSel).join('')}</div></section>
<section class="card"><h3>Marathon</h3>
<label class="field" for="set-rname"><span>Rennen</span><input type="text" id="set-rname" value="${esc(s.raceName)}" maxlength="60"></label>
<label class="field" for="set-race"><span>Renntag</span><input type="date" id="set-race" value="${esc(s.race)}"></label>
<div class="step"><span>Zielzeit<br><b class="num">${hm(s.target)}</b></span><div class="btns"><button class="btn line" data-act="target" data-d="-5" aria-label="5 Minuten schneller">−5</button><button class="btn line" data-act="target" data-d="5" aria-label="5 Minuten langsamer">+5</button></div></div>
<label class="field" for="set-pb"><span>Bestzeit 10 km (mm:ss)</span><input type="text" id="set-pb" inputmode="numeric" value="${mmss(s.pb10k)}"></label>
<p class="mut sm">Daraus: VDOT ${num(Math.round(c.p.vd*10)/10)}, Prognose Marathon ${hm(c.p.pred/60)}.</p>
<p class="mut sm">Nach dem HM-Test am 27.2.: ≤ 1:41 → Ziel 3:30 lassen. Ab 1:43 → Ziel auf 3:35–3:40 stellen, das Marathontempo passt sich an.</p></section>
<section class="card"><h3>Datenschutz</h3><p class="sm">Deine Daten liegen nur auf diesem iPhone, im Speicher dieser App. Wer die Webseite öffnet, bekommt eine leere App. Geschützt sind sie durch die Sperre deines iPhones. Die App sendet nichts an fremde Server.</p></section>
<section class="card"><h3>Bilder von update Fitness</h3><div class="status ${PACK?'':'off'}"><i></i>${PACK?`${Object.keys(PACK).length} Übungen mit Bildern`:(packBusy?'wird geladen …':(s.packKey?esc(packErr||'nicht geladen'):'nicht eingerichtet'))}</div><p class="sm mut">Die Bilder liegen verschlüsselt im App-Ordner, damit sie auf GitHub nicht öffentlich sind. Mit dem Schlüssel entsperrst du sie auf diesem iPhone.</p>${s.packKey?`<div class="stack"><button class="btn line" data-act="delPack">Schlüssel entfernen</button></div>`:''}<label class="field" for="set-pack"><span>${s.packKey?'Neuen Schlüssel eintragen':'Schlüssel für das Bilderpaket'}</span><input type="password" id="set-pack" autocomplete="off" autocapitalize="off" spellcheck="false" value="" placeholder="Schlüssel einfügen"></label></section>
<section class="card"><h3>Garmin fēnix 8</h3><div class="status ${s.gLast?'':'off'}"><i></i>${s.gLast?'Garmin-Daten von '+fmtShort(new Date(s.gLast))+' '+new Date(s.gLast).toTimeString().slice(0,5):'Noch keine Garmin-Daten'}</div>${s.gKey?`<p class="sm">Automatisch: GitHub holt deine Daten alle 10 Minuten (5–23 Uhr), die App übernimmt sie beim Öffnen und alle 5 Minuten, solange sie offen ist.</p><div class="stack"><button class="btn accent" data-act="gSyncNow">Jetzt aktualisieren</button><button class="btn line" data-act="gAuto">Schlüssel und Anleitung</button><button class="lnk" data-act="gOff">Automatik ausschalten</button></div>`:`<p class="sm">Am bequemsten: GitHub holt deine Garmin-Daten alle 10 Minuten automatisch, verschlüsselt.</p><div class="stack"><button class="btn accent" data-act="gAuto">Automatik einrichten</button><button class="btn line" data-act="garminPaste">Von Kurzbefehl übernehmen</button><button class="lnk" data-act="garminHelp">Anleitung Kurzbefehl</button></div>`}</section>
${GD?garminDiag():''}<section class="card"><h3>So rechnet die Bereitschaft</h3><div class="formula"><p>S_Schlaf = clamp((h − 4) ÷ 4, 0, 1) × 100</p><p>S_HRV = clamp(50 + 250 × (HRV − Ø7) ÷ Ø7, 0, 100)</p><p>Abzug = max(0, Ruhepuls − Ø7 − 3) × 4</p><p>R = 0,45·BB + 0,30·S_Schlaf + 0,25·S_HRV − Abzug (ohne HRV: 0,6·BB + 0,4·S_Schlaf − Abzug)</p><p><b style="color:var(--bad)">Rot</b> &lt; 35 · <b style="color:var(--warn)">Gelb</b> &lt; 60 · <b style="color:var(--good)">Grün</b> &lt; 80 · <b style="color:var(--top)">Top</b> ab 80</p></div></section>
<section class="card"><h3>Daten sichern</h3><p class="mut sm">Das Backup enthält alle deine Daten im Klartext. Bewahre es privat auf, zum Beispiel in deinen Dateien auf dem iPhone.</p><div class="stack"><button class="btn line" data-act="copyBackup">Backup kopieren</button>${inViewer?'':'<button class="btn line" data-act="fileBackup">Backup als Datei</button>'}</div>
<label class="field" for="imp"><span>Backup wiederherstellen</span><textarea id="imp" placeholder="Backup hier einfügen" autocapitalize="off" spellcheck="false"></textarea></label><div class="stack"><button class="btn line" data-act="import">Wiederherstellen</button><button class="btn line" data-act="resetPlan">Alle Tagesänderungen zurücksetzen</button><button class="btn danger" data-act="wipe">Alle Daten löschen</button></div></section>
<section class="card"><h3>Als App installieren</h3><p class="sm">${standalone?'Läuft als App vom Homescreen.':'In Safari auf Teilen tippen, dann «Zum Home-Bildschirm». Daten nur in der Homescreen-App eintragen – sie hat einen eigenen Speicher.'}</p>${(!demo&&isEmpty(state))?`<button class="btn line full" data-act="showDemo">Beispieldaten ansehen</button>`:''}</section>`;
}

/* ================= Rahmen ================= */
const inViewer=/claude|anthropic/.test(location.hostname);
const TITLES={heute:'Heute',gym:'Gym',laufen:'Laufen',statistik:'Statistik',mehr:'Einstellungen'};
let tab='heute',backupCache='';
const view=$('#view'),sheet=$('#sheet'),modal=$('#modal'),toastEl=$('#toast'),gate=$('#gate');
function render(){
 if(!state)return;
 registerCustom(state.customEx);
 ensurePack();
 const today=new Date();
 $('#title').textContent=TITLES[tab];
 $('#subtitle').textContent=tab==='heute'?fmtLong(today):'';
 document.querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-current',b.dataset.tab===tab?'page':'false'));
 const fn={heute:vToday,gym:vGym,laufen:vRun,statistik:vStats,mehr:vMore}[tab];
 const hs={};view.querySelectorAll('.segbar').forEach(el=>{hs[el.className]=el.scrollLeft;});
 let html;try{html=fn();}catch(err){console.error(err);html=`<section class="card"><h3>Diese Ansicht hat einen Fehler</h3><p class="mut sm">Bitte schick mir einen Screenshot: ${esc(String(err&&err.message||err))}</p></section>`;}
 view.innerHTML=banner()+html;paintBodies(view);
 view.querySelectorAll('.segbar').forEach(el=>{if(hs[el.className]!=null)el.scrollLeft=hs[el.className];const sel=el.querySelector('[aria-selected=true]');if(sel){const l=sel.offsetLeft-el.offsetLeft,r=l+sel.offsetWidth;if(l<el.scrollLeft)el.scrollLeft=l-12;else if(r>el.scrollLeft+el.clientWidth)el.scrollLeft=r-el.clientWidth+12;}});
 if(tab==='statistik')drawProgress();
 backupCache='';
 if(tab==='mehr'&&!demo)backupCache=JSON.stringify({app:'trainingsplan',v:4,exported:new Date().toString(),state});
}
function go(t){tab=TITLES[t]?t:'heute';try{if(location.hash.slice(1)!==tab)history.replaceState(null,'','#'+tab);}catch(e){}render();window.scrollTo(0,0);}
let toastT=null;
function toast(msg){toastEl.textContent=msg;toastEl.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>{toastEl.hidden=true;},2600);}
let pending=null;
function showModal(html){const keep=!modal.hidden&&modal.querySelector('.mbox')?modal.querySelector('.mbox').scrollTop:0;modal.innerHTML=`<div class="mbox" role="dialog" aria-modal="true">${html}</div>`;modal.hidden=false;document.documentElement.classList.add('mlock');document.body.classList.add('mlock');}
function closeModal(){modal.hidden=true;modal.innerHTML='';pending=null;document.documentElement.classList.remove('mlock');document.body.classList.remove('mlock');}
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
 if(!state.active){const wk=weekItems(t,tpl(t).items.map(i=>Object.assign({},i))),items=wk.items;if(wk.note)setTimeout(()=>toast(wk.note),400);state.active={t,ts:Date.now(),rest:0,restLen:0,beeped:true,view:'list',cur:0,paused:0,pauseMs:0,items,rows:buildRows(items)};save();}
 openLogger();
}
function openLogger(){sheet.hidden=false;sheet.className='sheet live g'+(state.active?state.active.t:'A');document.body.classList.add('lock');drawLogger();clearInterval(tickH);tickH=setInterval(tick,1000);tick();}
function closeLogger(){clearInterval(tickH);tickH=null;sheet.hidden=true;sheet.className='sheet';sheet.innerHTML='';document.body.classList.remove('lock');}
function drawLogger(){
 const a=state.active;if(!a)return;
 if(a.view==='ex'&&a.items[a.cur])drawExercise();else drawOverview();
}
const elapsed=a=>{const now=Date.now();return Math.max(0,now-a.ts-(a.pauseMs||0)-(a.paused?now-a.paused:0));};
const clock=ms=>{const t=Math.floor(ms/1000),h=Math.floor(t/3600);return h?`${h}:${pad(Math.floor(t/60)%60)}:${pad(t%60)}`:`${pad(Math.floor(t/60))}:${pad(t%60)}`;};
const rowsOf=(a,item)=>a.rows.map((r,i)=>({r,i})).filter(o=>o.r.label===item.label);
const restFor=item=>(EX[item.ex]&&EX[item.ex].compound?120:75);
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
 const partner=null;
 const st=sheet.scrollTop,same=sheet.dataset.ex===String(ii);
 sheet.innerHTML=loggerHead(`<button class="lnk" data-act="toList">‹ Übersicht</button>`)+`<div class="sbody" id="expage"><div class="dots" aria-hidden="true">${dots}</div>
<button class="herob" data-act="exInfo" data-ex="${item.ex}" aria-label="Anleitung: ${esc(e.name)}">${anim(item.ex,'big')}</button><div class="exhead"><div><h3><span class="lbl">${esc(item.label)}</span>${esc(e.name)}</h3><p class="mut sm">${I.timer.replace('class="i"','class="i s"')} ${rest?'Pause '+mmss(rest):'Ohne Pause weiter'}${partner?' · Supersatz mit '+esc(partner.label):''}</p>${dev(item.ex)?`<p class="devline">${devb(item.ex)} ${esc(devName(item.ex))}</p>`:''}</div></div>
<div class="seg3 two"><button data-act="exInfo" data-ex="${item.ex}">Anleitung</button><button data-act="exInfo" data-ex="${item.ex}" data-tab="hist">Verlauf</button></div>
${pk(item.ex)&&(pk(item.ex).start.txt||pk(item.ex).end.txt)?`<div class="tipbox pos">${posText(pk(item.ex))}</div>`:(e.tip?`<div class="tipbox">${I.bulb}<div><b>Trainertipp</b><p>${esc(e.tip)}</p></div></div>`:'')}
${last.length||sg?`<p class="sm lastl">${last.length?(last[0].imp?'Aus der update-App: ':'Letztes Mal: ')+(e.bw?last.map(x=>x.r).join(', ')+' Wdh.':summary(last)):''}${sg?`<br><span class="sg ${sg.up?'up':''}">${esc(sg.t)}</span>`:''}</p>`:''}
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
 showModal(`<div class="mtop"><h3>${esc(e.name)}</h3><button class="lnk" data-act="closeModal">Schliessen</button></div>${anim(id,'big')}${e.imgNote&&!P?`<p class="mut sm">${esc(e.imgNote)}</p>`:''}${e.pnote&&P?`<p class="mut sm">${esc(e.pnote)}</p>`:''}${dev(id)?`<p class="devline">${devb(id)} ${esc(devName(id))}</p>`:''}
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
  const has=['sleep','bb','hrv','rhr'].some(k=>v[k]>0);if(!has)return;
  const o=old||{};const e={sleep:v.sleep>0?cn(v.sleep,0,14,7):(o.sleep>0?o.sleep:0),bb:v.bb>0?Math.round(cn(v.bb,0,100,60)):(o.bb>0?o.bb:0),hrv:Number.isFinite(v.hrv)?Math.round(cn(v.hrv,0,250,0)):(o.hrv||0),rhr:Number.isFinite(v.rhr)?Math.round(cn(v.rhr,0,150,0)):(o.rhr||0),vo2:o.vo2||0,src:'garmin'};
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
let gSyncAt=0,gBusy=false;const GSTORE='trainingsplan.garmin';
async function loadGarminLocal(){
 if(!state||!state.settings.gKey||GD)return;
 try{const o=JSON.parse(localStorage.getItem(GSTORE)||'null');if(!okObj(o))return;
  const k=await crypto.subtle.importKey('raw',fromB64u(state.settings.gKey),'AES-GCM',false,['decrypt']);
  const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:fromB64(o.iv),additionalData:te.encode('tp|garmin|v1')},k,fromB64(o.ct));
  GD=JSON.parse(new TextDecoder().decode(pt));if(tab==='statistik'||tab==='heute')render();autoHyrox();}catch(e){}
}
async function syncGarmin(force){
 if(demo||!state||!state.settings.gKey||gBusy)return;
 if(!force&&Date.now()-gSyncAt<5*60000)return;
 gBusy=true;gSyncAt=Date.now();
 try{
  let r=await fetch('daten/garmin.bin?t='+Date.now(),{cache:'no-store'});if(!r.ok)r=await fetch('garmin.bin?t='+Date.now(),{cache:'no-store'});
  if(!r.ok){if(force)infoBox('Noch keine Garmin-Daten','Auf der Webseite liegen noch keine Garmin-Daten. Prüfe auf GitHub unter «Actions», ob der Ablauf «Garmin und Webseite» grün durchläuft.');return;}
  const o=await r.json();if(!okObj(o)||o.v!==1||typeof o.iv!=='string'||typeof o.ct!=='string')throw new Error('format');
  const k=await crypto.subtle.importKey('raw',fromB64u(state.settings.gKey),'AES-GCM',false,['decrypt']);
  const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:fromB64(o.iv),additionalData:te.encode('tp|garmin|v1')},k,fromB64(o.ct));
  const g=JSON.parse(new TextDecoder().decode(pt));if(!okObj(g))throw new Error('inhalt');
  GD=g;try{localStorage.setItem(GSTORE,JSON.stringify(o));}catch(e){}
  const ts=cn(g.ts,0,4e12,0);
  if(ts&&ts===state.settings.gSeen&&!force){if(tab==='statistik'||tab==='heute')render();return;}
  const res=mergeGarmin(g);state.settings.gSeen=ts;state.settings.gLast=ts||Date.now();save();autoHyrox();
  if(res.nDay||res.nRun||force)render();
  if(res.nRun)toast(res.nRun===1?'Garmin: 1 Lauf eingetragen':`Garmin: ${res.nRun} Läufe eingetragen`);else if(force)toast('Garmin-Daten sind aktuell');
 }catch(e){if(force)infoBox('Entschlüsseln nicht möglich','Der Schlüssel in GitHub (TP_DATA_KEY) passt nicht zu dem in der App. Kopiere ihn unter Einstellungen → Garmin nochmals nach GitHub.');}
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
 gOff:()=>confirmBox('Automatik ausschalten?','Die App holt keine Garmin-Daten mehr von der Webseite. Lösche auf GitHub auch die Secrets.','Ausschalten',()=>{GD=null;try{localStorage.removeItem(GSTORE);}catch(e){}commit(()=>{state.settings.gKey='';state.settings.gSeen=0;});},true),
 metric:d=>metricSheet(d.m),
 openAct:d=>{openAct(d.id);},
 closeAct:()=>closePanel(),
 mapFull:()=>openMapFull(),
 mapClose:()=>closeMapFull(),
 mapTiles:()=>{const on=!state.settings.mapTiles,go=()=>{state.settings.mapTiles=on;save();if(curAct)openAct(curAct);const mp=document.getElementById('mappanel');if(mp&&!mp.hidden)setTimeout(openMapFull,50);};
  if(on)confirmBox('Kartenhintergrund einblenden?','Die Kartenbilder kommen von OpenStreetMap. Dabei sieht OpenStreetMap, welchen Kartenausschnitt du anschaust (also wo du gelaufen bist), aber keine weiteren Daten. Ohne Kartenhintergrund verlässt nichts dein iPhone.','Einblenden',go);else go();},
 cpt:(d,el)=>chartPick(el),
 more:d=>{const y=window.scrollY;LISTN[d.k]=(LISTN[d.k]||10)+20;render();requestAnimationFrame(()=>window.scrollTo(0,y));},
 fcInfo:()=>{const f=marathonForecast();infoBox('Marathonprognose',`${hm(f.sec/60)} h – ${f.sub}.\n${f.src==='Garmin-Prognose'?'Das ist die Prognose aus Garmin Connect, sie berücksichtigt auch deinen aktuellen Trainingsumfang.':'Garmin gibt seine Rennprognose über die Schnittstelle nicht heraus. Deshalb rechnet die App mit der Riegel-Formel: Zeit × (42,195 ÷ Distanz) hoch 1,06–1,08. Das ist eher vorsichtig gerechnet. Der HM-Test am 27.2. macht die Prognose deutlich genauer.'}`);},
 mRange:d=>{const r=+d.r;if(mOpen&&[7,30,90,365].includes(r))metricSheet(mOpen,r);},
 statSeg:d=>{if(SEGS.some(x=>x[0]===d.s)){statSeg=d.s;render();window.scrollTo(0,0);}},
 statYear:d=>{statYear=String(d.y);render();},
 statSport:d=>{statSport=String(d.s);render();},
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
 if(t.dataset&&t.dataset.role){const r=t.dataset.role,v=parseInt(t.value,10);if(!['A','B','C'].includes(r)||!(GYM_DAYS.includes(v)||(r==='C'&&v===-1)))return;commit(()=>{const D=state.settings.days;if(v>=0){const o=['A','B','C'].find(x=>x!==r&&D[x]===v);if(o)D[o]=o==='C'&&D[r]<0?-1:D[r];if(o&&o!=='C'&&D[o]<0)D[o]=GYM_DAYS.find(x=>!['A','B','C'].some(y=>D[y]===x));}D[r]=v;});return;}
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
/* solange die App offen ist: alle 5 Minuten nach neuen Garmin-Werten schauen */
setInterval(()=>{if(!document.hidden)syncGarmin(false);},5*60000);

tab=TITLES[location.hash.slice(1)]?location.hash.slice(1):'heute';
(function boot(){
 const p=readRaw(PLAIN);
 if(okObj(p)){state=sanitize(p);go(tab);loadGarminLocal().then(()=>syncGarmin(false));return;}
 if(readRec()&&window.isSecureContext&&window.crypto&&crypto.subtle){showGate('lock');return;}
 let base=fresh();try{const old=localStorage.getItem(OLD1);if(old)base=sanitize(JSON.parse(old));}catch(e){}
 state=base;flush();go(tab);
})();
try{if('serviceWorker' in navigator&&location.protocol==='https:'&&!inViewer)navigator.serviceWorker.register('service-worker.js').catch(()=>{});}catch(e){}
}
