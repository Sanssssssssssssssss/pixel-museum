const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const place=new Map();let opener,entryPoint='',restoreNext='',focusId='',lastRoute='home',firstDraw=true,lockNav=false;
const frames=new Map();
const trigger=(el,styles,options={})=>{if(el&&!reduced.matches)return fx.animate(el,styles,{duration:.24,ease:[.18,.85,.18,1],...options})};
const padIcon=k=>`<kbd class="keycap">${k}</kbd>`;
const uiButton=(text,action,id='',cls='',icon='',title='')=>{
 let label=title?' aria-label="'+esc(title)+'" title="'+esc(title)+'"':'';
 let attr=`data-do="${action}" data-id="${esc(id)}" class="${cls}" ${label}`;
 let arrow=cls.includes('rev');
 if(/\b(main|soft)\b/.test(cls)){
  let key=action==='detail'?'A':action==='shuffle'?'Y':'';
  return `<sl-button ${attr} size="medium" variant="${cls.includes('main')?'primary':'default'}"><span class="keybody">${key?padIcon(key):icon&&!arrow?ic(icon,17):''}${text}${arrow?ic(icon,17):''}</span></sl-button>`
 }
 return `<button type="button" ${attr}>${icon?ic(icon):''}${text}</button>`
};
function uiSelect(k,arr,val){
 const idx=Math.max(0,arr.indexOf(val));
 return `<sl-select data-f="${k}" value="n${idx}" aria-label="${esc(arr[0])}" placement="bottom-start" hoist size="medium"><span slot="expand-icon">${ic("more",15)}</span>${arr.map((txt,i)=>`<sl-option data-key="${i?esc(txt):''}" value="n${i}">${esc(txt)}</sl-option>`).join('')}</sl-select>`
}
function shelf(text,rows,action,id='',n=''){
 let key='s'+action+id;
 return `<section class="shelf" data-key="${esc(key)}">${title(text,n,`<div class="controls">${btn('查看全部',action,id,'plain')+btn('','slide','-1','turn','left','向前翻')+btn('','slide','1','turn','right','向后翻')}</div>`)}<div class="rail"><div class="track">${rows.map(card).join('')}</div></div></section>`
}
const scrolls=new Map(),oldTabs=new Map();let lastFilter=null;
function remember(){
 if(!D)return;
 const entry={filter:{...filter},page,y:window.scrollY,search,id:focusId};
 oldTabs.set(tab,entry)
}
function returnTo(name){
 if(tab===name){if(name==='games'||name==='series'||name==='ranks'){filter={};query.value=search='';page=0;render()}window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});return}
 remember();
 let v=oldTabs.get(name);
 if(!v){goto(name,{});return}
 tab=name;filter={...v.filter};page=v.page;query.value=search=v.search;restoreNext=v.id;render();window.scrollTo(0,v.y)
}
function initShelves(){
 frames.forEach(e=>e.destroy());frames.clear();
 document.querySelectorAll('.rail').forEach(rail=>{
  const box=rail.closest('.shelf'),key=box.dataset.key;
  let opts={align:'start',containScroll:'trimSnaps',slidesToScroll:'auto',duration:reduced.matches?0:24,startIndex:scrolls.get(key)||0};
  let embla=fx.EmblaCarousel(rail,opts);frames.set(box,embla);
  const buttons=box.querySelectorAll('.turn');
  const tick=()=>{
   scrolls.set(key,embla.selectedScrollSnap());
   for(let i=0;i<buttons.length;i++)buttons[i].disabled=i?!embla.canScrollNext():!embla.canScrollPrev();
   box.classList.toggle('static',!embla.canScrollNext()&&!embla.canScrollPrev())
  };
  tick();embla.on('select',tick).on('reInit',tick)
 })
}
function locateFocus(id){
 if(!id)return;
 const el=document.querySelector('.card [data-do=detail][data-id="'+CSS.escape(id)+'"]');
 if(el){el.focus({preventScroll:true});focusId=id}
}
function afterPaint(){
 initShelves();
 let next=tab;
 if(firstDraw||next!==lastRoute){
  let idx=Object.keys(tabs);let d=idx.indexOf(next)-idx.indexOf(lastRoute);
  trigger(root,{opacity:[.55,1],transform:[firstDraw?'translateY(7px)':'translateX('+(d>0?10:-10)+'px)','translate(0)']},{duration:.21});
 }
 lastRoute=next;firstDraw=false;
 if(restoreNext){locateFocus(restoreNext);restoreNext=''}
 document.querySelectorAll('.card img').forEach(img=>{
  if(!img.complete)img.addEventListener('load',()=>trigger(img,{opacity:[.3,1]},{duration:.18}),{once:true})
 });

}
function entering(){
 trigger(dialog,{opacity:[.7,1],transform:['translateY(14px) scale(.975)','translateY(0) scale(1)']},{type:fx.spring,duration:.32,bounce:.1});
}
let closing=false;
async function leave(){
 if(closing||busy||!dialog.open)return;
 closing=true;
 const a=trigger(dialog,{opacity:[1,.1],transform:['translateY(0)','translateY(7px)']},{duration:.12});
 if(a)await a;
 dialog.close();dialog.style.opacity=dialog.style.transform='';closing=false
}
function setup(){
 dialog.addEventListener('close',()=>{
  if(entryPoint&&tab===entryPoint)locateFocus(opener);
  opener='';entryPoint='';modal=''
 });
 document.addEventListener('click',ev=>{
  const b=ev.target.closest('[data-do]');
  if(!b)return;
  if(b.dataset.do==='detail'&&!dialog.open){
   opener=b.dataset.id;entryPoint=tab;focusId=opener
  }
  if(b.dataset.do==='slide'){
   const e=frames.get(b.closest('.shelf'));if(e)Number(b.dataset.id)>0?e.scrollNext():e.scrollPrev();
   ev.stopImmediatePropagation()
  }
 },true);
 document.addEventListener('sl-change',e=>{
  let s=e.target;if(!s.dataset.f)return;
  filter[s.dataset.f]=s.querySelector('[value="'+s.value+'"]')?.dataset.key||'';
  page=0;render()
 });
 document.addEventListener('pointerdown',e=>{
  let b=e.target.closest('button.turn,button.like,button.plat,sl-button');if(!b||b.disabled)return;
  trigger(b,{scale:[1,.96,1]},{duration:.26})
 });
 document.addEventListener('keydown',e=>{
  if(e.altKey||e.metaKey||e.ctrlKey||dialog.open||e.target.closest('input,textarea,sl-select,sl-button,select'))return;
  const el=document.activeElement.closest('.card'),keys=['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'];
  if(!keys.includes(e.key))return;
  let first=document.querySelector('.card button[data-do=detail]');
  if(e.target.closest('.exhibit,.unitLabel,.switcher,.folio,.cinema,.genreTile'))return;
  if(!el&&first){e.preventDefault();first.focus();return}
  if(!el)return;
  e.preventDefault();
  let els=[...el.parentElement.children],i=els.indexOf(el),wrap=el.closest('.shelf'),add=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0,next;
  if(wrap&&add===0){
   let sections=[...document.querySelectorAll('.shelf')],other=sections[sections.indexOf(wrap)+(e.key==='ArrowUp'?-1:1)];
   if(other?.matches('.hardware,.genres'))other=sections[sections.indexOf(other)+(e.key==='ArrowUp'?-1:1)];
   next=other?.querySelectorAll('.card')[frames.get(other)?.slidesInView()[0]||0]
  }else{
   if(!add)add=getComputedStyle(el.parentElement).gridTemplateColumns.split(' ').length*(e.key==='ArrowUp'?-1:1);
   next=els[i+add];
   if(wrap&&next&&!frames.get(wrap).slidesInView().includes(i+add))add>0?frames.get(wrap).scrollNext():frames.get(wrap).scrollPrev()
  }
  if(next){
   next.querySelector('button').focus({preventScroll:true});let r=next.getBoundingClientRect();
   if(r.top<0||r.bottom>innerHeight)window.scrollBy({top:r.top-innerHeight*.28,behavior:reduced.matches?'instant':'smooth'})
  }
 })
}