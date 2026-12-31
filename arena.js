// Silnik areny. Kod gracza używa go przez: from arena import *
// JS rysuje i liczy grę, a polecenia Pythona (na dole pliku) ustawiają, co się w niej dzieje.
window.Arena=(()=>{
const W=640,H=420,TAU=Math.PI*2,R=(a,b)=>a+Math.random()*(b-a),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const SKINY={ninja:['#2b2f4a','#ff4757'],robot:['#9fb4c7','#3ae0ff'],kot:['#ff9f43','#fff3e0'],kosmita:['#58d68d','#1e2a38'],panda:['#f7f9fb','#22303f'],pirat:['#f0c39a','#c0392b'],zombie:['#8fc268','#5b7fa6'],rycerz:['#aebccb','#556270'],duch:['#eef4ff','#c9d6f2'],astronauta:['#f4f7fa','#ff8c2b'],smok:['#e2574c','#ffd43b'],zloty:['#ffcf3f','#b8860b'],lis:['#f28c38','#ffffff'],szkielet:['#f2f0e6','#2b2b33'],cyber:['#18203a','#2ef2ff'],galaktyka:['#3b1d6e','#ff7eea'],dynia:['#ffa726','#1b5e20'],diament:['#b3f0ff','#0d47a1'],tygrys:['#ffb300','#1a1a1a'],komandos:['#4b5320','#c2b280'],szop:['#6d6d6d','#f5f5f5'],ksiezyc:['#e8e8ff','#5a5a9a'],pomidor:['#e53935','#2e7d32'],krol:['#7b1fa2','#ffd700'],pszczola:['#ffe03a','#111111'],wilk:['#6d7b93','#f5f8fc'],krab:['#ff5252','#ffd6d6'],lodowy:['#d9f7ff','#1565c0']};
// w lobby: ceny skinów i kolorów broni. Kolor to para: jasny i ciemny odcień
const CENY={panda:60,pirat:80,zombie:100,rycerz:140,duch:180,astronauta:220,smok:300,zloty:500,dynia:160,diament:200,tygrys:260};
const KOLORY={szary:['Szary',60,'#607080','#b0bcc8'],limonkowy:['Limonkowy',60,'#8bc34a','#dcedc8'],granatowy:['Granatowy',60,'#1a237e','#7986cb'],srebrny:['Srebrny',80,'#9aa5b1','#eceff1'],turkus:['Turkusowy',60,'#16a085','#7ff5d6'],bordo:['Bordowy',60,'#7b1e2b','#e0606e'],zolty:['Żółty',60,'#f1c40f','#fff59d'],czarny:['Czarny',0,'#263238','#566873'],czerwony:['Czerwony',40,'#d63031','#ff8a80'],rozowy:['Różowy',40,'#e84393','#ffb3d9'],niebieski:['Niebieski',40,'#1f6fd6','#8ec5ff'],zielony:['Zielony',40,'#1e9e55','#8df0b4'],fioletowy:['Fioletowy',60,'#7b3fd1','#c9a6ff'],pomaranczowy:['Pomarańczowy',60,'#e86f10','#ffc48a'],bialy:['Biały',80,'#e6edf3','#ffffff'],zloty:['Złoty',200,'#d9a200','#fff0a0'],tecza:['Tęczowy',350],mietowy:['Miętowy',0,'#17a589','#a8f5e2'],lawa:['Lawa',0,'#b3200e','#ffb142'],neon:['Neon',0,'#5a18ff','#2ef2ff']};
// karnet: jedna nagroda za każdy poziom
const KARNET=[['kolor','mietowy','Miętowa broń'],['skin','lis','Skin Lis'],['kolor','lawa','Broń Lawa'],['skin','szkielet','Skin Szkielet'],['kolor','neon','Broń Neon'],['skin','cyber','Skin Cyber'],['kolor','turkus','Turkusowa broń'],['skin','dynia','Skin Dynia'],['kolor','bordo','Bordowa broń'],['skin','galaktyka','Skin Galaktyka'],['kolor','zolty','Żółta broń'],['skin','diament','Skin Diament'],['kolor','tecza','Tęczowa broń'],['skin','tygrys','Skin Tygrys'],['kolor','fioletowy','Fioletowa broń'],['skin','pszczola','Skin Pszczoła'],['kolor','szary','Szara broń'],['skin','wilk','Skin Wilk'],['kolor','limonkowy','Limonkowa broń'],['skin','krab','Skin Krab'],['kolor','granatowy','Granatowa broń'],['skin','lodowy','Skin Lodowy'],['kolor','srebrny','Srebrna broń']];
// reszta karnetu do 100 poziomu: same skórki i kolory, każdy inny odcień
const NSK=['Ogień','Lawa','Piorun','Kryształ','Kosmos','Mroczny Smok','Tropik','Pustynia','Lodowiec','Wulkan','Ocean','Las Duchów','Złoty Rycerz','Neon Tygrys','Cień','Meduza','Kaktus','Zorza','Bambus','Miedź','Szafir','Rubin','Jastrząb','Koral','Mgła','Burza','Pająk','Feniks','Hełm Ognia','Bursztyn','Kosmita Mech','Jeż','Papuga','Wąż','Hologram','Mozaika','Pomarańcza','Żyłka'];
const NBR=['Płomień','Grom','Kryształowa','Jadowita','Tęczowa Mgła','Złota','Lodowa','Mroczna','Słoneczna','Piaskowa','Wodna','Świetlna','Magmowa','Szkarłatna','Morska','Leśna','Miedziana','Perłowa','Kosmiczna','Elektryczna','Diamentowa','Opalowa','Ametystowa','Szmaragdowa','Ognista','Stalowa','Mroźna','Sztormowa','Bursztynowa','Kakaowa','Trująca','Neonowa','Sakurowa','Upiorna','Jadeitowa','Rdzawa','Pustynna','Cytrynowa','Malinowa'];
for(let i=KARNET.length+1;i<=100;i++){const h=(i*47)%360,j=Math.floor(i/2);if(i%2){const n='k'+i;SKINY[n]=[`hsl(${h} 85% 58%)`,`hsl(${(h+40)%360} 90% 20%)`,`hsl(${(h+180)%360} 95% 78%)`];KARNET.push(['skin',n,'Skin '+NSK[j%NSK.length]])}else{const n='k'+i;KOLORY[n]=['Broń '+NBR[j%NBR.length],0,`hsl(${h} 90% 30%)`,`hsl(${h} 100% 78%)`];KARNET.push(['kolor',n,'Broń '+NBR[j%NBR.length]])}}
const WOLNE=['ninja','robot','kot','kosmita'];let moje={skiny:[],kolory:[]},malowanie='czarny';
const dozwolone=(lista,wolne,kupione)=>Object.fromEntries(Object.entries(lista).filter(([k])=>wolne.includes(k)||kupione.includes(k)));
const PALETY={chomik:[['Brązowy',''],['Złoty','sepia(.6) brightness(1.2)'],['Biały','grayscale(1) brightness(1.6)'],['Ciemny','brightness(.6) sepia(.5)'],['Kremowy','sepia(.25) brightness(1.25)']],kot:[['Rudy',''],['Szary','grayscale(1) brightness(.9)'],['Czarny','grayscale(1) brightness(.35)'],['Kremowy','sepia(.3) brightness(1.3)'],['Biały','grayscale(1) brightness(1.7)']],zolw:[['Zielony',''],['Ciemny','brightness(.6)'],['Jasny','brightness(1.2) sepia(.3)'],['Brązowy','sepia(.6) brightness(.8)'],['Oliwkowy','hue-rotate(40deg) brightness(.9)']],sowa:[['Brązowa',''],['Szara','grayscale(1)'],['Biała','grayscale(1) brightness(1.6)'],['Rdzawa','sepia(.7) brightness(.9)'],['Ciemna','brightness(.55)']],krolik:[['Biały',''],['Szary','grayscale(1) brightness(.9)'],['Brązowy','sepia(.6) brightness(.85)'],['Czarny','grayscale(1) brightness(.3)'],['Rudy','sepia(.5) brightness(1.1)']],pszczola:[['Żółta',''],['Jasna','brightness(1.2)'],['Ciemna','brightness(.8) sepia(.3)'],['Pomarańczowa','hue-rotate(-20deg) saturate(1.3)'],['Brązowa','sepia(.5) brightness(.7)']],lis:[['Rudy',''],['Ciemny','brightness(.6) sepia(.5)'],['Polarny','grayscale(1) brightness(1.6)'],['Szary','grayscale(1) brightness(.9)'],['Jasny','sepia(.3) brightness(1.2)']],pingwin:[['Czarno-biały',''],['Szary','grayscale(1) brightness(.85)'],['Ciemny','brightness(.5)'],['Jasny','brightness(1.2)'],['Szaroniebieski','grayscale(.6) brightness(.9)']],jednorozec:[['Biały',''],['Różowy','sepia(.3) hue-rotate(300deg) brightness(1.1)'],['Szary','grayscale(1) brightness(.9)'],['Kremowy','sepia(.25) brightness(1.2)'],['Złoty','sepia(.7)']],smok:[['Zielony',''],['Czerwony','hue-rotate(-60deg) saturate(1.3)'],['Brązowy','sepia(.7) brightness(.8)'],['Czarny','grayscale(1) brightness(.4)'],['Złoty','sepia(.8) saturate(1.5) brightness(1.1)']],aria:[['Złoty',''],['Ciemny','brightness(.6) sepia(.4)'],['Kremowy','sepia(.25) brightness(1.25)'],['Rudy','sepia(.6) brightness(.95)'],['Biały','grayscale(1) brightness(1.5)']]};
const FILTRY=['none','sepia(1) saturate(4) hue-rotate(160deg) brightness(1.05)','sepia(1) saturate(5) hue-rotate(310deg) brightness(1.05)','sepia(1) saturate(4) hue-rotate(80deg) brightness(1.05)','grayscale(1) contrast(1.25) brightness(1.2)'];
const MAPY={las:['#4caf50','#43a047'],pustynia:['#e8c170','#deb35c'],snieg:['#e8f4fb','#d6eaf5'],neon:['#1c1440','#2a1f5e'],lawa:['#4a2622','#55302a']};
const BRONIE={pistolet:{cd:.24,dmg:20,v:480,n:1,sp:.03,r:5,c:'#fff176'},shotgun:{cd:.55,dmg:10,v:440,n:12,sp:.6,r:4,c:'#ffb74d'},laser:{cd:.1,dmg:10,v:800,n:1,sp:.01,r:4,c:'#4df3ff',lin:1,prz:1},rakieta:{cd:.7,dmg:70,v:330,n:1,sp:0,r:8,c:'#ff5252',wyb:150},
  karabin:{cd:.12,dmg:14,v:620,n:1,sp:.06,r:4,c:'#c6ff8a'},snajperka:{cd:.4,dmg:35,v:1200,n:1,sp:0,r:5,c:'#ffffff',lin:1,prz:1},minigun:{cd:.05,dmg:8,v:600,n:1,sp:.14,r:3,c:'#ffe066'},
  miotacz:{cd:.05,dmg:2.5,v:330,n:2,sp:.22,r:8,c:'#ff8c2b',prz:1,zy:.42,ogien:1},mrozomiot:{cd:.3,dmg:10,v:430,n:1,sp:.05,r:7,c:'#9be8ff',mroz:1},piorun:{cd:.3,dmg:18,v:720,n:1,sp:.02,r:5,c:'#b9a4ff',bly:1},
  uzi:{cd:.07,dmg:9,v:580,n:1,sp:.13,r:3,c:'#ffd9a0'},rewolwer:{cd:.42,dmg:40,v:640,n:1,sp:.01,r:5,c:'#ffcf5c'},gwiazdki:{cd:.32,dmg:14,v:520,n:3,sp:.24,r:6,c:'#dfe8ef',kszt:'g'},
  kusza:{cd:.6,dmg:55,v:760,n:1,sp:0,r:5,c:'#e0b070',lin:1,prz:1},pilka:{cd:.45,dmg:22,v:420,n:1,sp:.05,r:9,c:'#ff7eb6',prz:1,zy:3,odb:1},bumerang:{cd:.7,dmg:32,v:460,n:1,sp:0,r:9,c:'#ffb347',prz:1,zy:1.3,kszt:'b'},
  plazma:{nz:'Slime',cd:.38,dmg:30,v:390,n:1,sp:.02,r:12,c:'#7dff9b',klej:1},granatnik:{nz:'Czarna Dziura',dziura:1,cd:1.1,dmg:0,v:300,n:1,sp:0,r:8,c:'#b9a4ff'},rakietnica:{cd:1,dmg:45,v:380,n:3,sp:.12,r:7,c:'#ff8a80',wyb:110},wiatrak:{cd:.08,dmg:6,v:560,n:4,sp:.5,r:3,c:'#e0f7fa',prz:1},lodowiec:{cd:.18,dmg:12,v:520,n:3,sp:.16,r:5,c:'#bff3ff',mroz:1},tesla:{cd:.6,dmg:25,v:700,n:1,sp:0,r:5,c:'#ffe600',lin:1,prz:1},harpun:{cd:1.1,dmg:110,v:900,n:1,sp:0,r:6,c:'#9fd8ff',lin:1,prz:1,skrz:1},dzialo:{nz:'Kły Ziemi',kly:1,cd:1.4,dmg:60,v:340,n:1,sp:0,r:14,c:'#5b6770',prz:1,zy:1.1,pcha:46,huk:120}};
// naboje w magazynku (gra bez końca)
const MAG={rakietnica:9,wiatrak:40,lodowiec:24,tesla:30,pistolet:18,shotgun:10,laser:60,rakieta:6,karabin:45,snajperka:12,minigun:180,miotacz:135,mrozomiot:24,piorun:24,uzi:60,rewolwer:10,gwiazdki:18,kusza:10,pilka:12,bumerang:8,plazma:21,granatnik:8,harpun:6,dzialo:5},PRZEL=2;
const magazynek=k=>g.mag[k]||={n:MAG[k]||30,max:MAG[k]||30,t:0};
function przeladuj(){const m=magazynek(u.bron);if(!u.bk||m.t>0||m.n===m.max||g.kon)return;m.n=0;m.t=PRZEL;tekst('PRZEŁADOWANIE',g.p.x,g.p.y-44,'#ffd43b',18);ton(220,.12,'square',.05,140)}
// ściany stoją na kratkach 40x40: x 0-15, y 0-9
const K=40,KX=16,KY=10,MATERIALY={drewno:{hp:40,c:'#c98a4b',d:'#8a5a2b'},cegla:{hp:90,c:'#d0674f',d:'#8f3b2a'},metal:{hp:200,c:'#a9bccb',d:'#637787'}};
const ZWYKLE={...BRONIE};
// zwierzaki ze sklepu: cena domyślna i klawisze
const ZOO={chomik:{nz:'Chomik',cena:40},kot:{nz:'Kot',cena:80},zolw:{nz:'Żółw',cena:120},sowa:{nz:'Sowa',cena:180},krolik:{nz:'Królik',cena:60},pszczola:{nz:'Pszczoła',cena:200},lis:{nz:'Lis',cena:150},pingwin:{nz:'Pingwin',cena:220},jednorozec:{nz:'Jednorożec',cena:280},smok:{nz:'Smok',cena:350},aria:{nz:'Aria',cena:600}},KZ=[...'ZXCVBNMFGH'].map(k=>'Key'+k),mam=k=>g.zoo.some(d=>d.k===k);
let u,g,cv,x,ac,cicho=false,gotowe;
const spokoj=matchMedia('(prefers-reduced-motion: reduce)').matches;
function reset(){stop();malowanie='czarny';for(const k in BRONIE)delete BRONIE[k];Object.assign(BRONIE,ZWYKLE);u={nazwa:'Arena',skin:'ninja',mapa:'las',bron:'pistolet',sila:0,boty:6,szyb:1,skrz:0,boss:null,cb:null,mat:'drewno',mury:[],bud:0,burza:0,sklep:[],mon:0,fale:0,cbf:null,pies:null,bk:false,gracz:'',rekord:null,zs:[],zw:[],ul:[],pot:null}}
function ton(f,t,typ='square',v=.05,f2=f){if(cicho||!ac)return;const o=ac.createOscillator(),a=ac.createGain(),n=ac.currentTime;o.type=typ;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(Math.max(30,f2),n+t);a.gain.setValueAtTime(v,n);a.gain.exponentialRampToValueAtTime(.0001,n+t);o.connect(a).connect(ac.destination);o.start();o.stop(n+t)}
function tekst(t,X,Y,c='#fff',s=20){g.tx.push({t,x:X,y:Y,c,s,z:1.1})}
function iskry(X,Y,c,n=14,v=190){for(let i=0;i<n;i++){const a=R(0,TAU),k=R(.3,1)*v;g.is.push({x:X,y:Y,vx:Math.cos(a)*k,vy:Math.sin(a)*k,z:R(.3,.7),c,r:R(2,5)})}}
function skrzynka(){let X,Y,i=0;do{const m=u.bk?135:70;X=R(m,W-m);Y=R(70,H-60)}while(naMurze(X,Y)&&++i<30);g.sk.push({x:X,y:Y,f:R(0,6)})}
const naMurze=(X,Y)=>g.mur.get(Math.floor(X/K)+','+Math.floor(Y/K));
// punkt ściany najbliższy obiektowi: od niego odpychamy gracza i boty
const styk=(m,o)=>({x:Math.max(m.x*K,Math.min(o.x,m.x*K+K)),y:Math.max(m.y*K,Math.min(o.y,m.y*K+K))});
function postaw(X,Y,mat){const m={x:X,y:Y,mat,hp:MATERIALY[mat].hp};if(X<0||Y<0||X>=KX||Y>=KY||g.mur.has(X+','+Y)||dist(styk(m,g.p),g.p)<17)return false;g.mur.set(X+','+Y,m);return true}
function uderz(m,d){m.hp-=d;m.hit=.1;if(m.hp<=0&&g.mur.delete(m.x+','+m.y)){iskry(m.x*K+20,m.y*K+20,MATERIALY[m.mat].c,16,150);ton(120,.15,'sawtooth',.05,50)}}
function odepchnij(o,r,sila=0){for(const m of g.mur.values()){const q=styk(m,o),d=dist(q,o);if(d>=r)continue;if(sila)uderz(m,sila);
  if(d>0){o.x=q.x+(o.x-q.x)/d*r;o.y=q.y+(o.y-q.y)/d*r}else{const a=Math.atan2(o.y-m.y*K-20,o.x-m.x*K-20);o.x+=Math.cos(a)*r;o.y+=Math.sin(a)*r}}}
// E: ściana tam, gdzie celujesz; jeśli już stoi, zabierasz ją
function buduj(usun){const p=g.p;if(g.kon||g.t<1.2)return;for(const o of[36,50,64]){let X=Math.floor((p.x+Math.cos(p.a)*o)/K),Y=Math.floor((p.y+Math.sin(p.a)*o)/K);X=Math.min(KX-1,Math.max(0,X));Y=Math.min(KY-1,Math.max(0,Y));const m=g.mur.get(X+','+Y);
  if(usun?!m:m)continue;if(usun){g.mur.delete(X+','+Y);ton(260,.1,'square',.04,160);return}
  if(!g.bud)continue;if(postaw(X,Y,u.mat)){g.bud--;ton(200,.12,'square',.06,420);return}}
  if(!usun&&!g.bud&&!(g.brak>g.t)){g.brak=g.t+1;tekst('BRAK ŚCIAN',p.x,p.y-28,'#ff8a80')}}
function wybuch(X,Y,r=75,dmg=0){ton(r>=130?70:95,r>=130?.45:.25,'sawtooth',.08,r>=130?30:45);g.fale.push({x:X,y:Y,r:0,m:r,z:1});const d=r>=130;iskry(X,Y,'#ffb142',d?40:22,d?420:260);if(d)iskry(X,Y,'#ff5252',20,300);g.trz=d?14:8;ton(d?110:160,d?.6:.35,'sawtooth',.08,d?25:40);if(dmg)for(const b of g.bo)if(dist(b,{x:X,y:Y})<r+b.r)rana(b,dmg)}
// światy gry bez końca: co 5 fal inna mapa i inne potwory. w: jak często, z: życie, v: szybkość, d: siła, s: ile strzela
const SWIATY=[
  {n:'BOTY',mapa:'las',bossy:[['','kolo','wezwij'],['pancernik','wachlarz','szarza']],strzal:'#ff4757',t:[{k:'',w:4},{k:'',w:3,s:1},{k:'maluch',w:2,z:.45,v:1.15,r:10,d:.6},{k:'pancernik',w:1,z:2.4,v:.65,r:21,d:1.4}]},
  {n:'ZOMBIE',mapa:'pustynia',bossy:[['grubas','wezwij','kolo'],['zombie','szarza','wachlarz']],strzal:'#9bcf53',t:[{k:'zombie',w:5,z:1.3,v:.8,d:1.2},{k:'plujka',w:2,s:1,v:.9},{k:'pelzak',w:3,z:.4,v:1.7,r:10,d:.6},{k:'grubas',w:1,z:2.6,v:.55,r:24,d:1.5,dzieli:1}]},
  {n:'LODOWA KRAINA',mapa:'snieg',bossy:[['yeti','szarza','kolo'],['balwan','spirala','wachlarz']],strzal:'#5fb8e8',t:[{k:'balwan',w:4,s:1,v:.85},{k:'pajak',w:4,z:.55,v:1.9,r:12,d:.7},{k:'yeti',w:2,z:2.8,v:.8,r:23,d:1.6}]},
  {n:'KOSMICI',mapa:'neon',bossy:[['mozg','spirala','wezwij'],['spodek','wachlarz','spirala']],strzal:'#7dff9b',t:[{k:'obcy',w:4,s:1,z:1.1},{k:'spodek',w:3,z:.8,v:1.45,r:16,s:1,lata:1},{k:'glut',w:3,z:.5,v:1.6,r:11,d:.7},{k:'mozg',w:1,z:2.4,v:.6,r:22,s:3,d:1.3}]},
  {n:'OGNISTE PIEKŁO',mapa:'lawa',bossy:[['golem','kolo','wezwij','szarza'],['diabel','spirala','wachlarz','szarza']],strzal:'#ffa52b',t:[{k:'diabel',w:4,s:1,v:1.1,z:1.2},{k:'ognik',w:4,z:.4,v:2,r:11,d:1.2,bum:1},{k:'golem',w:2,z:3.2,v:.6,r:24,d:1.8}]},
  {n:'MROŹNA NOC',mapa:'snieg',bossy:[['yeti','kolo','wezwij'],['mozg','spirala','szarza']],strzal:'#9fe3ff',t:[{k:'pajak',w:4,z:.6,v:1.8,r:12,d:.7},{k:'balwan',w:3,s:1,v:.9},{k:'yeti',w:2,z:2.6,v:.75,r:23,d:1.6}]},
  {n:'NEONOWE MIASTO',mapa:'neon',bossy:[['spodek','spirala','wachlarz'],['golem','szarza','kolo']],strzal:'#ff7eea',t:[{k:'obcy',w:3,s:1,z:1},{k:'glut',w:4,z:.6,v:1.8,r:11,d:.8},{k:'spodek',w:2,z:.9,v:1.5,r:16,s:1,lata:1},{k:'mozg',w:1,z:2.2,v:.65,r:22,s:3,d:1.3}]}];
const swiat=()=>u.pot!=null?SWIATY[u.pot]:u.bk?SWIATY[Math.floor(Math.max(0,g.fala-1)/5)%SWIATY.length]:null;
function potwor(T,X,Y){const z=(u.bk?36+4*g.fala:40)*(T.z||1);return{x:X,y:Y,k:T.k,r:T.r||15,hp:z,mx:z,v:R(52,78)*u.szyb*(T.v||1),str:!!T.s,ile:T.s||1,sila:T.d||1,lata:T.lata,dzieli:T.dzieli,bum:T.bum,cd:R(1,2.5),f:R(0,6),hit:0}}
// imię bossa, gdy w kodzie jest zwykły "Szeryf"; inne imię z kodu zostaje
const IMIONA={'':'Szeryf',pancernik:'Blaszak',zombie:'Zgniłek',grubas:'Pan Kluska',balwan:'Mroźny Marchewa',yeti:'Yeti Zębacz',spodek:'Kapitan UFO',mozg:'Mega Mózg',diabel:'Czort Płomień',golem:'Lawowy Golem'};
// bossowie na zmianę: wielki i wolny, potem mniejszy i szybki. Ataki losują się z listy
function nowyBoss(lv){const S=swiat(),B=S?S.bossy[(lv+1)%2]:['','kolo'],maly=S&&lv%2===0,hp=u.boss.hp*(!S?1:maly?.8:1.15);return{x:W/2,y:-50,r:Math.min(56,40+lv)*(maly?.8:1),hp,mx:hp,v:Math.min(80,(39+1.5*lv)*(maly?1.3:.95)),lvl:lv,k:B[0],ataki:B.slice(1),lata:B[0]==='spodek',sila:maly?.8:1,boss:1,cd:2,f:0,hit:0}}
const strzalWroga=(b,q,v)=>g.wr.push({c:swiat()?.strzal||'#ff4757',x:b.x,y:b.y,vx:Math.cos(q)*v,vy:Math.sin(q)*v,z:4});
const strzalTyp=(b,q,v,typ,c)=>g.wr.push({c:c||swiat()?.strzal||'#ff4757',x:b.x,y:b.y,vx:Math.cos(q)*v,vy:Math.sin(q)*v,z:4,typ});
const KIND={golem:'ogien',diabel:'ogien',yeti:'lod',balwan:'lod',mozg:'laser',spodek:'laser',obcy:'laser',pancernik:'kosa',grubas:'kosa',zombie:'kosa'};
function atakBossa(b,vs){const p=g.p,q=Math.atan2(p.y-b.y,p.x-b.x),t=KIND[b.k]||b.ataki[Math.floor(Math.random()*b.ataki.length)];b.atak=t;
  if(t==='szarza')ruszaj(b,'szarza');
  else if(t==='wachlarz')for(let i=-3;i<4;i++)strzalWroga(b,q+i*.17,vs*1.15);
  else if(t==='spirala')b.spir={n:12+Math.min(8,b.lvl),a:q,k:Math.random()<.5?-1:1,t:0};
  else if(t==='wezwij'&&g.bo.length<2&&g.t>(b.wez||0)){b.wez=g.t+8;const m=[...swiat().t].sort((a,c)=>(a.z||1)-(c.z||1))[0];for(const k of[-1,1])g.nowe.push(potwor(m,b.x+k*(b.r+14),b.y));tekst('WZYWA POMOC!',b.x,b.y-b.r-24,'#ff7eb6',18)}
  else if(t==='ogien')for(let i=-1;i<=1;i++)strzalTyp(b,q+i*.2,vs,'ogien','#ff7a1a');
  else if(t==='lod')for(let i=0;i<12;i++)strzalTyp(b,i*TAU/12+.1,vs*.8,'lod','#9be8ff');
  else if(t==='kosa')for(let i=0;i<6;i++)strzalTyp(b,q+i*TAU/6,vs*1.35,'kosa');
  else if(t==='laser'){(g.lasery=g.lasery||[]).push({x:b.x,y:b.y,a:q,t:.35});const dx=p.x-b.x,dy=p.y-b.y,along=dx*Math.cos(q)+dy*Math.sin(q),perp=Math.abs(-dx*Math.sin(q)+dy*Math.cos(q));if(along>0&&along<200&&perp<16)boli(u.bk?20:12)}
  else{const n=Math.min(17,10+Math.floor(b.lvl/2)),s=R(0,1);for(let i=0;i<n;i++)strzalWroga(b,s+i*TAU/n,vs)}}
// nieprzewidywalny ruch: potwór co chwilę losuje, czy goni, okrąża, cofa się, czy szarżuje
function ruszaj(b,co){const q=Math.random();b.co=co||(b.boss?(q<.6?'goni':'krazy'):q<.4?'goni':q<.68?'krazy':q<.86?'szarza':'cofa');b.strona=Math.random()<.5?-1:1;b.ile_t=b.co==='szarza'?(b.boss?1.15:.9):b.co==='cofa'?R(.4,.8):R(.6,1.9);b.kat=null}
function ruch(b,a,d,dt){b.ile_t=(b.ile_t||0)-dt;if(b.ile_t<=0)ruszaj(b);
  if(b.strach>0){b.strach-=dt;const q=g.p;b.x=Math.min(W-14,Math.max(14,b.x));b.y=Math.min(H-14,Math.max(14,b.y));return[Math.atan2(b.y-q.y,b.x-q.x),1.5]}
  if(b.co==='szarza'){if(b.ile_t>.5){b.x+=Math.sin(g.t*70)*.8;return[a,0]}b.kat??=Math.atan2(g.p.y-b.y,g.p.x-b.x);return[b.kat,b.boss?6:b.k==='maluch'?1.8:3.2]}
  if(b.x<25||b.x>W-25||b.y<25||b.y>H-25)return[a,1];
  if(b.co==='krazy')return[a+b.strona*(d>220?.8:1.35),1.15];
  if(b.co==='cofa')return[a+Math.PI+b.strona*.5,.8];
  return[a,b.str&&d<150?0:1]}
function nowyBot(){const s=Math.floor(R(0,4)),p=[[R(20,W-20),-20],[R(20,W-20),H+20],[-20,R(20,H-20)],[W+20,R(20,H-20)]][s],S=swiat();let T={k:'',s:Math.random()<.3?1:0};
  if(S){let q=Math.random()*S.t.reduce((a,t)=>a+t.w,0);T=S.t.find(t=>(q-=t.w)<0)||S.t[0]}g.bo.push(potwor(T,p[0],p[1]))}
function rana(b,d){if(b.hp<=0)return;b.hp-=d*(g.moc>0?2:1);b.hit=.1;if(b.hp>0)return;
  g.pok++;g.cs=g.cz>0?g.cs+1:1;g.cz=1.6;const pkt=(b.boss?1000:100)*g.cs;g.pkt+=pkt;tekst('+'+pkt,b.x,b.y-18,'#fff176');if(g.cs>1)tekst('COMBO x'+g.cs,b.x,b.y-42,'#ff7eb6',24);
  iskry(b.x,b.y,b.boss?'#c56cf0':'#ff5252',b.boss?70:18,b.boss?380:210);g.trz=b.boss?18:4;ton(300+g.cs*70,.16,'square',.05,700+g.cs*90);
  if(u.sklep.length||u.zs.length||u.ul.length){const m=b.boss?100:10;g.mon+=m;ton(660,.1,'triangle',.06,1100);tekst('+'+m+' monet',b.x,b.y+14,'#ffd43b',15)}
  if(b.boss)wybuch(b.x,b.y,130);if(b.boss)g.pb=(g.pb||0)+1;if(b.boss&&u.bk&&!g.kon){skrzynka();skrzynka();g.p.hp=Math.min(g.max,g.p.hp+30);tekst('+30 ŻYCIA',g.p.x,g.p.y-30,'#7bed9f')}if(Math.random()<.12)skrzynka();
  if(b.dzieli)for(const q of[-1,1])g.nowe.push(potwor(SWIATY[1].t[2],b.x+q*12,b.y));
  if(!b.boss)wolaj()}
let kolejka=Promise.resolve();
function wolaj(f=u.cb,...arg){const ja=g;if(!f)return;return kolejka=kolejka.then(()=>{if(ja===g&&!ja.kon)return Sk.misceval.callsimAsync(null,f,...arg)}).catch(e=>{if(ja===g)koniec(null,e)})}
function strzel(){const w=BRONIE[u.bron],b={...w,dmg:(u.sila||w.dmg)*(u.bk?.7:1)*(mam('jednorozec')?1.4:1)},p=g.p;if(p.cd>0)return;if(u.bk){const m=magazynek(u.bron);if(m.t>0)return;if(m.n<1)return przeladuj();if(!(g.nab>0))m.n--}p.cd=b.cd*(g.fast>0?.5:1);
  if(b.dziura){(g.dziury||=[]).push({x:p.x+Math.cos(p.a)*220,y:p.y+Math.sin(p.a)*220,t:3});p.od=1;ton(160,.3,'sine',.06,60);return}
  if(b.kly){const a=p.a;(g.kly||=[]);for(let i=1;i<=4;i++){const d=i*44;g.kly.push({x:p.x+Math.cos(a)*d,y:p.y+Math.sin(a)*d,t:i*.09,z:1,b:b.dmg})}p.od=1;ton(120,.25,'sawtooth',.07,60);return}
  for(let i=0;i<b.n;i++){const a=p.a+R(-b.sp,b.sp);g.po.push({x:p.x+Math.cos(a)*20,y:p.y+Math.sin(a)*20,vx:Math.cos(a)*b.v,vy:Math.sin(a)*b.v,b,z:b.zy||1.2,tr:new Set})}
  p.od=1;ton(u.bron==='laser'?900:u.bron==='rakieta'?200:420,.09,u.bron==='laser'?'sine':'square',.03,120)}
// fala: ogłoszenie, chwila przerwy, potem funkcja gracza dostaje numer fali
function nowaFala(){const ja=g;g.fala++;if(u.bk&&u.pot==null&&g.fala%5===1){const S=swiat();if(g.fala>1){u.mapa=S.mapa;g.swiat={t:S.n,z:3};g.trz=10;ton(130,.9,'sawtooth',.07,420)}}if(u.bk)skrzynka();if(u.bk)window.ARENA_FALA?.({fala:g.fala,nb:g.pb||0,pkt:g.pkt,gracz:u.gracz});g.czek=true;tekst('FALA '+g.fala,W/2,H/2-30,'#ffd43b',46);ton(330,.35,'triangle',.08,660);
  setTimeout(()=>{if(ja!==g||ja.kon)return;if(u.cbf)wolaj(u.cbf,new Sk.builtin.int_(ja.fala)).then(()=>ja.czek=false);else{if(u.bk)ja.bud+=3;ja.zost+=u.bk?Math.min(40,2+ja.fala):3+2*ja.fala;if(u.bk&&ja.fala%3===0){const k=ja.fala/3;u.boss={n:BOSSY[(k-1)%BOSSY.length]+(k>BOSSY.length?' '+Math.ceil(k/BOSSY.length):''),hp:Math.round(500*1.45**(k-1))};ja.byl=false}ja.czek=false}},900)}
const BOSSY=['Szeryf','Czołg','Lodowy Król','Złoty Golem','Cień'];
const widok=()=>u.sklep.length<=9?u.sklep:u.sklep.filter(t=>!t.mam).slice(0,9);
const kup=i=>kupBron(widok()[i]);
function kupBron(t){const p=g.p;if(!t||g.kon)return;
  if(!t.mam){if(g.mon<t.cena){tekst('ZA MAŁO MONET',p.x,p.y-28,'#ff8a80');ton(150,.15,'square',.05,90);return}g.mon-=t.cena;t.mam=true;tekst('KUPIONE!',p.x,p.y-28,'#7bed9f',22)}
  u.bron=t.n;u.sila=0;ton(500,.2,'triangle',.08,1000)}
function dodajZwierza(n){if(n==='aria'){if(!g.pies)g.pies=nowyPies(u.pies||{n:'Aria',sila:30})}else if(!g.zoo.some(d=>d.k===n))g.zoo.push({k:n,x:g.p.x-40,y:g.p.y+24,vx:0,vy:0,f:R(0,6),krok:0,cd:1.5,str:1,obr:1,kat:R(0,6),moc:0});const t=u.zs.find(t=>t.n===n);if(t)t.mam=true}
const kupZ=i=>kupZwierza(u.zs[i]);
// ulepszenia: można kupować wiele razy, działają od razu
const ULEP={atomowka:{nz:'Atomówka',cena:1000,kr:'likwiduje wszystko',moc:'zabija wszystkie boty i bossy, niszczy ściany'},zycie:{nz:'Pełne życie',cena:200,kr:'leczy do końca',moc:'uzupełnia całe życie'},tarcza:{nz:'Tarcza',cena:80,kr:'blokuje 3 ciosy',moc:'blokuje 3 następne ciosy'},szybkosc:{nz:'Szybkość',cena:70,kr:'biegasz szybciej, 30 s',moc:'przez 30 sekund biegasz szybciej'},moc:{nz:'Super moc',cena:90,kr:'atak x2, 10 s',moc:'przez 10 sekund bronie biją dwa razy mocniej'},sciany:{nz:'10 ścian',cena:40,kr:'do budowania',moc:'daje 10 ścian do budowania'},bomba:{nz:'Bomba',cena:120,kr:'rani wszystkich',moc:'rani wszystkie potwory na mapie'},serce:{nz:'Serce',cena:150,kr:'+20 życia do limitu',moc:'zwiększa największe życie o 20'},naboje:{nz:'Naboje',cena:100,kr:'bez limitu, 20 s',moc:'przez 20 sekund naboje się nie kończą'},miejsce:{nz:'Miejsce',cena:500,kr:'+1 zwierzak naraz',moc:'możesz mieć naraz o jednego zwierzaka więcej'}},KU=['KeyU','KeyI','KeyO','KeyJ','KeyK','KeyL','KeyY','Digit0','KeyE'];
function kupUlep(t){const p=g.p,nie=n=>{tekst(n,p.x,p.y-28,'#ff8a80');ton(150,.15,'square',.05,90)};if(!t||g.kon)return;
  if(t.n==='zycie'&&p.hp>=g.max)return nie('MASZ PEŁNE ŻYCIE');if(t.n==='atomowka'&&g.atomUzyta)return nie('ATOMÓWKA UŻYTA W TEJ RUNDZIE');if(t.n==='tarcza'&&g.tar>=3)return nie('MASZ JUŻ TARCZĘ');if(g.mon<t.cena)return nie('ZA MAŁO MONET');
  g.mon-=t.cena;if(t.n==='zycie')p.hp=g.max;if(t.n==='tarcza')g.tar=3;if(t.n==='sciany')g.bud+=10;if(t.n==='moc')g.moc=10;if(t.n==='miejsce'){g.miejsca++;g.info='Możesz mieć teraz '+g.miejsca+' zwierzaki naraz!';if(g.miejsca>4)g.info=g.info.replace('zwierzaki','zwierzaków')}if(t.n==='szybkosc')g.szy=30;if(t.n==='naboje')nabojeBezLimitu(20);if(t.n==='serce'){g.max+=20;p.hp+=20}
  if(t.n==='atomowka'){g.atomUzyta=1;for(const b of[...g.bo]){b.hp=0;wybuch(b.x,b.y,30)}g.mur.clear();g.fale.push({x:W/2,y:H/2,r:0,m:520,z:1});g.trz=20;ton(90,.6,'sawtooth',.1,30)}
  if(t.n==='bomba'){for(const b of[...g.bo]){iskry(b.x,b.y,'#ffb142',14,200);rana(b,b.boss?150:120)}g.fale.push({x:p.x,y:p.y,r:0,m:420,z:1});g.trz=16}
  tekst(ULEP[t.n].nz.toUpperCase()+'!',p.x,p.y-30,'#7bed9f',20);ton(500,.3,'triangle',.08,1200)}
// w grze bez końca naraz biegają najwyżej 2 zwierzaki, kolejne miejsca są w ulepszeniach
const biega=n=>n==='aria'?!!g.pies:g.zoo.some(d=>d.k===n),ileZw=()=>g.zoo.length+(g.pies?1:0),pelno=()=>u.bk&&ileZw()>=g.miejsca;
function kupZwierza(t){const p=g.p;if(!t||g.kon)return;g.info='';
  if(t.mam&&biega(t.n)){if(!u.bk){tekst('JUŻ MASZ',p.x,p.y-28,'#fff');return}if(t.n==='aria')g.pies=null;else g.zoo=g.zoo.filter(d=>d.k!==t.n);g.info=ZOO[t.n].nz+' odpoczywa. Jest wolne miejsce.';ton(300,.15,'triangle',.06,200);return}
  if(pelno()){g.info=`Masz już ${g.miejsca} zwierzaki naraz. Kliknij jednego, żeby odpoczął, albo dokup miejsce.`;if(g.miejsca>4)g.info=g.info.replace('zwierzaki','zwierzaków');ton(150,.15,'square',.05,90);return}
  if(t.mam){dodajZwierza(t.n);g.info=ZOO[t.n].nz+' wraca do gry!';ton(500,.2,'triangle',.07,900);return}
  if(g.mon<t.cena){tekst('ZA MAŁO MONET',p.x,p.y-28,'#ff8a80');ton(150,.15,'square',.05,90);return}
  g.mon-=t.cena;dodajZwierza(t.n);g.moce={t:ZOO[t.n].nz+': '+MOCE[t.n],z:4};ton(500,.3,'triangle',.08,1200)}
// zwierzaki trzymają się blisko gracza, każdy ma swoją moc
function zwierz(d,dt){const p=g.p,lata=d.k==='sowa'||d.k==='smok',wid=g.bo.filter(b=>b.hp>0&&b.x>-10&&b.x<W+10&&b.y>-10&&b.y<H+10).sort((a,b)=>dist(a,d)-dist(b,d)),b=wid[0];
  d.f+=dt;d.cd-=dt;d.moc=Math.max(0,d.moc-dt);d.kat+=dt*(lata?.9:.35);
  let c={x:p.x+Math.cos(d.kat)*62,y:p.y+Math.sin(d.kat)*48},max=lata?170:140;
  if(d.k==='smok'&&b){const a=Math.atan2(d.y-b.y,d.x-b.x);c={x:b.x+Math.cos(a)*(b.r+58),y:b.y+Math.sin(a)*(b.r+58)}}
  const q=dist(c,d)||1,v=Math.min(max,q*3),al=1-Math.exp(-dt*6);d.vx+=((c.x-d.x)/q*v-d.vx)*al;d.vy+=((c.y-d.y)/q*v-d.vy)*al;d.x+=d.vx*dt;d.y+=d.vy*dt;if(!lata)odepchnij(d,11);d.v=Math.hypot(d.vx,d.vy);d.krok+=d.v*dt*.18;
  const pat=b&&(lata)?b.x-d.x:d.vx;if(Math.abs(pat)>10)d.str=Math.sign(pat);d.obr+=(d.str-d.obr)*Math.min(1,dt*9);
  if(g.kon||d.cd>0)return;
  if(d.k==='chomik'){d.cd=4;d.moc=.5;g.mon+=5;tekst('+5 monet',d.x,d.y-20,'#ffd43b',15)}
  if(d.k==='kot'){d.cd=2.5;if(p.hp<g.max){d.moc=.5;p.hp=Math.min(g.max,p.hp+5);tekst('+5 życia',p.x,p.y-30,'#7bed9f',15)}}
  if(d.k==='lis'){d.cd=11;if(g.sk.length<4){d.moc=.5;g.sk.push({x:Math.min(W-150,Math.max(150,d.x)),y:Math.min(H-40,Math.max(60,d.y)),f:0});tekst('SKRZYNKA!',d.x,d.y-20,'#ffb142',15)}}
  if(d.k==='pingwin'&&wid.some(b=>dist(b,d)<125)){d.cd=3;d.moc=.4;for(const b of wid)if(dist(b,d)<125){b.zim=1.8;iskry(b.x,b.y,'#9be8ff',6,90)}g.mroz.push({x:d.x,y:d.y,z:.5});ton(900,.2,'sine',.04,500)}
  if(d.k==='pszczola'&&b&&dist(b,d)<200){d.cd=3;d.moc=.3;pocisk(d,b,{dmg:9,v:380,r:4,c:'#ffd43b'},1,.1)}
  if(d.k==='sowa'&&b){d.cd=.7;d.moc=.2;pocisk(d,b,{dmg:12,v:430,r:5,c:'#d9b3ff'},1.2,.04)}
  if(d.k==='smok'&&b&&dist(b,d)<b.r+95){d.cd=.07;d.moc=.2;pocisk(d,b,{dmg:3,v:260,r:8,c:'#ff8c2b',prz:1,zy:.4,ogien:1},.4,.2)}}
function pocisk(d,c,b,z,sp){const a=Math.atan2(c.y-d.y,c.x-d.x)+R(-sp,sp);g.po.push({x:d.x+Math.cos(a)*16,y:d.y-4+Math.sin(a)*12,vx:Math.cos(a)*b.v,vy:Math.sin(a)*b.v,b,z,tr:new Set})}
function rysujZwierza(d){const el=(c,X,Y,a,b,o=0)=>{x.fillStyle=c;x.beginPath();x.ellipse(X,Y,a,b,o,0,TAU);x.fill()},tr=(c,...q)=>{x.fillStyle=c;x.beginPath();q.forEach((t,i)=>i?x.lineTo(...t):x.moveTo(...t));x.fill()},oko=(X,Y,s=1.7)=>{el('#10202f',X,Y,s,s);el('#fff',X+.5,Y-.6,s*.35,s*.35)},n=Math.sin(d.krok)*3*Math.min(1,d.v/30),m=-Math.abs(Math.sin(d.krok))*1.5;
  x.save();x.filter=PALETY[d.k]?.[(moje.wyg||{})[d.k]||0]?.[1]||'none';x.translate(d.x,d.y);const lata=d.k==='sowa'||d.k==='smok';el('rgba(0,0,0,.25)',0,lata?20:13,lata?11:15,4);x.scale(Math.abs(d.obr)<.25?.25*Math.sign(d.obr||1):d.obr,1);x.lineCap=x.lineJoin='round';
  if(d.moc>0&&d.k!=='smok'&&d.k!=='sowa'){x.strokeStyle={chomik:'#ffd43b',kot:'#7bed9f',zolw:'#9be8ff',lis:'#ffb142',pingwin:'#9be8ff'}[d.k]||'#fff';x.lineWidth=3;x.beginPath();x.arc(0,0,24,0,TAU);x.stroke()}
  const lapki=(c,...X)=>X.forEach((q,i)=>el(c,q+(i%2?n:-n),11,3.2,2.6));
  if(d.k==='chomik'){lapki('#f7b98b',-6,-2,5,8);el('#e09a4f',0,2+m,14,10.5);el('#fff1dc',3,6+m,9,5.5);el('#e09a4f',4,-8+m,3.5,3.5);el('#f7b98b',4,-8+m,1.8,1.8);el('#fff1dc',10,3+m,4.5,3.8);el('#f28482',14.5,0+m,1.6,1.3);oko(8,-2+m)}
  else if(d.k==='kot'){x.strokeStyle='#8d99ae';x.lineWidth=5;x.beginPath();x.moveTo(-12,3);x.quadraticCurveTo(-24,0,-20,-13+Math.sin(d.f*3)*4);x.stroke();lapki('#8d99ae',-9,-4,5,10);el('#8d99ae',-1,3+m,14,7.5);x.strokeStyle='#6b7690';x.lineWidth=2.5;for(const X of[-8,-3,2]){x.beginPath();x.moveTo(X,-3+m);x.lineTo(X,2+m);x.stroke()}
    tr('#8d99ae',[4,-8+m],[5,-18+m],[11,-12+m]);tr('#8d99ae',[11,-12+m],[17,-18+m],[17,-7+m]);el('#8d99ae',11,-5+m,8.5,7.5);el('#fff',13,-2+m,4.5,3);oko(9,-6+m);oko(15,-6+m);el('#f28482',13,-3+m,1.5,1)}
  else if(d.k==='zolw'){lapki('#7cb36a',-9,-3,4,9);el('#7cb36a',15,1+m,6,5);oko(17,-1+m);x.fillStyle='#2f7d4f';x.beginPath();x.ellipse(0,5+m,14,14,0,Math.PI,0);x.fill();x.fillStyle='#4fae74';for(const[X,Y,q]of[[0,-3,4],[-7,1,3],[7,1,3]]){x.beginPath();x.arc(X,Y+m,q,0,TAU);x.fill()}x.fillStyle='#d9c27a';x.fillRect(-14,4+m,28,3.5)}
  else if(d.k==='krolik'){const h=-Math.abs(Math.sin(d.krok*.8))*7*Math.min(1,d.v/30);x.translate(0,h);el('#f4f1ee',-12,2,4.5,4.5);el('#d9d3cf',-5,10,6,3.2);el('#d9d3cf',7,11,3.2,2.6);el('#f4f1ee',-1,3,12,9);el('#f4f1ee',7,-20,2.8,8,-.2);el('#f7b6c2',7,-20,1.3,5.5,-.2);el('#f4f1ee',12,-19,2.8,8,.15);el('#f7b6c2',12,-19,1.3,5.5,.15);el('#f4f1ee',10,-7,8,7);oko(13,-8);el('#f28482',17.5,-5,1.4,1.1)}
  else if(d.k==='lis'){x.strokeStyle='#e8702a';x.lineWidth=9;x.beginPath();x.moveTo(-12,3);x.quadraticCurveTo(-22,2,-25,-7+Math.sin(d.f*4)*3);x.stroke();el('#fff',-25,-9+Math.sin(d.f*4)*3,4,4);lapki('#5a2d16',-9,-4,5,10);el('#e8702a',-1,3+m,14,7.5);tr('#e8702a',[4,-8+m],[5,-19+m],[11,-12+m]);tr('#e8702a',[10,-12+m],[16,-19+m],[17,-7+m]);el('#e8702a',10,-5+m,8,7);tr('#fff',[8,-1+m],[21,-1+m],[13,3+m]);tr('#e8702a',[12,-7+m],[22,-1+m],[12,-1+m]);oko(12,-6+m);el('#10202f',21.5,-1+m,1.7,1.5)}
  else if(d.k==='pingwin'){x.rotate(Math.sin(d.krok)*.12*Math.min(1,d.v/30));el('#ffa52b',-4,13,5,2.6);el('#ffa52b',5,13,5,2.6);el('#22303f',0,0,11,14);el('#fff',3,3,7.5,10);el('#22303f',-9,2,3.2,8,.35);el('#22303f',2,-11,8.5,7.5);el('#fff',5,-10,4.8,4.8);oko(6,-11);tr('#ffa52b',[9,-10],[16,-8],[9,-6])}
  else if(d.k==='jednorozec'){['#ff6b6b','#ffd43b','#4dc4ff'].forEach((c,i)=>{x.strokeStyle=c;x.lineWidth=3.5;x.beginPath();x.moveTo(-13,-2+i*2);x.quadraticCurveTo(-23,0+i*3,-23-i,11+Math.sin(d.f*4+i)*2);x.stroke()});x.strokeStyle='#e6dcf2';x.lineWidth=4.5;for(const[X,q]of[[-9,n],[-4,-n],[6,n],[10,-n]]){x.beginPath();x.moveTo(X,3);x.lineTo(X+q,14);x.stroke()}el('#fff',0,0+m,14,8);x.strokeStyle='#fff';x.lineWidth=8;x.beginPath();x.moveTo(9,-2+m);x.lineTo(14,-13+m);x.stroke();el('#fff',17,-14+m,8,5.5,.25);tr('#ffd43b',[15,-19+m],[21,-32+m],[19,-18+m]);['#ff6b6b','#ffd43b','#4dc4ff'].forEach((c,i)=>el(c,10-i*1.5,-17+i*5+m,3.5,4));oko(18,-15+m);el('#f7b6c2',23,-12+m,1.2,1)}
  else if(d.k==='sowa'){x.translate(0,-8+Math.sin(d.f*5)*3);const sk=Math.sin(d.f*13)*9;tr('#6f4e37',[-7,-3],[-22,-6-sk],[-17,4-sk*.4],[-7,7]);tr('#6f4e37',[7,-3],[22,-6-sk],[17,4-sk*.4],[7,7]);el('#8a6246',0,1,10,12);el('#f1dcc0',0,5,6.5,7);tr('#8a6246',[-9,-7],[-8,-15],[-2,-10]);tr('#8a6246',[9,-7],[8,-15],[2,-10]);el('#fff',-4,-4,4.4,4.4);el('#fff',4,-4,4.4,4.4);oko(-3.3,-4,2.2);oko(4.7,-4,2.2);tr('#ffb142',[-2,-1],[2,-1],[0,3])}
  else if(d.k==='pszczola'){x.translate(0,-14+Math.sin(d.f*6)*3);el('rgba(255,255,255,.7)',-3,-12,7,4);el('rgba(255,255,255,.7)',4,-12,7,4);el('#ffd43b',0,0,11,8);el('#222',-4,0,2.4,8);el('#222',3,0,2.4,8);el('#222',9,0,2.4,6);oko(-7,-2)}
  else{x.translate(0,-10+Math.sin(d.f*4)*3);const sk=Math.sin(d.f*9)*10;x.strokeStyle='#2e9e6b';x.lineWidth=6;x.beginPath();x.moveTo(-10,4);x.quadraticCurveTo(-22,8,-27,-3);x.stroke();tr('#ffd43b',[-24,-3],[-33,-9],[-28,-12]);tr('#e8553c',[-4,-3],[-22,-15-sk],[-13,-15-sk*.6],[-6,-21-sk],[5,-4]);el('#2e9e6b',0,3,14,10);el('#ffe9a3',3,7,9,5.5);
    el('#2e9e6b',14,-6,9,7.5);el('#2e9e6b',21,-3,6,4.5);tr('#ffd43b',[8,-11],[4,-20],[12,-13]);tr('#ffd43b',[13,-13],[12,-22],[17,-12]);oko(16,-8,2);el('#145c3d',24,-4.5,1,1);for(const X of[-6,5])el('#24805a',X,13,3.5,3)}
  x.restore()}
const nowyPies=q=>({...q,x:g?g.p.x-40:W/2-40,y:g?g.p.y+20:H/2+20,f:0,gr:0,hau:0,vx:0,vy:0,v:0,krok:0,str:1,obr:1,gryz:0});
// sklep: osobny ekran, a gra w tym czasie stoi
const guzik=()=>({x:14,y:g.kratki?H-40-24:58,w:84,h:23}),wPolu=(m,q)=>m&&m.x>q.x&&m.x<q.x+q.w&&m.y>q.y&&m.y<q.y+q.h;
const MOCE={pszczola:'co 3 sekundy kłuje najbliższego bota',chomik:'co 4 sekundy przynosi 5 monet',krolik:'biegasz szybciej',kot:'leczy Cię co chwilę',zolw:'spowalnia strzały wrogów blisko siebie',lis:'wykopuje skrzynki z bonusami',sowa:'strzela do botów',pingwin:'zamraża boty dookoła',jednorozec:'Twoje bronie są mocniejsze',smok:'zieje ogniem',aria:'gryzie najmocniej, otwiera skrzynki i szczeka tak głośno, że potwory uciekają'};
const KROTKO={chomik:'+5 monet co 4 s',krolik:'szybszy bieg',kot:'leczy Cię',zolw:'zwalnia strzały',lis:'wykopuje skrzynki',sowa:'strzela do botów',pingwin:'zamraża boty',jednorozec:'wzmacnia bronie',smok:'zieje ogniem',aria:'gryzie, straszy'};
function towary(){const L=[],w=u.sklep.slice(0,20),kol=w.length>10?2:w.length?1:0,ile=Math.max(1,kol+(u.zs.length?1:0)),szer=ile>2?202:240,x0=(W-szer*ile)/2,sk=u.ul.length?23:30,h=u.ul.length?21:27;
  w.forEach((t,i)=>L.push({t,x:x0+Math.floor(i/10)*szer+4,y:76+i%10*sk,w:szer-8,h}));u.zs.forEach((t,i)=>L.push({t,z:1,x:x0+kol*szer+4,y:76+i*sk,w:szer-8,h}));
  u.ul.forEach((t,i)=>L.push({t,ul:1,x:W/2-303+i%3*202+4,y:328+Math.floor(i/3)*sk,w:194,h}));return L}
function otworzSklep(){if(g.kon||!(u.sklep.length||u.zs.length||u.ul.length))return;g.otw=!g.otw;g.info='';g.klik=false;g.kl.clear();ton(g.otw?420:300,.1,'triangle',.06,g.otw?640:200)}
function klikSklep(m){const q=towary().find(q=>wPolu(m,q));g.info='';if(q)q.ul?kupUlep(q.t):q.z?kupZwierza(q.t):kupBron(q.t);else if(m.y<50&&m.x>W-120)otworzSklep()}
function rysujSklep(){x.fillStyle='rgba(12,24,38,.93)';x.fillRect(0,0,W,H);pisz('SKLEP',16,36,28,'#ffd43b','left');pisz('Monety: '+g.mon,W/2,34,20,'#fff');x.fillStyle='#e8413c';x.beginPath();x.roundRect(W-112,14,98,27,8);x.fill();pisz('Zamknij [T]',W-63,33,14,'#fff');
  const L=towary(),v=widok(),h=L.find(q=>wPolu(g.mysz,q)),b0=L.find(q=>!q.z&&!q.ul),z0=L.find(q=>q.z),u0=L.find(q=>q.ul);if(u0)pisz('Ulepszenia (możesz kupować wiele razy)',u0.x+2,322,14,'#9be8ff','left');if(b0)pisz('Bronie',b0.x+2,68,15,'#9be8ff','left');if(z0)pisz(u.bk?`Zwierzaki: ${ileZw()} z ${g.miejsca}`:'Zwierzaki',z0.x+2,68,15,'#9be8ff','left');
  for(const q of L){const t=q.t,mam=t.mam,o=(27-q.h)/2,reka=!q.z&&!q.ul&&u.bron===t.n,st=mam||g.mon>=t.cena,nr=q.ul?KU[u.ul.indexOf(t)].at(-1):q.z?KZ[u.zs.indexOf(t)]?.[3]:v.includes(t)?v.indexOf(t)+1:'';x.fillStyle=reka?'#2e7d4f':q===h?'#2f5474':'#1d364c';x.beginPath();x.roundRect(q.x,q.y,q.w,q.h,6);x.fill();
    x.save();x.globalAlpha=st?1:.45;x.save();x.beginPath();x.rect(q.x,q.y,58,q.h);x.clip();
    if(q.ul)rysujUlep(t.n,q.x+38,q.y+q.h/2);else if(!q.z){x.translate(q.x+22,q.y+13-o);x.scale(.66,.66);rysujBron(t.n,0)}else if(t.n==='aria'){x.translate(q.x+38,q.y+16-o);x.scale(.55,.55);rysujPsa({n:'',x:0,y:0,v:0,f:0,krok:0,obr:1,gryz:0})}else{x.translate(q.x+38,q.y+(t.n==='smok'||t.n==='sowa'?17:t.n==='jednorozec'?18:15)-o);x.scale(.55,.55);rysujZwierza({k:t.n,x:0,y:0,v:0,f:0,krok:0,obr:1,moc:0})}x.restore();
    if(nr)pisz(nr+'',q.x+5,q.y+18-o,12,'#ffd43b','left');const n=q.ul?ULEP[t.n].nz:q.z?ZOO[t.n].nz:t.nz;pisz(n.slice(0,14),q.x+60,q.y+(q.z||q.ul?12:18)-o,13,'#fff','left');if(q.z||q.ul){x.font='700 10.5px Nunito,sans-serif';x.textAlign='left';x.fillStyle='#bfe3f7';x.fillText(q.ul?ULEP[t.n].kr:KROTKO[t.n],q.x+60,q.y+23.5-o*1.5)}pisz(mam?(q.z?(biega(t.n)?'BIEGA':'WEŹ'):reka?'W RĘCE':'WEŹ'):t.cena+'',q.x+q.w-7,q.y+18-o,13,mam?'#7bed9f':'#ffd43b','right');x.restore()}
  pisz(g.info||(h&&h.ul?ULEP[h.t.n].nz+': '+ULEP[h.t.n].moc:h&&h.z?ZOO[h.t.n].nz+': '+MOCE[h.t.n]:h&&!h.t.mam&&g.mon<h.t.cena?'Brakuje '+(h.t.cena-g.mon)+' monet':'Gra czeka. Kliknij, żeby kupić.'),W/2,H-10,15,'#fff')}
function rysujUlep(k,X,Y){x.font='17px sans-serif';x.textAlign='center';x.fillStyle='#fff';x.fillText({zycie:'❤️',tarcza:'🛡️',sciany:'🧱',moc:'⚡',bomba:'💣',serce:'💖',szybkosc:'👟',naboje:'🔋',miejsce:'🐾'}[k],X,Y+6)}
// co może być w skrzynce; liczba na końcu mówi, jak często się trafia
function nagrody(){const p=g.p,L=[['+30 ŻYCIA','#7bed9f',()=>p.hp=Math.min(g.max,p.hp+30),3],['TURBO!','#70a1ff',()=>g.szy=Math.max(g.szy,8),2],['SUPER MOC x2','#ffd43b',()=>g.moc=Math.max(g.moc,7),2],['BOMBA!','#ff6b6b',()=>wybuch(p.x,p.y,170,60),2],['TARCZA!','#49c8ff',()=>g.tar=3,2],['MRÓZ!','#9be8ff',()=>{for(const b of g.bo){b.zim=4;iskry(b.x,b.y,'#9be8ff',6,90)}},2],['DESZCZ BOMB!','#ff8c2b',()=>{const ja=g;for(let i=0;i<5;i++)setTimeout(()=>{if(g!==ja||g.kon)return;const c=g.bo[Math.floor(R(0,g.bo.length))];wybuch(c?c.x:R(60,W-60),c?c.y:R(60,H-60),70,25)},i*220)},2]];
  if(u.sklep.length||u.zs.length||u.ul.length)L.push(['+40 MONET','#ffd43b',()=>g.mon+=40,3],['SKARB! +150 MONET','#ffd43b',()=>g.mon+=150,.7]);
  if(u.bk){L.push(['NIEWIDZIALNOŚĆ! 6 s','#b8b8ff',()=>{g.nie=6;tekst('NIEWIDZIALNY',p.x,p.y-40,'#b8b8ff',18)},1.5],['+8 ŚCIAN','#e0b070',()=>g.bud+=8,2],['NABOJE BEZ LIMITU!','#7dff9b',()=>nabojeBezLimitu(12),2],['SERCE! +10 DO ŻYCIA','#ff7eb6',()=>{g.max+=10;p.hp+=10},1]);
    
    }
  return L}
function losuj(L){let q=Math.random()*L.reduce((a,t)=>a+t[3],0);return L.find(t=>(q-=t[3])<0)||L[0]}
function nabojeBezLimitu(s){g.nab=Math.max(g.nab,s);for(const k in g.mag){g.mag[k].n=g.mag[k].max;g.mag[k].t=0}}
function otworz(s){const p=g.p;s.zb=1;const c=losuj(nagrody());c[2]();g.sz++;g.pkt+=50;tekst(c[0],s.x,s.y-20,c[1],24);iskry(s.x,s.y,c[1],20);ton(500,.25,'triangle',.08,1200)}
// pies: biega po całej mapie, przynosi skrzynki i atakuje boty; gdy jest spokój, sam zwiedza okolicę
function piesek(d,dt){const p=g.p,sk=g.sk.filter(s=>!s.zb).sort((a,b)=>dist(a,d)-dist(b,d))[0],b=g.bo.filter(b=>b.hp>0&&b.x>0&&b.x<W&&b.y>0&&b.y<H).sort((a,b)=>dist(a,d)-dist(b,d))[0];
  d.f+=dt;d.gr-=dt;d.hau-=dt;
  // głośne szczeknięcie: potwory w pobliżu uciekają i przez chwilę nie strzelają
  if(u.bk){d.szczek=(d.szczek??3)-dt;const L=g.bo.filter(b=>!b.boss&&b.hp>0&&dist(b,d)<150);if(d.szczek<=0&&L.length&&!g.kon){d.szczek=8;d.fala=1;for(const b of L){b.strach=2.5;b.cd=Math.max(b.cd,2.5)}tekst('HAU! HAU!',d.x,d.y-46,'#ffd43b',26);ton(520,.12,'sawtooth',.08,260);setTimeout(()=>ton(560,.16,'sawtooth',.08,240),170)}d.fala=Math.max(0,(d.fala||0)-dt*1.6)}
  if(!d.sp||g.t>d.do){d.sp={x:R(60,W-60),y:R(70,H-50)};d.do=g.t+R(3,6)}
  const cel=sk&&b?(dist(sk,d)<dist(b,d)?sk:b):sk||b||d.sp,q=dist(cel,d)||1;
  // rozpędza się i hamuje, a łapki liczą przebytą drogę, więc nie ślizga się po ziemi
  const chce=cel===d.sp?(q<12?0:60):cel===b&&q<b.r+14?0:Math.min(130,45+q),ax=(cel.x-d.x)/q*chce-d.vx,ay=(cel.y-d.y)/q*chce-d.vy,al=Math.hypot(ax,ay)||1,z=Math.min(1,320*dt/al);
  d.vx+=ax*z;d.vy+=ay*z;const px=d.x,py=d.y;d.x+=d.vx*dt;d.y+=d.vy*dt;odepchnij(d,13);const dr=Math.hypot(d.x-px,d.y-py);d.v+=(dr/(dt||1)-d.v)*Math.min(1,dt*10);d.krok+=dr*.15;
  if(Math.abs(d.vx)>12)d.str=Math.sign(d.vx);d.obr+=(d.str-d.obr)*Math.min(1,dt*9);d.gryz=Math.max(0,d.gryz-dt*4);
  if(cel===sk&&sk&&q<(g.mur.size?38:26)){tekst('HAU!',d.x,d.y-44,'#fff',18);otworz(sk)}
  else if(cel===b&&b&&q<b.r+18&&d.gr<=0){d.gr=.7;d.gryz=1;const a=Math.atan2(b.y-d.y,b.x-d.x);if(!b.boss){b.x+=Math.cos(a)*14;b.y+=Math.sin(a)*14}iskry(b.x,b.y,'#fff',5,100);if(d.hau<=0){d.hau=2;tekst('HAU!',d.x,d.y-40,'#fff',18);ton(420,.09,'sawtooth',.05,240)}rana(b,d.sila)}}
// każda broń ma swój kształt; lufa patrzy w prawo
function rysujBron(k,o){const P=(c,...q)=>{x.fillStyle=c;for(const[a,b,w,h]of q)x.fillRect(a+o,b,w,h)},kolor=BRONIE[k].c,T=performance.now()/12%360,[,,S,M]=malowanie==='tecza'?[0,0,`hsl(${T} 85% 50%)`,`hsl(${(T+70)%360} 95% 72%)`]:KOLORY[malowanie],D='#9a5b2c';x.lineCap='butt';
  if(k==='pistolet')P(S,[7,-4,17,6],[8,1,6,9]),P(M,[9,-3,13,2]),P(kolor,[22,-3,2,3]);
  else if(k==='shotgun')P(D,[0,-2,10,7]),P(S,[8,-5,28,4],[8,0,28,3],[9,-4,8,8]),P(D,[19,-1,10,6]),P(kolor,[34,-5,3,8]);
  else if(k==='laser')P('#e9f4fa',[4,-6,22,10],[7,3,6,8]),P(S,[24,-3,12,4]),P(kolor,[8,-4,3,6],[13,-4,3,6],[18,-4,3,6],[34,-5,4,8]);
  else if(k==='rakieta')P('#4f6b3a',[-6,-8,36,12]),P(S,[-9,-9,5,14],[28,-9,4,14],[8,3,5,8]),P(kolor,[31,-6,6,8],[36,-4,4,4]),P('#ffd43b',[8,-8,3,12]);
  else if(k==='karabin')P('#4f6b3a',[-4,-3,12,7]),P(S,[7,-5,20,8],[26,-3,13,3],[14,3,5,9],[8,3,4,6]),P(M,[11,-8,10,3]),P(kolor,[37,-3,3,3]);
  else if(k==='snajperka')P(D,[-6,-2,14,7]),P(S,[7,-3,18,6],[24,-2,26,3],[9,3,4,6]),P(M,[10,-9,15,4]),P('#4df3ff',[24,-9,3,4]),P(S,[48,-4,4,7]);
  else if(k==='minigun')P(S,[0,-8,16,16],[34,-8,4,16]),P(M,[15,-7,22,4],[15,-2,22,4],[15,3,22,4]),P(kolor,[3,-4,9,8]),P(S,[4,8,5,6]);
  else if(k==='miotacz')P('#d63031',[-5,-7,15,14]),P('#ffd43b',[-5,-2,15,4]),P(S,[9,-4,20,7],[12,3,4,7],[28,-6,5,11]),P(kolor,[33,-3,5,5]);
  else if(k==='piorun')P('#4b3f8f',[2,-6,18,11],[7,4,6,8]),P('#ffe066',[6,-3,8,5]),P(M,[20,-7,12,3],[20,3,12,3]),P(kolor,[31,-7,4,13],[24,-3,4,5]);
  else if(k==='mrozomiot')P('#dff6ff',[2,-7,20,13]),P('#3aa7d8',[5,-4,4,7],[11,-4,4,7]),P(S,[21,-4,10,7],[7,6,5,7]),P(kolor,[30,-7,4,13]);
  else if(k==='uzi')P(S,[6,-5,16,8],[21,-3,6,3],[9,3,5,13]),P(kolor,[8,-3,9,2]);
  else if(k==='rewolwer')P(D,[4,1,6,9]),P(M,[8,-4,20,4],[10,-5,8,8]),P(kolor,[26,-4,3,3]);
  else if(k==='gwiazdki'){for(const X of[12,20]){x.fillStyle=X<15?M:kolor;x.beginPath();for(let i=0;i<8;i++){const q=i*TAU/8,l=i%2?2.5:8;x.lineTo(X+o+Math.cos(q)*l,Math.sin(q)*l)}x.fill()}}
  else if(k==='kusza'){P(D,[0,-2,26,5],[6,3,5,7]);x.strokeStyle='#6f4520';x.lineWidth=4;x.beginPath();x.moveTo(17+o,-13);x.quadraticCurveTo(30+o,0,17+o,13);x.stroke();x.strokeStyle='#fff';x.lineWidth=1.5;x.beginPath();x.moveTo(17+o,-13);x.lineTo(9+o,0);x.lineTo(17+o,13);x.stroke()}
  else if(k==='pilka'){P(S,[4,-5,14,10],[17,-7,8,14]);x.fillStyle=kolor;x.beginPath();x.arc(28+o,0,7,0,TAU);x.fill()}
  else if(k==='bumerang'){x.strokeStyle=kolor;x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(12+o,-11);x.lineTo(23+o,0);x.lineTo(12+o,11);x.stroke()}
  else if(k==='plazma')P(S,[3,-6,18,12],[8,5,5,8]),P(kolor,[7,-3,10,6],[27,-5,4,10]),P(M,[20,-8,7,3],[20,5,7,3]);
  else if(k==='granatnik')P(D,[-2,-2,9,7]),P(S,[7,-3,10,7],[24,-6,11,12]),P('#4f6b3a',[12,-7,13,14]),P(kolor,[34,-4,3,8]);
  else if(k==='harpun')P(M,[0,-4,22,8]),P(D,[5,4,5,8]),P(kolor,[20,-1.5,24,3],[40,-5,3,10],[44,-2.5,6,5]);
  else if(k==='dzialo')P(S,[-6,-10,34,20],[27,-12,6,24]),P(M,[-2,-6,24,4]),P(kolor,[33,-7,3,14]);
  else{P(D,[-2,-2,10,6],[20,-4,9,6]);P(S,[7,-5,14,8],[28,-3,14,3],[38,-7,2,5],[9,3,4,7]);P(kolor,[9,-4,10,2],[41,-3,2,3]);x.strokeStyle=M;x.lineWidth=5;x.beginPath();x.moveTo(17+o,3);x.quadraticCurveTo(18+o,9,23+o,12);x.stroke()}}
// cyfry 1-9 i kółko myszki. Ze sklepem tylko kupione bronie, bez sklepu wszystkie
const plecak=()=>[...new Set(u.sklep.length?[g.pierwsza,...u.sklep.filter(t=>t.mam).map(t=>t.n)]:[g.pierwsza,...Object.keys(BRONIE)])];
function wezBron(n){if(g.kon||!n)return;u.bron=n;u.sila=n===g.pierwsza?g.silaP:0;tekst(BRONIE[n].nz||n,g.p.x,g.p.y-28,BRONIE[n].c,20);ton(400,.15,'triangle',.07,900)}
function zmienBron(kier=1){if(g.kon)return;const L=plecak();if(L.length<2){tekst('NAJPIERW KUP BROŃ',g.p.x,g.p.y-28,'#ff8a80');return}wezBron(L[(L.indexOf(u.bron)+kier+L.length)%L.length])}
// kupione bronie na dole ekranu, z numerem klawisza
function rysujPlecak(){const L=plecak();if(!u.sklep.length||L.length<2)return;const s=Math.min(48,Math.floor((W-16)/L.length)),x0=W/2-L.length*s/2;L.forEach((n,i)=>{const X=x0+i*s,w=s-3,a=n===u.bron;x.fillStyle=a?'#ffd43bcc':'#10202f88';x.beginPath();x.roundRect(X,H-50,w,30,6);x.fill();x.save();x.beginPath();x.rect(X,H-50,w,30);x.clip();x.translate(X+4,H-35);x.scale(.42,.42);rysujBron(n,0);x.restore();pisz(i<10?((i+1)%10)+'':'',X+3,H-41,9,'#fff','left');x.font='9px sans-serif';x.fillStyle=a?'#ffd43b':'#dfe9f2';x.textAlign='center';x.fillText((BRONIE[n]?.nz||n).slice(0,9),X+w/2,H-9);x.textAlign='left'})}
function rysujPsa(d){
  if(d.fala>0){x.strokeStyle='#ffd43b';x.lineWidth=4;for(const q of[0,.25]){const z=d.fala-q;if(z>0){x.globalAlpha=z;x.beginPath();x.arc(d.x,d.y,150*(1-z),0,TAU);x.stroke()}}x.globalAlpha=1}
  const v=d.v,ruch=Math.min(1,v/45),bieg=Math.min(1,Math.max(0,(v-75)/45)),og=Math.sin(d.f*(ruch>.3?11:7))*(.35+.25*ruch),skok=Math.abs(Math.sin(d.krok))*(1+2*bieg)*ruch,od=ruch<.2?Math.sin(d.f*4)*.5:0;
  x.save();x.translate(d.x,d.y);x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(0,17,23,5,0,0,TAU);x.fill();
  x.scale(Math.abs(d.obr)<.25?.25*Math.sign(d.obr||1):d.obr,1);x.lineCap=x.lineJoin='round';
  // łapa z kolanem: faza mówi, gdzie jest w kroku
  const lapa=(X,faza,kol,tyl)=>{const f=d.krok+faza,w=Math.sin(f)*(.55+.25*bieg)*ruch,zg=Math.max(0,Math.cos(f))*(.9+.3*bieg)*ruch,kx=X+Math.sin(w)*8,ky=4-skok+Math.cos(w)*7,l=w-zg,sx=kx+Math.sin(l)*7,sy=Math.min(16,ky+Math.cos(l)*7);
    x.strokeStyle=kol;x.lineWidth=tyl?6.5:5.5;x.beginPath();x.moveTo(X,3-skok);x.lineTo(kx,ky);x.stroke();x.lineWidth=4.2;x.beginPath();x.moveTo(kx,ky);x.lineTo(sx,sy);x.lineTo(sx+3,sy);x.stroke()};
  const pol=Math.PI,b2=bieg>.5?.7:pol;
  lapa(-12,b2,'#b87a28',true);lapa(11,bieg>.5?pol+.7:0,'#b87a28',false);
  x.save();x.translate(0,-skok+od);
  x.strokeStyle='#e0a03f';x.lineWidth=6;x.beginPath();x.moveTo(-17,-5);x.quadraticCurveTo(-27,-6,-31,-14+og*13);x.stroke();x.strokeStyle='#f3c877';x.lineWidth=3;x.beginPath();x.moveTo(-21,-4);x.quadraticCurveTo(-28,-3,-31,-10+og*13);x.stroke();
  x.fillStyle='#e6a947';x.beginPath();x.moveTo(-19,-5);x.quadraticCurveTo(-14,-12,0,-10);x.quadraticCurveTo(12,-13,18,-7);x.quadraticCurveTo(20,4,12,7);x.quadraticCurveTo(0,5,-9,6);x.quadraticCurveTo(-21,7,-19,-5);x.fill();
  x.fillStyle='#f6d08a';x.beginPath();x.moveTo(17,-5);x.quadraticCurveTo(20,6,11,9);x.lineTo(8,6);x.lineTo(5,8);x.lineTo(2,5);x.quadraticCurveTo(10,2,12,-6);x.fill();x.restore();
  lapa(-13,0,'#d99a3a',true);lapa(12,pol,'#e0a03f',false);
  x.save();x.translate(18+d.gryz*4,-13-skok*.7+od);x.rotate(Math.sin(d.krok*2)*.06*ruch+d.gryz*.25);
  x.strokeStyle='#e6a947';x.lineWidth=11;x.beginPath();x.moveTo(-5,8);x.lineTo(0,1);x.stroke();x.strokeStyle='#ff4757';x.lineWidth=3;x.beginPath();x.moveTo(-9,3);x.lineTo(2,9);x.stroke();
  x.fillStyle='#ff7e9b';x.beginPath();x.ellipse(9,6+Math.sin(d.f*9)*.8,2.3,4,.2,0,TAU);x.fill();
  x.fillStyle='#e6a947';x.beginPath();x.ellipse(1,-2,8.5,8,0,0,TAU);x.fill();x.fillStyle='#f6d08a';x.beginPath();x.ellipse(8.5,1.5,6.5,4.2,.12,0,TAU);x.fill();
  x.fillStyle='#2b1c10';x.beginPath();x.ellipse(14,-.6,2.4,1.9,0,0,TAU);x.fill();x.beginPath();x.arc(4.5,-3.6,1.6,0,TAU);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(5,-4.1,.55,0,TAU);x.fill();
  x.fillStyle='#bd7a28';x.beginPath();x.ellipse(-4,1+Math.abs(Math.sin(d.krok))*-1.5*bieg,3.8,7.5,.2+bieg*.35*Math.sin(d.krok*2),0,TAU);x.fill();x.restore();
  x.restore();pisz(d.n,d.x,d.y-29,12,'#ffe3a8')}
function boli(d){const p=g.p;if(p.nt>0||g.kon||g.nie>0)return;if(g.tar>0){g.tar--;p.nt=.6;tekst('TARCZA: '+g.tar,p.x,p.y-24,'#49c8ff');ton(700,.12,'triangle',.06,400);return}p.hp-=d;ton(180,.12,'square',.07,90);p.nt=.6;g.trz=7;g.cs=0;ton(140,.2,'sawtooth',.07,60);iskry(p.x,p.y,'#fff',8);tekst('-'+d,p.x,p.y-24,'#ff8a80')}
function krok(dt){
  if(g.otw||g.dol)return;const p=g.p,k=g.kl;if(g.fast>0)g.fast-=dt;g.t+=dt;if(g.t<1.2)return;
  let dx=(k.has('right')?1:0)-(k.has('left')?1:0),dy=(k.has('down')?1:0)-(k.has('up')?1:0);
  if(g.palec){dx=g.palec.x-p.x;dy=g.palec.y-p.y;if(Math.hypot(dx,dy)<8)dx=dy=0}
  const m=Math.hypot(dx,dy);p.id=m>0;if(m){const v=(g.szy>0?280:185)*(mam('krolik')?1.3:1)*(g.zamr>0?.5:1)*dt/m;p.x=Math.min(W-18,Math.max(18,p.x+dx*v));p.y=Math.min(H-18,Math.max(18,p.y+dy*v))}
  odepchnij(p,16);
  const cel=g.bo.filter(b=>b.hp>0).sort((a,b)=>dist(a,p)-dist(b,p))[0];
  if(g.mysz)p.a=Math.atan2(g.mysz.y-p.y,g.mysz.x-p.x);else if(g.dotyk&&cel)p.a=Math.atan2(cel.y-p.y,cel.x-p.x);else if(m)p.a=Math.atan2(dy,dx);
  for(const n of['cd','nt'])p[n]-=dt;p.od=Math.max(0,p.od-dt*8);if(u.bk&&!g.kon){for(const k in g.mag){const m=g.mag[k];if(m.t>0&&(m.t-=dt)<=0){m.t=0;m.n=m.max;if(k===u.bron)ton(500,.12,'square',.05,800)}}if((g.reg+=dt)>=2){g.reg-=2;if(p.hp>0&&p.hp<g.max)p.hp=Math.min(g.max,p.hp+2)}}g.moc-=dt;g.szy-=dt;g.nie=Math.max(0,(g.nie||0)-dt);g.nab-=dt;g.cz-=dt;
  if((k.has('fire')||g.klik||g.palec)&&!g.kon)strzel();
  // boty i boss
  g.sp-=dt;if(g.zost>0&&g.sp<=0&&g.bo.length<(u.bk?Math.min(12,5+Math.ceil(g.fala/2)):6)){nowyBot();g.zost--;g.sp=R(.35,.9)}
  if(!g.zost&&!g.bo.length&&u.boss&&!g.byl&&!g.czek){g.byl=true;g.nb++;const lv=u.bk?g.nb:1;{const B=nowyBoss(lv);if(u.bk&&(u.boss.auto||u.boss.n==='Szeryf')){u.boss.auto=1;u.boss.n=IMIONA[B.k]}g.bo.push(B)}tekst('BOSS: '+u.boss.n,W/2,H/2-40,'#ff7eb6',38);ton(90,.9,'sawtooth',.08,45)}
  for(const b of g.bo){b.f+=dt*6;b.hit-=dt;b.cd-=dt;let a=Math.atan2(p.y-b.y,p.x-b.x)+Math.sin(b.f*.4)*.5,mn=1;const d=dist(b,p),sw=swiat();if(sw)[a,mn]=ruch(b,a,d,dt);if(g.nie>0)a=b.f*.45;if(b.spir&&(g.nie>0||b.klej>0))b.spir=null;if(b.spir){b.spir.t-=dt;if(b.spir.t<=0){b.spir.t=.07;strzalWroga(b,b.spir.a,185);strzalWroga(b,b.spir.a+Math.PI,185);b.spir.a+=b.spir.k*.42;if(--b.spir.n<=0)b.spir=null}}
    if(b.szron>0){b.szron-=dt;b.szt-=dt;if(b.szt<=0){b.szt+=.5;rana(b,5);iskry(b.x,b.y,'#9be8ff',4,70)}}
    b.zim=Math.max(0,(b.zim||0)-dt);b.klej=Math.max(0,(b.klej||0)-dt);const v=(sw?b.v*mn:b.str&&d<170?0:b.v)*(b.zim>0?(b.boss?.6:.3):1)*(b.klej>0?0:1);b.x+=Math.cos(a)*v*dt;b.y+=Math.sin(a)*v*dt;
    if(b.bum&&d<b.r+17&&b.hp>0){b.hp=0;wybuch(b.x,b.y,55);}
    if(d<b.r+15&&!(b.klej>0)&&!(g.nie>0)){boli(Math.round(((b.boss?20:10)+(u.bk?5:0))*(b.sila||1)));b.x-=Math.cos(a)*(b.boss?0:30);b.y-=Math.sin(a)*(b.boss?0:30)}
    if(!b.lata)odepchnij(b,b.r,(b.boss?400:25)*dt);
    if(b.cd<=0&&(b.str||b.boss)&&!(g.nie>0)&&!(b.klej>0)){const vs=(u.bk?185:135)*1.12;
      if(b.boss){b.cd=Math.max(sw?.95:.65,(b.hp<b.mx/2?1.1:1.7)-(u.bk?.2:0)-(sw?.03:.07)*(b.lvl-1))*(sw?R(.8,1.5):1);atakBossa(b,vs)}
      else{b.cd=(sw?R(.9,2.7):R(1.4,2.2))*(u.bk?.55:1);const n=b.ile||1,q=Math.atan2(p.y-b.y,p.x-b.x)+(sw?R(-.16,.16):0)-(n-1)*.14;if(['obcy','glut'].includes(b.k)){for(let i=-1;i<=1;i++)strzalTyp(b,q+i*.15,vs*1.3,'laser2','#7dff9b')}else if(['zombie','plujka','pelzak'].includes(b.k)){for(let i=0;i<n;i++)strzalTyp(b,q+i*.3-.15*(n-1),vs*.7,'zgnila','#7bb33a')}else for(let i=0;i<n;i++)strzalWroga(b,q+i*.28,vs*(sw?R(.8,1.25):1))}}}
  for(let i=0;i<g.bo.length;i++)for(let j=i+1;j<g.bo.length;j++){const a=g.bo[i],b=g.bo[j],d=dist(a,b)||1,o=(a.r+b.r-d)/2;if(o>0){const q=(a.x-b.x)/d*o,w=(a.y-b.y)/d*o;a.x+=q;a.y+=w;b.x-=q;b.y-=w}}
  for(const s of g.po){if(s.b.odb){if((s.x<8&&s.vx<0)||(s.x>W-8&&s.vx>0)){s.vx*=-1;s.tr.clear()}if((s.y<8&&s.vy<0)||(s.y>H-8&&s.vy>0)){s.vy*=-1;s.tr.clear()}}if(s.b.kszt==='b'){const m=s.b.zy/2;if(s.z<m){if(!s.wr){s.wr=1;s.tr.clear()}const d=dist(s,p)||1;if(d<22){s.z=0;const q=u.bk&&g.mag.bumerang;if(q&&q.t<=0)q.n=Math.min(q.max,q.n+1)}else{s.vx=(p.x-s.x)/d*s.b.v;s.vy=(p.y-s.y)/d*s.b.v}}}s.x+=s.vx*dt;s.y+=s.vy*dt;s.z-=dt;if(s.b.skrz)for(const q of g.sk)if(!q.zb&&dist(q,s)<27)otworz(q);if(s.b.huk&&(s.z<=0||s.x<8||s.x>W-8||s.y<8||s.y>H-8)){s.z=0;wybuch(Math.min(W,Math.max(0,s.x)),Math.min(H,Math.max(0,s.y)),s.b.huk,s.b.dmg*.6)}for(const b of g.bo)if(s.z>0&&!s.tr.has(b)&&Math.hypot(b.x-s.x,b.y-s.y)<b.r+s.b.r+3){if(s.b.wyb){wybuch(s.x,s.y,s.b.wyb,s.b.dmg);s.z=0}else{if(s.b.mroz){b.zim=3;b.szron=3;b.szt??=.5}if(s.b.klej&&!b.boss){b.klej=2;iskry(b.x,b.y,'#7dff9b',6,70)}if(s.b.bly){let o=b;const byly=[b];for(let i=0;i<2;i++){const c=g.bo.filter(q=>q.hp>0&&!byly.includes(q)&&dist(q,o)<150).sort((p,q)=>dist(p,o)-dist(q,o))[0];if(!c)break;g.bly.push({a:{x:o.x,y:o.y},b:{x:c.x,y:c.y},z:1});rana(c,s.b.dmg);byly.push(c);o=c}}rana(b,s.b.dmg);if(s.b.pcha&&!b.boss){const q=Math.hypot(s.vx,s.vy)||1;b.x+=s.vx/q*s.b.pcha;b.y+=s.vy/q*s.b.pcha}iskry(s.x,s.y,s.b.c,4,110);if(s.b.prz)s.tr.add(b);else s.z=0}}}
  const zw=g.zoo.find(d=>d.k==='zolw');for(const s of g.wr){const w=zw&&dist(s,zw)<130?.5:1;s.x+=s.vx*dt*w;s.y+=s.vy*dt*w;s.z-=dt;const m=naMurze(s.x,s.y);if(m){uderz(m,10);s.z=0;iskry(s.x,s.y,'#ffd1d1',4,90)}else if(dist(s,p)<19){boli(u.bk?15:10);if(s.typ==='lod')g.zamr=2;s.z=0}if(s.z<=0&&s.typ==='ogien')(g.plam=g.plam||[]).push({x:s.x,y:s.y,t:3,k:0})}
  for(const l of g.lasery||[])l.t-=dt;g.lasery=(g.lasery||[]).filter(l=>l.t>0);
  g.plam=(g.plam||[]).filter(f=>f.t>0);for(const f of g.plam){f.t-=dt;f.k-=dt;if(f.k<=0&&dist(f,p)<24){f.k=.5;boli(3)}}
  if(g.zamr>0)g.zamr-=dt;
  for(const s of g.sk){s.f+=dt*3;if(dist(s,p)<(g.mur.size?40:30)){otworz(s)}}
  if(g.pies)piesek(g.pies,dt);for(const d of g.zoo)zwierz(d,dt);
  // strefa
  if(u.burza){g.st=Math.max(100,g.st-5*u.burza*dt);const d=Math.hypot(g.cx-g.sx,g.cy-g.sy);if(d<4){g.cx=R(150,W-150);g.cy=R(110,H-120)}else{const v=(8+3*u.burza)*dt/d;g.sx+=(g.cx-g.sx)*v;g.sy+=(g.cy-g.sy)*v}}else if(!u.bk)g.st=Math.max(130,g.st-5*dt);if(u.bk&&g.czek)g.st=Math.min(430,g.st+400*dt);
  if(Math.hypot(p.x-g.sx,(p.y-g.sy)*1.25)>g.st){p.hp-=9*dt;g.poza=1}else g.poza=0;
  if(g.nowe.length)g.bo.push(...g.nowe.splice(0));
  for(const n of['bo','po','wr'])g[n]=g[n].filter(e=>n==='bo'?e.hp>0:e.z>0&&e.x>-30&&e.x<W+30&&e.y>-30&&e.y<H+30);g.sk=g.sk.filter(s=>!s.zb);
  if(!g.kon&&p.hp<=0){g.kon='p';g.kz=1.6;iskry(p.x,p.y,'#fff',40,300);tekst(u.bk?'KONIEC GRY':'PRZEGRANA',W/2,H/2,'#ff6b6b',54);ton(300,.8,'sawtooth',.07,50)}
  if(!g.kon&&!g.zost&&!g.bo.length&&(!u.boss||g.byl)&&!g.czek&&g.fala<u.fale)nowaFala();
  if(!g.kon&&!g.zost&&!g.bo.length&&(!u.boss||g.byl)&&!g.czek&&g.fala>=u.fale){g.kon='w';g.kz=2.2;tekst('WYGRANA!',W/2,H/2,'#ffd43b',58);[0,120,240,380].forEach((t,i)=>setTimeout(()=>ton([523,659,784,1047][i],.25,'triangle',.09),t))}
  if(g.kon){if(g.kon==='w'&&Math.random()<.4)iskry(R(60,W-60),R(40,H-80),['#ffd43b','#ff7eb6','#4df3ff','#7bed9f'][Math.floor(R(0,4))],14);g.kz-=dt;if(g.kz<=0)koniec(g.kon==='w')}
}
function stworek(X,Y,r,skin,a,idzie,f){const[c,d]=SKINY[skin],k=idzie?Math.sin(f*14)*3:0;x.save();x.filter=FILTRY[(moje.str||{})[skin]||0]||'none';x.translate(X,Y);
  x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(0,r+3,r*.9,5,0,0,TAU);x.fill();
  x.fillStyle=d;x.fillRect(-9,r-4+k,7,7);x.fillRect(2,r-4-k,7,7);
  if(skin==='kot'){x.fillStyle=c;for(const s of[-1,1]){x.beginPath();x.moveTo(s*13,-6);x.lineTo(s*12,-24);x.lineTo(s*2,-14);x.fill()}}
  if(skin==='robot'){x.strokeStyle='#5d7185';x.lineWidth=3;x.beginPath();x.moveTo(0,-r);x.lineTo(0,-r-9);x.stroke();x.fillStyle='#ff4757';x.beginPath();x.arc(0,-r-10,4,0,TAU);x.fill()}
  if(skin==='kosmita'){x.strokeStyle=c;x.lineWidth=3;for(const s of[-1,1]){x.beginPath();x.moveTo(s*6,-12);x.lineTo(s*11,-24);x.stroke();x.fillStyle='#ffd43b';x.beginPath();x.arc(s*11,-25,3.5,0,TAU);x.fill()}}
  const tr=(kol,...q)=>{x.fillStyle=kol;x.beginPath();q.forEach((t,i)=>i?x.lineTo(...t):x.moveTo(...t));x.fill()},ko=(kol,X,Y,q,w=q)=>{x.fillStyle=kol;x.beginPath();x.ellipse(X,Y,q,w,0,0,TAU);x.fill()};
  if(skin==='panda')for(const s of[-1,1])ko(d,s*11,-13,6);
  if(skin==='lis')for(const s of[-1,1]){tr(c,[s*14,-5],[s*14,-26],[s*2,-14]);tr('#5a2b12',[s*13,-17],[s*14,-26],[s*8,-19])}
  if(skin==='cyber'){x.fillStyle=d;x.fillRect(-2,-r-7,4,8);x.fillRect(-r-3,-4,4,9);x.fillRect(r-1,-4,4,9)}
  if(skin==='smok'){for(const s of[-1,1]){tr('#b03a31',[s*12,2],[s*28,-10+k],[s*24,10+k]);tr(d,[s*5,-13],[s*11,-26],[s*13,-9])}}
  if(skin==='duch')for(const X of[-10,0,10])ko(c,X,r-1+k*.6,6,5);
  if(skin==='astronauta'){x.fillStyle='#9fb4c7';x.fillRect(-r-5,-6,2*r+10,16)}
  x.fillStyle=c;x.beginPath();x.roundRect(-r,-r,2*r,2*r,skin==='robot'||skin==='rycerz'?6:r*.85);x.fill();x.fillStyle='rgba(255,255,255,.18)';x.beginPath();x.ellipse(-4,-r*.55,r*.55,r*.28,-.3,0,TAU);x.fill();
  if(skin==='ninja'){x.fillStyle='#f6d7b8';x.fillRect(-r+3,-7,2*r-6,10);x.fillStyle=d;x.fillRect(-r,-12,2*r,5);x.fillRect(-r-7,-12+k,8,4)}
  if(skin==='panda')for(const s of[-6,6])ko(d,s,-2,7,7.5);
  if(skin==='astronauta'){x.fillStyle='#2b4a6b';x.beginPath();x.roundRect(-12,-10,24,16,8);x.fill();x.fillStyle=d;x.fillRect(-4,9,8,4)}
  if(skin==='zombie'){tr('#3f5a2a',[-14,-9],[-11,-19],[-5,-14],[0,-20],[5,-14],[11,-19],[14,-9]);x.fillStyle='#3a1520';x.fillRect(-6,6,12,3);x.fillStyle='#fff';x.fillRect(-3,6,2,2)}
  if(skin==='zloty'){tr('#fff0a0',[-11,-13],[-13,-25],[-5,-19],[0,-27],[5,-19],[13,-25],[11,-13]);x.fillStyle=d;x.fillRect(-11,-14,22,3)}
  if(skin==='smok'){ko('#ffb3a8',0,7,8,5);ko('#7a1f18',-3,7,1.3);ko('#7a1f18',3,7,1.3)}
  if(skin==='duch')ko('#5b6f9c',0,8,3,4);
  if(skin==='lis'){ko(d,0,8,10,6);ko('#22303f',0,4,2.5,2)}
  if(skin==='szkielet'){for(const s of[-6,6])ko(d,s,-2,6.5,7);tr(d,[-2,7],[0,3],[2,7]);x.fillStyle=d;x.fillRect(-7,9,14,1.5);for(const X of[-5,-1,3])x.fillRect(X,8,1.5,5)}
  if(skin==='cyber'){x.fillStyle=d;x.fillRect(-13,-8,26,2);x.fillRect(-13,3,26,2);x.fillRect(-5,9,10,2)}
  if(skin==='galaktyka'){for(const[X,Y,q]of[[-10,-9,1.5],[4,-12,2],[11,-6,1.2],[-9,7,1.8],[8,9,1.5],[-1,11,1.1]])ko(X%2?'#fff':'#ffe066',X,Y,q);x.strokeStyle=d;x.lineWidth=2.5;x.beginPath();x.ellipse(0,2,r+6,5,-.35,0,TAU);x.stroke()}
  const ex=Math.cos(a)*3,ey=Math.sin(a)*2-2;for(const s of[-6,6]){if(skin!=='ninja'){x.fillStyle='#fff';x.beginPath();x.arc(s,-2,5,0,TAU);x.fill()}x.fillStyle='#10202f';x.beginPath();x.arc(s+ex,ey,2.6,0,TAU);x.fill()}
  if(skin==='pirat'){x.fillStyle=d;x.beginPath();x.arc(0,-6,r,Math.PI,0);x.fill();ko(d,-r-2,-5+k*.5,4,3);for(const[X,Y]of[[-7,-13],[1,-16],[8,-11]])ko('#fff',X,Y,1.8);x.strokeStyle='#10202f';x.lineWidth=2;x.beginPath();x.moveTo(-r,-6);x.lineTo(r,-1);x.stroke();ko('#10202f',6,-2,5.5)}
  if(skin==='rycerz'){x.fillStyle=d;x.fillRect(-r,-9,2*r,3);x.fillRect(-r,3,2*r,3);x.fillRect(-1.5,-9,3,22);tr('#e8413c',[-3,-r],[0,-r-14],[10,-r-9],[3,-r])}
  if(SKINY[skin]?.[2]){x.fillStyle=SKINY[skin][2];for(let q=0;q<6;q++){x.beginPath();x.arc(Math.cos(q*2.1)*r*.5,Math.sin(q*2.7+.4)*r*.35-r*.1,r*.16,0,TAU);x.fill()}x.fillStyle='#10202f';x.beginPath();x.arc(-r*.35,-r*.15,r*.14,0,TAU);x.arc(r*.35,-r*.15,r*.14,0,TAU);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(-r*.3,-r*.2,r*.05,0,TAU);x.arc(r*.4,-r*.2,r*.05,0,TAU);x.fill();x.fillStyle='rgba(255,255,255,.4)';x.beginPath();x.ellipse(0,-r*.55,r*.55,r*.2,0,0,TAU);x.fill();x.strokeStyle='#10202f';x.lineWidth=2;x.beginPath();x.arc(0,0,r,0,TAU);x.stroke()}
  x.restore()}
// wygląd potworów: wszystko liczone od promienia r, więc boss to ten sam potwór, tylko większy i w koronie
const POTWORY={
  maluch(r,o){o.kw('#ffb02e',-r,-r,2*r,2*r,r*.5);o.nogi('#3b3b4f');o.oczy(0,-r*.1,r*.45,r*.34);o.el('#2d1020',0,r*.5,r*.3,r*.18)},
  pancernik(r,o){o.nogi('#2b2f3a');o.kw('#7d8b99',-r,-r,2*r,2*r,r*.3);o.kw('#556270',-r,-r,2*r,r*.5,r*.25);o.kw('#10202f',-r*.75,-r*.3,1.5*r,r*.42,r*.15);o.el('#ff4757',-r*.35,-r*.09,r*.13,r*.13);o.el('#ff4757',r*.35,-r*.09,r*.13,r*.13);for(const X of[-.75,.75])o.el('#c9d3dc',X*r,r*.65,r*.11,r*.11)},
  zombie(r,o){const m=Math.sin(o.f)*r*.12;o.nogi('#3d4a63');o.kw('#5b7fa6',-r*.85,r*.1,r*1.7,r*.8,r*.2);o.kw('#7fae5c',-r*1.5,r*.05+m,r*.75,r*.32,r*.15);o.kw('#7fae5c',r*.75,r*.05-m,r*.75,r*.32,r*.15);o.kw('#8fc268',-r*.8,-r*1.05,r*1.6,r*1.3,r*.45);o.tr('#3f5a2a',[-r*.8,-r*.75],[-r*.6,-r*1.25],[-r*.2,-r*.95],[r*.15,-r*1.3],[r*.45,-r*.95],[r*.8,-r*.75]);o.el('#fff',-r*.35,-r*.4,r*.27,r*.27);o.el('#fff',r*.38,-r*.4,r*.2,r*.2);o.el('#c0392b',-r*.33,-r*.36,r*.11,r*.11);o.el('#c0392b',r*.38,-r*.38,r*.09,r*.09);o.kw('#3a1520',-r*.4,-r*.05,r*.8,r*.18,2);o.kw('#fff',-r*.2,-r*.05,r*.14,r*.12,1)},
  plujka(r,o){o.nogi('#3d4a63');o.kw('#6aa35a',-r,-r,2*r,2*r,r*.8);o.oczy(0,-r*.4,r*.4,r*.24);o.el('#3a1520',0,r*.25,r*.45,r*.38);o.el('#b6f05a',0,r*.4,r*.28,r*.2);o.el('#b6f05a',r*.2,r*.8+Math.abs(Math.sin(o.f))*r*.2,r*.1,r*.17)},
  pelzak(r,o){for(let i=3;i>=0;i--)o.el(i%2?'#8fc268':'#6d9b4b',-i*r*.55+r*.6,r*.2+Math.sin(o.f*1.6+i)*r*.2,r*.62,r*.55);o.oczy(r*.75,-r*.05,r*.22,r*.2)},
  grubas(r,o){o.nogi('#3d4a63');o.el('#8fae6a',0,0,r*1.08,r);o.el('#b7cf93',0,r*.3,r*.7,r*.6);o.li('#5a2030',r*.07,[-r*.45,r*.2],[r*.45,r*.4]);for(const X of[-.3,0,.3])o.li('#5a2030',r*.05,[X*r,r*(.12+X*.2)],[X*r-r*.03,r*(.45+X*.2)]);o.el('#fff',-r*.32,-r*.45,r*.18,r*.18);o.el('#fff',r*.32,-r*.45,r*.24,r*.24);o.el('#2d1020',-r*.32,-r*.42,r*.08,r*.08);o.el('#2d1020',r*.32,-r*.42,r*.1,r*.1);o.kw('#3a1520',-r*.3,-r*.18,r*.6,r*.14,2)},
  balwan(r,o){o.el('#dcebf5',0,r*.45,r*.95,r*.75);o.el('#fff',0,-r*.45,r*.72,r*.68);o.kw('#22303f',-r*.55,-r*1.2,r*1.1,r*.2,2);o.kw('#22303f',-r*.36,-r*1.7,r*.72,r*.55,2);o.li('#8a5a2b',r*.12,[-r*.8,r*.25],[-r*1.4,-r*.1+Math.sin(o.f)*r*.2]);o.li('#8a5a2b',r*.12,[r*.8,r*.25],[r*1.4,-r*.1-Math.sin(o.f)*r*.2]);o.zle(0,-r*.5,r*.3,r*.13);o.tr('#ff8c2b',[-r*.05,-r*.38],[r*.6,-r*.25],[-r*.05,-r*.18]);for(const Y of[.2,.55])o.el('#22303f',0,Y*r,r*.09,r*.09)},
  pajak(r,o){for(const S of[-1,1])for(let i=0;i<4;i++){const q=Math.sin(o.f*2+i*1.7)*r*.25;o.li('#3b6f9c',r*.16,[S*r*.4,(i-1.5)*r*.25],[S*r*1.15,(i-1.5)*r*.45-r*.35],[S*r*1.5,(i-1.5)*r*.55+r*.45+q])}o.el('#5d9fd0',0,r*.1,r*.85,r*.75);o.el('#bfe3f7',-r*.2,-r*.2,r*.3,r*.2);for(const[X,Y,q]of[[-.35,.1,.17],[.35,.1,.17],[-.12,.3,.1],[.12,.3,.1]])o.el('#ff4757',X*r,Y*r,q*r,q*r)},
  yeti(r,o){o.nogi('#8fb8cf');for(const S of[-1,1])o.el('#d3e6f0',S*r*1.05,r*.25+Math.sin(o.f)*S*r*.12,r*.3,r*.6);o.kw('#eef7fc',-r,-r,2*r,2*r,r*.7);for(let i=-3;i<4;i++)o.tr('#eef7fc',[i*r*.27-r*.17,r*.75],[i*r*.27,r*1.12],[i*r*.27+r*.17,r*.75]);for(const S of[-1,1])o.tr('#7a8ea0',[S*r*.45,-r*.85],[S*r*.95,-r*1.4],[S*r*.8,-r*.65]);o.kw('#6fa3c4',-r*.62,-r*.6,r*1.24,r*.95,r*.35);o.zle(0,-r*.25,r*.3,r*.15);o.kw('#22303f',-r*.35,r*.02,r*.7,r*.22,2);for(const X of[-.25,.15])o.tr('#fff',[X*r,r*.02],[X*r+r*.05,r*.18],[X*r+r*.1,r*.02])},
  obcy(r,o){o.nogi('#3a8f4d');o.kw('#8e5bd0',-r*.55,r*.05,r*1.1,r*.85,r*.25);o.el('#6fdc7e',0,-r*.35,r*.9,r*.78);o.el('#10202f',-r*.38,-r*.3,r*.2,r*.32,.45);o.el('#10202f',r*.38,-r*.3,r*.2,r*.32,-.45);o.el('#fff',-r*.34,-r*.42,r*.06,r*.08);o.el('#fff',r*.42,-r*.42,r*.06,r*.08);o.li('#1f5a2c',r*.08,[-r*.15,r*.17],[r*.15,r*.17])},
  spodek(r,o){const m=Math.sin(o.f)*r*.15;o.el('#aef7ff',0,-r*.35+m,r*.6,r*.6);o.el('#6fdc7e',0,-r*.35+m,r*.3,r*.33);o.el('#10202f',-r*.11,-r*.38+m,r*.07,r*.1);o.el('#10202f',r*.11,-r*.38+m,r*.07,r*.1);o.el('#5b6b7c',0,r*.12+m,r*1.4,r*.42);o.el('#aab8c6',0,r*.02+m,r*1.4,r*.34);for(let i=-2;i<3;i++)o.el((i+Math.floor(o.f))%2?'#ffd43b':'#ff4fd8',i*r*.48,r*.12+m,r*.11,r*.11)},
  glut(r,o){const q=Math.sin(o.f*1.5)*r*.15;o.el('#c85be0',0,r*.2-q/2,r+q,r*.85-q);o.el('#eab4f5',-r*.3,-r*.2,r*.22,r*.14);o.el('#fff',0,0,r*.38,r*.38);o.el('#10202f',r*.05,r*.03,r*.18,r*.18)},
  mozg(r,o){o.kw('#4b5a6b',-r*.8,r*.45,r*1.6,r*.55,r*.15);o.el('#ff9ec4',0,-r*.1,r*.95,r*.82);for(const[X,Y]of[[-.5,-.5],[0,-.62],[.5,-.5],[-.62,-.05],[.62,-.05]])o.el('#ffb9d5',X*r,Y*r,r*.3,r*.25);o.li('#d6618f',r*.08,[0,-r*.88],[r*.06,-r*.55],[-r*.05,-r*.3]);o.zle(0,r*.05,r*.36,r*.2);for(const X of[-.5,0,.5])o.el('#7dff9b',X*r,r*.72,r*.1,r*.1)},
  diabel(r,o){o.li('#a3231d',r*.14,[r*.7,r*.5],[r*1.3,r*.6],[r*1.4,r*.05+Math.sin(o.f)*r*.2]);o.nogi('#5a1512');for(const S of[-1,1])o.tr('#ffe0a3',[S*r*.35,-r*.8],[S*r*.95,-r*1.5],[S*r*.85,-r*.6]);o.kw('#d63a2f',-r,-r,2*r,2*r,r*.6);o.zle(0,-r*.15,r*.4,r*.24);o.tr('#3a0d0d',[-r*.5,r*.3],[r*.5,r*.3],[0,r*.7]);for(const X of[-.3,.18])o.tr('#fff',[X*r,r*.3],[X*r+r*.06,r*.46],[X*r+r*.12,r*.3])},
  ognik(r,o){const q=Math.sin(o.f*2.4)*r*.2;o.tr('#ff5a1f',[-r,r*.2],[-r*.7,-r*.8+q],[-r*.3,-r*.4],[0,-r*1.6-q],[r*.35,-r*.4],[r*.75,-r*.9-q],[r,r*.2]);o.el('#ff5a1f',0,r*.2,r,r*.8);o.el('#ffd43b',0,r*.35,r*.65,r*.55);o.zle(0,r*.15,r*.32,r*.17)},
  golem(r,o){o.nogi('#2b2022');for(const S of[-1,1])o.kw('#4d3d40',S*r*1.1-r*.28,-r*.25+Math.sin(o.f)*S*r*.1,r*.56,r*.95,r*.18);o.kw('#5c4a4d',-r*.9,-r*.95,r*1.8,r*1.85,r*.25);o.li('#ff7a2b',r*.1,[-r*.7,-r*.75],[-r*.3,-r*.5],[-r*.45,-r*.2]);o.li('#ff7a2b',r*.1,[r*.75,r*.1],[r*.3,r*.3],[r*.45,r*.75]);o.li('#ffb142',r*.1,[-r*.6,r*.7],[-r*.2,r*.4]);o.zle(0,-r*.2,r*.38,r*.2,'#ffb142')}};
function rysujPotwora(b){const r=b.r,f=b.f;x.save();x.translate(b.x,b.y);x.lineJoin=x.lineCap='round';
  const o={f,el:(c,X,Y,a,q,k=0)=>{x.fillStyle=c;x.beginPath();x.ellipse(X,Y,Math.abs(a),Math.abs(q),k,0,TAU);x.fill()},kw:(c,X,Y,w,h,k)=>{x.fillStyle=c;x.beginPath();x.roundRect(X,Y,w,h,k);x.fill()},tr:(c,...q)=>{x.fillStyle=c;x.beginPath();q.forEach((t,i)=>i?x.lineTo(...t):x.moveTo(...t));x.closePath();x.fill()},li:(c,w,...q)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();q.forEach((t,i)=>i?x.lineTo(...t):x.moveTo(...t));x.stroke()},
    nogi:c=>{x.fillStyle=c;x.fillRect(-r*.7,r*.65+Math.sin(f*2)*r*.13,r*.5,r*.42);x.fillRect(r*.2,r*.65-Math.sin(f*2)*r*.13,r*.5,r*.42)},oczy:(X,Y,d,q)=>{for(const S of[-1,1]){o.el('#fff',X+S*d,Y,q,q);o.el('#2d1020',X+S*d,Y+q*.15,q*.5,q*.5)}},
    zle:(X,Y,d,q,c='#ffef9f')=>{for(const S of[-1,1]){o.el(c,X+S*d,Y,q,q);o.el('#2d1020',X+S*d,Y+q*.15,q*.45,q*.45);o.li('#2d1020',q*.45,[X+S*(d+q*1.1),Y-q*1.35],[X+S*(d-q*.9),Y-q*.6])}}};
  o.el('rgba(0,0,0,.25)',0,b.lata?r*1.5:r+3,r*.9,r*.28);POTWORY[b.k](r,o);
  if(b.boss){const Y=-r*({yeti:.95,golem:.9,balwan:1.65,zombie:1,pancernik:.95,spodek:.85,diabel:.95}[b.k]||.85);o.tr('#ffd43b',[-r*.5,Y],[-r*.6,Y-r*.5],[-r*.25,Y-r*.22],[0,Y-r*.6],[r*.25,Y-r*.22],[r*.6,Y-r*.5],[r*.5,Y])}
  if(b.hit>0||b.zim>0){x.globalAlpha=b.hit>0?.5:.38;o.el(b.hit>0?'#fff':'#49c8ff',0,0,r*1.05,r*1.05);x.globalAlpha=1}
  if(b.hp<b.mx&&!b.boss){x.fillStyle='#0006';x.fillRect(-r,-r-13,2*r,4);x.fillStyle='#7bed9f';x.fillRect(-r,-r-13,2*r*Math.max(0,b.hp/b.mx),4)}x.restore()}
function bot(b){if(b.k)return rysujPotwora(b);x.save();x.translate(b.x,b.y);const r=b.r,c=b.hit>0?(b.boss?'#c58be0':'#fff'):b.zim>0?'#7fd6f5':b.boss?['#8e44ad','#c0392b','#16798a','#b8860b','#2c3e50'][((b.lvl||1)-1)%5]:b.str?'#ff793f':'#e8413c';
  x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(0,r+3,r*.9,r*.3,0,0,TAU);x.fill();x.fillStyle='#3b3b4f';x.fillRect(-r*.8,r*.65+Math.sin(b.f*2)*2,r*.55,r*.45);x.fillRect(r*.25,r*.65-Math.sin(b.f*2)*2,r*.55,r*.45);
  if(b.boss){x.fillStyle='#ffd43b';x.beginPath();x.moveTo(-24,-r+4);x.lineTo(-28,-r-20);x.lineTo(-11,-r-7);x.lineTo(0,-r-25);x.lineTo(11,-r-7);x.lineTo(28,-r-20);x.lineTo(24,-r+4);x.fill()}
  x.fillStyle=c;x.beginPath();x.roundRect(-r,-r,2*r,2*r,r*.4);x.fill();x.fillStyle='rgba(0,0,0,.2)';x.fillRect(-r,r*.45,2*r,r*.25);
  const e=r*.42;x.fillStyle='#ffef9f';x.beginPath();x.arc(-e,-r*.1,r*.26,0,TAU);x.arc(e,-r*.1,r*.26,0,TAU);x.fill();x.fillStyle='#2d1020';x.beginPath();x.arc(-e+1,-r*.05,r*.12,0,TAU);x.arc(e-1,-r*.05,r*.12,0,TAU);x.fill();
  x.strokeStyle='#2d1020';x.lineWidth=r*.15;x.beginPath();x.moveTo(-r*.8,-r*.6);x.lineTo(-r*.15,-r*.3);x.moveTo(r*.8,-r*.6);x.lineTo(r*.15,-r*.3);x.stroke();
  if(b.hp<b.mx&&!b.boss){x.fillStyle='#0006';x.fillRect(-r,-r-9,2*r,4);x.fillStyle='#7bed9f';x.fillRect(-r,-r-9,2*r*Math.max(0,b.hp/b.mx),4)}x.restore()}
function pisz(t,X,Y,s,c,al='center'){x.font=`800 ${s}px "Baloo 2",Nunito,sans-serif`;x.textAlign=al;x.lineWidth=s/6;x.strokeStyle='#10202f';x.lineJoin='round';x.strokeText(t,X,Y);x.fillStyle=c;x.fillText(t,X,Y)}
function rysuj(dt){
  const[m1,m2]=MAPY[u.mapa],p=g.p;x.save();{const gr=x.createLinearGradient(0,0,W*.4,H);gr.addColorStop(0,m1);gr.addColorStop(1,m2);x.fillStyle=gr;x.fillRect(0,0,W,H)}for(let i=0;i<140;i++){const a=Math.sin(i*12.9898)*43758.5453,b=Math.sin(i*78.233)*12345.679;x.fillStyle=(i%3?'rgba(0,0,0,.05)':'rgba(255,255,255,.05)');x.fillRect(((a%1)+1)%1*W,((b%1)+1)%1*H,6+(i%5)*3,3)}for(const q of g.krz||[]){x.fillStyle='#1b5e20';x.beginPath();x.arc(q.x,q.y,q.r,0,TAU);x.arc(q.x+q.r*.8,q.y+q.r*.2,q.r*.8,0,TAU);x.fill();x.fillStyle='#43a047';x.beginPath();x.arc(q.x-q.r*.3,q.y-q.r*.3,q.r*.45,0,TAU);x.fill()}
  g.trz=Math.max(0,g.trz-dt*30);if(!spokoj)x.translate(R(-1,1)*g.trz,R(-1,1)*g.trz);
  x.fillStyle=m2;x.globalAlpha=.3;for(const q of g.plamy||[]){x.beginPath();x.ellipse(q.x,q.y,q.r*1.4,q.r*.8,q.r,0,TAU);x.fill()}x.globalAlpha=1;
  for(const d of g.de){x.save();x.translate(d.x,d.y);
    if(u.mapa==='las'||u.mapa==='snieg'){x.fillStyle='#795548';x.fillRect(-4,4,8,14);x.fillStyle=u.mapa==='las'?'#1b7a35':'#4c8c8a';for(const q of[0,-13]){x.beginPath();x.moveTo(-18-q*.3,8+q);x.lineTo(0,-20+q);x.lineTo(18+q*.3,8+q);x.fill()}if(u.mapa==='snieg'){x.fillStyle='#fff';x.beginPath();x.moveTo(-7,-22);x.lineTo(0,-33);x.lineTo(7,-22);x.fill()}}
    else if(u.mapa==='pustynia'){x.strokeStyle='#3d8b4f';x.lineWidth=9;x.lineCap='round';x.beginPath();x.moveTo(0,16);x.lineTo(0,-18);x.moveTo(0,4);x.lineTo(-13,2);x.lineTo(-13,-8);x.moveTo(0,-2);x.lineTo(12,-4);x.lineTo(12,-13);x.stroke()}
    else if(u.mapa==='lawa'){x.fillStyle='#2b1715';x.beginPath();x.moveTo(-18,16);x.lineTo(-7,-12);x.lineTo(7,-12);x.lineTo(18,16);x.fill();x.fillStyle='#ff7a2b';x.beginPath();x.ellipse(0,-12,7,3,0,0,TAU);x.fill();x.fillRect(-3,-11,3,13);x.fillRect(2,-11,2,8)}
    else{x.strokeStyle=d.x%2>1?'#ff4fd8':'#4df3ff';x.lineWidth=3;x.strokeRect(-12,-12,24,24);x.strokeRect(-6,-6,12,12)}x.restore()}
  // strefa: wszystko poza owalem jest fioletowe
  x.fillStyle=g.poza?'rgba(190,40,220,.42)':'rgba(120,40,200,.3)';x.beginPath();x.rect(-20,-20,W+40,H+40);x.ellipse(g.sx,g.sy,g.st,g.st/1.25,0,0,TAU,true);x.fill('evenodd');x.strokeStyle='#e7b3ff';x.lineWidth=3;x.beginPath();x.ellipse(g.sx,g.sy,g.st,g.st/1.25,0,0,TAU);x.stroke();
  for(const m of g.mur.values()){const M=MATERIALY[m.mat],X=m.x*K,Y=m.y*K;m.hit-=dt;x.fillStyle='rgba(0,0,0,.25)';x.fillRect(X+3,Y+6,K,K);x.fillStyle=M.d;x.fillRect(X,Y,K,K);x.fillStyle=m.hit>0?'#fff':M.c;
    if(m.mat==='cegla')for(let i=0;i<3;i++){const o=i%2?0:9;x.fillRect(X+2,Y+2+i*13,(i%2?17:9),10);x.fillRect(X+21-o+(o?2:0),Y+2+i*13,(i%2?17:24),10)}
    else if(m.mat==='metal'){x.fillRect(X+2,Y+2,K-4,K-4);x.fillStyle=M.d;for(const i of[6,30])for(const j of[6,30])x.fillRect(X+i,Y+j,4,4)}
    else for(let i=0;i<3;i++)x.fillRect(X+2,Y+2+i*13,K-4,10);
    if(m.hp<MATERIALY[m.mat].hp){x.fillStyle='#0006';x.fillRect(X+5,Y+17,30,5);x.fillStyle='#7bed9f';x.fillRect(X+5,Y+17,30*m.hp/M.hp,5)}}
  for(const s of g.sk){const o=Math.sin(s.f)*3;x.save();x.translate(s.x,s.y+o);x.fillStyle='rgba(255,212,59,.35)';x.beginPath();x.arc(0,0,24+o,0,TAU);x.fill();x.fillStyle='#c98a2b';x.fillRect(-14,-10,28,21);x.fillStyle='#8a5a16';x.fillRect(-14,-2,28,4);x.fillStyle='#ffd43b';x.fillRect(-4,-5,8,10);x.restore()}
  if(g.pies)rysujPsa(g.pies);
  for(const d of g.zoo)if(d.k!=='sowa'&&d.k!=='smok')rysujZwierza(d);
  {const z=g.zoo.find(d=>d.k==='zolw');if(z){x.fillStyle='rgba(123,237,159,.1)';x.strokeStyle='rgba(123,237,159,.4)';x.lineWidth=2;x.beginPath();x.arc(z.x,z.y,130,0,TAU);x.fill();x.stroke()}if(g.tar>0){x.strokeStyle='#49c8ff';x.lineWidth=2+g.tar;x.beginPath();x.arc(g.p.x,g.p.y,27,0,TAU);x.stroke()}}
  for(const b of g.bo)bot(b);
  for(const d of g.zoo)if(d.k==='sowa'||d.k==='smok')rysujZwierza(d);
  if(g.nie>0&&!g.kon){x.fillStyle='#38e070';x.beginPath();x.moveTo(p.x,p.y-30);x.lineTo(p.x-10,p.y-46);x.lineTo(p.x+10,p.y-46);x.fill();x.font='bold 11px sans-serif';x.textAlign='center';x.fillText('TU JESTEŚ',p.x,p.y-50)}
  if(g.kon!=='p'&&!(g.nie>0)&&!(p.nt>0&&Math.floor(p.nt*14)%2)){if(g.moc>0){x.strokeStyle='#ffd43b';x.lineWidth=3;x.beginPath();x.arc(p.x,p.y,25,0,TAU);x.stroke()}stworek(p.x,p.y,16,u.skin,p.a,p.id,g.t);
    x.save();x.translate(p.x,p.y+4);x.rotate(p.a);if(Math.abs(p.a)>Math.PI/2)x.scale(1,-1);rysujBron(u.bron,-p.od*5);x.restore();if(u.gracz)pisz(u.gracz,Math.min(W-40,Math.max(40,p.x)),p.y-28,13,'#fff')}
  for(const d of g.dziury||[]){d.t-=dt;for(const b of g.bo){if(!(b.hp>0))continue;const dx=d.x-b.x,dy=d.y-b.y,dd=Math.hypot(dx,dy);if(!b.boss&&dd<90&&dd>0)b.x+=dx/dd*Math.min(dd,160*dt);if(b.dzU!==d&&dd<(b.boss?60:22)){b.dzU=d;b.hp-=Math.max(1,Math.ceil((b.mx||b.hp)*(b.boss?.25:.4)));wybuch(b.x,b.y,30)}}x.save();x.translate(d.x,d.y);x.fillStyle='#05020a';x.beginPath();x.arc(0,0,18+Math.sin(d.t*9)*2,0,TAU);x.fill();x.strokeStyle='#b9a4ff';x.lineWidth=3;x.beginPath();x.arc(0,0,36+Math.sin(d.t*5)*3,0,TAU);x.stroke();x.restore()}
  g.dziury=(g.dziury||[]).filter(d=>d.t>0);
  for(const k of g.kly||[]){k.t-=dt;if(k.t<=0){if(!k.done){k.done=1;wybuch(k.x,k.y,26,k.b)}k.z-=dt*1.1;x.save();x.globalAlpha=Math.max(0,Math.min(1,k.z*1.5));x.translate(k.x,k.y);x.lineJoin='round';x.lineWidth=2.5;x.strokeStyle='#1d2a33';for(const q of[-12,0,12]){const h=-46*Math.min(1,(1-k.z)*5+.2);x.fillStyle='#b7d98a';x.beginPath();x.moveTo(q-8,9);x.lineTo(q,h);x.lineTo(q+8,9);x.closePath();x.fill();x.stroke()}x.fillStyle='#2b3a46';x.beginPath();x.ellipse(0,9,30,6,0,0,TAU);x.fill();x.restore()}}
  g.kly=(g.kly||[]).filter(k=>k.z>0);
  for(const s of g.po){x.strokeStyle=x.fillStyle=s.b.c;if(s.b.lin){x.lineWidth=4;x.beginPath();x.moveTo(s.x,s.y);x.lineTo(s.x-s.vx*.03,s.y-s.vy*.03);x.stroke()}else if(s.b.kszt){x.save();x.translate(s.x,s.y);x.rotate(g.t*18);if(s.b.kszt==='g'){x.beginPath();for(let i=0;i<8;i++){const q=i*TAU/8,l=i%2?2.5:8;x.lineTo(Math.cos(q)*l,Math.sin(q)*l)}x.fill()}else{x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(-6,-8);x.lineTo(5,0);x.lineTo(-6,8);x.stroke()}x.restore()}else if(s.b.ogien){const q=1-s.z/s.b.zy;x.globalAlpha=.85-q*.6;x.fillStyle=q<.25?'#fff3a0':q<.6?'#ffa52b':'#e8413c';x.beginPath();x.arc(s.x,s.y,4+q*13,0,TAU);x.fill();x.globalAlpha=1}else{x.beginPath();x.arc(s.x,s.y,s.b.r,0,TAU);x.fill();if(s.b.wyb&&Math.random()<.7)g.is.push({x:s.x,y:s.y,vx:R(-20,20),vy:R(-20,20),z:.35,c:'#ffb142',r:4})}}
  for(const f of g.plam||[]){x.globalAlpha=.55;x.fillStyle='#ff7a1a';x.beginPath();x.arc(f.x,f.y,20,0,TAU);x.fill();x.globalAlpha=1}
  for(const l of g.lasery||[]){x.strokeStyle='#ff3b6b';x.lineWidth=5;x.beginPath();x.moveTo(l.x,l.y);x.lineTo(l.x+Math.cos(l.a)*200,l.y+Math.sin(l.a)*200);x.stroke()}
  for(const s of g.wr){x.fillStyle='#10202f';x.beginPath();x.arc(s.x,s.y,8,0,TAU);x.fill();x.fillStyle=s.c||'#ff4757';x.beginPath();x.arc(s.x,s.y,7,0,TAU);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(s.x-1,s.y-1,3,0,TAU);x.fill()}
  for(const f of g.mroz){f.z-=dt;x.globalAlpha=Math.max(0,f.z);x.strokeStyle='#9be8ff';x.lineWidth=6;x.beginPath();x.arc(f.x,f.y,125*(1-f.z),0,TAU);x.stroke()}g.mroz=g.mroz.filter(f=>f.z>0);
  for(const l of g.bly){l.z-=dt*4;x.globalAlpha=Math.max(0,l.z);x.strokeStyle='#d9ccff';x.lineWidth=4;x.beginPath();x.moveTo(l.a.x,l.a.y);for(let i=1;i<5;i++)x.lineTo(l.a.x+(l.b.x-l.a.x)*i/5+R(-8,8),l.a.y+(l.b.y-l.a.y)*i/5+R(-8,8));x.lineTo(l.b.x,l.b.y);x.stroke()}g.bly=g.bly.filter(l=>l.z>0);x.globalAlpha=1;
  for(const f of g.fale){f.z-=dt*(f.m>=130?1.9:3);f.r+=(f.m-f.r)*Math.min(1,dt*14);x.globalAlpha=Math.max(0,f.z);x.fillStyle='#ffb142';x.beginPath();x.arc(f.x,f.y,f.r,0,TAU);x.fill();x.fillStyle='#fff3c4';x.beginPath();x.arc(f.x,f.y,f.r*.6,0,TAU);x.fill();if(f.m>=130){x.strokeStyle='#ff5252';x.lineWidth=6;x.beginPath();x.arc(f.x,f.y,f.r,0,TAU);x.stroke()}}x.globalAlpha=1;g.fale=g.fale.filter(f=>f.z>0);
  for(const s of g.is){s.z-=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.vx*=.95;s.vy*=.95;x.globalAlpha=Math.max(0,Math.min(1,s.z*2.5));x.fillStyle=s.c;x.fillRect(s.x-s.r/2,s.y-s.r/2,s.r,s.r)}x.globalAlpha=1;g.is=g.is.filter(s=>s.z>0).slice(-400);
  for(const t of g.tx){t.z-=dt;if(t.s<36)t.y-=dt*28;x.globalAlpha=Math.max(0,Math.min(1,t.z*2));pisz(t.t,Math.min(W-60,Math.max(60,t.x)),Math.max(56,t.y),t.s,t.c)}x.globalAlpha=1;g.tx=g.tx.filter(t=>t.z>0);
  {const vg=x.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.38)');x.fillStyle=vg;x.fillRect(-40,-40,W+80,H+80)}
  x.restore();
  // pasek stanu
  x.save();if(g.tar>0)x.translate(0,4);
  x.fillStyle='#10202fcc';x.beginPath();x.roundRect(10,10,154,20,10);x.fill();x.fillStyle=p.hp>g.max/2?'#7bed9f':p.hp>g.max/4?'#ffd43b':'#ff6b6b';x.beginPath();x.roundRect(12,12,Math.max(0,150*Math.min(1,p.hp/g.max)),16,8);x.fill();pisz(Math.max(0,Math.ceil(p.hp))+'',87,26,14,'#fff');x.restore();
  if(g.tar>0){x.fillStyle='#10202fcc';x.beginPath();x.roundRect(10,1,154,12,6);x.fill();for(let i=0;i<3;i++){x.fillStyle=i<g.tar?'#3aa0ff':'#33506b';x.beginPath();x.roundRect(12+i*50.5,3,49,8,4);x.fill()}}
  pisz(g.pkt+' pkt',W-12,28,20,'#fff','right');pisz('Boty: '+(g.zost+g.bo.filter(b=>!b.boss).length),W-12,50,15,'#fff','right');
  const B=g.bo.find(b=>b.boss);if(B){x.fillStyle='#10202fcc';x.fillRect(W/2-130,66,260,14);x.fillStyle='#c56cf0';x.fillRect(W/2-128,68,256*Math.max(0,B.hp/B.mx),10);const z=Math.max(0,Math.ceil(B.hp));pisz(u.boss.n+': '+(z<1e12?z.toLocaleString('pl-PL'):'około 10^'+Math.round(Math.log10(z))),W/2,60,15,'#fff')}
  if(g.kratki){x.globalAlpha=.75;for(let i=0;i<KX;i++)pisz(i+'',i*K+20,H-4,11,'#fff');for(let i=0;i<KY;i++)pisz(i+'',9,i*K+25,11,'#fff');x.globalAlpha=1}
  if(g.bud||g.budowal)pisz('Ściany [E], usuń [Q]: '+g.bud,u.bk?176:20,u.bk?27:50,15,'#ffd9a0','left');
  if(u.sklep.length||u.zs.length||u.ul.length)pisz('Monety: '+g.mon,20,g.kratki?H-14:50,15,'#ffd43b','left');
  if(u.sklep.length||u.zs.length||u.ul.length){const stac=[...u.sklep,...u.zs,...u.ul].some(t=>!t.mam&&t.cena<=g.mon),q=guzik();x.fillStyle=stac?'#ffd43b':'#10202faa';x.beginPath();x.roundRect(q.x,q.y,q.w,q.h,8);x.fill();x.font='800 13px "Baloo 2",Nunito,sans-serif';x.textAlign='center';x.fillStyle=stac?'#10202f':'#fff';x.fillText('Sklep [T]',q.x+q.w/2,q.y+16);
  }
  if(u.fale&&g.fala)pisz(u.bk?'Fala '+g.fala:`Fala ${g.fala} z ${u.fale}`,W-12,70,15,'#ffd43b','right');if(u.bk&&u.rekord)pisz(`Rekord: ${u.rekord.f} (${u.rekord.n})`,W-12,88,13,'#fff','right');
  rysujPlecak();pisz('Broń [1-9, 0, kółko]: '+(BRONIE[u.bron].nz||u.bron),W-12,g.kratki?H-18:H-12,14,'#fff','right');
  if(u.bk){const m=magazynek(u.bron);pisz(m.t>0?'Przeładowanie: '+Math.ceil(m.t)+' s':`Naboje [R]: ${m.n} z ${m.max}`,W-12,H-31,17,m.t>0?'#ff8a80':'#ffd43b','right');if(!m.t&&g.kon!=='p')pisz(m.n+' / '+m.max,p.x,p.y+37,14,m.n<=m.max/4?'#ff8a80':'#ffd43b');if(m.t>0&&g.kon!=='p'){x.fillStyle='#10202fcc';x.fillRect(p.x-22,p.y+25,44,7);x.fillStyle='#ffd43b';x.fillRect(p.x-20,p.y+27,40*(1-m.t/PRZEL),3)}}
  if(g.poza)pisz('WRACAJ DO STREFY!',W/2,H-60,24,'#ff9ff3');
  if(g.swiat){const S=g.swiat;S.z-=dt;x.globalAlpha=Math.min(1,Math.max(0,S.z));x.fillStyle='#10202fcc';x.fillRect(0,H/2+4,W,64);pisz('NOWY ŚWIAT: '+S.t,W/2,H/2+45,30,'#ff7eb6');x.globalAlpha=1;if(S.z<=0)g.swiat=null}
  if(g.moce){g.moce.z-=dt;pisz(g.moce.t,W/2,72,18,'#7bed9f');if(g.moce.z<=0)g.moce=null}
  if(g.dol){x.fillStyle='rgba(12,24,38,.88)';x.fillRect(W/2-240,H/2-110,480,230);pisz('DOŁADOWANIE',W/2,H/2-68,30,'#ffd43b');pisz('[Z] Pełne życie',W/2,H/2-18,20,'#fff');pisz('[X] Szybki ogień przez 10 s',W/2,H/2+16,20,'#fff');pisz('[C] Tarcza na 3 ciosy',W/2,H/2+50,20,'#fff');pisz('Gra stoi. Wybierz klawisz, Esc to anuluj',W/2,H/2+92,14,'#9fb4c7')}
  else if(!g.dolUzyte&&g.t>1.2)pisz(g.pkt>=300?'Doładowanie [U] gotowe':'Doładowanie [U] przy 300 pkt (masz '+g.pkt+')',W/2,H-52,16,g.pkt>=300?'#ffd43b':'#9fb4c7');
  if(g.otw)return rysujSklep();
  if(g.t<1.2){pisz(u.nazwa,W/2,H/2-20,46,'#ffd43b');pisz('Gotowi...',W/2,H/2+24,24,'#fff')}
}
// obrazek postaci z bronią albo samej broni do lobby
function podgladZw(c,k){const x0=x;x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);x.save();x.translate(c.width/2,c.height*.7);x.scale(2.6,2.6);rysujZwierza({k,x:0,y:0,f:0,krok:0,v:0,obr:1,moc:0,gryz:0,hau:0,cd:0,nt:0});x.restore();x=x0}
function podglad(c,skin,kol,bron){const x0=x,m0=malowanie;x=c.getContext('2d');malowanie=kol;const w=c.width,h=c.height;x.clearRect(0,0,w,h);x.save();x.translate(w/2,h/2);const q=Math.min(w,h)/(skin?66:56);x.scale(q,q);
  if(skin){stworek(0,5,16,skin,0,false,0);x.save();x.translate(0,9);rysujBron(bron||'pistolet',0);x.restore()}else{x.scale(2,2);x.translate(-15.5,-1);rysujBron(bron||'pistolet',0)}x.restore();x=x0;malowanie=m0}
function koniec(wyg,err){const d=gotowe,r=g&&{wyg,pkt:g.pkt,pok:g.pok,bk:u.bk,fala:g.fala,nb:g.pb||0,gracz:u.gracz,zw:[...g.zoo.map(d=>d.k),...(g.pies?['aria']:[])]};gotowe=null;cancelAnimationFrame(g?.raf);if(duzo&&(err||!u.bk))ekran(false);if(g)g.kon=g.kon||'x';if(d)err?d.nie(err):d.ok(r)}
function stop(){if(gotowe)koniec(null,new Error('stop'));else cancelAnimationFrame(g?.raf)}
const KL={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',Space:'fire',KeyE:'bud',KeyQ:'usun',KeyR:'prz'};
// powiększenie: gra zajmuje całe okno, a gdy przeglądarka pozwala, cały ekran
let duzo=false,bylFS=false,pole=null;
function rozmiar(){if(!cv?.isConnected)return;const D=Math.min(3,Math.max(1,cv.clientWidth*(devicePixelRatio||1)/W));if(Math.abs(cv.width-W*D)<2)return;cv.width=Math.round(W*D);cv.height=Math.round(H*D);x.setTransform(cv.width/W,0,0,cv.height/H,0,0)}
function ekran(on){const el=pole;if(!el)return;el.classList.toggle('duzy',on);const b=el.querySelector('.pow');if(b)b.textContent=on?'Zmniejsz (P)':'Powiększ (P)';
  if(on)try{if(!document.fullscreenElement)el.requestFullscreen?.()?.then(()=>{bylFS=true;rozmiar()},()=>{})}catch{}else if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
  requestAnimationFrame(rozmiar)}
function powieksz(on=!duzo){duzo=on;ekran(on)}
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&bylFS){bylFS=false;if(duzo&&(gotowe||pole?.classList.contains('duzy')))powieksz(false)}});
addEventListener('resize',()=>requestAnimationFrame(rozmiar));
function start(el){pole=el;el.classList.remove('lob');
  if(u.bk&&u.lob){for(const n of u.lob.odb||[]){const[t,w]=KARNET[n-1]||[];if(t==='mon')u.mon+=w;if(t==='bud')u.bud+=w;if(t==='zw')u.zw.push(w);if(t==='hp')u.php=(u.php||0)+w}if(u.lob.skin)u.skin=u.lob.skin;if(u.lob.kolor)malowanie=u.lob.kolor}
  if(u.bk){if(!u.sklep.length)for(const[n,c]of Object.entries({uzi:30,shotgun:50,rewolwer:60,karabin:80,gwiazdki:90,laser:110,mrozomiot:130,kusza:150,miotacz:170,pilka:190,bumerang:210,snajperka:240,plazma:270,piorun:300,granatnik:330,minigun:370,lodowiec:140,tesla:260,rakietnica:300,wiatrak:340,harpun:420,rakieta:480,dzialo:600}))if(n!==u.bron)u.sklep.push({n,nz:BRONIE[n]?.nz||n,cena:c});if(!u.zs.length)for(const n of Object.keys(ZOO).sort((a,b)=>ZOO[a].cena-ZOO[b].cena))u.zs.push({n,cena:ZOO[n].cena,mam:false});if(!u.bud)u.bud=10;for(const n in ULEP)if(!u.ul.some(t=>t.n===n))u.ul.push({n,cena:ULEP[n].cena})}
  el.innerHTML='';el.hidden=false;cv=document.createElement('canvas');const D=Math.min(3,Math.max(2,devicePixelRatio||1));cv.width=W*D;cv.height=H*D;cv.tabIndex=0;cv.setAttribute('aria-label','Arena: strzałki lub WASD, spacja strzela');el.append(cv);x=cv.getContext('2d');x.scale(D,D);addEventListener('resize',()=>rozmiar());
  const b=document.createElement('button');b.className='btn';const nb=()=>b.textContent=cicho?'Włącz dźwięk':'Wycisz';nb();b.onclick=()=>{cicho=!cicho;nb();cv.focus()};el.append(b);
  const z=document.createElement('button');z.className='btn';z.textContent='Zmień broń';z.onclick=()=>{zmienBron();cv.focus()};el.append(z);
  {const d=document.createElement('button');d.className='btn pow';d.textContent='Powiększ (P)';d.onclick=()=>{powieksz();cv.focus()};el.append(d)}
  if(u.bk){const d=document.createElement('button');d.className='btn';d.textContent='Wróć do lobby';d.onclick=()=>zakoncz();el.append(d)}
  if(u.sklep.length||u.zs.length||u.ul.length){const d=document.createElement('button');d.className='btn';d.textContent='Sklep (T)';d.onclick=()=>{otworzSklep();cv.focus()};el.append(d)}
  if(u.bud||u.bk||u.mury.length){const d=document.createElement('button');d.className='btn';d.textContent='Ściana (E)';d.onclick=()=>{buduj();cv.focus()};el.append(d);const z=document.createElement('button');z.className='btn';z.textContent='Usuń ścianę (Q)';z.onclick=()=>{buduj(true);cv.focus()};el.append(z)}
  if(u.zs.length){const d=document.createElement('div');d.className='moce';d.innerHTML='<h4>Co robią zwierzaki</h4><ul>'+u.zs.map((t,i)=>`<li><b>${KZ[i]?.[3]||''} ${ZOO[t.n].nz}</b> ${MOCE[t.n]}</li>`).join('')+'</ul>'+(u.ul.length?'<h4>Co robią ulepszenia</h4><ul>'+u.ul.map((t,i)=>`<li><b>${KU[i].at(-1)} ${ULEP[t.n].nz}</b> ${ULEP[t.n].moc}</li>`).join('')+'</ul>':'');el.append(d)}
  try{ac||=new AudioContext;ac.resume()}catch{}
  g={t:0,miejsca:2,info:'',tar:0,nab:0,nowe:[],mag:{},reg:0,mroz:[],bly:[],max:u.bk?60+(u.php||0):100,p:{x:W/2,y:H/2,hp:u.bk?60+(u.php||0):100,a:0,cd:0,nt:0,od:0},bo:[],po:[],wr:[],sk:[],is:[],tx:[],fale:[],de:[],kl:new Set,st:430,zost:u.fale?0:u.boty,fala:0,czek:false,mon:u.mon,pierwsza:u.bron,silaP:u.sila,pies:null,zoo:[],sp:0,nb:0,pok:0,pkt:0,cs:0,cz:0,sz:0,trz:0,moc:0,szy:0,kon:null,mur:new Map,bud:u.bud,budowal:u.bud>0,kratki:u.mury.length>0||(u.bud>0&&!u.bk),sx:W/2,sy:H/2,cx:W/2,cy:H/2,nie:0,plamy:Array.from({length:70},()=>({x:R(0,W),y:R(0,H),r:R(14,40)})),krz:Array.from({length:16},()=>({x:R(30,W-30),y:R(50,H-50),r:R(10,18)}))};
  if(u.pies)dodajZwierza('aria');u.zw.forEach(dodajZwierza);
  for(const m of u.mury)postaw(...m);
  for(let i=0;i<13;i++)g.de.push(i%2?{x:R(20,W-20),y:i%4<2?R(44,70):R(H-40,H-20)}:{x:i%4?R(16,60):R(W-60,W-16),y:R(60,H-30)});g.de.sort((a,b)=>a.y-b.y);
  for(let i=0;i<Math.min(40,u.skrz);i++)skrzynka();
  const poz=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}},ja=g;
  cv.onkeydown=e=>{const nr=/^(?:Digit|Numpad)([0-9])$/.exec(e.code);if(nr&&!e.ctrlKey&&!e.metaKey){e.preventDefault();if(e.repeat)return;const i=nr[1]==='0'?9:nr[1]-1;if(g.otw)kup(i);else wezBron(plecak()[i]);return}if((e.code==='KeyP'||(e.code==='Escape'&&duzo&&!g.otw))&&!e.ctrlKey&&!e.metaKey){e.preventDefault();if(!e.repeat)powieksz();return}if((e.code==='KeyT'||(e.code==='Escape'&&g.otw))&&!e.ctrlKey&&!e.metaKey){e.preventDefault();if(!e.repeat)otworzSklep();return}const zi=KZ.indexOf(e.code);if(g.otw&&zi>=0&&u.zs[zi]&&!e.ctrlKey&&!e.metaKey){e.preventDefault();if(!e.repeat&&g.otw)kupZ(zi);return}const ui=KU.indexOf(e.code);if(g.otw&&ui>=0&&u.ul[ui]&&!e.ctrlKey&&!e.metaKey){e.preventDefault();if(!e.repeat&&g.otw)kupUlep(u.ul[ui]);return}const k=KL[e.code];if(k){e.preventDefault();if(g.otw)return;if(k==='bud'||k==='usun'||k==='zmien'||k==='prz'){if(!e.repeat)k==='bud'?buduj():k==='usun'?buduj(true):k==='prz'?przeladuj():zmienBron();return}ja.kl.add(k)}};cv.onkeyup=e=>ja.kl.delete(KL[e.code]);cv.onblur=()=>{ja.kl.clear();ja.klik=false};
  cv.onpointerdown=e=>{e.preventDefault();cv.focus({preventScroll:true});const kl=poz(e);if(g.otw){ja.mysz=e.pointerType==='touch'?null:kl;return klikSklep(kl)}if((u.sklep.length||u.zs.length||u.ul.length)&&wPolu(kl,guzik()))return otworzSklep();cv.setPointerCapture(e.pointerId);if(e.pointerType==='touch'){ja.dotyk=true;ja.mysz=null;ja.palec=poz(e)}else{ja.mysz=poz(e);ja.klik=true}};
  cv.onpointermove=e=>{if(e.pointerType==='touch'){if(ja.palec)ja.palec=poz(e)}else ja.mysz=poz(e)};
  cv.onwheel=e=>{e.preventDefault();if(g.otw)return;const n=performance.now();if(Math.abs(e.deltaY)<4||n-(ja.kolko||0)<140)return;ja.kolko=n;zmienBron(e.deltaY<0?-1:1)};
  const sledz=e=>{if(g!==ja||!cv.isConnected||!gotowe)return removeEventListener('pointermove',sledz);if(e.pointerType!=='touch')ja.mysz=poz(e)};addEventListener('pointermove',sledz);
  cv.onpointerup=cv.onpointercancel=()=>{ja.klik=false;ja.palec=null};
  cv.focus({preventScroll:true});if(duzo)ekran(true);else{el.classList.remove('duzy');el.scrollIntoView({block:'nearest'})}
  let ost=performance.now();const kl=t=>{if(g!==ja||!cv.isConnected)return;const dt=Math.min(.04,Math.max(0,(t-ost)/1000));ost=t;krok(dt);if(!gotowe)return rysuj(0);rysuj(g.otw?0:dt);ja.raf=requestAnimationFrame(kl)};
  return new Promise((ok,nie)=>{gotowe={ok,nie};ja.raf=requestAnimationFrame(kl)});
}
const wybor=(co,lista,v)=>{v=String(v).toLowerCase();if(!lista[v])throw new Sk.builtin.ValueError(`Nie znam: ${co} "${v}". Do wyboru: ${Object.keys(lista).join(', ')}.${co==='bron'?' Własną broń stworzysz nad tą linijką poleceniem nowa_bron.':''}`);return v};
const zoo=n=>{const k=String(n).toLowerCase().replace('żółw','zolw').replace('królik','krolik').replace('jednorożec','jednorozec');return ZOO[k]?k:null};
const licz=(n,a,b)=>{n=Number(n);if(!Number.isFinite(n))throw new Sk.builtin.ValueError('Nie znam takiej liczby. Wpisz liczbę bez cudzysłowu.');return Math.min(b,Math.max(a,n))};
const bezLimitu=(n,a)=>licz(Number(n)===Infinity?Number.MAX_VALUE:n,a,Number.MAX_VALUE);
// koniec gry bez końca na życzenie: wynik się liczy
function zakoncz(){if(!gotowe||!u.bk||g.kon||!g.fala)return false;if(g.otw)otworzSklep();g.kon='p';g.kz=.7;tekst('KONIEC GRY',W/2,H/2,'#ffd43b',54);return true}
return{reset,stop,podglad,podgladZw,PALETY,powieksz:()=>{pole=document.getElementById('arena');powieksz()},zwin:()=>{if(pole?.classList.contains('duzy'))powieksz(false)},get duzo(){return!!pole?.classList.contains('duzy')},KARNET,SKINY,CENY,KOLORY,WOLNE,ZOO,
  // gra.js podaje tu, co jest kupione i wybrane w lobby
  lobby(q){moje=q;if(u)u.lob=q},zakoncz,get stan(){return g},
  rekord(q){u.rekord=q},
  api:{gracz:n=>{u.gracz=String(moje.nick||n).trim().slice(0,14)},bez_konca:()=>{u.bk=true;u.fale=Infinity},nazwa:t=>{u.nazwa=String(t).slice(0,24)},skin:s=>{u.skin=wybor('skin',dozwolone(SKINY,WOLNE,moje.skiny),s)},kolor_broni:s=>{malowanie=wybor('kolor broni',dozwolone(KOLORY,['czarny'],moje.kolory),String(s).toLowerCase().replace('ó','o').replace('ż','z').replace('ł','l').replace('ń','n').replace('ę','e'))},mapa:s=>{u.mapa=wybor('mapa',MAPY,s)},
    bron:(s,sila)=>{const b=wybor('bron',BRONIE,s);u.sila=sila===undefined?0:bezLimitu(sila,1);if(b!==u.bron&&g&&gotowe)ton(400,.2,'triangle',.07,900);u.bron=b},nowa_bron:(n,moc=15,tempo=6,kolor='#fff176',ile=1)=>{ile=Math.round(licz(ile,1,12));BRONIE[String(n).toLowerCase()]={nz:String(n),cd:1/licz(tempo,.5,20),dmg:licz(moc,1,200),v:560,n:ile,sp:ile>1?.35:.05,r:4,c:String(kolor)}},
    boty:n=>{n=Math.round(licz(n,1,60));if(gotowe)g.zost+=n;else u.boty=n},szybkosc_botow:n=>{u.szyb=licz(n,.2,4)},
    skrzynka:()=>{if(gotowe)skrzynka();else u.skrz++},boss:(n='Boss',h=600)=>{u.boss={n:String(n).slice(0,20),hp:bezLimitu(h,50)};if(gotowe)g.byl=false},
    zwierzak:n=>{const k=zoo(n);if(!k)throw new Sk.builtin.ValueError(`Nie znam zwierzaka "${n}". Do wyboru: ${Object.keys(ZOO).join(', ')}.`);if(gotowe)dodajZwierza(k);else u.zw.push(k)},
    sklep:(n,cena)=>{const q=String(n).toLowerCase().replace('ż','z').replaceAll('ś','s').replace('ć','c');if(ULEP[q]){const c=Math.round(licz(cena??ULEP[q].cena,0,1e6)),t=u.ul.find(t=>t.n===q);if(t)t.cena=c;else u.ul.push({n:q,cena:c});return}const k=zoo(n);if(k&&!BRONIE[k]){if(!u.zs.some(t=>t.n===k))u.zs.push({n:k,cena:Math.round(licz(cena??ZOO[k].cena,0,1e6)),mam:!!(gotowe&&(k==='aria'?g.pies:g.zoo.some(d=>d.k===k)))});return}cena??=50;const b=wybor('bron',BRONIE,n);if(u.sklep.length<40&&!u.sklep.some(t=>t.n===b))u.sklep.push({n:b,nz:BRONIE[b].nz||b,cena:Math.round(licz(cena,0,1e6))})},
    monety:(n=0)=>{n=Math.round(licz(n,0,1e6));if(gotowe)g.mon+=n;else u.mon+=n},fale:(n=5)=>{u.bk=false;u.fale=Math.round(licz(n,1,50))},
    pies:(n='Aria',sila=30)=>{u.pies={n:String(n).slice(0,14),sila:bezLimitu(sila,1)}},
    potwory:n=>{const t=['boty','zombie','lod','kosmici','ogien'],k=t.indexOf(String(n).toLowerCase().replace('lód','lod').replace('ogień','ogien'));if(k<0)throw new Sk.builtin.ValueError(`Nie znam potworów "${n}". Do wyboru: ${t.join(', ')}.`);u.pot=k},
    material:m=>{u.mat=wybor('material',MATERIALY,m)},burza:(n=3)=>{u.burza=licz(n,1,10)},
    budulec:(n=5)=>{n=Math.round(licz(n,0,999));if(gotowe){g.bud+=n;g.budowal=true;if(!u.bk)g.kratki=true;tekst('+'+n+' ŚCIAN',g.p.x,g.p.y-30,'#ffd9a0',22)}else u.bud+=n},
    sciana:(X,Y)=>{X=Math.round(licz(X,-1,99));Y=Math.round(licz(Y,-1,99));if(X<0||X>=KX||Y<0||Y>=KY)throw new Sk.builtin.ValueError(`Kratka (${X}, ${Y}) jest poza mapą. Pierwsza liczba: od 0 do 15, druga: od 0 do 9.`);if(gotowe)postaw(X,Y,u.mat);else u.mury.push([X,Y,u.mat])},
    napis:t=>{if(gotowe)tekst(String(t).slice(0,24),W/2,H/2-60,'#ffd43b',38)},wybuch:()=>{if(gotowe)wybuch(g.p.x,g.p.y,150,40)},lecz:(n=20)=>{if(gotowe)g.p.hp=Math.min(g.max,g.p.hp+licz(n,0,100))},pokonane:()=>gotowe?g.pok:0},
  gdy(f){u.cb=f},gdyFala(f){u.cbf=f},graj:start};
addEventListener('keydown',e=>{if(!g||!g.t)return;if(g.dol){const i={KeyZ:0,KeyX:1,KeyC:2,Escape:3}[e.code];if(i===undefined)return;e.preventDefault();e.stopImmediatePropagation();if(i===3){g.dol=false;return}
  if(i===0)g.p.hp=g.max;if(i===1)g.fast=10;if(i===2)g.tar=3;g.dol=false;g.dolUzyte=true;return}
  if(e.code==='KeyU'&&!g.dolUzyte&&g.pkt<300&&g.t>1.2&&!g.kon)tekst('MASZ '+g.pkt+' PKT, potrzeba 300',g.p.x,g.p.y-30,'#ff8a80');
  if(e.code==='KeyU'&&!g.dolUzyte&&g.pkt>=300&&!g.kon&&g.t>1.2&&!g.otw){e.preventDefault();g.pkt-=300;g.dol=true}},true);
})();
// moduł widoczny w Pythonie
window.ARENA_MODUL=`var $builtinmodule=function(){var m={__name__:new Sk.builtin.str("arena")},A=window.Arena;
Object.keys(A.api).forEach(function(k){m[k]=new Sk.builtin.func(function(){var r=A.api[k].apply(null,Array.prototype.map.call(arguments,function(a){return Sk.ffi.remapToJs(a)}));return r===undefined?Sk.builtin.none.none$:Sk.ffi.remapToPy(r)})});
m.gdy_pokonasz=new Sk.builtin.func(function(f){A.gdy(f);return Sk.builtin.none.none$});
m.gdy_fala=new Sk.builtin.func(function(f){A.gdyFala(f);return Sk.builtin.none.none$});
m.start=new Sk.builtin.func(function(){return Sk.misceval.promiseToSuspension(A.graj(document.getElementById("arena")).then(function(r){window.ARENA_WYNIK(r);return Sk.builtin.none.none$}))});
return m};`;

