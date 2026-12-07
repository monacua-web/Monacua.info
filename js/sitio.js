{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const L={tueste:'img/marca-tueste.png',monacua:'img/logo-monacua.png',claritas:'img/marca-claritas.png',logik:'img/marca-logik.png'};

/* datos */
const BR=[
 {id:'tueste',c:'var(--tueste)',lg:L.tueste,n:'Tueste',tg:'Café y experiencias',s:'Tueste comercializa café y desarrolla experiencias alrededor de la cultura cafetera. Su café insignia, 1840, nace en la finca La Esperanza, administrada por Monacua.',
  body:'<p>A través de <b>Tueste Tree</b>, el cultivo en Tres Esquinas conecta la siembra de café para comercialización con la experiencia de adopción de cafetos.</p><ul><li>1840 · café insignia <span class="st s-ok">En operación</span></li><li>Tueste Tree · adopción de cafetos <span class="st s-ok">En operación</span></li><li>Experiencias de café <span class="st s-ok">En operación</span></li></ul>'},
 {id:'monacua',c:'var(--peri2)',lg:L.monacua,n:'Monacua',tg:'Hielo y administración de fincas',s:'Monacua comercializa hielo y administra las fincas Tres Esquinas y La Esperanza.',
  body:'<p>Su actividad conecta la gestión de negocios con el desarrollo agrícola que da origen a productos y proyectos de Tueste.</p><p>Opera una planta de agua y hielo en Circasia, Quindío, con capacidad instalada de 20 toneladas diarias y aljibe propio. <a href="#planta" data-close>Ver planta</a></p>'},
 {id:'claritas',c:'var(--claritas)',lg:L.claritas,cl:1,n:'Claritas',tg:'Trayectoria en hielo',s:'Claritas forma parte de la trayectoria del grupo en el negocio del hielo y en la atención de necesidades de abastecimiento de clientes comerciales.',
  body:''},
 {id:'logik',c:'var(--logik)',lg:L.logik,n:'Logik Pro',tg:'Gestión, entretenimiento e IA',s:'Logik Pro conecta gestión, entretenimiento e inteligencia artificial. Representa artistas, opera como sello discográfico, desarrolla marcas, estrategias de marketing y conceptos visuales, y lleva actividades administrativas y de management.',
  body:'<p>Además, acompaña a empresas en la implementación de IA y aplica estas herramientas dentro de Tueste y Monacua en sus procesos administrativos y operativos.</p><div class="mini"><div><b>Gestión y entretenimiento</b>Representación de artistas, sello discográfico y gestión de proyectos de entretenimiento.</div><div><b>IA para empresas</b>Acompañamiento a negocios de distintos sectores y aplicación interna en Tueste y Monacua.</div><div><b>Marketing y redes sociales</b>Estrategias de marketing y gestión de redes sociales para marcas, empresas y personas.</div><div><b>Desarrollo de marca y conceptos visuales</b>Desarrollo de marca, conceptos visuales y creación gráfica. Así se construyen también las marcas del grupo.</div></div>'}];
const ST={ok:['s-ok','En operación'],pi:['s-pi','Demostración'],de:['s-de','En desarrollo'],pr:['s-pr','Proyecto']};
const stg=k=>`<span class="st ${ST[k][0]}">${ST[k][1]}</span>`;
const CS=[
 {k:'ok',t:'Remisiones y cotizaciones sin papel',d:[['Problema','Hacer seguimiento a entregas y cotizaciones de hielo.'],['Qué hicimos','Una aplicación propia que funciona en iPad, incluso sin conexión, para crear remisiones y cotizaciones con IVA, firma de recibido y PDF.'],['Supervisión','Cada remisión la revisa y firma una persona del equipo.'],['Siguiente paso','Medir tiempos y errores frente al proceso anterior.']]},
 {k:'ok',t:'IA en la administración de Tueste y Monacua',d:[['Qué hacemos','Logik Pro aplica herramientas de IA en procesos administrativos y operativos de ambas marcas.'],['Qué estamos documentando','Tareas concretas, herramientas, revisión humana y resultados.']]},
 {k:'ok',t:'Tueste Tree en línea',d:[['Qué hacemos','La adopción de cafetos funciona en una tienda en línea conectada al cultivo en Tres Esquinas.']]},
 {k:'ok',t:'Implementación de IA en otras empresas',d:[['Qué hacemos','Acompañamos a empresas de distintos sectores a incorporar IA en su operación.']]},
 {k:'pi',t:'Asistente cafetero y musical',d:[['Qué es','Una guía conversacional para preparar café, conocer el cultivo y descubrir música.'],['Qué buscamos evaluar','Si ayuda a los clientes de Tueste a preparar mejor su café.']]},
 {k:'pr',t:'Sensores de agua, energía y cultivo',d:[['Qué es','Estudio de tecnologías para medir y gestionar mejor los recursos en Tres Esquinas.']]}];
const PJ=[
 ['ok','Venta de hielo','Producción y comercialización de hielo en el Quindío (Monacua y Claritas).'],
 ['ok','Café Tueste y 1840','Venta de café y experiencias alrededor de su origen.'],
 ['ok','Tueste Tree','Siembra y adopción de cafetos en Tres Esquinas.'],
 ['ok','Logik Pro','Representación de artistas, sello, gestión, marketing, desarrollo de marca, redes sociales e implementación de IA.'],
 ['de','Modernización de la planta de agua y hielo','Energía solar, mayor capacidad de producción de hielo y logística para llegar a más clientes.'],
 ['de','Tres Esquinas: integración productiva','Conectar infraestructura de agua y hielo, café y experiencias de origen. Contempla mejoras operativas y el estudio de tecnologías para gestionar mejor los recursos.'],
 ['pr','Tueste Labs','Laboratorio de café proyectado en Tres Esquinas: transformación, tostión, empaque y calidad.'],
 ['pr','Casa Cántara','Experiencia futura de estancia, café, música y naturaleza.'],
 ['pr','Energía solar y sensores','Estudio de energía, agua y monitoreo del cultivo.']];
const MS=[['Operamos','Negocios propios en sectores distintos.','#6868AC'],['Identificamos','Problemas reales en su día a día.','#5CC6EC'],['Probamos','Soluciones, muchas veces con apoyo de inteligencia artificial.','#F2B84B'],['Documentamos','Lo que funciona y lo que no.','#43D99A'],['Compartimos','Lo aprendido con otras empresas.','#CFEFFF']];
const DO=[['administramos empresas.','Administramos','La gestión y los procesos de cada negocio pasan por un mismo equipo.','<rect x="6" y="8" width="32" height="28" rx="4"/><path class="dr" d="M12 28l7-8 6 5 8-10"/>'],
 ['producimos y vendemos.','Producimos y vendemos','Hielo, café y experiencias que salen al mercado bajo nuestras marcas.','<path d="M22 5l15 8v18l-15 8-15-8V13z"/><path class="dr" d="M7 13l15 8 15-8M22 21v18"/>'],
 ['cuidamos el origen.','Cuidamos el origen','Administramos las fincas donde nace nuestro café.','<path d="M22 39V18"/><path class="dr" d="M22 24c-9 0-13-5-13-12 8 0 13 4 13 12zm0-6c0-8 5-12 13-12 0 8-5 12-13 12z"/>'],
 ['aplicamos tecnología.','Aplicamos tecnología','La inteligencia artificial hace parte de nuestros procesos administrativos y operativos. No es teórica.','<circle cx="22" cy="22" r="5"/><circle cx="8" cy="10" r="3"/><circle cx="36" cy="10" r="3"/><circle cx="8" cy="34" r="3"/><circle cx="36" cy="34" r="3"/><path class="dr" d="M10 12l8 7M34 12l-8 7M10 32l8-7M34 32l-8-7"/>']];

/* render */
const LH={monacua:1,tueste:1.36,claritas:.95,logik:.6};
const logoImg=(b,h)=>`<img src="${b.lg}" alt="${b.n}" style="height:${Math.round(h*LH[b.id])}px">`;
$('#mq').innerHTML=[0,1,2,3].map(()=>BR.map(b=>`<a href="#marcas" aria-label="${b.n}">${logoImg(b,24)}</a>`).join('')).join('');
$('#brands').innerHTML=BR.map((b,i)=>`<article class="bc" data-r style="--c:${b.c};--d:${i*.1}s"><div class="lg">${logoImg(b,30)}</div><p class="tg">${b.tg} · ${stg('ok')}</p><p>${b.s}</p><button data-b="${b.id}">Ver ficha</button></article>`).join('');
$('#cases').innerHTML=CS.map((c,i)=>`<article class="cs" data-r data-k="${c.k}" style="--d:${(i%3)*.1}s">${stg(c.k)}<h3>${c.t}</h3><dl>${c.d.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl></article>`).join('');
$('#lanes').innerHTML=['ok','de','pr'].map(k=>`<div class="lane" style="--k:var(--${k=='ok'?'ok':k=='de'?'dev':'proj'})"><h3>${stg(k)}</h3>${PJ.filter(p=>p[0]==k).map((p,i)=>`<div class="pj" data-r style="--d:${i*.1}s"><b>${p[1]}</b><span>${p[2]}</span></div>`).join('')}</div>`).join('');
$('#dos').innerHTML=DO.map((d,i)=>`<article class="do" data-i="${i}"><svg viewBox="0 0 44 44">${d[3]}</svg><h3>${d[1]}</h3><p>${d[2]}</p></article>`).join('');
$('#trk').innerHTML=MS.map((m,i)=>`<span class="hw" data-i="${i}">${m[0]}</span>`).join('');
$('#hdots').innerHTML=MS.map(()=>'<b></b>').join('');
$('#rail').innerHTML=$$('section[data-ch]').map(s=>`<a href="#${s.id}"><span>${s.dataset.ch}</span><b></b></a>`).join('');

/* texto dividido */
$$('.split').forEach(h=>{h.innerHTML=h.textContent.split(' ').map((w,i)=>`<span class="sw"><span style="transition-delay:${i*.045}s">${w}</span></span>`).join(' ')});

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
$$('[data-r],.split,#tree,#topo').forEach(el=>io.observe(el));

/* contador */
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const el=e.target,to=+el.dataset.count;if(RM){el.textContent=to;return}const t0=performance.now();const f=t=>{const p=Math.min(1,(t-t0)/1400);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.6});
$$('[data-count]').forEach(el=>cio.observe(el));

/* header, barra, riel */
const secs=$$('section[data-ch]'),ra=$$('#rail a'),na=$$('nav a');
const onS=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;$('#bar').style.transform=`scaleX(${h>0?y/h:0})`;$('#hd').classList.toggle('s',y>40);
 let cur=0;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.45)cur=i});ra.forEach((a,i)=>a.classList.toggle('on',i==cur));na.forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+secs[cur].id))};
addEventListener('scroll',onS,{passive:true});onS();
$('#mb').onclick=()=>{const o=$('#nl').classList.toggle('open');$('#mb').setAttribute('aria-expanded',o)};
na.forEach(a=>a.addEventListener('click',()=>$('#nl').classList.remove('open')));

/* red neuronal del inicio */
const cv=$('#net'),cx=cv.getContext('2d');let W,H,P=[],mouse={x:-999,y:-999},vis=true;
const rs=()=>{const r=devicePixelRatio||1;W=cv.clientWidth;H=cv.clientHeight;cv.width=W*r;cv.height=H*r;cx.setTransform(r,0,0,r,0,0);const n=Math.min(46,Math.round(W*H/30000));P=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.6+.6}));draw()};
const draw=()=>{cx.clearRect(0,0,W,H);for(const p of P){if(!RM){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;const dx=mouse.x-p.x,dy=mouse.y-p.y,d=Math.hypot(dx,dy);if(d<160){p.x+=dx*.006;p.y+=dy*.006}}}
 for(let i=0;i<P.length;i++){const a=P[i];for(let j=i+1;j<P.length;j++){const b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<130){cx.strokeStyle=`rgba(163,163,230,${(1-d/130)*.35})`;cx.lineWidth=.7;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}
  const dm=Math.hypot(a.x-mouse.x,a.y-mouse.y);if(dm<180){cx.strokeStyle=`rgba(207,239,255,${(1-dm/180)*.6})`;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(mouse.x,mouse.y);cx.stroke()}
  cx.fillStyle=dm<180?'#CFEFFF':'rgba(207,239,255,.7)';cx.beginPath();cx.arc(a.x,a.y,a.r,0,7);cx.fill()}};
const loop=()=>{if(vis)draw();requestAnimationFrame(loop)};
const ro=new ResizeObserver(rs);ro.observe(cv);
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);
$('#inicio').addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mouse={x:e.clientX-r.left,y:e.clientY-r.top}});
$('#inicio').addEventListener('pointerleave',()=>mouse={x:-999,y:-999});
if(!RM)requestAnimationFrame(loop);

/* esfera de datos del inicio */
const oc=$('#orb'),ox=oc.getContext('2d');let OW,OH,ot=0,tl={x:0,y:0},tg={x:0,y:0};
const SP=Array.from({length:620},(_,i)=>{const y=1-2*(i+.5)/620,r=Math.sqrt(1-y*y),a=i*2.399963;return [Math.cos(a)*r,y,Math.sin(a)*r]});
const sph=(la,lo)=>{la*=Math.PI/180;lo*=Math.PI/180;return [Math.cos(la)*Math.cos(lo),Math.sin(la),Math.cos(la)*Math.sin(lo)]};
const KN=[['Hielo',sph(38,10)],['Café',sph(-8,82)],['Fincas',sph(-42,160)],['Entretenimiento',sph(12,238)],['Inteligencia artificial',sph(52,300)],['Tecnología',sph(-30,318)]];
const ED=[[0,1],[1,2],[2,3],[3,4],[4,0],[5,0],[5,3],[1,4],[5,1]];
const ors=()=>{const r=devicePixelRatio||1;OW=oc.clientWidth;OH=oc.clientHeight;oc.width=OW*r;oc.height=OH*r;ox.setTransform(r,0,0,r,0,0);odraw()};
const odraw=()=>{if(!OW||!OH)return;ox.clearRect(0,0,OW,OH);const R=Math.min(OW,OH)*.36,cx0=OW*.5,cy0=OH*.48;tl.x+=(tg.x-tl.x)*.05;tl.y+=(tg.y-tl.y)*.05;
 const ry=ot*.12+tl.x*.6,rx=.32+tl.y*.4,cy=Math.cos(ry),sy=Math.sin(ry),cxr=Math.cos(rx),sx=Math.sin(rx);
 const pr=p=>{const x=p[0]*cy+p[2]*sy,z0=-p[0]*sy+p[2]*cy,y=p[1]*cxr-z0*sx,z=p[1]*sx+z0*cxr,f=2.6/(2.6-z);return [cx0+x*R*f,cy0-y*R*f,z,f]};
 const g=ox.createRadialGradient(cx0,cy0,0,cx0,cy0,R*1.25);g.addColorStop(0,'rgba(104,104,172,.42)');g.addColorStop(.6,'rgba(104,104,172,.10)');g.addColorStop(1,'rgba(104,104,172,0)');ox.fillStyle=g;ox.fillRect(0,0,OW,OH);
 for(const p of SP){const q=pr(p),a=.2+.65*(q[2]+1)/2;ox.fillStyle=`rgba(180,190,240,${a})`;ox.beginPath();ox.arc(q[0],q[1],(.6+.9*(q[2]+1)/2)*q[3],0,7);ox.fill()}
 const K=KN.map(k=>pr(k[1]));
 ED.forEach(([a,b],i)=>{const A=K[a],B=K[b],al=.14+.3*((A[2]+B[2])/2+1)/2;ox.strokeStyle=`rgba(207,239,255,${al})`;ox.lineWidth=1;ox.beginPath();ox.moveTo(A[0],A[1]);ox.lineTo(B[0],B[1]);ox.stroke();
  const t=(ot*.22+i*.37)%1;ox.fillStyle=`rgba(255,255,255,${al*2})`;ox.beginPath();ox.arc(A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,2,0,7);ox.fill()});
 ox.font='500 14px Lexend,Inter,sans-serif';ox.textBaseline='middle';
 K.forEach((q,i)=>{const d=(q[2]+1)/2,al=.25+.75*d;ox.fillStyle=`rgba(207,239,255,${al*.18})`;ox.beginPath();ox.arc(q[0],q[1],13*q[3],0,7);ox.fill();ox.fillStyle=`rgba(207,239,255,${al})`;ox.beginPath();ox.arc(q[0],q[1],4.5*q[3],0,7);ox.fill();
  const right=q[0]>=cx0;ox.textAlign=right?'left':'right';ox.fillStyle=`rgba(237,237,248,${Math.max(0,al-.15)})`;ox.fillText(KN[i][0],q[0]+(right?16:-16),q[1])})};
const oloop=()=>{if(vis){ot+=1/60;odraw()}requestAnimationFrame(oloop)};
const oro=new ResizeObserver(ors);oro.observe(oc);
$('#inicio').addEventListener('pointermove',e=>{tg={x:e.clientX/innerWidth-.5,y:e.clientY/innerHeight-.5}});
if(!RM)requestAnimationFrame(oloop);

/* video del hielo: solo corre cuando se ve */
const vd=$('#vd');if(vd)new IntersectionObserver(e=>{if(e[0].isIntersecting&&!RM)vd.play().catch(()=>{});else vd.pause()}).observe(vd);

/* lo que hacemos como equipo */
let di=-1,dt;const vb=$('#vb');
const setD=i=>{di=i;vb.classList.add('out');setTimeout(()=>{vb.textContent=DO[i][0];vb.classList.remove('out')},RM?0:300);$$('.do').forEach(n=>{n.classList.remove('run');n.classList.toggle('on',+n.dataset.i==i)});requestAnimationFrame(()=>requestAnimationFrame(()=>{const n=$$('.do')[i];if(dt)n.classList.add('run')}))};
const autoD=()=>{clearInterval(dt);dt=0;if(!RM)dt=setInterval(()=>setD((di+1)%4),3000);$$('.do')[Math.max(di,0)].classList.add('run')};
$$('.do').forEach(n=>{n.addEventListener('mouseenter',()=>{clearInterval(dt);dt=0;setD(+n.dataset.i)});n.addEventListener('mouseleave',autoD);n.addEventListener('click',()=>{clearInterval(dt);dt=0;setD(+n.dataset.i)})});
setD(0);new IntersectionObserver(e=>{if(e[0].isIntersecting)autoD();else{clearInterval(dt);dt=0}}).observe($('#dos'));

/* cómo trabajamos: escena fija con desplazamiento horizontal */
const how=$('#how'),trk=$('#trk'),hws=$$('.hw');let hi=-1;
const setH=i=>{if(i==hi)return;hi=i;hws.forEach((w,k)=>w.classList.toggle('on',k==i));$$('#hdots b').forEach((b,k)=>b.classList.toggle('on',k<=i));$('#horb').style.setProperty('--hc',MS[i][2]);const d=$('#hdesc');d.classList.add('out');setTimeout(()=>{d.textContent=MS[i][1];$('#hcnt').textContent=`Paso ${i+1} de 5`;d.classList.remove('out')},RM?0:220)};
const onH=()=>{const r=how.getBoundingClientRect(),tot=r.height-innerHeight;const p=Math.min(1,Math.max(0,-r.top/tot)),f=p*4,i0=Math.floor(Math.min(f,3.999)),t=f-i0;
 const c=k=>hws[k].offsetLeft+hws[k].offsetWidth/2;const e=t*t*(3-2*t);const x=c(i0)+(c(i0+1)-c(i0))*e;
 trk.style.transform=`translateX(${innerWidth/2-x}px)`;$('#hbi').style.transform=`scaleX(${p})`;setH(Math.round(f))};
hws.forEach((w,k)=>w.addEventListener('click',()=>{const r=how.getBoundingClientRect();scrollTo({top:scrollY+r.top+(r.height-innerHeight)*k/4+2,behavior:'smooth'})}));
addEventListener('scroll',onH,{passive:true});addEventListener('resize',onH);onH();if(document.fonts)document.fonts.ready.then(onH);

/* fichas de marca */
const dlg=$('#dlg');
$('#brands').addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(!b)return;const d=BR.find(x=>x.id==b.dataset.b);
 $('#dc').innerHTML=`<div class="dh" style="--c:${d.c}"><div style="height:48px;display:flex;align-items:center">${logoImg(d,30)}</div><p class="tg" style="color:${d.c};margin:12px 0 4px">${d.tg} · ${stg('ok')}</p></div><div class="db"><p>${d.s}</p>${d.body}</div>`;dlg.showModal()});
$('#dx').onclick=()=>dlg.close();dlg.addEventListener('click',e=>{if(e.target==dlg||e.target.closest('[data-close]'))dlg.close()});
$$('.bc').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}));

/* escena de la planta */
const sio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const s=e.target.dataset.s;$$('.stp').forEach(x=>x.classList.toggle('on',x.dataset.s==s));$$('.stg').forEach(x=>x.classList.toggle('on',x.dataset.s==s))}),{rootMargin:'-45% 0px -45% 0px'});
$$('.stp').forEach(s=>sio.observe(s));

/* curvas de nivel */
$('#topo').innerHTML=Array.from({length:14},(_,i)=>{const y=60+i*52,a=30+i*3;return `<path style="transition-delay:${i*.08}s" d="M-20 ${y} C 200 ${y-a} 380 ${y+a} 600 ${y} S 1000 ${y-a} 1220 ${y+a/2}"/>`}).join('');

/* diagrama del sistema */
const wires=$('#wires'),sys=$('#sys');
const LK=[['n-co','n-logik','#E6E6EE',0,0],['n-co','n-tueste','#D9A06B',0,-16],['n-co','n-monacua','#A3A3E6',0,-16],['n-co','n-claritas','#5CC6EC',0,-16],['n-logik','n-tueste','#E6E6EE',1,16],['n-logik','n-monacua','#E6E6EE',1,16],['n-logik','n-claritas','#E6E6EE',1,16],['n-monacua','n-te','#A3A3E6',0,0],['n-monacua','n-le','#A3A3E6',0,0],['n-tueste','n-te','#D9A06B',0,0],['n-tueste','n-le','#D9A06B',0,0]];
const wire=()=>{const R=sys.getBoundingClientRect();wires.innerHTML=LK.map(([a,b,c,lk,off],i)=>{const A=$('#'+a).getBoundingClientRect(),B=$('#'+b).getBoundingClientRect();const x2=B.left+B.width/2-R.left+off,y2=B.top-R.top,y1=A.bottom-R.top,x1=lk?x2:A.left+A.width/2-R.left,m=(y1+y2)/2;const d=`M${x1} ${y1} C ${x1} ${m}, ${x2} ${m}, ${x2} ${y2}`;return `<g data-a="${a}" data-b="${b}"><path class="b" d="${d}"/><path class="${lk?'lkp':'p'}" d="${d}" stroke="${c}" style="animation-delay:${i*.3}s"/></g>`}).join('')};
const wro=new ResizeObserver(wire);wro.observe(sys);
$$('.r4 .n,.r2 .n,.n.lk').forEach(n=>{n.addEventListener('mouseenter',()=>{$$('#wires g').forEach(g=>g.classList.toggle('dim',g.dataset.a!=n.id&&g.dataset.b!=n.id))});n.addEventListener('mouseleave',()=>$$('#wires g').forEach(g=>g.classList.remove('dim')))});

/* terminal */
const tx='> estado_real · casos en operación, demostración y proyecto';let ti=0,tst=false;
new IntersectionObserver(e=>{if(e[0].isIntersecting&&!tst){tst=true;if(RM){$('#term').textContent=tx;return}const t=setInterval(()=>{$('#term').textContent=tx.slice(0,++ti);if(ti>=tx.length)clearInterval(t)},32)}}).observe($('#term'));

/* filtros */
$('#flt').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('#flt button').forEach(x=>x.classList.toggle('on',x==b));const f=b.dataset.f;$$('.cs').forEach(c=>c.classList.toggle('hide',f!='all'&&c.dataset.k!=f))});

/* botones magnéticos */
if(!RM&&matchMedia('(pointer:fine)').matches)$$('.mg').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.3}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});

/* copiar correo */
$('#cp').onclick=async()=>{try{await navigator.clipboard.writeText('gerencia@monacua.co');$('#cp').textContent='Correo copiado'}catch(e){$('#cp').textContent='gerencia@monacua.co'}setTimeout(()=>$('#cp').textContent='Copiar correo',2200)};

}
