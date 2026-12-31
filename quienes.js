/* Temporal: 3 propuestas para Quiénes somos. Al elegir una se integra y se quitan este archivo y quienes.css */
{
const base=document.querySelector('#nosotros'),calma=matchMedia('(prefers-reduced-motion:reduce)').matches,q=s=>base.querySelector(s);
const [p1,p2]=[...base.querySelectorAll('.texto>p')].map(p=>p.innerHTML),li=q('.tri').innerHTML,alt=q('.retrato img').alt;
const marca=`<p class="marca en">${q('.marca').textContent}</p>`,h2='<h2 class="en" style="--i:1">Quiénes somos</h2>',P1=`<p class="p1 en" style="--i:2">${p1}</p>`,P2=`<p class="p2x en" style="--i:3">${p2}</p>`,L=`<ul class="tri dos en" style="--i:4">${li}</ul>`,B='<a class="btn en" style="--i:5" href="#form">Quiero cotizar mi remodelación</a>';
const foto=(c='',a=alt)=>`<img class="${c}" src="img/camila.jpg" width="1086" height="1448" alt="${a}">`;
const datos='<dl><div class="en" style="--i:3"><dt>años de experiencia</dt><dd><span data-c="10">10</span></dd></div><div class="en" style="--i:4"><dt>espacios diseñados</dt><dd>+<span data-c="100">100</span></dd></div></dl>';
const nueva=(c,h)=>{const s=document.createElement('section');s.className='qs '+c;s.hidden=true;s.innerHTML=h;base.before(s);return s};
const lim=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mez=(a,b,t)=>a+(b-a)*t;
const esp=['alta-1d1','jeronimo-1d1','foster-1d1','abe-1d1','alta-3d1','jeronimo-2d1','abe-2d1'];

const V=[
nueva('qa',`<div class="afi">${foto('tinta')}<div class="luz" aria-hidden="true">${foto('','')}</div></div><div class="cab2">${marca}${h2}</div><div class="cu">${P1}${P2}${L}${B}</div>${datos}`),
nueva('qv',`<div class="caja"><div class="cu">${marca}${h2}${P1}${P2}${L}${B}</div><div class="vent">${foto()}</div></div>${datos}`),
nueva('qc',`<i class="fran" aria-hidden="true"></i><div class="cab2">${marca}${h2}</div>${P1}<div class="pila">${esp.map(n=>`<img src="img/m/${n}.jpg" alt="">`).join('')}${foto()}</div>${datos}<div class="ba"><div class="iz">${P2}${B}</div>${L}</div>`)];
let cual=0,turno=0,corre=false,antes=0,va=0;

/* conteo: en la 3 cada tramo del conteo trae un espacio y al final aparece Camila */
const cuenta=s=>{const yo=++turno,C=[...s.querySelectorAll('[data-c]')],I=[...s.querySelectorAll('.pila img')],dur=I.length?4200:2600,t0=performance.now()+400;
  if(calma){I.at(-1)?.classList.add('ya');return}
  C.forEach(e=>e.textContent=0);const f=t=>{if(yo!==turno)return;const k=lim((t-t0)/dur),z=I.length?1-(1-k)**1.6:1-(1-k)**3;C.forEach(e=>e.textContent=Math.round(e.dataset.c*z));I.forEach((e,i)=>{if(k>=i/(I.length-1)*.94)e.classList.add('ya')});if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
/* 1: un triángulo a color cruza el afiche al entrar y después sigue al cursor */
const afi=V[0].querySelector('.afi'),luz=afi.querySelector('.luz');let m={x:-.7,v:.45,s:1},d={x:0,v:0,s:0},cruce=0;
afi.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=afi.getBoundingClientRect();if(cruce>=0)return;d={x:(e.clientX-r.left)/r.width,v:(e.clientY-r.top)/r.height,s:.6};if(m.s<.02){m.x=d.x;m.v=d.v}mueve()});
afi.addEventListener('pointerleave',()=>{d.s=0;mueve()});
/* 2: la ventana parte como el triángulo del logo y se abre al bajar */
const caja=V[1].querySelector('.vent'),vf=caja.querySelector('img');
const abre=()=>{const r=caja.getBoundingClientRect(),h=innerHeight;return lim((h*.82-r.top)/(h*.62))};
const pinta=()=>{if(cual===0){const w=afi.offsetWidth,h=afi.offsetHeight,p=lim((innerHeight-afi.getBoundingClientRect().top)/(innerHeight+h));luz.style.cssText=`--x:${m.x*w}px;--v:${m.v*h}px;--s:${m.s*h}px`;afi.querySelectorAll('img').forEach(i=>i.style.translate=`0 ${mez(-3.4,3.4,p)}%`)}
  if(cual===1){const t=va;caja.style.clipPath=`polygon(${mez(50,24,t)}% ${mez(18,0,t)}%,${mez(50,100,t)}% ${mez(18,0,t)}%,${mez(86,100,t)}% ${mez(86,100,t)}%,${mez(14,0,t)}% ${mez(86,100,t)}%)`;vf.style.scale=mez(1.22,1,t)}};
const cuadro=t=>{const dt=Math.min(t-antes,50);antes=t;let r=0;const k=calma?1:1-Math.exp(-dt/320);
  if(cual===0&&V[0].classList.contains('vivo')&&cruce>=0){cruce+=dt;const z=lim((cruce-900)/3400),e=.5-Math.cos(z*Math.PI)/2;m={x:mez(-.7,1.7,e),v:.45,s:1};r=1;if(z===1||calma){cruce=-1;m.s=0;d={...m}}}
  else if(cual===0)for(const c in m){m[c]+=(d[c]-m[c])*k;r=Math.max(r,Math.abs(d[c]-m[c]))}
  if(cual===1){const a=abre();va+=(a-va)*k;r=Math.abs(a-va)}
  pinta();corre=r>.0008;if(corre)requestAnimationFrame(cuadro)};
const mueve=()=>{if(!corre){corre=true;antes=performance.now();requestAnimationFrame(cuadro)}};addEventListener('scroll',mueve,{passive:true});addEventListener('resize',mueve);

/* entrada: una vez por propuesta, y se repite al elegirla en el selector */
const entra=new IntersectionObserver(L=>L.forEach(x=>{if(x.isIntersecting&&!x.target.classList.contains('vivo')){x.target.classList.add('vivo');cuenta(x.target);mueve()}}),{rootMargin:'0px 0px -30% 0px'});
const bar=document.createElement('div');bar.className='barra';bar.hidden=true;bar.setAttribute('role','group');bar.setAttribute('aria-label','Propuestas para Quiénes somos');
bar.innerHTML=['Afiche','Ventana','100 espacios'].map((t,i)=>`<button type="button" data-v="${i}">${i+1} ${t}</button>`).join('');document.body.append(bar);
const pone=(i,ir)=>{cual=i;turno++;V.forEach((s,j)=>{entra.unobserve(s);s.hidden=i!==j;s.removeAttribute('id');s.classList.remove('vivo');s.querySelectorAll('.ya').forEach(e=>e.classList.remove('ya'))});V[i].id='nosotros';m={x:-.7,v:.45,s:1};cruce=0;va=0;
  bar.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));if(ir)scrollTo({top:V[i].getBoundingClientRect().top+scrollY-80,behavior:'instant'});pinta();requestAnimationFrame(()=>requestAnimationFrame(()=>{entra.observe(V[i]);mueve()}))};
bar.addEventListener('click',e=>{const b=e.target.closest('button');if(b)pone(+b.dataset.v,true)});
base.hidden=true;base.removeAttribute('id');pone(0);
const vis=new Map(),mira=new IntersectionObserver(L=>{L.forEach(x=>vis.set(x.target,x.isIntersecting));bar.hidden=![...vis.values()].some(Boolean)},{rootMargin:'-20% 0px'});V.forEach(s=>mira.observe(s));
}
