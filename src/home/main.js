import { inject } from '@vercel/analytics';
import { T, traduzPagina } from './idioma.js';

traduzPagina();
inject();

const $=i=>document.getElementById(i),doc=document.documentElement;
const cena=$('inicio'),palco=cena.firstElementChild,g=$('g'),j=$('j'),f=$('f'),h=$('h'),n=$('n'),t1=$('t1'),t2=$('t2'),an=$('an'),cf=$('cf'),fotos=[...document.querySelectorAll('.entra .foto img')],q=$('q'),qi=q.firstElementChild;
const objs=[...document.querySelectorAll('.o')].map((e,i)=>({e,i,d:+e.dataset.d,x:parseFloat(e.style.getPropertyValue('--x')),y:parseFloat(e.style.getPropertyValue('--y'))}));
const menos=matchMedia('(prefers-reduced-motion:reduce)'),larga=matchMedia('(min-width:760px)');
let W,H,G,fixa,foto,zoom,p=0,mx=0,my=0,ax=0,ay=0,raf=0,ant=0;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),faixa=(a,b)=>{const t=cl((p-a)/(b-a));return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t;
function alvo(){return fixa?cl(scrollY/(cena.offsetHeight-H)):0}
function mede(){
  fixa=larga.matches&&!menos.matches;doc.classList.toggle('fixa',fixa);if(fixa&&!f.src)qi.src=f.src=f.dataset.src;
  W=doc.clientWidth;H=innerHeight;G=g.firstElementChild.offsetWidth;
  foto=Math.max(W,H)*1.04;f.style.width=f.style.height=foto+'px';palco.style.setProperty('--foto',foto+'px');qi.style.width=qi.style.height=foto+'px';qi.style.marginLeft=qi.style.marginTop=-foto/2+'px';f.style.marginLeft=f.style.marginTop=-foto/2+'px';
  zoom=Math.hypot(W,H)/(G*.80); p=alvo();liga();
}
function quadro(ms){
  raf=0;if(scrollY>cena.offsetHeight+H&&fixa)return;
  const dt=Math.min(.1,Math.max(.001,(ms-ant)/1000));ant=ms;const k=1-Math.exp(-dt*8),km=1-Math.exp(-dt*4.5);p+=(alvo()-p)*k;ax+=(mx-ax)*km;ay+=(my-ay)*km;
  const s=ms/1000,m=fixa?1:.35,rola=fixa?0:scrollY;
  const abre=faixa(.1,.36),entra=faixa(.4,.74),sai=faixa(.08,.5);
  // a camera leva a gota ao centro e atravessa a abertura
    const flut=menos.matches?0:Math.sin(s*.9)*5*m*(1-abre),esc=mix(1,1.22,abre)*Math.pow(zoom/1.22,entra);
  const sobe=entra*G*.183*esc,dx=-.21*W*faixa(.08,.4),dy=.03*H*faixa(.08,.4)-sobe;
  g.style.transform=`translate3d(${dx+ax*10*m}px,${dy+ay*8*m+flut-rola*.05}px,0) scale(${esc})`;
  g.firstElementChild.style.opacity=1-faixa(.64,.74);
  const jan=mix(.02,.85,abre)+.15*faixa(.64,.74);
  j.style.opacity=cl(abre*8);j.style.transform=`scale(${jan})`;
  const pequeno=G*1.7/foto,ef=mix(pequeno*1.22,1,entra),lado=-.15*foto*ef*(1-entra),desce=-.07*foto*ef*(1-entra);
  q.style.transform=`translate3d(${dx+lado+ax*10*m}px,${dy+sobe+desce+ay*8*m+flut}px,0) scale(${ef})`;qi.style.opacity=faixa(.63,.72);
  f.style.transform=`translate(${lado/(esc*jan)}px,${(sobe+desce)/(esc*jan)}px) scale(${ef/(esc*jan)})`;
  h.style.transform=`translate3d(${dx+ax*26*m+G*(.62*abre+1.6*entra)}px,${dy*(1-entra)+ay*20*m+flut*1.3+G*(.42*abre+.9*entra)-rola*.09}px,0) rotate(${12*abre+20*entra}deg) scale(${1+.15*abre+1.6*entra})`;
  h.style.opacity=1-faixa(.52,.68);
  n.style.transform=`translate3d(${ax*12*m}px,${ay*9*m+G*.5*faixa(.04,.2)-rola*.05}px,0)`;n.style.opacity=1-faixa(.04,.18);
  for(const o of objs){const L=1+o.d*2.6*sai+entra*3,bx=o.x*G*(L-1),by=o.y*G*(L-1);
    const fl=menos.matches?0:Math.sin(s*(.7+o.d*.4)+o.i*1.7);
    o.e.style.transform=`translate3d(${dx+bx+ax*46*o.d*m}px,${by+ay*34*o.d*m+fl*9*o.d*m-rola*.16*o.d}px,0)`;o.e.style.opacity=1-faixa(.4,.62)}
  t1.style.opacity=1-faixa(.06,.2);t1.style.transform=`translate3d(${-60*faixa(.06,.2)}px,0,0)`;t1.style.visibility=p>.21?'hidden':'visible';
  const e2=faixa(.74,.84),e3=faixa(.8,.93);an.style.opacity=e3;an.style.transform=`translate3d(${ax*14}px,calc(-50% + ${(1-e3)*90+ay*10}px),0) scale(${.8+.2*e3})`;cf.style.opacity=e3;cf.style.transform=`translate3d(-50%,${(1-e3)*30}px,0)`;t2.style.opacity=e2;t2.firstElementChild.style.transform=`translate3d(0,calc(-50% + ${(1-e2)*40}px),0)`;
  if(!fixa&&!menos.matches)for(const e of fotos){const r=e.parentElement.getBoundingClientRect();e.style.transform=`translate3d(0,${-cl((H-r.top)/(H+r.height))*r.height*.075}px,0)`}
  if(!menos.matches&&!document.hidden)raf=requestAnimationFrame(quadro);
}
function liga(){if(!raf)raf=requestAnimationFrame(quadro)}
addEventListener('scroll',liga,{passive:true});addEventListener('resize',mede);document.addEventListener('visibilitychange',liga);
if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{mx=e.clientX/W*2-1;my=e.clientY/H*2-1;liga()},{passive:true});
menos.addEventListener('change',mede);larga.addEventListener('change',mede);mede();

/* Cena "vacina em casa" */
const casa=$('casa'),rua=$('rua'),R={};for(const i of['r1','r2','r3','r4','clinica','lar','porta','amor','carro','caixa'])R[i]=$(i);
const rodas=[...R.carro.querySelectorAll('.roda')],passos=[...$('passos').children];
let w2,h2,S,chao,anda,v=0,raf2=0,ant2=0,perto=false;
const fx=(a,b)=>{const t=cl((v-a)/(b-a));return t*t*(3-2*t)};
function alvo2(){if(menos.matches)return 1;const b=casa.getBoundingClientRect();if(fixa)return cl(-b.top/(b.height-H));const q=rua.getBoundingClientRect();return cl((H-q.top-q.height*.25)/(H*.62))}
function mede2(){w2=rua.clientWidth;h2=rua.clientHeight;S=fixa?Math.min(h2,w2*.6):h2*1.45;chao=h2*(fixa?.86:.84);anda=w2*(fixa?1.7:1.5);
  const t=(e,l,a)=>{e.style.width=l+'px';if(a)e.style.height=a+'px'};
  t(R.r1,w2+anda,S*.42);t(R.r2,w2+anda,S*.25);t(R.clinica,S*.33);t(R.lar,S*.5);t(R.carro,S*.34);t(R.caixa,S*.16);t(R.amor,S*.12);
  R.r3.style.top=chao+'px';t(R.r3,w2,h2-chao+2);R.r4.style.width=w2+anda*1.2+'px';v=alvo2();liga2()}
const poe=(e,x,y,extra='')=>e.style.transform=`translate3d(${x}px,${y}px,0) ${extra}`;
function quadro2(ms){raf2=0;const dt=Math.min(.1,Math.max(.001,(ms-ant2)/1000));ant2=ms;v+=(alvo2()-v)*(1-Math.exp(-dt*8));
  const viaja=fx(.04,.78),m=ax*(fixa?1:0),mov=menos.matches?0:1;
  poe(R.r1,-anda*.28*viaja-m*6-10,chao-S*.42);poe(R.r2,-anda*.6*viaja-m*12-20,chao-S*.25);poe(R.r4,-anda*viaja,0);
  poe(R.clinica,w2*(fixa?.2:.3)-S*.165-anda*viaja-m*18,chao-S*.513);
  const casaX=w2*(fixa?.69:.67)-S*.25+anda*(1-viaja)-m*18,casaY=chao-S*.4516;poe(R.lar,casaX,casaY);
  const abre=fx(.76,.86);R.porta.style.transform=`perspective(${S}px) rotateY(${-68*abre}deg)`;
  // o carro anda junto com a rua e freia em frente a casa
  const cx=w2*mix(fixa?.43:.5,fixa?.36:.24,fx(.5,.78))-S*.17,vel=Math.sin(Math.PI*cl((v-.04)/.74)),cy=chao-S*.17*.86+S*.02+Math.sin(viaja*60)*S*.0035*vel*mov;
  poe(R.carro,cx,cy);for(const e of rodas)e.style.transform=`rotate(${(anda*viaja+cx)/(S*.031)}rad)`;
  // a caixa sai da janela do carro e pousa na porta
  const pula=fx(.84,.95),e0=.36,x0=cx+S*.34*.29-S*.08,y0=cy+S*.34*.5*.39-S*.08,x1=casaX+S*.5*.355-S*.08,y1=chao-S*.16*.9;
  poe(R.caixa,mix(x0,x1,pula),mix(y0,y1,pula)-Math.sin(Math.PI*pula)*S*.13,`rotate(${Math.sin(Math.PI*pula)*10}deg) scale(${mix(e0,.95,pula)})`);
  const am=fx(.92,1);poe(R.amor,casaX+S*.5*.355-S*.06,casaY+S*.12-am*S*.16+Math.sin(ms/700)*4*mov,`rotate(-8deg) scale(${am})`);R.amor.style.opacity=am;
  if(fixa)passos.forEach((e,i)=>e.style.opacity=.4+.6*fx([.02,.3,.6][i],[.12,.4,.7][i]));else passos.forEach(e=>e.style.opacity='');
  if(perto&&!menos.matches&&!document.hidden)liga2()}
function liga2(){if(!raf2)raf2=requestAnimationFrame(quadro2)}
new IntersectionObserver(e=>{perto=e[0].isIntersecting;if(perto)liga2()},{rootMargin:'20%'}).observe(casa);
addEventListener('resize',mede2);document.addEventListener('visibilitychange',liga2);menos.addEventListener('change',mede2);mede2();

/* Carteirinha */
const GR=[{"f": ["26-crianca-ursinho", "25-bebe-chupeta"], "t": "Bebês e crianças", "i": "0–12 anos", "p": "para bebês e crianças", "v": [["Hexavalente Acelular", "Difteria, tétano, coqueluche, pólio, Hib e hepatite B", "Hexavalente Acelular"], ["Pneumocócica 15", "Pneumonia, meningite e otite por pneumococo", "Pneumocócica 15"], ["Rotavírus Pentavalente", "Diarreia grave por rotavírus", "Rotavírus Pentavalente"], ["Meningocócica ACWY", "Meningites meningocócicas A, C, W e Y", "Meningocócica ACWY"], ["Meningocócica B", "Meningite meningocócica B", "Meningocócica B"], ["Influenza Quadrivalente", "Gripe (influenza)", "Influenza Quadrivalente"], ["Febre Amarela", "Febre amarela", "Febre Amarela"], ["Hepatite A", "Hepatite A", "Hepatite A"], ["Tríplice Viral", "Sarampo, caxumba e rubéola", "Tríplice Viral"], ["Varicela (Catapora)", "Catapora (varicela)", "Varicela (Catapora)"], ["Tetra Viral", "Sarampo, caxumba, rubéola e catapora", "Tetra Viral"], ["Pentavalente Acelular", "Difteria, tétano, coqueluche, pólio e Hib", "Pentavalente Acelular"], ["Tríplice Bacteriana DTPA-VIP", "Difteria, tétano, coqueluche e pólio", "Tríplice Bacteriana DTPA-VIP"], ["Dengue", "Dengue", "Dengue"], ["HPV Nonavalente", "9 tipos de HPV", "HPV Nonavalente"], ["Pneumocócica 20", "Pneumonia, meningite e otite por pneumococo", "Pneumocócica 20"], ["Anticorpo nirsevimabe", "Anticorpo contra o VSR, principal causa de bronquiolite", "Anticorpo nirsevimabe"]]}, {"f": ["27-adolescente-fone"], "t": "Adolescentes", "i": "12–19 anos", "p": "para adolescentes", "v": [["HPV Nonavalente", "9 tipos de HPV", "HPV Nonavalente"], ["Tríplice Bacteriana DTPA-VIP", "Difteria, tétano, coqueluche e pólio", "Tríplice Bacteriana DTPA-VIP"], ["Meningocócica B", "Meningite meningocócica B", "Meningocócica B"], ["Meningocócica ACWY", "Meningites meningocócicas A, C, W e Y", "Meningocócica ACWY"], ["Febre Amarela", "Febre amarela", "Febre Amarela"], ["Dengue", "Dengue", "Dengue"], ["Hepatite A", "Hepatite A", "Hepatite A"], ["Hepatite A+B", "Hepatites A e B", "Hepatite A+B"], ["Influenza Quadrivalente", "Gripe (influenza)", "Influenza Quadrivalente"], ["Pneumocócica 20", "Pneumonia, meningite e otite por pneumococo", "Pneumocócica 20"], ["Pneumocócica 15", "Pneumonia, meningite e otite por pneumococo", "Pneumocócica 15"]]}, {"f": ["28-adulto-xicara"], "t": "Adultos", "i": "20–59 anos", "p": "para adultos", "v": [["Hepatite A+B", "Hepatites A e B", "Hepatite A+B"], ["Tríplice Bacteriana dTpa", "Difteria, tétano e coqueluche", "Tríplice Bacteriana dTpa"], ["Tríplice Viral", "Sarampo, caxumba e rubéola", "Tríplice Viral"], ["Varicela", "Catapora (varicela)", "Varicela"], ["Febre Amarela", "Febre amarela", "Febre Amarela"], ["Pneumocócica 15", "Pneumonia, meningite e otite por pneumococo", "Pneumocócica 15"], ["Influenza Quadrivalente", "Gripe (influenza)", "Influenza Quadrivalente"], ["Meningocócica ACWY", "Meningites meningocócicas A, C, W e Y", "Meningocócica ACWY"], ["Meningocócica B", "Meningite meningocócica B", "Meningocócica B"], ["Pneumocócica 20", "Pneumonia, meningite e otite por pneumococo", "Pneumocócica 20"], ["Dengue", "Dengue", "Dengue"], ["HPV Nonavalente", "9 tipos de HPV", "HPV Nonavalente"]]}, {"f": ["29-gestante-sapatinhos"], "t": "Gestantes", "i": "", "p": "para gestantes", "v": [["Hepatite B", "Hepatite B", "Hepatite B"], ["Tríplice Bacteriana dTpa", "Difteria, tétano e coqueluche", "Tríplice Bacteriana dTpa"], ["Influenza Quadrivalente", "Gripe (influenza)", "Influenza Quadrivalente"], ["VSR (Vírus Sincicial Respiratório)", "Vírus sincicial respiratório (VSR)", "VSR (Vírus Sincicial Respiratório)"]]}, {"f": ["30-60mais-oculos"], "t": "60+", "i": "a partir de 60 anos", "p": "para 60+", "v": [["Tríplice Viral", "Sarampo, caxumba e rubéola", "Tríplice Viral"], ["Tríplice Bacteriana dTpa", "Difteria, tétano e coqueluche", "Tríplice Bacteriana dTpa"], ["Pneumocócica 15", "Pneumonia, meningite e otite por pneumococo", "Pneumocócica 15"], ["VSR (Vírus Sincicial Respiratório)", "Vírus sincicial respiratório (VSR)", "VSR (Vírus Sincicial Respiratório)"], ["Influenza Quadrivalente 60+", "Gripe (influenza), formulação para 60+", "Influenza Quadrivalente 60+"], ["Hepatite A+B", "Hepatites A e B", "Hepatite A+B"], ["Pneumocócica 20", "Pneumonia, meningite e otite por pneumococo", "Pneumocócica 20"], ["Meningocócica ACWY", "Meningites meningocócicas A, C, W e Y", "Meningocócica ACWY"], ["Herpes Zoster", "Herpes-zóster (cobreiro)", "Herpes Zoster"], ["Influenza Quadrivalente", "Gripe (influenza)", "Influenza Quadrivalente"]]}, {"f": ["31-empresa-pasta"], "t": "Empresas", "i": "no local de trabalho", "v": [["A gente chega com tudo pronto", "Vacinas em caixa térmica, com temperatura controlada.", ""], ["Montamos a sala no seu escritório", "Com todo o material e o descarte correto.", ""], ["Sua equipe vacinada", "Sem sair do trabalho.", ""]], "wa": "Olá! Gostaria de saber mais sobre a vacinação para empresas.", "b": "Solicitar orçamento", "k": "Veja como funciona ›"}];
for(const g of GR){g.t=T(g.t);g.i=T(g.i);if(g.wa){g.wa=T(g.wa);g.b=T(g.b);g.k=T(g.k)}g.v.forEach(v=>{v[2]=v[0]=T(v[0]);v[1]=T(v[1])})}
const WA=m=>'https://wa.me/5511973139542?text='+encodeURIComponent(m),POR=6;
const figura=f=>`/assets/home/${f}.svg`,mesa=$('mesa'),cad=$('cad'),capa=$('capa'),folha=$('folha'),pd=$('pd'),pe=$('pe'),abas=$('abas'),soltos=[...document.querySelectorAll('.solto')].map((e,i)=>({e,i,d:+e.dataset.d,x:0,y:0}));
const marcadas=new Map();let ga=0,pa=0,ab=0,raf3=0,ant3=0,perto3=false,px=-9999,py=-9999,giro=null;
const gota='<svg viewBox="0 0 26 34" aria-hidden="true"><path d="M13 1C17 9 25 14 25 22A12 11 0 0 1 1 22C1 14 9 9 13 1Z" fill="#83B2AC"/><path d="M8 22l4 4 7-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const htmlE=g=>`<div class="figs">${g.f.map(f=>`<img src="${figura(f)}" width="250" height="250" alt="">`).join('')}</div><h3>${g.t}</h3><p>${g.i}&nbsp;</p>`;
const htmlW=g=>`<div class="mini"><b>${g.t}</b><span>${g.i}</span></div><ul class="vs emv">${g.v.map(([a,b])=>`<li>${gota}<span><b>${a}</b><small>${b}</small></span></li>`).join('')}</ul><div class="pede"><a class="bt" href="${WA(g.wa)}" target="_blank" rel="noopener">${g.b}</a><a class="emp" href="#para-empresas">${g.k}</a></div>`;
function htmlD(g,n){if(g.wa)return htmlW(g);const tot=Math.ceil(g.v.length/POR);return `<div class="mini"><b>${g.t}</b><span>${g.i}</span></div><ul class="vs">${g.v.slice(n*POR,n*POR+POR).map(([a,b,c])=>`<li><button type="button" data-v="${c}" aria-pressed="${marcadas.has(g.t+'|'+c)}">${gota}<span><b>${a}</b><small>${b}</small></span></button></li>`).join('')}</ul><div class="vira"><span>${T('Toque para marcar')}</span>${tot>1?`<button type="button" id="vire">${T('Virar página')} ${n+1}/${tot}</button>`:''}</div>`}
function mostra(g,n,anima=true){
  if(giro)giro.finish();
  const troca=g!==ga;ga=g;pa=n;const G=GR[g];
  [...abas.children].forEach((b,i)=>{b.setAttribute('aria-selected',i===g);b.tabIndex=i===g?0:-1});cad.setAttribute('aria-labelledby','aba'+g);
  const fim=()=>{pe.innerHTML=htmlE(G);folha.style.display='none';giro=null};
  if(!anima||menos.matches||ab<.9){pd.innerHTML=htmlD(G,n);fim();return}
  // a folha da direita vira para a esquerda, como num caderno
  const foco=document.activeElement&&document.activeElement.id==='vire';
  $('ff').innerHTML=pd.innerHTML.replace('id="vire"','');$('fv').innerHTML=htmlE(G);pd.innerHTML=htmlD(G,n);if(foco&&$('vire'))$('vire').focus({preventScroll:true});
  folha.style.display='block';giro=folha.animate([{transform:'rotateY(0deg)'},{transform:'rotateY(-180deg)'}],{duration:750,easing:'cubic-bezier(.45,.05,.3,1)'});giro.onfinish=fim}
abas.innerHTML=GR.map((g,i)=>`<button type="button" role="tab" id="aba${i}" aria-controls="cad"><img src="${figura(g.f[0])}" width="84" height="84" alt="">${g.t}</button>`).join('');
abas.addEventListener('click',e=>{const b=e.target.closest('button');if(b){const i=[...abas.children].indexOf(b);if(i!==ga)mostra(i,0)}});
abas.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const i=(ga+d+GR.length)%GR.length;mostra(i,0);abas.children[i].focus()}});
function sacola(){const n=marcadas.size,s=$('sacola');s.classList.toggle('vem',n>0);document.body.classList.toggle('com-sacola',n>0);if(!n)return;
  $('agenda').textContent=`${T('Agendar')} ${n} ${T(n>1?'vacinas':'vacina')}`;
  const por={};for(const {g,v} of marcadas.values())(por[g]??=[]).push(v);
  $('agenda').href=WA(T('Olá! Gostaria de agendar:')+'\n'+Object.entries(por).map(([g,l])=>`\n${g}:\n`+l.map(x=>'- '+x).join('\n')).join('\n')+'\n\n'+T('Podem me ajudar?'))}
$('limpa').addEventListener('click',()=>{marcadas.clear();pd.querySelectorAll('[aria-pressed]').forEach(b=>b.setAttribute('aria-pressed',false));sacola();abas.children[ga].focus({preventScroll:true})});
pd.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b){const g=GR[ga].t,k=g+'|'+b.dataset.v;marcadas.has(k)?marcadas.delete(k):marcadas.set(k,{g,v:b.dataset.v});b.setAttribute('aria-pressed',marcadas.has(k));sacola()}
  if(e.target.id==='vire')mostra(ga,(pa+1)%Math.ceil(GR[ga].v.length/POR))});
function quadro3(ms){raf3=0;const dt=Math.min(.1,Math.max(.001,(ms-ant3)/1000));ant3=ms;
  const r=mesa.getBoundingClientRect(),alvo=menos.matches?1:cl((H*.86-r.top)/(H*.42));ab+=(alvo-ab)*(1-Math.exp(-dt*7));if(Math.abs(alvo-ab)<.001)ab=alvo;
  const a=ab*ab*(3-2*ab),duas=W>=760;
  cad.style.transform=`translate3d(${duas?-25*(1-a):0}%,${60*(1-a)}px,0) rotateX(${22*(1-a)}deg) rotateZ(${-5*(1-a)}deg)`;
  capa.style.transform=`rotateY(${-180*a}deg)`;capa.style.visibility=!duas&&a>.98?'hidden':'visible';
  // os bichinhos flutuam e fogem do mouse
  if(duas)for(const o of soltos){const b=o.e.parentElement.getBoundingClientRect(),cx=b.left+o.e.offsetLeft+o.e.offsetWidth/2,cy=b.top+o.e.offsetTop+o.e.offsetHeight/2,dx=cx-px,dy=cy-py,q=Math.hypot(dx,dy)||1,f=o.i<3&&!menos.matches?cl(1-q/230)*110:0,k=1-Math.exp(-dt*6);
    o.x+=(dx/q*f-o.x)*k;o.y+=(dy/q*f-o.y)*k;const m=menos.matches?0:1;
    o.e.style.transform=`translate3d(${o.x+ax*26*o.d}px,${o.y+((cy-H/2)*-.16*o.d+Math.sin(ms/1100+o.i*2)*10)*m}px,0) rotate(${(Math.sin(ms/1500+o.i)*6+o.x*.15)*m}deg)`}
  if(perto3&&!menos.matches&&!document.hidden)liga3()}
function liga3(){if(!raf3)raf3=requestAnimationFrame(quadro3)}
new IntersectionObserver(e=>{perto3=e[0].isIntersecting;if(perto3)liga3()},{rootMargin:'15%'}).observe($('vacinas'));
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){px=e.clientX;py=e.clientY}},{passive:true});addEventListener('resize',liga3);document.addEventListener('visibilitychange',liga3);menos.addEventListener('change',liga3);
mostra(0,0,false);liga3();

/* Plano e endereco */
const cal=$('cal'),meses=[...cal.children],gts=meses.map(m=>m.querySelector('img')),vista=$('vista'),torre=$('torre'),moita=$('moita'),nuvens=[...document.querySelectorAll('.nuvem')];
const rets=[...document.querySelectorAll('.ret img')],rolo=$('rolo'),fts=[...rolo.children],lupa=$('zoom');
$('bolas').innerHTML=fts.map(()=>'<i></i>').join('');let fi=0,rafR=0;
function gira(){rafR=0;const m=innerWidth/2;let d0=1e9;fts.forEach((b,i)=>{const c=b.offsetLeft-rolo.offsetLeft-rolo.scrollLeft+rolo.getBoundingClientRect().left+b.offsetWidth/2-m,d=Math.min(1,Math.abs(c)/b.offsetWidth);if(Math.abs(c)<d0){d0=Math.abs(c);fi=i}const s=b.firstChild;s.style.transform=menos.matches?'none':`scale(${(1-.12*d).toFixed(3)})`;s.style.opacity=(1-.35*d).toFixed(2)});
  [...$('bolas').children].forEach((x,i)=>x.classList.toggle('on',i===fi));$('ant').disabled=fi===0;$('prox').disabled=fi===fts.length-1}
const vai=i=>{const b=fts[Math.max(0,Math.min(fts.length-1,i))];rolo.scrollTo({left:rolo.scrollLeft+b.getBoundingClientRect().left+b.offsetWidth/2-innerWidth/2,behavior:menos.matches?'auto':'smooth'})};
rolo.addEventListener('scroll',()=>{if(!rafR)rafR=requestAnimationFrame(gira)},{passive:true});addEventListener('resize',gira);$('ant').onclick=()=>vai(fi-1);$('prox').onclick=()=>vai(fi+1);rolo.scrollLeft=fts[1].offsetLeft-fts[0].offsetLeft;gira();
rolo.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(fts.indexOf(b)!==fi)return vai(fts.indexOf(b));const i=b.querySelector('img'),z=lupa.querySelector('img');z.src=i.src;z.alt=i.alt;lupa.querySelector('p').textContent=i.alt;lupa.showModal()});
lupa.addEventListener('click',e=>{if(e.target.tagName!=='IMG')lupa.close()});
const pred=$('pred'),jans=[...pred.querySelectorAll('.jan')],cxx=$('cx'),ordem=[7,2,11,5,14,0,9,12,3,6,13,1,8,10,4];const fone=$('fone'),bal1=$('bal1'),bal2=$('bal2');let ve=0,vz=0;
let vc=0,vo=0,raf4=0,ant4=0;const perto4=new Set();
const sv=(v,a,b)=>{const t=cl((v-a)/(b-a));return t*t*(3-2*t)},quica=t=>t<.6?(t/.6)**2:1-Math.sin((t-.6)/.4*Math.PI)*.13;
function quadro4(ms){raf4=0;const dt=Math.min(.1,Math.max(.001,(ms-ant4)/1000)),k=1-Math.exp(-dt*7),q=menos.matches,f=fixa?1:.3;ant4=ms;
  const a=cal.getBoundingClientRect(),b=vista.getBoundingClientRect(),B=a.width;
  vc+=((q?1:cl((H-a.top)/(H*.5+a.height*.6)))-vc)*k;vo+=((q?1:cl((H-b.top)/Math.min(H*1.0,b.height+H*.1)))-vo)*k;
  rets.forEach(im=>{const c=im.parentNode.getBoundingClientRect();if(c.bottom>-50&&c.top<H+50)im.style.transform=q?'none':`translate3d(0,${(-cl((H-c.top)/(H+c.height))*10.7).toFixed(2)}%,0)`});
  const z=fone.getBoundingClientRect();vz+=((q?1:cl((H-z.top)/(H*.2+z.height)))-vz)*k;
  fone.style.transform=`translate3d(${ax*-8*f}px,${(1-sv(vz,0,.55))*z.height*.2}px,0)`;bal1.style.transform=`translate3d(${(1-sv(vz,.35,.7))*60}%,${(1-sv(vz,.35,.7))*90}px,0) rotate(${(1-sv(vz,.35,.7))*14}deg)`;bal1.style.opacity=sv(vz,.33,.5);bal2.style.transform=`scale(${.6+.4*sv(vz,.74,.95)})`;bal2.style.opacity=sv(vz,.74,.88);
  const e=pred.getBoundingClientRect();ve+=((q?1:cl((H-e.top)/(H*.35+e.height*.75)))-ve)*k;
  pred.style.transform=`translate3d(${ax*-10*f}px,${(1-sv(ve,0,.6))*e.height*.16}px,0)`;
  jans.forEach((w,i)=>{const z=sv(ve,.3+ordem[i]*.035,.44+ordem[i]*.035);w.style.opacity=z;w.style.transform=`scale(${.7+.3*z})`});
  cxx.style.transform=`translate3d(${-(1-sv(ve,.45,.85))*e.width*.5}px,0,0)`;cxx.style.opacity=sv(ve,.45,.6);
  const abre=sv(vc,.2,.72);meses.forEach((m,i)=>{const l=i-1;m.style.transform=`translate3d(${l*B*.3*abre+ax*(10+i*8)*f}px,${(1-sv(vc,0,.5))*B*.22+Math.abs(l)*B*.035*abre+ay*8*f}px,0) rotate(${l*mix(3,8,abre)}deg)`;
    const c=cl((vc-.5-i*.14)/.22);gts[i].style.opacity=cl(c*5);gts[i].style.transform=`translate3d(0,${-B*.3*(1-quica(c))}px,0)`});
  torre.style.transform=`translate3d(${ax*-8*f}px,${(1-sv(vo,.05,.8))*b.height*.3}px,0)`;moita.style.transform=`translate3d(${ax*-22*f}px,${(1-vo)*26}px,0)`;
  for(const e of nuvens){const d=+e.dataset.n;e.style.transform=`translate3d(${(q?0:Math.sin(ms/5000*d)*26)+ax*30*d*f}px,${(1-vo)*70*d}px,0)`}
  if(perto4.size&&!q&&!document.hidden)liga4()}
function liga4(){if(!raf4)raf4=requestAnimationFrame(quadro4)}
const menu=$('menu');menu.addEventListener('click',e=>{if(e.target.closest('a'))menu.open=false});addEventListener('pointerdown',e=>{if(menu.open&&!menu.contains(e.target))menu.open=false});addEventListener('keydown',e=>{if(e.key==='Escape')menu.open=false});
const ob4=new IntersectionObserver(l=>{for(const e of l)e.isIntersecting?perto4.add(e.target):perto4.delete(e.target);if(perto4.size)liga4()},{rootMargin:'15%'});ob4.observe($('plano'));ob4.observe($('onde'));ob4.observe($('empresas'));ob4.observe($('quem'));ob4.observe($('comecar'));
/* Pagina para empresas: mesma folha, endereco proprio */
const vid=$('vid'),titulo=document.title;let yCasa=0;
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('a[href="#para-empresas"]'))yCasa=scrollY},true);
$('pausa').onclick=()=>vid.paused?vid.play():vid.pause();vid.onplay=()=>$('pausa').textContent=T('Pausar');vid.onpause=()=>$('pausa').textContent=T('Ver vídeo');
function pagina(){const h=location.hash,e=h==='#para-empresas',c=document.body.classList;if(e===c.contains('na-empresa'))return;c.toggle('na-empresa',e);document.title=e?T('Vacinas para empresas')+' · Mil Vacinas':titulo;
  if(e){doc.scrollTo({top:0,behavior:'instant'});if(menos.matches)vid.onpause();else vid.play().catch(()=>vid.onpause())}
  else{vid.pause();dispatchEvent(new Event('resize'));const a=h&&$(h.slice(1));requestAnimationFrame(()=>a&&h!=='#empresas'||a&&!yCasa?a.scrollIntoView({behavior:'instant'}):doc.scrollTo({top:yCasa,behavior:'instant'}))}}
// endereços das seções do site anterior continuam funcionando
const antigos={'vaccines-section':'vacinas','home-vaccination':'casa','plan-section':'plano','companies-section':'empresas','team-section':'quem','space-section':'fotos','how-it-works':'na-clinica',contact:'onde',home:'inicio'};
function ancora(){const n=antigos[location.hash.slice(1)];if(n)location.replace('#'+n)}
addEventListener('hashchange',()=>{ancora();pagina()});ancora();pagina();
addEventListener('resize',liga4);document.addEventListener('visibilitychange',liga4);menos.addEventListener('change',liga4);liga4();
