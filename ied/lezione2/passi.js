// I passi della lezione 2, condivisi tra proiettore e telefoni.
window.CANALE='ied-design4-l2-9b61af389f';
window.PASSI=[
 {id:'ripartite',ora:'15:30',tit:'Da dove ripartite',q:'Una frase per gruppo: cosa avete fatto dall\'11 novembre, e cosa manca?',tipo:'frasi',ph:'gruppo: cosa abbiamo fatto, cosa manca',timer:15},
 {id:'casi',ora:'15:45',tit:'Il limite che diventa idea',q:'Tre campagne nate da un limite.',tipo:'nessuno',timer:15,domande:['Man Therapy: la salute mentale degli uomini è un tabù. La campagna inventa un personaggio che parla con il tono del suo pubblico.','Give Her Five: il limite è il tempo, cinque giorni. La campagna li mette al centro del messaggio.','Climate doctor\'s certificate: la scuola ha le sue regole. La campagna usa una di quelle regole, il certificato medico, per parlare di un pianeta malato.']},
 {id:'binomio',ora:'16:00',tit:'1 · Il binomio del vincolo',q:'A coppie, dal tavolo. Una parola e un limite vero del vostro brief: dieci minuti per un\'idea, trenta secondi in piedi per raccontarla. Tre giri.',tipo:'frasi',ph:'parola + limite: l\'idea in una frase',timer:10,tavolo:true},
 {id:'pausa',ora:'16:45',tit:'Pausa',q:'Quindici minuti.',tipo:'nessuno',timer:15},
 {id:'domanda',ora:'17:00',tit:'2 · La domanda di ricerca',q:'Strategici e creativi insieme, tre righe su un foglio.',tipo:'frasi',ph:'gruppo: la domanda di ricerca',timer:35,domande:['Per chi progettate.','Cosa sapete già di questa persona.','Cosa non sapete ancora: da qui viene la domanda di sabato.']},
 {id:'interviste',ora:'17:35',tit:'3 · La prova delle domande',q:'Gli strategici intervistano, i creativi degli altri gruppi rispondono. Quattro minuti, poi si cambia.',tipo:'nessuno',timer:35,domande:['Leggete le domande senza spiegarle.','Scrivete le parole esatte.','Segnate le domande che non funzionano.']},
 {id:'sorpresa',ora:'18:10',tit:'Che cosa vi ha sorpreso',q:'La risposta che vi ha sorpreso di più. Domani alle 9 si riparte da qui.',tipo:'frasi',ph:'gruppo: la frase sentita',timer:20}
];
window.CHIARE=["Sensitivity","Feeling","Ecstasy","Enchantment","Loosing control","Dream","Freedom","Awkward","Truth","Bodies","Hybridization","Non-human","Cyborg","Transformation","Care","Organisms","Migration","Desire","Joy","Identities","Myths","Celebrations","Foreigner","Rebellion","Play","Multiple temporalities","World building","Imagination","Collective rituals","Collective memories","Reparation","Adaptability","Disruption","Counter-narratives","Agency","Togetherness","Interdependence","Commoning practices","Ethics","Peace","Urban rituals","Activism","Ecosystems"];
window.SCURE=["Surveillance","Data extraction","Deepfake","Post-truth","Profiling","Desire engineering","Disorientation","Simulation","Hallucination","Hyperobjects","Technographies","Hyper production","Biohacking","Mob / Herd","Xenophobia","Conspiracy"];
window.manda=function(o){return fetch('https://ntfy.sh/'+CANALE,{method:'POST',body:JSON.stringify(o)})};
window.ascolta=function(cb){
  // prima la storia delle ultime ore, poi il flusso dal vivo
  fetch('https://ntfy.sh/'+CANALE+'/json?poll=1&since=6h').then(r=>r.text()).then(t=>{t.split('\n').forEach(l=>{try{const m=JSON.parse(l);if(m.event==='message')cb(JSON.parse(m.message),m)}catch(e){}})}).catch(()=>{}).finally(()=>{
    let es;function apri(){es=new EventSource('https://ntfy.sh/'+CANALE+'/sse');es.onmessage=e=>{try{const m=JSON.parse(e.data);if(m.event==='message')cb(JSON.parse(m.message),m)}catch(x){}};es.onerror=()=>{es.close();setTimeout(apri,3000)}}apri()});
};
