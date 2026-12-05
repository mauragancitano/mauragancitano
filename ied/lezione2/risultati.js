// Pagina dei risultati: legge le risposte dal canale (ultime 12 ore) e le aggiorna dal vivo.
(function(){
const Q=window.Q,out=document.getElementById('out'),num=document.getElementById('num'),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const R=new Map();let soloVere=true;const tg=document.getElementById('prove');
const cut=new Date();cut.setHours(11,0,0,0);
tg.addEventListener('change',()=>{soloVere=tg.checked;draw()});
const P={};function add(m){try{let o=JSON.parse(m.message);if(o.k==='parte'){(P[o.id]=P[o.id]||[])[o.n]=o.s;const g=P[o.id];if(g.filter(x=>x!==undefined).length<o.tot)return;o=JSON.parse(g.join(''));m={id:'p-'+o.ts,time:m.time}}if(o.test||!o.r)return;if([...R.values()].some(y=>y.ts&&y.ts===o.ts))return;R.set(m.id,{t:m.time*1000,r:o.r,ts:o.ts})}catch(e){}}
function draw(){
  const rs=[...R.values()].filter(x=>!soloVere||x.t>=cut.getTime());
  num.textContent=rs.length;let h='';
  Q.domande.forEach((d,i)=>{
    if(d.tipo==='titolo'||d.tipo==='check')return;
    const k=d.k||('q'+i),vals=rs.map(x=>x.r[k]).filter(v=>v!==undefined&&v!==''&&!(typeof v==='object'&&!Object.keys(v).length));
    h+=`<section class="d"><h3>${d.t}</h3><p class="n">${vals.length} risposte</p>`;
    if(d.tipo==='breve'||d.tipo==='lunga'){h+=vals.length?'<ul class="ap">'+vals.slice().reverse().map(v=>`<li>${esc(v)}</li>`).join('')+'</ul>':''}
    else if(d.tipo==='griglia'){d.righe.forEach(rr=>{const c={};vals.forEach(v=>{if(v[rr])c[v[rr]]=(c[v[rr]]||0)+1});const tot=Object.values(c).reduce((a,b)=>a+b,0);
      h+=`<p class="riga">${esc(rr)}</p>`+d.col.map(cc=>bar(cc,c[cc]||0,tot)).join('')})}
    else{const c={};const opz=d.tipo==='scala'?['1','2','3','4','5']:d.o.map(o=>typeof o==='string'?o:o.t);
      vals.forEach(v=>{const parts=d.max?String(v).split(', '):[String(v)];parts.forEach(p=>{const key=p.startsWith('Altro')?'Altro':p;c[key]=(c[key]||0)+1})});
      const tot=vals.length;const lista=[...opz,...(d.altro?['Altro']:[])];
      h+=lista.map(o=>bar(o,c[o]||0,tot)).join('');
      const alt=vals.flatMap(v=>(d.max?String(v).split(', '):[String(v)])).filter(p=>p.startsWith('Altro: ')&&p.length>7).map(p=>p.slice(7));
      if(alt.length)h+='<ul class="ap">'+alt.map(a=>`<li>Altro: ${esc(a)}</li>`).join('')+'</ul>'}
    h+='</section>'});
  out.innerHTML=h}
function bar(l,n,tot){const p=tot?Math.round(n*100/tot):0;return `<div class="b"><span class="l">${esc(l)}</span><span class="t"><i style="width:${p}%"></i></span><span class="v">${n}</span></div>`}
(async()=>{
  try{const rows=await (await fetch('../risposte/'+Q.canale+'.json?v='+Date.now())).json();rows.forEach(x=>R.set(x._id,{t:x.t*1000,r:x.r,ts:x.ts}))}catch(e){}
  try{const t=await (await fetch('https://ntfy.sh/'+Q.canale+'/json?poll=1&since=12h')).text();t.split('\n').forEach(l=>{try{const m=JSON.parse(l);if(m.event==='message')add(m)}catch(e){}})}catch(e){}
  draw();
  let es;(function apri(){es=new EventSource('https://ntfy.sh/'+Q.canale+'/sse');es.onmessage=e=>{try{const m=JSON.parse(e.data);if(m.event==='message'){add(m);draw()}}catch(x){}};es.onerror=()=>{es.close();setTimeout(apri,3000)}})();
})();
draw();
})();
