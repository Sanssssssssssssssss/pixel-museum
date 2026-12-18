'use strict';
function fail(e){
 if(!dialog.open)return say(e.message);
 let err=dialog.querySelector('.failure')||document.createElement('p');
 err.className='failure';err.textContent=e.message;dialog.querySelector('.inside').prepend(err)
}
function detail(r){
 if(!r)throw Error('馆藏已变化，请刷新');
 selected=r.id;modal='detail';
 const history=U.games[r.id]?.history||[];
 const button=r.local?btn('定位文件','locate',r.id,'soft','folder'):r.available?btn('下载并校验','download',r.id,'soft','download'):'';
 popup('游戏详情',`<div class="detail"><div class="pic">${art(r)}</div><div>
 <div class="chips">${[r.p,r.local?r.kind:'未下载',r.g,r.e].filter(Boolean).map(t=>cd(t)).join('')}</div>
 <h2>${esc(r.t)}</h2><div class="row">${btn('写手记','edit',r.id,'main','notes')+button+btn(fav(r)?'已收藏':'收藏','fav',r.id,'plain','heart')}</div>
 </div></div><p>${esc(r.rel)} ${r.local?' · '+size(r.n):''}</p>${r.family?btn(esc(r.series),'family',r.family,'plain rev','right'):''}
 ${history.map(historyRow).join('')}`)
}
function tools(){
 modal='tools';
 popup('馆藏设置',`<form id="library"><label>游戏目录<input required name="path" value="${esc(D.path)}"></label>
 <div class="row">${btn('浏览','pick','path','soft','folder')}<button class="main" type="submit">扫描并使用</button>${btn('打开目录','folder','root','plain','folder')}</div></form>
 <h3>本地数据</h3><code>${esc(D.data)}</code>
 <div class="row">${btn('数据目录','folder','data','soft','folder')+btn('备份存档','backup','','soft','saves')}</div>
 <details><summary>封面、海报和自定义目录</summary><p>封面图和游戏使用相同的文件名，放在一起。宽幅图放在数据目录的 posters/系列名/。自定义系列、类型、评分和待下载条目使用 catalog.csv。</p></details>
 <div class="row">${btn('退出像素馆','exit','','plain')}</div>`)
}
function backup(){
 modal='backup';
 popup('备份设备存档',`<form id="backup"><label>设备名称<input required name="device" maxlength="48" placeholder="掌机或烧录卡"></label>
 <label>存档目录<input required name="source" placeholder="选择存档所在的文件夹"></label>
 <div class="row">${btn('浏览','pick','source','soft','folder')}<button class="main" type="submit">创建备份</button></div>
 <p>先保存游戏并退出。每次创建独立的 ZIP，完成后逐个校验。</p></form>`)
}
async function scan(path){
 await post('scan',{path});dialog.close();D.scanning=true;say('正在扫描游戏目录…');watch()
}
function downloads(){
 modal='downloads';
 const r=transfer;
 popup('下载进度',r.file?`<h3>${esc(r.file)}</h3><progress ${r.total?`value="${r.bytes}" max="${r.total}"`:''}></progress>
 <p>${size(r.bytes)}　${esc(r.message)}</p>${r.active?btn('取消下载','cancel','','plain','close'):btn('刷新馆藏','refresh','','main','sync')}`:
 `<p>在数据目录的 catalog.csv 填入游戏路径、HTTPS 地址和 SHA-256，就可以从「未下载」选择文件。</p>${btn('打开数据目录','folder','data','soft','folder')}`)
}
function watch(){
 clearTimeout(pollTimer);
 $('#downloads').classList.toggle('active',!!transfer.active);
 if(!D.scanning&&!transfer.active)return;
 pollTimer=setTimeout(async()=>{
  try{
   const s=await get('status');transfer=s.transfer;
   if(dialog.open&&modal==='downloads')downloads();
   if(D.scanning&&!s.scanning){
    await load();say(s.problem||'馆藏已更新');
    return
   }
   watch()
  }catch(e){fail(e)}
 },900)
}
async function act(a,id){
 if(busy)return;
 if(actions[a]){if(dialog.open&&a==='family')dialog.close();return actions[a](id)}
 switch(a){
  case 'tab': if(tab==='series'&&id===tab&&filter.series)return allSeries();return returnTo(id);
  case 'tools': return tools();
  case 'refresh': return scan();
  case 'downloads': return downloads();
  case 'backup': return backup();
  case 'close': return leave();
  case 'focus': return featureGame(+id);
  case 'shuffle': return featureGame(hero+1);
  case 'recent': remember();return goto('games',{sort:'最近入库'});
  case 'machine': dialog.close();remember();return goto('games',{p:id,side:id&&!D.platforms[id]?'away':'local'});
  case 'systems': return openSystems();
  case 'reset': return goto(tab,{series:filter.series,side:filter.side});
  case 'page': page=Number(id);render();return window.scrollTo(0,0);
  case 'board': case 'side': filter[a]=id;page=0;render();return;
  case 'detail': return detail(by.get(id));
  case 'edit': return edit(by.get(id));
  case 'fav':
   U=await post('fav',{rev:U.rev,id});restoreNext=id;render();
   if(dialog.open)detail(by.get(id));return;
  case 'folder': case 'locate':return post(a,{id});
  case 'pick': {
   const target=dialog.querySelector('input[name="'+CSS.escape(id)+'"]');
   await pending(async()=>{const v=await post('pick');if(v.path)target.value=v.path},'请选择目录…');return
  }
  case 'download': case 'cancel':
   await post(a,{id});transfer=(await get('status')).transfer;downloads();watch();return;
  case 'exit':
   await post('exit');clearTimeout(pollTimer);dialog.close();
   document.body.innerHTML='<main class="wrap"><h2>像素馆已退出</h2></main>';return
 }
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-do]');
 if(b)act(b.dataset.do,b.dataset.id).catch(fail);
 if(ev.target===dialog&&!busy){
  const rect=dialog.getBoundingClientRect();
  if(ev.clientX<rect.left||ev.clientX>rect.right||ev.clientY<rect.top||ev.clientY>rect.bottom)leave()
 }
});
dialog.oncancel=e=>{e.preventDefault();leave()};
dialog.onsubmit=ev=>{
 ev.preventDefault();
 const f=ev.target,values=Object.fromEntries(new FormData(f).entries());
 pending(async()=>{
  if(f.id==='library')return scan(values.path);
  if(f.id==='note'){
   U=await post('note',{...values,id:selected,rev:U.rev});
   render();detail(by.get(selected));return
  }
  if(f.id==='backup'){
   const out=await post('backup',values);
   dialog.close();await load();goto('saves');say('已校验 '+out.count+' 个存档')
  }
 },f.id==='backup'?'正在备份并校验…':'保存中…').catch(fail)
};
let delay;
query.oninput=ev=>{
 clearTimeout(delay);
 if(ev.isComposing)return;
 delay=setTimeout(()=>{
  if(!L||dialog.open)return;
  search=query.value.trim();
  if(!['games','series','ranks','saves'].includes(tab)){filter={};tab='games'}
  page=0;render();window.scrollTo(0,0)
 },140)
};
document.addEventListener('keydown',e=>{
 if(dialog.open||e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return;
 if(e.target.matches('.folio input')&&e.key==='Enter')return act('page',Math.max(0,Number(e.target.value)-1));
 if(e.target.closest('input,select,textarea,sl-select'))return;
 if(e.key==='/'){e.preventDefault();query.focus()}
 if(tab==='home'&&featured.length&&e.key.toLowerCase()==='y')featureGame(hero+1);
 if(tab==='home'&&featured.length&&e.key.toLowerCase()==='a')detail(featured[hero])
});
$('#find').insertAdjacentHTML('afterbegin',ic('search',19));
$('#settings').innerHTML=ic('tools',22);$('#downloads').innerHTML=ic('download',21);
setup();
load().catch(e=>{root.textContent='无法打开馆藏。'+e.message});
