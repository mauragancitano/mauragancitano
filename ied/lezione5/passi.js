// I passi della lezione 5.
window.CANALE='ied-design4-l5-dfcfe6a98c';
window.PASSI=[
{
"id": "output",
"ora": "12:00",
"tit": "Dove stiamo andando",
"q": "La sezione «La ricerca» del vostro book: poco testo, molte immagini, molte idee.",
"tipo": "nessuno",
"timer": 15,
"fig": "<img src=\"img/book-dati.jpg\" alt=\"\" style=\"width:100%;border-radius:12px;display:block\">"
},
{
"id": "risultati",
"ora": "12:15",
"tit": "I vostri risultati",
"q": "Ogni gruppo sulla propria pagina, alla sezione «I vostri risultati».",
"tipo": "nessuno",
"timer": 50,
"domande": [
"Che cosa vi aspettavate?",
"Che cosa ci dice sulle persone?",
"Quale frase vi colpisce?"
],
"fig": "<div style=\"display:grid;grid-template-columns:repeat(4,1fr);gap:10px\"><img src=\"../gruppo1/q/q-4_6.jpg\" alt=\"\" style=\"width:100%;aspect-ratio:1;object-fit:cover;border-radius:10px\"><img src=\"../gruppo2/q/chat-2.jpg\" alt=\"\" style=\"width:100%;aspect-ratio:1;object-fit:cover;border-radius:10px\"><img src=\"../gruppo3/q/momento1.jpg\" alt=\"\" style=\"width:100%;aspect-ratio:1;object-fit:cover;border-radius:10px\"><img src=\"../gruppo4/q/c5.jpg\" alt=\"\" style=\"width:100%;aspect-ratio:1;object-fit:cover;border-radius:10px\"></div>"
},
{
"id": "pausa",
"ora": "13:05",
"tit": "Pausa",
"q": "Quindici minuti.",
"tipo": "nessuno",
"timer": 15
},
{
"id": "momento",
"ora": "13:20",
"tit": "Ogni dato è un momento",
"q": "I vostri tre dati sulla linea del tempo. Per ognuno, tre idee schizzate a mano.",
"tipo": "nessuno",
"timer": 60,
"domande": [
"Chi è la persona, in quel momento?",
"Dove si trova, che cosa sta facendo?",
"Che cosa le servirebbe, lì?"
],
"fig": "<img src=\"img/linea.jpg\" alt=\"\" style=\"width:100%;border-radius:12px;display:block\">"
},
{
"id": "idee",
"ora": "14:20",
"tit": "Le idee sul tavolo",
"q": "Ogni gruppo racconta le due idee più vive.",
"tipo": "nessuno",
"timer": 30,
"fig": "<img src=\"img/book-idea.jpg\" alt=\"\" style=\"width:100%;border-radius:12px;display:block\">"
},
{
"id": "insight",
"ora": "14:50",
"tit": "L’insight definitivo",
"q": "Scrivetelo e mandatelo da qui. Poi ditelo ad alta voce.",
"tipo": "frasi",
"timer": 30,
"fig": "<div style=\"font:400 44px/1.15 Marcellus,serif;background:#C8457F;color:#fff;border-radius:14px;padding:30px\">Quando <span style=\"opacity:.6\">…</span> vorrei <span style=\"opacity:.6\">…</span> ma <span style=\"opacity:.6\">…</span></div>",
"ph": "gruppo N: Quando… vorrei… ma…"
},
{
"id": "fine",
"ora": "15:20",
"tit": "Per il 17 dicembre",
"q": "Dieci minuti a gruppo, per presentare:",
"tipo": "nessuno",
"timer": 25,
"domande": [
"L’insight, in una frase.",
"I dati che lo sostengono: tre numeri e una frase vera di una persona.",
"Il concept che ne nasce, in due righe.",
"Un’immagine che lo fa vedere: dalla vostra ricerca visiva, disegnata, oppure generata.",
"Che cosa non sapete ancora."
]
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
