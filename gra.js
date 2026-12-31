{
const $=i=>document.getElementById(i), KEY='python-misje-1';
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
let st={done:{},kod:{},m:'print'};
try{st={...st,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
// stara wersja kodu misji 22 dostaje nowe sklepy i ściany, nazwa gracza zostaje
const STARY="from arena import *\n\nnazwa(\"Bez końca\")\ngracz(\"Gracz 1\")\nskin(\"ninja\")\npies(\"Aria\")\nmapa(\"las\")\nbron(\"pistolet\")\nmonety(30)\nbez_konca()\n\nceny = {\"shotgun\": 30, \"karabin\": 60,\n        \"mrozomiot\": 90, \"miotacz\": 130,\n        \"snajperka\": 180, \"minigun\": 250,\n        \"rakieta\": 350}\n\nfor b in ceny:\n    sklep(b, ceny[b])\n\ndef nowa_fala(n):\n    boty(n + 2)\n    if n % 3 == 0:\n        boss(\"Szeryf\", 500)\n\ngdy_fala(nowa_fala)\nstart()\n";
function odswiezKod(){if(st.kod.bezkonca)st.kod.bezkonca=st.kod.bezkonca.replace('    budulec(3)\n    if n % 3 == 0:\n        boss("Szeryf", n * 200)','    budulec(5)\n    if n % 3 == 0:\n        boss("Szeryf", 300 + n * 50)');const k=st.kod.bezkonca,n=k?.match(/gracz\("([^"\n]*)"\)/);if(!n)return;const w=k.replace(n[0],'gracz("Gracz 1")').replace('300 + n * 50','500').replace('n * 200','500');if(w.trim()===STARY.trim())st.kod.bezkonca=MISJE.find(m=>m.id==='bezkonca').start.replace('"Gracz 1"',()=>'"'+n[1]+'"')}
odswiezKod();
let zmieniony=false;
let M,hints=0,biegnie=false,stop=false,przerwij=null,doc=null,timer;
const zadania=MISJE.filter(m=>!m.wolne);

// --- zapis: w przeglądarce od razu, na koncie po chwili ---
setInterval(()=>{const a=$('arena');if(!a||a.classList.contains('lob')||a.hidden)return;st.czas=(st.czas||0)+1;if(st.czas%300===0){lob().xp+=st.czas%1800===0?100:15;zapisz()}},1000);
function zapisz(){
  try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}
  clearTimeout(timer);timer=setTimeout(()=>doc?.set(JSON.parse(JSON.stringify(st))).catch(()=>{}),1500);
}
// --- lobby: XP za fale, skiny i kolory broni ---
const NAZWY={ninja:'Ninja',robot:'Robot',kot:'Kot',kosmita:'Kosmita',panda:'Panda',pirat:'Pirat',zombie:'Zombie',rycerz:'Rycerz',duch:'Duch',astronauta:'Astronauta',smok:'Smok',zloty:'Złoty',lis:'Lis',szkielet:'Szkielet',cyber:'Cyber',galaktyka:'Galaktyka',komandos:'Komandos',szop:'Szop',ksiezyc:'Księżyc',pomidor:'Pomidor',krol:'Król',dynia:'Dynia',diament:'Diament',tygrys:'Tygrys',pszczola:'Pszczoła',wilk:'Wilk',krab:'Krab',lodowy:'Lodowy'};
const zKarnetu=(co,k)=>Arena.KARNET.findIndex(q=>q[0]===co&&q[1]===k)+1;
const xpZa=q=>q.f*10+q.b*25,razem=(a=[],b=[])=>[...new Set([...a,...b])];
// dwa urządzenia: zostaje więcej XP i wszystkie zakupy
const scalLob=(a,b)=>!a||!b?a||b:{...a,...b,xp:Math.max(a.xp,b.xp),pkt:a.pkt==null&&b.pkt==null?undefined:Math.max(a.pkt||0,b.pkt||0),wyd:Math.max(a.wyd,b.wyd),skiny:razem(a.skiny,b.skiny),kolory:razem(a.kolory,b.kolory),odb:razem(a.odb,b.odb)};
// karnet rośnie od punktów zdobytych w grze: każdy poziom kosztuje więcej niż poprzedni
const prog=n=>750*n*(n+1),pozK=p=>{let n=0;while(prog(n+1)<=p)n++;return n};
const punkty=L=>L.pkt??=Math.min(10000,Math.max(0,...(st.wyn||[]).map(q=>+q.p||0)));
const lob=()=>st.lob||={xp:Math.max(0,...(st.wyn||[]).map(xpZa)),wyd:0,skiny:[],kolory:[],odb:[],skin:'',kolor:'czarny'};
const XPS=[[30,300],[31,350],[32,400],[33,450],[34,500],[35,550],[36,300],[37,350],[38,400],[39,600]];
const doWydania=L=>L.xp-L.wyd+L.odb.reduce((s,n)=>s+(Arena.KARNET[n-1][0]==='xp'?Arena.KARNET[n-1][1]:0),0);
let wybrany=null,edycja=null;
const STYLE=['Oryginał','Błękit','Szkarłat','Zieleń','Srebro'],EDKOSZT=[0,30,60,90,120];
const stylyDla=()=>edycja&&edycja.typ==='wyg'&&Arena.PALETY[edycja.k]?Arena.PALETY[edycja.k].map(p=>p[0]):STYLE;
function otworzEdytor(sel){const[typ,k]=sel.split(':'),L=lob(),F=typ==='wyg'?'wyg':'str';L[F]=L[F]||{};const orig=L[F][k]||0,nazwa=typ==='wyg'?(Arena.ZOO[k]?.nz||k):(NAZWY[k]||k);edycja={typ,F,k,orig,v:orig};
 $('lwyg').innerHTML=`<div class="edytor"><div class="edsc"><h3>${nazwa}</h3><canvas id="edc" width="320" height="320"></canvas></div><div class="edp"><p>Styl: <b id="edn">${stylyDla()[orig]}</b></p><div class="siatka">${stylyDla().map((n,i)=>`<button class="karta${i===orig?' wybr':''}" data-styl="${i}">${n}<br>${EDKOSZT[i]?(i<=orig?'Masz':'🔒 '+EDKOSZT[i]+' XP'):'Za darmo'}</button>`).join('')}</div><p><button class="btn go" data-edzap>Zapisz [M]</button> <button class="btn" data-edanuluj>Anuluj</button></p></div></div>`;podgladEdytor();$('lwyg').scrollIntoView({block:'start'})}
function podgladEdytor(){const L=JSON.parse(JSON.stringify(lob()));L[edycja.F][edycja.k]=edycja.v;Arena.lobby(L);const c=$('edc');if(edycja.typ==='wyg')Arena.podgladZw(c,edycja.k);else Arena.podglad(c,edycja.k,L.kolor)}
function edytorStyl(i){edycja.v=i;$('lwyg').querySelectorAll('[data-styl]').forEach(b=>b.classList.toggle('wybr',+b.dataset.styl===i));$('edn').textContent=stylyDla()[i];podgladEdytor()}
function edytorZamknij(){edycja=null;$('lwyg').innerHTML=''}
function edytorZapisz(){const L=lob();if(!edycja)return;if(edycja.v===edycja.orig){edytorZamknij();return}const koszt=EDKOSZT[edycja.v]||0;if(edycja.v>edycja.orig&&doWydania(L)<koszt){L[edycja.F][edycja.k]=edycja.orig;$('lkom').textContent=`Brakuje XP: ${stylyDla()[edycja.v]} kosztuje ${koszt} XP.`;edycja=null;$('lwyg').innerHTML='';return}L.wyd+=edycja.v>edycja.orig?koszt:0;L[edycja.F][edycja.k]=edycja.v;if(edycja.typ==='str')L.skin=edycja.k;edycja=null;zapisz();lobby(null)}
let lzak='graj',nagrodaTxt='';
const lzakPokaz=t=>{lzak=t;const w=$('arena');w.querySelectorAll('.lpane').forEach(s=>s.hidden=s.dataset.lp!==t);w.querySelectorAll('.ltab').forEach(b=>{const on=b.dataset.lt===t;b.setAttribute('aria-selected',String(on));b.classList.toggle('on',on)})};
function lobby(zysk,przew){
  const L=lob(),ma=doWydania(L),pk=punkty(L),poz=pozK(pk),max=poz>=Arena.KARNET.length,L1=prog(poz),L2=prog(poz+1),w=$('arena'),teraz=L.skin||($('kod').value.match(/^\s*skin\(\s*["'](\w+)["']/m)||[])[1]||'ninja',skin=Arena.SKINY[teraz]?teraz:'ninja';
  const karta=(co,k,nz,cena,mam,on)=>{const kp=zKarnetu(co,k);return `<li><button data-co="${co}" data-k="${k}"${on?' aria-pressed="true"':''}${!mam&&(kp||ma<cena)?' class="brak"':''}><canvas width="144" height="${co==='skin'?144:84}"></canvas><b>${nz}</b><span>${on?'Wybrane':mam?'Załóż':kp?`Karnet, poziom ${kp}`:ma<cena?`${cena} XP, brakuje ${cena-ma}`:`Kup za ${cena} XP`}</span></button></li>`};
  w.hidden=false;w.classList.add('lob');$('ek').classList.add('akcja');
  {const dz=new Date().toISOString().slice(0,10);if(L.dzien!==dz){const wcz=new Date(Date.now()-864e5).toISOString().slice(0,10);L.seria=L.dzien===wcz?(L.seria||1)+1:1;L.dzien=dz;const n=[50,100,40,80,60,120,50][new Date().getDay()];L.xp+=n;let t='Dzienna nagroda: +'+n+' XP';if(L.seria%7===0){L.xp+=300;t+=', nagroda co 7 dni: +300 XP'}zapisz();nagrodaTxt=t+'!'}}
  const dnT=(()=>{const n=[50,100,40,80,60,120,50][new Date().getDay()];return 'Nagroda dnia: +'+n+' XP, odebrana (seria '+(L.seria||1)+' dni)'})();
  w.innerHTML=`<div class="lobby"><nav class="ltabs" role="tablist"><button class="ltab" role="tab" data-lt="graj">Graj</button><button class="ltab" role="tab" data-lt="szafka">Szafka</button><button class="ltab" role="tab" data-lt="karnet">Karnet</button></nav><section class="lpane" data-lp="graj"><div class="lgora"><canvas id="lja" width="260" height="260"></canvas><div><h3>Lobby</h3><p>Twoja nazwa: <input id="lnick" maxlength="14" autocomplete="off" value="${esc(st.nick||'')}"></p>${zysk?`<p class="lzysk">Fala ${zysk.f}: +${zysk.xp} XP i +${zysk.p.toLocaleString('pl-PL')} pkt</p>`:''}<p><b>Karnet: poziom ${poz}</b>${max?', masz już wszystko!':`, do następnego brakuje ${(L2-pk).toLocaleString('pl-PL')} pkt`}</p><div class="lpas"><i style="width:${max?100:(pk-L1)/(L2-L1)*100}%"></i></div><p>Na skiny i kolory: <b>${ma} XP</b></p><button class="btn go" id="lgraj">${zysk?'Zagraj jeszcze raz':'Zagraj'}</button> <button class="btn" id="lduzy">${Arena.duzo?'Zmniejsz':'Powiększ'}</button><button class="btn" id="ltab">Tabela wyników</button><p id="lkom" role="status">${nagrodaTxt||dnT+' · Punkty z gry odblokowują karnet. Za falę dostajesz 20 XP, a za bossa 50 XP.'}</p></div></div></section>
  <section class="lpane" data-lp="karnet"><h4>Karnet</h4><ol class="karnet" tabindex="0" aria-label="Nagrody z karnetu">${Arena.KARNET.map((q,i)=>{const n=i+1,ma=L.odb.includes(n),moze=!ma&&n<=poz;return `<li class="${ma?'ma':moze?'moze':''}"><b>${n}</b>${q[0]==='skin'||q[0]==='kolor'?`<canvas width="144" height="120" data-n="${n}"></canvas>`:`<i>${{mon:'🪙',xp:'⭐',bud:'🧱',hp:'❤️',zw:'🐹'}[q[0]]}</i>`}<span>${q[2]}</span>${ma?'<em>Masz</em>':moze?`<button class="btn go" data-odb="${n}">Odbierz</button>`:`<em>Poziom ${n}</em>`}</li>`}).join('')}</ol><h4>Sklep za XP</h4><ul class="xpsk">${XPS.map(([n,c])=>{const q=Arena.KARNET[n-1],ma=L.odb.includes(n);return `<li><b>${q[2]}</b> <button class="btn go" data-xp="${n}" ${ma?'disabled':''}>${ma?'Masz':c+' XP'}</button></li>`}).join('')}</ul></section>
  <section class="lpane" data-lp="szafka"><div id="lwyg"></div><h4>Wygląd: zwierzaka kliknij dwa razy, skin kliknij i naciśnij E</h4><div class="siatka">${(L.zw||[]).map(k=>`<div class="karta" data-ed="wyg:${k}" tabindex="0"><canvas width="90" height="90" data-zw="${k}"></canvas></div>`).join('')}${Object.keys(NAZWY).filter(k=>Arena.WOLNE.includes(k)||L.skiny.includes(k)).map(k=>`<div class="karta" data-ed="str:${k}" tabindex="0"><canvas width="90" height="90" data-pod="${k}"></canvas></div>`).join('')}</div><details open><summary>Kup skiny i kolory broni</summary><h4>Skiny</h4><ul>${Object.keys(NAZWY).map(k=>karta('skin',k,(NAZWY[k]||k),Arena.CENY[k]||0,Arena.WOLNE.includes(k)||L.skiny.includes(k),k===skin)).join('')}</ul>
  <h4>Kolory broni</h4><ul>${Object.entries(Arena.KOLORY).map(([k,q])=>karta('kolor',k,q[0],q[1],!q[1]&&!zKarnetu('kolor',k)||L.kolory.includes(k),k===L.kolor)).join('')}</ul></details></section></div>`;
  Arena.podglad($('lja'),skin,L.kolor);w.querySelectorAll('[data-pod]').forEach(c=>Arena.podglad(c,c.dataset.pod,L.kolor));w.querySelectorAll('[data-zw]').forEach(c=>Arena.podgladZw(c,c.dataset.zw));
  w.querySelectorAll('.karnet canvas').forEach(c=>{const q=Arena.KARNET[c.dataset.n-1];Arena.podglad(c,q[0]==='skin'?q[1]:'',q[0]==='skin'?'czarny':q[1])});
  nagrodaTxt='';lzakPokaz(lzak);
  const K=w.querySelector('.karnet'),cel=K.querySelector('.moze')||K.children[Math.min(K.children.length-1,poz)];K.scrollLeft=przew??cel.offsetLeft-K.offsetLeft-8;
  w.querySelectorAll('.ltab').forEach(b=>b.onclick=()=>{lzakPokaz(b.dataset.lt);if(lzak==='karnet')K.scrollLeft=cel.offsetLeft-K.offsetLeft-8});
  w.ondblclick=e=>{const t=e.target.closest('[data-ed]');if(t)otworzEdytor(t.dataset.ed)};
w.onkeydown=e=>{if(e.code==='KeyE'&&wybrany){e.preventDefault();if(lzak!=='szafka')lzakPokaz('szafka');otworzEdytor(wybrany)}else if((e.code==='KeyM'||e.code==='Enter')&&edycja&&w.querySelector('.edytor')){e.preventDefault();edytorZapisz()}};
w.onclick=e=>{const sk=e.target.closest('[data-ed]');if(sk){w.querySelectorAll('.wybr').forEach(x=>x.classList.remove('wybr'));sk.classList.add('wybr');wybrany=sk.dataset.ed;return}
  const ch=e.target.closest('[data-styl]');if(ch&&w.querySelector('.edytor')){edytorStyl(+ch.dataset.styl);return}if(e.target.closest('[data-edzap]')){edytorZapisz();return}if(e.target.closest('[data-edanuluj]')){edytorZamknij();return}if(e.target.closest('[data-zamknij]')){$('lwyg').innerHTML='';return}const z=e.target.closest('[data-zmien]');if(!z)return;const[typ,k]=z.dataset.zmien.split(':'),L=lob();if(doWydania(L)<30){$('lkom').textContent='Brakuje XP na zmianę.';return}L.wyd+=30;const f=typ==='wyg'?'wyg':'str';L[f]=L[f]||{};L[f][k]=((L[f][k]||0)+1)%5;zapisz();lobby(zysk,K.scrollLeft)};
  w.querySelectorAll('[data-xp]').forEach(b=>b.onclick=()=>{const L=lob(),n=+b.dataset.xp,q=Arena.KARNET[n-1],c=XPS.find(x=>x[0]===n)[1];if(L.odb.includes(n))return;if(doWydania(L)<c){$('lkom').textContent='Brakuje XP: potrzeba '+c;return}L.wyd+=c;L.odb.push(n);if(q[0]==='skin')L.skiny.push(q[1]);if(q[0]==='kolor')L.kolory.push(q[1]);zapisz();lobby(zysk,K.scrollLeft);$('lkom').innerHTML=`Kupione za XP: <b>${q[2]}</b>!`});
  w.querySelectorAll('[data-odb]').forEach(b=>b.onclick=()=>{const L=lob(),n=+b.dataset.odb,q=Arena.KARNET[n-1];if(L.odb.includes(n))return;L.odb.push(n);if(q[0]==='skin')L.skiny.push(q[1]);if(q[0]==='kolor')L.kolory.push(q[1]);zapisz();lobby(zysk,K.scrollLeft);$('lkom').innerHTML=`Nagroda odebrana: <b>${q[2]}</b>!`;(w.querySelector('[data-odb]')||$('lgraj')).focus({preventScroll:true})});
  w.querySelectorAll('li [data-co]').forEach(b=>{const k=b.dataset.k;Arena.podglad(b.querySelector('canvas'),b.dataset.co==='skin'?k:'',b.dataset.co==='skin'?'czarny':k);
    b.onclick=()=>{const S=b.dataset.co==='skin',L=lob(),lista=S?L.skiny:L.kolory,cena=S?Arena.CENY[k]||0:Arena.KOLORY[k][1],brak=cena-doWydania(L),kp=zKarnetu(b.dataset.co,k),nz=S?(NAZWY[k]||k):Arena.KOLORY[k][0],nowe=cena&&!lista.includes(k);
      if(kp&&!lista.includes(k)){$('lkom').textContent=`${nz} to nagroda z karnetu za poziom ${kp}.`;return}
      if(nowe&&brak>0){$('lkom').textContent=`${nz}: brakuje ${brak} XP. Zagraj i zbierz więcej!`;return}
      if(nowe){L.wyd+=cena;lista.push(k)}L[S?'skin':'kolor']=k;zapisz();lobby(zysk,K.scrollLeft);$('lkom').innerHTML=(nowe?`Kupione: <b>${nz}</b>! W kodzie też zadziała: `:`Wybrane: <b>${nz}</b>. W kodzie to: `)+`<code>${S?'skin':'kolor_broni'}("${k}")</code>`;w.querySelector(`[data-co="${b.dataset.co}"][data-k="${k}"]`).focus({preventScroll:true})}});
  $('lnick').onchange=()=>{const old=st.nick||'Gracz';st.nick=$('lnick').value.trim().slice(0,14);(st.wyn||[]).forEach(q=>{if(q.n===old)q.n=st.nick||'Gracz'});zapisz()};
  $('ltab').onclick=()=>{tabela();$('wyn').scrollIntoView({block:'center'})};
  $('lduzy').onclick=()=>{Arena.powieksz();$('lduzy').textContent=Arena.duzo?'Zmniejsz':'Powiększ'};
  $('lgraj').onclick=()=>{if(!biegnie)uruchom()};
}
// --- tabela wyników: najpierw fala, przy remisie punkty ---
const scal=w=>{const best=new Map();for(const q of w){const o=best.get(q.n);if(!o||q.f>o.f||(q.f===o.f&&q.p>o.p))best.set(q.n,q)}return [...best.values()].sort((a,b)=>b.f-a.f||b.p-a.p).slice(0,10)};
function tabela(nowy){
  const w=scal(st.wyn||[]);$('wyn').hidden=false;
  $('wyn').innerHTML='<h3>Tabela wyników</h3>'+(w.length?`<table><thead><tr><th>Miejsce</th><th>Gracz</th><th>Ile fal przeszedłeś</th><th>Bossy</th><th>Punkty</th></tr></thead><tbody>${w.map((q,i)=>`<tr${q.t===nowy?' class="ja"':''}><td>${i+1}</td><td>${esc(String(q.n))}</td><td>${+q.f}</td><td>${+q.b}</td><td>${(+q.p).toLocaleString('pl-PL')}</td></tr>`).join('')}</tbody></table>`:'<p>Jeszcze pusto. Zagraj i zajmij pierwsze miejsce!</p>');
}
// wynik zapisuje się na żywo przy każdej fali, więc nie ginie po zamknięciu strony
let gram=null;
function wpisz(r){gram||=Date.now();const q={t:gram,n:(r.gracz||st.nick||'Gracz').slice(0,14),f:r.fala,b:r.nb,p:r.pkt};
  st.wyn=scal([...(st.wyn||[]).filter(w=>w.t!==gram),q]);zapisz();tabela(gram)}
// pierwsze lobby dolicza XP za dawne gry z tabeli, ale bez tej, która właśnie trwa
function lob0(){if(!st.lob){const w=st.wyn;st.wyn=(w||[]).filter(q=>q.t!==gram);lob();st.wyn=w}return st.lob}
function poGrze(r){
  if(!r.bk||!r.fala)return;const L=lob0();if(L.pkt==null){const w=st.wyn;st.wyn=(w||[]).filter(q=>q.t!==gram);punkty(L);st.wyn=w}const zysk={p:r.pkt,f:r.fala,xp:r.fala*20+r.nb*50};wpisz(r);L.pkt=punkty(L)+r.pkt;L.zw=[...new Set([...(L.zw||[]),...(r.zw||[])])];L.xp+=zysk.xp;zapisz();lobby(zysk);const t=gram,m=st.wyn.findIndex(q=>q.t===t)+1;gram=null;
  $('wyn').insertAdjacentHTML('beforeend',`<p>${m===1?'<b>Nowy rekord!</b>':m?`Masz ${m}. miejsce.`:'Tym razem poza pierwszą dziesiątką. Próbuj dalej!'}</p>`);
  if(r.gracz||!m)return;
  $('wyn').insertAdjacentHTML('afterbegin','<form id="nf"><label for="nick">Nazwa gracza</label><input id="nick" maxlength="14" autocomplete="off"><button class="btn go">Zapisz wynik</button></form>');
  $('nick').value=st.nick||'';$('nf').onsubmit=e=>{e.preventDefault();st.nick=$('nick').value.trim();const q=st.wyn.find(q=>q.t===t);if(q)q.n=st.nick||'Gracz';zapisz();tabela(t)};
}
async function konto(){
  try{
    const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);
    const id=await user?.id();if(!db||!id)return;
    const d=db.doc('data/users/'+id+'/python'),s=await d.get();
    if(!s.exists&&s.metadata?.fromCache)return;
    if(s.exists){const r=s.data();st.done={...r.done,...st.done};st.kod={...r.kod,...st.kod};st.wyn=scal([...(r.wyn||[]),...(st.wyn||[])]);st.nick||=r.nick;st.lob=scalLob(r.lob,st.lob);const przed=st.kod.bezkonca;odswiezKod();if(M?.id==='bezkonca'&&przed!==st.kod.bezkonca&&!biegnie){$('kod').value=st.kod.bezkonca;maluj()}tor();if(!$('wyn').hidden)tabela()}
    doc=d;zapisz();
  }catch{}
}

// --- wąż i jabłka ---
function tor(){
  const w=$('tor').clientWidth;if(!w)return;const h=138,N=MISJE.length,x=i=>30+(w-60)*(i+1)/N*.985,y=X=>78+22*Math.sin(X/w*Math.PI*5);
  const last=Math.max(-1,...zadania.map((m,i)=>st.done[m.id]?i:-1));
  const hx=last<0?24:x(last),line=(a,b)=>{let s='';for(let X=a;X<=b;X+=4)s+=(s?'L':'M')+X.toFixed(1)+' '+y(X).toFixed(1);return s};
  const hy=y(hx),body=line(-20,Math.max(hx,-12));
  $('tor').innerHTML=`<svg aria-hidden="true"><path d="${line(0,w)}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round"/>
  ${MISJE.map((m,i)=>{const X=x(i),Y=y(X),on=m===M;let g='';
    if(on)g+=`<circle cx="${X}" cy="${Y}" r="20" fill="#fff" fill-opacity=".28"/>`;
    if(m.wolne)g+=`<path d="M${X-14} ${Y+10}q14-34 28 0z" fill="#ffe9a3"/><path d="M${X} ${Y-7}v-16l11 5-11 5" fill="#e8413c" stroke="#fff" stroke-width="2"/>`;
    else if(!st.done[m.id])g+=`<path d="M${X} ${Y-9}c-5-5-14-2-13 7 1 8 7 14 13 11 6 3 12-3 13-11 1-9-8-12-13-7z" fill="#e8413c"/><path d="M${X} ${Y-9}c0-5 2-8 5-10" stroke="#5a2b12" stroke-width="2.5" fill="none"/><path d="M${X-8} ${Y-3}q1-4 4-4" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
    return g}).join('')}
  <path d="${body}" fill="none" stroke="#c99a00" stroke-width="22" stroke-linecap="round" transform="translate(0 3)"/><path d="${body}" fill="none" stroke="#ffd43b" stroke-width="20" stroke-linecap="round"/><path d="${body}" fill="none" stroke="#e0a800" stroke-width="8" stroke-dasharray="1 17" stroke-linecap="round"/>
  <g transform="translate(${hx} ${hy})"><path d="M14 2h9l4-4m-4 4 4 4" stroke="#e8413c" stroke-width="2.5" fill="none"/><ellipse rx="18" ry="14" fill="#ffd43b"/><circle cx="6" cy="-6" r="5" fill="#fff"/><circle cx="7.5" cy="-6" r="2.5" fill="#10202f"/><path d="M4 6q6 3 11-1" stroke="#10202f" stroke-width="2" fill="none" stroke-linecap="round"/></g></svg>`
  +MISJE.map((m,i)=>`<button data-i="${i}" style="width:${Math.min(40,(w-60)/N)}px;margin-left:${-Math.min(40,(w-60)/N)/2}px;left:${x(i)}px;top:${y(x(i))}px" title="${m.t}" aria-label="${m.wolne?'':'Misja '+(i+1)+': '}${m.t}${st.done[m.id]?', zrobiona':''}"${m===M?' aria-current="step"':''}></button>`).join('');
  const n=zadania.filter(m=>st.done[m.id]).length;
  $('ile').textContent=n===zadania.length?'Wszystkie jabłka zjedzone!':`Zjedzone jabłka: ${n} z ${zadania.length}`;
}
$('tor').onclick=e=>{const b=e.target.closest('button');if(b)otworz(MISJE[b.dataset.i])};
const ro=new ResizeObserver(()=>M&&tor());ro.observe($('tor'));

// --- misja ---
function otworz(m){
  zatrzymaj();Arena.zwin();$('arena').classList.remove('lob');M=m;st.m=m.id;hints=0;const i=MISJE.indexOf(m);
  $('tyt').textContent=m.t;$('min').textContent=m.wolne?'Bez limitu':`Misja ${i+1}, około ${m.min} min`;
  $('opis').innerHTML=m.o.map(t=>`<p>${t}</p>`).join('');$('zt').innerHTML=m.z;
  $('zad').querySelector('h3').textContent=m.wolne?'Co by tu zbudować?':'Twoje zadanie';
  $('hint').hidden=!m.h.length;$('hint').textContent='Podpowiedź';$('pod').innerHTML='';kom('');
  $('out').textContent='Tu pojawi się wynik Twojego programu.';$('zolw').hidden=$('pad').hidden=$('arena').hidden=true;$('arena').innerHTML='';$('zolw').innerHTML='';
  $('kod').value=st.kod[m.id]??m.start;maluj();tor();zapisz();
  if(/\bbez_konca\b/.test($('kod').value)){tabela();if(st.lob)lobby()}else $('wyn').hidden=true;
}
function kom(html,ok){$('kom').className=ok?'ok':'';$('kom').innerHTML=html}
$('hint').onclick=()=>{if(hints<M.h.length)$('pod').innerHTML+=`<p>${M.h[hints++]}</p>`;$('hint').textContent=hints<M.h.length?'Pokaż rozwiązanie':'To już wszystko'};
const nast=()=>{const i=MISJE.indexOf(M),k=[...MISJE.slice(i+1),...MISJE.slice(0,i)];return k.find(m=>!m.wolne&&!st.done[m.id])||MISJE.at(-1)};
$('dalej').onclick=()=>otworz(M.wolne?(zadania.find(m=>!st.done[m.id])||zadania[0]):nast());

// --- edytor ---
function maluj(){
  const v=$('kod').value;
  $('kol').innerHTML=esc(v).replace(/(#.*)|("[^"\n]*"?|'[^'\n]*'?)|\b(import|from|for|in|while|if|elif|else|def|return|and|or|not|print|input|int|range|True|False|break)\b|\b(\d+(?:\.\d+)?)\b/g,(a,c,s,k,n)=>`<span class="${c?'c':s?'s':k?'k':'n'}">${a}</span>`)+'\n ';
  $('nr').textContent=v.split('\n').map((_,i)=>i+1).join('\n');
}
function wstaw(t,cof=0){const k=$('kod');k.focus();if(!document.execCommand('insertText',false,t))k.setRangeText(t,k.selectionStart,k.selectionEnd,'end');if(cof)k.selectionStart=k.selectionEnd=k.selectionEnd-cof;zmiana()}
function zmiana(){if(biegnie){zatrzymaj();zmieniony=true}st.kod[M.id]=$('kod').value;maluj();zapisz()}
$('kod').oninput=zmiana;
$('kod').onkeydown=e=>{const k=e.target;
  if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();uruchom()}
  else if(e.key==='Enter'){e.preventDefault();const l=k.value.slice(0,k.selectionStart).split('\n').pop();wstaw('\n'+l.match(/^ */)[0]+(/:\s*$/.test(l)?'    ':''))}
  else if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();wstaw('    ')}
  else if(e.key==='Backspace'&&k.selectionStart===k.selectionEnd){const l=k.value.slice(0,k.selectionStart).split('\n').pop();if(/^( {4})+$/.test(l)){e.preventDefault();k.selectionStart-=4;document.execCommand('delete')||k.setRangeText('');zmiana()}}
};
const ZN=[['"','""',1],['( )','()',1],[':',':'],['=','='],['*','*'],['[ ]','[]',1],['wcięcie','    ']];
$('zn').innerHTML=ZN.map((z,i)=>`<button data-i="${i}">${esc(z[0])}</button>`).join('');
$('zn').onpointerdown=e=>e.preventDefault();
$('zn').onclick=e=>{const b=e.target.closest('button');if(b){const z=ZN[b.dataset.i];wstaw(z[1],z[2])}};
$('reset').onclick=()=>{const k=$('kod');k.focus();k.select();wstaw(M.start)}; // Ctrl+Z cofa
$('kopia').onclick=async()=>{try{await navigator.clipboard.writeText($('kod').value);$('kopia').textContent='Skopiowane'}catch{$('kod').select();$('kopia').textContent='Zaznaczone, wciśnij Ctrl+C'}setTimeout(()=>$('kopia').textContent='Kopiuj kod',2000)};

// --- wcięcia: krzywa linijka dostaje dokładną podpowiedź ---
function wciecie(kod){
  const L=kod.split('\n');
  for(let i=0;i<L.length;i++){
    if(!L[i].trim()||/^\s*#/.test(L[i]))continue;
    const n=L[i].match(/^ */)[0].length;if(n%4===0)continue;
    const cel=Math.round(n/4)*4,ile=Math.abs(cel-n),s=ile===1?'jedną spację':ile+' spacje';
    return {i:i+1,t:`Ta linijka ma na początku ${n} ${n===1?'spację':n%10>1&&n%10<5&&(n<10||n>20)?'spacje':'spacji'}, a powinna mieć ${cel}. ${cel>n?'Dodaj':'Usuń'} ${s}, żeby stała równo z innymi.`};
  }
}

// --- cudzysłów bez pary: Python wskazuje często złą linijkę, więc szukamy sami ---
function cudzyslow(kod){
  if(/"""|'''/.test(kod))return;
  const L=kod.split('\n');
  for(let i=0;i<L.length;i++){
    const r=L[i].replace(/"[^"]*"|'[^']*'/g,'""').replace(/#.*/,'').replace(/""/g,'');if(!/["']/.test(r))continue;
    return {i:i+1,t:/\d\s*["']/.test(r)?'Przy liczbie jest zbędny cudzysłów. Usuń go, bo liczby piszemy bez cudzysłowu.':'Jest tu cudzysłów bez pary. Tekst ma mieć cudzysłów na początku i na końcu.'};
  }
}

// --- nawias bez pary ---
function nawias(kod){
  const st=[],PARY={')':'(',']':'[','}':'{'},L=kod.split('\n');
  for(let i=0;i<L.length;i++)for(const z of L[i].replace(/"[^"]*"|'[^']*'/g,'').replace(/#.*/,'')){
    if('([{'.includes(z))st.push([z,i+1]);
    else if(PARY[z]&&st.pop()?.[0]!==PARY[z])return {i:i+1,t:`Nawias ${z} nie ma tu swojej pary. Usuń go albo dopisz ${PARY[z]} wcześniej.`};
  }
  if(st.length)return {i:st[0][1],t:`Brakuje nawiasu zamykającego: ${{'(':')','[':']','{':'}'}[st[0][0]]}. Dopisz go na końcu tej linijki.`};
}

// --- błędy po ludzku ---
function blad(e){
  const typ=e.tp$name||'',msg=e.args?.v?.[0]?.v??String(e),l=e.traceback?.at?.(-1)?.lineno??e.args?.v?.[2]?.v?.[1]?.v,kod=$('kod').value;
  const w=/Syntax|Indent|Token/.test(typ)&&(cudzyslow(kod)||nawias(kod)||wciecie(kod));if(w)return `<h3>Zerknij na linijkę ${w.i}</h3><p>${w.t}</p>`;
  const t=String(msg),cos=(t.match(/'([^']+)'/)||[])[1];let r;
  if(/[„”“’]/.test(kod))r='W kodzie jest ozdobny cudzysłów („ albo ”). Python zna tylko prosty: ". Popraw go i będzie dobrze.';
  else if(/^Nie znam/.test(t))return `<h3>${l?`Zerknij na linijkę ${+l}`:'Drobna usterka'}</h3><p>${esc(t)}</p>`;
  else if(typ==='NameError')r=`Python nie zna słowa „${cos||'?'}”. To literówka albo tekst bez cudzysłowu.`;
  else if(/Indentation/.test(typ)||/indent/.test(t)||(typ==='SyntaxError'&&l>1&&/:\s*$/.test(kod.split('\n').slice(0,l-1).join('\n').replace(/#.*/g,'').trimEnd())&&/^\S/.test(kod.split('\n')[l-1]||'')))r='Coś nie gra z wcięciem. Linijki po dwukropku zaczynają się od 4 spacji, a reszta stoi równo.';
  else if(typ==='SyntaxError')r='Python nie rozumie tej linijki. Sprawdź, czy masz oba cudzysłowy, oba nawiasy i dwukropek po if, else, for albo while. Czasem winna jest linijka wyżej.';
  else if(typ==='ValueError'&&/int/.test(t))r='Tu miała być liczba, a przyszło coś innego. Uruchom jeszcze raz i wpisz samą liczbę.';
  else if(typ==='TypeError')r='Mieszasz rzeczy, które do siebie nie pasują, na przykład tekst i liczbę. W print rozdziel je przecinkiem.';
  else if(typ==='AttributeError'||/Import|ModuleNotFound/.test(typ))r='Nie ma takiego polecenia albo modułu. Sprawdź, czy nazwa jest dobrze zapisana.';
  else r='Program się potknął. Sprawdź tę linijkę.';
  return `<h3>${l?`Zerknij na linijkę ${+l}`:'Drobna usterka'}</h3><p>${esc(r)}</p><p>Python mówi: <code>${esc(typ+': '+t)}</code></p>`;
}

// --- uruchamianie ---
const wzorEval=window.eval;let evalOk=true;try{wzorEval('1')}catch{evalOk=false}
if(!evalOk)window.eval=src=>{ // gdy przeglądarka blokuje eval: ten sam kod jako zwykły skrypt
  const s=document.createElement('script');s.textContent=src.replace(/\n([\w$]+);\s*$/,'\nwindow.__mod=$1;');
  document.head.append(s);s.remove();const m=window.__mod;delete window.__mod;return m};
window.setImmediate||=f=>setTimeout(f,0);
function zatrzymaj(){stop=true;Arena.stop();przerwij?.()}
const LIMIT=30000;
async function uruchom(){
  if(biegnie)return Arena.zakoncz()||zatrzymaj();
  if(!window.Sk)return kom('<p>Python jeszcze się ładuje. Spróbuj za chwilę.</p>');
  if(/[\u00a0\t]/.test($('kod').value)){$('kod').value=$('kod').value.replace(/\u00a0/g,' ').replace(/\t/g,'    ');zmiana()}
  const kod=$('kod').value,misja=M;let padl=false;biegnie=true;stop=zmieniony=false;kom('');
  $('run').textContent='Zatrzymaj';$('out').textContent='';
  const p={out:'',we:[],kod:kod.replace(/#.*/g,'')};
  const rys=/\bturtle\b/.test(p.kod);$('zolw').innerHTML='';$('zolw').hidden=!rys;Arena.reset();Arena.lobby({...(st.lob||{skiny:[],kolory:[],odb:[]}),nick:st.nick||''});$('arena').hidden=true;$('arena').innerHTML='';gram=null;window.ARENA_FALA=w=>{if(misja===M)wpisz(w)};Arena.rekord((st.wyn||[])[0]);window.ARENA_WYNIK=w=>{if(misja===M)poGrze(w);pisz(w.bk?`Koniec gry. Fala: ${w.fala}, bossy: ${w.nb}, punkty: ${w.pkt}\n`:w.wyg?`WYGRANA! Punkty: ${w.pkt}\n`:`Przegrana. Pokonane boty: ${w.pok}, punkty: ${w.pkt}\n`)};$('ek').classList.toggle('akcja',/\barena\b/.test(p.kod));$('pad').hidden=!/onkey/.test(p.kod);$('ek').classList.toggle('gra',/onkey/.test(p.kod));$('pad').classList.toggle('pion',/["']Up["']/.test(p.kod));if(rys){$('zolw').focus({preventScroll:true});$('ek').scrollIntoView({block:'nearest'})}
  let bufor='';const wylej=()=>{if(misja===M&&bufor){$('out').append(bufor);$('out').scrollTop=1e9}bufor=''};
  const pisz=t=>{if(p.out.length>LIMIT){stop=true;throw new Error('stop')}p.out+=t;if(!bufor)setTimeout(wylej,30);bufor+=t};
  Sk.configure({output:pisz,read:f=>{const b=Sk.builtinFiles?.files[f];if(f==='src/lib/arena.js')return ARENA_MODUL;if(b===undefined)throw 'Nie ma pliku '+f;return b},__future__:Sk.python3,yieldLimit:120,
    inputfun:()=>new Promise((ok,nie)=>{$('wej').hidden=false;$('odp').value='';$('odp').focus();
      przerwij=()=>nie(new Error('stop'));
      $('wej').onsubmit=e=>{e.preventDefault();const v=$('odp').value;p.we.push(v);pisz(v+'\n');$('wej').hidden=true;przerwij=null;ok(v)}})});
  (Sk.TurtleGraphics||={}).target='zolw';Object.assign(Sk.TurtleGraphics,{width:320,height:320});
  try{
    await Sk.misceval.asyncToPromise(()=>Sk.importMainWithBody('<stdin>',false,kod,true),{'*':()=>{if(stop)throw new Error('stop')}});
    if(misja===M){
      const w=misja.wolne?null:misja.sprawdz(p);
      if(w===true||(w&&typeof w!=='string'))zaliczone();
      else if(w)kom((st.done[misja.id]?'<p><b>Ta misja jest już zaliczona.</b> Grasz dla zabawy.</p>':`<p>${w}</p>`));
    }
  }catch(e){
    padl=true;
    if(misja===M)kom(stop?`<p>${p.out.length>LIMIT?'Zatrzymałem program, bo pisał bez końca.':zmieniony?'Kod się zmienił, więc zatrzymałem starą wersję. Kliknij Uruchom, żeby włączyć nową.':'Program zatrzymany.'}</p>`:blad(e));
  }
  wylej();if(misja===M&&!stop){const l=padl&&$('kom').querySelector('h3')?.textContent.match(/\d+/)?.[0];if(padl)$('out').append(`${p.out?'\n':''}Program się zatrzymał, bo w kodzie jest błąd${l?` w linijce ${l}. Popraw ją`:'. Popraw go'} i uruchom jeszcze raz.`);else if(!p.out&&!rys)$('out').textContent=/\barena\b/.test(p.kod)?'Gra się nie włączyła. Sprawdź, czy na dole jest start().':'(program nic nie wypisał)'}
  if(padl)Arena.zwin();biegnie=false;przerwij=null;$('wej').hidden=true;$('run').textContent='Uruchom';
}
function zaliczone(){
  st.done[M.id]=1;tor();zapisz();const n=nast();
  kom(`<h3>Jabłko zjedzone!</h3><p><b>Ciekawostka:</b> ${M.f}</p><p><b>Dla chętnych:</b> ${M.b}</p><div class="rz"><button class="btn go" id="nx">${n.wolne?'Do piaskownicy':'Następna: '+n.t}</button></div>`,true);
  $('nx').onclick=()=>{otworz(n);scrollTo({top:0})};
}
// sterowanie: strzałki i spacja nie przewijają strony, przyciski udają klawisze
$('zolw').addEventListener('keydown',e=>{if([32,37,38,39,40].includes(e.keyCode))e.preventDefault()});
for(const b of $('pad').children){
  const wyslij=t=>{const e=new KeyboardEvent(t,{bubbles:true,cancelable:true});Object.defineProperty(e,'keyCode',{value:+b.dataset.k});$('zolw').dispatchEvent(e)};
  b.onpointerdown=e=>{e.preventDefault();wyslij('keydown')};
  b.onpointerup=b.onpointerleave=b.onpointercancel=()=>wyslij('keyup');
}
$('opis').onclick=e=>{const b=e.target.closest('[data-m]');if(b)otworz(MISJE.find(m=>m.id===b.dataset.m))};
$('run').onclick=uruchom;
otworz(MISJE.find(m=>m.id===st.m)||zadania.find(m=>!st.done[m.id])||MISJE[0]);
if(window.claude?.use)konto();
}
