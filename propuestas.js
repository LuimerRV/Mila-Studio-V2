/* Temporal: 3 propuestas nuevas para Cómo trabajamos. Al elegir una se quita este archivo y propuestas.css */
{
const base=document.querySelector('.como'),cab=base.querySelector('.cab').outerHTML,calma=matchMedia('(prefers-reduced-motion:reduce)').matches;
const D=[...base.querySelectorAll('.ps')].map(l=>({t:l.querySelector('h3').lastChild.textContent,p:l.querySelector('p').textContent,s:l.querySelector('small').textContent}));
const F=[['alta-1a1','Living vacío antes de comenzar, proyecto Alta Vista'],['paso-diseno','Mesa de trabajo con apuntes y referencias'],['alta-1d1','El mismo living terminado, proyecto Alta Vista']];
const img=i=>`<img src="img/${F[i][0]}.jpg" alt="${F[i][1]}">`;
const nueva=(c,h)=>{const s=document.createElement('section');s.className='como nv '+c;s.hidden=true;s.innerHTML=`<div class="fija">${h}</div>`;return s};
const lim=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),tramo=(p,a,b)=>lim((p-a)/(b-a)),suave=t=>t<.5?4*t**3:1-(-2*t+2)**3/2,mez=(a,b,t)=>a+(b-a)*t;
const activa=(L,n,hasta)=>L.forEach((e,i)=>e.classList.toggle('on',hasta?i<=n:i===n));

/* 1. Portal: la línea llega a cada parada y su triángulo se abre hacia el espacio siguiente */
const v1=nueva('n1',`<div class="f">${img(0)}</div><div class="ama"></div><div class="f f2">${img(1)}</div><div class="ama"></div><div class="f">${img(2)}</div>${cab}
<div class="lin" aria-hidden="true"><i></i>${D.map((d,i)=>`<b>${i+1}</b>`).join('')}<u></u></div>
<ol class="txt">${D.map((d,i)=>`<li><h3><b>${i+1}</b><span>${d.t}</span></h3><div><p>${d.p}</p><small>${d.s}</small></div></li>`).join('')}</ol>`);
{const f=[...v1.querySelectorAll('.f')],am=[...v1.querySelectorAll('.ama')],lin=v1.querySelector('.lin'),ll=lin.querySelector('i'),par=[...lin.querySelectorAll('b')],tip=lin.querySelector('u'),T=[...v1.querySelectorAll('.txt li')];
const tri=(x,y,s)=>`polygon(${x}px ${y-1.25*s}px,${x+s}px ${y+.75*s}px,${x-s}px ${y+.75*s}px)`;
v1.pinta=p=>{const W=v1.offsetWidth,H=v1.firstElementChild.offsetHeight,y=lin.offsetTop,g=T[0].parentNode.offsetLeft,X=[g+10,W*.5,W-g-10],B=2.3*(W+H);
  const e=[tramo(p,.34,.54),tramo(p,.72,.92)],x=p<.34?mez(X[0],X[1],suave(tramo(p,.05,.33))):p<.72?mez(X[1],X[2],suave(tramo(p,.5,.71))):mez(X[2],W+20,tramo(p,.88,.97));
  e.forEach((k,i)=>{const c=suave(k)*.55+k*.45,s=k?12*(B/12)**c:0,s2=k?12*(B/12)**lim(c*1.09+.03):0;f[i+1].style.clipPath=tri(X[i+1],y,s);am[i].style.clipPath=tri(X[i+1],y,s2);f[i+1].firstElementChild.style.scale=1.35-.35*k;f[i].firstElementChild.style.scale=i?1+.12*k:1.06+.14*k+.06*tramo(p,0,.34)});
  ll.style.width=x+'px';tip.style.left=x+'px';par.forEach((b,i)=>{b.style.left=X[i]+'px';b.classList.toggle('on',x>=X[i]-1)});activa(T,e[1]>.72?2:e[1]>.22?-1:e[0]>.72?1:e[0]>.22?-1:0)}}

/* 2. Recorrido: la escena avanza hacia el lado siguiendo una línea que sube y baja como el triángulo del logo */
const v2=nueva('n2',`<div class="pista"><div class="pan p0">${cab}</div>${D.map((d,i)=>`<article class="pan p${i+1}"><h3>${d.t}</h3><div class="foto6">${img(i)}</div><b>${i+1}</b><div class="dat"><p>${d.p}</p><small>${d.s}</small></div></article>`).join('')}<svg class="via" aria-hidden="true"><defs><linearGradient id="gvia" gradientUnits="userSpaceOnUse" y1="0" y2="0"></linearGradient></defs><path class="gh"/><g><path class="vi2" stroke="url(#gvia)"/></g></svg><i class="cab2" aria-hidden="true"></i></div>`);
{const pista=v2.querySelector('.pista'),A=[...v2.querySelectorAll('article')],via=v2.querySelector('.via'),pt=[...via.querySelectorAll('path')],gr=via.querySelector('linearGradient'),ca=v2.querySelector('.cab2'),N=A.map(a=>a.querySelector('b')),fo=A.map(a=>a.querySelector('img'));let P=[],m='';
const arma=()=>{const TW=pista.offsetWidth,H=pista.offsetHeight,k=TW+'|'+H;if(k===m)return;m=k;const y=H*parseFloat(getComputedStyle(v2).getPropertyValue('--ly'));P=[[0,y]];A.forEach((a,i)=>{const n=N[i],x=a.offsetLeft+n.offsetLeft,w=n.offsetWidth;P.push([x,y],[x+w/2,y-n.offsetHeight],[x+w,y])});P.push([TW,y]);
  const d='M'+P.map(q=>q.join(' ')).join('L');pt.forEach(q=>q.setAttribute('d',d));gr.setAttribute('x2',TW);gr.innerHTML=[['#efd845',0],['#efd845',A[1].offsetLeft],['#000',A[1].offsetLeft],['#000',A[2].offsetLeft],['#efd845',A[2].offsetLeft],['#efd845',TW]].map(([c,x])=>`<stop offset="${x/TW}" stop-color="${c}"/>`).join('')};
v2.pinta=p=>{arma();const W=v2.offsetWidth,TW=pista.offsetWidth,s=(TW-W)*tramo(p,.03,.93),t=Math.min(TW,s+W*mez(.12,1,p*.45+.55*tramo(p,.8,1)));pista.style.transform=`translate3d(${-s}px,0,0)`;via.lastElementChild.style.clipPath=`inset(-40px ${TW-t}px -40px 0)`;
  let i=P.findIndex(q=>q[0]>=t);if(i<1)i=1;const a=P[i-1],b=P[i],y=mez(a[1],b[1],(t-a[0])/(b[0]-a[0]||1));ca.style.transform=`translate(${t}px,${y}px) rotate(${Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI+90}deg)`;ca.style.background=t>A[1].offsetLeft&&t<A[2].offsetLeft?'#000':'var(--y)';
  A.forEach((e,j)=>{e.classList.toggle('ve',e.offsetLeft-s<W*(innerWidth<861?.62:.52));e.classList.toggle('on',t>e.offsetLeft+N[j].offsetLeft);fo[j].style.translate=lim((e.offsetLeft-s)/W,-1,1)*9+'% 0'})}}

/* 3. Capas: cada paso sube y se apila sobre el anterior; la línea pasa de una lámina a la siguiente */
const v3=nueva('n3',`${cab}<ol class="pila">${D.map((d,i)=>`<li style="--i:${i}"><div class="lomo"><b>${i+1}</b><h3>${d.t}</h3><small>${d.s}</small></div><p>${d.p}</p><div class="foto7">${img(i)}</div><i aria-hidden="true"></i></li>`).join('')}</ol>`);
{const L=[...v3.querySelectorAll('.pila li')],pila=v3.querySelector('.pila');
v3.pinta=p=>{const H=pila.offsetHeight,e=[1,suave(tramo(p,.18,.46)),suave(tramo(p,.56,.84))],fin=[[0,.24],[.4,.62],[.78,.97]];
  L.forEach((l,i)=>{const lo=l.firstElementChild.offsetHeight;l.style.transform=`translate3d(0,${mez(H+40,i*lo,e[i])}px,0)`;l.style.setProperty('--l',tramo(p,...fin[i]).toFixed(4));const tapa=i<2?e[i+1]:0;l.querySelector('img').style.scale=1.22-.22*e[i]+.1*tapa;l.querySelector('p').style.opacity=lim(1-1.5*tapa)});activa(L,e[2]>.45?2:e[1]>.45?1:0,true)}}
base.after(v1,v2,v3);

/* motor: el avance sigue al scroll con amortiguación */
const V=[v1,v2,v3];let cual=0,va=0,corre=false,antes=0;
const meta=()=>{const r=V[cual].getBoundingClientRect();return lim(-r.top/Math.max(1,r.height-innerHeight))};
const cuadro=t=>{const dt=Math.min(t-antes,50),q=meta();antes=t;va=calma?q:va+(q-va)*(1-Math.exp(-dt/260));if(Math.abs(q-va)<.0004){va=q;corre=false}V[cual].pinta(va);if(corre)requestAnimationFrame(cuadro)};
const mueve=()=>{if(!corre){corre=true;antes=performance.now();requestAnimationFrame(cuadro)}};addEventListener('scroll',mueve,{passive:true});addEventListener('resize',()=>V[cual].pinta(va));

/* selector */
base.hidden=true;base.removeAttribute('id');
const bar=document.createElement('div');bar.className='barra';bar.hidden=true;bar.setAttribute('role','group');bar.setAttribute('aria-label','Propuestas para Cómo trabajamos');
bar.innerHTML=['Portal','Recorrido','Capas'].map((t,i)=>`<button type="button" data-v="${i}">${i+1} ${t}</button>`).join('');document.body.append(bar);
const pone=(i,m)=>{cual=i;V.forEach((s,j)=>{s.hidden=i!==j;s.removeAttribute('id')});V[i].id='como-trabajamos';bar.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));if(m)scrollBy({top:V[i].getBoundingClientRect().top,behavior:'instant'});va=meta();V[i].pinta(va)};
bar.addEventListener('click',e=>{const b=e.target.closest('button');if(b)pone(+b.dataset.v,true)});pone(0);
document.fonts?.ready.then(()=>V[cual].pinta(va));
const vis=new Map(),mira=new IntersectionObserver(L=>{L.forEach(x=>vis.set(x.target,x.isIntersecting));bar.hidden=![...vis.values()].some(Boolean)},{rootMargin:'-25% 0px'});V.forEach(s=>mira.observe(s));
}
