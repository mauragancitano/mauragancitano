// I passi della lezione 5.
window.CANALE='ied-design4-l5-dfcfe6a98c';
window.PASSI=[
{
"id": "sabato",
"ora": "12:00",
"tit": "Com'è andata sabato?",
"q": "A voce, gruppo per gruppo: la farmacia, le messe in scena, la scuola. Che cosa vi ha sorpreso?",
"tipo": "nessuno",
"timer": 15
},
{
"id": "indovina",
"ora": "12:15",
"tit": "1 · Indovina il dato",
"q": "Sulla vostra pagina ci sono quattro domande del vostro questionario. Prima scommettete, tutti insieme, poi aprite la risposta. Segnate quante ne avete indovinate.",
"tipo": "frasi",
"ph": "gruppo: il dato che non avevamo previsto",
"timer": 30,
"domande": [
"Scommettete prima di aprire.",
"Dove avete sbagliato, chiedetevi perché.",
"Mandate qui il dato che non avevate previsto."
]
},
{
"id": "pagine",
"ora": "12:45",
"tit": "2 · Le pagine dei dati",
"q": "Dalla sezione «I vostri risultati» della vostra pagina: le pagine del book sui dati.",
"tipo": "nessuno",
"timer": 60,
"domande": [
"Tre numeri che contano, con una frase che dice cosa significano.",
"Tre frasi esatte delle persone, copiate come le hanno scritte.",
"Una sorpresa: il dato che smentisce quello che pensavate."
]
},
{
"id": "pausa",
"ora": "13:45",
"tit": "Pausa",
"q": "Quindici minuti.",
"tipo": "nessuno",
"timer": 15
},
{
"id": "insight",
"ora": "14:00",
"tit": "3 · L'insight definitivo",
"q": "Riscrivete l'insight con i dati: quando… vorrei… ma… Accanto, la versione di prima. Mandate qui quella nuova.",
"tipo": "frasi",
"ph": "gruppo: Quando… vorrei… ma…",
"timer": 40
},
{
"id": "capitolo",
"ora": "14:40",
"tit": "4 · Il capitolo del processo",
"q": "Che cosa avete già, dalla prima lezione a oggi, e che cosa manca. L'elenco è sulla vostra pagina.",
"tipo": "nessuno",
"timer": 40
},
{
"id": "fine",
"ora": "15:20",
"tit": "Restituzione e 17 dicembre",
"q": "Cinque minuti a gruppo: la sorpresa nei dati e l'insight definitivo. Poi: chi invitate al focus group del 17?",
"tipo": "frasi",
"ph": "gruppo: chi invitiamo il 17",
"timer": 40
}
];
window.CHIARE=["Sensitivity","Feeling","Ecstasy","Enchantment","Loosing control","Dream","Freedom","Awkward","Truth","Bodies","Hybridization","Non-human","Cyborg","Transformation","Care","Organisms","Migration","Desire","Joy","Identities","Myths","Celebrations","Foreigner","Rebellion","Play","Multiple temporalities","World building","Imagination","Collective rituals","Collective memories","Reparation","Adaptability","Disruption","Counter-narratives","Agency","Togetherness","Interdependence","Commoning practices","Ethics","Peace","Urban rituals","Activism","Ecosystems"];
window.SCURE=["Surveillance","Data extraction","Deepfake","Post-truth","Profiling","Desire engineering","Disorientation","Simulation","Hallucination","Hyperobjects","Technographies","Hyper production","Biohacking","Mob / Herd","Xenophobia","Conspiracy"];
window.manda=function(o){return fetch('https://ntfy.sh/'+CANALE,{method:'POST',body:JSON.stringify(o)})};
window.ascolta=function(cb){
  // prima la storia delle ultime ore, poi il flusso dal vivo
  fetch('https://ntfy.sh/'+CANALE+'/json?poll=1&since=6h').then(r=>r.text()).then(t=>{t.split('\n').forEach(l=>{try{const m=JSON.parse(l);if(m.event==='message')cb(JSON.parse(m.message),m)}catch(e){}})}).catch(()=>{}).finally(()=>{
    let es;function apri(){es=new EventSource('https://ntfy.sh/'+CANALE+'/sse');es.onmessage=e=>{try{const m=JSON.parse(e.data);if(m.event==='message')cb(JSON.parse(m.message),m)}catch(x){}};es.onerror=()=>{es.close();setTimeout(apri,3000)}}apri()});
};
