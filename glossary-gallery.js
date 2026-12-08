(() => {
'use strict';
const $=id=>document.getElementById(id), desk=$('finder'), host=$('dd-selected'), listNode=$('findresults'), library=$('dd-library'), input=$('findterm');
const gallery=window.UIGallery, reduced=matchMedia('(prefers-reduced-motion: reduce)');
const mobile={matches:true};
const sections=Array.from(library.querySelectorAll(':scope > section'));
const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let data,active=null,savedDetail=false,openedBy=null;
let wanted=new URL(location.href).searchParams.get('term');
function url(term,hash,replace=true){
 const u=new URL(location.href);
 if(term)u.searchParams.set('term',term);else u.searchParams.delete('term');
 u.hash=hash;
 if(u.href!==location.href)history[replace?'replaceState':'pushState'](null,'',u);
}
function seek(term){return data?.list.find(({r})=>r[1]===term)??data?.list.find(x=>x.base===term);}
const featured=['토스트','스낵바','스피너','스켈레톤','모달','바텀시트'];
let paused=reduced.matches;
const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('wg-on',!paused&&e.isIntersecting)),{threshold:.15}):null;
function list(){
 observer?.disconnect();
 const entries=data.list.slice(0,data.limit);
 listNode.innerHTML=entries.length?entries.map(({r:[g,ko,en]})=>'<button type="button" class="wg-card" data-wg-group="'+safe(g)+'" data-dd-term="'+safe(ko)+'"'+(ko===active?' aria-current="true"':'')+'><span class="wg-shot">'+gallery.art(ko)+'</span><span class="wg-caption"><span><strong>'+safe(ko)+'</strong><small>'+safe(en)+'</small></span><span class="wg-arrow" aria-hidden="true">›</span></span></button>').join(''):'<div class="dd-empty"><strong>일치하는 용어가 없어요.</strong><br>짧은 단어로 다시 찾아보세요.<br><button type="button" data-dd-clear>조건 지우기</button></div>';
 $('findcount').textContent=data.list.length+'개';
 $('moreResults').hidden=data.list.length<=data.limit;
 if(!paused)listNode.querySelectorAll('.wg-card').forEach(el=>observer?.observe(el));
}
function prep(next){
 const q=next.original;let rows=next.list.flatMap(x=>{
  const variants=Object.entries(gallery.variants).filter(([,v])=>v.base===x.r[1]);
  return variants.length?variants.map(([k,v])=>({...x,base:x.r[1],r:[x.r[0],k,v.en,v.desc]})):[x];
 });
 if(q){const exact=rows.filter(x=>x.base&&[x.r[1],x.r[2].toLowerCase()].includes(q));if(exact.length)rows=exact;}
 if(!q&&!next.group){const rank=term=>featured.includes(term)?featured.indexOf(term):100;rows.sort((a,b)=>rank(a.r[1])-rank(b.r[1]));}
 return {...next,list:rows};
}
function detail(){
 const index=data.list.findIndex(({r})=>r[1]===active);
 if(index<0){host.innerHTML='<p class="dd-meaning">검색어나 분야를 바꾸면 용어의 예시를 볼 수 있어요.</p>';return;}
 const {r:[group,ko,en,description],base}=data.list[index];
 const v=gallery.variants[ko];
 const preview=v?'<div class="wg-big" data-wg-variant="'+safe(ko)+'"><div class="wg-shot">'+gallery.art(ko,false)+'</div><button type="button" data-wg-try>'+safe(v.verb)+'</button>'+(ko==='스낵바'?'<button type="button" data-wg-undo hidden>되돌리기</button>':'')+'<output aria-live="polite">버튼을 눌러 동작을 확인해 보세요.</output></div>':(window.UIPlaybookExamples?.render(ko)||'');
 host.innerHTML='<div class="dd-panehead"><div><p class="dd-kicker">'+safe(data.tags[group][0])+' · '+(index+1)+' / '+data.list.length+'</p><h2 id="dd-term-title" tabindex="-1">'+safe(ko)+'</h2><p class="dd-en">'+safe(en)+'</p></div><div class="dd-browse" role="group" aria-label="용어 이동"><button type="button" data-dd-move="-1" aria-label="이전 용어"'+(index===0?' disabled':'')+'>‹</button><button type="button" data-dd-move="1" aria-label="다음 용어"'+(index===data.list.length-1?' disabled':'')+'>›</button></div></div>'+
   preview+'<p class="dd-meaning">'+safe(description)+'</p><a class="dd-open" href="#'+safe(data.tags[group][1])+'">전체 실습 열기 ↗</a>';
 host.querySelector('.dd-open')?.setAttribute('data-dd-term-demo',base||ko);
 window.enhanceLinks?.();
 const link=host.querySelector('.dd-open');
 if(link){link.textContent='전체 실습 열기 ↗';link.onclick=null;}
}
function showSelected(ko,explicit,focus=true){
 if(!seek(ko))return;
 let index=data.list.findIndex(({r})=>r[1]===ko);
 while(index>=data.limit&&!$('moreResults').hidden)$('moreResults').click();
 const was=desk.hasAttribute('data-mobile-detail');
 active=ko;
 if(explicit){
  desk.setAttribute('data-mobile-detail','');
  url(active,'finder',!mobile.matches||was);
 }
 list();detail();
 const pick=listNode.querySelector('[aria-current=true]');
 if(pick&&!mobile.matches&&pick.offsetTop>listNode.scrollTop+listNode.clientHeight)pick.scrollIntoView({block:'nearest'});
 if(focus){const heading=$('dd-term-title');heading?.focus({preventScroll:true});if(mobile.matches)desk.scrollIntoView({block:'start'});}
}
function openList(focus=true,changeURL=true){
 desk.removeAttribute('data-mobile-detail');
 if(changeURL)url(null,'finder');
 if(focus){const row=listNode.querySelector('[aria-current=true]')||input;row.focus({preventScroll:true});row.scrollIntoView({block:'center'});}
}
function reveal(id='',term=null,setURL=true){
 const t=id?document.getElementById(id):null;
 if(id&&(!t||!library.contains(t)))return false;
 const part=t?.closest('section');
 savedDetail=desk.hasAttribute('data-mobile-detail');
 desk.hidden=true;library.hidden=false;
 library.toggleAttribute('data-single',Boolean(part));
 sections.forEach(s=>s.hidden=Boolean(part&&s!==part));
 if(setURL)url(term,part?id:'gd-examples',false);
 if(term&&t&&window.UIPlaybookExamples){
   window.UIPlaybookExamples.callout(t,term);
   const index=data?.motion?.findIndex(v=>v[0]===term)??-1;
   if(index!==-1){$('motionType').selectedIndex=index;$('motionType').dispatchEvent(new Event('change'));}
 }
 const target=(t?.closest('.tile,.lab')||t||$('dd-lib-title'));
 if(!target.hasAttribute('tabindex'))target.setAttribute('tabindex','-1');
 target.focus({preventScroll:true});
 target.scrollIntoView({block:'start'});
 return true;
}
function closeLibrary(setURL=true,focus=true){
 library.hidden=true;desk.hidden=false;sections.forEach(s=>s.hidden=false);
 if(setURL)url(savedDetail?active:null,'finder');
 if(focus){
  const target=openedBy?.isConnected?openedBy:(!mobile.matches||savedDetail?($('dd-term-title')||input):input);
  target.focus({preventScroll:true});target.scrollIntoView({block:'center'});
 }
 openedBy=null;
}
window.GlossaryDesk={update(next){
 const first=!data;
 data=prep(next);
 const prev=active;
 const matchingWanted=first&&wanted&&seek(wanted);
 active=(matchingWanted?matchingWanted.r[1]:seek(active)?.r[1]||data.list[0]?.r[1])??null;
 if(matchingWanted){desk.setAttribute('data-mobile-detail','');}
 if(!active)desk.removeAttribute('data-mobile-detail');
 list();
 if(first||prev!==active||!host.firstElementChild||host.dataset.count!==String(data.list.length)){
  detail();host.dataset.count=String(data.list.length);
 }
}};
if(window.glossaryDeskInput)window.GlossaryDesk.update(window.glossaryDeskInput);
listNode.addEventListener('click',e=>{
 const b=e.target.closest('[data-dd-term]');
 if(b)showSelected(b.dataset.ddTerm,true);
 else if(e.target.closest('[data-dd-clear]'))$('clearFind').click();
});
function motionControl(){
 const ctrl=$('wg-motion');
 ctrl.setAttribute('aria-pressed',String(paused));ctrl.textContent=paused?'모션 켜기':'모션 끄기';
 ctrl.title=paused?'움직이는 썸네일 재생':'움직이는 썸네일 멈추기';
}
$('wg-motion').addEventListener('click',()=>{paused=!paused;motionControl();list();});
reduced.addEventListener?.('change',()=>{paused=reduced.matches;motionControl();list();});
document.querySelectorAll('[data-group]').forEach(b=>b.addEventListener('click',()=>{
 $('filterterm').value=b.dataset.group;$('filterterm').dispatchEvent(new Event('change'));
}));
motionControl();
host.addEventListener('click',e=>{
 const play=e.target.closest('[data-wg-try],[data-wg-undo]');
 if(play){
  const area=play.closest('[data-wg-variant]'),k=area.dataset.wgVariant,v=gallery.variants[k];
  const isOn=area.dataset.on==='yes',on=!isOn&&!play.matches('[data-wg-undo]');
  area.dataset.on=on?'yes':'no';
  area.classList.toggle('wg-playing',on&&!paused);
  area.querySelector('.wg-shot').innerHTML=gallery.art(k,on);
  area.querySelector('output').textContent=on?v.state:play.matches('[data-wg-undo]')?'삭제를 되돌렸어요.':'처음 상태로 돌아왔어요.';
  area.querySelector('[data-wg-try]').textContent=on?'다시 보기 / 초기화':v.verb;
  const undo=area.querySelector('[data-wg-undo]');if(undo){undo.hidden=!on;if(!on&&play===undo)area.querySelector('[data-wg-try]').focus();}
  return;
 }

 const b=e.target.closest('[data-dd-move]');
 if(b){const i=data.list.findIndex(({r})=>r[1]===active);const next=data.list[i+Number(b.dataset.ddMove)];if(next)showSelected(next.r[1],true);return;}
 const a=e.target.closest('[data-dd-term-demo]');
 if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 e.preventDefault();openedBy=a;reveal(a.hash.slice(1),a.dataset.ddTerm);
});
$('dd-to-index').addEventListener('click',()=>openList());
$('dd-open-library').addEventListener('click',e=>{openedBy=e.currentTarget;reveal();});
$('dd-close-library').addEventListener('click',()=>closeLibrary());
library.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 const id=a.hash.slice(1);
 if(!document.getElementById(id)||!library.contains(document.getElementById(id)))return;
 e.preventDefault();
 const label=a.getAttribute('aria-label')?.replace(' 실습으로 이동','');
 reveal(id,label||null);
});
function hashView(){
 let id=location.hash.slice(1);try{id=decodeURIComponent(id)}catch{}
 const term=new URL(location.href).searchParams.get('term');
 if(id==='gd-examples'){reveal('',null,false);return;}
 if(id&&id!=='finder'&&id!=='main'&&reveal(id,term,false))return;
 if(!library.hidden)closeLibrary(false,false);
 if(term&&seek(term)){desk.setAttribute('data-mobile-detail','');active=seek(term).r[1];list();detail();}
 else if(!term&&mobile.matches&&desk.hasAttribute('data-mobile-detail'))openList(false,false);
}
window.addEventListener('popstate',hashView);
window.addEventListener('hashchange',hashView);
hashView();
})();