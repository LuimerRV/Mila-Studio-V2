{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

/* Formulario: textos y orden del formulario de Google. En esta propuesta no envía datos. */
const P=[
['¿Qué tipo de proyecto buscas hacer?',['Diseño interior de un espacio','Diseño interior de varios espacios','Remodelación de un espacio','Remodelación integral','Otro']],
['¿Qué tipo de propiedad es?',['Departamento','Casa','Oficina','Otro']],
['¿Cuándo tienes pensado iniciar tu proyecto?',['Lo antes posible','En 1 a 3 meses','En 4 a 6 meses','Más adelante / solo estoy averiguando']],
['¿En qué comuna está la propiedad que quieres remodelar?',['Las Condes','Vitacura','Providencia','Santiago','Ñuñoa','Peñalolén','Otro']],
['¿Cuánto planeas invertir en este proyecto?',['Entre 10 a 25 millones','Entre 25 a 50 millones','Entre 50 a 100 millones','Más de 100 millones']]];
const N=7;let n=0;
$('#pasos').innerHTML=P.map(([q,o],i)=>`<fieldset><legend>${q}</legend><div class="cols${o.length>5?'':' una'}">${o.map((x,j)=>`<label class="op">${x}<input type="radio" name="q${i}" id="q${i}-${j}" value="${x}"></label>`).join('')}${o.includes('Otro')?`<input type="text" id="otro${i}" aria-label="Otro" hidden>`:''}</div></fieldset>`).join('')+
`<fieldset><legend id="lt">Cuéntanos la información más detallada posible acerca del proyecto que estás buscando realizar</legend><textarea id="detalle" aria-labelledby="lt"></textarea></fieldset>
<fieldset><label class="c">Nombre completo<input type="text" id="nombre" autocomplete="name"></label><label class="c">Número de teléfono (con código +56)<input type="tel" id="fono" autocomplete="tel"></label><label class="c">Correo electrónico<input type="email" id="correo" autocomplete="email"></label></fieldset>`;
const F=$$('#pasos fieldset');
const otro=i=>{const e=$('#otro'+i);if(e)e.hidden=$(`[name=q${i}]:checked`)?.value!=='Otro'};
const ver=foco=>{F.forEach((f,i)=>f.hidden=i!==n);$('#paso').textContent=`Paso ${n+1} de ${N}`;$('#barra').style.width=(n+1)/N*100+'%';$('#atras').hidden=!n;$('#sigue').textContent=n===N-1?'Enviar':'Siguiente';$('#error').textContent='';if(foco)(F[n].querySelector('input:checked')||F[n].querySelector('input,textarea')).focus({preventScroll:true})};
const falla=()=>{
  if(n<5){const c=$(`[name=q${n}]:checked`);if(!c)return[F[n].querySelector('input'),'Elige una opción'];if(c.value==='Otro'&&!$('#otro'+n).value.trim())return[$('#otro'+n),'Completa este campo']}
  else for(const e of F[n].querySelectorAll('input,textarea')){const v=e.value.trim();if(!v)return[e,'Completa este campo'];if(e.type==='tel'&&v.replace(/\D/g,'').length<11)return[e,'Revisa el teléfono, con código +56'];if(e.type==='email'&&!/^\S+@\S+\.\S+$/.test(v))return[e,'Revisa el correo electrónico']}};
$('#form').addEventListener('submit',e=>{e.preventDefault();$$('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'));const f=falla();
  if(f){$('#error').textContent=f[1];if(f[0].type!=='radio')f[0].setAttribute('aria-invalid','true');f[0].focus({preventScroll:true});return}
  if(n<N-1){n++;ver(1)}else{const g=$('#form');g.classList.add('gracias');g.innerHTML='<p tabindex="-1">¡Gracias! Nuestro equipo se pondrá en contacto contigo</p>';g.firstChild.focus({preventScroll:true});n=-1}});
$('#atras').addEventListener('click',()=>{n--;ver(1)});
P.forEach((_,i)=>$$(`[name=q${i}]`).forEach(r=>r.addEventListener('change',()=>{otro(i);$('#error').textContent=''})));
const inicio=d=>{if(d&&d.n>=0){n=d.n;for(const[k,v]of d.v||[]){const e=document.getElementById(k);if(e)v===true?e.checked=true:e.value=v}P.forEach((_,i)=>otro(i))}ver()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({n,v:n<0?[]:$$('#form input,#form textarea').filter(e=>e.type==='radio'?e.checked:e.value).map(e=>[e.id,e.type==='radio'?true:e.value])}));
hot?.ready?hot.ready(inicio):inicio(hot?.data);

const T=[['Espacio S','Recibidor','$330.000','$245.000','espacio-s'],['Espacio M','Dormitorio o living o comedor','$480.000','$350.000','espacio-m'],['Pack M','Living + comedor','$850.000','$680.000','pack-m'],['Pack Full','Living + comedor + dormitorio + baño','$1.420.000','$1.090.000','pack-full']];

const raiz=document.documentElement,quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,SALE='cubic-bezier(.2,.7,.2,1)';

/* Pestañas: la foto y los datos se funden al cambiar */
$('#tabs').innerHTML=T.map((t,i)=>`<button type="button" role="tab" id="t${i}" aria-controls="panel">${t[0]}</button>`).join('');
const B=$$('#tabs button');let ti=-1;
const pinta=i=>{const t=T[i];$('#panel').setAttribute('aria-labelledby','t'+i);$('#pesp').textContent=t[1];$('#pval').textContent=t[2];$('#pdes').textContent=t[3];$('#pfoto').src=`img/${t[4]}.jpg`;$('#pfoto').alt='Ejemplo de '+t[0]};
const tab=i=>{if(i===ti)return;B.forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1});const antes=ti;ti=i;if(quieto||antes<0)return pinta(i);
  const f=$('#pfoto'),v=f.cloneNode();v.removeAttribute('id');v.alt='';f.after(v);pinta(i);
  const entra=()=>{v.animate([{opacity:1},{opacity:0}],{duration:600,easing:'ease'}).onfinish=()=>v.remove();f.animate([{scale:1.08},{scale:1}],{duration:1100,easing:SALE})};
  f.decode().then(entra,entra);
  [$('.dato'),$('.valor>div')].forEach((e,k)=>e.animate([{opacity:0,translate:'0 16px'},{opacity:1,translate:'0 0'}],{duration:500,delay:k*70,easing:SALE,fill:'backwards'}))};
B.forEach((b,i)=>{b.addEventListener('click',()=>tab(i));b.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){const j=(i+d+4)%4;tab(j);B[j].focus()}})});tab(0);

/* Menú móvil */
const L=$('.lateral');$('.abre').addEventListener('click',()=>L.showModal());
L.addEventListener('click',e=>{if(e.target.closest('a,.cierra')||e.clientX<L.getBoundingClientRect().left)L.close()});

/* Galería: todas las fotos del proyecto, por ambiente; al tocar una se ve completa */
const G=$('#gal'),V=$('#visor');let serie=[],vi=0;
const abre=(k,amb)=>{serie=[];$('#gtit').textContent=$(`.${k} figcaption span`).textContent;
  $('#gnav').innerHTML=FOTOS[k].map((r,i)=>`<button type="button" data-i="${i}">${r.n}</button>`).join('');
  $('#gfotos').innerHTML=FOTOS[k].map((r,i)=>`<section id="g${i}"><h3>${r.n}</h3><div class="gf">${['a','d'].flatMap(q=>r[q].map(([n,w,h])=>{serie.push([n,r.n,q==='a'?'Antes':'Después']);return`<button type="button" class="t" data-v="${serie.length-1}" style="--r:${(w/h).toFixed(3)}"><img src="img/m/${n}.jpg" width="${w}" height="${h}" alt="${r.n}, ${q==='a'?'antes':'después'}" loading="lazy"><span class="et">${q==='a'?'Antes':'Después'}</span></button>`})).join('')}</div></section>`).join('');
  V.hidden=true;G.showModal();G.scrollTop=0;if(amb)$('#g'+amb).scrollIntoView({behavior:'instant'});fija=true;activa(amb);clearTimeout(suelta);suelta=setTimeout(()=>fija=false,200);
  if(!quieto){const y=innerHeight;[...G.querySelectorAll('.gcab>h2,.gcab>nav,#gfotos h3,#gfotos .t')].filter(e=>{const r=e.getBoundingClientRect();return r.top<y&&r.bottom>0}).forEach((e,i)=>e.animate([{opacity:0,transform:'translateY(36px)'},{opacity:1,transform:'none'}],{duration:700,delay:260+Math.min(i,9)*60,easing:SALE,fill:'backwards'}))}};
/* ambiente activo: el que se tocó o el que se está viendo al bajar */
let fija=false,suelta;
const activa=i=>$$('#gnav button').forEach((b,k)=>{if(k!==i)return b.removeAttribute('aria-current');if(b.getAttribute('aria-current'))return;b.setAttribute('aria-current','true');const n=$('#gnav');n.scrollTo({left:b.offsetLeft-n.offsetLeft-20,behavior:quieto?'instant':'smooth'})});
G.addEventListener('scroll',()=>{clearTimeout(suelta);if(fija){suelta=setTimeout(()=>fija=false,160);return}
  const L=$$('#gfotos section'),y=$('.gcab').getBoundingClientRect().bottom+innerHeight*.25;activa(G.scrollTop+G.clientHeight>=G.scrollHeight-4?L.length-1:Math.max(0,L.findLastIndex(e=>e.getBoundingClientRect().top<=y)))},{passive:true});
const ve=i=>{vi=(i+serie.length)%serie.length;const[n,a,e]=serie[vi];$('#vimg').src=`img/${n}.jpg`;$('#vimg').alt=`${a}, ${e.toLowerCase()}`;$('#vtxt').textContent=`${a}, ${e.toLowerCase()} (${vi+1} de ${serie.length})`;V.hidden=false;if(!quieto)$('#vimg').animate([{opacity:0,scale:.98},{opacity:1,scale:1}],{duration:350,easing:'ease'})};
addEventListener('click',e=>{const b=e.target.closest('main [data-g]');if(b)abre(b.dataset.g,+b.dataset.a||0)});
G.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.v){ve(+b.dataset.v);$('.sig').focus()}else if(b.dataset.i){fija=true;activa(+b.dataset.i);clearTimeout(suelta);suelta=setTimeout(()=>fija=false,300);$('#g'+b.dataset.i).scrollIntoView({behavior:quieto?'instant':'smooth'})}else if(b.matches('.ant'))ve(vi-1);else if(b.matches('.sig'))ve(vi+1);else if(b.closest('.visor'))V.hidden=true;else G.close()});
G.addEventListener('cancel',e=>{if(!V.hidden){e.preventDefault();V.hidden=true}});
G.addEventListener('keydown',e=>{if(!V.hidden&&e.key==='ArrowRight')ve(vi+1);if(!V.hidden&&e.key==='ArrowLeft')ve(vi-1)});
let tx=0;V.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});V.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)ve(vi+(d<0?1:-1))});

/* Acordeón de Proyecto digital: abre y cierra con suavidad, y al abrir uno se cierra el otro */
const acor=$$('.inc details'),LENTO={duration:650,easing:'cubic-bezier(.4,0,.2,1)'};acor.forEach(d=>d.removeAttribute('name'));
const mueveAcor=(d,abrir)=>{const p=d.lastElementChild,de=d.offsetHeight,op=d.open?+getComputedStyle(p).opacity:0;d.anim?.forEach(a=>a.cancel());d.anim=null;d.open=true;d.classList.toggle('ab',abrir);
  const hasta=abrir?d.offsetHeight:d.offsetHeight-p.offsetHeight,fin=()=>{d.anim=null;d.style.overflow='';if(!abrir)d.open=false};if(quieto)return fin();
  d.style.overflow='hidden';const h=d.animate([{height:de+'px'},{height:hasta+'px'}],{...LENTO,fill:'forwards'}),o=p.animate([{opacity:op},{opacity:abrir?1:0}],{...LENTO,fill:'forwards'});d.anim=[h,o];h.onfinish=()=>{fin();h.cancel();o.cancel()}};
acor.forEach(d=>d.firstElementChild.addEventListener('click',e=>{e.preventDefault();const abrir=!d.classList.contains('ab');acor.forEach(x=>{if(x!==d&&x.classList.contains('ab'))mueveAcor(x,false)});mueveAcor(d,abrir)}));

/* Carrusel de proyectos: se desliza con el dedo, las flechas o el teclado */
const car=$('.car'),S=[...car.children],bv=$('.mando .ver'),fl=$$('.fl');let ci=0;
const lee=()=>{const max=car.scrollWidth-car.clientWidth,x=car.scrollLeft,o=S[0].offsetLeft;ci=max>0&&x>max-4?S.length-1:S.reduce((m,e,j)=>Math.abs(e.offsetLeft-o-x)<Math.abs(S[m].offsetLeft-o-x)?j:m,0);
  $('.mando b i').style.width=(ci+1)/S.length*100+'%';fl[0].disabled=!ci;fl[1].disabled=ci===S.length-1;bv.dataset.g=S[ci].className;bv.querySelector('b').textContent=S[ci].dataset.total};
const va=d=>car.scrollTo({left:S[Math.max(0,Math.min(S.length-1,ci+d))].offsetLeft-S[0].offsetLeft,behavior:quieto?'instant':'smooth'});
car.addEventListener('scroll',lee,{passive:true});addEventListener('resize',lee);fl.forEach((b,i)=>b.addEventListener('click',()=>va(i?1:-1)));lee();
car.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d&&e.target===car){e.preventDefault();va(d)}});

/* Título de portada: entra línea por línea */
const h1=$('h1'),texto=h1.textContent;
const lineas=anima=>{h1.innerHTML=texto.split(' ').map(p=>`<span>${p}</span>`).join(' ');const g=[];let y=null;[...h1.children].forEach(e=>{if(y===null||Math.abs(e.offsetTop-y)>8){g.push([]);y=e.offsetTop}g.at(-1).push(e.textContent)});
  h1.innerHTML=g.map(l=>`<span class="l"><span>${l.join(' ')}</span></span>`).join(' ');
  if(anima&&!quieto)[...h1.children].forEach((l,i)=>l.firstChild.animate([{transform:'translateY(135%) rotate(3deg)',transformOrigin:'0 100%'},{transform:'none',transformOrigin:'0 100%'}],{duration:1100,delay:600+i*120,easing:SALE,fill:'backwards'}))};
let an=innerWidth;addEventListener('resize',()=>{if(innerWidth!==an){an=innerWidth;lineas(false)}});

/* Títulos de sección: entran línea por línea, igual que la portada, y luego vuelven a su texto normal */
const titulo=h=>{if(quieto||h.sube)return;h.sube=true;const orig=h.innerHTML,g=[];let y=null;h.innerHTML=orig.replace(/<br>/g,' <br>').split(/\s+/).filter(Boolean).map(p=>p==='<br>'?p:`<span>${p}</span>`).join(' ');
  h.querySelectorAll('span').forEach(e=>{if(y===null||Math.abs(e.offsetTop-y)>8){g.push([]);y=e.offsetTop}g.at(-1).push(e.textContent)});
  h.innerHTML=g.map(l=>`<span class="l"><span>${l.join(' ')}</span></span>`).join(' ');const fin=()=>{h.innerHTML=orig;h.sube=false};
  Promise.all([...h.children].map((l,i)=>l.firstChild.animate([{transform:'translateY(135%) rotate(3deg)',transformOrigin:'0 100%'},{transform:'none',transformOrigin:'0 100%'}],{duration:1100,delay:i*120,easing:SALE,fill:'backwards'}).finished)).then(fin,fin)};

/* Cómo trabajamos: la escena avanza hacia el lado con el scroll y la línea enciende cada paso al llegar */
const CALMA=260;/* ms de amortiguación: más alto, más suave */
const como=$('.como'),pista=$('.pista'),pans=$$('article.pan'),num=pans.map(a=>a.querySelector('b')),vistas=pans.map(a=>a.querySelector('img')),via=$('.via'),guiaje=$('.guiaje');let nodos=[],medida='',lleva=0,anda=false,previo=0;
const lim=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mez=(a,b,t)=>a+(b-a)*t;
const traza=()=>{const L=pista.offsetWidth,H=pista.offsetHeight,m=L+'|'+H;if(m===medida)return;medida=m;const y=H*parseFloat(getComputedStyle(como).getPropertyValue('--ly'));nodos=[[0,y]];
  pans.forEach((a,i)=>{const n=num[i],x=a.offsetLeft+n.offsetLeft,w=n.offsetWidth;nodos.push([x,y],[x+w/2,y-n.offsetHeight],[x+w,y])});nodos.push([L,y]);
  const d='M'+nodos.map(q=>q.join(' ')).join('L'),g=$('#gvia'),[a,b,c]=pans.map(e=>e.offsetLeft/L);via.querySelectorAll('path').forEach(q=>q.setAttribute('d',d));g.setAttribute('x2',L);
  g.innerHTML=[['#efd845',0],['#efd845',a],['#000',a],['#000',b],['#efd845',b],['#efd845',c],['#000',c],['#000',1]].map(([k,x])=>`<stop offset="${x}" stop-color="${k}"/>`).join('')};
const mueve=p=>{traza();const A=como.offsetWidth,L=pista.offsetWidth,s=(L-A)*lim((p-.03)/.9),t=Math.min(L,s+A*mez(.12,1,p*.45+.55*lim((p-.8)/.2)));
  pista.style.transform=`translate3d(${-s}px,0,0)`;via.lastElementChild.style.clipPath=`inset(-40px ${L-t}px -40px 0)`;
  const i=Math.max(1,nodos.findIndex(q=>q[0]>=t)),a=nodos[i-1],b=nodos[i];guiaje.style.transform=`translate(${t}px,${mez(a[1],b[1],(t-a[0])/(b[0]-a[0]||1))}px) rotate(${Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI+90}deg)`;guiaje.style.background=t<pans[0].offsetLeft||t>pans[1].offsetLeft&&t<pans[2].offsetLeft?'var(--y)':'#000';
  pans.forEach((e,j)=>{const ve=e.offsetLeft-s<A*(innerWidth<861?.62:.52);if(ve!==e.classList.contains('ve')){e.classList.toggle('ve',ve);if(ve)titulo(e.firstElementChild)}e.classList.toggle('on',t>e.offsetLeft+num[j].offsetLeft);vistas[j].style.translate=lim((e.offsetLeft-s)/A,-1,1)*9+'% 0'})};
const quiere=()=>{const r=como.getBoundingClientRect();return lim(-r.top/Math.max(1,r.height-innerHeight))};
const cuadro=t=>{const dt=Math.min(t-previo,50),q=quiere();previo=t;lleva=quieto?q:lleva+(q-lleva)*(1-Math.exp(-dt/CALMA));if(Math.abs(q-lleva)<.0004){lleva=q;anda=false}mueve(lleva);if(anda)requestAnimationFrame(cuadro)};
const avanza=()=>{if(como.getBoundingClientRect().top<innerHeight*2)vistas.forEach(e=>e.loading='eager');if(!anda&&(quiere()!==lleva||medida!==pista.offsetWidth+'|'+pista.offsetHeight)){anda=true;previo=performance.now();requestAnimationFrame(cuadro)}};
const baja=()=>{document.querySelector('.menu').classList.toggle('baja',scrollY>40);avanza()};
let pide=false;addEventListener('scroll',()=>{if(!pide){pide=true;requestAnimationFrame(()=>{pide=false;baja()})}},{passive:true});addEventListener('resize',baja);

/* Conteo de los datos, junto con las fotos de Quiénes somos */
const DURA=4200,pila=$$('.pila img'),cifras=$$('.datos [data-n]');
/* Las fotos de Quiénes somos se cargan y preparan antes de llegar: así ningún barrido parte sin su foto */
let listas;const prepara=()=>listas??=Promise.race([Promise.all(pila.map(e=>{e.loading='eager';return e.decode().catch(()=>{})})),new Promise(r=>setTimeout(r,6000))]);
const cerca=new IntersectionObserver(([x])=>{if(x.isIntersecting){cerca.disconnect();prepara()}},{rootMargin:'250% 0px'});if(!quieto)cerca.observe($('.retrato'));
const cuentan=C=>{const t0=performance.now()+300;const f=t=>{const k=lim((t-t0)/DURA),z=1-(1-k)**1.6;C.forEach(e=>e.textContent=Math.round(e.dataset.n*z));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
/* cada foto va en una capa que sube mientras la foto baja lo mismo: se ve quieta y se descubre. Un barrido empieza cuando termina el anterior */
const PASO=620,FINAL=1200,capas=quieto?[]:pila.slice(1).map(e=>{const c=document.createElement('span');c.className='capa';e.before(c);c.append(e);return c});
const barre=()=>capas.forEach((c,i)=>{const o={duration:i===capas.length-1?FINAL:PASO,delay:300+i*PASO,easing:'cubic-bezier(.45,0,.2,1)',fill:'both'};
  c.firstChild.animate([{transform:'translateY(-100%)'},{transform:'translateY(0)'}],o);const a=c.animate([{transform:'translateY(100%)'},{transform:'translateY(0)'}],o);if(i===capas.length-1)a.onfinish=()=>{c.classList.add('fin');[c,c.firstChild].forEach(e=>e.getAnimations().forEach(x=>x.cancel()));capas.slice(0,-1).forEach(e=>e.remove())}});

/* Entradas: todo sube al aparecer, una sola vez */
let ojo;const sel='.cab>*,.lista li,.iconos li,.proy .par,.proy figcaption,.car,.mando,.retrato,.nos .texto>*,.marca,.digital>h2,.consiste>*,.tabs,.panel,.lf,.cierre>*,.legal';
const entradas=()=>{ojo?.disconnect();$$('.espera').forEach(e=>e.classList.remove('espera'));if(quieto)return;cifras.forEach(e=>e.textContent=0);
  ojo=new IntersectionObserver(L=>{let i=0;L.forEach(x=>{const e=x.target;if(!x.isIntersecting&&x.boundingClientRect.bottom>=0)return;ojo.unobserve(e);e.classList.remove('espera');if(!x.isIntersecting)return;if(e.matches('h2'))return titulo(e);
    e.animate([{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:850,delay:Math.min(i++,9)*70,easing:SALE,fill:'backwards'})})},{threshold:.1});
  $$(sel).forEach(e=>{e.classList.add('espera');ojo.observe(e)});
  $$('.pot,.pares,.como').forEach(e=>cun.observe(e));cor.observe($('.retrato'))};
const cun=new IntersectionObserver(L=>L.forEach(x=>{if(x.isIntersecting){cun.unobserve(x.target);x.target.classList.add('sube')}}),{threshold:.02});
/* en celular los números están más abajo que la foto: cuentan al aparecer */
const num2=new IntersectionObserver(([x])=>{if(x.isIntersecting){num2.disconnect();cuentan(cifras)}},{threshold:.6});
/* quiénes somos: entra el bloque, sube el conteo y con él pasan los espacios hasta llegar a Camila */
const cor=new IntersectionObserver(([x])=>{if(x.isIntersecting){cor.disconnect();x.target.classList.add('sube');const movil=innerWidth<861;prepara().then(()=>{barre();if(!movil)cuentan(cifras)});if(movil)num2.observe($('.datos'))}},{threshold:.35});
if(quieto)$$('.retrato,.pot,.pares,.como').forEach(e=>e.classList.add('sube'));

/* Enlaces al formulario y al inicio: la portada queda fija detrás al bajar y el navegador cree que ya está a la vista, así que el destino se calcula aquí */
addEventListener('click',e=>{const a=e.target.closest('a[href="#form"],a[href="#inicio"]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();
  const f=$('#form'),y=a.hash==='#inicio'||f.offsetTop+f.offsetHeight<=innerHeight+4?0:f.offsetTop-84;
  requestAnimationFrame(()=>{scrollTo({top:y,behavior:quieto?'instant':'smooth'});if(a.hash==='#form'){f.tabIndex=-1;f.style.outline='none';f.focus({preventScroll:true})}})});

/* Rueda suave */
if(!quieto){const SUAVE=130;let y=0,meta=0,corre=false,antes=0;
const paso=t=>{if(!corre)return;const dt=Math.min(t-antes,50);antes=t;y+=(meta-y)*(1-Math.exp(-dt/SUAVE));if(Math.abs(meta-y)<.5){y=meta;corre=false}scrollTo({top:y,behavior:'instant'});if(corre)requestAnimationFrame(paso)};
addEventListener('wheel',e=>{if($('dialog[open]')||e.ctrlKey||e.metaKey||e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;const c=e.target.closest?.('textarea');if(c&&c.scrollHeight>c.clientHeight)return;
  e.preventDefault();if(!corre)y=meta=scrollY;meta=Math.max(0,Math.min(raiz.scrollHeight-innerHeight,meta+e.deltaY*(e.deltaMode===1?40:e.deltaMode===2?innerHeight:1)));if(!corre){corre=true;antes=performance.now();requestAnimationFrame(paso)}},{passive:false});
['pointerdown','keydown','click','touchstart'].forEach(k=>addEventListener(k,()=>corre=false,{passive:true,capture:true}))}

/* Entrada de la portada: sube el texto y el formulario entra desde la derecha (en celular aparece suave) */
const portada=()=>{if(quieto)return;$('.titulo p').animate([{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:850,delay:1000,easing:SALE,fill:'backwards'});
  const f=$('.form'),m=innerWidth<861;f.animate(m?[{opacity:0},{opacity:1}]:[{transform:`translateX(${innerWidth-f.getBoundingClientRect().left+20}px)`},{transform:'none'}],{duration:1200,delay:m?0:750,easing:SALE,fill:'backwards'})};

(document.fonts?.ready||Promise.resolve()).then(()=>{lineas(true);portada();entradas();baja()});
}
