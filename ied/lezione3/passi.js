// I passi della lezione 3, condivisi tra proiettore e telefoni.
window.CANALE='ied-design4-l3-016a6fd0e8';
window.PASSI=[
{
"id": "mazzo",
"ora": "9:00",
"tit": "Dal sapere al sentire",
"q": "Un questionario può chiedere che cosa sai, oppure farti sentire qualcosa. Sei modi per passare dal primo al secondo.",
"tipo": "nessuno",
"timer": 10,
"fig": "<div class=\"fig\"><div class=\"m6\"><div><small>1 · risposta breve</small><b>La frase da finire</b><p>«Quando penso alla pillola del giorno dopo, la prima parola che mi viene è…»</p></div><div><small>2 · scelta con immagini</small><b>L'immagine</b><p>«Quale di queste quattro immagini somiglia a come ti sentiresti al banco della farmacia?»</p></div><div><small>3 · scala lineare</small><b>La scala</b><p>Da 1 a 5, da «tranquilla» a «nel panico». Al posto del sì o no.</p></div><div><small>4 · paragrafo</small><b>Lo scenario</b><p>«Un'amica ti scrive alle due di notte: si è rotto il preservativo. Che cosa le rispondi?»</p></div><div><small>5 · scelta multipla</small><b>Vero o falso, e da dove</b><p>«Serve la ricetta. Vero o falso? Da dove l'hai saputo?»</p></div><div><small>6 · paragrafo</small><b>La bacchetta magica</b><p>«Se potessi cambiare una sola cosa di quel momento, che cosa cambieresti?»</p></div></div></div>"
},
{
"id": "modulo",
"ora": "9:10",
"tit": "1 · Il questionario rifatto",
"q": "Strategici e creativi insieme, direttamente in un modulo Google. Le istruzioni e le vostre domande sono sul telefono: in fondo alla pagina, toccate il vostro gruppo.",
"tipo": "nessuno",
"timer": 50,
"domande": [
"2 di profilo: età e città. Mai il nome.",
"2 di apertura, facili: una frase da finire.",
"3 emotive: un'immagine, una scala, uno scenario.",
"2 sulle conoscenze: vero o falso, e da dove l'hai saputo.",
"1 finale aperta: la bacchetta magica."
]
},
{
"id": "pausa",
"ora": "10:00",
"tit": "Pausa",
"q": "Dieci minuti.",
"tipo": "nessuno",
"timer": 10
},
{
"id": "scambio",
"ora": "10:10",
"tit": "2 · Lo scambio",
"q": "Ogni gruppo compila dal telefono il modulo di un altro gruppo. Poi scrive tre cose su un foglio e lo consegna.",
"tipo": "nessuno",
"timer": 30,
"domande": [
"Il gruppo 1 compila il modulo del 2, il 2 quello del 3, il 3 quello del 4, il 4 quello dell'1.",
"La domanda che mi ha fatto sentire qualcosa.",
"La domanda che non ho capito, e quella che mi ha messo a disagio senza motivo."
]
},
{
"id": "strada",
"ora": "10:40",
"tit": "3 · Il kit di strada",
"q": "Le domande per sabato, per i passanti e per i farmacisti. Poi la prova in coppia con il passante difficile.",
"tipo": "nessuno",
"timer": 40,
"domande": [
"Tre minuti a persona: presentarsi, tre domande, una carta da pescare, grazie.",
"In coppia: uno fa il passante difficile, l'altro deve arrivare in fondo.",
"Poi si cambia ruolo."
]
},
{
"id": "sabato",
"ora": "11:20",
"tit": "4 · Il piano di sabato",
"q": "Ogni gruppo scrive il suo piano su un foglio e lo manda qui.",
"tipo": "frasi",
"ph": "gruppo: dove, chi chiede, chi scrive, quante persone",
"timer": 20,
"domande": [
"Dove andate: strade, farmacie.",
"Chi chiede, chi scrive, chi tiene il tempo.",
"Quante persone: almeno dieci a coppia."
]
},
{
"id": "carta",
"ora": "11:40",
"tit": "La carta d'identità del progetto",
"q": "Per chiudere: ogni gruppo legge le cinque righe, per chi, il cuore, l'insight, la domanda, cosa lasciate fuori. Sono cambiate dopo oggi?",
"tipo": "nessuno",
"timer": 20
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
