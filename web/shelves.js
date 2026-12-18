'use strict';
const featuredUnits=['N64','PS1','SFC','MD','GBA','GB','FC','GBC','PSP','DC','PS2','NGC','NDS','Wii'];
const unitGroups=[
 ['主机',['N64','PS1','SFC','MD','FC','PS2','DC','NGC','SS','Wii','PCE','PCE CD','SMS','FDS','SG-1000','32X','Mega CD','Jaguar','Atari 2600','Atari 7800']],
 ['掌机',['GBA','GB','GBC','PSP','NDS','3DS','GG','WS','WSC','Pokémon mini','Supervision']],
 ['街机',['CPS1','CPS1.5','CPS2','Neo Geo']]
];
Object.assign(platformName,{PSP:'PlayStation Portable',GG:'Game Gear',SMS:'Master System',PCE:'PC Engine','PCE CD':'PC Engine CD',WSC:'WonderSwan Color',WS:'WonderSwan','3DS':'Nintendo 3DS'});
function rack(){
 const slides=(plats.length?plats:featuredUnits).map(p=>`<button data-do="machine" data-id="${esc(p)}" class="exhibit" title="${esc(platformName[p]||p)}">${machineArt(p)}<b>${esc(p)}</b></button>`).join('');
 const controls=btn('全部机种','systems','','plain')+btn('','slide','-1','turn','left','向前翻')+btn('','slide','1','turn','right','向后翻');
 return `<section class="shelf hardware" data-key="hardware">${title('机种展厅','',`<div class="controls">${controls}</div>`)}<div class="rail"><div class="track">${slides}</div></div></section>`
}
function openSystems(){
 const used=new Set(unitGroups.flatMap(g=>g[1]));
 const groups=[...unitGroups,['其他',plats.filter(p=>!used.has(p))]];
 modal='systems';
 const list=groups.map(([name,ids])=>{
  const units=ids.filter(p=>plats.includes(p));
  return units.length?`<h3>${name}</h3><div class="unitIndex">${units.map(p=>btn(esc(p),'machine',p,p===filter.p?'current':'','',platformName[p]||p)).join('')}</div>`:''
 }).join('');
 popup('切换机种',btn('全部机种','machine','','plain','games')+list)
}
function unitHeading(p){
 const label=platformName[p]||p;
 return `<button type="button" class="unitLabel" data-do="systems" aria-label="${esc(label)}，切换机种">${machineArt(p)}<span>${esc(label)}</span>${ic('more',18)}</button>`
}
function featureGame(index){
 const stage=root.querySelector('.cinema');
 if(!stage||featured.length<2)return;
 const next=(index+featured.length)%featured.length;
 if(!featured[next]||next===hero)return;
 const old=stage.querySelector('.scene:not(.leaving)');
 const previous=document.activeElement.closest('.intro [data-do]')?.dataset.do;
 hero=next;
 stage.querySelectorAll('.scene.leaving').forEach(el=>el.remove());
 old.classList.add('leaving');old.inert=true;
 old.insertAdjacentHTML('afterend',panorama(featured[hero]));
 const now=old.nextElementSibling;
 stage.querySelectorAll('.film button').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===hero)));
 if(previous)now.querySelector('[data-do="'+previous+'"]')?.focus({preventScroll:true});
 if(!reduced.matches){
  now.animate([{opacity:0},{opacity:1}],{duration:310,easing:'ease-out'}).finished.then(()=>old.remove(),()=>old.remove());
  trigger(now.querySelector('.signature'),{opacity:[0,1],transform:['translateY(9px)','translateY(0px)']},{duration:.31})
 }else old.remove()
}
let touchStart;
root.addEventListener('pointerdown',e=>{
 touchStart=e.isPrimary&&e.pointerType!=='mouse'&&e.target.closest('.cinema')&&!e.target.closest('button,sl-button')?[e.pointerId,e.clientX,e.clientY]:null
});
root.addEventListener('pointerup',e=>{
 if(!touchStart||touchStart[0]!==e.pointerId)return;
 const dx=e.clientX-touchStart[1],dy=e.clientY-touchStart[2];touchStart=null;
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)featureGame(hero+(dx<0?1:-1))
});
document.addEventListener('keydown',e=>{
 if(tab!=='home'||dialog.open||!featured.length||e.ctrlKey||e.metaKey||e.altKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
 if(!e.target.closest('.cinema')&&!(e.target===document.body&&scrollY<100))return;
 e.preventDefault();e.stopImmediatePropagation();featureGame(hero+(e.key==='ArrowLeft'?-1:1));
 if(e.target.closest('.film'))root.querySelector('.film [aria-pressed=true]').focus({preventScroll:true})
},true);
