'use strict';
const actions=Object.create(null);
const $=s=>document.querySelector(s),root=$('#root'),dialog=$('#dialog'),query=$('#query');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>n.toLocaleString('zh-CN'),size=n=>n>=2**30?(n/2**30).toFixed(2)+' GiB':n>=2**20?+(n/2**20).toFixed(1)+' MiB':Math.ceil(n/1024)+' KiB';
const norm=s=>String(s).toLowerCase().replace(/精灵宝可梦|口袋妖怪|神奇宝贝|宠物小精灵|pokémon|pokemon/g,'宝可梦').replace(/马里奥|马莉欧|马利欧|玛丽/g,'马力欧').replace(/塞尔达传说|萨尔达|zelda/g,'塞尔达').replace(/银河战士|metroid/g,'密特罗德').replace(/[^\p{L}\d]/gu,'');
const tabs={home:'首页',games:'博物馆',series:'系列',ranks:'排行榜',saves:'存档',notes:'手记'};
const btn=uiButton, select=uiSelect;
const title=(s,n='',right='')=>`<div class="heading"><h2>${esc(s)}${n!==''?`<small>${esc(n)}</small>`:''}</h2>${right}</div>`;
const opt=(texts,sel)=>texts.map(x=>`<option ${x===sel?'selected':''}>${esc(x)}</option>`).join('');
const empty=s=>`<div class="empty">${ic('pad',36)}<p>${esc(s)}</p></div>`;
const cd=(s,x)=>`<span class="chip ${x||''}">${esc(s)}</span>`;
const showName=r=>r.t.replace(/-改(-.*)?$/,'').replace(/【.*?】/g,'').replace(/^\[改\]\s*/,'').replace(/ 无伤与无限道具$/,'').replace(/^塞尔达传说 /,'塞尔达传说 · ')||r.t;
const post=async(action,params={})=>{
 let res=await fetch('do',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...params})});
 let r=await res.json();if(!res.ok)throw Error(r.error||'操作没有完成');return r
};
async function get(path){const res=await fetch(path);if(!res.ok)throw Error('未能读取游戏库');return res.json()}
function say(s){let t=$('#toast');t.textContent=s;t.classList.add('on');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('on'),3300)}
function art(r){
 return r.a?`<img class="${r.p==='N64'?'wide':''}" src="art/${r.a}" loading="lazy" alt="${esc(r.t)}">`:`<div class="coverless">${machineArt(r.p)}<b>${esc(r.p)}</b></div>`
}
function grid(rows){return `<div class="grid">${rows.map(card).join('')}</div>`}
function section(text,rows,action,id='',n=''){return shelf(text,rows,action,id,n)}
function pages(rows,make,per=30,msg='没有匹配项，可以换个关键词或清空筛选。'){
 if(!rows.length)return empty(msg);
 let max=Math.ceil(rows.length/per);page=Math.min(Math.max(0,page),max-1);
 let out=make(rows.slice(page*per,(page+1)*per));
 return out+folio(max)
}
const countLabel=(s,n)=>esc(s)+'<small>'+fmt(n)+'</small>';
function switcher(items,current,code){
 return '<div class="switcher">'+items.map(([key,label,n])=>`<button type="button" data-do="${code}" data-id="${key}" aria-pressed="${key===current}">${n==null?esc(label):countLabel(label,n)}</button>`).join('')+'</div>'
}
const platformName={FC:'Famicom',SFC:'Super Famicom',N64:'Nintendo 64',MD:'Mega Drive',DC:'Dreamcast',PS1:'PlayStation',PS2:'PlayStation 2',GBA:'Game Boy Advance',GB:'Game Boy',GBC:'Game Boy Color',NDS:'Nintendo DS',NGC:'GameCube',SS:'Saturn'};
function queryKey(value){
 return norm(String(value).normalize('NFKD').replace(/[\u0300-\u036f]/g,''))
 .replace(/超级玛丽|超级马力欧|supermario/g,'马力欧').replace(/mario/g,'马力欧')
 .replace(/(?:the)?legendof塞尔达|塞尔达传说/g,'塞尔达')
 .replace(/最终幻想|太空战士|finalfantasy/g,'最终幻想')
 .replace(/刺猬索尼克|音速小子|sonic(?:thehedgehog)?/g,'索尼克')
 .replace(/恶魔城|castlevania/g,'恶魔城').replace(/星之卡比|星のカービィ|kirby/g,'卡比')
 .replace(/生化危机|resident(?:evil)|biohazard/g,'生化危机')
 .replace(/勇者斗恶龙|dragonquest|dragonwarrior/g,'勇者斗恶龙')
 .replace(/街头霸王|街霸|streetfighter/g,'街霸')
 .replace(/rockman|megaman|洛克人/g,'洛克人').replace(/donkeykong|大金刚/g,'大金刚')
 .replace(/宝可梦|poketto?monster/g,'宝可梦').replace(/contra|魂斗罗/g,'魂斗罗')
 .replace(/metalgearsolid|潜龙谍影/g,'合金装备')
 .replace(/finalfight|快打旋风/g,'快打旋风').replace(/ocarinaoftime/g,'时之笛')
}
function popup(name,content){
 dialog.innerHTML=`<div class="dtop"><b>${esc(name)}</b>${btn('','close','','square','close','关闭')}</div><div class="inside">${content}</div>`;
 if(!dialog.open){dialog.showModal();entering()}dialog.scrollTop=0
}
function historyRow(r){
 return `<div class="hist"><p>${esc(r.date.slice(0,16).replace('T',' '))}　${esc(r.device)}　${esc(r.status)} ${r.rate?'★ '+r.rate+'/5':''}</p>${r.progress?`<div>${esc(r.progress)}</div>`:''}${r.memo?`<div>${esc(r.memo)}</div>`:''}${r.next?`<div class="next">下次　${esc(r.next)}</div>`:''}</div>`
}
function edit(r){
 modal='edit';let prev=last(r)||{};
 popup('写游玩手记',`<h2>${esc(r.t)}</h2><form id="note"><div class="fields"><label>状态<select name="status">${opt(['未标记','想玩','在玩','已通关','搁置'],prev.status)}</select></label>
 <label>设备<input name="device" maxlength="60" value="${esc(prev.device)}" placeholder="掌机或主机"></label><label>评分<select name="rate">${[0,1,2,3,4,5].map(n=>`<option value="${n}" ${prev.rate===n?'selected':''}>${n?n+' 星':'未评分'}</option>`).join('')}</select></label></div>
 <label>玩到哪里<textarea name="progress" maxlength="1500" placeholder="地点、章节、遇到的难题"></textarea></label><label>下次想做什么<input name="next" maxlength="500" placeholder="下次打开游戏时，从这里开始"></label><label>这次感受<textarea name="memo" maxlength="1500"></textarea></label>
 <div class="row"><button class="main" type="submit">保存手记</button>${btn('返回','detail',r.id,'soft')}</div></form>`)
}
async function pending(fn,label){
 if(busy)return;busy=true;
 let wait=document.createElement('div');wait.className='busy';wait.textContent=label;
 (dialog.open?dialog:document.body).append(wait);
 try{await fn()}finally{busy=false;wait.remove()}
}
