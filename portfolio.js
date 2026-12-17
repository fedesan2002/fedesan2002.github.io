'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const dialog=$('#detail'), lightbox=$('#lightbox'), frame=$('#detail-body');
const url=()=>new URL(location.href), hosted=location.protocol!=='file:';
let en=url().searchParams.get('lg')==='en', filter='all', opener, notifyTimer;
const t=(es,english)=>en?english:es;
const local=v=>Array.isArray(v)?t(...v):v;
const icon=n=>`<svg class="icon" aria-hidden="true"><use href="#${n}"/></svg>`;
const pic=(file,cls='',alt='')=>`<img src="${file}" class="${cls}" alt="${alt}" loading="lazy">`;
const tags=arr=>`<span class="tags">${arr.map(name=>`<span>${name}</span>`).join('')}</span>`;
const repo=(link,name)=>`<a class="btn outline" href="${link}" target="_blank" rel="noopener noreferrer">${icon('github')}${name}</a>`;
const group=p=>({coderhouse:'Coderhouse',dinesys:'Dinesys',independiente:t('Independiente','Independent')})[p.group];
const labels=$$('[data-en]').map(el=>[el,el.innerHTML,el.dataset.en]);
const accessibility=$$('[data-label]').map(el=>[el,el.getAttribute('aria-label'),el.dataset.label]);
function translate(save=false){
 document.documentElement.lang=t('es-AR','en');
 document.title='Federico Santos | '+t('Desarrollador web','Web developer');
 for(const [el,a,b] of labels)el.innerHTML=t(a,b);
 for(const [el,a,b] of accessibility)el.setAttribute('aria-label',t(a,b));
 for(const a of $$('[data-cv]'))a.href='Federico-Santos-CV'+t('','-EN')+'.pdf';
 for(const b of $$('[data-lang]'))b.setAttribute('aria-pressed',b.dataset.lang===t('es','en'));
 $('#copy-mail').title=t('Copiar correo','Copy email');
 if(save&&hosted){
  const u=url();
  if(en)u.searchParams.set('lg','en');else u.searchParams.delete('lg');
  history.replaceState(history.state,'',u);
 }
 render();highlight();
}
function mapSvg(id,step=2){
 const stops=[[60,204],[157,142],[281,89],[398,37]];
 const path=['M60 204L89 166 124 182 157 142','M157 142L181 105 248 136 281 89','M281 89L302 59 356 86 398 37'];
 return `<svg class="map" viewBox="0 0 460 238" role="img" aria-label="${t('Recorrido de ejemplo con cuatro paradas','Sample route with four stops')}">
 <defs><pattern id="streets-${id}" width="65" height="47" patternUnits="userSpaceOnUse" patternTransform="rotate(26)"><rect width="62" height="44" rx="3" fill="#1a3252"/><rect x="5" y="5" width="23" height="34" rx="3" fill="#203958"/><rect x="31" y="5" width="25" height="34" rx="3" fill="#223b5c"/></pattern></defs>
 <rect width="460" height="238" fill="#101e38"/><rect width="460" height="238" fill="url(#streets-${id})"/>
 <path fill="#245756" d="M-5 80l64 31-27 54-38-20zM264 242l36-71 86 41-18 36ZM192 0l44 21-18 36-38-19z"/>
 ${[7,2].map(w=>`<g fill="none" stroke="${w===7?'#0a1e39':'#385477'}" stroke-width="${w}"><path d="M28 -18l245 121 169 85M365 -22L199 260M90 -32L1 148M465 47L356 251M-9 218Q130 30 476 170"/></g>`).join('')}
 <g fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${path.map((d,i)=>`<path stroke="${i<step-1?'#86a2ba':i===step-1?'#c3fe42':'#6393ff'}" d="${d}"/>`).join('')}</g>
 ${stops.map(([x,y],i)=>`<g transform="translate(${x} ${y})"><circle r="16" fill="#0c1a29" opacity=".6"/><circle r="12" fill="${step===i?'#c3fe42':step>i?'#94acc8':'#f6fcff'}"/><text y="5" text-anchor="middle" font-size="14" font-family="Arial,sans-serif" font-weight="700" fill="#101827">${i+1}</text></g>`).join('')}</svg>`;
}
function sales(period=0){
 return `<span class="graph"><span class="g-title">${t('Objetivos de venta','Sales targets')}</span>
 <span class="g-chart">${examples[period].map((v,i)=>`<span style="--amount:${v}%;--bar:${['#5584ff','#9b84ff','#45dccb','#a3cfff'][i]}"><b>${v}%</b><i>${String.fromCharCode(i+65)}</i></span>`).join('')}</span></span>`;
}
function art(id){
 const contents={
 booming:()=>pic('booming-portada.jpg','screen')+pic('booming-celular.jpg','mobile'),
 baristas:()=>pic('baristas.webp','screen')+pic('baristas-mobile.webp','mobile'),
 comiqueria:()=>[1,2,0].map(i=>pic('cc-'+i+'.webp','volume')).join(''),
 oasis:()=>pic('oasis.webp','rescue')+pic('oasis-logo.webp','oa-logo'),
 rutas:()=>mapSvg('card'),reportes:()=>sales()
 };
 return `<span class="art ${id}" aria-hidden="true">${contents[id]()}</span>`;
}
function render(){
 const list=work.filter(p=>filter==='all'||p.group===filter);
 $('#cards').innerHTML=list.map(p=>`<button class="project" data-project="${p.id}" aria-haspopup="dialog" aria-label="${t('Ver proyecto','View project')} · ${local(p.title)}">
 ${art(p.id)}
 <span class="project-copy"><span class="meta"><span>${group(p)}</span><span>${local(p.kind)}</span></span>
 <span class="project-title">${local(p.title)}${icon('plus')}</span><span class="deck">${local(p.short)}</span>
 ${tags(p.stack.slice(0,3))}</span></button>`).join('');
 $$('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===filter));
 $('#count').textContent=list.length+' '+(list.length===1?t('proyecto','project'):t('proyectos','projects'));
}
function switcher(title,options,callback){
 const slot=$('.switcher');
 slot.setAttribute('aria-label',title);
 slot.innerHTML=options.map((opt,i)=>`<button aria-pressed="${i===0}">${opt}</button>`).join('');
 [...slot.children].forEach((btn,i)=>btn.onclick=()=>{
  [...slot.children].forEach(b=>b.setAttribute('aria-pressed',b===btn));
  callback(i);
 });
 callback(0);
}
function sample(p){
 const slot=$('#sample');
 if(p.screens){
  slot.innerHTML=`<div class="switcher" role="group"></div><button class="shot" aria-haspopup="dialog"></button>`;
  const btn=$('.shot');
  const load=i=>{
   const [file,es,eng]=p.screens[i];
   const alt=local(p.title)+' · '+t(es,eng);
   btn.innerHTML=pic(file,'',alt)+icon('zoom');
   btn.setAttribute('aria-label',t('Ampliar ','Enlarge ')+alt);
   btn.onclick=()=>{
    $('.large').innerHTML=pic(file,'',alt);
    lightbox.showModal();
    $('.large').scrollTo(0,0);
   };
  };
  if(p.screens.length>1)switcher(t('Pantalla','Screen'),p.screens.map(a=>t(a[1],a[2])),load);
  else{$('.switcher').remove();load(0)}
 }else if(p.id==='comiqueria'){
  slot.innerHTML=`<div class="demo"><p>${t('Elegí tomos para probar los descuentos del carrito.','Select volumes to try the cart discounts.')}</p>
   <div class="volumes">${books.map(([name],i)=>`<button aria-label="${name}" aria-pressed="false" data-book="${i}">${pic('cc-'+i+'.webp')}<span>${icon('tick')}</span></button>`).join('')}</div>
   <div class="shop-total" aria-live="polite"></div><small>${t('Simulación en pesos argentinos. Dos tomos tienen un 5 % de descuento y tres o más, un 10 %.','Demo in Argentine pesos. Two volumes get 5% off and three or more get 10% off.')}</small></div>`;
  function update(){
    const checked=$$('[data-book][aria-pressed=true]');
    const n=checked.length, discount=n>=3?10:n===2?5:0;
    const total=checked.reduce((sum,b)=>sum+books[+b.dataset.book][1],0)*(100-discount)/100;
    const price=total.toLocaleString(t('es-AR','en-US'),{style:'currency',currency:'ARS',maximumFractionDigits:0});
    $('.shop-total').innerHTML=`<span>${n} ${n===1?t('tomo','volume'):t('tomos','volumes')}</span><span>${t('Descuento','Discount')} ${discount}%</span><strong>${price}</strong>`;
  }
  $$('[data-book]').forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');update()});
  update();
 }else if(p.id==='rutas'){
  slot.innerHTML=`<div class="demo route"><div id="route-map"></div>
    <div class="route-footer"><div><b id="stop" role="status"></b><small>${t('Ejemplo ilustrativo con paradas ficticias.','Illustration with fictional stops.')}</small></div>
    <div><button class="btn outline" id="skip-stop">${t('Omitir','Skip')}</button><button class="btn lime" id="next"></button></div></div></div>`;
  let stop=0,done=0;
  const next=$('#next'),skip=$('#skip-stop');
  function update(){
   $('#stop').textContent=stop===4?t(`Visitas realizadas · ${done} de 4`,`Completed visits · ${done} of 4`):t(`Parada ${stop+1} de 4`,`Stop ${stop+1} of 4`);
   $('#route-map').innerHTML=mapSvg('demo',stop);
   skip.hidden=stop===4;
   next.textContent=stop===4?t('Reiniciar','Restart'):t('Visitado','Visited');
  }
  next.onclick=()=>{if(stop===4){stop=0;done=0}else{stop++;done++}update()};
  skip.onclick=()=>{stop++;update();if(stop===4)next.focus()};
  update();
 }else{
  slot.innerHTML=`<div class="demo"><div class="switcher" role="group"></div><div id="chart" aria-live="polite"></div>
  <small>${t('Ejemplo ilustrativo con datos ficticios de cuatro vendedores.','Illustration using fictional data for four sales reps.')}</small></div>`;
  switcher(t('Período','Period'),[t('Octubre','October'),t('Noviembre','November')],i=>$('#chart').innerHTML=sales(i));
 }
}
function openDialog(html,kind){
 if(!dialog.open)opener=document.activeElement;
 dialog.className=kind;
 frame.innerHTML=html;
 if(!dialog.open){dialog.showModal();document.documentElement.classList.add('locked')}
 dialog.querySelector('.close').focus({preventScroll:true});
 dialog.scrollTop=0;
}
function showProject(id,push=true){
 const p=work.find(p=>p.id===id);
 if(!p)return;
 if(push&&hosted){const dest=url();dest.searchParams.set('project',id);history.pushState({project:id},'',dest)}
 openDialog(`<div class="mono">${group(p)} · ${local(p.kind)}</div>
  <h2 id="detail-title">${local(p.title)}<em>.</em></h2>${tags(p.stack)}
  <p>${local(p.story)}</p><div id="sample"></div><h3>${t('Mi aporte','My contribution')}</h3><p>${local(p.action)}</p>
  ${p.repos?`<div class="source-links">${p.repos.map(([key,a,b])=>repo(sources[key],t(a,b))).join('')}</div>`:''}`,'project-detail');
 sample(p);
}
function showSkill(i){
 const [name,a,b,dest]=skills[i];
 let action='';
 if(dest==='github')action=repo(github,t('Mi GitHub','My GitHub'));
 else if(dest==='react')action=repo(sources.react,t('Ver base en React','View React starter'));
 else if(dest==='formacion')action=`<a class="btn outline" href="#formacion" data-study>${icon('cap')}${t('Ver formación','View education')}</a>`;
 else action=`<button class="btn lime" data-related>${icon('grid')}${t('Ver proyecto','View project')}</button>`;
 openDialog(`<img src="k${i}.webp" alt="" class="skill-cap">
 <div class="mono">${t('Mi stack','My stack')}</div><h2 id="detail-title">${local(name)}<em>.</em></h2>
 <p>${t(a,b)}</p><div class="source-links">${action}</div>`,'skill-detail');
 if($('[data-related]'))$('[data-related]').onclick=()=>showProject(dest);
 if($('[data-study]'))$('[data-study]').onclick=()=>dismiss();
}
function resetHint(){$('#keyhint').textContent=t('Explorá mi stack','Explore my stack')}
function dismiss(){
 if(lightbox.open)lightbox.close();
 if(dialog.open)dialog.close();
 document.documentElement.classList.remove('locked');
 if(opener?.isConnected)opener.focus({preventScroll:true});
 opener=null;resetHint();
}
function closeDialog(){
 const dest=url();
 dismiss();
 if(!hosted||!dest.searchParams.has('project'))return;
 if(history.state?.project)history.back();
 else{dest.searchParams.delete('project');history.replaceState(null,'',dest)}
}
function readPage(){
 const page=url(), english=page.searchParams.get('lg')==='en';
 if(english!==en&&hosted){en=english;translate()}
 const id=page.searchParams.get('project');
 if(work.some(p=>p.id===id))showProject(id,false);
 else if(dialog.open)dismiss();
}
for(const el of $$('.key')){
 const i=Number(el.dataset.key),hint=()=>$('#keyhint').textContent=local(skills[i][0]);
 el.onmouseenter=el.onfocus=hint;
 el.onmouseleave=el.onblur=resetHint;
 el.onclick=()=>showSkill(i);
}
dialog.oncancel=e=>{e.preventDefault();closeDialog()};
dialog.onclick=e=>{if(e.target===dialog)closeDialog()};
dialog.querySelector('.close').onclick=closeDialog;
lightbox.onclick=()=>lightbox.close();
$('#cards').onclick=e=>{const button=e.target.closest('[data-project]');if(button)showProject(button.dataset.project)};
window.addEventListener('popstate',readPage);
$$('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;render()});
$('.course').onclick=()=>{filter='coderhouse';render()};
$$('[data-lang]').forEach(b=>b.onclick=()=>{en=b.dataset.lang==='en';translate(true)});

const burger=$('#hamburger'),bar=$('.topbar');
function menu(open){
 bar.classList.toggle('expanded',open);burger.setAttribute('aria-expanded',open);
 burger.querySelector('use').setAttribute('href',open?'#close':'#menu');
}
burger.onclick=()=>menu(!bar.classList.contains('expanded'));
document.addEventListener('click',e=>{if(!bar.contains(e.target)||e.target.closest('a'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('expanded')){menu(false);burger.focus()}});
bar.addEventListener('focusout',e=>{if(e.relatedTarget&&!bar.contains(e.relatedTarget))menu(false)});
const links=$$('#nav a');
function highlight(){
 const bottom=innerHeight+scrollY>=document.documentElement.scrollHeight-3;
 const current=bottom?'#contacto':links.filter(a=>$(a.hash).getBoundingClientRect().top<Math.min(200,innerHeight*.36)).pop()?.hash;
 links.forEach(a=>{if(a.hash===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
window.addEventListener('scroll',highlight,{passive:true});
window.addEventListener('resize',highlight);
$('#copy-mail').onclick=async()=>{
 clearTimeout(notifyTimer);
 try{
  await navigator.clipboard.writeText($('.email').textContent.trim());
  $('#copied').textContent=t('Correo copiado','Email copied');
  $('#copy-mail use').setAttribute('href','#tick');
 }catch{
  const range=document.createRange();range.selectNodeContents($('.email'));
  const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
  $('#copied').textContent=t('Correo seleccionado. Usá la opción Copiar.','Email selected. Choose Copy.');
 }
 notifyTimer=setTimeout(()=>{$('#copied').textContent='';$('#copy-mail use').setAttribute('href','#copy')},3000);
};
translate();
readPage();
