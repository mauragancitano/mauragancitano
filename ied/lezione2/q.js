// Motore dei questionari: disegna le domande da window.Q e manda le risposte al canale.
(function(){
const Q=window.Q,box=document.getElementById('domande'),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let html='';
Q.domande.forEach((d,i)=>{
  if(d.tipo==='titolo'){html+=`<div class="sez"><h2>${d.t}</h2>${d.s?`<p>${d.s}</p>`:''}${d.imgs?`<div class="coppia${d.larghe?' larghe':''}">${d.imgs.map(x=>`<figure><img src="${x.img}" alt="${esc(x.t||'')}">${x.t?`<figcaption>${x.t}</figcaption>`:''}</figure>`).join('')}</div>`:''}</div>`;return}
  const id='q'+i,req=d.obbl?' data-obbl="1"':'';
  html+=`<fieldset class="d" id="${id}"${req}><legend>${d.t}${d.obbl?' <span class="ob">*</span>':''}</legend>${d.s?`<p class="sub">${d.s}</p>`:''}${d.img?`<img class="fig" src="${d.img}" alt="">`:''}`;
  if(d.tipo==='breve')html+=`<input type="text" name="${id}" maxlength="300" autocomplete="off">`;
  if(d.tipo==='lunga')html+=`<textarea name="${id}" maxlength="1500"></textarea>`;
  if(d.tipo==='check')html+=`<label class="op"><input type="checkbox" name="${id}" value="sì"> ${d.v}</label>`;
  if(d.tipo==='scelta'||d.tipo==='immagini'){
    const tp=d.max?'checkbox':'radio';html+=`<div class="${d.tipo==='immagini'?'imgs':'ops'}${d.intera?' intera':''}"${d.max?` data-max="${d.max}"`:''}>`;
    d.o.forEach((o,k)=>{const t=typeof o==='string'?o:o.t,im=typeof o==='string'?'':o.img;
      html+=`<label class="op${im?' im':''}"><input type="${tp}" name="${id}" value="${esc(t)}">${im?`<img src="${im}" alt="${esc(t)}" loading="lazy">`:''}<span>${t}</span></label>`});
    if(d.altro)html+=`<label class="op"><input type="${tp}" name="${id}" value="Altro"><span>Altro</span> <input type="text" class="alt" name="${id}_altro" maxlength="200" placeholder="scrivi qui"></label>`;
    html+='</div>'}
  if(d.tipo==='scala'){html+=`<div class="scala">${[1,2,3,4,5].map(n=>`<label><input type="radio" name="${id}" value="${n}"><span>${n}</span></label>`).join('')}</div><div class="estremi"><span>${d.da||''}</span><span>${d.a||''}</span></div>`}
  if(d.tipo==='griglia'){html+=`<div class="gr"><table><tr><th></th>${d.col.map(c=>`<th>${c}</th>`).join('')}</tr>${d.righe.map((r,k)=>`<tr><td>${r}</td>${d.col.map(c=>`<td><input type="radio" name="${id}_${k}" value="${esc(c)}" aria-label="${esc(r)}: ${esc(c)}"></td>`).join('')}</tr>`).join('')}</table></div>`}
  html+='</fieldset>'});
box.innerHTML=html;
box.querySelectorAll('[data-max]').forEach(g=>g.addEventListener('change',e=>{const m=+g.dataset.max,c=g.querySelectorAll('input:checked');if(c.length>m)e.target.checked=false}));
const f=document.getElementById('f'),msg=document.getElementById('msg');
f.addEventListener('submit',async e=>{e.preventDefault();
  const r={};let manca=null;
  Q.domande.forEach((d,i)=>{if(d.tipo==='titolo')return;const id='q'+i,el=f.elements;
    let v='';
    if(d.tipo==='griglia'){v={};d.righe.forEach((rr,k)=>{const x=f.querySelector(`input[name="${id}_${k}"]:checked`);if(x)v[rr]=x.value})}
    else if(d.tipo==='check'){v=f.querySelector(`input[name="${id}"]`).checked?'sì':''}
    else if(d.tipo==='breve'||d.tipo==='lunga'){const x=f.querySelector(`[name="${id}"]`);v=x?(x.value||'').trim():''}
    else if(d.max){v=[...f.querySelectorAll(`input[name="${id}"]:checked`)].map(x=>x.value==='Altro'?'Altro: '+((f.querySelector(`input[name="${id}_altro"]`)||{}).value||'').trim():x.value).join(', ')}
    else{const x=f.querySelector(`input[name="${id}"]:checked`);v=x?x.value:'';if(v==='Altro'){const a=f.querySelector(`input[name="${id}_altro"]`);v='Altro: '+(a?a.value.trim():'')}}
    if(d.obbl&&!v&&!manca)manca=id;
    r[(d.k||id)]=v});
  if(manca){const m=document.getElementById(manca);m.classList.add('manca');m.scrollIntoView({behavior:'smooth',block:'center'});msg.textContent='Manca una risposta obbligatoria.';return}
  const b=f.querySelector('button');b.disabled=true;msg.textContent='Invio…';
  try{const s=JSON.stringify({g:Q.gruppo,ts:new Date().toISOString(),r});
    const parti=[];if(new Blob([s]).size<=3500)parti.push(s);else{const id=Date.now().toString(36)+Math.random().toString(36).slice(2,8);const N=900;const tot=Math.ceil(s.length/N);for(let i=0;i<tot;i++)parti.push(JSON.stringify({k:'parte',id,n:i,tot,s:s.slice(i*N,(i+1)*N)}))}
    for(const p of parti){let ok=false;for(let tent=0;tent<3&&!ok;tent++){const res=await fetch('https://ntfy.sh/'+Q.canale,{method:'POST',body:p});ok=res.ok;if(!ok)await new Promise(z=>setTimeout(z,1500))}if(!ok)throw 0}document.getElementById('fatto').hidden=false;f.hidden=true;window.scrollTo(0,0)}
  catch(x){b.disabled=false;msg.textContent='Non sono riuscita a inviare: controlla la connessione e riprova.'}
});
})();
