# Scarica dai canali ntfy le risposte anonime ai questionari IED e le aggiunge a ied/risposte/<canale>.json
import json,os,urllib.request
CUT=1796464800  # prima delle 11:00 del 5/12/2026: prove in aula
for c in [l.strip() for l in open('ied-raccolta/canali.txt') if l.strip()]:
    f=f'ied/risposte/{c}.json'
    rows=json.load(open(f)) if os.path.exists(f) else []
    visti={r['_id'] for r in rows}
    try:dati=urllib.request.urlopen(f'https://ntfy.sh/{c}/json?poll=1&since=13h',timeout=60).read().decode()
    except Exception as e:print(c,'errore',e);continue
    parti={};n=0
    for l in dati.splitlines():
        try:m=json.loads(l)
        except Exception:continue
        if m.get('event')!='message' or m.get('time',0)<CUT:continue
        try:o=json.loads(m['message'])
        except Exception:continue
        mid=m['id']
        if o.get('k')=='parte':
            g=parti.setdefault(o['id'],{});g[o['n']]=o['s']
            if len(g)<o['tot']:continue
            try:o=json.loads(''.join(g[i] for i in range(o['tot'])))
            except Exception:continue
            mid='p-'+o.get('ts','')
        if o.get('test') or not o.get('r') or mid in visti:continue
        rows.append({'_id':mid,'t':m['time'],'ts':o.get('ts',''),'r':o['r']});visti.add(mid);n+=1
    if n or not os.path.exists(f):
        rows.sort(key=lambda r:r['t'])
        json.dump(rows,open(f,'w'),ensure_ascii=False,separators=(',',':'))
    print(c,n,'nuove',len(rows),'in tutto')
