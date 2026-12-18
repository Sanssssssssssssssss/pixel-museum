'use strict';
let D,U,L,by,plats,featured=[],hero=0,tab='home',page=0,filter={},search='',toastTimer;
let busy=false,modal='',selected='',pollTimer,transfer={};
const last=r=>U.games[r.id]?.history[0], fav=r=>U.games[r.id]?.fav;
const keywords=()=>search.trim().split(/\s+/).map(queryKey).filter(Boolean);
const showDate=stamp=>stamp.replace(/^(\d{4})(\d\d)(\d\d)-(\d\d)(\d\d).*/,'$1-$2-$3 $4:$5');
const byName=new Intl.Collator('zh-CN',{numeric:true});
const latest=rows=>[...rows].sort((a,b)=>b.modified-a.modified);
const searchMatch=(terms,row)=>terms.every(t=>row.lookup.includes(t));
function backdrop(r){
 return landscape(seriesById.get(r.family)?.pics[0])
}
function panorama(r){
 const heading=r.series&&r.t.startsWith(r.series)?r.t.slice(r.series.length).replace(/^[·：: \-]+/,''):'';
 return `<div class="scene"><img class="land" src="${backdrop(r)}" alt="">
 <div class="intro"><div class="signature">
 ${r.a?`<button class="boxArt" data-do="detail" data-id="${r.id}"><img src="art/${r.a}" alt="${esc(r.t)}"></button>`:''}
 <div class="wordmark"><h1>${heading?`<span>${esc(r.series)}</span>`:''}${esc(heading||r.t)}</h1>
 <div class="editionLinks">${btn(esc(r.p),'machine',r.p)}${r.family?'<i></i>'+btn('系列作品','family',r.family):''}</div></div></div>
 <div class="row">${btn('查看游戏','detail',r.id,'main','pad')}${featured.length>1?btn('换一款','shuffle','','soft','shuffle'):''}</div></div></div>`
}
function cinema(){
 if(!featured.length)return `<section class="hero cinema welcome"><div class="scene"><img class="land" src="horizon.svg" alt=""><div class="intro">
 <h1>${D.scanning?'正在整理馆藏':'你的第一盘卡带'}</h1>
 <p>${D.scanning?'扫描完成后，馆藏会自动显示。':'选一个游戏目录，按机种浏览你的收藏。'}</p>
 <div class="row">${btn('选择游戏目录','tools','','main','folder')+btn('备份存档','backup','','soft','saves')}</div>
 </div></div></section>`;
 const film=featured.length>1?`<div class="film">${featured.map((r,i)=>`<button data-do="focus" data-id="${i}" aria-label="${esc(r.t)}" aria-pressed="${i===hero}"><img src="${r.a?'art/'+r.a:backdrop(r)}" alt=""></button>`).join('')}</div>`:'';
 return `<section class="hero cinema">${panorama(featured[hero])}${film}</section>`
}
function home(){
 const active=L.filter(r=>last(r)?.status==='在玩');
 const recent=latest(L.filter(r=>r.local)).slice(0,16);
 return cinema()+(D.problem?`<p class="failure">${esc(D.problem)}</p>`:'')+
 seriesShelf()+(active.length?shelf('接着玩',active.slice(0,16),'tab','notes'):'')+
 (plats.length?rack():'')+(recent.length?shelf('最近入库',recent,'recent'):'')+
 (!L.length?`<section class="startSteps">${['GBA','N64','PS1'].map(p=>`<div>${machineArt(p)}<b>${esc(platformName[p])}</b></div>`).join('')}</section>`:'')
}
function card(r){
 const flag=!r.local?'未下载':r.e?'改':r.kind==='游戏包'?'包':r.p;
 return `<article class="card"><button data-do="detail" data-id="${r.id}" title="${esc(r.t+' · '+r.p)}">
 <div class="pic ${r.p==='N64'?'landscape':''}" style="--cover:url(${r.a?'art/'+r.a:'horizon.svg'})">${art(r)}</div>
 <div class="caption"><strong>${esc(showName(r))}</strong><small>${esc(flag)}</small></div></button>
 ${btn('','fav',r.id,'like '+(fav(r)?'active':''),'heart',fav(r)?'取消收藏':'收藏')}</article>`
}
function folio(max){
 if(max<2)return '';
 return `<div class="folio">${btn('','page',Math.max(0,page-1),'plain','left','上一页')}<label><input id="jump" aria-label="页码" type="number" min="1" max="${max}" value="${page+1}"> / ${max}</label>${btn('','page',Math.min(max-1,page+1),'plain','right','下一页')}</div>`
}
function games(){
 const family=seriesById.get(filter.series),terms=keywords();
 let group=L.filter(r=>!family||family.ids.has(r.id));
 const systems=[...new Set(group.map(r=>r.p))],genres=[...new Set(group.map(r=>r.g).filter(Boolean))].sort();
 const accepted=r=>!filter.tag||({'我的收藏':fav(r),'改版':r.e,'游戏包':r.kind==='游戏包','有手记':last(r)})[filter.tag];
 group=group.filter(r=>(!filter.p||r.p===filter.p)&&(!filter.g||filter.g===r.g)&&accepted(r)&&searchMatch(terms,r));
 const count=group.filter(r=>r.local).length,side=filter.side||'local';
 const rows=group.filter(r=>r.local===(side==='local'));
 const controls=switcher([['local','已下载',count],['away','未下载',group.length-count]],side,'side');
 const heading=title(family?'系列作品':'游戏博物馆', '',btn('刷新馆藏','refresh','','plain','sync'));
 const reset=filter.p||filter.g||filter.tag||search?btn('清空筛选','reset','','plain','close'):'';
 return (family?albumBanner(family):'')+heading+controls+
 `<div class="criteria">${select('p',['全部机种',...systems],filter.p)+select('g',['全部类型',...genres],filter.g)+select('tag',['全部标签','我的收藏','改版','游戏包','有手记'],filter.tag)+select('sort',['名称顺序','最近入库'],filter.sort)+reset}</div>`+
 pages(filter.sort?latest(rows):rows,grid,24,!group.length&&L.length?'当前筛选没有结果':side==='local'?'从设置选择游戏目录，或切换至未下载。':'可在数据目录的 catalog.csv 中添加想玩的作品。')
}
function notes(){
 const rows=L.filter(last).sort((a,b)=>last(b).date.localeCompare(last(a).date));
 return title('游玩手记','',btn('选游戏记一笔','tab','games','main','plus'))+
 pages(rows,a=>a.map(r=>`<button class="entry" data-do="detail" data-id="${r.id}"><div class="thumb">${art(r)}</div><div><h3>${esc(r.t)}</h3>${historyRow(last(r))}</div></button>`).join(''),18,'还没有手记')+(L.some(fav)?title('我的收藏')+grid(L.filter(fav)):'')
}
function ranks(){
 const personal=filter.board!=='catalog';
 const rating=r=>personal?(last(r)?.rate||0):r.score;
 const terms=keywords(),rows=L.filter(r=>rating(r)&&searchMatch(terms,r)&&(!filter.p||filter.p===r.p)).sort((a,b)=>rating(b)-rating(a));
 return title('排行榜')+switcher([['mine','我的评分'],['catalog','目录评分']],personal?'mine':'catalog','board')+
 `<div class="criteria">${select('p',['全部机种',...plats],filter.p)}</div>`+
 pages(rows,a=>a.map((r,i)=>`<button data-do="detail" data-id="${r.id}" class="rawrecord"><small>${page*20+i+1}</small><b>${esc(r.t)}</b><small>${esc(r.p)}</small><b>${rating(r)}${personal?' ★':''}</b></button>`).join(''),20,personal?'在游玩手记里给作品打分，或更换筛选条件。':'目录评分来自 catalog.csv 的 score 列。')
}
function saves(){
 const tags=[...new Set(D.saves.map(s=>s.tag))];
 const rows=D.saves.filter(s=>(!filter.device||filter.device===s.tag)&&(!filter.mode||filter.mode===s.mode)&&searchMatch(keywords(),s));
 return title('设备存档','',btn('备份存档','backup','','main','saves'))+
 `<div class="criteria">${select('device',['全部设备',...tags],filter.device)+select('mode',['全部类型','普通','即时'],filter.mode)+btn('打开备份目录','folder','vault','plain','folder')}</div>`+
 pages(rows,a=>a.map(s=>`<div class="item"><div class="grow"><h4>${esc(s.path.split('/').pop())}</h4><p>${esc(s.tag)} · ${showDate(esc(s.when))} · ${esc(s.mode)} · ${size(s.size)}</p><code>${esc(s.path)}</code></div><a download href="save/${s.id}">导出副本</a></div>`).join(''),20,'选择设备的存档目录，创建第一个备份。')
}
function render(){
 $('#nav').innerHTML=Object.entries(tabs).map(([k,v])=>btn(v,'tab',k,k===tab?'active':'')).join('');
 root.innerHTML=({home,games,series:seriesIndex,ranks,saves,notes})[tab]();
 const jump=root.querySelector('.folio'),criteria=root.querySelector('.criteria');
 if(jump&&criteria){const clone=jump.cloneNode(true);clone.querySelector('input').id='jumpTop';criteria.append(clone)}
 query.placeholder=tab==='saves'?'搜索设备与存档':tab==='series'&&!filter.series?'搜索系列':'搜索馆藏';
 afterPaint()
}
function goto(name,params={}){
 search=query.value='';filter=params;page=0;tab=name;render();window.scrollTo(0,0)
}
async function load(){
 D=await get('state');U=D.profile;L=D.items;transfer=D.transfer;
 L.sort((a,b)=>byName.compare(a.t,b.t));by=new Map(L.map(r=>[r.id,r]));
 plats=[...new Set(L.map(r=>r.p))];
 prepareSeries();
 const familyIds=new Map(D.series.map(f=>[f.t,f.id]));
 for(const r of L){r.family=familyIds.get(r.series);r.lookup=queryKey([r.t,r.p,r.series,r.g,r.rel,platformName[r.p]||''].join(' '))}
 for(const s of D.saves)s.lookup=queryKey(s.tag+' '+s.path);
 const available=latest(L.filter(r=>r.local));
 const picks=D.series.filter(f=>f.pics.length&&f.local).slice(0,6).map(f=>f.members.map(k=>by.get(k)).find(r=>r.local&&r.a)||f.members.map(k=>by.get(k)).find(r=>r.local));
 featured=[...new Set([...picks,...available.filter(r=>r.a).slice(0,6),...available.slice(0,6)])].slice(0,6);
 hero=0;
 $('#stat').innerHTML=btn(fmt(available.length)+' 份文件　'+size(available.reduce((n,r)=>n+r.n,0)),'tools','','plain','disk','管理馆藏');
 render();watch()
}
