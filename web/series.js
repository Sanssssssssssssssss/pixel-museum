'use strict';
const seriesById=new Map(), albumPositions=new Map();
let seriesReturn=null;
function prepareSeries(){
 seriesById.clear();albumPositions.clear();
 for(const f of D.series){
  const ids=new Set(f.members), systems=new Set();
  const lookup=queryKey(f.t)+' '+f.pics.map(p=>queryKey(p.t)).join(' ');
  const entry={...f,ids,lookup,away:f.members.length-f.local};
  seriesById.set(f.id,entry)
 }
}
const landscape=p=>p?'art/'+p.id:'horizon.svg';
function seriesCard(f){
 return `<button class="seriesTile" data-do="family" data-id="${esc(f.id)}"><img src="${landscape(f.pics[0])}" style="--h:${f.pics.length?0:parseInt(f.id.slice(0,2),16)}deg" alt="" loading="lazy" width="600" height="200"><span>${esc(f.t)}</span></button>`
}
function seriesShelf(){
 if(!seriesById.size)return '';
 const tools=btn('全部系列','allSeries','','plain')+btn('','slide','-1','turn','left','向前翻')+btn('','slide','1','turn','right','向后翻');
 const cards=[...seriesById.values()].slice(0,16).map(seriesCard).join('');
 return `<section class="shelf seriesShelf" data-key="series">${title('经典系列','',`<div class="controls">${tools}</div>`)}<div class="rail"><div class="track">${cards}</div></div></section>`
}
function seriesIndex(){
 if(seriesById.has(filter.series))return games();
 const keys=keywords(),list=[...seriesById.values()].filter(f=>keys.every(k=>f.lookup.includes(k)));
 const local=list.filter(f=>f.local),items=filter.mode==='local'?local:list;
 const bar=switcher([['all','全部',list.length],['local','已下载',local.length]],filter.mode||'all','seriesMode');
 return `<div class="familyHeader">${title('经典系列')}${bar}</div>`+(items.length?`<div class="seriesGrid">${items.map(seriesCard).join('')}</div>`:empty(search?'没有匹配的系列':'添加游戏后会按系列归类，也可以在 catalog.csv 指定系列'))
}
function allSeries(){
 const prev=tab==='series'&&filter.series&&seriesReturn;
 if(tab!=='series')remember();
 search=query.value=prev?.search||'';filter=prev?.filter||{};tab='series';page=0;
 render();window.scrollTo(0,prev?.y||0);
 if(prev)root.querySelector('.seriesTile[data-id="'+CSS.escape(prev.id)+'"]')?.focus({preventScroll:true})
}
function openSeries(id){
 const f=seriesById.get(id);if(!f)return;
 seriesReturn=tab==='series'?{id,search,filter:{...filter},y:window.scrollY}:null;
 if(tab!=='series')remember();
 goto('series',{series:id,side:f.local?'local':f.away?'away':'other'})
}
function albumIndex(f){return albumPositions.get(f.id)||0}
function albumBar(f){
 if(f.pics.length<2)return '';
 return btn('','albumStep','-1','posterStep','left','上一张')+`<span aria-live="polite">${albumIndex(f)+1} / ${f.pics.length}</span>`+btn('','albumStep','1','posterStep','right','下一张')
}
function albumBanner(f){
 const p=f.pics[albumIndex(f)];
 if(!p)return `<div class="familyHeader">${title(f.t)}${btn("全部系列","allSeries","","plain","left")}</div>`;
 return `<section class="albumHero"><img src="art/${p.id}" alt="${esc(p.t)}">${btn('全部系列','allSeries','','albumBack','left')}<h1>${esc(f.t)}</h1><div class="albumTools">${btn('查看海报','albumPhoto','','albumView')}${albumBar(f)}</div></section>`
}
function albumPhoto(){
 const f=seriesById.get(filter.series),p=f.pics[albumIndex(f)];
 modal='seriesPhoto';
 popup(f.t+' · '+p.t,`<img class="storeArt" src="art/${p.id}" alt="${esc(p.t)}"><div class="posterNav">${albumBar(f)}<a class="changePoster" download="${esc(p.name)}" href="art/${p.id}">保存海报</a></div>`)
}
function albumStep(dir){
 const f=seriesById.get(filter.series);
 if(!f||f.pics.length<2)return;
 albumPositions.set(f.id,(albumIndex(f)+Number(dir)+f.pics.length)%f.pics.length);
 const p=f.pics[albumIndex(f)],container=root.querySelector('.albumHero');
 const img=container.querySelector('img');
 img.src='art/'+p.id;img.alt=p.t;
 container.querySelector('[aria-live]').textContent=(albumIndex(f)+1)+' / '+f.pics.length;
 if(dialog.open&&modal==='seriesPhoto'){
  const last=document.activeElement?.dataset.id;
  albumPhoto();dialog.querySelector('[data-do="albumStep"][data-id="'+CSS.escape(last||dir)+'"]')?.focus({preventScroll:true})
 }else trigger(img,{opacity:[.5,1]})
}
Object.assign(actions,{family:openSeries,seriesMode:id=>{filter.mode=id;render()},allSeries,albumStep,albumPhoto});
document.addEventListener('keydown',e=>{
 if(tab!=='series'||!filter.series||e.ctrlKey||e.altKey||e.metaKey||e.isComposing||!['ArrowLeft','ArrowRight'].includes(e.key))return;
 if(dialog.open?modal!=='seriesPhoto':e.target!==document.body&&!e.target.closest('.albumHero'))return;
 e.preventDefault();e.stopImmediatePropagation();albumStep(e.key==='ArrowLeft'?-1:1)
},true);