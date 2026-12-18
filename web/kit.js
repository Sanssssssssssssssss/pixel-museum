(()=>{function as(t){return typeof t=="number"}function os(t){return typeof t=="string"}function Or(t){return typeof t=="boolean"}function rn(t){return Object.prototype.toString.call(t)==="[object Object]"}function j(t){return Math.abs(t)}function ss(t){return Math.sign(t)}function To(t,e){return j(t-e)}function Iu(t,e){if(t===0||e===0||j(t)<=j(e))return 0;let o=To(j(t),j(e));return j(o/t)}function Nu(t){return Math.round(t*100)/100}function _o(t){return ko(t).map(Number)}function $t(t){return t[Po(t)]}function Po(t){return Math.max(0,t.length-1)}function is(t,e){return e===Po(t)}function an(t,e=0){return Array.from(Array(t),(o,r)=>e+r)}function ko(t){return Object.keys(t)}function sn(t,e){return[t,e].reduce((o,r)=>(ko(r).forEach(a=>{let s=o[a],i=r[a],n=rn(s)&&rn(i);o[a]=n?sn(s,i):i}),o),{})}function rs(t,e){return typeof e.MouseEvent<"u"&&t instanceof e.MouseEvent}function Hu(t,e){let o={start:r,center:a,end:s};function r(){return 0}function a(l){return s(l)/2}function s(l){return e-l}function i(l,f){return os(t)?o[t](l):t(e,l,f)}return{measure:i}}function Mo(){let t=[];function e(a,s,i,n={passive:!0}){let l;if("addEventListener"in a)a.addEventListener(s,i,n),l=()=>a.removeEventListener(s,i,n);else{let f=a;f.addListener(i),l=()=>f.removeListener(i)}return t.push(l),r}function o(){t=t.filter(a=>a())}let r={add:e,clear:o};return r}function Uu(t,e,o,r){let a=Mo(),s=1e3/60,i=null,n=0,l=0;function f(){a.add(t,"visibilitychange",()=>{t.hidden&&p()})}function c(){m(),a.clear()}function u(g){if(!l)return;i||(i=g,o(),o());let h=g-i;for(i=g,n+=h;n>=s;)o(),n-=s;let y=n/s;r(y),l&&(l=e.requestAnimationFrame(u))}function d(){l||(l=e.requestAnimationFrame(u))}function m(){e.cancelAnimationFrame(l),i=null,n=0,l=0}function p(){i=null,n=0}return{init:f,destroy:c,start:d,stop:m,update:o,render:r}}function qu(t,e){let o=e==="rtl",r=t==="y",a=r?"y":"x",s=r?"x":"y",i=!r&&o?-1:1,n=c(),l=u();function f(p){let{height:x,width:g}=p;return r?x:g}function c(){return r?"top":o?"right":"left"}function u(){return r?"bottom":o?"left":"right"}function d(p){return p*i}return{scroll:a,cross:s,startEdge:n,endEdge:l,measureSize:f,direction:d}}function Ae(t=0,e=0){let o=j(t-e);function r(f){return f<t}function a(f){return f>e}function s(f){return r(f)||a(f)}function i(f){return s(f)?r(f)?t:e:f}function n(f){return o?f-o*Math.ceil((f-e)/o):f}return{length:o,max:e,min:t,constrain:i,reachedAny:s,reachedMax:a,reachedMin:r,removeOffset:n}}function nn(t,e,o){let{constrain:r}=Ae(0,t),a=t+1,s=i(e);function i(d){return o?j((a+d)%a):r(d)}function n(){return s}function l(d){return s=i(d),u}function f(d){return c().set(n()+d)}function c(){return nn(t,n(),o)}let u={get:n,set:l,add:f,clone:c};return u}function Wu(t,e,o,r,a,s,i,n,l,f,c,u,d,m,p,x,g,h,y){let{cross:v,direction:S}=t,_=["INPUT","SELECT","TEXTAREA"],A={passive:!1},k=Mo(),C=Mo(),M=Ae(50,225).constrain(m.measure(20)),T={mouse:300,touch:400},E={mouse:500,touch:600},V=p?43:25,R=!1,B=0,U=0,G=!1,F=!1,O=!1,ht=!1;function ne(D){if(!y)return;function z(ft){(Or(y)||y(D,ft))&&Lt(ft)}let K=e;k.add(K,"dragstart",ft=>ft.preventDefault(),A).add(K,"touchmove",()=>{},A).add(K,"touchend",()=>{}).add(K,"touchstart",z).add(K,"mousedown",z).add(K,"touchcancel",J).add(K,"contextmenu",J).add(K,"click",Ot,!0)}function At(){k.clear(),C.clear()}function Xt(){let D=ht?o:e;C.add(D,"touchmove",st,A).add(D,"touchend",J).add(D,"mousemove",st,A).add(D,"mouseup",J)}function Yt(D){let z=D.nodeName||"";return _.includes(z)}function Dt(){return(p?E:T)[ht?"mouse":"touch"]}function Vt(D,z){let K=u.add(ss(D)*-1),ft=c.byDistance(D,!p).distance;return p||j(D)<M?ft:g&&z?ft*.5:c.byIndex(K.get(),0).distance}function Lt(D){let z=rs(D,r);ht=z,O=p&&z&&!D.buttons&&R,R=To(a.get(),i.get())>=2,!(z&&D.button!==0)&&(Yt(D.target)||(G=!0,s.pointerDown(D),f.useFriction(0).useDuration(0),a.set(i),Xt(),B=s.readPoint(D),U=s.readPoint(D,v),d.emit("pointerDown")))}function st(D){if(!rs(D,r)&&D.touches.length>=2)return J(D);let K=s.readPoint(D),ft=s.readPoint(D,v),Tt=To(K,B),gt=To(ft,U);if(!F&&!ht&&(!D.cancelable||(F=Tt>gt,!F)))return J(D);let Se=s.pointerMove(D);Tt>x&&(O=!0),f.useFriction(.3).useDuration(.75),n.start(),a.add(S(Se)),D.preventDefault()}function J(D){let K=c.byDistance(0,!1).index!==u.get(),ft=s.pointerUp(D)*Dt(),Tt=Vt(S(ft),K),gt=Iu(ft,Tt),Se=V-10*gt,le=h+gt/50;F=!1,G=!1,C.clear(),f.useDuration(Se).useFriction(le),l.distance(Tt,!p),ht=!1,d.emit("pointerUp")}function Ot(D){O&&(D.stopPropagation(),D.preventDefault(),O=!1)}function xt(){return G}return{init:ne,destroy:At,pointerDown:xt}}function Gu(t,e){let r,a;function s(u){return u.timeStamp}function i(u,d){let p=`client${(d||t.scroll)==="x"?"X":"Y"}`;return(rs(u,e)?u:u.touches[0])[p]}function n(u){return r=u,a=u,i(u)}function l(u){let d=i(u)-i(a),m=s(u)-s(r)>170;return a=u,m&&(r=u),d}function f(u){if(!r||!a)return 0;let d=i(a)-i(r),m=s(u)-s(r),p=s(u)-s(a)>170,x=d/m;return m&&!p&&j(x)>.1?x:0}return{pointerDown:n,pointerMove:l,pointerUp:f,readPoint:i}}function Ku(){function t(o){let{offsetTop:r,offsetLeft:a,offsetWidth:s,offsetHeight:i}=o;return{top:r,right:a+s,bottom:r+i,left:a,width:s,height:i}}return{measure:t}}function ju(t){function e(r){return t*(r/100)}return{measure:e}}function Xu(t,e,o,r,a,s,i){let n=[t].concat(r),l,f,c=[],u=!1;function d(g){return a.measureSize(i.measure(g))}function m(g){if(!s)return;f=d(t),c=r.map(d);function h(y){for(let v of y){if(u)return;let S=v.target===t,_=r.indexOf(v.target),A=S?f:c[_],k=d(S?t:r[_]);if(j(k-A)>=.5){g.reInit(),e.emit("resize");break}}}l=new ResizeObserver(y=>{(Or(s)||s(g,y))&&h(y)}),o.requestAnimationFrame(()=>{n.forEach(y=>l.observe(y))})}function p(){u=!0,l&&l.disconnect()}return{init:m,destroy:p}}function Yu(t,e,o,r,a,s){let i=0,n=0,l=a,f=s,c=t.get(),u=0;function d(){let A=r.get()-t.get(),k=!l,C=0;return k?(i=0,o.set(r),t.set(r),C=A):(o.set(t),i+=A/l,i*=f,c+=i,t.add(i),C=c-u),n=ss(C),u=c,_}function m(){let A=r.get()-e.get();return j(A)<.001}function p(){return l}function x(){return n}function g(){return i}function h(){return v(a)}function y(){return S(s)}function v(A){return l=A,_}function S(A){return f=A,_}let _={direction:x,duration:p,velocity:g,seek:d,settled:m,useBaseFriction:y,useBaseDuration:h,useFriction:S,useDuration:v};return _}function Zu(t,e,o,r,a){let s=a.measure(10),i=a.measure(50),n=Ae(.1,.99),l=!1;function f(){return!(l||!t.reachedAny(o.get())||!t.reachedAny(e.get()))}function c(m){if(!f())return;let p=t.reachedMin(e.get())?"min":"max",x=j(t[p]-e.get()),g=o.get()-e.get(),h=n.constrain(x/i);o.subtract(g*h),!m&&j(g)<s&&(o.set(t.constrain(o.get())),r.useDuration(25).useBaseFriction())}function u(m){l=!m}return{shouldConstrain:f,constrain:c,toggleActive:u}}function Qu(t,e,o,r,a){let s=Ae(-e+t,0),i=u(),n=c(),l=d();function f(p,x){return To(p,x)<=1}function c(){let p=i[0],x=$t(i),g=i.lastIndexOf(p),h=i.indexOf(x)+1;return Ae(g,h)}function u(){return o.map((p,x)=>{let{min:g,max:h}=s,y=s.constrain(p),v=!x,S=is(o,x);return v?h:S||f(g,y)?g:f(h,y)?h:y}).map(p=>parseFloat(p.toFixed(3)))}function d(){if(e<=t+a)return[s.max];if(r==="keepSnaps")return i;let{min:p,max:x}=n;return i.slice(p,x)}return{snapsContained:l,scrollContainLimit:n}}function Ju(t,e,o){let r=e[0],a=o?r-t:$t(e);return{limit:Ae(a,r)}}function tc(t,e,o,r){let s=e.min+.1,i=e.max+.1,{reachedMin:n,reachedMax:l}=Ae(s,i);function f(d){return d===1?l(o.get()):d===-1?n(o.get()):!1}function c(d){if(!f(d))return;let m=t*(d*-1);r.forEach(p=>p.add(m))}return{loop:c}}function ec(t){let{max:e,length:o}=t;function r(s){let i=s-e;return o?i/-o:0}return{get:r}}function oc(t,e,o,r,a){let{startEdge:s,endEdge:i}=t,{groupSlides:n}=a,l=u().map(e.measure),f=d(),c=m();function u(){return n(r).map(x=>$t(x)[i]-x[0][s]).map(j)}function d(){return r.map(x=>o[s]-x[s]).map(x=>-j(x))}function m(){return n(f).map(x=>x[0]).map((x,g)=>x+l[g])}return{snaps:f,snapsAligned:c}}function rc(t,e,o,r,a,s){let{groupSlides:i}=a,{min:n,max:l}=r,f=c();function c(){let d=i(s),m=!t||e==="keepSnaps";return o.length===1?[s]:m?d:d.slice(n,l).map((p,x,g)=>{let h=!x,y=is(g,x);if(h){let v=$t(g[0])+1;return an(v)}if(y){let v=Po(s)-$t(g)[0]+1;return an(v,$t(g)[0])}return p})}return{slideRegistry:f}}function ac(t,e,o,r,a){let{reachedAny:s,removeOffset:i,constrain:n}=r;function l(p){return p.concat().sort((x,g)=>j(x)-j(g))[0]}function f(p){let x=t?i(p):n(p),g=e.map((y,v)=>({diff:c(y-x,0),index:v})).sort((y,v)=>j(y.diff)-j(v.diff)),{index:h}=g[0];return{index:h,distance:x}}function c(p,x){let g=[p,p+o,p-o];if(!t)return p;if(!x)return l(g);let h=g.filter(y=>ss(y)===x);return h.length?l(h):$t(g)-o}function u(p,x){let g=e[p]-a.get(),h=c(g,x);return{index:p,distance:h}}function d(p,x){let g=a.get()+p,{index:h,distance:y}=f(g),v=!t&&s(g);if(!x||v)return{index:h,distance:p};let S=e[h]-y,_=p+c(S,0);return{index:h,distance:_}}return{byDistance:d,byIndex:u,shortcut:c}}function sc(t,e,o,r,a,s,i){function n(u){let d=u.distance,m=u.index!==e.get();s.add(d),d&&(r.duration()?t.start():(t.update(),t.render(1),t.update())),m&&(o.set(e.get()),e.set(u.index),i.emit("select"))}function l(u,d){let m=a.byDistance(u,d);n(m)}function f(u,d){let m=e.clone().set(u),p=a.byIndex(m.get(),d);n(p)}return{distance:l,index:f}}function ic(t,e,o,r,a,s,i,n){let l={passive:!0,capture:!0},f=0;function c(m){if(!n)return;function p(x){if(new Date().getTime()-f>10)return;i.emit("slideFocusStart"),t.scrollLeft=0;let y=o.findIndex(v=>v.includes(x));as(y)&&(a.useDuration(0),r.index(y,0),i.emit("slideFocus"))}s.add(document,"keydown",u,!1),e.forEach((x,g)=>{s.add(x,"focus",h=>{(Or(n)||n(m,h))&&p(g)},l)})}function u(m){m.code==="Tab"&&(f=new Date().getTime())}return{init:c}}function Ao(t){let e=t;function o(){return e}function r(l){e=i(l)}function a(l){e+=i(l)}function s(l){e-=i(l)}function i(l){return as(l)?l:l.get()}return{get:o,set:r,add:a,subtract:s}}function ln(t,e){let o=t.scroll==="x"?i:n,r=e.style,a=null,s=!1;function i(d){return`translate3d(${d}px,0px,0px)`}function n(d){return`translate3d(0px,${d}px,0px)`}function l(d){if(s)return;let m=Nu(t.direction(d));m!==a&&(r.transform=o(m),a=m)}function f(d){s=!d}function c(){s||(r.transform="",e.getAttribute("style")||e.removeAttribute("style"))}return{clear:c,to:l,toggleActive:f}}function nc(t,e,o,r,a,s,i,n,l){let c=_o(a),u=_o(a).reverse(),d=h().concat(y());function m(k,C){return k.reduce((M,T)=>M-a[T],C)}function p(k,C){return k.reduce((M,T)=>m(M,C)>0?M.concat([T]):M,[])}function x(k){return s.map((C,M)=>({start:C-r[M]+.5+k,end:C+e-.5+k}))}function g(k,C,M){let T=x(C);return k.map(E=>{let V=M?0:-o,R=M?o:0,B=M?"end":"start",U=T[E][B];return{index:E,loopPoint:U,slideLocation:Ao(-1),translate:ln(t,l[E]),target:()=>n.get()>U?V:R}})}function h(){let k=i[0],C=p(u,k);return g(C,o,!1)}function y(){let k=e-i[0]-1,C=p(c,k);return g(C,-o,!0)}function v(){return d.every(({index:k})=>{let C=c.filter(M=>M!==k);return m(C,e)<=.1})}function S(){d.forEach(k=>{let{target:C,translate:M,slideLocation:T}=k,E=C();E!==T.get()&&(M.to(E),T.set(E))})}function _(){d.forEach(k=>k.translate.clear())}return{canLoop:v,clear:_,loop:S,loopPoints:d}}function lc(t,e,o){let r,a=!1;function s(l){if(!o)return;function f(c){for(let u of c)if(u.type==="childList"){l.reInit(),e.emit("slidesChanged");break}}r=new MutationObserver(c=>{a||(Or(o)||o(l,c))&&f(c)}),r.observe(t,{childList:!0})}function i(){r&&r.disconnect(),a=!0}return{init:s,destroy:i}}function fc(t,e,o,r){let a={},s=null,i=null,n,l=!1;function f(){n=new IntersectionObserver(p=>{l||(p.forEach(x=>{let g=e.indexOf(x.target);a[g]=x}),s=null,i=null,o.emit("slidesInView"))},{root:t.parentElement,threshold:r}),e.forEach(p=>n.observe(p))}function c(){n&&n.disconnect(),l=!0}function u(p){return ko(a).reduce((x,g)=>{let h=parseInt(g),{isIntersecting:y}=a[h];return(p&&y||!p&&!y)&&x.push(h),x},[])}function d(p=!0){if(p&&s)return s;if(!p&&i)return i;let x=u(p);return p&&(s=x),p||(i=x),x}return{init:f,destroy:c,get:d}}function uc(t,e,o,r,a,s){let{measureSize:i,startEdge:n,endEdge:l}=t,f=o[0]&&a,c=p(),u=x(),d=o.map(i),m=g();function p(){if(!f)return 0;let y=o[0];return j(e[n]-y[n])}function x(){if(!f)return 0;let y=s.getComputedStyle($t(r));return parseFloat(y.getPropertyValue(`margin-${l}`))}function g(){return o.map((y,v,S)=>{let _=!v,A=is(S,v);return _?d[v]+c:A?d[v]+u:S[v+1][n]-y[n]}).map(j)}return{slideSizes:d,slideSizesWithGaps:m,startGap:c,endGap:u}}function cc(t,e,o,r,a,s,i,n,l){let{startEdge:f,endEdge:c,direction:u}=t,d=as(o);function m(h,y){return _o(h).filter(v=>v%y===0).map(v=>h.slice(v,v+y))}function p(h){return h.length?_o(h).reduce((y,v,S)=>{let _=$t(y)||0,A=_===0,k=v===Po(h),C=a[f]-s[_][f],M=a[f]-s[v][c],T=!r&&A?u(i):0,E=!r&&k?u(n):0,V=j(M-E-(C+T));return S&&V>e+l&&y.push(v),k&&y.push(h.length),y},[]).map((y,v,S)=>{let _=Math.max(S[v-1]||0);return h.slice(_,y)}):[]}function x(h){return d?m(h,o):p(h)}return{groupSlides:x}}function dc(t,e,o,r,a,s,i){let{align:n,axis:l,direction:f,startIndex:c,loop:u,duration:d,dragFree:m,dragThreshold:p,inViewThreshold:x,slidesToScroll:g,skipSnaps:h,containScroll:y,watchResize:v,watchSlides:S,watchDrag:_,watchFocus:A}=s,k=2,C=Ku(),M=C.measure(e),T=o.map(C.measure),E=qu(l,f),V=E.measureSize(M),R=ju(V),B=Hu(n,V),U=!u&&!!y,G=u||!!y,{slideSizes:F,slideSizesWithGaps:O,startGap:ht,endGap:ne}=uc(E,M,T,o,G,a),At=cc(E,V,g,u,M,T,ht,ne,k),{snaps:Xt,snapsAligned:Yt}=oc(E,B,M,T,At),Dt=-$t(Xt)+$t(O),{snapsContained:Vt,scrollContainLimit:Lt}=Qu(V,Dt,Yt,y,k),st=U?Vt:Yt,{limit:J}=Ju(Dt,st,u),Ot=nn(Po(st),c,u),xt=Ot.clone(),N=_o(o),D=({dragHandler:Xe,scrollBody:ts,scrollBounds:es,options:{loop:Lr}})=>{Lr||es.constrain(Xe.pointerDown()),ts.seek()},z=({scrollBody:Xe,translate:ts,location:es,offsetLocation:Lr,previousLocation:Vu,scrollLooper:Lu,slideLooper:Ou,dragHandler:Ru,animation:Bu,eventHandler:Zi,scrollBounds:Fu,options:{loop:Qi}},Ji)=>{let tn=Xe.settled(),$u=!Fu.shouldConstrain(),en=Qi?tn:tn&&$u,on=en&&!Ru.pointerDown();on&&Bu.stop();let zu=es.get()*Ji+Vu.get()*(1-Ji);Lr.set(zu),Qi&&(Lu.loop(Xe.direction()),Ou.loop()),ts.to(Lr.get()),on&&Zi.emit("settle"),en||Zi.emit("scroll")},K=Uu(r,a,()=>D(Ja),Xe=>z(Ja,Xe)),ft=.68,Tt=st[Ot.get()],gt=Ao(Tt),Se=Ao(Tt),le=Ao(Tt),Ce=Ao(Tt),Co=Yu(gt,le,Se,Ce,d,ft),Za=ac(u,st,Dt,J,Ce),Qa=sc(K,Ot,xt,Co,Za,Ce,i),ji=ec(J),Xi=Mo(),Eu=fc(e,o,i,x),{slideRegistry:Yi}=rc(U,y,st,Lt,At,N),Du=ic(t,o,Yi,Qa,Co,Xi,i,A),Ja={ownerDocument:r,ownerWindow:a,eventHandler:i,containerRect:M,slideRects:T,animation:K,axis:E,dragHandler:Wu(E,t,r,a,Ce,Gu(E,a),gt,K,Qa,Co,Za,Ot,i,R,m,p,h,ft,_),eventStore:Xi,percentOfView:R,index:Ot,indexPrevious:xt,limit:J,location:gt,offsetLocation:le,previousLocation:Se,options:s,resizeHandler:Xu(e,i,a,o,E,v,C),scrollBody:Co,scrollBounds:Zu(J,le,Ce,Co,R),scrollLooper:tc(Dt,J,le,[gt,le,Se,Ce]),scrollProgress:ji,scrollSnapList:st.map(ji.get),scrollSnaps:st,scrollTarget:Za,scrollTo:Qa,slideLooper:nc(E,V,Dt,F,O,Xt,st,le,o),slideFocus:Du,slidesHandler:lc(e,i,S),slidesInView:Eu,slideIndexes:N,slideRegistry:Yi,slidesToScroll:At,target:Ce,translate:ln(E,e)};return Ja}function pc(){let t={},e;function o(f){e=f}function r(f){return t[f]||[]}function a(f){return r(f).forEach(c=>c(e,f)),l}function s(f,c){return t[f]=r(f).concat([c]),l}function i(f,c){return t[f]=r(f).filter(u=>u!==c),l}function n(){t={}}let l={init:o,emit:a,off:i,on:s,clear:n};return l}var mc={align:"center",axis:"x",container:null,slides:null,containScroll:"trimSnaps",direction:"ltr",slidesToScroll:1,inViewThreshold:0,breakpoints:{},dragFree:!1,dragThreshold:10,loop:!1,skipSnaps:!1,duration:25,startIndex:0,active:!0,watchDrag:!0,watchResize:!0,watchSlides:!0,watchFocus:!0};function hc(t){function e(s,i){return sn(s,i||{})}function o(s){let i=s.breakpoints||{},n=ko(i).filter(l=>t.matchMedia(l).matches).map(l=>i[l]).reduce((l,f)=>e(l,f),{});return e(s,n)}function r(s){return s.map(i=>ko(i.breakpoints||{})).reduce((i,n)=>i.concat(n),[]).map(t.matchMedia)}return{mergeOptions:e,optionsAtMedia:o,optionsMediaQueries:r}}function xc(t){let e=[];function o(s,i){return e=i.filter(({options:n})=>t.optionsAtMedia(n).active!==!1),e.forEach(n=>n.init(s,t)),i.reduce((n,l)=>Object.assign(n,{[l.name]:l}),{})}function r(){e=e.filter(s=>s.destroy())}return{init:o,destroy:r}}function Rr(t,e,o){let r=t.ownerDocument,a=r.defaultView,s=hc(a),i=xc(s),n=Mo(),l=pc(),{mergeOptions:f,optionsAtMedia:c,optionsMediaQueries:u}=s,{on:d,off:m,emit:p}=l,x=E,g=!1,h,y=f(mc,Rr.globalOptions),v=f(y),S=[],_,A,k;function C(){let{container:N,slides:D}=v;A=(os(N)?t.querySelector(N):N)||t.children[0];let K=os(D)?A.querySelectorAll(D):D;k=[].slice.call(K||A.children)}function M(N){let D=dc(t,A,k,r,a,N,l);if(N.loop&&!D.slideLooper.canLoop()){let z=Object.assign({},N,{loop:!1});return M(z)}return D}function T(N,D){g||(y=f(y,N),v=c(y),S=D||S,C(),h=M(v),u([y,...S.map(({options:z})=>z)]).forEach(z=>n.add(z,"change",E)),v.active&&(h.translate.to(h.location.get()),h.animation.init(),h.slidesInView.init(),h.slideFocus.init(xt),h.eventHandler.init(xt),h.resizeHandler.init(xt),h.slidesHandler.init(xt),h.options.loop&&h.slideLooper.loop(),A.offsetParent&&k.length&&h.dragHandler.init(xt),_=i.init(xt,S)))}function E(N,D){let z=At();V(),T(f({startIndex:z},N),D),l.emit("reInit")}function V(){h.dragHandler.destroy(),h.eventStore.clear(),h.translate.clear(),h.slideLooper.clear(),h.resizeHandler.destroy(),h.slidesHandler.destroy(),h.slidesInView.destroy(),h.animation.destroy(),i.destroy(),n.clear()}function R(){g||(g=!0,n.clear(),V(),l.emit("destroy"),l.clear())}function B(N,D,z){!v.active||g||(h.scrollBody.useBaseFriction().useDuration(D===!0?0:v.duration),h.scrollTo.index(N,z||0))}function U(N){let D=h.index.add(1).get();B(D,N,-1)}function G(N){let D=h.index.add(-1).get();B(D,N,1)}function F(){return h.index.add(1).get()!==At()}function O(){return h.index.add(-1).get()!==At()}function ht(){return h.scrollSnapList}function ne(){return h.scrollProgress.get(h.offsetLocation.get())}function At(){return h.index.get()}function Xt(){return h.indexPrevious.get()}function Yt(){return h.slidesInView.get()}function Dt(){return h.slidesInView.get(!1)}function Vt(){return _}function Lt(){return h}function st(){return t}function J(){return A}function Ot(){return k}let xt={canScrollNext:F,canScrollPrev:O,containerNode:J,internalEngine:Lt,destroy:R,off:m,on:d,emit:p,plugins:Vt,previousScrollSnap:Xt,reInit:x,rootNode:st,scrollNext:U,scrollPrev:G,scrollProgress:ne,scrollSnapList:ht,scrollTo:B,selectedScrollSnap:At,slideNodes:Ot,slidesInView:Yt,slidesNotInView:Dt};return T(e,o),setTimeout(()=>l.emit("init"),0),xt}Rr.globalOptions=void 0;function ns(t,e){t.indexOf(e)===-1&&t.push(e)}function Te(t,e){let o=t.indexOf(e);o>-1&&t.splice(o,1)}var bt=(t,e,o)=>o>e?e:o<t?t:o;var zt=()=>{},wt=()=>{};var yt={};var Eo=t=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t);var ls=t=>typeof t=="object"&&t!==null;var Do=t=>/^0[^.\s]+$/u.test(t);function Vo(t){let e;return()=>(e===void 0&&(e=t()),e)}var _t=t=>t;var _e=(...t)=>t.reduce((e,o)=>r=>o(e(r)));var ke=(t,e,o)=>{let r=e-t;return r?(o-t)/r:1};var Me=class{constructor(){this.subscriptions=[]}add(e){return ns(this.subscriptions,e),()=>Te(this.subscriptions,e)}notify(e,o,r){let a=this.subscriptions.length;if(a)if(a===1)this.subscriptions[0](e,o,r);else for(let s=0;s<a;s++){let i=this.subscriptions[s];i&&i(e,o,r)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}};var et=t=>t*1e3,ct=t=>t/1e3;var Lo=(t,e)=>e?t*(1e3/e):0;var fn=(t,e,o)=>{let r=e-t;return((o-t)%r+r)%r+t};var un=(t,e,o)=>(((1-3*o+3*e)*t+(3*o-6*e))*t+3*e)*t,gc=1e-7,bc=12;function yc(t,e,o,r,a){let s,i,n=0;do i=e+(o-e)/2,s=un(i,r,a)-t,s>0?o=i:e=i;while(Math.abs(s)>gc&&++n<bc);return i}function fe(t,e,o,r){if(t===e&&o===r)return _t;let a=s=>yc(s,0,1,t,o);return s=>s===0||s===1?s:un(a(s),e,r)}var Br=t=>e=>e<=.5?t(2*e)/2:(2-t(2*(1-e)))/2;var Pe=t=>e=>1-t(1-e);var Fr=fe(.33,1.53,.69,.99),Ye=Pe(Fr),Oo=Br(Ye);var Ro=t=>t>=1?1:(t*=2)<1?.5*Ye(t):.5*(2-Math.pow(2,-10*(t-1)));var Bo=t=>1-Math.sin(Math.acos(t)),fs=Pe(Bo),Fo=Br(Bo);var us=fe(.42,0,1,1),cs=fe(0,0,.58,1),$o=fe(.42,0,.58,1);var zo=t=>Array.isArray(t)&&typeof t[0]!="number";function Io(t,e){return zo(t)?t[fn(0,t.length,e)]:t}var No=t=>Array.isArray(t)&&typeof t[0]=="number";var cn={linear:_t,easeIn:us,easeInOut:$o,easeOut:cs,circIn:Bo,circInOut:Fo,circOut:fs,backIn:Ye,backInOut:Oo,backOut:Fr,anticipate:Ro},vc=t=>typeof t=="string",Ze=t=>{if(No(t)){wt(t.length===4,"Cubic bezier arrays must contain four numerical values.","cubic-bezier-length");let[e,o,r,a]=t;return fe(e,o,r,a)}else if(vc(t))return wt(cn[t]!==void 0,`Invalid easing type '${t}'`,"invalid-easing-type"),cn[t];return t};var Ho=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function dn(t){let e=new Set,o=new Set,r=!1,a=!1,s=new WeakSet,i={delta:0,timestamp:0,isProcessing:!1};function n(f){s.has(f)&&(l.schedule(f),t()),f(i)}let l={schedule:(f,c=!1,u=!1)=>{let m=u&&r?e:o;return c&&s.add(f),m.add(f),f},cancel:f=>{o.delete(f),s.delete(f)},process:f=>{if(i=f,r){a=!0;return}r=!0;let c=e;e=o,o=c,e.forEach(n),e.clear(),r=!1,a&&(a=!1,l.process(f))}};return l}var wc=40;function $r(t,e){let o=!1,r=!0,a={delta:0,timestamp:0,isProcessing:!1},s=()=>o=!0,i=Ho.reduce((v,S)=>(v[S]=dn(s),v),{}),{setup:n,read:l,resolveKeyframes:f,preUpdate:c,update:u,preRender:d,render:m,postRender:p}=i,x=()=>{let v=yt.useManualTiming,S=v?a.timestamp:performance.now();o=!1,v||(a.delta=r?1e3/60:Math.max(Math.min(S-a.timestamp,wc),1)),a.timestamp=S,a.isProcessing=!0,n.process(a),l.process(a),f.process(a),c.process(a),u.process(a),d.process(a),m.process(a),p.process(a),a.isProcessing=!1,o&&e&&(r=!1,t(x))},g=()=>{o=!0,r=!0,a.isProcessing||t(x)};return{schedule:Ho.reduce((v,S)=>{let _=i[S];return v[S]=(A,k=!1,C=!1)=>(o||g(),_.schedule(A,k,C)),v},{}),cancel:v=>{for(let S=0;S<Ho.length;S++)i[Ho[S]].cancel(v)},state:a,steps:i}}var{schedule:dt,cancel:Uo,state:Qe,steps:gh}=$r(typeof requestAnimationFrame<"u"?requestAnimationFrame:_t,!0);var zr;function Sc(){zr=void 0}var ot={now:()=>(zr===void 0&&ot.set(Qe.isProcessing||yt.useManualTiming?Qe.timestamp:performance.now()),zr),set:t=>{zr=t,queueMicrotask(Sc)}};var pn=t=>e=>typeof e=="string"&&e.startsWith(t),Ir=pn("--"),Cc=pn("var(--"),Je=t=>Cc(t)?Ac.test(t.split("/*")[0].trim()):!1,Ac=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function ds(t){return typeof t!="string"?!1:t.split("/*")[0].includes("var(--")}var Wt={test:t=>typeof t=="number",parse:parseFloat,transform:t=>t},Zt={...Wt,transform:t=>bt(0,1,t)},qo={...Wt,default:1};var ue=t=>Math.round(t*1e5)/1e5;var to=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function mn(t){return t==null}var hn=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu;var eo=(t,e)=>o=>!!(typeof o=="string"&&hn.test(o)&&o.startsWith(t)||e&&!mn(o)&&Object.prototype.hasOwnProperty.call(o,e)),Nr=(t,e,o)=>r=>{if(typeof r!="string")return r;let[a,s,i,n]=r.match(to);return{[t]:parseFloat(a),[e]:parseFloat(s),[o]:parseFloat(i),alpha:n!==void 0?parseFloat(n):1}};var Tc=t=>bt(0,255,t),ps={...Wt,transform:t=>Math.round(Tc(t))},Gt={test:eo("rgb","red"),parse:Nr("red","green","blue"),transform:({red:t,green:e,blue:o,alpha:r=1})=>"rgba("+ps.transform(t)+", "+ps.transform(e)+", "+ps.transform(o)+", "+ue(Zt.transform(r))+")"};function _c(t){let e="",o="",r="",a="";return t.length>5?(e=t.substring(1,3),o=t.substring(3,5),r=t.substring(5,7),a=t.substring(7,9)):(e=t.substring(1,2),o=t.substring(2,3),r=t.substring(3,4),a=t.substring(4,5),e+=e,o+=o,r+=r,a+=a),{red:parseInt(e,16),green:parseInt(o,16),blue:parseInt(r,16),alpha:a?parseInt(a,16)/255:1}}var Wo={test:eo("#"),parse:_c,transform:Gt.transform};var Go=t=>({test:e=>typeof e=="string"&&e.endsWith(t)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${t}`}),It=Go("deg"),ce=Go("%"),P=Go("px"),xn=Go("vh"),gn=Go("vw"),ms={...ce,parse:t=>ce.parse(t)/100,transform:t=>ce.transform(t*100)};var de={test:eo("hsl","hue"),parse:Nr("hue","saturation","lightness"),transform:({hue:t,saturation:e,lightness:o,alpha:r=1})=>"hsla("+Math.round(t)+", "+ce.transform(ue(e))+", "+ce.transform(ue(o))+", "+ue(Zt.transform(r))+")"};var q={test:t=>Gt.test(t)||Wo.test(t)||de.test(t),parse:t=>Gt.test(t)?Gt.parse(t):de.test(t)?de.parse(t):Wo.parse(t),transform:t=>typeof t=="string"?t:t.hasOwnProperty("red")?Gt.transform(t):de.transform(t),getAnimatableNone:t=>{let e=q.parse(t);return e.alpha=0,q.transform(e)}};var bn=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function kc(t){return isNaN(t)&&typeof t=="string"&&(t.match(to)?.length||0)+(t.match(bn)?.length||0)>0}var vn="number",wn="color",Mc="var",Pc="var(",yn="${}",Ec=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function pe(t){let e=t.toString(),o=[],r={color:[],number:[],var:[]},a=[],s=0,n=e.replace(Ec,l=>(q.test(l)?(r.color.push(s),a.push(wn),o.push(q.parse(l))):l.startsWith(Pc)?(r.var.push(s),a.push(Mc),o.push(l)):(r.number.push(s),a.push(vn),o.push(parseFloat(l))),++s,yn)).split(yn);return{values:o,split:n,indexes:r,types:a}}function Dc(t){return pe(t).values}function Sn({split:t,types:e}){let o=t.length;return r=>{let a="";for(let s=0;s<o;s++)if(a+=t[s],r[s]!==void 0){let i=e[s];i===vn?a+=ue(r[s]):i===wn?a+=q.transform(r[s]):a+=r[s]}return a}}function Vc(t){return Sn(pe(t))}var Lc=t=>typeof t=="number"?0:q.test(t)?q.getAnimatableNone(t):t,Oc=(t,e)=>typeof t=="number"?e?.trim().endsWith("/")?t:0:Lc(t);function Rc(t){let e=pe(t);return Sn(e)(e.values.map((r,a)=>Oc(r,e.split[a])))}var rt={test:kc,parse:Dc,createTransformer:Vc,getAnimatableNone:Rc};function hs(t,e,o){return o<0&&(o+=1),o>1&&(o-=1),o<1/6?t+(e-t)*6*o:o<1/2?e:o<2/3?t+(e-t)*(2/3-o)*6:t}function Cn({hue:t,saturation:e,lightness:o,alpha:r}){t/=360,e/=100,o/=100;let a=0,s=0,i=0;if(!e)a=s=i=o;else{let n=o<.5?o*(1+e):o+e-o*e,l=2*o-n;a=hs(l,n,t+1/3),s=hs(l,n,t),i=hs(l,n,t-1/3)}return{red:Math.round(a*255),green:Math.round(s*255),blue:Math.round(i*255),alpha:r}}function oo(t,e){return o=>o>0?e:t}var kt=(t,e,o)=>t+(e-t)*o;var xs=(t,e,o)=>{let r=t*t,a=o*(e*e-r)+r;return a<0?0:Math.sqrt(a)},Bc=[Wo,Gt,de],Fc=t=>Bc.find(e=>e.test(t));function An(t){let e=Fc(t);if(zt(!!e,`'${t}' is not an animatable color. Use the equivalent color code instead.`,"color-not-animatable"),!e)return!1;let o=e.parse(t);return e===de&&(o=Cn(o)),o}var gs=(t,e)=>{let o=An(t),r=An(e);if(!o||!r)return oo(t,e);let a={...o};return s=>(a.red=xs(o.red,r.red,s),a.green=xs(o.green,r.green,s),a.blue=xs(o.blue,r.blue,s),a.alpha=kt(o.alpha,r.alpha,s),Gt.transform(a))};var Hr=new Set(["none","hidden"]);function Tn(t,e){return Hr.has(t)?o=>o<=0?t:e:o=>o>=1?e:t}function $c(t,e){return o=>kt(t,e,o)}function Ur(t){return typeof t=="number"?$c:typeof t=="string"?Je(t)?oo:q.test(t)?gs:Nc:Array.isArray(t)?_n:typeof t=="object"?q.test(t)?gs:zc:oo}function _n(t,e){let o=[...t],r=o.length,a=t.map((s,i)=>Ur(s)(s,e[i]));return s=>{for(let i=0;i<r;i++)o[i]=a[i](s);return o}}function zc(t,e){let o={...t,...e},r={};for(let a in o)t[a]!==void 0&&e[a]!==void 0&&(r[a]=Ur(t[a])(t[a],e[a]));return a=>{for(let s in r)o[s]=r[s](a);return o}}function Ic(t,e){let o=[],r={color:0,var:0,number:0};for(let a=0;a<e.values.length;a++){let s=e.types[a],i=t.indexes[s][r[s]],n=t.values[i]??0;o[a]=n,r[s]++}return o}var Nc=(t,e)=>{let o=rt.createTransformer(e),r=pe(t),a=pe(e);return r.indexes.var.length===a.indexes.var.length&&r.indexes.color.length===a.indexes.color.length&&r.indexes.number.length>=a.indexes.number.length?Hr.has(t)&&!a.values.length||Hr.has(e)&&!r.values.length?Tn(t,e):_e(_n(Ic(r,a),a.values),o):(zt(!0,`Complex values '${t}' and '${e}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`,"complex-values-different"),oo(t,e))};function qr(t,e,o){return typeof t=="number"&&typeof e=="number"&&typeof o=="number"?kt(t,e,o):Ur(t)(t,e)}var kn=t=>{let e=({timestamp:o})=>t(o);return{start:(o=!0)=>dt.update(e,o),stop:()=>Uo(e),now:()=>Qe.isProcessing?Qe.timestamp:ot.now()}};var Wr=(t,e,o=10)=>{let r="",a=Math.max(Math.round(e/o),2);for(let s=0;s<a;s++)r+=Math.round(t(s/(a-1))*1e4)/1e4+", ";return`linear(${r.substring(0,r.length-2)})`};function ro(t){let e=0,o=50,r=t.next(e);for(;!r.done&&e<2e4;)e+=o,r=t.next(e);return e>=2e4?1/0:e}function Ko(t,e=100,o){let r=o({...t,keyframes:[0,e]}),a=Math.min(ro(r),2e4);return{type:"keyframes",ease:s=>r.next(a*s).value/e,duration:ct(a)}}var X={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function vs(t,e){return t*Math.sqrt(1-e*e)}var Hc=12;function Uc(t,e,o){let r=o;for(let a=1;a<Hc;a++)r=r-t(r)/e(r);return r}var ys=.001;function qc({duration:t=X.duration,bounce:e=X.bounce,velocity:o=X.velocity,mass:r=X.mass}){let a,s;zt(t<=et(X.maxDuration),"Spring duration must be 10 seconds or less","spring-duration-limit");let i=1-e;i=bt(X.minDamping,X.maxDamping,i),t=bt(X.minDuration,X.maxDuration,ct(t)),i<1?(a=f=>{let c=f*i,u=c*t,d=c-o,m=vs(f,i),p=Math.exp(-u);return ys-d/m*p},s=f=>{let u=f*i*t,d=u*o+o,m=Math.pow(i,2)*Math.pow(f,2)*t,p=Math.exp(-u),x=vs(Math.pow(f,2),i);return(-a(f)+ys>0?-1:1)*((d-m)*p)/x}):(a=f=>{let c=Math.exp(-f*t),u=(f-o)*t+1;return-ys+c*u},s=f=>{let c=Math.exp(-f*t),u=(o-f)*(t*t);return c*u});let n=5/t,l=Uc(a,s,n);if(t=et(t),isNaN(l))return{stiffness:X.stiffness,damping:X.damping,duration:t};{let f=Math.pow(l,2)*r;return{stiffness:f,damping:i*2*Math.sqrt(r*f),duration:t}}}var Wc=["duration","bounce"],Gc=["stiffness","damping","mass"];function Mn(t,e){return e.some(o=>t[o]!==void 0)}function Kc(t){let e={velocity:X.velocity,stiffness:X.stiffness,damping:X.damping,mass:X.mass,isResolvedFromDuration:!1,...t};if(!Mn(t,Gc)&&Mn(t,Wc))if(e.velocity=0,t.visualDuration){let o=t.visualDuration,r=2*Math.PI/(o*1.2),a=r*r,s=2*bt(.05,1,1-(t.bounce||0))*Math.sqrt(a);e={...e,mass:X.mass,stiffness:a,damping:s}}else{let o=qc({...t,velocity:0});e={...e,...o,mass:X.mass},e.isResolvedFromDuration=!0}return e}function Nt(t=X.visualDuration,e=X.bounce){let o=typeof t!="object"?{visualDuration:t,keyframes:[0,1],bounce:e}:t,{restSpeed:r,restDelta:a}=o,s=o.keyframes[0],i=o.keyframes[o.keyframes.length-1],n={done:!1,value:s},{stiffness:l,damping:f,mass:c,duration:u,velocity:d,isResolvedFromDuration:m}=Kc({...o,velocity:-ct(o.velocity||0)}),p=d||0,x=f/(2*Math.sqrt(l*c)),g=i-s,h=ct(Math.sqrt(l/c)),y=Math.abs(g)<5;r||(r=y?X.restSpeed.granular:X.restSpeed.default),a||(a=y?X.restDelta.granular:X.restDelta.default);let v,S,_,A,k,C;if(x<1)_=vs(h,x),A=(p+x*h*g)/_,v=T=>{let E=Math.exp(-x*h*T);return i-E*(A*Math.sin(_*T)+g*Math.cos(_*T))},k=x*h*A+g*_,C=x*h*g-A*_,S=T=>Math.exp(-x*h*T)*(k*Math.sin(_*T)+C*Math.cos(_*T));else if(x===1){v=E=>i-Math.exp(-h*E)*(g+(p+h*g)*E);let T=p+h*g;S=E=>Math.exp(-h*E)*(h*T*E-p)}else{let T=h*Math.sqrt(x*x-1);v=B=>{let U=Math.exp(-x*h*B),G=Math.min(T*B,300);return i-U*((p+x*h*g)*Math.sinh(G)+T*g*Math.cosh(G))/T};let E=(p+x*h*g)/T,V=x*h*E-g*T,R=x*h*g-E*T;S=B=>{let U=Math.exp(-x*h*B),G=Math.min(T*B,300);return U*(V*Math.sinh(G)+R*Math.cosh(G))}}let M={calculatedDuration:m&&u||null,velocity:T=>et(S(T)),next:T=>{if(!m&&x<1){let V=Math.exp(-x*h*T),R=Math.sin(_*T),B=Math.cos(_*T),U=i-V*(A*R+g*B),G=et(V*(k*R+C*B));return n.done=Math.abs(G)<=r&&Math.abs(i-U)<=a,n.value=n.done?i:U,n}let E=v(T);if(m)n.done=T>=u;else{let V=et(S(T));n.done=Math.abs(V)<=r&&Math.abs(i-E)<=a}return n.value=n.done?i:E,n},toString:()=>{let T=Math.min(ro(M),2e4),E=Wr(V=>M.next(T*V).value,T,30);return T+"ms "+E},toTransition:()=>{}};return M}Nt.applyToOptions=t=>{let e=Ko(t,100,Nt);return t.ease=e.ease,t.duration=et(e.duration),t.type="keyframes",t};var jc=5;function Gr(t,e,o){let r=Math.max(e-jc,0);return Lo(o-t(r),e-r)}function jo({keyframes:t,velocity:e=0,power:o=.8,timeConstant:r=325,bounceDamping:a=10,bounceStiffness:s=500,modifyTarget:i,min:n,max:l,restDelta:f=.5,restSpeed:c}){let u=t[0],d={done:!1,value:u},m=C=>n!==void 0&&C<n||l!==void 0&&C>l,p=C=>n===void 0?l:l===void 0||Math.abs(n-C)<Math.abs(l-C)?n:l,x=o*e,g=u+x,h=i===void 0?g:i(g);h!==g&&(x=h-u);let y=C=>-x*Math.exp(-C/r),v=C=>h+y(C),S=C=>{let M=y(C),T=v(C);d.done=Math.abs(M)<=f,d.value=d.done?h:T},_,A,k=C=>{m(d.value)&&(_=C,A=Nt({keyframes:[d.value,p(d.value)],velocity:Gr(v,C,d.value),damping:a,stiffness:s,restDelta:f,restSpeed:c}))};return k(0),{calculatedDuration:null,next:C=>{let M=!1;return!A&&_===void 0&&(M=!0,S(C),k(C)),_!==void 0&&C>=_?A.next(C-_):(!M&&S(C),d)}}}function Xc(t,e,o){let r=[],a=o||yt.mix||qr,s=t.length-1;for(let i=0;i<s;i++){let n=a(t[i],t[i+1]);if(e){let l=Array.isArray(e)?e[i]||_t:e;n=_e(l,n)}r.push(n)}return r}function Pn(t,e,{clamp:o=!0,ease:r,mixer:a}={}){let s=t.length;if(wt(s===e.length,"Both input and output ranges must be the same length","range-length"),s===1)return()=>e[0];if(s===2&&e[0]===e[1])return()=>e[1];let i=t[0]===t[1];t[0]>t[s-1]&&(t=[...t].reverse(),e=[...e].reverse());let n=Xc(e,r,a),l=n.length,f=c=>{if(i&&c<t[0])return e[0];let u=0;if(l>1)for(;u<t.length-2&&!(c<t[u+1]);u++);let d=ke(t[u],t[u+1],c);return n[u](d)};return o?c=>f(bt(t[0],t[s-1],c)):f}function Xo(t,e){let o=t[t.length-1];for(let r=1;r<=e;r++){let a=ke(0,e,r);t.push(kt(o,1,a))}}function Yo(t){let e=[0];return Xo(e,t.length-1),e}function En(t,e){return t.map(o=>o*e)}function Yc(t,e){return t.map(()=>e||$o).splice(0,t.length-1)}function Ee({duration:t=300,keyframes:e,times:o,ease:r="easeInOut"}){let a=zo(r)?r.map(Ze):Ze(r),s={done:!1,value:e[0]},i=En(o&&o.length===e.length?o:Yo(e),t),n=Pn(i,e,{ease:Array.isArray(a)?a:Yc(e,a)});return{calculatedDuration:t,next:l=>(s.value=n(l),s.done=l>=t,s)}}var Zc=t=>t!==null;function me(t,{repeat:e,repeatType:o="loop"},r,a=1){let s=t.filter(Zc),n=a<0||e&&o!=="loop"&&e%2===1?0:s.length-1;return!n||r===void 0?s[n]:r}var Qc={decay:jo,inertia:jo,tween:Ee,keyframes:Ee,spring:Nt};function Kr(t){typeof t.type=="string"&&(t.type=Qc[t.type])}var he=class{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(e=>{this.resolve=e})}notifyFinished(){this.resolve()}then(e,o){return this.finished.then(e,o)}};var Jc=t=>t/100,Qt=class extends he{constructor(e){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{let{motionValue:o}=this.options;o&&o.updatedAt!==ot.now()&&this.tick(ot.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),this.options.onStop?.())},this.options=e,this.initAnimation(),this.play(),e.autoplay===!1&&this.pause()}initAnimation(){let{options:e}=this;Kr(e);let{type:o=Ee,repeat:r=0,repeatDelay:a=0,repeatType:s,velocity:i=0}=e,{keyframes:n}=e,l=o||Ee;l!==Ee&&typeof n[0]!="number"&&(this.mixKeyframes=_e(Jc,qr(n[0],n[1])),n=[0,100]);let f=l({...e,keyframes:n});s==="mirror"&&(this.mirroredGenerator=l({...e,keyframes:[...n].reverse(),velocity:-i})),f.calculatedDuration===null&&(f.calculatedDuration=ro(f));let{calculatedDuration:c}=f;this.calculatedDuration=c,this.resolvedDuration=c+a,this.totalDuration=this.resolvedDuration*(r+1)-a,this.generator=f}updateTime(e){let o=Math.round(e-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=o}tick(e,o=!1){let{generator:r,totalDuration:a,mixKeyframes:s,mirroredGenerator:i,resolvedDuration:n,calculatedDuration:l}=this;if(this.startTime===null)return r.next(0);let{delay:f=0,keyframes:c,repeat:u,repeatType:d,repeatDelay:m,type:p,onUpdate:x,finalKeyframe:g}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-a/this.speed,this.startTime)),o?this.currentTime=e:this.updateTime(e);let h=this.currentTime-f*(this.playbackSpeed>=0?1:-1),y=this.playbackSpeed>=0?h<0:h>a;this.currentTime=Math.max(h,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=a);let v=this.currentTime,S=r;if(u){let C=Math.min(this.currentTime,a)/n,M=Math.floor(C),T=C%1;!T&&C>=1&&(T=1),T===1&&M--,M=Math.min(M,u+1),!!(M%2)&&(d==="reverse"?(T=1-T,m&&(T-=m/n)):d==="mirror"&&(S=i)),v=bt(0,1,T)*n}let _;y?(this.delayState.value=c[0],_=this.delayState):_=S.next(v),s&&!y&&(_.value=s(_.value));let{done:A}=_;!y&&l!==null&&(A=this.playbackSpeed>=0?this.currentTime>=a:this.currentTime<=0);let k=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&A);return k&&p!==jo&&(_.value=me(c,this.options,g,this.speed)),x&&x(_.value),k&&this.finish(),_}then(e,o){return this.finished.then(e,o)}get duration(){return ct(this.calculatedDuration)}get iterationDuration(){let{delay:e=0}=this.options||{};return this.duration+ct(e)}get time(){return ct(this.currentTime)}set time(e){e=et(e),this.currentTime=e,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=e,this.tick(e))}getGeneratorVelocity(){let e=this.currentTime;if(e<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(e);let o=this.generator.next(e).value;return Gr(r=>this.generator.next(r).value,e,o)}get speed(){return this.playbackSpeed}set speed(e){let o=this.playbackSpeed!==e;o&&this.driver&&this.updateTime(ot.now()),this.playbackSpeed=e,o&&this.driver&&(this.time=ct(this.currentTime))}play(){if(this.isStopped)return;let{driver:e=kn,startTime:o}=this.options;this.driver||(this.driver=e(a=>this.tick(a))),this.options.onPlay?.();let r=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=r):this.holdTime!==null?this.startTime=r-this.holdTime:this.startTime||(this.startTime=o??r),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(ot.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){this.notifyFinished(),this.teardown(),this.state="finished",this.options.onComplete?.()}cancel(){this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),this.options.onCancel?.()}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(e){return this.startTime=0,this.tick(e,!0)}attachTimeline(e){return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),this.driver?.stop(),e.observe(this)}};function Dn(t){for(let e=1;e<t.length;e++)t[e]??(t[e]=t[e-1])}var De=t=>t*180/Math.PI,ws=t=>{let e=De(Math.atan2(t[1],t[0]));return Ss(e)},td={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:t=>(Math.abs(t[0])+Math.abs(t[3]))/2,rotate:ws,rotateZ:ws,skewX:t=>De(Math.atan(t[1])),skewY:t=>De(Math.atan(t[2])),skew:t=>(Math.abs(t[1])+Math.abs(t[2]))/2},Ss=t=>(t=t%360,t<0&&(t+=360),t),Vn=ws,Ln=t=>Math.sqrt(t[0]*t[0]+t[1]*t[1]),On=t=>Math.sqrt(t[4]*t[4]+t[5]*t[5]),ed={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:Ln,scaleY:On,scale:t=>(Ln(t)+On(t))/2,rotateX:t=>Ss(De(Math.atan2(t[6],t[5]))),rotateY:t=>Ss(De(Math.atan2(-t[2],t[0]))),rotateZ:Vn,rotate:Vn,skewX:t=>De(Math.atan(t[4])),skewY:t=>De(Math.atan(t[1])),skew:t=>(Math.abs(t[1])+Math.abs(t[4]))/2};function jr(t){return t.includes("scale")?1:0}function Xr(t,e){if(!t||t==="none")return jr(e);let o=t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u),r,a;if(o)r=ed,a=o;else{let n=t.match(/^matrix\(([-\d.e\s,]+)\)$/u);r=td,a=n}if(!a)return jr(e);let s=r[e],i=a[1].split(",").map(od);return typeof s=="function"?s(i):i[s]}var Rn=(t,e)=>{let{transform:o="none"}=getComputedStyle(t);return Xr(o,e)};function od(t){return parseFloat(t.trim())}var Kt=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Rt=new Set([...Kt,"pathRotation"]);var Cs=t=>t===Wt||t===P,rd=new Set(["x","y","z"]),ad=Kt.filter(t=>!rd.has(t));function Bn(t){let e=[];return ad.forEach(o=>{let r=t.getValue(o);r!==void 0&&(e.push([o,r.get()]),r.set(o.startsWith("scale")?1:0))}),e}var Jt={width:({x:t},{paddingLeft:e="0",paddingRight:o="0",boxSizing:r})=>{let a=t.max-t.min;return r==="border-box"?a:a-parseFloat(e)-parseFloat(o)},height:({y:t},{paddingTop:e="0",paddingBottom:o="0",boxSizing:r})=>{let a=t.max-t.min;return r==="border-box"?a:a-parseFloat(e)-parseFloat(o)},top:(t,{top:e})=>parseFloat(e),left:(t,{left:e})=>parseFloat(e),bottom:({y:t},{top:e})=>parseFloat(e)+(t.max-t.min),right:({x:t},{left:e})=>parseFloat(e)+(t.max-t.min),x:(t,{transform:e})=>Xr(e,"x"),y:(t,{transform:e})=>Xr(e,"y")};Jt.translateX=Jt.x;Jt.translateY=Jt.y;var Ve=new Set,As=!1,Ts=!1,_s=!1;function Fn(){if(Ts){let t=Array.from(Ve).filter(r=>r.needsMeasurement),e=new Set(t.map(r=>r.element)),o=new Map;e.forEach(r=>{let a=Bn(r);a.length&&(o.set(r,a),r.render())}),t.forEach(r=>r.measureInitialState()),e.forEach(r=>{r.render();let a=o.get(r);a&&a.forEach(([s,i])=>{r.getValue(s)?.set(i)})}),t.forEach(r=>r.measureEndState()),t.forEach(r=>{r.suspendedScrollY!==void 0&&window.scrollTo(0,r.suspendedScrollY)})}Ts=!1,As=!1,Ve.forEach(t=>t.complete(_s)),Ve.clear()}function $n(){Ve.forEach(t=>{t.readKeyframes(),t.needsMeasurement&&(Ts=!0)})}function zn(){_s=!0,$n(),Fn(),_s=!1}var xe=class{constructor(e,o,r,a,s,i=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=o,this.name=r,this.motionValue=a,this.element=s,this.isAsync=i}scheduleResolve(){this.state="scheduled",this.isAsync?(Ve.add(this),As||(As=!0,dt.read($n),dt.resolveKeyframes(Fn))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:e,name:o,element:r,motionValue:a}=this;if(e[0]===null){let s=a?.get(),i=e[e.length-1];if(s!==void 0)e[0]=s;else if(r&&o){let n=r.readValue(o,i);n!=null&&(e[0]=n)}e[0]===void 0&&(e[0]=i),a&&s===void 0&&a.set(e[0])}Dn(e)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(e=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),Ve.delete(this)}cancel(){this.state==="scheduled"&&(Ve.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}};var In=t=>t.startsWith("--");function Yr(t,e,o){In(e)?t.style.setProperty(e,o):t.style[e]=o}var Nn={};function Zr(t,e){let o=Vo(t);return()=>Nn[e]??o()}var Hn=Zr(()=>window.ScrollTimeline!==void 0,"scrollTimeline");var Qr=Zr(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing");var Le=([t,e,o,r])=>`cubic-bezier(${t}, ${e}, ${o}, ${r})`;var ks={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Le([0,.65,.55,1]),circOut:Le([.55,0,1,.45]),backIn:Le([.31,.01,.66,-.59]),backOut:Le([.33,1.53,.69,.99])};function Ms(t,e){if(t)return typeof t=="function"?Qr()?Wr(t,e):"ease-out":No(t)?Le(t):Array.isArray(t)?t.map(o=>Ms(o,e)||ks.easeOut):ks[t]}function Un(t,e,o,{delay:r=0,duration:a=300,repeat:s=0,repeatType:i="loop",ease:n="easeOut",times:l}={},f=void 0){let c={[e]:o};l&&(c.offset=l);let u=Ms(n,a);Array.isArray(u)&&(c.easing=u);let d={delay:r,duration:a,easing:Array.isArray(u)?"linear":u,fill:"both",iterations:s+1,direction:i==="reverse"?"alternate":"normal"};return f&&(d.pseudoElement=f),t.animate(c,d)}function Oe(t){return typeof t=="function"&&"applyToOptions"in t}function qn({type:t,...e}){return Oe(t)&&Qr()?t.applyToOptions(e):(e.duration??(e.duration=300),e.ease??(e.ease="easeOut"),e)}var ao=class extends he{constructor(e){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!e)return;let{element:o,name:r,keyframes:a,pseudoElement:s,allowFlatten:i=!1,finalKeyframe:n,onComplete:l}=e;this.isPseudoElement=!!s,this.allowFlatten=i,this.options=e,wt(typeof e.type!="string",`Mini animate() doesn't support "type" as a string.`,"mini-spring");let f=qn(e);this.animation=Un(o,r,a,f,s),f.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!s){let c=me(a,this.options,n,this.speed);this.updateMotionValue&&this.updateMotionValue(c),Yr(o,r,c),this.animation.cancel()}l?.(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){this.animation.finish?.()}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;let{state:e}=this;e==="idle"||e==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){let e=this.options?.element;!this.isPseudoElement&&e?.isConnected&&this.animation.commitStyles?.()}get duration(){let e=this.animation.effect?.getComputedTiming?.().duration||0;return ct(Number(e))}get iterationDuration(){let{delay:e=0}=this.options||{};return this.duration+ct(e)}get time(){return ct(Number(this.animation.currentTime)||0)}set time(e){let o=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=et(e),o&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(e){e<0&&(this.finishedTime=null),this.animation.playbackRate=e}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(e){this.manualStartTime=this.animation.startTime=e}attachTimeline({timeline:e,rangeStart:o,rangeEnd:r,observe:a}){return this.allowFlatten&&this.animation.effect?.updateTiming({easing:"linear"}),this.animation.onfinish=null,e&&Hn()?(this.animation.timeline=e,o&&(this.animation.rangeStart=o),r&&(this.animation.rangeEnd=r),_t):a(this)}};var Wn={anticipate:Ro,backInOut:Oo,circInOut:Fo};function sd(t){return t in Wn}function Gn(t){typeof t.ease=="string"&&sd(t.ease)&&(t.ease=Wn[t.ease])}var Ps=10,Jr=class extends ao{constructor(e){Gn(e),Kr(e),super(e),e.startTime!==void 0&&e.autoplay!==!1&&(this.startTime=e.startTime),this.options=e}updateMotionValue(e){let{motionValue:o,onUpdate:r,onComplete:a,element:s,...i}=this.options;if(!o)return;if(e!==void 0){o.set(e);return}let n=new Qt({...i,autoplay:!1}),l=Math.max(Ps,ot.now()-this.startTime),f=bt(0,Ps,l-Ps),c=n.sample(l).value,{name:u}=this.options;s&&u&&Yr(s,u,c),o.setWithVelocity(n.sample(Math.max(0,l-f)).value,c,f),n.stop()}};var Es=(t,e)=>e==="zIndex"?!1:!!(typeof t=="number"||Array.isArray(t)||typeof t=="string"&&(rt.test(t)||t==="0")&&!t.startsWith("url("));function id(t){let e=t[0];if(t.length===1)return!0;for(let o=0;o<t.length;o++)if(t[o]!==e)return!0}function Kn(t,e,o,r){let a=t[0];if(a===null)return!1;if(e==="display"||e==="visibility")return!0;let s=t[t.length-1],i=Es(a,e),n=Es(s,e);return zt(i===n,`You are trying to animate ${e} from "${a}" to "${s}". "${i?s:a}" is not an animatable value.`,"value-not-animatable"),!i||!n?!1:id(t)||(o==="spring"||Oe(o))&&r}function Zo(t){t.duration=0,t.type="keyframes"}var ta=new Set(["opacity","clipPath","filter","transform","backgroundColor"]);var nd=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function jn(t){for(let e=0;e<t.length;e++)if(typeof t[e]=="string"&&nd.test(t[e]))return!0;return!1}var ld=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),fd=Vo(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function Xn(t){let{motionValue:e,name:o,repeatDelay:r,repeatType:a,damping:s,type:i,keyframes:n}=t,l=e?.owner?.current;if(!(l instanceof HTMLElement)&&!(l instanceof SVGElement))return!1;let{onUpdate:f,transformTemplate:c}=e.owner.getProps();return fd()&&o&&(ta.has(o)||ld.has(o)&&jn(n))&&(o!=="transform"||!c)&&!f&&!r&&a!=="mirror"&&s!==0&&i!=="inertia"}var ud=40,ea=class extends he{constructor({autoplay:e=!0,delay:o=0,type:r="keyframes",repeat:a=0,repeatDelay:s=0,repeatType:i="loop",keyframes:n,name:l,motionValue:f,element:c,...u}){super(),this.stop=()=>{this._animation&&(this._animation.stop(),this.stopTimeline?.()),this.keyframeResolver?.cancel()},this.createdAt=ot.now();let d={autoplay:e,delay:o,type:r,repeat:a,repeatDelay:s,repeatType:i,name:l,motionValue:f,element:c,...u},m=c?.KeyframeResolver||xe;this.keyframeResolver=new m(n,(p,x,g)=>this.onKeyframesResolved(p,x,d,!g),l,f,c),this.keyframeResolver?.scheduleResolve()}onKeyframesResolved(e,o,r,a){this.keyframeResolver=void 0;let{name:s,type:i,velocity:n,delay:l,isHandoff:f,onUpdate:c}=r;this.resolvedAt=ot.now();let u=!0;Kn(e,s,i,n)||(u=!1,(yt.instantAnimations||!l)&&c?.(me(e,r,o)),e[0]=e[e.length-1],Zo(r),r.repeat=0);let m={startTime:a?this.resolvedAt?this.resolvedAt-this.createdAt>ud?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:o,...r,keyframes:e},p=u&&!f&&Xn(m),x=m.motionValue?.owner?.current,g;if(p)try{g=new Jr({...m,element:x})}catch{g=new Qt(m)}else g=new Qt(m);g.finished.then(()=>{this.notifyFinished()}).catch(_t),this.pendingTimeline&&(this.stopTimeline=g.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=g}get finished(){return this._animation?this.animation.finished:this._finished}then(e,o){return this.finished.finally(e).then(()=>{})}get animation(){return this._animation||(this.keyframeResolver?.resume(),zn()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(e){this.animation.time=e}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(e){this.animation.speed=e}get startTime(){return this.animation.startTime}attachTimeline(e){return this._animation?this.stopTimeline=this.animation.attachTimeline(e):this.pendingTimeline=e,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){this._animation&&this.animation.cancel(),this.keyframeResolver?.cancel()}};var oa=class{constructor(e){this.stop=()=>this.runAll("stop"),this.animations=e.filter(Boolean)}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}setAll(e,o){for(let r=0;r<this.animations.length;r++)this.animations[r][e]=o}attachTimeline(e){let o=this.animations.map(r=>r.attachTimeline(e));return()=>{o.forEach((r,a)=>{r&&r(),this.animations[a].stop()})}}get time(){return this.getAll("time")}set time(e){this.setAll("time",e)}get speed(){return this.getAll("speed")}set speed(e){this.setAll("speed",e)}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return Yn(this.animations,"duration")}get iterationDuration(){return Yn(this.animations,"iterationDuration")}runAll(e){this.animations.forEach(o=>o[e]())}play(){this.runAll("play")}pause(){this.runAll("pause")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}};function Yn(t,e){let o=0;for(let r=0;r<t.length;r++){let a=t[r][e];a!==null&&a>o&&(o=a)}return o}var Qo=class extends oa{then(e,o){return this.finished.finally(e).then(()=>{})}};var Zn=30,cd=t=>!isNaN(parseFloat(t)),Ds={current:void 0},ra=class{constructor(e,o={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=r=>{let a=ot.now();if(this.updatedAt!==a&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(r),this.current!==this.prev&&(this.events.change?.notify(this.current),this.dependents))for(let s of this.dependents)s.dirty()},this.hasAnimated=!1,this.setCurrent(e),this.owner=o.owner}setCurrent(e){this.current=e,this.updatedAt=ot.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=cd(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,o){this.events[e]||(this.events[e]=new Me);let r=this.events[e].add(o);return e==="change"?()=>{r(),dt.read(()=>{this.events.change.getSize()||this.stop()})}:r}clearListeners(){for(let e in this.events)this.events[e].clear()}attach(e,o){this.passiveEffect=e,this.stopPassiveEffect=o}set(e){this.passiveEffect?this.passiveEffect(e,this.updateAndNotify):this.updateAndNotify(e)}setWithVelocity(e,o,r){this.set(o),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-r}jump(e,o=!0){this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,o&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){this.events.change?.notify(this.current)}addDependent(e){this.dependents||(this.dependents=new Set),this.dependents.add(e)}removeDependent(e){this.dependents&&this.dependents.delete(e)}get(){return Ds.current&&Ds.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){let e=ot.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>Zn)return 0;let o=Math.min(this.updatedAt-this.prevUpdatedAt,Zn);return Lo(parseFloat(this.current)-parseFloat(this.prevFrameValue),o)}start(e){return this.stop(),new Promise(o=>{this.hasAnimated=!0,this.animation=e(o),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.dependents?.clear(),this.events.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}};function Bt(t,e){return new ra(t,e)}function aa(t,e){if(t?.inherit&&e){let{inherit:o,...r}=t;return{...e,...r}}return t}function sa(t,e){let o=t?.[e]??t?.default??t;return o!==t?aa(o,t):o}var dd={type:"spring",stiffness:500,damping:25,restSpeed:10},pd=t=>({type:"spring",stiffness:550,damping:t===0?2*Math.sqrt(550):30,restSpeed:10}),md={type:"keyframes",duration:.8},hd={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},Qn=(t,{keyframes:e})=>e.length>2?md:Rt.has(t)?t.startsWith("scale")?pd(e[1]):dd:hd;var xd=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed"]);function Jn(t){for(let e in t)if(!xd.has(e))return!0;return!1}var ia=(t,e,o,r={},a,s)=>i=>{let n=sa(r,t)||{},l=n.delay||r.delay||0,{elapsed:f=0}=r;f=f-et(l);let c={keyframes:Array.isArray(o)?o:[null,o],ease:"easeOut",velocity:e.getVelocity(),...n,delay:-f,onUpdate:d=>{e.set(d),n.onUpdate&&n.onUpdate(d)},onComplete:()=>{i(),n.onComplete&&n.onComplete()},name:t,motionValue:e,element:s?void 0:a};Jn(n)||Object.assign(c,Qn(t,c)),c.duration&&(c.duration=et(c.duration)),c.repeatDelay&&(c.repeatDelay=et(c.repeatDelay)),c.from!==void 0&&(c.keyframes[0]=c.from);let u=!1;if((c.type===!1||c.duration===0&&!c.repeatDelay)&&(Zo(c),c.delay===0&&(u=!0)),(yt.instantAnimations||yt.skipAnimations||a?.shouldSkipAnimations||n.skipAnimations)&&(u=!0,Zo(c),c.delay=0),c.allowFlatten=!n.type&&!n.ease,u&&!s&&e.get()!==void 0){let d=me(c.keyframes,n);if(d!==void 0){dt.update(()=>{c.onUpdate(d),c.onComplete()});return}}return n.isSync?new Qt(c):new ea(c)};var gd=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function bd(t){let e=gd.exec(t);if(!e)return[,];let[,o,r,a]=e;return[`--${o??r}`,a]}var yd=4;function Vs(t,e,o=1){wt(o<=yd,`Max CSS variable fallback depth detected in property "${t}". This may indicate a circular fallback dependency.`,"max-css-var-depth");let[r,a]=bd(t);if(!r)return;let s=window.getComputedStyle(e).getPropertyValue(r);if(s){let i=s.trim();return Eo(i)?parseFloat(i):i}return Je(a)?Vs(a,e,o+1):a}function tl(t){let e=[{},{}];return t?.values.forEach((o,r)=>{e[0][r]=o.get(),e[1][r]=o.getVelocity()}),e}function na(t,e,o,r){if(typeof e=="function"){let[a,s]=tl(r);e=e(o!==void 0?o:t.custom,a,s)}if(typeof e=="string"&&(e=t.variants&&t.variants[e]),typeof e=="function"){let[a,s]=tl(r);e=e(o!==void 0?o:t.custom,a,s)}return e}function el(t,e,o){let r=t.getProps();return na(r,e,o!==void 0?o:r.custom,t)}var la=new Set(["width","height","top","left","right","bottom",...Kt]);var ol=t=>Array.isArray(t);function vd(t,e,o){t.hasValue(e)?t.getValue(e).set(o):t.addValue(e,Bt(o))}function wd(t){return ol(t)?t[t.length-1]||0:t}function rl(t,e){let o=el(t,e),{transitionEnd:r={},transition:a={},...s}=o||{};s={...s,...r};for(let i in s){let n=wd(s[i]);vd(t,i,n)}}var H=t=>!!(t&&t.getVelocity);function al(t){return!!(H(t)&&t.add)}function sl(t,e){let o=t.getValue("willChange");if(al(o))return o.add(e);if(!o&&yt.WillChange){let r=new yt.WillChange("auto");t.addValue("willChange",r),r.add(e)}}function so(t){return t.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}var Sd="framerAppearId",il="data-"+so(Sd);function nl(t){return t.props[il]}function Cd({protectedKeys:t,needsAnimating:e},o){let r=t.hasOwnProperty(o)&&e[o]!==!0;return e[o]=!1,r}function Ls(t,e,{delay:o=0,transitionOverride:r,type:a}={}){let{transition:s,transitionEnd:i,...n}=e,l=t.getDefaultTransition();s=s?aa(s,l):l;let f=s?.reduceMotion,c=s?.skipAnimations;r&&(s=r);let u=[],d=a&&t.animationState&&t.animationState.getState()[a],m=s?.path;m&&m.animateVisualElement(t,n,s,o,u);for(let p in n){let x=t.getValue(p,t.latestValues[p]??null),g=n[p];if(g===void 0||d&&Cd(d,p))continue;let h={delay:o,...sa(s||{},p)};c&&(h.skipAnimations=!0);let y=x.get();if(y!==void 0&&!x.isAnimating()&&!Array.isArray(g)&&g===y&&!h.velocity){dt.update(()=>x.set(g));continue}let v=!1;if(window.MotionHandoffAnimation){let A=nl(t);if(A){let k=window.MotionHandoffAnimation(A,p,dt);k!==null&&(h.startTime=k,v=!0)}}sl(t,p);let S=f??t.shouldReduceMotion;x.start(ia(p,x,g,S&&la.has(p)?{type:!1}:h,t,v));let _=x.animation;_&&u.push(_)}if(i){let p=()=>dt.update(()=>{i&&rl(t,i)});u.length?Promise.all(u).then(p):p()}return u}var ll={test:t=>t==="auto",parse:t=>t};var fa=t=>e=>e.test(t);var Os=[Wt,P,ce,It,gn,xn,ll],Rs=t=>Os.find(fa(t));function fl(t){return typeof t=="number"?t===0:t!==null?t==="none"||t==="0"||Do(t):!0}var Ad=new Set(["brightness","contrast","saturate","opacity"]);function Td(t){let[e,o]=t.slice(0,-1).split("(");if(e==="drop-shadow")return t;let[r]=o.match(to)||[];if(!r)return t;let a=o.replace(r,""),s=Ad.has(e)?1:0;return r!==o&&(s*=100),e+"("+s+a+")"}var _d=/\b([a-z-]*)\(.*?\)/gu,Jo={...rt,getAnimatableNone:t=>{let e=t.match(_d);return e?e.map(Td).join(" "):t}};var tr={...rt,getAnimatableNone:t=>{let e=rt.parse(t);return rt.createTransformer(t)(e.map(r=>typeof r=="number"?0:typeof r=="object"?{...r,alpha:1}:r))}};var Bs={...Wt,transform:Math.round};var ul={rotate:It,pathRotation:It,rotateX:It,rotateY:It,rotateZ:It,scale:qo,scaleX:qo,scaleY:qo,scaleZ:qo,skew:It,skewX:It,skewY:It,distance:P,translateX:P,translateY:P,translateZ:P,x:P,y:P,z:P,perspective:P,transformPerspective:P,opacity:Zt,originX:ms,originY:ms,originZ:P};var Re={borderWidth:P,borderTopWidth:P,borderRightWidth:P,borderBottomWidth:P,borderLeftWidth:P,borderRadius:P,borderTopLeftRadius:P,borderTopRightRadius:P,borderBottomRightRadius:P,borderBottomLeftRadius:P,width:P,maxWidth:P,height:P,maxHeight:P,top:P,right:P,bottom:P,left:P,inset:P,insetBlock:P,insetBlockStart:P,insetBlockEnd:P,insetInline:P,insetInlineStart:P,insetInlineEnd:P,padding:P,paddingTop:P,paddingRight:P,paddingBottom:P,paddingLeft:P,paddingBlock:P,paddingBlockStart:P,paddingBlockEnd:P,paddingInline:P,paddingInlineStart:P,paddingInlineEnd:P,margin:P,marginTop:P,marginRight:P,marginBottom:P,marginLeft:P,marginBlock:P,marginBlockStart:P,marginBlockEnd:P,marginInline:P,marginInlineStart:P,marginInlineEnd:P,fontSize:P,backgroundPositionX:P,backgroundPositionY:P,...ul,zIndex:Bs,fillOpacity:Zt,strokeOpacity:Zt,numOctaves:Bs};var kd={...Re,color:q,backgroundColor:q,outlineColor:q,fill:q,stroke:q,borderColor:q,borderTopColor:q,borderRightColor:q,borderBottomColor:q,borderLeftColor:q,filter:Jo,WebkitFilter:Jo,mask:tr,WebkitMask:tr},ua=t=>kd[t];var Md=new Set([Jo,tr]);function ca(t,e){let o=ua(t);return Md.has(o)||(o=rt),o.getAnimatableNone?o.getAnimatableNone(e):void 0}var Pd=new Set(["auto","none","0"]);function cl(t,e,o){let r=0,a;for(;r<t.length&&!a;){let s=t[r];typeof s=="string"&&!Pd.has(s)&&pe(s).values.length&&(a=t[r]),r++}if(a&&o)for(let s of e)t[s]=ca(o,a)}var da=class extends xe{constructor(e,o,r,a,s){super(e,o,r,a,s,!0)}readKeyframes(){let{unresolvedKeyframes:e,element:o,name:r}=this;if(!o||!o.current)return;super.readKeyframes();for(let c=0;c<e.length;c++){let u=e[c];if(typeof u=="string"&&(u=u.trim(),Je(u))){let d=Vs(u,o.current);d!==void 0&&(e[c]=d),c===e.length-1&&(this.finalKeyframe=u)}}if(this.resolveNoneKeyframes(),!la.has(r)||e.length!==2)return;let[a,s]=e,i=Rs(a),n=Rs(s),l=ds(a),f=ds(s);if(l!==f&&Jt[r]){this.needsMeasurement=!0;return}if(i!==n)if(Cs(i)&&Cs(n))for(let c=0;c<e.length;c++){let u=e[c];typeof u=="string"&&(e[c]=parseFloat(u))}else Jt[r]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){let{unresolvedKeyframes:e,name:o}=this,r=[];for(let a=0;a<e.length;a++)(e[a]===null||fl(e[a]))&&r.push(a);r.length&&cl(e,r,o)}measureInitialState(){let{element:e,unresolvedKeyframes:o,name:r}=this;if(!e||!e.current)return;r==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=Jt[r](e.measureViewportBox(),window.getComputedStyle(e.current)),o[0]=this.measuredOrigin;let a=o[o.length-1];a!==void 0&&e.getValue(r,a).jump(a,!1)}measureEndState(){let{element:e,name:o,unresolvedKeyframes:r}=this;if(!e||!e.current)return;let a=e.getValue(o);a&&a.jump(this.measuredOrigin,!1);let s=r.length-1,i=r[s];r[s]=Jt[o](e.measureViewportBox(),window.getComputedStyle(e.current)),i!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=i),this.removedTransforms?.length&&this.removedTransforms.forEach(([n,l])=>{e.getValue(n).set(l)}),this.resolveNoneKeyframes()}};var dl=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"];function Fs(t,e,o){if(t==null)return[];if(t instanceof EventTarget)return[t];if(typeof t=="string"){let r=document;e&&(r=e.current);let a=o?.[t]??r.querySelectorAll(t);return a?Array.from(a):[]}return Array.from(t).filter(r=>r!=null)}var er=(t,e)=>e&&typeof t=="number"?e.transform(t):t;var{schedule:pl,cancel:Xy}=$r(queueMicrotask,!1);function or(t){return ls(t)&&"ownerSVGElement"in t}function $s(t){return or(t)&&t.tagName==="svg"}function ml(t,e){if(t==="first")return 0;{let o=e-1;return t==="last"?o:o/2}}function zs(t=.1,{startDelay:e=0,from:o=0,ease:r}={}){return(a,s)=>{let i=typeof o=="number"?o:ml(o,s),n=Math.abs(i-a),l=t*n;if(r){let f=s*t;l=Ze(r)(l/f)*f}return e+l}}var Ed=[...Os,q,rt],hl=t=>Ed.find(fa(t));var xl=()=>({min:0,max:0}),io=()=>({x:xl(),y:xl()});var te=new WeakMap;function gl(t){return t!==null&&typeof t=="object"&&typeof t.start=="function"}function bl(t){return typeof t=="string"||Array.isArray(t)}var Dd=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],yl=["initial",...Dd];function Is(t){return gl(t.animate)||yl.some(e=>bl(t[e]))}function vl(t){return!!(Is(t)||t.variants)}function wl(t,e,o){for(let r in e){let a=e[r],s=o[r];if(H(a))t.addValue(r,a);else if(H(s))t.addValue(r,Bt(a,{owner:t}));else if(s!==a)if(t.hasValue(r)){let i=t.getValue(r);i.liveStyle===!0?i.jump(a):i.hasAnimated||i.set(a)}else{let i=t.getStaticValue(r);t.addValue(r,Bt(i!==void 0?i:a,{owner:t}))}}for(let r in o)e[r]===void 0&&t.removeValue(r);return e}var rr={current:null},pa={current:!1};var Vd=typeof window<"u";function Sl(){if(pa.current=!0,!!Vd)if(window.matchMedia){let t=window.matchMedia("(prefers-reduced-motion)"),e=()=>rr.current=t.matches;t.addEventListener("change",e),e()}else rr.current=!1}var Cl=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"],Al={};var no=class{scrapeMotionValuesFromProps(e,o,r){return{}}constructor({parent:e,props:o,presenceContext:r,reducedMotionConfig:a,skipAnimations:s,blockInitialAnimation:i,visualState:n},l={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=xe,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{let m=ot.now();this.renderScheduledAt<m&&(this.renderScheduledAt=m,dt.render(this.render,!1,!0))};let{latestValues:f,renderState:c}=n;this.latestValues=f,this.baseTarget={...f},this.initialValues=o.initial?{...f}:{},this.renderState=c,this.parent=e,this.props=o,this.presenceContext=r,this.depth=e?e.depth+1:0,this.reducedMotionConfig=a,this.skipAnimationsConfig=s,this.options=l,this.blockInitialAnimation=!!i,this.isControllingVariants=Is(o),this.isVariantNode=vl(o),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);let{willChange:u,...d}=this.scrapeMotionValuesFromProps(o,{},this);for(let m in d){let p=d[m];f[m]!==void 0&&H(p)&&p.set(f[m])}}mount(e){if(this.hasBeenMounted)for(let o in this.initialValues)this.values.get(o)?.jump(this.initialValues[o]),this.latestValues[o]=this.initialValues[o];this.current=e,te.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((o,r)=>this.bindToMotionValue(r,o)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(pa.current||Sl(),this.shouldReduceMotion=rr.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,this.parent?.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){this.projection&&this.projection.unmount(),Uo(this.notifyUpdate),Uo(this.render),this.valueSubscriptions.forEach(e=>e()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent?.removeChild(this);for(let e in this.events)this.events[e].clear();for(let e in this.features){let o=this.features[e];o&&(o.unmount(),o.isMounted=!1)}this.current=null}addChild(e){this.children.add(e),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(e)}removeChild(e){this.children.delete(e),this.enteringChildren&&this.enteringChildren.delete(e)}bindToMotionValue(e,o){if(this.valueSubscriptions.has(e)&&this.valueSubscriptions.get(e)(),o.accelerate&&ta.has(e)&&this.current instanceof HTMLElement){let{factory:i,keyframes:n,times:l,ease:f,duration:c}=o.accelerate,u=new ao({element:this.current,name:e,keyframes:n,times:l,ease:f,duration:et(c)}),d=i(u);this.valueSubscriptions.set(e,()=>{d(),u.cancel()});return}let r=Rt.has(e);r&&this.onBindTransform&&this.onBindTransform();let a=o.on("change",i=>{this.latestValues[e]=i,this.props.onUpdate&&dt.preRender(this.notifyUpdate),r&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()}),s;typeof window<"u"&&window.MotionCheckAppearSync&&(s=window.MotionCheckAppearSync(this,e,o)),this.valueSubscriptions.set(e,()=>{a(),s&&s()})}sortNodePosition(e){return!this.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e="animation";for(e in Al){let o=Al[e];if(!o)continue;let{isEnabled:r,Feature:a}=o;if(!this.features[e]&&a&&r(this.props)&&(this.features[e]=new a(this)),this.features[e]){let s=this.features[e];s.isMounted?s.update():(s.mount(),s.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):io()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,o){this.latestValues[e]=o}update(e,o){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=o;for(let r=0;r<Cl.length;r++){let a=Cl[r];this.propEventSubscriptions[a]&&(this.propEventSubscriptions[a](),delete this.propEventSubscriptions[a]);let s="on"+a,i=e[s];i&&(this.propEventSubscriptions[a]=this.on(a,i))}this.prevMotionValues=wl(this,this.scrapeMotionValuesFromProps(e,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(e){let o=this.getClosestVariantNode();if(o)return o.variantChildren&&o.variantChildren.add(e),()=>o.variantChildren.delete(e)}addValue(e,o){let r=this.values.get(e);o!==r&&(r&&this.removeValue(e),this.bindToMotionValue(e,o),this.values.set(e,o),this.latestValues[e]=o.get())}removeValue(e){this.values.delete(e);let o=this.valueSubscriptions.get(e);o&&(o(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,o){if(this.props.values&&this.props.values[e])return this.props.values[e];let r=this.values.get(e);return r===void 0&&o!==void 0&&(r=Bt(o===null?void 0:o,{owner:this}),this.addValue(e,r)),r}readValue(e,o){let r=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:this.getBaseTargetFromProps(this.props,e)??this.readValueFromInstance(this.current,e,this.options);return r!=null&&(typeof r=="string"&&(Eo(r)||Do(r))?r=parseFloat(r):!hl(r)&&rt.test(o)&&(r=ca(e,o)),this.setBaseTarget(e,H(r)?r.get():r)),H(r)?r.get():r}setBaseTarget(e,o){this.baseTarget[e]=o}getBaseTarget(e){let{initial:o}=this.props,r;if(typeof o=="string"||typeof o=="object"){let s=na(this.props,o,this.presenceContext?.custom);s&&(r=s[e])}if(o&&r!==void 0)return r;let a=this.getBaseTargetFromProps(this.props,e);return a!==void 0&&!H(a)?a:this.initialValues[e]!==void 0&&r===void 0?void 0:this.baseTarget[e]}on(e,o){return this.events[e]||(this.events[e]=new Me),this.events[e].add(o)}notify(e,...o){this.events[e]&&this.events[e].notify(...o)}scheduleRenderMicrotask(){pl.render(this.render)}};var lo=class extends no{constructor(){super(...arguments),this.KeyframeResolver=da}sortInstanceNodePosition(e,o){return e.compareDocumentPosition(o)&2?1:-1}getBaseTargetFromProps(e,o){let r=e.style;return r?r[o]:void 0}removeValueFromRenderState(e,{vars:o,style:r}){delete o[e],delete r[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);let{children:e}=this.props;H(e)&&(this.childSubscription=e.on("change",o=>{this.current&&(this.current.textContent=`${o}`)}))}};function Tl({top:t,left:e,right:o,bottom:r}){return{x:{min:e,max:o},y:{min:t,max:r}}}function _l(t,e){if(!e)return t;let o=e({x:t.left,y:t.top}),r=e({x:t.right,y:t.bottom});return{top:o.y,left:o.x,bottom:r.y,right:r.x}}function kl(t,e){return Tl(_l(t.getBoundingClientRect(),e))}var Ld={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},Od=Kt.length;function Ml(t,e,o){let r="",a=!0;for(let i=0;i<Od;i++){let n=Kt[i],l=t[n];if(l===void 0)continue;let f=!0;if(typeof l=="number")f=l===(n.startsWith("scale")?1:0);else{let c=parseFloat(l);f=n.startsWith("scale")?c===1:c===0}if(!f||o){let c=er(l,Re[n]);if(!f){a=!1;let u=Ld[n]||n;r+=`${u}(${c}) `}o&&(e[n]=c)}}let s=t.pathRotation;return s&&(a=!1,r+=`rotate(${er(s,Re.pathRotation)}) `),r=r.trim(),o?r=o(e,a?"":r):a&&(r="none"),r}function ma(t,e,o){let{style:r,vars:a,transformOrigin:s}=t,i=!1,n=!1;for(let l in e){let f=e[l];if(Rt.has(l)){i=!0;continue}else if(Ir(l)){a[l]=f;continue}else{let c=er(f,Re[l]);l.startsWith("origin")?(n=!0,s[l]=c):r[l]=c}}if(e.transform||(i||o?r.transform=Ml(e,t.transform,o):r.transform&&(r.transform="none")),n){let{originX:l="50%",originY:f="50%",originZ:c=0}=s;r.transformOrigin=`${l} ${f} ${c}`}}function ha(t,{style:e,vars:o},r,a){let s=t.style,i;for(i in e)s[i]=e[i];a?.applyProjectionStyles(s,r);for(i in o)s.setProperty(i,o[i])}function Pl(t,e){return e.max===e.min?0:t/(e.max-e.min)*100}var fo={correct:(t,e)=>{if(!e.target)return t;if(typeof t=="string")if(P.test(t))t=parseFloat(t);else return t;let o=Pl(t,e.target.x),r=Pl(t,e.target.y);return`${o}% ${r}%`}};var El={correct:(t,{treeScale:e,projectionDelta:o})=>{let r=t,a=rt.parse(t);if(a.length>5)return r;let s=rt.createTransformer(t),i=typeof a[0]!="number"?1:0,n=o.x.scale*e.x,l=o.y.scale*e.y;a[0+i]/=n,a[1+i]/=l;let f=kt(n,l,.5);return typeof a[2+i]=="number"&&(a[2+i]/=f),typeof a[3+i]=="number"&&(a[3+i]/=f),s(a)}};var Dl={borderRadius:{...fo,applyTo:[...dl]},borderTopLeftRadius:fo,borderTopRightRadius:fo,borderBottomLeftRadius:fo,borderBottomRightRadius:fo,boxShadow:El};function Vl(t,{layout:e,layoutId:o}){return Rt.has(t)||t.startsWith("origin")||(e||o!==void 0)&&(!!Dl[t]||t==="opacity")}function xa(t,e,o){let r=t.style,a=e?.style,s={};if(!r)return s;for(let i in r)(H(r[i])||a&&H(a[i])||Vl(i,t)||o?.getValue(i)?.liveStyle!==void 0)&&(s[i]=r[i]);return s}function Rd(t){return window.getComputedStyle(t)}var ar=class extends lo{constructor(){super(...arguments),this.type="html",this.renderInstance=ha}mount(e){wt(!!e.style,"motion.create() components must forward their ref to a HTML or SVG element","custom-component-ref"),super.mount(e)}readValueFromInstance(e,o){if(Rt.has(o))return this.projection?.isProjecting?jr(o):Rn(e,o);{let r=Rd(e),a=(Ir(o)?r.getPropertyValue(o):r[o])||0;return typeof a=="string"?a.trim():a}}measureInstanceViewportBox(e,{transformPagePoint:o}){return kl(e,o)}build(e,o,r){ma(e,o,r.transformTemplate)}scrapeMotionValuesFromProps(e,o,r){return xa(e,o,r)}};function Bd(t,e){return t in e}var sr=class extends no{constructor(){super(...arguments),this.type="object"}readValueFromInstance(e,o){if(Bd(o,e)){let r=e[o];if(typeof r=="string"||typeof r=="number")return r}}getBaseTargetFromProps(){}removeValueFromRenderState(e,o){delete o.output[e]}measureInstanceViewportBox(){return io()}build(e,o){Object.assign(e.output,o)}renderInstance(e,{output:o}){Object.assign(e,o)}sortInstanceNodePosition(){return 0}};var Fd={offset:"stroke-dashoffset",array:"stroke-dasharray"},$d={offset:"strokeDashoffset",array:"strokeDasharray"};function Ll(t,e,o=1,r=0,a=!0){t.pathLength=1;let s=a?Fd:$d;t[s.offset]=`${-r}`,t[s.array]=`${e} ${o}`}var zd=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function Ol(t,{attrX:e,attrY:o,attrScale:r,pathLength:a,pathSpacing:s=1,pathOffset:i=0,...n},l,f,c){if(ma(t,n,f),l){t.style.viewBox&&(t.attrs.viewBox=t.style.viewBox);return}t.attrs=t.style,t.style={};let{attrs:u,style:d}=t;u.transform&&(d.transform=u.transform,delete u.transform),(d.transform||u.transformOrigin)&&(d.transformOrigin=u.transformOrigin??"50% 50%",delete u.transformOrigin),d.transform&&(d.transformBox=c?.transformBox??"fill-box",delete u.transformBox);for(let m of zd)u[m]!==void 0&&(d[m]=u[m],delete u[m]);e!==void 0&&(u.x=e),o!==void 0&&(u.y=o),r!==void 0&&(u.scale=r),a!==void 0&&Ll(u,a,s,i,!1)}var ga=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);var Rl=t=>typeof t=="string"&&t.toLowerCase()==="svg";function Bl(t,e,o,r){ha(t,e,void 0,r);for(let a in e.attrs)t.setAttribute(ga.has(a)?a:so(a),e.attrs[a])}function Fl(t,e,o){let r=xa(t,e,o);for(let a in t)if(H(t[a])||H(e[a])){let s=Kt.indexOf(a)!==-1?"attr"+a.charAt(0).toUpperCase()+a.substring(1):a;r[s]=t[a]}return r}var ir=class extends lo{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=io}getBaseTargetFromProps(e,o){return e[o]}readValueFromInstance(e,o){if(Rt.has(o)){let r=ua(o);return r&&r.default||0}return o=ga.has(o)?o:so(o),e.getAttribute(o)}scrapeMotionValuesFromProps(e,o,r){return Fl(e,o,r)}build(e,o,r){Ol(e,o,this.isSVGTag,r.transformTemplate,r.style)}renderInstance(e,o,r,a){Bl(e,o,r,a)}mount(e){this.isSVGTag=Rl(e.tagName),super.mount(e)}};function Ns(t,e,o){let r=H(t)?t:Bt(t);return r.start(ia("",r,e,o)),r.animation}function nr(t){return typeof t=="object"&&!Array.isArray(t)}function ba(t,e,o,r){return t==null?[]:typeof t=="string"&&nr(e)?Fs(t,o,r):t instanceof NodeList?Array.from(t):Array.isArray(t)?t.filter(a=>a!=null):[t]}function $l(t,e,o){return t*(e+1)+o*e}function Hs(t,e,o,r){return typeof e=="number"?e:e.startsWith("-")||e.startsWith("+")?Math.max(0,t+parseFloat(e)):e==="<"?o:e.startsWith("<")?Math.max(0,o+parseFloat(e.slice(1))):r.get(e)??t}function Id(t,e,o){for(let r=0;r<t.length;r++){let a=t[r];a.at>e&&a.at<o&&(Te(t,a),r--)}}function zl(t,e,o,r,a,s){Id(t,a,s);for(let i=0;i<e.length;i++)t.push({value:e[i],at:kt(a,s,r[i]),easing:Io(o,i)})}function Il(t,e,o=0){let r=e+1+e*o;for(let a=0;a<t.length;a++)t[a]=t[a]/r}function Nl(t,e){return t.at===e.at?t.value===null?1:e.value===null?-1:0:t.at-e.at}var Nd="easeInOut",Us=20;function ql(t,{defaultTransition:e={},...o}={},r,a){let s=e.duration||.3,i=new Map,n=new Map,l={},f=new Map,c=0,u=0,d=0;for(let m=0;m<t.length;m++){let p=t[m];if(typeof p=="string"){f.set(p,u);continue}else if(!Array.isArray(p)){f.set(p.name,Hs(u,p.at,c,f));continue}let[x,g,h={}]=p;h.at!==void 0&&(u=Hs(u,h.at,c,f));let y=0,v=(S,_,A,k=0,C=0)=>{let M=Hd(S),{delay:T=0,times:E=Yo(M),type:V=e.type||"keyframes",repeat:R,repeatType:B,repeatDelay:U=0,...G}=_,{ease:F=e.ease||"easeOut",duration:O}=_,ht=typeof T=="function"?T(k,C):T,ne=M.length,At=Oe(V)?V:a?.[V||"keyframes"];if(ne<=2&&At){let Vt=100;if(ne===2&&Wd(M)){let J=M[1]-M[0];Vt=Math.abs(J)}let Lt={...e,...G};O!==void 0&&(Lt.duration=et(O));let st=Ko(Lt,Vt,At);F=st.ease,O=st.duration}O??(O=s);let Xt=u+ht;E.length===1&&E[0]===0&&(E[1]=1);let Yt=E.length-M.length;if(Yt>0&&Xo(E,Yt),M.length===1&&M.unshift(null),R&&zt(R<Us,`Sequence segments can't repeat ${R} times \u2014 ignoring repeat option. Use a value below ${Us} or apply repeat at the sequence level instead.`),R&&R<Us){let Vt=O>0?U/O:0;O=$l(O,R,U);let Lt=[...M],st=[...E];F=Array.isArray(F)?[...F]:[F];let J=[...F],Ot=B==="reverse"||B==="mirror",xt=Lt,N=J;Ot&&(xt=[...Lt].reverse(),B==="reverse"&&(N=[...J].reverse().map(D=>typeof D=="function"?Pe(D):D)));for(let D=0;D<R;D++){let z=Ot&&D%2===0,K=z?xt:Lt,ft=z?N:J,Tt=(D+1)*(1+Vt);Vt>0&&(M.push(M[M.length-1]),E.push(Tt),F.push("linear")),M.push(...K);for(let gt=0;gt<K.length;gt++)E.push(st[gt]+Tt),F.push(gt===0?"linear":Io(ft,gt-1))}Il(E,R,Vt)}let Dt=Xt+O;zl(A,M,F,E,Xt,Dt),y=Math.max(ht+O,y),d=Math.max(Dt,d)};if(H(x)){let S=Hl(x,n);v(g,h,Ul("default",S))}else{let S=ba(x,g,r,l),_=S.length;for(let A=0;A<_;A++){g=g,h=h;let k=S[A],C=Hl(k,n);for(let M in g)v(g[M],Ud(h,M),Ul(M,C),A,_)}}c=u,u+=y}return n.forEach((m,p)=>{for(let x in m){let g=m[x];g.sort(Nl);let h=[],y=[],v=[];for(let k=0;k<g.length;k++){let{at:C,value:M,easing:T}=g[k];h.push(M),y.push(ke(0,d,C)),v.push(T||"easeOut")}y[0]!==0&&(y.unshift(0),h.unshift(h[0]),v.unshift(Nd)),y[y.length-1]!==1&&(y.push(1),h.push(null)),i.has(p)||i.set(p,{keyframes:{},transition:{}});let S=i.get(p);S.keyframes[x]=h;let{type:_,...A}=e;S.transition[x]={...A,duration:d,ease:v,times:y,...o}}}),i}function Hl(t,e){return!e.has(t)&&e.set(t,{}),e.get(t)}function Ul(t,e){return e[t]||(e[t]=[]),e[t]}function Hd(t){return Array.isArray(t)?t:[t]}function Ud(t,e){return t&&t[e]?{...t,...t[e]}:{...t}}var qd=t=>typeof t=="number",Wd=t=>t.every(qd);function Wl(t){let e={presenceContext:null,props:{},visualState:{renderState:{transform:{},transformOrigin:{},style:{},vars:{},attrs:{}},latestValues:{}}},o=or(t)&&!$s(t)?new ir(e):new ar(e);o.mount(t),te.set(t,o)}function Gl(t){let e={presenceContext:null,props:{},visualState:{renderState:{output:{}},latestValues:{}}},o=new sr(e);o.mount(t),te.set(t,o)}function Gd(t,e){return H(t)||typeof t=="number"||typeof t=="string"&&!nr(e)}function ya(t,e,o,r){let a=[];if(Gd(t,e))a.push(Ns(t,nr(e)&&e.default||e,o&&(o.default||o)));else{if(t==null)return a;let s=ba(t,e,r),i=s.length;wt(!!i,"No valid elements provided.","no-valid-elements");for(let n=0;n<i;n++){let l=s[n],f=l instanceof Element?Wl:Gl;te.has(l)||f(l);let c=te.get(l),u={...o};"delay"in u&&typeof u.delay=="function"&&(u.delay=u.delay(n,i)),a.push(...Ls(c,{...e,transition:u},{}))}}return a}function Kl(t,e,o){let r=[],a=t.map(i=>{if(Array.isArray(i)&&typeof i[0]=="function"){let n=i[0],l=Bt(0);return l.on("change",n),i.length===1?[l,[0,1]]:i.length===2?[l,[0,1],i[1]]:[l,i[1],i[2]]}return i});return ql(a,e,o,{spring:Nt}).forEach(({keyframes:i,transition:n},l)=>{r.push(...ya(l,i,n))}),r}function Kd(t){return Array.isArray(t)&&t.some(Array.isArray)}function jl(t={}){let{scope:e,reduceMotion:o,skipAnimations:r}=t;function a(s,i,n){let l=[],f,c={};if(o!==void 0&&(c.reduceMotion=o),r!==void 0&&(c.skipAnimations=r),Kd(s)){let{onComplete:d,...m}=i||{};typeof d=="function"&&(f=d),l=Kl(s,{...c,...m},e)}else{let{onComplete:d,...m}=n||{};typeof d=="function"&&(f=d),l=ya(s,i,{...c,...m},e)}let u=new Qo(l);return f&&u.finished.then(f),e&&(e.animations.push(u),u.finished.then(()=>{Te(e.animations,u)})),u}return a}var qs=jl();var va=globalThis,wa=va.ShadowRoot&&(va.ShadyCSS===void 0||va.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ws=Symbol(),Xl=new WeakMap,lr=class{constructor(e,o,r){if(this._$cssResult$=!0,r!==Ws)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=o}get styleSheet(){let e=this.o,o=this.t;if(wa&&e===void 0){let r=o!==void 0&&o.length===1;r&&(e=Xl.get(o)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),r&&Xl.set(o,e))}return e}toString(){return this.cssText}},Yl=t=>new lr(typeof t=="string"?t:t+"",void 0,Ws),Y=(t,...e)=>{let o=t.length===1?t[0]:e.reduce((r,a,s)=>r+(i=>{if(i._$cssResult$===!0)return i.cssText;if(typeof i=="number")return i;throw Error("Value passed to 'css' function must be a 'css' function result: "+i+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(a)+t[s+1],t[0]);return new lr(o,t,Ws)},Zl=(t,e)=>{if(wa)t.adoptedStyleSheets=e.map(o=>o instanceof CSSStyleSheet?o:o.styleSheet);else for(let o of e){let r=document.createElement("style"),a=va.litNonce;a!==void 0&&r.setAttribute("nonce",a),r.textContent=o.cssText,t.appendChild(r)}},Gs=wa?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let o="";for(let r of e.cssRules)o+=r.cssText;return Yl(o)})(t):t;var{is:jd,defineProperty:Xd,getOwnPropertyDescriptor:Yd,getOwnPropertyNames:Zd,getOwnPropertySymbols:Qd,getPrototypeOf:Jd}=Object,ge=globalThis,Ql=ge.trustedTypes,tp=Ql?Ql.emptyScript:"",ep=ge.reactiveElementPolyfillSupport,fr=(t,e)=>t,ur={toAttribute(t,e){switch(e){case Boolean:t=t?tp:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let o=t;switch(e){case Boolean:o=t!==null;break;case Number:o=t===null?null:Number(t);break;case Object:case Array:try{o=JSON.parse(t)}catch{o=null}}return o}},Sa=(t,e)=>!jd(t,e),Jl={attribute:!0,type:String,converter:ur,reflect:!1,useDefault:!1,hasChanged:Sa};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),ge.litPropertyMetadata??(ge.litPropertyMetadata=new WeakMap);var ee=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??(this.l=[])).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,o=Jl){if(o.state&&(o.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((o=Object.create(o)).wrapped=!0),this.elementProperties.set(e,o),!o.noAccessor){let r=Symbol(),a=this.getPropertyDescriptor(e,r,o);a!==void 0&&Xd(this.prototype,e,a)}}static getPropertyDescriptor(e,o,r){let{get:a,set:s}=Yd(this.prototype,e)??{get(){return this[o]},set(i){this[o]=i}};return{get:a,set(i){let n=a?.call(this);s?.call(this,i),this.requestUpdate(e,n,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Jl}static _$Ei(){if(this.hasOwnProperty(fr("elementProperties")))return;let e=Jd(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(fr("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(fr("properties"))){let o=this.properties,r=[...Zd(o),...Qd(o)];for(let a of r)this.createProperty(a,o[a])}let e=this[Symbol.metadata];if(e!==null){let o=litPropertyMetadata.get(e);if(o!==void 0)for(let[r,a]of o)this.elementProperties.set(r,a)}this._$Eh=new Map;for(let[o,r]of this.elementProperties){let a=this._$Eu(o,r);a!==void 0&&this._$Eh.set(a,o)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let o=[];if(Array.isArray(e)){let r=new Set(e.flat(1/0).reverse());for(let a of r)o.unshift(Gs(a))}else e!==void 0&&o.push(Gs(e));return o}static _$Eu(e,o){let r=o.attribute;return r===!1?void 0:typeof r=="string"?r:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??(this._$EO=new Set)).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,o=this.constructor.elementProperties;for(let r of o.keys())this.hasOwnProperty(r)&&(e.set(r,this[r]),delete this[r]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Zl(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,o,r){this._$AK(e,r)}_$ET(e,o){let r=this.constructor.elementProperties.get(e),a=this.constructor._$Eu(e,r);if(a!==void 0&&r.reflect===!0){let s=(r.converter?.toAttribute!==void 0?r.converter:ur).toAttribute(o,r.type);this._$Em=e,s==null?this.removeAttribute(a):this.setAttribute(a,s),this._$Em=null}}_$AK(e,o){let r=this.constructor,a=r._$Eh.get(e);if(a!==void 0&&this._$Em!==a){let s=r.getPropertyOptions(a),i=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:ur;this._$Em=a;let n=i.fromAttribute(o,s.type);this[a]=n??this._$Ej?.get(a)??n,this._$Em=null}}requestUpdate(e,o,r,a=!1,s){if(e!==void 0){let i=this.constructor;if(a===!1&&(s=this[e]),r??(r=i.getPropertyOptions(e)),!((r.hasChanged??Sa)(s,o)||r.useDefault&&r.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(i._$Eu(e,r))))return;this.C(e,o,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,o,{useDefault:r,reflect:a,wrapped:s},i){r&&!(this._$Ej??(this._$Ej=new Map)).has(e)&&(this._$Ej.set(e,i??o??this[e]),s!==!0||i!==void 0)||(this._$AL.has(e)||(this.hasUpdated||r||(o=void 0),this._$AL.set(e,o)),a===!0&&this._$Em!==e&&(this._$Eq??(this._$Eq=new Set)).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(o){Promise.reject(o)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(let[a,s]of this._$Ep)this[a]=s;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[a,s]of r){let{wrapped:i}=s,n=this[a];i!==!0||this._$AL.has(a)||n===void 0||this.C(a,void 0,s,n)}}let e=!1,o=this._$AL;try{e=this.shouldUpdate(o),e?(this.willUpdate(o),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(o)):this._$EM()}catch(r){throw e=!1,this._$EM(),r}e&&this._$AE(o)}willUpdate(e){}_$AE(e){this._$EO?.forEach(o=>o.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&(this._$Eq=this._$Eq.forEach(o=>this._$ET(o,this[o]))),this._$EM()}updated(e){}firstUpdated(e){}};ee.elementStyles=[],ee.shadowRootOptions={mode:"open"},ee[fr("elementProperties")]=new Map,ee[fr("finalized")]=new Map,ep?.({ReactiveElement:ee}),(ge.reactiveElementVersions??(ge.reactiveElementVersions=[])).push("2.1.2");var dr=globalThis,tf=t=>t,Ca=dr.trustedTypes,ef=Ca?Ca.createPolicy("lit-html",{createHTML:t=>t}):void 0,js="$lit$",oe=`lit$${Math.random().toFixed(9).slice(2)}$`,Xs="?"+oe,op=`<${Xs}>`,$e=document,pr=()=>$e.createComment(""),mr=t=>t===null||typeof t!="object"&&typeof t!="function",Ys=Array.isArray,lf=t=>Ys(t)||typeof t?.[Symbol.iterator]=="function",Ks=`[ 	
\f\r]`,cr=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,of=/-->/g,rf=/>/g,Be=RegExp(`>|${Ks}(?:([^\\s"'>=/]+)(${Ks}*=${Ks}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),af=/'/g,sf=/"/g,ff=/^(?:script|style|textarea|title)$/i,Zs=t=>(e,...o)=>({_$litType$:t,strings:e,values:o}),W=Zs(1),uf=Zs(2),cf=Zs(3),Ht=Symbol.for("lit-noChange"),Z=Symbol.for("lit-nothing"),nf=new WeakMap,Fe=$e.createTreeWalker($e,129);function df(t,e){if(!Ys(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return ef!==void 0?ef.createHTML(e):e}var pf=(t,e)=>{let o=t.length-1,r=[],a,s=e===2?"<svg>":e===3?"<math>":"",i=cr;for(let n=0;n<o;n++){let l=t[n],f,c,u=-1,d=0;for(;d<l.length&&(i.lastIndex=d,c=i.exec(l),c!==null);)d=i.lastIndex,i===cr?c[1]==="!--"?i=of:c[1]!==void 0?i=rf:c[2]!==void 0?(ff.test(c[2])&&(a=RegExp("</"+c[2],"g")),i=Be):c[3]!==void 0&&(i=Be):i===Be?c[0]===">"?(i=a??cr,u=-1):c[1]===void 0?u=-2:(u=i.lastIndex-c[2].length,f=c[1],i=c[3]===void 0?Be:c[3]==='"'?sf:af):i===sf||i===af?i=Be:i===of||i===rf?i=cr:(i=Be,a=void 0);let m=i===Be&&t[n+1].startsWith("/>")?" ":"";s+=i===cr?l+op:u>=0?(r.push(f),l.slice(0,u)+js+l.slice(u)+oe+m):l+oe+(u===-2?n:m)}return[df(t,s+(t[o]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),r]},hr=class t{constructor({strings:e,_$litType$:o},r){let a;this.parts=[];let s=0,i=0,n=e.length-1,l=this.parts,[f,c]=pf(e,o);if(this.el=t.createElement(f,r),Fe.currentNode=this.el.content,o===2||o===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(a=Fe.nextNode())!==null&&l.length<n;){if(a.nodeType===1){if(a.hasAttributes())for(let u of a.getAttributeNames())if(u.endsWith(js)){let d=c[i++],m=a.getAttribute(u).split(oe),p=/([.?@])?(.*)/.exec(d);l.push({type:1,index:s,name:p[2],strings:m,ctor:p[1]==="."?Ta:p[1]==="?"?_a:p[1]==="@"?ka:Ie}),a.removeAttribute(u)}else u.startsWith(oe)&&(l.push({type:6,index:s}),a.removeAttribute(u));if(ff.test(a.tagName)){let u=a.textContent.split(oe),d=u.length-1;if(d>0){a.textContent=Ca?Ca.emptyScript:"";for(let m=0;m<d;m++)a.append(u[m],pr()),Fe.nextNode(),l.push({type:2,index:++s});a.append(u[d],pr())}}}else if(a.nodeType===8)if(a.data===Xs)l.push({type:2,index:s});else{let u=-1;for(;(u=a.data.indexOf(oe,u+1))!==-1;)l.push({type:7,index:s}),u+=oe.length-1}s++}}static createElement(e,o){let r=$e.createElement("template");return r.innerHTML=e,r}};function ze(t,e,o=t,r){if(e===Ht)return e;let a=r!==void 0?o._$Co?.[r]:o._$Cl,s=mr(e)?void 0:e._$litDirective$;return a?.constructor!==s&&(a?._$AO?.(!1),s===void 0?a=void 0:(a=new s(t),a._$AT(t,o,r)),r!==void 0?(o._$Co??(o._$Co=[]))[r]=a:o._$Cl=a),a!==void 0&&(e=ze(t,a._$AS(t,e.values),a,r)),e}var Aa=class{constructor(e,o){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=o}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:o},parts:r}=this._$AD,a=(e?.creationScope??$e).importNode(o,!0);Fe.currentNode=a;let s=Fe.nextNode(),i=0,n=0,l=r[0];for(;l!==void 0;){if(i===l.index){let f;l.type===2?f=new uo(s,s.nextSibling,this,e):l.type===1?f=new l.ctor(s,l.name,l.strings,this,e):l.type===6&&(f=new Ma(s,this,e)),this._$AV.push(f),l=r[++n]}i!==l?.index&&(s=Fe.nextNode(),i++)}return Fe.currentNode=$e,a}p(e){let o=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(e,r,o),o+=r.strings.length-2):r._$AI(e[o])),o++}},uo=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,o,r,a){this.type=2,this._$AH=Z,this._$AN=void 0,this._$AA=e,this._$AB=o,this._$AM=r,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,o=this._$AM;return o!==void 0&&e?.nodeType===11&&(e=o.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,o=this){e=ze(this,e,o),mr(e)?e===Z||e==null||e===""?(this._$AH!==Z&&this._$AR(),this._$AH=Z):e!==this._$AH&&e!==Ht&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):lf(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==Z&&mr(this._$AH)?this._$AA.nextSibling.data=e:this.T($e.createTextNode(e)),this._$AH=e}$(e){let{values:o,_$litType$:r}=e,a=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=hr.createElement(df(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===a)this._$AH.p(o);else{let s=new Aa(a,this),i=s.u(this.options);s.p(o),this.T(i),this._$AH=s}}_$AC(e){let o=nf.get(e.strings);return o===void 0&&nf.set(e.strings,o=new hr(e)),o}k(e){Ys(this._$AH)||(this._$AH=[],this._$AR());let o=this._$AH,r,a=0;for(let s of e)a===o.length?o.push(r=new t(this.O(pr()),this.O(pr()),this,this.options)):r=o[a],r._$AI(s),a++;a<o.length&&(this._$AR(r&&r._$AB.nextSibling,a),o.length=a)}_$AR(e=this._$AA.nextSibling,o){for(this._$AP?.(!1,!0,o);e!==this._$AB;){let r=tf(e).nextSibling;tf(e).remove(),e=r}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},Ie=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,o,r,a,s){this.type=1,this._$AH=Z,this._$AN=void 0,this.element=e,this.name=o,this._$AM=a,this.options=s,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=Z}_$AI(e,o=this,r,a){let s=this.strings,i=!1;if(s===void 0)e=ze(this,e,o,0),i=!mr(e)||e!==this._$AH&&e!==Ht,i&&(this._$AH=e);else{let n=e,l,f;for(e=s[0],l=0;l<s.length-1;l++)f=ze(this,n[r+l],o,l),f===Ht&&(f=this._$AH[l]),i||(i=!mr(f)||f!==this._$AH[l]),f===Z?e=Z:e!==Z&&(e+=(f??"")+s[l+1]),this._$AH[l]=f}i&&!a&&this.j(e)}j(e){e===Z?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Ta=class extends Ie{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===Z?void 0:e}},_a=class extends Ie{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==Z)}},ka=class extends Ie{constructor(e,o,r,a,s){super(e,o,r,a,s),this.type=5}_$AI(e,o=this){if((e=ze(this,e,o,0)??Z)===Ht)return;let r=this._$AH,a=e===Z&&r!==Z||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,s=e!==Z&&(r===Z||a);a&&this.element.removeEventListener(this.name,this,r),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Ma=class{constructor(e,o,r){this.element=e,this.type=6,this._$AN=void 0,this._$AM=o,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(e){ze(this,e)}},mf={M:js,P:oe,A:Xs,C:1,L:pf,R:Aa,D:lf,V:ze,I:uo,H:Ie,N:_a,U:ka,B:Ta,F:Ma},rp=dr.litHtmlPolyfillSupport;rp?.(hr,uo),(dr.litHtmlVersions??(dr.litHtmlVersions=[])).push("3.3.3");var hf=(t,e,o)=>{let r=o?.renderBefore??e,a=r._$litPart$;if(a===void 0){let s=o?.renderBefore??null;r._$litPart$=a=new uo(e.insertBefore(pr(),s),s,void 0,o??{})}return a._$AI(t),a};var xr=globalThis,be=class extends ee{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var o;let e=super.createRenderRoot();return(o=this.renderOptions).renderBefore??(o.renderBefore=e.firstChild),e}update(e){let o=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=hf(o,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Ht}};be._$litElement$=!0,be.finalized=!0,xr.litElementHydrateSupport?.({LitElement:be});var ap=xr.litElementPolyfillSupport;ap?.({LitElement:be});(xr.litElementVersions??(xr.litElementVersions=[])).push("4.2.2");var xf=Y`
  :host {
    --track-width: 2px;
    --track-color: rgb(128 128 128 / 25%);
    --indicator-color: var(--sl-color-primary-600);
    --speed: 2s;

    display: inline-flex;
    width: 1em;
    height: 1em;
    flex: none;
  }

  .spinner {
    flex: 1 1 auto;
    height: 100%;
    width: 100%;
  }

  .spinner__track,
  .spinner__indicator {
    fill: none;
    stroke-width: var(--track-width);
    r: calc(0.5em - var(--track-width) / 2);
    cx: 0.5em;
    cy: 0.5em;
    transform-origin: 50% 50%;
  }

  .spinner__track {
    stroke: var(--track-color);
    transform-origin: 0% 0%;
  }

  .spinner__indicator {
    stroke: var(--indicator-color);
    stroke-linecap: round;
    stroke-dasharray: 150% 75%;
    animation: spin var(--speed) linear infinite;
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
      stroke-dasharray: 0.05em, 3em;
    }

    50% {
      transform: rotate(450deg);
      stroke-dasharray: 1.375em, 1.375em;
    }

    100% {
      transform: rotate(1080deg);
      stroke-dasharray: 0.05em, 3em;
    }
  }
`;var Qs=new Set,co=new Map,re,Js="ltr",ti="en",gf=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(gf){let t=new MutationObserver(bf);Js=document.documentElement.dir||"ltr",ti=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function gr(...t){t.map(e=>{let o=e.$code.toLowerCase();co.has(o)?co.set(o,Object.assign(Object.assign({},co.get(o)),e)):co.set(o,e),re||(re=e)}),bf()}function bf(){gf&&(Js=document.documentElement.dir||"ltr",ti=document.documentElement.lang||navigator.language),[...Qs.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}var Pa=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){Qs.add(this.host)}hostDisconnected(){Qs.delete(this.host)}dir(){return`${this.host.dir||Js}`.toLowerCase()}lang(){let e=`${this.host.lang||ti}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return re?re.$code.toLowerCase():"en"}}getTranslationData(e){var o,r;let a;try{a=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let s=a.language.toLowerCase(),i=(r=(o=a.region)===null||o===void 0?void 0:o.toLowerCase())!==null&&r!==void 0?r:"",n=co.get(`${s}-${i}`),l=co.get(s);return{locale:a,language:s,region:i,primary:n,secondary:l}}exists(e,o){var r;let{primary:a,secondary:s}=this.getTranslationData((r=o.lang)!==null&&r!==void 0?r:this.lang());return o=Object.assign({includeFallback:!1},o),!!(a&&a[e]||s&&s[e]||o.includeFallback&&re&&re[e])}term(e,...o){let{primary:r,secondary:a}=this.getTranslationData(this.lang()),s;if(r&&r[e])s=r[e];else if(a&&a[e])s=a[e];else if(re&&re[e])s=re[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof s=="function"?s(...o):s}date(e,o){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),o).format(e)}number(e,o){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),o).format(e)}relativeTime(e,o,r){return new Intl.RelativeTimeFormat(this.lang(),r).format(e,o)}};var yf={$code:"en",$name:"English",$dir:"ltr",carousel:"Carousel",clearEntry:"Clear entry",close:"Close",copied:"Copied",copy:"Copy",currentValue:"Current value",error:"Error",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,hidePassword:"Hide password",loading:"Loading",nextSlide:"Next slide",numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,previousSlide:"Previous slide",progress:"Progress",remove:"Remove",resize:"Resize",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",selectAColorFromTheScreen:"Select a color from the screen",showPassword:"Show password",slideNum:t=>`Slide ${t}`,toggleColorFormat:"Toggle color format"};gr(yf);var vf=yf;var St=class extends Pa{};gr(vf);var it=Y`
  :host {
    box-sizing: border-box;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  [hidden] {
    display: none !important;
  }
`;var Cf=Object.defineProperty,sp=Object.defineProperties,ip=Object.getOwnPropertyDescriptor,np=Object.getOwnPropertyDescriptors,wf=Object.getOwnPropertySymbols,lp=Object.prototype.hasOwnProperty,fp=Object.prototype.propertyIsEnumerable;var Af=t=>{throw TypeError(t)},Sf=(t,e,o)=>e in t?Cf(t,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):t[e]=o,Mt=(t,e)=>{for(var o in e||(e={}))lp.call(e,o)&&Sf(t,o,e[o]);if(wf)for(var o of wf(e))fp.call(e,o)&&Sf(t,o,e[o]);return t},ye=(t,e)=>sp(t,np(e)),b=(t,e,o,r)=>{for(var a=r>1?void 0:r?ip(e,o):e,s=t.length-1,i;s>=0;s--)(i=t[s])&&(a=(r?i(e,o,a):i(a))||a);return r&&a&&Cf(e,o,a),a},Tf=(t,e,o)=>e.has(t)||Af("Cannot "+o),_f=(t,e,o)=>(Tf(t,e,"read from private field"),o?o.call(t):e.get(t)),kf=(t,e,o)=>e.has(t)?Af("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,o),Mf=(t,e,o,r)=>(Tf(t,e,"write to private field"),r?r.call(t,o):e.set(t,o),o);var up={attribute:!0,type:String,converter:ur,reflect:!1,hasChanged:Sa},cp=(t=up,e,o)=>{let{kind:r,metadata:a}=o,s=globalThis.litPropertyMetadata.get(a);if(s===void 0&&globalThis.litPropertyMetadata.set(a,s=new Map),r==="setter"&&((t=Object.create(t)).wrapped=!0),s.set(o.name,t),r==="accessor"){let{name:i}=o;return{set(n){let l=e.get.call(this);e.set.call(this,n),this.requestUpdate(i,l,t,!0,n)},init(n){return n!==void 0&&this.C(i,void 0,t,n),n}}}if(r==="setter"){let{name:i}=o;return function(n){let l=this[i];e.call(this,n),this.requestUpdate(i,l,t,!0,n)}}throw Error("Unsupported decorator location: "+r)};function w(t){return(e,o)=>typeof o=="object"?cp(t,e,o):((r,a,s)=>{let i=a.hasOwnProperty(s);return a.constructor.createProperty(s,r),i?Object.getOwnPropertyDescriptor(a,s):void 0})(t,e,o)}function nt(t){return w({...t,state:!0,attribute:!1})}var Ne=(t,e,o)=>(o.configurable=!0,o.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,o),o);function at(t,e){return(o,r,a)=>{let s=i=>i.renderRoot?.querySelector(t)??null;if(e){let{get:i,set:n}=typeof r=="object"?o:a??(()=>{let l=Symbol();return{get(){return this[l]},set(f){this[l]=f}}})();return Ne(o,r,{get(){let l=i.call(this);return l===void 0&&(l=s(this),(l!==null||this.hasUpdated)&&n.call(this,l)),l}})}return Ne(o,r,{get(){return s(this)}})}}var Ea,Q=class extends be{constructor(){super(),kf(this,Ea,!1),this.initialReflectedProperties=new Map,Object.entries(this.constructor.dependencies).forEach(([t,e])=>{this.constructor.define(t,e)})}emit(t,e){let o=new CustomEvent(t,Mt({bubbles:!0,cancelable:!1,composed:!0,detail:{}},e));return this.dispatchEvent(o),o}static define(t,e=this,o={}){let r=customElements.get(t);if(!r){try{customElements.define(t,e,o)}catch{customElements.define(t,class extends e{},o)}return}let a=" (unknown version)",s=a;"version"in e&&e.version&&(a=" v"+e.version),"version"in r&&r.version&&(s=" v"+r.version),!(a&&s&&a===s)&&console.warn(`Attempted to register <${t}>${a}, but <${t}>${s} has already been registered.`)}attributeChangedCallback(t,e,o){_f(this,Ea)||(this.constructor.elementProperties.forEach((r,a)=>{r.reflect&&this[a]!=null&&this.initialReflectedProperties.set(a,this[a])}),Mf(this,Ea,!0)),super.attributeChangedCallback(t,e,o)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,o)=>{t.has(o)&&this[o]==null&&(this[o]=e)})}};Ea=new WeakMap;Q.version="2.20.1";Q.dependencies={};b([w()],Q.prototype,"dir",2);b([w()],Q.prototype,"lang",2);var ei=class extends Q{constructor(){super(...arguments),this.localize=new St(this)}render(){return W`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term("loading")}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};ei.styles=[it,xf];var br=new WeakMap,yr=new WeakMap,vr=new WeakMap,oi=new WeakSet,Da=new WeakMap,Va=class{constructor(t,e){this.handleFormData=o=>{let r=this.options.disabled(this.host),a=this.options.name(this.host),s=this.options.value(this.host),i=this.host.tagName.toLowerCase()==="sl-button";this.host.isConnected&&!r&&!i&&typeof a=="string"&&a.length>0&&typeof s<"u"&&(Array.isArray(s)?s.forEach(n=>{o.formData.append(a,n.toString())}):o.formData.append(a,s.toString()))},this.handleFormSubmit=o=>{var r;let a=this.options.disabled(this.host),s=this.options.reportValidity;this.form&&!this.form.noValidate&&((r=br.get(this.form))==null||r.forEach(i=>{this.setUserInteracted(i,!0)})),this.form&&!this.form.noValidate&&!a&&!s(this.host)&&(o.preventDefault(),o.stopImmediatePropagation())},this.handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),Da.set(this.host,[])},this.handleInteraction=o=>{let r=Da.get(this.host);r.includes(o.type)||r.push(o.type),r.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)},this.checkFormValidity=()=>{if(this.form&&!this.form.noValidate){let o=this.form.querySelectorAll("*");for(let r of o)if(typeof r.checkValidity=="function"&&!r.checkValidity())return!1}return!0},this.reportFormValidity=()=>{if(this.form&&!this.form.noValidate){let o=this.form.querySelectorAll("*");for(let r of o)if(typeof r.reportValidity=="function"&&!r.reportValidity())return!1}return!0},(this.host=t).addController(this),this.options=Mt({form:o=>{let r=o.form;if(r){let s=o.getRootNode().querySelector(`#${r}`);if(s)return s}return o.closest("form")},name:o=>o.name,value:o=>o.value,defaultValue:o=>o.defaultValue,disabled:o=>{var r;return(r=o.disabled)!=null?r:!1},reportValidity:o=>typeof o.reportValidity=="function"?o.reportValidity():!0,checkValidity:o=>typeof o.checkValidity=="function"?o.checkValidity():!0,setValue:(o,r)=>o.value=r,assumeInteractionOn:["sl-input"]},e)}hostConnected(){let t=this.options.form(this.host);t&&this.attachForm(t),Da.set(this.host,[]),this.options.assumeInteractionOn.forEach(e=>{this.host.addEventListener(e,this.handleInteraction)})}hostDisconnected(){this.detachForm(),Da.delete(this.host),this.options.assumeInteractionOn.forEach(t=>{this.host.removeEventListener(t,this.handleInteraction)})}hostUpdated(){let t=this.options.form(this.host);t||this.detachForm(),t&&this.form!==t&&(this.detachForm(),this.attachForm(t)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(t){t?(this.form=t,br.has(this.form)?br.get(this.form).add(this.host):br.set(this.form,new Set([this.host])),this.form.addEventListener("formdata",this.handleFormData),this.form.addEventListener("submit",this.handleFormSubmit),this.form.addEventListener("reset",this.handleFormReset),yr.has(this.form)||(yr.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),vr.has(this.form)||(vr.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;let t=br.get(this.form);t&&(t.delete(this.host),t.size<=0&&(this.form.removeEventListener("formdata",this.handleFormData),this.form.removeEventListener("submit",this.handleFormSubmit),this.form.removeEventListener("reset",this.handleFormReset),yr.has(this.form)&&(this.form.reportValidity=yr.get(this.form),yr.delete(this.form)),vr.has(this.form)&&(this.form.checkValidity=vr.get(this.form),vr.delete(this.form)),this.form=void 0))}setUserInteracted(t,e){e?oi.add(t):oi.delete(t),t.requestUpdate()}doAction(t,e){if(this.form){let o=document.createElement("button");o.type=t,o.style.position="absolute",o.style.width="0",o.style.height="0",o.style.clipPath="inset(50%)",o.style.overflow="hidden",o.style.whiteSpace="nowrap",e&&(o.name=e.name,o.value=e.value,["formaction","formenctype","formmethod","formnovalidate","formtarget"].forEach(r=>{e.hasAttribute(r)&&o.setAttribute(r,e.getAttribute(r))})),this.form.append(o),o.click(),o.remove()}}getForm(){var t;return(t=this.form)!=null?t:null}reset(t){this.doAction("reset",t)}submit(t){this.doAction("submit",t)}setValidity(t){let e=this.host,o=!!oi.has(e),r=!!e.required;e.toggleAttribute("data-required",r),e.toggleAttribute("data-optional",!r),e.toggleAttribute("data-invalid",!t),e.toggleAttribute("data-valid",t),e.toggleAttribute("data-user-invalid",!t&&o),e.toggleAttribute("data-user-valid",t&&o)}updateValidity(){let t=this.host;this.setValidity(t.validity.valid)}emitInvalidEvent(t){let e=new CustomEvent("sl-invalid",{bubbles:!1,composed:!1,cancelable:!0,detail:{}});t||e.preventDefault(),this.host.dispatchEvent(e)||t?.preventDefault()}},La=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1}),R2=Object.freeze(ye(Mt({},La),{valid:!1,valueMissing:!0})),B2=Object.freeze(ye(Mt({},La),{valid:!1,customError:!0}));var Pf=Y`
  :host {
    display: inline-block;
    position: relative;
    width: auto;
    cursor: pointer;
  }

  .button {
    display: inline-flex;
    align-items: stretch;
    justify-content: center;
    width: 100%;
    border-style: solid;
    border-width: var(--sl-input-border-width);
    font-family: var(--sl-input-font-family);
    font-weight: var(--sl-font-weight-semibold);
    text-decoration: none;
    user-select: none;
    -webkit-user-select: none;
    white-space: nowrap;
    vertical-align: middle;
    padding: 0;
    transition:
      var(--sl-transition-x-fast) background-color,
      var(--sl-transition-x-fast) color,
      var(--sl-transition-x-fast) border,
      var(--sl-transition-x-fast) box-shadow;
    cursor: inherit;
  }

  .button::-moz-focus-inner {
    border: 0;
  }

  .button:focus {
    outline: none;
  }

  .button:focus-visible {
    outline: var(--sl-focus-ring);
    outline-offset: var(--sl-focus-ring-offset);
  }

  .button--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* When disabled, prevent mouse events from bubbling up from children */
  .button--disabled * {
    pointer-events: none;
  }

  .button__prefix,
  .button__suffix {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    pointer-events: none;
  }

  .button__label {
    display: inline-block;
  }

  .button__label::slotted(sl-icon) {
    vertical-align: -2px;
  }

  /*
   * Standard buttons
   */

  /* Default */
  .button--standard.button--default {
    background-color: var(--sl-color-neutral-0);
    border-color: var(--sl-input-border-color);
    color: var(--sl-color-neutral-700);
  }

  .button--standard.button--default:hover:not(.button--disabled) {
    background-color: var(--sl-color-primary-50);
    border-color: var(--sl-color-primary-300);
    color: var(--sl-color-primary-700);
  }

  .button--standard.button--default:active:not(.button--disabled) {
    background-color: var(--sl-color-primary-100);
    border-color: var(--sl-color-primary-400);
    color: var(--sl-color-primary-700);
  }

  /* Primary */
  .button--standard.button--primary {
    background-color: var(--sl-color-primary-600);
    border-color: var(--sl-color-primary-600);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--primary:hover:not(.button--disabled) {
    background-color: var(--sl-color-primary-500);
    border-color: var(--sl-color-primary-500);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--primary:active:not(.button--disabled) {
    background-color: var(--sl-color-primary-600);
    border-color: var(--sl-color-primary-600);
    color: var(--sl-color-neutral-0);
  }

  /* Success */
  .button--standard.button--success {
    background-color: var(--sl-color-success-600);
    border-color: var(--sl-color-success-600);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--success:hover:not(.button--disabled) {
    background-color: var(--sl-color-success-500);
    border-color: var(--sl-color-success-500);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--success:active:not(.button--disabled) {
    background-color: var(--sl-color-success-600);
    border-color: var(--sl-color-success-600);
    color: var(--sl-color-neutral-0);
  }

  /* Neutral */
  .button--standard.button--neutral {
    background-color: var(--sl-color-neutral-600);
    border-color: var(--sl-color-neutral-600);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--neutral:hover:not(.button--disabled) {
    background-color: var(--sl-color-neutral-500);
    border-color: var(--sl-color-neutral-500);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--neutral:active:not(.button--disabled) {
    background-color: var(--sl-color-neutral-600);
    border-color: var(--sl-color-neutral-600);
    color: var(--sl-color-neutral-0);
  }

  /* Warning */
  .button--standard.button--warning {
    background-color: var(--sl-color-warning-600);
    border-color: var(--sl-color-warning-600);
    color: var(--sl-color-neutral-0);
  }
  .button--standard.button--warning:hover:not(.button--disabled) {
    background-color: var(--sl-color-warning-500);
    border-color: var(--sl-color-warning-500);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--warning:active:not(.button--disabled) {
    background-color: var(--sl-color-warning-600);
    border-color: var(--sl-color-warning-600);
    color: var(--sl-color-neutral-0);
  }

  /* Danger */
  .button--standard.button--danger {
    background-color: var(--sl-color-danger-600);
    border-color: var(--sl-color-danger-600);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--danger:hover:not(.button--disabled) {
    background-color: var(--sl-color-danger-500);
    border-color: var(--sl-color-danger-500);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--danger:active:not(.button--disabled) {
    background-color: var(--sl-color-danger-600);
    border-color: var(--sl-color-danger-600);
    color: var(--sl-color-neutral-0);
  }

  /*
   * Outline buttons
   */

  .button--outline {
    background: none;
    border: solid 1px;
  }

  /* Default */
  .button--outline.button--default {
    border-color: var(--sl-input-border-color);
    color: var(--sl-color-neutral-700);
  }

  .button--outline.button--default:hover:not(.button--disabled),
  .button--outline.button--default.button--checked:not(.button--disabled) {
    border-color: var(--sl-color-primary-600);
    background-color: var(--sl-color-primary-600);
    color: var(--sl-color-neutral-0);
  }

  .button--outline.button--default:active:not(.button--disabled) {
    border-color: var(--sl-color-primary-700);
    background-color: var(--sl-color-primary-700);
    color: var(--sl-color-neutral-0);
  }

  /* Primary */
  .button--outline.button--primary {
    border-color: var(--sl-color-primary-600);
    color: var(--sl-color-primary-600);
  }

  .button--outline.button--primary:hover:not(.button--disabled),
  .button--outline.button--primary.button--checked:not(.button--disabled) {
    background-color: var(--sl-color-primary-600);
    color: var(--sl-color-neutral-0);
  }

  .button--outline.button--primary:active:not(.button--disabled) {
    border-color: var(--sl-color-primary-700);
    background-color: var(--sl-color-primary-700);
    color: var(--sl-color-neutral-0);
  }

  /* Success */
  .button--outline.button--success {
    border-color: var(--sl-color-success-600);
    color: var(--sl-color-success-600);
  }

  .button--outline.button--success:hover:not(.button--disabled),
  .button--outline.button--success.button--checked:not(.button--disabled) {
    background-color: var(--sl-color-success-600);
    color: var(--sl-color-neutral-0);
  }

  .button--outline.button--success:active:not(.button--disabled) {
    border-color: var(--sl-color-success-700);
    background-color: var(--sl-color-success-700);
    color: var(--sl-color-neutral-0);
  }

  /* Neutral */
  .button--outline.button--neutral {
    border-color: var(--sl-color-neutral-600);
    color: var(--sl-color-neutral-600);
  }

  .button--outline.button--neutral:hover:not(.button--disabled),
  .button--outline.button--neutral.button--checked:not(.button--disabled) {
    background-color: var(--sl-color-neutral-600);
    color: var(--sl-color-neutral-0);
  }

  .button--outline.button--neutral:active:not(.button--disabled) {
    border-color: var(--sl-color-neutral-700);
    background-color: var(--sl-color-neutral-700);
    color: var(--sl-color-neutral-0);
  }

  /* Warning */
  .button--outline.button--warning {
    border-color: var(--sl-color-warning-600);
    color: var(--sl-color-warning-600);
  }

  .button--outline.button--warning:hover:not(.button--disabled),
  .button--outline.button--warning.button--checked:not(.button--disabled) {
    background-color: var(--sl-color-warning-600);
    color: var(--sl-color-neutral-0);
  }

  .button--outline.button--warning:active:not(.button--disabled) {
    border-color: var(--sl-color-warning-700);
    background-color: var(--sl-color-warning-700);
    color: var(--sl-color-neutral-0);
  }

  /* Danger */
  .button--outline.button--danger {
    border-color: var(--sl-color-danger-600);
    color: var(--sl-color-danger-600);
  }

  .button--outline.button--danger:hover:not(.button--disabled),
  .button--outline.button--danger.button--checked:not(.button--disabled) {
    background-color: var(--sl-color-danger-600);
    color: var(--sl-color-neutral-0);
  }

  .button--outline.button--danger:active:not(.button--disabled) {
    border-color: var(--sl-color-danger-700);
    background-color: var(--sl-color-danger-700);
    color: var(--sl-color-neutral-0);
  }

  @media (forced-colors: active) {
    .button.button--outline.button--checked:not(.button--disabled) {
      outline: solid 2px transparent;
    }
  }

  /*
   * Text buttons
   */

  .button--text {
    background-color: transparent;
    border-color: transparent;
    color: var(--sl-color-primary-600);
  }

  .button--text:hover:not(.button--disabled) {
    background-color: transparent;
    border-color: transparent;
    color: var(--sl-color-primary-500);
  }

  .button--text:focus-visible:not(.button--disabled) {
    background-color: transparent;
    border-color: transparent;
    color: var(--sl-color-primary-500);
  }

  .button--text:active:not(.button--disabled) {
    background-color: transparent;
    border-color: transparent;
    color: var(--sl-color-primary-700);
  }

  /*
   * Size modifiers
   */

  .button--small {
    height: auto;
    min-height: var(--sl-input-height-small);
    font-size: var(--sl-button-font-size-small);
    line-height: calc(var(--sl-input-height-small) - var(--sl-input-border-width) * 2);
    border-radius: var(--sl-input-border-radius-small);
  }

  .button--medium {
    height: auto;
    min-height: var(--sl-input-height-medium);
    font-size: var(--sl-button-font-size-medium);
    line-height: calc(var(--sl-input-height-medium) - var(--sl-input-border-width) * 2);
    border-radius: var(--sl-input-border-radius-medium);
  }

  .button--large {
    height: auto;
    min-height: var(--sl-input-height-large);
    font-size: var(--sl-button-font-size-large);
    line-height: calc(var(--sl-input-height-large) - var(--sl-input-border-width) * 2);
    border-radius: var(--sl-input-border-radius-large);
  }

  /*
   * Pill modifier
   */

  .button--pill.button--small {
    border-radius: var(--sl-input-height-small);
  }

  .button--pill.button--medium {
    border-radius: var(--sl-input-height-medium);
  }

  .button--pill.button--large {
    border-radius: var(--sl-input-height-large);
  }

  /*
   * Circle modifier
   */

  .button--circle {
    padding-left: 0;
    padding-right: 0;
  }

  .button--circle.button--small {
    width: var(--sl-input-height-small);
    border-radius: 50%;
  }

  .button--circle.button--medium {
    width: var(--sl-input-height-medium);
    border-radius: 50%;
  }

  .button--circle.button--large {
    width: var(--sl-input-height-large);
    border-radius: 50%;
  }

  .button--circle .button__prefix,
  .button--circle .button__suffix,
  .button--circle .button__caret {
    display: none;
  }

  /*
   * Caret modifier
   */

  .button--caret .button__suffix {
    display: none;
  }

  .button--caret .button__caret {
    height: auto;
  }

  /*
   * Loading modifier
   */

  .button--loading {
    position: relative;
    cursor: wait;
  }

  .button--loading .button__prefix,
  .button--loading .button__label,
  .button--loading .button__suffix,
  .button--loading .button__caret {
    visibility: hidden;
  }

  .button--loading sl-spinner {
    --indicator-color: currentColor;
    position: absolute;
    font-size: 1em;
    height: 1em;
    width: 1em;
    top: calc(50% - 0.5em);
    left: calc(50% - 0.5em);
  }

  /*
   * Badges
   */

  .button ::slotted(sl-badge) {
    position: absolute;
    top: 0;
    right: 0;
    translate: 50% -50%;
    pointer-events: none;
  }

  .button--rtl ::slotted(sl-badge) {
    right: auto;
    left: 0;
    translate: -50% -50%;
  }

  /*
   * Button spacing
   */

  .button--has-label.button--small .button__label {
    padding: 0 var(--sl-spacing-small);
  }

  .button--has-label.button--medium .button__label {
    padding: 0 var(--sl-spacing-medium);
  }

  .button--has-label.button--large .button__label {
    padding: 0 var(--sl-spacing-large);
  }

  .button--has-prefix.button--small {
    padding-inline-start: var(--sl-spacing-x-small);
  }

  .button--has-prefix.button--small .button__label {
    padding-inline-start: var(--sl-spacing-x-small);
  }

  .button--has-prefix.button--medium {
    padding-inline-start: var(--sl-spacing-small);
  }

  .button--has-prefix.button--medium .button__label {
    padding-inline-start: var(--sl-spacing-small);
  }

  .button--has-prefix.button--large {
    padding-inline-start: var(--sl-spacing-small);
  }

  .button--has-prefix.button--large .button__label {
    padding-inline-start: var(--sl-spacing-small);
  }

  .button--has-suffix.button--small,
  .button--caret.button--small {
    padding-inline-end: var(--sl-spacing-x-small);
  }

  .button--has-suffix.button--small .button__label,
  .button--caret.button--small .button__label {
    padding-inline-end: var(--sl-spacing-x-small);
  }

  .button--has-suffix.button--medium,
  .button--caret.button--medium {
    padding-inline-end: var(--sl-spacing-small);
  }

  .button--has-suffix.button--medium .button__label,
  .button--caret.button--medium .button__label {
    padding-inline-end: var(--sl-spacing-small);
  }

  .button--has-suffix.button--large,
  .button--caret.button--large {
    padding-inline-end: var(--sl-spacing-small);
  }

  .button--has-suffix.button--large .button__label,
  .button--caret.button--large .button__label {
    padding-inline-end: var(--sl-spacing-small);
  }

  /*
   * Button groups support a variety of button types (e.g. buttons with tooltips, buttons as dropdown triggers, etc.).
   * This means buttons aren't always direct descendants of the button group, thus we can't target them with the
   * ::slotted selector. To work around this, the button group component does some magic to add these special classes to
   * buttons and we style them here instead.
   */

  :host([data-sl-button-group__button--first]:not([data-sl-button-group__button--last])) .button {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }

  :host([data-sl-button-group__button--inner]) .button {
    border-radius: 0;
  }

  :host([data-sl-button-group__button--last]:not([data-sl-button-group__button--first])) .button {
    border-start-start-radius: 0;
    border-end-start-radius: 0;
  }

  /* All except the first */
  :host([data-sl-button-group__button]:not([data-sl-button-group__button--first])) {
    margin-inline-start: calc(-1 * var(--sl-input-border-width));
  }

  /* Add a visual separator between solid buttons */
  :host(
      [data-sl-button-group__button]:not(
          [data-sl-button-group__button--first],
          [data-sl-button-group__button--radio],
          [variant='default']
        ):not(:hover)
    )
    .button:after {
    content: '';
    position: absolute;
    top: 0;
    inset-inline-start: 0;
    bottom: 0;
    border-left: solid 1px rgb(128 128 128 / 33%);
    mix-blend-mode: multiply;
  }

  /* Bump hovered, focused, and checked buttons up so their focus ring isn't clipped */
  :host([data-sl-button-group__button--hover]) {
    z-index: 1;
  }

  /* Focus and checked are always on top */
  :host([data-sl-button-group__button--focus]),
  :host([data-sl-button-group__button][checked]) {
    z-index: 2;
  }
`;var Oa=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=o=>{let r=o.target;(this.slotNames.includes("[default]")&&!r.name||r.name&&this.slotNames.includes(r.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return[...this.host.childNodes].some(t=>{if(t.nodeType===t.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===t.ELEMENT_NODE){let e=t;if(e.tagName.toLowerCase()==="sl-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1})}hasNamedSlot(t){return this.host.querySelector(`:scope > [slot="${t}"]`)!==null}test(t){return t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){this.host.shadowRoot.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener("slotchange",this.handleSlotChange)}};var ri="";function Ef(t){ri=t}function Df(t=""){if(!ri){let e=[...document.getElementsByTagName("script")],o=e.find(r=>r.hasAttribute("data-shoelace"));if(o)Ef(o.getAttribute("data-shoelace"));else{let r=e.find(s=>/shoelace(\.min)?\.js($|\?)/.test(s.src)||/shoelace-autoloader(\.min)?\.js($|\?)/.test(s.src)),a="";r&&(a=r.getAttribute("src")),Ef(a.split("/").slice(0,-1).join("/"))}}return ri.replace(/\/$/,"")+(t?`/${t.replace(/^\//,"")}`:"")}var dp={name:"default",resolver:t=>Df(`assets/icons/${t}.svg`)},Vf=dp;var Lf={caret:`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="6 9 12 15 18 9"></polyline>
    </svg>
  `,check:`
    <svg part="checked-icon" class="checkbox__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round">
        <g stroke="currentColor">
          <g transform="translate(3.428571, 3.428571)">
            <path d="M0,5.71428571 L3.42857143,9.14285714"></path>
            <path d="M9.14285714,0 L3.42857143,9.14285714"></path>
          </g>
        </g>
      </g>
    </svg>
  `,"chevron-down":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-down" viewBox="0 0 16 16">
      <path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"/>
    </svg>
  `,"chevron-left":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-left" viewBox="0 0 16 16">
      <path fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
    </svg>
  `,"chevron-right":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-right" viewBox="0 0 16 16">
      <path fill-rule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
    </svg>
  `,copy:`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-copy" viewBox="0 0 16 16">
      <path fill-rule="evenodd" d="M4 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V2Zm2-1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H6ZM2 5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-1h1v1a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1v1H2Z"/>
    </svg>
  `,eye:`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-eye" viewBox="0 0 16 16">
      <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/>
      <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/>
    </svg>
  `,"eye-slash":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-eye-slash" viewBox="0 0 16 16">
      <path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7.028 7.028 0 0 0-2.79.588l.77.771A5.944 5.944 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.134 13.134 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755-.165.165-.337.328-.517.486l.708.709z"/>
      <path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829l.822.822zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829z"/>
      <path d="M3.35 5.47c-.18.16-.353.322-.518.487A13.134 13.134 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7.029 7.029 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12-.708.708z"/>
    </svg>
  `,eyedropper:`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-eyedropper" viewBox="0 0 16 16">
      <path d="M13.354.646a1.207 1.207 0 0 0-1.708 0L8.5 3.793l-.646-.647a.5.5 0 1 0-.708.708L8.293 5l-7.147 7.146A.5.5 0 0 0 1 12.5v1.793l-.854.853a.5.5 0 1 0 .708.707L1.707 15H3.5a.5.5 0 0 0 .354-.146L11 7.707l1.146 1.147a.5.5 0 0 0 .708-.708l-.647-.646 3.147-3.146a1.207 1.207 0 0 0 0-1.708l-2-2zM2 12.707l7-7L10.293 7l-7 7H2v-1.293z"></path>
    </svg>
  `,"grip-vertical":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-grip-vertical" viewBox="0 0 16 16">
      <path d="M7 2a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zM7 5a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zM7 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm-3 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm-3 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"></path>
    </svg>
  `,indeterminate:`
    <svg part="indeterminate-icon" class="checkbox__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round">
        <g stroke="currentColor" stroke-width="2">
          <g transform="translate(2.285714, 6.857143)">
            <path d="M10.2857143,1.14285714 L1.14285714,1.14285714"></path>
          </g>
        </g>
      </g>
    </svg>
  `,"person-fill":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-person-fill" viewBox="0 0 16 16">
      <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H3zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>
    </svg>
  `,"play-fill":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-play-fill" viewBox="0 0 16 16">
      <path d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393z"></path>
    </svg>
  `,"pause-fill":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pause-fill" viewBox="0 0 16 16">
      <path d="M5.5 3.5A1.5 1.5 0 0 1 7 5v6a1.5 1.5 0 0 1-3 0V5a1.5 1.5 0 0 1 1.5-1.5zm5 0A1.5 1.5 0 0 1 12 5v6a1.5 1.5 0 0 1-3 0V5a1.5 1.5 0 0 1 1.5-1.5z"></path>
    </svg>
  `,radio:`
    <svg part="checked-icon" class="radio__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g fill="currentColor">
          <circle cx="8" cy="8" r="3.42857143"></circle>
        </g>
      </g>
    </svg>
  `,"star-fill":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
    </svg>
  `,"x-lg":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-x-lg" viewBox="0 0 16 16">
      <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z"/>
    </svg>
  `,"x-circle-fill":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-x-circle-fill" viewBox="0 0 16 16">
      <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM5.354 4.646a.5.5 0 1 0-.708.708L7.293 8l-2.647 2.646a.5.5 0 0 0 .708.708L8 8.707l2.646 2.647a.5.5 0 0 0 .708-.708L8.707 8l2.647-2.646a.5.5 0 0 0-.708-.708L8 7.293 5.354 4.646z"></path>
    </svg>
  `},pp={name:"system",resolver:t=>t in Lf?`data:image/svg+xml,${encodeURIComponent(Lf[t])}`:""},Of=pp;var mp=[Vf,Of],ai=[];function Rf(t){ai.push(t)}function Bf(t){ai=ai.filter(e=>e!==t)}function si(t){return mp.find(e=>e.name===t)}var Ff=Y`
  :host {
    display: inline-block;
    width: 1em;
    height: 1em;
    box-sizing: content-box !important;
  }

  svg {
    display: block;
    height: 100%;
    width: 100%;
  }
`;function ut(t,e){let o=Mt({waitUntilFirstUpdate:!1},e);return(r,a)=>{let{update:s}=r,i=Array.isArray(t)?t:[t];r.update=function(n){i.forEach(l=>{let f=l;if(n.has(f)){let c=n.get(f),u=this[f];c!==u&&(!o.waitUntilFirstUpdate||this.hasUpdated)&&this[a](c,u)}}),s.call(this,n)}}}var{I:eC}=mf;var $f=(t,e)=>e===void 0?t?._$litType$!==void 0:t?._$litType$===e;var wr=Symbol(),Ra=Symbol(),ii,ni=new Map,pt=class extends Q{constructor(){super(...arguments),this.initialRender=!1,this.svg=null,this.label="",this.library="default"}async resolveIcon(t,e){var o;let r;if(e?.spriteSheet)return this.svg=W`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,this.svg;try{if(r=await fetch(t,{mode:"cors"}),!r.ok)return r.status===410?wr:Ra}catch{return Ra}try{let a=document.createElement("div");a.innerHTML=await r.text();let s=a.firstElementChild;if(((o=s?.tagName)==null?void 0:o.toLowerCase())!=="svg")return wr;ii||(ii=new DOMParser);let n=ii.parseFromString(s.outerHTML,"text/html").body.querySelector("svg");return n?(n.part.add("svg"),document.adoptNode(n)):wr}catch{return wr}}connectedCallback(){super.connectedCallback(),Rf(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Bf(this)}getIconSource(){let t=si(this.library);return this.name&&t?{url:t.resolver(this.name),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){var t;let{url:e,fromLibrary:o}=this.getIconSource(),r=o?si(this.library):void 0;if(!e){this.svg=null;return}let a=ni.get(e);if(a||(a=this.resolveIcon(e,r),ni.set(e,a)),!this.initialRender)return;let s=await a;if(s===Ra&&ni.delete(e),e===this.getIconSource().url){if($f(s)){if(this.svg=s,r){await this.updateComplete;let i=this.shadowRoot.querySelector("[part='svg']");typeof r.mutator=="function"&&i&&r.mutator(i)}return}switch(s){case Ra:case wr:this.svg=null,this.emit("sl-error");break;default:this.svg=s.cloneNode(!0),(t=r?.mutator)==null||t.call(r,this.svg),this.emit("sl-load")}}}render(){return this.svg}};pt.styles=[it,Ff];b([nt()],pt.prototype,"svg",2);b([w({reflect:!0})],pt.prototype,"name",2);b([w()],pt.prototype,"src",2);b([w()],pt.prototype,"label",2);b([w({reflect:!0})],pt.prototype,"library",2);b([ut("label")],pt.prototype,"handleLabelChange",1);b([ut(["name","src","library"])],pt.prototype,"setIcon",1);var Ba={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Fa=t=>(...e)=>({_$litDirective$:t,values:e}),po=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,o,r){this._$Ct=e,this._$AM=o,this._$Ci=r}_$AS(e,o){return this.update(e,o)}update(e,o){return this.render(...o)}};var mt=Fa(class extends po{constructor(t){if(super(t),t.type!==Ba.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(r=>r!=="")));for(let r in e)e[r]&&!this.nt?.has(r)&&this.st.add(r);return this.render(e)}let o=t.element.classList;for(let r of this.st)r in e||(o.remove(r),this.st.delete(r));for(let r in e){let a=!!e[r];a===this.st.has(r)||this.nt?.has(r)||(a?(o.add(r),this.st.add(r)):(o.remove(r),this.st.delete(r)))}return Ht}});var If=Symbol.for(""),hp=t=>{if(t?.r===If)return t?._$litStatic$};var mo=(t,...e)=>({_$litStatic$:e.reduce((o,r,a)=>o+(s=>{if(s._$litStatic$!==void 0)return s._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${s}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(r)+t[a+1],t[0]),r:If}),zf=new Map,li=t=>(e,...o)=>{let r=o.length,a,s,i=[],n=[],l,f=0,c=!1;for(;f<r;){for(l=e[f];f<r&&(s=o[f],(a=hp(s))!==void 0);)l+=a+e[++f],c=!0;f!==r&&n.push(s),i.push(l),f++}if(f===r&&i.push(e[r]),c){let u=i.join("$$lit$$");(e=zf.get(u))===void 0&&(i.raw=i,zf.set(u,e=i)),o=n}return t(e,...o)},ho=li(W),AC=li(uf),TC=li(cf);var tt=t=>t??Z;var $=class extends Q{constructor(){super(...arguments),this.formControlController=new Va(this,{assumeInteractionOn:["click"]}),this.hasSlotController=new Oa(this,"[default]","prefix","suffix"),this.localize=new St(this),this.hasFocus=!1,this.invalid=!1,this.title="",this.variant="default",this.size="medium",this.caret=!1,this.disabled=!1,this.loading=!1,this.outline=!1,this.pill=!1,this.circle=!1,this.type="button",this.name="",this.value="",this.href="",this.rel="noreferrer noopener"}get validity(){return this.isButton()?this.button.validity:La}get validationMessage(){return this.isButton()?this.button.validationMessage:""}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleClick(){this.type==="submit"&&this.formControlController.submit(this),this.type==="reset"&&this.formControlController.reset(this)}handleInvalid(t){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(t)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.isButton()&&this.formControlController.setValidity(this.disabled)}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}checkValidity(){return this.isButton()?this.button.checkValidity():!0}getForm(){return this.formControlController.getForm()}reportValidity(){return this.isButton()?this.button.reportValidity():!0}setCustomValidity(t){this.isButton()&&(this.button.setCustomValidity(t),this.formControlController.updateValidity())}render(){let t=this.isLink(),e=t?mo`a`:mo`button`;return ho`
      <${e}
        part="base"
        class=${mt({button:!0,"button--default":this.variant==="default","button--primary":this.variant==="primary","button--success":this.variant==="success","button--neutral":this.variant==="neutral","button--warning":this.variant==="warning","button--danger":this.variant==="danger","button--text":this.variant==="text","button--small":this.size==="small","button--medium":this.size==="medium","button--large":this.size==="large","button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--rtl":this.localize.dir()==="rtl","button--has-label":this.hasSlotController.test("[default]"),"button--has-prefix":this.hasSlotController.test("prefix"),"button--has-suffix":this.hasSlotController.test("suffix")})}
        ?disabled=${tt(t?void 0:this.disabled)}
        type=${tt(t?void 0:this.type)}
        title=${this.title}
        name=${tt(t?void 0:this.name)}
        value=${tt(t?void 0:this.value)}
        href=${tt(t&&!this.disabled?this.href:void 0)}
        target=${tt(t?this.target:void 0)}
        download=${tt(t?this.download:void 0)}
        rel=${tt(t?this.rel:void 0)}
        role=${tt(t?void 0:"button")}
        aria-disabled=${this.disabled?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="prefix" part="prefix" class="button__prefix"></slot>
        <slot part="label" class="button__label"></slot>
        <slot name="suffix" part="suffix" class="button__suffix"></slot>
        ${this.caret?ho` <sl-icon part="caret" class="button__caret" library="system" name="caret"></sl-icon> `:""}
        ${this.loading?ho`<sl-spinner part="spinner"></sl-spinner>`:""}
      </${e}>
    `}};$.styles=[it,Pf];$.dependencies={"sl-icon":pt,"sl-spinner":ei};b([at(".button")],$.prototype,"button",2);b([nt()],$.prototype,"hasFocus",2);b([nt()],$.prototype,"invalid",2);b([w()],$.prototype,"title",2);b([w({reflect:!0})],$.prototype,"variant",2);b([w({reflect:!0})],$.prototype,"size",2);b([w({type:Boolean,reflect:!0})],$.prototype,"caret",2);b([w({type:Boolean,reflect:!0})],$.prototype,"disabled",2);b([w({type:Boolean,reflect:!0})],$.prototype,"loading",2);b([w({type:Boolean,reflect:!0})],$.prototype,"outline",2);b([w({type:Boolean,reflect:!0})],$.prototype,"pill",2);b([w({type:Boolean,reflect:!0})],$.prototype,"circle",2);b([w()],$.prototype,"type",2);b([w()],$.prototype,"name",2);b([w()],$.prototype,"value",2);b([w()],$.prototype,"href",2);b([w()],$.prototype,"target",2);b([w()],$.prototype,"rel",2);b([w()],$.prototype,"download",2);b([w()],$.prototype,"form",2);b([w({attribute:"formaction"})],$.prototype,"formAction",2);b([w({attribute:"formenctype"})],$.prototype,"formEnctype",2);b([w({attribute:"formmethod"})],$.prototype,"formMethod",2);b([w({attribute:"formnovalidate",type:Boolean})],$.prototype,"formNoValidate",2);b([w({attribute:"formtarget"})],$.prototype,"formTarget",2);b([ut("disabled",{waitUntilFirstUpdate:!0})],$.prototype,"handleDisabledChange",1);$.define("sl-button");var Nf=Y`
  :host {
    display: inline-block;
  }

  .tag {
    display: flex;
    align-items: center;
    border: solid 1px;
    line-height: 1;
    white-space: nowrap;
    user-select: none;
    -webkit-user-select: none;
  }

  .tag__remove::part(base) {
    color: inherit;
    padding: 0;
  }

  /*
   * Variant modifiers
   */

  .tag--primary {
    background-color: var(--sl-color-primary-50);
    border-color: var(--sl-color-primary-200);
    color: var(--sl-color-primary-800);
  }

  .tag--primary:active > sl-icon-button {
    color: var(--sl-color-primary-600);
  }

  .tag--success {
    background-color: var(--sl-color-success-50);
    border-color: var(--sl-color-success-200);
    color: var(--sl-color-success-800);
  }

  .tag--success:active > sl-icon-button {
    color: var(--sl-color-success-600);
  }

  .tag--neutral {
    background-color: var(--sl-color-neutral-50);
    border-color: var(--sl-color-neutral-200);
    color: var(--sl-color-neutral-800);
  }

  .tag--neutral:active > sl-icon-button {
    color: var(--sl-color-neutral-600);
  }

  .tag--warning {
    background-color: var(--sl-color-warning-50);
    border-color: var(--sl-color-warning-200);
    color: var(--sl-color-warning-800);
  }

  .tag--warning:active > sl-icon-button {
    color: var(--sl-color-warning-600);
  }

  .tag--danger {
    background-color: var(--sl-color-danger-50);
    border-color: var(--sl-color-danger-200);
    color: var(--sl-color-danger-800);
  }

  .tag--danger:active > sl-icon-button {
    color: var(--sl-color-danger-600);
  }

  /*
   * Size modifiers
   */

  .tag--small {
    font-size: var(--sl-button-font-size-small);
    height: calc(var(--sl-input-height-small) * 0.8);
    line-height: calc(var(--sl-input-height-small) - var(--sl-input-border-width) * 2);
    border-radius: var(--sl-input-border-radius-small);
    padding: 0 var(--sl-spacing-x-small);
  }

  .tag--medium {
    font-size: var(--sl-button-font-size-medium);
    height: calc(var(--sl-input-height-medium) * 0.8);
    line-height: calc(var(--sl-input-height-medium) - var(--sl-input-border-width) * 2);
    border-radius: var(--sl-input-border-radius-medium);
    padding: 0 var(--sl-spacing-small);
  }

  .tag--large {
    font-size: var(--sl-button-font-size-large);
    height: calc(var(--sl-input-height-large) * 0.8);
    line-height: calc(var(--sl-input-height-large) - var(--sl-input-border-width) * 2);
    border-radius: var(--sl-input-border-radius-large);
    padding: 0 var(--sl-spacing-medium);
  }

  .tag__remove {
    margin-inline-start: var(--sl-spacing-x-small);
  }

  /*
   * Pill modifier
   */

  .tag--pill {
    border-radius: var(--sl-border-radius-pill);
  }
`;var Hf=Y`
  :host {
    display: inline-block;
    color: var(--sl-color-neutral-600);
  }

  .icon-button {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    background: none;
    border: none;
    border-radius: var(--sl-border-radius-medium);
    font-size: inherit;
    color: inherit;
    padding: var(--sl-spacing-x-small);
    cursor: pointer;
    transition: var(--sl-transition-x-fast) color;
    -webkit-appearance: none;
  }

  .icon-button:hover:not(.icon-button--disabled),
  .icon-button:focus-visible:not(.icon-button--disabled) {
    color: var(--sl-color-primary-600);
  }

  .icon-button:active:not(.icon-button--disabled) {
    color: var(--sl-color-primary-700);
  }

  .icon-button:focus {
    outline: none;
  }

  .icon-button--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .icon-button:focus-visible {
    outline: var(--sl-focus-ring);
    outline-offset: var(--sl-focus-ring-offset);
  }

  .icon-button__icon {
    pointer-events: none;
  }
`;var Ct=class extends Q{constructor(){super(...arguments),this.hasFocus=!1,this.label="",this.disabled=!1}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleClick(t){this.disabled&&(t.preventDefault(),t.stopPropagation())}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}render(){let t=!!this.href,e=t?mo`a`:mo`button`;return ho`
      <${e}
        part="base"
        class=${mt({"icon-button":!0,"icon-button--disabled":!t&&this.disabled,"icon-button--focused":this.hasFocus})}
        ?disabled=${tt(t?void 0:this.disabled)}
        type=${tt(t?void 0:"button")}
        href=${tt(t?this.href:void 0)}
        target=${tt(t?this.target:void 0)}
        download=${tt(t?this.download:void 0)}
        rel=${tt(t&&this.target?"noreferrer noopener":void 0)}
        role=${tt(t?void 0:"button")}
        aria-disabled=${this.disabled?"true":"false"}
        aria-label="${this.label}"
        tabindex=${this.disabled?"-1":"0"}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @click=${this.handleClick}
      >
        <sl-icon
          class="icon-button__icon"
          name=${tt(this.name)}
          library=${tt(this.library)}
          src=${tt(this.src)}
          aria-hidden="true"
        ></sl-icon>
      </${e}>
    `}};Ct.styles=[it,Hf];Ct.dependencies={"sl-icon":pt};b([at(".icon-button")],Ct.prototype,"button",2);b([nt()],Ct.prototype,"hasFocus",2);b([w()],Ct.prototype,"name",2);b([w()],Ct.prototype,"library",2);b([w()],Ct.prototype,"src",2);b([w()],Ct.prototype,"href",2);b([w()],Ct.prototype,"target",2);b([w()],Ct.prototype,"download",2);b([w()],Ct.prototype,"label",2);b([w({type:Boolean,reflect:!0})],Ct.prototype,"disabled",2);var ve=class extends Q{constructor(){super(...arguments),this.localize=new St(this),this.variant="neutral",this.size="medium",this.pill=!1,this.removable=!1}handleRemoveClick(){this.emit("sl-remove")}render(){return W`
      <span
        part="base"
        class=${mt({tag:!0,"tag--primary":this.variant==="primary","tag--success":this.variant==="success","tag--neutral":this.variant==="neutral","tag--warning":this.variant==="warning","tag--danger":this.variant==="danger","tag--text":this.variant==="text","tag--small":this.size==="small","tag--medium":this.size==="medium","tag--large":this.size==="large","tag--pill":this.pill,"tag--removable":this.removable})}
      >
        <slot part="content" class="tag__content"></slot>

        ${this.removable?W`
              <sl-icon-button
                part="remove-button"
                exportparts="base:remove-button__base"
                name="x-lg"
                library="system"
                label=${this.localize.term("remove")}
                class="tag__remove"
                @click=${this.handleRemoveClick}
                tabindex="-1"
              ></sl-icon-button>
            `:""}
      </span>
    `}};ve.styles=[it,Nf];ve.dependencies={"sl-icon-button":Ct};b([w({reflect:!0})],ve.prototype,"variant",2);b([w({reflect:!0})],ve.prototype,"size",2);b([w({type:Boolean,reflect:!0})],ve.prototype,"pill",2);b([w({type:Boolean})],ve.prototype,"removable",2);var Uf=Y`
  :host {
    display: block;
  }

  /** The popup */
  .select {
    flex: 1 1 auto;
    display: inline-flex;
    width: 100%;
    position: relative;
    vertical-align: middle;
  }

  .select::part(popup) {
    z-index: var(--sl-z-index-dropdown);
  }

  .select[data-current-placement^='top']::part(popup) {
    transform-origin: bottom;
  }

  .select[data-current-placement^='bottom']::part(popup) {
    transform-origin: top;
  }

  /* Combobox */
  .select__combobox {
    flex: 1;
    display: flex;
    width: 100%;
    min-width: 0;
    position: relative;
    align-items: center;
    justify-content: start;
    font-family: var(--sl-input-font-family);
    font-weight: var(--sl-input-font-weight);
    letter-spacing: var(--sl-input-letter-spacing);
    vertical-align: middle;
    overflow: hidden;
    cursor: pointer;
    transition:
      var(--sl-transition-fast) color,
      var(--sl-transition-fast) border,
      var(--sl-transition-fast) box-shadow,
      var(--sl-transition-fast) background-color;
  }

  .select__display-input {
    position: relative;
    width: 100%;
    font: inherit;
    border: none;
    background: none;
    color: var(--sl-input-color);
    cursor: inherit;
    overflow: hidden;
    padding: 0;
    margin: 0;
    -webkit-appearance: none;
  }

  .select__display-input::placeholder {
    color: var(--sl-input-placeholder-color);
  }

  .select:not(.select--disabled):hover .select__display-input {
    color: var(--sl-input-color-hover);
  }

  .select__display-input:focus {
    outline: none;
  }

  /* Visually hide the display input when multiple is enabled */
  .select--multiple:not(.select--placeholder-visible) .select__display-input {
    position: absolute;
    z-index: -1;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
  }

  .select__value-input {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    padding: 0;
    margin: 0;
    opacity: 0;
    z-index: -1;
  }

  .select__tags {
    display: flex;
    flex: 1;
    align-items: center;
    flex-wrap: wrap;
    margin-inline-start: var(--sl-spacing-2x-small);
  }

  .select__tags::slotted(sl-tag) {
    cursor: pointer !important;
  }

  .select--disabled .select__tags,
  .select--disabled .select__tags::slotted(sl-tag) {
    cursor: not-allowed !important;
  }

  /* Standard selects */
  .select--standard .select__combobox {
    background-color: var(--sl-input-background-color);
    border: solid var(--sl-input-border-width) var(--sl-input-border-color);
  }

  .select--standard.select--disabled .select__combobox {
    background-color: var(--sl-input-background-color-disabled);
    border-color: var(--sl-input-border-color-disabled);
    color: var(--sl-input-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
    outline: none;
  }

  .select--standard:not(.select--disabled).select--open .select__combobox,
  .select--standard:not(.select--disabled).select--focused .select__combobox {
    background-color: var(--sl-input-background-color-focus);
    border-color: var(--sl-input-border-color-focus);
    box-shadow: 0 0 0 var(--sl-focus-ring-width) var(--sl-input-focus-ring-color);
  }

  /* Filled selects */
  .select--filled .select__combobox {
    border: none;
    background-color: var(--sl-input-filled-background-color);
    color: var(--sl-input-color);
  }

  .select--filled:hover:not(.select--disabled) .select__combobox {
    background-color: var(--sl-input-filled-background-color-hover);
  }

  .select--filled.select--disabled .select__combobox {
    background-color: var(--sl-input-filled-background-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  .select--filled:not(.select--disabled).select--open .select__combobox,
  .select--filled:not(.select--disabled).select--focused .select__combobox {
    background-color: var(--sl-input-filled-background-color-focus);
    outline: var(--sl-focus-ring);
  }

  /* Sizes */
  .select--small .select__combobox {
    border-radius: var(--sl-input-border-radius-small);
    font-size: var(--sl-input-font-size-small);
    min-height: var(--sl-input-height-small);
    padding-block: 0;
    padding-inline: var(--sl-input-spacing-small);
  }

  .select--small .select__clear {
    margin-inline-start: var(--sl-input-spacing-small);
  }

  .select--small .select__prefix::slotted(*) {
    margin-inline-end: var(--sl-input-spacing-small);
  }

  .select--small.select--multiple:not(.select--placeholder-visible) .select__prefix::slotted(*) {
    margin-inline-start: var(--sl-input-spacing-small);
  }

  .select--small.select--multiple:not(.select--placeholder-visible) .select__combobox {
    padding-block: 2px;
    padding-inline-start: 0;
  }

  .select--small .select__tags {
    gap: 2px;
  }

  .select--medium .select__combobox {
    border-radius: var(--sl-input-border-radius-medium);
    font-size: var(--sl-input-font-size-medium);
    min-height: var(--sl-input-height-medium);
    padding-block: 0;
    padding-inline: var(--sl-input-spacing-medium);
  }

  .select--medium .select__clear {
    margin-inline-start: var(--sl-input-spacing-medium);
  }

  .select--medium .select__prefix::slotted(*) {
    margin-inline-end: var(--sl-input-spacing-medium);
  }

  .select--medium.select--multiple:not(.select--placeholder-visible) .select__prefix::slotted(*) {
    margin-inline-start: var(--sl-input-spacing-medium);
  }

  .select--medium.select--multiple:not(.select--placeholder-visible) .select__combobox {
    padding-inline-start: 0;
    padding-block: 3px;
  }

  .select--medium .select__tags {
    gap: 3px;
  }

  .select--large .select__combobox {
    border-radius: var(--sl-input-border-radius-large);
    font-size: var(--sl-input-font-size-large);
    min-height: var(--sl-input-height-large);
    padding-block: 0;
    padding-inline: var(--sl-input-spacing-large);
  }

  .select--large .select__clear {
    margin-inline-start: var(--sl-input-spacing-large);
  }

  .select--large .select__prefix::slotted(*) {
    margin-inline-end: var(--sl-input-spacing-large);
  }

  .select--large.select--multiple:not(.select--placeholder-visible) .select__prefix::slotted(*) {
    margin-inline-start: var(--sl-input-spacing-large);
  }

  .select--large.select--multiple:not(.select--placeholder-visible) .select__combobox {
    padding-inline-start: 0;
    padding-block: 4px;
  }

  .select--large .select__tags {
    gap: 4px;
  }

  /* Pills */
  .select--pill.select--small .select__combobox {
    border-radius: var(--sl-input-height-small);
  }

  .select--pill.select--medium .select__combobox {
    border-radius: var(--sl-input-height-medium);
  }

  .select--pill.select--large .select__combobox {
    border-radius: var(--sl-input-height-large);
  }

  /* Prefix and Suffix */
  .select__prefix,
  .select__suffix {
    flex: 0;
    display: inline-flex;
    align-items: center;
    color: var(--sl-input-placeholder-color);
  }

  .select__suffix::slotted(*) {
    margin-inline-start: var(--sl-spacing-small);
  }

  /* Clear button */
  .select__clear {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: inherit;
    color: var(--sl-input-icon-color);
    border: none;
    background: none;
    padding: 0;
    transition: var(--sl-transition-fast) color;
    cursor: pointer;
  }

  .select__clear:hover {
    color: var(--sl-input-icon-color-hover);
  }

  .select__clear:focus {
    outline: none;
  }

  /* Expand icon */
  .select__expand-icon {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    transition: var(--sl-transition-medium) rotate ease;
    rotate: 0;
    margin-inline-start: var(--sl-spacing-small);
  }

  .select--open .select__expand-icon {
    rotate: -180deg;
  }

  /* Listbox */
  .select__listbox {
    display: block;
    position: relative;
    font-family: var(--sl-font-sans);
    font-size: var(--sl-font-size-medium);
    font-weight: var(--sl-font-weight-normal);
    box-shadow: var(--sl-shadow-large);
    background: var(--sl-panel-background-color);
    border: solid var(--sl-panel-border-width) var(--sl-panel-border-color);
    border-radius: var(--sl-border-radius-medium);
    padding-block: var(--sl-spacing-x-small);
    padding-inline: 0;
    overflow: auto;
    overscroll-behavior: none;

    /* Make sure it adheres to the popup's auto size */
    max-width: var(--auto-size-available-width);
    max-height: var(--auto-size-available-height);
  }

  .select__listbox ::slotted(sl-divider) {
    --spacing: var(--sl-spacing-x-small);
  }

  .select__listbox ::slotted(small) {
    display: block;
    font-size: var(--sl-font-size-small);
    font-weight: var(--sl-font-weight-semibold);
    color: var(--sl-color-neutral-500);
    padding-block: var(--sl-spacing-2x-small);
    padding-inline: var(--sl-spacing-x-large);
  }
`;function xp(t,e){return{top:Math.round(t.getBoundingClientRect().top-e.getBoundingClientRect().top),left:Math.round(t.getBoundingClientRect().left-e.getBoundingClientRect().left)}}function qf(t,e,o="vertical",r="smooth"){let a=xp(t,e),s=a.top+e.scrollTop,i=a.left+e.scrollLeft,n=e.scrollLeft,l=e.scrollLeft+e.offsetWidth,f=e.scrollTop,c=e.scrollTop+e.offsetHeight;(o==="horizontal"||o==="both")&&(i<n?e.scrollTo({left:i,behavior:r}):i+t.clientWidth>l&&e.scrollTo({left:i-e.offsetWidth+t.clientWidth,behavior:r})),(o==="vertical"||o==="both")&&(s<f?e.scrollTo({top:s,behavior:r}):s+t.clientHeight>c&&e.scrollTo({top:s-e.offsetHeight+t.clientHeight,behavior:r}))}var Wf=Y`
  .form-control .form-control__label {
    display: none;
  }

  .form-control .form-control__help-text {
    display: none;
  }

  /* Label */
  .form-control--has-label .form-control__label {
    display: inline-block;
    color: var(--sl-input-label-color);
    margin-bottom: var(--sl-spacing-3x-small);
  }

  .form-control--has-label.form-control--small .form-control__label {
    font-size: var(--sl-input-label-font-size-small);
  }

  .form-control--has-label.form-control--medium .form-control__label {
    font-size: var(--sl-input-label-font-size-medium);
  }

  .form-control--has-label.form-control--large .form-control__label {
    font-size: var(--sl-input-label-font-size-large);
  }

  :host([required]) .form-control--has-label .form-control__label::after {
    content: var(--sl-input-required-content);
    margin-inline-start: var(--sl-input-required-content-offset);
    color: var(--sl-input-required-content-color);
  }

  /* Help text */
  .form-control--has-help-text .form-control__help-text {
    display: block;
    color: var(--sl-input-help-text-color);
    margin-top: var(--sl-spacing-3x-small);
  }

  .form-control--has-help-text.form-control--small .form-control__help-text {
    font-size: var(--sl-input-help-text-font-size-small);
  }

  .form-control--has-help-text.form-control--medium .form-control__help-text {
    font-size: var(--sl-input-help-text-font-size-medium);
  }

  .form-control--has-help-text.form-control--large .form-control__help-text {
    font-size: var(--sl-input-help-text-font-size-large);
  }

  .form-control--has-help-text.form-control--radio-group .form-control__help-text {
    margin-top: var(--sl-spacing-2x-small);
  }
`;var Gf=Y`
  :host {
    --arrow-color: var(--sl-color-neutral-1000);
    --arrow-size: 6px;

    /*
     * These properties are computed to account for the arrow's dimensions after being rotated 45º. The constant
     * 0.7071 is derived from sin(45), which is the diagonal size of the arrow's container after rotating.
     */
    --arrow-size-diagonal: calc(var(--arrow-size) * 0.7071);
    --arrow-padding-offset: calc(var(--arrow-size-diagonal) - var(--arrow-size));

    display: contents;
  }

  .popup {
    position: absolute;
    isolation: isolate;
    max-width: var(--auto-size-available-width, none);
    max-height: var(--auto-size-available-height, none);
  }

  .popup--fixed {
    position: fixed;
  }

  .popup:not(.popup--active) {
    display: none;
  }

  .popup__arrow {
    position: absolute;
    width: calc(var(--arrow-size-diagonal) * 2);
    height: calc(var(--arrow-size-diagonal) * 2);
    rotate: 45deg;
    background: var(--arrow-color);
    z-index: -1;
  }

  /* Hover bridge */
  .popup-hover-bridge:not(.popup-hover-bridge--visible) {
    display: none;
  }

  .popup-hover-bridge {
    position: fixed;
    z-index: calc(var(--sl-z-index-dropdown) - 1);
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    clip-path: polygon(
      var(--hover-bridge-top-left-x, 0) var(--hover-bridge-top-left-y, 0),
      var(--hover-bridge-top-right-x, 0) var(--hover-bridge-top-right-y, 0),
      var(--hover-bridge-bottom-right-x, 0) var(--hover-bridge-bottom-right-y, 0),
      var(--hover-bridge-bottom-left-x, 0) var(--hover-bridge-bottom-left-y, 0)
    );
  }
`;var ae=Math.min,jt=Math.max,Cr=Math.round,Ar=Math.floor,se=t=>({x:t,y:t}),gp={left:"right",right:"left",bottom:"top",top:"bottom"};function Tr(t,e,o){return jt(t,ae(e,o))}function He(t,e){return typeof t=="function"?t(e):t}function Ue(t){return t.split("-")[0]}function qe(t){return t.split("-")[1]}function fi(t){return t==="x"?"y":"x"}function _r(t){return t==="y"?"height":"width"}function Ut(t){let e=t[0];return e==="t"||e==="b"?"y":"x"}function za(t){return fi(Ut(t))}function Kf(t,e,o){o===void 0&&(o=!1);let r=qe(t),a=za(t),s=_r(a),i=a==="x"?r===(o?"end":"start")?"right":"left":r==="start"?"bottom":"top";return e.reference[s]>e.floating[s]&&(i=Sr(i)),[i,Sr(i)]}function jf(t){let e=Sr(t);return[$a(t),e,$a(e)]}function $a(t){return t.includes("start")?t.replace("start","end"):t.replace("end","start")}function bp(t,e,o){return Ut(t)==="y"?e!==!!o?["left","right"]:["right","left"]:e?["top","bottom"]:["bottom","top"]}function Xf(t,e,o,r){let a=qe(t),s=bp(t,o==="start",r);return a&&(s=s.map(i=>i+"-"+a),e&&(s=s.concat(s.map($a)))),s}function Sr(t){let e=Ue(t);return gp[e]+t.slice(e.length)}function yp(t){var e,o,r,a;return{top:(e=t.top)!=null?e:0,right:(o=t.right)!=null?o:0,bottom:(r=t.bottom)!=null?r:0,left:(a=t.left)!=null?a:0}}function ui(t){return typeof t!="number"?yp(t):{top:t,right:t,bottom:t,left:t}}function We(t){let{x:e,y:o,width:r,height:a}=t;return{width:r,height:a,top:o,left:e,right:e+r,bottom:o+a,x:e,y:o}}function Yf(t,e,o){let{reference:r,floating:a}=t,s=Ut(e),i=za(e),n=_r(s),l=_r(i),f=Ue(e),c=qe(e),u=r[l]/2-a[l]/2;return{[s]:f==="top"||f==="left"?r[s]-a[n]:r[s]+r[n],[i]:r[i]+r[l]/2-a[l]/2+(c?u*(c==="end"?1:-1)*(o&&s==="y"?-1:1):0)}}async function Zf(t,e){var o;e===void 0&&(e={});let{x:r,y:a,platform:s,rects:i,elements:n,strategy:l}=t,{boundary:f="clippingAncestors",rootBoundary:c="viewport",elementContext:u="floating",altBoundary:d=!1,padding:m=0}=He(e,t),p=ui(m),g=n[d?u==="floating"?"reference":"floating":u],h=We(await s.getClippingRect({element:(o=await(s.isElement==null?void 0:s.isElement(g)))==null||o?g:g.contextElement||await(s.getDocumentElement==null?void 0:s.getDocumentElement(n.floating)),boundary:f,rootBoundary:c,strategy:l})),y=u==="floating"?{x:r,y:a,width:i.floating.width,height:i.floating.height}:i.reference,v=await(s.getOffsetParent==null?void 0:s.getOffsetParent(n.floating)),S=We(s.convertOffsetParentRelativeRectToViewportRelativeRect?await s.convertOffsetParentRelativeRectToViewportRelativeRect({elements:n,rect:y,offsetParent:v,strategy:l}):y),_=y.width?S.width/y.width:0,A=y.height?S.height/y.height:0,k=await(s.isElement==null?void 0:s.isElement(v))&&await(s.getScale==null?void 0:s.getScale(v))||{x:_||A||1,y:A||_||1};return{top:(h.top-S.top+p.top)/k.y,bottom:(S.bottom-h.bottom+p.bottom)/k.y,left:(h.left-S.left+p.left)/k.x,right:(S.right-h.right+p.right)/k.x}}var vp=50,Qf=async(t,e,o)=>{let{placement:r="bottom",strategy:a="absolute",middleware:s=[],platform:i}=o,n=i.detectOverflow?i:{...i,detectOverflow:Zf},l=await(i.isRTL==null?void 0:i.isRTL(e)),f=await i.getElementRects({reference:t,floating:e,strategy:a}),{x:c,y:u}=Yf(f,r,l),d=r,m=0,p={};for(let x=0;x<s.length;x++){let g=s[x];if(!g)continue;let{name:h,fn:y}=g,{x:v,y:S,data:_,reset:A}=await y({x:c,y:u,initialPlacement:r,placement:d,strategy:a,middlewareData:p,rects:f,platform:n,elements:{reference:t,floating:e}});c=v??c,u=S??u,p[h]={...p[h],..._},A&&m<vp&&(m++,typeof A=="object"&&(A.placement&&(d=A.placement),A.rects&&(f=A.rects===!0?await i.getElementRects({reference:t,floating:e,strategy:a}):A.rects),{x:c,y:u}=Yf(f,d,l)),x=-1)}return{x:c,y:u,placement:d,strategy:a,middlewareData:p}},Jf=t=>({name:"arrow",options:t,async fn(e){let{placement:o,rects:r,platform:a,elements:s,middlewareData:i}=e,{element:n,padding:l=0}=He(t,e)||{};if(n==null)return{};let f=ui(l),c=za(o),u=_r(c),d=await a.getDimensions(n),m=c==="y",p=m?"top":"left",x=m?"bottom":"right",g=m?"clientHeight":"clientWidth",h=r.reference[u]+r.reference[c]-e[c]-r.floating[u],y=e[c]-r.reference[c],v=await(a.getOffsetParent==null?void 0:a.getOffsetParent(n)),S=v?v[g]:0;(!S||!await(a.isElement==null?void 0:a.isElement(v)))&&(S=s.floating[g]||r.floating[u]);let _=h/2-y/2,A=S/2-d[u]/2-1,k=ae(f[p],A),C=ae(f[x],A),M=S-d[u]-C,T=S/2-d[u]/2+_,E=Tr(k,T,M),V=!i.arrow&&qe(o)!=null&&T!==E&&r.reference[u]/2-(T<k?k:C)-d[u]/2<0,R=V?T<k?T-k:T-M:0;return{[c]:e[c]+R,data:{[c]:E,centerOffset:T-E-R,...V&&{alignmentOffset:R}},reset:V}}});var tu=function(t){return t===void 0&&(t={}),{name:"flip",options:t,async fn(e){var o,r;let{placement:a,middlewareData:s,rects:i,initialPlacement:n,platform:l,elements:f}=e,{mainAxis:c=!0,crossAxis:u=!0,fallbackPlacements:d,fallbackStrategy:m="bestFit",fallbackAxisSideDirection:p="none",flipAlignment:x=!0,...g}=He(t,e);if((o=s.arrow)!=null&&o.alignmentOffset)return{};let h=Ue(a),y=Ut(n),v=Ue(n)===n,S=await(l.isRTL==null?void 0:l.isRTL(f.floating)),_=d||(v||!x?[Sr(n)]:jf(n)),A=p!=="none";!d&&A&&_.push(...Xf(n,x,p,S));let k=[n,..._],C=await l.detectOverflow(e,g),M=[],T=((r=s.flip)==null?void 0:r.overflows)||[];if(c&&M.push(C[h]),u){let B=Kf(a,i,S);M.push(C[B[0]],C[B[1]])}if(T=[...T,{placement:a,overflows:M}],!M.every(B=>B<=0)){var E,V;let B=(((E=s.flip)==null?void 0:E.index)||0)+1,U=k[B];if(U&&(!(u==="alignment"?y!==Ut(U):!1)||T.every(O=>Ut(O.placement)===y?O.overflows[0]>0:!0)))return{data:{index:B,overflows:T},reset:{placement:U}};let G=(V=T.filter(F=>F.overflows[0]<=0).sort((F,O)=>F.overflows[1]-O.overflows[1])[0])==null?void 0:V.placement;if(!G)if(m==="bestFit"){var R;G=(R=T.filter(F=>{let O=Ut(F.placement);return!A||O===y||O==="y"}).map(F=>[F.placement,F.overflows.reduce((O,ht)=>O+(ht>0?ht:0),0)]).sort((F,O)=>F[1]-O[1])[0])==null?void 0:R[0]}else m==="initialPlacement"&&(G=n);if(a!==G)return{reset:{placement:G}}}return{}}}};var wp=new Set(["left","top"]);async function Sp(t,e){let{placement:o,platform:r,elements:a}=t,s=await(r.isRTL==null?void 0:r.isRTL(a.floating)),i=Ue(o),n=qe(o),l=Ut(o)==="y",f=wp.has(i)?-1:1,c=s&&l?-1:1,u=He(e,t),d,m=0,p;return typeof u=="number"?d=u:(d=u.mainAxis||0,m=u.crossAxis||0,p=u.alignmentAxis),n&&typeof p=="number"&&(m=n==="end"?p*-1:p),l?{x:m*c,y:d*f}:{x:d*f,y:m*c}}var eu=function(t){return t===void 0&&(t=0),{name:"offset",options:t,async fn(e){var o,r;let{x:a,y:s,placement:i,middlewareData:n}=e,l=await Sp(e,t);return i===((o=n.offset)==null?void 0:o.placement)&&(r=n.arrow)!=null&&r.alignmentOffset?{}:{x:a+l.x,y:s+l.y,data:{...l,placement:i}}}}},ou=function(t){return t===void 0&&(t={}),{name:"shift",options:t,async fn(e){let{x:o,y:r,placement:a,platform:s}=e,{mainAxis:i=!0,crossAxis:n=!1,limiter:l={fn:h=>{let{x:y,y:v}=h;return{x:y,y:v}}},...f}=He(t,e),c=await s.detectOverflow(e,f),u=Ut(a),d=fi(u),m=e[d],p=e[u],x=(h,y)=>Tr(y+c[h==="y"?"top":"left"],y,y-c[h==="y"?"bottom":"right"]);i&&(m=x(d,m)),n&&(p=x(u,p));let g=l.fn({...e,[d]:m,[u]:p});return{...g,data:{x:g.x-o,y:g.y-r,enabled:{[d]:i,[u]:n}}}}}};var ru=function(t){return t===void 0&&(t={}),{name:"size",options:t,async fn(e){let{placement:o,rects:r,platform:a,elements:s}=e,{apply:i=()=>{},...n}=He(t,e),l=await a.detectOverflow(e,n),f=Ue(o),c=qe(o),u=Ut(o)==="y",{width:d,height:m}=r.floating,p,x;u?(p=f,x=c===(await(a.isRTL==null?void 0:a.isRTL(s.floating))?"start":"end")?"left":"right"):(x=f,p=c==="end"?"top":"bottom");let g=m-l.top-l.bottom,h=d-l.left-l.right,y=ae(m-l[p],g),v=ae(d-l[x],h),S=e.middlewareData.shift,_=!S,A=y,k=v;S!=null&&S.enabled.x&&(k=h),S!=null&&S.enabled.y&&(A=g),_&&!c&&(u?k=d-2*jt(l.left,l.right):A=m-2*jt(l.top,l.bottom)),await i({...e,availableWidth:k,availableHeight:A});let C=await a.getDimensions(s.floating);return d!==C.width||m!==C.height?{reset:{rects:!0}}:{}}}};function Ia(){return typeof window<"u"}function xo(t){return su(t)?(t.nodeName||"").toLowerCase():"#document"}function vt(t){var e;return(t==null||(e=t.ownerDocument)==null?void 0:e.defaultView)||window}function qt(t){var e;return(e=(su(t)?t.ownerDocument:t.document)||window.document)==null?void 0:e.documentElement}function su(t){return Ia()?t instanceof Node||t instanceof vt(t).Node:!1}function Pt(t){return Ia()?t instanceof Element||t instanceof vt(t).Element:!1}function ie(t){return Ia()?t instanceof HTMLElement||t instanceof vt(t).HTMLElement:!1}function au(t){return!Ia()||typeof ShadowRoot>"u"?!1:t instanceof ShadowRoot||t instanceof vt(t).ShadowRoot}function kr(t){let{overflow:e,overflowX:o,overflowY:r,display:a}=Ft(t);return/auto|scroll|overlay|hidden|clip/.test(e+r+o)&&a!=="inline"&&a!=="contents"}function iu(t){return/^(table|td|th)$/.test(xo(t))}var ci=[":popover-open",":modal"];function Mr(t){if(typeof t.matches!="function")return!1;for(let e=0;e<ci.length;)try{if(t.matches(ci[e]))return!0;e++}catch{ci.splice(e,1)}return!1}var Cp=/transform|translate|scale|rotate|perspective|filter/,Ap=/paint|layout|strict|content/,Ge=t=>!!t&&t!=="none",di;function go(t){let e=Pt(t)?Ft(t):t;return Ge(e.transform)||Ge(e.translate)||Ge(e.scale)||Ge(e.rotate)||Ge(e.perspective)||!Na()&&(Ge(e.backdropFilter)||Ge(e.filter))||Cp.test(e.willChange||"")||Ap.test(e.contain||"")}function nu(t){let e=we(t);for(;ie(e)&&!je(e);){if(go(e))return e;if(Mr(e))return null;e=we(e)}return null}function Na(){return di==null&&(di=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),di}function je(t){return/^(html|body|#document)$/.test(xo(t))}function Ft(t){return vt(t).getComputedStyle(t)}function Ha(t){return Pt(t)?{scrollLeft:t.scrollLeft,scrollTop:t.scrollTop}:{scrollLeft:t.scrollX,scrollTop:t.scrollY}}function we(t){if(xo(t)==="html")return t;let e=t.assignedSlot||t.parentNode||au(t)&&t.host||qt(t);return au(e)?e.host:e}function lu(t){let e=we(t);return je(e)?(t.ownerDocument||t).body||qt(t):ie(e)&&kr(e)?e:lu(e)}function Ke(t,e,o){var r;e===void 0&&(e=[]),o===void 0&&(o=!0);let a=lu(t),s=a===((r=t.ownerDocument)==null?void 0:r.body)||a===qt(t),i=vt(a);if(s){let n=Ua(i);return e.concat(i,i.visualViewport||[],a&&kr(a)?a:[],n&&o?Ke(n):[])}else return e.concat(a,Ke(a,[],o))}function Ua(t){return t.parent&&Object.getPrototypeOf(t.parent)?t.frameElement:null}function cu(t){let e=Ft(t),o=parseFloat(e.width)||0,r=parseFloat(e.height)||0,a=ie(t),s=a?t.offsetWidth:o,i=a?t.offsetHeight:r,n=Cr(o)!==s||Cr(r)!==i;return n&&(o=s,r=i),{width:o,height:r,$:n}}function mi(t){return Pt(t)?t:t.contextElement}function Pr(t){let e=mi(t);if(!ie(e))return se(1);let o=e.getBoundingClientRect(),{width:r,height:a,$:s}=cu(e),i=(s?Cr(o.width):o.width)/r,n=(s?Cr(o.height):o.height)/a;return{x:i&&Number.isFinite(i)?i:1,y:n&&Number.isFinite(n)?n:1}}var Tp=se(0);function du(t){let e=vt(t);return!Na()||!e.visualViewport?Tp:{x:e.visualViewport.offsetLeft,y:e.visualViewport.offsetTop}}function _p(t,e,o){return e===void 0&&(e=!1),!!o&&e&&o===vt(t)}function Er(t,e,o,r){e===void 0&&(e=!1),o===void 0&&(o=!1);let a=t.getBoundingClientRect(),s=mi(t),i=e&&(!r||Pt(r))?Pr(r||t):se(1),n=_p(s,o,r)?du(s):se(0),l=(a.left+n.x)/i.x,f=(a.top+n.y)/i.y,c=a.width/i.x,u=a.height/i.y;if(s&&r){let d=vt(s),m=Pt(r)?vt(r):r,p=d,x=Ua(p);for(;x&&m!==p;){let g=Pr(x),h=x.getBoundingClientRect(),y=Ft(x),v=h.left+(x.clientLeft+parseFloat(y.paddingLeft))*g.x,S=h.top+(x.clientTop+parseFloat(y.paddingTop))*g.y;l*=g.x,f*=g.y,c*=g.x,u*=g.y,l+=v,f+=S,p=vt(x),x=Ua(p)}}return We({width:c,height:u,x:l,y:f})}function qa(t){return t.currentCSSZoom||1}function Wa(t,e){return e===void 0&&(e=t.getBoundingClientRect()),e.left+t.scrollLeft}function pu(t,e){let o=t.getBoundingClientRect(),r=o.left+e.scrollLeft-Wa(t,o),a=o.top+e.scrollTop;return{x:r,y:a}}function kp(t){let{elements:e,rect:o,offsetParent:r,strategy:a}=t,s=a==="fixed",i=qt(r);if(r===i)return o;let n={scrollLeft:0,scrollTop:0},l=se(1),f=0,c=0,u=ie(r);if((u||!s)&&((xo(r)!=="body"||kr(i))&&(n=Ha(r)),u)){let m=Er(r);l=Pr(r),f=m.x+r.clientLeft*l.x,c=m.y+r.clientTop*l.y}let d=!u&&!s?pu(i,n):se(0);return!Pt(r)&&e&&(l=se(qa(e.floating))),{width:o.width*l.x,height:o.height*l.y,x:o.x*l.x-n.scrollLeft*(u?l.x:1)+f+d.x,y:o.y*l.y-n.scrollTop*(u?l.y:1)+c+d.y}}function Mp(t){return t.getClientRects?Array.from(t.getClientRects()):[]}function Pp(t){let e=Ha(t),o=t.ownerDocument.body||t,r=jt(t.scrollWidth,t.clientWidth,o.scrollWidth,o.clientWidth),a=jt(t.scrollHeight,t.clientHeight,o.scrollHeight,o.clientHeight),s=-e.scrollLeft+Wa(t),i=-e.scrollTop;return Ft(o).direction==="rtl"&&(s+=jt(t.clientWidth,o.clientWidth)-r),{width:r,height:a,x:s,y:i}}var Ep=25;function Dp(t,e,o){o===void 0&&(o="viewport");let r=o==="layoutViewport",a=vt(t),s=qt(t),i=a.visualViewport,n=s.clientWidth,l=s.clientHeight,f=0,c=0;if(i){let p=!Na()||e==="fixed";r?p||(f=-i.offsetLeft,c=-i.offsetTop):(n=i.width,l=i.height,p&&(f=i.offsetLeft,c=i.offsetTop))}let u=s.getBoundingClientRect(),d=Wa(s,u),m=a.document.compatMode==="BackCompat"?n-s.clientWidth:s.clientWidth-s.offsetWidth*qa(s);if(d<=0&&m>0&&m/qa(s.ownerDocument.body||s)<=Ep){let p=Ft(s).scrollbarGutter;p&&p!=="auto"&&(n-=m)}return{width:n,height:l,x:f,y:c}}function Vp(t,e){let o=Er(t,!0,e==="fixed"),r=o.top+t.clientTop,a=o.left+t.clientLeft,s=Pr(t),i=t.clientWidth*s.x,n=t.clientHeight*s.y,l=a*s.x,f=r*s.y;return{width:i,height:n,x:l,y:f}}function fu(t,e,o){let r;if(e==="viewport"||e==="layoutViewport")r=Dp(t,o,e);else if(e==="document")r=Pp(qt(t));else if(Pt(e))r=Vp(e,o);else{let a=du(t);r={x:e.x-a.x,y:e.y-a.y,width:e.width,height:e.height}}return We(r)}function Lp(t,e){let o=e.get(t);if(o)return o;let r=Ke(t,[],!1).filter(n=>Pt(n)&&!je(n)),a=null,s=Ft(t).position==="fixed",i=s?we(t):t;for(;Pt(i)&&!je(i);){let n=Ft(i),l=go(i),f=a?a.position:s?"fixed":"";if(!l&&(f==="fixed"||f==="absolute"&&n.position==="static")?r=r.filter(u=>u!==i):a=n,Mr(i)){let u=Ke(i,[],!1);r=r.filter(d=>!u.includes(d));break}i=we(i)}return e.set(t,r),r}function Op(t){let{element:e,boundary:o,rootBoundary:r,strategy:a}=t,i=[...o==="clippingAncestors"?Mr(e)?[]:Lp(e,this._c):[].concat(o),r],n=fu(e,i[0],a),l=n.top,f=n.right,c=n.bottom,u=n.left;for(let d=1;d<i.length;d++){let m=fu(e,i[d],a);l=jt(m.top,l),f=ae(m.right,f),c=ae(m.bottom,c),u=jt(m.left,u)}return{width:f-u,height:c-l,x:u,y:l}}function Rp(t){let{width:e,height:o}=cu(t);return{width:e,height:o}}function Bp(t,e,o,r){let a=ie(e),s=qt(e),i=o==="fixed",n=Er(t,!0,i,e),l={scrollLeft:0,scrollTop:0},f=0,c=0;if((a||!i)&&((xo(e)!=="body"||kr(s))&&(l=Ha(e)),a)){let m=Er(e,!0,i,e);f=m.x+e.clientLeft,c=m.y+e.clientTop}a||(f=Wa(s));let u=!a&&!i?pu(s,l):se(0),d=Pt(e)?1:qa(r);return{x:(n.left+l.scrollLeft-f-u.x)/d,y:(n.top+l.scrollTop-c-u.y)/d,width:n.width/d,height:n.height/d}}function pi(t){return Ft(t).position==="static"}function uu(t,e){if(!ie(t)||Ft(t).position==="fixed")return null;if(e)return e(t);let o=t.offsetParent;return qt(t)===o&&(o=o.ownerDocument.body),o}function mu(t,e){let o=vt(t);if(Mr(t))return o;if(!ie(t)){let a=we(t);for(;a&&!je(a);){if(Pt(a)&&!pi(a))return a;a=we(a)}return o}let r=uu(t,e);for(;r&&iu(r)&&pi(r);)r=uu(r,e);return r&&je(r)&&pi(r)&&!go(r)?o:r||nu(t)||o}var Fp=async function(t){let e=this.getOffsetParent||mu,o=this.getDimensions,r=await o(t.floating);return{reference:Bp(t.reference,await e(t.floating),t.strategy,t.floating),floating:{x:0,y:0,width:r.width,height:r.height}}};function $p(t){return Ft(t).direction==="rtl"}var Dr={convertOffsetParentRelativeRectToViewportRelativeRect:kp,getDocumentElement:qt,getClippingRect:Op,getOffsetParent:mu,getElementRects:Fp,getClientRects:Mp,getDimensions:Rp,getScale:Pr,isElement:Pt,isRTL:$p};function hu(t,e){return t.x===e.x&&t.y===e.y&&t.width===e.width&&t.height===e.height}function zp(t,e,o){let r=null,a,s=qt(t);function i(){var c;clearTimeout(a),(c=r)==null||c.disconnect(),r=null}function n(c,u){c===void 0&&(c=!1),u===void 0&&(u=1),i();let d=t.getBoundingClientRect(),{left:m,top:p,width:x,height:g}=d;if(c||e(),!x||!g)return;let h=Ar(p),y=Ar(s.clientWidth-(m+x)),v=Ar(s.clientHeight-(p+g)),S=Ar(m),A={rootMargin:-h+"px "+-y+"px "+-v+"px "+-S+"px",threshold:Tr(0,u,1)||1},k=!0;function C(M){let T=M[0].intersectionRatio;if(!hu(d,t.getBoundingClientRect()))return n();if(T!==u){if(!k)return n();T?n(!1,T):a=setTimeout(()=>{n(!1,1e-7)},1e3)}k=!1}try{r=new IntersectionObserver(C,{...A,root:s.ownerDocument})}catch{r=new IntersectionObserver(C,A)}r.observe(t)}let l=vt(t),f=()=>n(o);return l.addEventListener("resize",f),n(!0),()=>{l.removeEventListener("resize",f),i()}}function xu(t,e,o,r){r===void 0&&(r={});let{ancestorScroll:a=!0,ancestorResize:s=!0,elementResize:i=typeof ResizeObserver=="function",layoutShift:n=typeof IntersectionObserver=="function",animationFrame:l=!1}=r,f=mi(t),c=a||s?[...f?Ke(f):[],...e?Ke(e):[]]:[];c.forEach(_=>{a&&_.addEventListener("scroll",o),s&&_.addEventListener("resize",o)});let u=f&&n?zp(f,o,s):null,d=-1,m=null,p=-1,x=-1,g=!1;i&&(m=new ResizeObserver(_=>{let A=!1,k=!1;_.forEach(C=>{let{target:M,contentRect:T}=C;if(M!==e){A=!0,k=!0;return}g&&(g=!1,A=!0);let{width:E,height:V}=T;(E!==p||V!==x)&&(A=!0),p=E,x=V}),A&&(m&&e&&(m.unobserve(e),cancelAnimationFrame(d),d=requestAnimationFrame(()=>{var C;(C=m)==null||C.observe(e)}),g=k),o())}),f&&!l&&m.observe(f),e&&m.observe(e));let h,y=null,v=!1;l&&S();function S(){let _=Er(t);y&&!hu(y,_)&&o(),y=_,v||(h=requestAnimationFrame(S))}return o(),()=>{var _;c.forEach(A=>{a&&A.removeEventListener("scroll",o),s&&A.removeEventListener("resize",o)}),u?.(),(_=m)==null||_.disconnect(),m=null,l&&(v=!0,cancelAnimationFrame(h))}}var gu=eu;var bu=ou,yu=tu,hi=ru;var vu=Jf;var wu=(t,e,o)=>{let r=new Map,a=o??{},s={...Dr,...a.platform,_c:r};return Qf(t,e,{...a,platform:s})};function Su(t){return Ip(t)}function xi(t){return t.assignedSlot?t.assignedSlot:t.parentNode instanceof ShadowRoot?t.parentNode.host:t.parentNode}function Ip(t){for(let e=t;e;e=xi(e))if(e instanceof Element&&getComputedStyle(e).display==="none")return null;for(let e=xi(t);e;e=xi(e)){if(!(e instanceof Element))continue;let o=getComputedStyle(e);if(o.display!=="contents"&&(o.position!=="static"||go(o)||e.tagName==="BODY"))return e}return null}function Np(t){return t!==null&&typeof t=="object"&&"getBoundingClientRect"in t&&("contextElement"in t?t.contextElement instanceof Element:!0)}var I=class extends Q{constructor(){super(...arguments),this.localize=new St(this),this.active=!1,this.placement="top",this.strategy="absolute",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl){let t=this.anchorEl.getBoundingClientRect(),e=this.popup.getBoundingClientRect(),o=this.placement.includes("top")||this.placement.includes("bottom"),r=0,a=0,s=0,i=0,n=0,l=0,f=0,c=0;o?t.top<e.top?(r=t.left,a=t.bottom,s=t.right,i=t.bottom,n=e.left,l=e.top,f=e.right,c=e.top):(r=e.left,a=e.bottom,s=e.right,i=e.bottom,n=t.left,l=t.top,f=t.right,c=t.top):t.left<e.left?(r=t.right,a=t.top,s=e.left,i=e.top,n=t.right,l=t.bottom,f=e.left,c=e.bottom):(r=e.right,a=e.top,s=t.left,i=t.top,n=e.right,l=e.bottom,f=t.left,c=t.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${r}px`),this.style.setProperty("--hover-bridge-top-left-y",`${a}px`),this.style.setProperty("--hover-bridge-top-right-x",`${s}px`),this.style.setProperty("--hover-bridge-top-right-y",`${i}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${n}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${f}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${c}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(t){super.updated(t),t.has("active")&&(this.active?this.start():this.stop()),t.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let t=this.getRootNode();this.anchorEl=t.getElementById(this.anchor)}else this.anchor instanceof Element||Np(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.active&&this.start()}start(){!this.anchorEl||!this.active||(this.cleanup=xu(this.anchorEl,this.popup,()=>{this.reposition()}))}async stop(){return new Promise(t=>{this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>t())):t()})}reposition(){if(!this.active||!this.anchorEl)return;let t=[gu({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?t.push(hi({apply:({rects:o})=>{let r=this.sync==="width"||this.sync==="both",a=this.sync==="height"||this.sync==="both";this.popup.style.width=r?`${o.reference.width}px`:"",this.popup.style.height=a?`${o.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height=""),this.flip&&t.push(yu({boundary:this.flipBoundary,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&t.push(bu({boundary:this.shiftBoundary,padding:this.shiftPadding})),this.autoSize?t.push(hi({boundary:this.autoSizeBoundary,padding:this.autoSizePadding,apply:({availableWidth:o,availableHeight:r})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${r}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${o}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&t.push(vu({element:this.arrowEl,padding:this.arrowPadding}));let e=this.strategy==="absolute"?o=>Dr.getOffsetParent(o,Su):Dr.getOffsetParent;wu(this.anchorEl,this.popup,{placement:this.placement,middleware:t,strategy:this.strategy,platform:ye(Mt({},Dr),{getOffsetParent:e})}).then(({x:o,y:r,middlewareData:a,placement:s})=>{let i=this.localize.dir()==="rtl",n={top:"bottom",right:"left",bottom:"top",left:"right"}[s.split("-")[0]];if(this.setAttribute("data-current-placement",s),Object.assign(this.popup.style,{left:`${o}px`,top:`${r}px`}),this.arrow){let l=a.arrow.x,f=a.arrow.y,c="",u="",d="",m="";if(this.arrowPlacement==="start"){let p=typeof l=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";c=typeof f=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",u=i?p:"",m=i?"":p}else if(this.arrowPlacement==="end"){let p=typeof l=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=i?"":p,m=i?p:"",d=typeof f=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(m=typeof l=="number"?"calc(50% - var(--arrow-size-diagonal))":"",c=typeof f=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(m=typeof l=="number"?`${l}px`:"",c=typeof f=="number"?`${f}px`:"");Object.assign(this.arrowEl.style,{top:c,right:u,bottom:d,left:m,[n]:"calc(var(--arrow-size-diagonal) * -1)"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.emit("sl-reposition")}render(){return W`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${mt({"popup-hover-bridge":!0,"popup-hover-bridge--visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        part="popup"
        class=${mt({popup:!0,"popup--active":this.active,"popup--fixed":this.strategy==="fixed","popup--has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?W`<div part="arrow" class="popup__arrow" role="presentation"></div>`:""}
      </div>
    `}};I.styles=[it,Gf];b([at(".popup")],I.prototype,"popup",2);b([at(".popup__arrow")],I.prototype,"arrowEl",2);b([w()],I.prototype,"anchor",2);b([w({type:Boolean,reflect:!0})],I.prototype,"active",2);b([w({reflect:!0})],I.prototype,"placement",2);b([w({reflect:!0})],I.prototype,"strategy",2);b([w({type:Number})],I.prototype,"distance",2);b([w({type:Number})],I.prototype,"skidding",2);b([w({type:Boolean})],I.prototype,"arrow",2);b([w({attribute:"arrow-placement"})],I.prototype,"arrowPlacement",2);b([w({attribute:"arrow-padding",type:Number})],I.prototype,"arrowPadding",2);b([w({type:Boolean})],I.prototype,"flip",2);b([w({attribute:"flip-fallback-placements",converter:{fromAttribute:t=>t.split(" ").map(e=>e.trim()).filter(e=>e!==""),toAttribute:t=>t.join(" ")}})],I.prototype,"flipFallbackPlacements",2);b([w({attribute:"flip-fallback-strategy"})],I.prototype,"flipFallbackStrategy",2);b([w({type:Object})],I.prototype,"flipBoundary",2);b([w({attribute:"flip-padding",type:Number})],I.prototype,"flipPadding",2);b([w({type:Boolean})],I.prototype,"shift",2);b([w({type:Object})],I.prototype,"shiftBoundary",2);b([w({attribute:"shift-padding",type:Number})],I.prototype,"shiftPadding",2);b([w({attribute:"auto-size"})],I.prototype,"autoSize",2);b([w()],I.prototype,"sync",2);b([w({type:Object})],I.prototype,"autoSizeBoundary",2);b([w({attribute:"auto-size-padding",type:Number})],I.prototype,"autoSizePadding",2);b([w({attribute:"hover-bridge",type:Boolean})],I.prototype,"hoverBridge",2);var Au=new Map,Hp=new WeakMap;function Up(t){return t??{keyframes:[],options:{duration:0}}}function Cu(t,e){return e.toLowerCase()==="rtl"?{keyframes:t.rtlKeyframes||t.keyframes,options:t.options}:t}function bo(t,e){Au.set(t,Up(e))}function yo(t,e,o){let r=Hp.get(t);if(r?.[e])return Cu(r[e],o.dir);let a=Au.get(e);return a?Cu(a,o.dir):{keyframes:[],options:{duration:0}}}function vo(t,e){return new Promise(o=>{function r(a){a.target===t&&(t.removeEventListener(e,r),o())}t.addEventListener(e,r)})}function wo(t,e,o){return new Promise(r=>{if(o?.duration===1/0)throw new Error("Promise-based animations must be finite.");let a=t.animate(e,ye(Mt({},o),{duration:qp()?0:o.duration}));a.addEventListener("cancel",r,{once:!0}),a.addEventListener("finish",r,{once:!0})})}function gi(t){return t=t.toString().toLowerCase(),t.indexOf("ms")>-1?parseFloat(t):t.indexOf("s")>-1?parseFloat(t)*1e3:parseFloat(t)}function qp(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function So(t){return Promise.all(t.getAnimations().map(e=>new Promise(o=>{e.cancel(),requestAnimationFrame(o)})))}var Vr=class extends po{constructor(e){if(super(e),this.it=Z,e.type!==Ba.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===Z||e==null)return this._t=void 0,this.it=e;if(e===Ht)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;let o=[e];return o.raw=o,this._t={_$litType$:this.constructor.resultType,strings:o,values:[]}}};Vr.directiveName="unsafeHTML",Vr.resultType=1;var Tu=Fa(Vr);var L=class extends Q{constructor(){super(...arguments),this.formControlController=new Va(this,{assumeInteractionOn:["sl-blur","sl-input"]}),this.hasSlotController=new Oa(this,"help-text","label"),this.localize=new St(this),this.typeToSelectString="",this.hasFocus=!1,this.displayLabel="",this.selectedOptions=[],this.valueHasChanged=!1,this.name="",this._value="",this.defaultValue="",this.size="medium",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.clearable=!1,this.open=!1,this.hoist=!1,this.filled=!1,this.pill=!1,this.label="",this.placement="bottom",this.helpText="",this.form="",this.required=!1,this.getTag=t=>W`
      <sl-tag
        part="tag"
        exportparts="
              base:tag__base,
              content:tag__content,
              remove-button:tag__remove-button,
              remove-button__base:tag__remove-button__base
            "
        ?pill=${this.pill}
        size=${this.size}
        removable
        @sl-remove=${e=>this.handleTagRemove(e,t)}
      >
        ${t.getTextLabel()}
      </sl-tag>
    `,this.handleDocumentFocusIn=t=>{let e=t.composedPath();this&&!e.includes(this)&&this.hide()},this.handleDocumentKeyDown=t=>{let e=t.target,o=e.closest(".select__clear")!==null,r=e.closest("sl-icon-button")!==null;if(!(o||r)){if(t.key==="Escape"&&this.open&&!this.closeWatcher&&(t.preventDefault(),t.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),t.key==="Enter"||t.key===" "&&this.typeToSelectString===""){if(t.preventDefault(),t.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.emit("sl-input"),this.emit("sl-change")}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(t.key)){let a=this.getAllOptions(),s=a.indexOf(this.currentOption),i=Math.max(0,s);if(t.preventDefault(),!this.open&&(this.show(),this.currentOption))return;t.key==="ArrowDown"?(i=s+1,i>a.length-1&&(i=0)):t.key==="ArrowUp"?(i=s-1,i<0&&(i=a.length-1)):t.key==="Home"?i=0:t.key==="End"&&(i=a.length-1),this.setCurrentOption(a[i])}if(t.key&&t.key.length===1||t.key==="Backspace"){let a=this.getAllOptions();if(t.metaKey||t.ctrlKey||t.altKey)return;if(!this.open){if(t.key==="Backspace")return;this.show()}t.stopPropagation(),t.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),t.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=t.key.toLowerCase();for(let s of a)if(s.getTextLabel().toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(s);break}}}},this.handleDocumentMouseDown=t=>{let e=t.composedPath();this&&!e.includes(this)&&this.hide()}}get value(){return this._value}set value(t){this.multiple?t=Array.isArray(t)?t:t.split(" "):t=Array.isArray(t)?t.join(" "):t,this._value!==t&&(this.valueHasChanged=!0,this._value=t)}get validity(){return this.valueInput.validity}get validationMessage(){return this.valueInput.validationMessage}connectedCallback(){super.connectedCallback(),setTimeout(()=>{this.handleDefaultSlotChange()}),this.open=!1}addOpenListeners(){var t;document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn),"CloseWatcher"in window&&((t=this.closeWatcher)==null||t.destroy(),this.closeWatcher=new CloseWatcher,this.closeWatcher.onclose=()=>{this.open&&(this.hide(),this.displayInput.focus({preventScroll:!0}))})}removeOpenListeners(){var t;document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn),(t=this.closeWatcher)==null||t.destroy()}handleFocus(){this.hasFocus=!0,this.displayInput.setSelectionRange(0,0),this.emit("sl-focus")}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleLabelClick(){this.displayInput.focus()}handleComboboxMouseDown(t){let o=t.composedPath().some(r=>r instanceof Element&&r.tagName.toLowerCase()==="sl-icon-button");this.disabled||o||(t.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(t){t.key!=="Tab"&&(t.stopPropagation(),this.handleDocumentKeyDown(t))}handleClearClick(t){t.stopPropagation(),this.valueHasChanged=!0,this.value!==""&&(this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.emit("sl-clear"),this.emit("sl-input"),this.emit("sl-change")}))}handleClearMouseDown(t){t.stopPropagation(),t.preventDefault()}handleOptionClick(t){let o=t.target.closest("sl-option"),r=this.value;o&&!o.disabled&&(this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(o):this.setSelectedOptions(o),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.value!==r&&this.updateComplete.then(()=>{this.emit("sl-input"),this.emit("sl-change")}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){customElements.get("sl-option")||customElements.whenDefined("sl-option").then(()=>this.handleDefaultSlotChange());let t=this.getAllOptions(),e=this.valueHasChanged?this.value:this.defaultValue,o=Array.isArray(e)?e:[e],r=[];t.forEach(a=>r.push(a.value)),this.setSelectedOptions(t.filter(a=>o.includes(a.value)))}handleTagRemove(t,e){t.stopPropagation(),this.valueHasChanged=!0,this.disabled||(this.toggleOptionSelection(e,!1),this.updateComplete.then(()=>{this.emit("sl-input"),this.emit("sl-change")}))}getAllOptions(){return[...this.querySelectorAll("sl-option")]}getFirstOption(){return this.querySelector("sl-option")}setCurrentOption(t){this.getAllOptions().forEach(o=>{o.current=!1,o.tabIndex=-1}),t&&(this.currentOption=t,t.current=!0,t.tabIndex=0,t.focus())}setSelectedOptions(t){let e=this.getAllOptions(),o=Array.isArray(t)?t:[t];e.forEach(r=>r.selected=!1),o.length&&o.forEach(r=>r.selected=!0),this.selectionChanged()}toggleOptionSelection(t,e){e===!0||e===!1?t.selected=e:t.selected=!t.selected,this.selectionChanged()}selectionChanged(){var t,e,o;let r=this.getAllOptions();this.selectedOptions=r.filter(s=>s.selected);let a=this.valueHasChanged;if(this.multiple)this.value=this.selectedOptions.map(s=>s.value),this.placeholder&&this.value.length===0?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let s=this.selectedOptions[0];this.value=(t=s?.value)!=null?t:"",this.displayLabel=(o=(e=s?.getTextLabel)==null?void 0:e.call(s))!=null?o:""}this.valueHasChanged=a,this.updateComplete.then(()=>{this.formControlController.updateValidity()})}get tags(){return this.selectedOptions.map((t,e)=>{if(e<this.maxOptionsVisible||this.maxOptionsVisible<=0){let o=this.getTag(t,e);return W`<div @sl-remove=${r=>this.handleTagRemove(r,t)}>
          ${typeof o=="string"?Tu(o):o}
        </div>`}else if(e===this.maxOptionsVisible)return W`<sl-tag size=${this.size}>+${this.selectedOptions.length-e}</sl-tag>`;return W``})}handleInvalid(t){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(t)}handleDisabledChange(){this.disabled&&(this.open=!1,this.handleOpenChange())}attributeChangedCallback(t,e,o){if(super.attributeChangedCallback(t,e,o),t==="value"){let r=this.valueHasChanged;this.value=this.defaultValue,this.valueHasChanged=r}}handleValueChange(){if(!this.valueHasChanged){let o=this.valueHasChanged;this.value=this.defaultValue,this.valueHasChanged=o}let t=this.getAllOptions(),e=Array.isArray(this.value)?this.value:[this.value];this.setSelectedOptions(t.filter(o=>e.includes(o.value)))}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption()),this.emit("sl-show"),this.addOpenListeners(),await So(this),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)});let{keyframes:t,options:e}=yo(this,"select.show",{dir:this.localize.dir()});await wo(this.popup.popup,t,e),this.currentOption&&qf(this.currentOption,this.listbox,"vertical","auto"),this.emit("sl-after-show")}else{this.emit("sl-hide"),this.removeOpenListeners(),await So(this);let{keyframes:t,options:e}=yo(this,"select.hide",{dir:this.localize.dir()});await wo(this.popup.popup,t,e),this.listbox.hidden=!0,this.popup.active=!1,this.emit("sl-after-hide")}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,vo(this,"sl-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,vo(this,"sl-after-hide")}checkValidity(){return this.valueInput.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return this.valueInput.reportValidity()}setCustomValidity(t){this.valueInput.setCustomValidity(t),this.formControlController.updateValidity()}focus(t){this.displayInput.focus(t)}blur(){this.displayInput.blur()}render(){let t=this.hasSlotController.test("label"),e=this.hasSlotController.test("help-text"),o=this.label?!0:!!t,r=this.helpText?!0:!!e,a=this.clearable&&!this.disabled&&this.value.length>0,s=this.placeholder&&this.value&&this.value.length<=0;return W`
      <div
        part="form-control"
        class=${mt({"form-control":!0,"form-control--small":this.size==="small","form-control--medium":this.size==="medium","form-control--large":this.size==="large","form-control--has-label":o,"form-control--has-help-text":r})}
      >
        <label
          id="label"
          part="form-control-label"
          class="form-control__label"
          aria-hidden=${o?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <sl-popup
            class=${mt({select:!0,"select--standard":!0,"select--filled":this.filled,"select--pill":this.pill,"select--open":this.open,"select--disabled":this.disabled,"select--multiple":this.multiple,"select--focused":this.hasFocus,"select--placeholder-visible":s,"select--top":this.placement==="top","select--bottom":this.placement==="bottom","select--small":this.size==="small","select--medium":this.size==="medium","select--large":this.size==="large"})}
            placement=${this.placement}
            strategy=${this.hoist?"fixed":"absolute"}
            flip
            shift
            sync="width"
            auto-size="vertical"
            auto-size-padding="10"
          >
            <div
              part="combobox"
              class="select__combobox"
              slot="anchor"
              @keydown=${this.handleComboboxKeyDown}
              @mousedown=${this.handleComboboxMouseDown}
            >
              <slot part="prefix" name="prefix" class="select__prefix"></slot>

              <input
                part="display-input"
                class="select__display-input"
                type="text"
                placeholder=${this.placeholder}
                .disabled=${this.disabled}
                .value=${this.displayLabel}
                autocomplete="off"
                spellcheck="false"
                autocapitalize="off"
                readonly
                aria-controls="listbox"
                aria-expanded=${this.open?"true":"false"}
                aria-haspopup="listbox"
                aria-labelledby="label"
                aria-disabled=${this.disabled?"true":"false"}
                aria-describedby="help-text"
                role="combobox"
                tabindex="0"
                @focus=${this.handleFocus}
                @blur=${this.handleBlur}
              />

              ${this.multiple?W`<div part="tags" class="select__tags">${this.tags}</div>`:""}

              <input
                class="select__value-input"
                type="text"
                ?disabled=${this.disabled}
                ?required=${this.required}
                .value=${Array.isArray(this.value)?this.value.join(", "):this.value}
                tabindex="-1"
                aria-hidden="true"
                @focus=${()=>this.focus()}
                @invalid=${this.handleInvalid}
              />

              ${a?W`
                    <button
                      part="clear-button"
                      class="select__clear"
                      type="button"
                      aria-label=${this.localize.term("clearEntry")}
                      @mousedown=${this.handleClearMouseDown}
                      @click=${this.handleClearClick}
                      tabindex="-1"
                    >
                      <slot name="clear-icon">
                        <sl-icon name="x-circle-fill" library="system"></sl-icon>
                      </slot>
                    </button>
                  `:""}

              <slot name="suffix" part="suffix" class="select__suffix"></slot>

              <slot name="expand-icon" part="expand-icon" class="select__expand-icon">
                <sl-icon library="system" name="chevron-down"></sl-icon>
              </slot>
            </div>

            <div
              id="listbox"
              role="listbox"
              aria-expanded=${this.open?"true":"false"}
              aria-multiselectable=${this.multiple?"true":"false"}
              aria-labelledby="label"
              part="listbox"
              class="select__listbox"
              tabindex="-1"
              @mouseup=${this.handleOptionClick}
              @slotchange=${this.handleDefaultSlotChange}
            >
              <slot></slot>
            </div>
          </sl-popup>
        </div>

        <div
          part="form-control-help-text"
          id="help-text"
          class="form-control__help-text"
          aria-hidden=${r?"false":"true"}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};L.styles=[it,Wf,Uf];L.dependencies={"sl-icon":pt,"sl-popup":I,"sl-tag":ve};b([at(".select")],L.prototype,"popup",2);b([at(".select__combobox")],L.prototype,"combobox",2);b([at(".select__display-input")],L.prototype,"displayInput",2);b([at(".select__value-input")],L.prototype,"valueInput",2);b([at(".select__listbox")],L.prototype,"listbox",2);b([nt()],L.prototype,"hasFocus",2);b([nt()],L.prototype,"displayLabel",2);b([nt()],L.prototype,"currentOption",2);b([nt()],L.prototype,"selectedOptions",2);b([nt()],L.prototype,"valueHasChanged",2);b([w()],L.prototype,"name",2);b([nt()],L.prototype,"value",1);b([w({attribute:"value"})],L.prototype,"defaultValue",2);b([w({reflect:!0})],L.prototype,"size",2);b([w()],L.prototype,"placeholder",2);b([w({type:Boolean,reflect:!0})],L.prototype,"multiple",2);b([w({attribute:"max-options-visible",type:Number})],L.prototype,"maxOptionsVisible",2);b([w({type:Boolean,reflect:!0})],L.prototype,"disabled",2);b([w({type:Boolean})],L.prototype,"clearable",2);b([w({type:Boolean,reflect:!0})],L.prototype,"open",2);b([w({type:Boolean})],L.prototype,"hoist",2);b([w({type:Boolean,reflect:!0})],L.prototype,"filled",2);b([w({type:Boolean,reflect:!0})],L.prototype,"pill",2);b([w()],L.prototype,"label",2);b([w({reflect:!0})],L.prototype,"placement",2);b([w({attribute:"help-text"})],L.prototype,"helpText",2);b([w({reflect:!0})],L.prototype,"form",2);b([w({type:Boolean,reflect:!0})],L.prototype,"required",2);b([w()],L.prototype,"getTag",2);b([ut("disabled",{waitUntilFirstUpdate:!0})],L.prototype,"handleDisabledChange",1);b([ut(["defaultValue","value"],{waitUntilFirstUpdate:!0})],L.prototype,"handleValueChange",1);b([ut("open",{waitUntilFirstUpdate:!0})],L.prototype,"handleOpenChange",1);bo("select.show",{keyframes:[{opacity:0,scale:.9},{opacity:1,scale:1}],options:{duration:100,easing:"ease"}});bo("select.hide",{keyframes:[{opacity:1,scale:1},{opacity:0,scale:.9}],options:{duration:100,easing:"ease"}});L.define("sl-select");var _u=Y`
  :host {
    display: block;
    user-select: none;
    -webkit-user-select: none;
  }

  :host(:focus) {
    outline: none;
  }

  .option {
    position: relative;
    display: flex;
    align-items: center;
    font-family: var(--sl-font-sans);
    font-size: var(--sl-font-size-medium);
    font-weight: var(--sl-font-weight-normal);
    line-height: var(--sl-line-height-normal);
    letter-spacing: var(--sl-letter-spacing-normal);
    color: var(--sl-color-neutral-700);
    padding: var(--sl-spacing-x-small) var(--sl-spacing-medium) var(--sl-spacing-x-small) var(--sl-spacing-x-small);
    transition: var(--sl-transition-fast) fill;
    cursor: pointer;
  }

  .option--hover:not(.option--current):not(.option--disabled) {
    background-color: var(--sl-color-neutral-100);
    color: var(--sl-color-neutral-1000);
  }

  .option--current,
  .option--current.option--disabled {
    background-color: var(--sl-color-primary-600);
    color: var(--sl-color-neutral-0);
    opacity: 1;
  }

  .option--disabled {
    outline: none;
    opacity: 0.5;
    cursor: not-allowed;
  }

  .option__label {
    flex: 1 1 auto;
    display: inline-block;
    line-height: var(--sl-line-height-dense);
  }

  .option .option__check {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    visibility: hidden;
    padding-inline-end: var(--sl-spacing-2x-small);
  }

  .option--selected .option__check {
    visibility: visible;
  }

  .option__prefix,
  .option__suffix {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
  }

  .option__prefix::slotted(*) {
    margin-inline-end: var(--sl-spacing-x-small);
  }

  .option__suffix::slotted(*) {
    margin-inline-start: var(--sl-spacing-x-small);
  }

  @media (forced-colors: active) {
    :host(:hover:not([aria-disabled='true'])) .option {
      outline: dashed 1px SelectedItem;
      outline-offset: -1px;
    }
  }
`;var Et=class extends Q{constructor(){super(...arguments),this.localize=new St(this),this.isInitialized=!1,this.current=!1,this.selected=!1,this.hasHover=!1,this.value="",this.disabled=!1}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false")}handleDefaultSlotChange(){this.isInitialized?customElements.whenDefined("sl-select").then(()=>{let t=this.closest("sl-select");t&&t.handleDefaultSlotChange()}):this.isInitialized=!0}handleMouseEnter(){this.hasHover=!0}handleMouseLeave(){this.hasHover=!1}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false")}handleSelectedChange(){this.setAttribute("aria-selected",this.selected?"true":"false")}handleValueChange(){typeof this.value!="string"&&(this.value=String(this.value)),this.value.includes(" ")&&(console.error("Option values cannot include a space. All spaces have been replaced with underscores.",this),this.value=this.value.replace(/ /g,"_"))}getTextLabel(){let t=this.childNodes,e="";return[...t].forEach(o=>{o.nodeType===Node.ELEMENT_NODE&&(o.hasAttribute("slot")||(e+=o.textContent)),o.nodeType===Node.TEXT_NODE&&(e+=o.textContent)}),e.trim()}render(){return W`
      <div
        part="base"
        class=${mt({option:!0,"option--current":this.current,"option--disabled":this.disabled,"option--selected":this.selected,"option--hover":this.hasHover})}
        @mouseenter=${this.handleMouseEnter}
        @mouseleave=${this.handleMouseLeave}
      >
        <sl-icon part="checked-icon" class="option__check" name="check" library="system" aria-hidden="true"></sl-icon>
        <slot part="prefix" name="prefix" class="option__prefix"></slot>
        <slot part="label" class="option__label" @slotchange=${this.handleDefaultSlotChange}></slot>
        <slot part="suffix" name="suffix" class="option__suffix"></slot>
      </div>
    `}};Et.styles=[it,_u];Et.dependencies={"sl-icon":pt};b([at(".option__label")],Et.prototype,"defaultSlot",2);b([nt()],Et.prototype,"current",2);b([nt()],Et.prototype,"selected",2);b([nt()],Et.prototype,"hasHover",2);b([w({reflect:!0})],Et.prototype,"value",2);b([w({type:Boolean,reflect:!0})],Et.prototype,"disabled",2);b([ut("disabled")],Et.prototype,"handleDisabledChange",1);b([ut("selected")],Et.prototype,"handleSelectedChange",1);b([ut("value")],Et.prototype,"handleValueChange",1);Et.define("sl-option");var ku=Y`
  :host {
    --max-width: 20rem;
    --hide-delay: 0ms;
    --show-delay: 150ms;

    display: contents;
  }

  .tooltip {
    --arrow-size: var(--sl-tooltip-arrow-size);
    --arrow-color: var(--sl-tooltip-background-color);
  }

  .tooltip::part(popup) {
    z-index: var(--sl-z-index-tooltip);
  }

  .tooltip[placement^='top']::part(popup) {
    transform-origin: bottom;
  }

  .tooltip[placement^='bottom']::part(popup) {
    transform-origin: top;
  }

  .tooltip[placement^='left']::part(popup) {
    transform-origin: right;
  }

  .tooltip[placement^='right']::part(popup) {
    transform-origin: left;
  }

  .tooltip__body {
    display: block;
    width: max-content;
    max-width: var(--max-width);
    border-radius: var(--sl-tooltip-border-radius);
    background-color: var(--sl-tooltip-background-color);
    font-family: var(--sl-tooltip-font-family);
    font-size: var(--sl-tooltip-font-size);
    font-weight: var(--sl-tooltip-font-weight);
    line-height: var(--sl-tooltip-line-height);
    text-align: start;
    white-space: normal;
    color: var(--sl-tooltip-color);
    padding: var(--sl-tooltip-padding);
    pointer-events: none;
    user-select: none;
    -webkit-user-select: none;
  }
`;var lt=class extends Q{constructor(){super(),this.localize=new St(this),this.content="",this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.trigger="hover focus",this.hoist=!1,this.handleBlur=()=>{this.hasTrigger("focus")&&this.hide()},this.handleClick=()=>{this.hasTrigger("click")&&(this.open?this.hide():this.show())},this.handleFocus=()=>{this.hasTrigger("focus")&&this.show()},this.handleDocumentKeyDown=t=>{t.key==="Escape"&&(t.stopPropagation(),this.hide())},this.handleMouseOver=()=>{if(this.hasTrigger("hover")){let t=gi(getComputedStyle(this).getPropertyValue("--show-delay"));clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),t)}},this.handleMouseOut=()=>{if(this.hasTrigger("hover")){let t=gi(getComputedStyle(this).getPropertyValue("--hide-delay"));clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.hide(),t)}},this.addEventListener("blur",this.handleBlur,!0),this.addEventListener("focus",this.handleFocus,!0),this.addEventListener("click",this.handleClick),this.addEventListener("mouseover",this.handleMouseOver),this.addEventListener("mouseout",this.handleMouseOut)}disconnectedCallback(){var t;super.disconnectedCallback(),(t=this.closeWatcher)==null||t.destroy(),document.removeEventListener("keydown",this.handleDocumentKeyDown)}firstUpdated(){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition())}hasTrigger(t){return this.trigger.split(" ").includes(t)}async handleOpenChange(){var t,e;if(this.open){if(this.disabled)return;this.emit("sl-show"),"CloseWatcher"in window?((t=this.closeWatcher)==null||t.destroy(),this.closeWatcher=new CloseWatcher,this.closeWatcher.onclose=()=>{this.hide()}):document.addEventListener("keydown",this.handleDocumentKeyDown),await So(this.body),this.body.hidden=!1,this.popup.active=!0;let{keyframes:o,options:r}=yo(this,"tooltip.show",{dir:this.localize.dir()});await wo(this.popup.popup,o,r),this.popup.reposition(),this.emit("sl-after-show")}else{this.emit("sl-hide"),(e=this.closeWatcher)==null||e.destroy(),document.removeEventListener("keydown",this.handleDocumentKeyDown),await So(this.body);let{keyframes:o,options:r}=yo(this,"tooltip.hide",{dir:this.localize.dir()});await wo(this.popup.popup,o,r),this.popup.active=!1,this.body.hidden=!0,this.emit("sl-after-hide")}}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!this.open)return this.open=!0,vo(this,"sl-after-show")}async hide(){if(this.open)return this.open=!1,vo(this,"sl-after-hide")}render(){return W`
      <sl-popup
        part="base"
        exportparts="
          popup:base__popup,
          arrow:base__arrow
        "
        class=${mt({tooltip:!0,"tooltip--open":this.open})}
        placement=${this.placement}
        distance=${this.distance}
        skidding=${this.skidding}
        strategy=${this.hoist?"fixed":"absolute"}
        flip
        shift
        arrow
        hover-bridge
      >
        ${""}
        <slot slot="anchor" aria-describedby="tooltip"></slot>

        ${""}
        <div part="body" id="tooltip" class="tooltip__body" role="tooltip" aria-live=${this.open?"polite":"off"}>
          <slot name="content">${this.content}</slot>
        </div>
      </sl-popup>
    `}};lt.styles=[it,ku];lt.dependencies={"sl-popup":I};b([at("slot:not([name])")],lt.prototype,"defaultSlot",2);b([at(".tooltip__body")],lt.prototype,"body",2);b([at("sl-popup")],lt.prototype,"popup",2);b([w()],lt.prototype,"content",2);b([w()],lt.prototype,"placement",2);b([w({type:Boolean,reflect:!0})],lt.prototype,"disabled",2);b([w({type:Number})],lt.prototype,"distance",2);b([w({type:Boolean,reflect:!0})],lt.prototype,"open",2);b([w({type:Number})],lt.prototype,"skidding",2);b([w()],lt.prototype,"trigger",2);b([w({type:Boolean})],lt.prototype,"hoist",2);b([ut("open",{waitUntilFirstUpdate:!0})],lt.prototype,"handleOpenChange",1);b([ut(["content","distance","hoist","placement","skidding"])],lt.prototype,"handleOptionsChange",1);b([ut("disabled")],lt.prototype,"handleDisabledChange",1);bo("tooltip.show",{keyframes:[{opacity:0,scale:.8},{opacity:1,scale:1}],options:{duration:150,easing:"ease"}});bo("tooltip.hide",{keyframes:[{opacity:1,scale:1},{opacity:0,scale:.8}],options:{duration:150,easing:"ease"}});lt.define("sl-tooltip");var Mu={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var Pu=([t,e,o])=>{let r=document.createElementNS("http://www.w3.org/2000/svg",t);return Object.keys(e).forEach(a=>{r.setAttribute(a,String(e[a]))}),o?.length&&o.forEach(a=>{let s=Pu(a);r.appendChild(s)}),r},bi=(t,e={})=>{let r={...Mu,...e};return Pu(["svg",r,t])};var yi=[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"}],["path",{d:"M10 12h4"}]];var vi=[["path",{d:"M12 17V3"}],["path",{d:"m6 11 6 6 6-6"}],["path",{d:"M19 21H5"}]];var wi=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];var Si=[["path",{d:"M20 6 9 17l-5-5"}]];var Ci=[["path",{d:"m6 9 6 6 6-6"}]];var Ai=[["path",{d:"m15 18-6-6 6-6"}]];var Ti=[["path",{d:"m9 18 6-6-6-6"}]];var _i=[["path",{d:"m11 17-5-5 5-5"}],["path",{d:"m18 17-5-5 5-5"}]];var ki=[["path",{d:"m6 17 5-5-5-5"}],["path",{d:"m13 17 5-5-5-5"}]];var Ga=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"10",x2:"10",y1:"15",y2:"9"}],["line",{x1:"14",x2:"14",y1:"15",y2:"9"}]];var Mi=[["path",{d:"M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"}]];var Pi=[["rect",{width:"12",height:"12",x:"2",y:"10",rx:"2",ry:"2"}],["path",{d:"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6"}],["path",{d:"M6 18h.01"}],["path",{d:"M10 14h.01"}],["path",{d:"M15 6h.01"}],["path",{d:"M18 9h.01"}]];var Ei=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M6 12c0-1.7.7-3.2 1.8-4.2"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M18 12c0 1.7-.7 3.2-1.8 4.2"}]];var Di=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}]];var Vi=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];var Ka=[["path",{d:"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z"}]];var Li=[["line",{x1:"6",x2:"10",y1:"11",y2:"11"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"}]];var Oi=[["line",{x1:"22",x2:"2",y1:"12",y2:"12"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}],["line",{x1:"6",x2:"6.01",y1:"16",y2:"16"}],["line",{x1:"10",x2:"10.01",y1:"16",y2:"16"}]];var Ri=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"}]];var ja=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];var Bi=[["rect",{width:"8",height:"18",x:"3",y:"3",rx:"1"}],["path",{d:"M7 3v18"}],["path",{d:"M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z"}]];var Xa=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];var Fi=[["path",{d:"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"}],["path",{d:"M2 6h4"}],["path",{d:"M2 10h4"}],["path",{d:"M2 14h4"}],["path",{d:"M2 18h4"}],["path",{d:"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}]];var $i=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var zi=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var Ii=[["path",{d:"M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"}],["path",{d:"M16 16h5v5"}]];var Ni=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7"}]];var Hi=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"m16 16-1.9-1.9"}]];var Ui=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];var qi=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];var Ya=[["path",{d:"M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6"}],["path",{d:"m21 3-9 9"}],["path",{d:"M15 3h6v6"}]];var Wi=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"}]];var Gi=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var Wp={home:ja,games:Bi,notes:Fi,saves:Ni,want:Hi,search:Ui,tools:qi,heart:Ri,shuffle:Pi,right:Ti,left:Ai,close:Gi,folder:Vi,check:Si,plus:zi,disk:Oi,flag:Di,pad:Li,star:Wi,sync:Ii,download:vi,more:Ci,prev:_i,next:ki,box:yi,external:Ya,out:wi,disc:Ei,filter:Ka,cmd:Mi,pause:Ga,play:$i,loader:Xa},Ki={};window.ic=function(t,e=18){let o=t+e;if(Ki[o])return Ki[o];let r=bi(Wp[t]);return r.setAttribute("height",e),r.setAttribute("width",e),r.setAttribute("stroke-width","1.9"),r.setAttribute("aria-hidden","true"),Ki[o]=r.outerHTML};window.fx={animate:qs,stagger:zs,spring:Nt,EmblaCarousel:Rr};})();
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
lit-html/directive.js:
lit-html/directives/unsafe-html.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
lit-html/static.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/class-map.js:
lit-html/directives/if-defined.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lucide/dist/esm/defaultAttributes.js:
lucide/dist/esm/createElement.js:
lucide/dist/esm/icons/archive.js:
lucide/dist/esm/icons/arrow-down-to-line.js:
lucide/dist/esm/icons/arrow-up-right.js:
lucide/dist/esm/icons/check.js:
lucide/dist/esm/icons/chevron-down.js:
lucide/dist/esm/icons/chevron-left.js:
lucide/dist/esm/icons/chevron-right.js:
lucide/dist/esm/icons/chevrons-left.js:
lucide/dist/esm/icons/chevrons-right.js:
lucide/dist/esm/icons/circle-pause.js:
lucide/dist/esm/icons/command.js:
lucide/dist/esm/icons/dices.js:
lucide/dist/esm/icons/disc-3.js:
lucide/dist/esm/icons/flag.js:
lucide/dist/esm/icons/folder-open.js:
lucide/dist/esm/icons/funnel.js:
lucide/dist/esm/icons/gamepad-2.js:
lucide/dist/esm/icons/hard-drive.js:
lucide/dist/esm/icons/heart.js:
lucide/dist/esm/icons/house.js:
lucide/dist/esm/icons/library-big.js:
lucide/dist/esm/icons/loader-circle.js:
lucide/dist/esm/icons/notebook-pen.js:
lucide/dist/esm/icons/play.js:
lucide/dist/esm/icons/plus.js:
lucide/dist/esm/icons/refresh-ccw.js:
lucide/dist/esm/icons/save.js:
lucide/dist/esm/icons/scan-search.js:
lucide/dist/esm/icons/search.js:
lucide/dist/esm/icons/sliders-horizontal.js:
lucide/dist/esm/icons/square-arrow-out-up-right.js:
lucide/dist/esm/icons/star.js:
lucide/dist/esm/icons/x.js:
lucide/dist/esm/lucide.js:
  (**
   * @license lucide v0.545.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
