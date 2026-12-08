(() => {
'use strict';
const $=id=>document.getElementById(id), desk=$('finder'), host=$('dd-selected'), listNode=$('findresults'), library=$('dd-library'), input=$('findterm');
const mobile=matchMedia('(max-width:760px)');
const sections=Array.from(library.querySelectorAll(':scope > section'));
const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let data,active=null,savedDetail=false,openedBy=null,forceActive=false;
let wanted=new URL(location.href).searchParams.get('term');
function url(term,hash,replace=true){
 const u=new URL(location.href);
 if(term)u.searchParams.set('term',term);else u.searchParams.delete('term');
 u.hash=hash;
 if(u.href!==location.href)history[replace?'replaceState':'pushState'](null,'',u);
}
function seek(term){return data?.list.find(({r})=>r[1]===term);}
function list(){
 const entries=data.list.slice(0,data.limit);
 listNode.innerHTML=entries.length?entries.map(({r:[g,ko,en]})=>'<button type="button" class="dd-row" data-dd-term="'+safe(ko)+'"'+(ko===active?' aria-current="true"':'')+'><span><strong>'+safe(ko)+'</strong><small>'+safe(en)+'</small></span><span aria-hidden="true">›</span></button>').join(''):'<div class="dd-empty"><strong>일치하는 용어가 없어요.</strong><br>짧은 단어로 다시 찾아보세요.<br><button type="button" data-dd-clear>조건 지우기</button></div>';
}
function detail(){
 const index=data.list.findIndex(({r})=>r[1]===active);
 if(index<0){host.innerHTML='<p class="dd-meaning">검색어나 분야를 바꾸면 용어의 예시를 볼 수 있어요.</p>';return;}
 const [group,ko,en,description]=data.list[index].r;
 host.innerHTML='<div class="dd-panehead"><div><p class="dd-kicker">'+safe(data.tags[group][0])+' · '+(index+1)+' / '+data.list.length+'</p><h2 id="dd-term-title" tabindex="-1">'+safe(ko)+'</h2><p class="dd-en">'+safe(en)+'</p></div><div class="dd-browse" role="group" aria-label="용어 이동"><button type="button" data-dd-move="-1" aria-label="이전 용어"'+(index===0?' disabled':'')+'>‹</button><button type="button" data-dd-move="1" aria-label="다음 용어"'+(index===data.list.length-1?' disabled':'')+'>›</button></div></div>'+
   (window.UIPlaybookExamples?.render(ko)||'')+'<p class="dd-meaning">'+safe(description)+'</p><a class="dd-open" href="#'+safe(data.tags[group][1])+'">전체 실습 열기 ↗</a>';
 host.querySelector('.dd-open')?.setAttribute('data-dd-term-demo',ko);
 window.enhanceLinks?.();
 const link=host.querySelector('.dd-open');
 if(link){link.textContent='전체 실습 열기 ↗';link.onclick=null;}
}
function showSelected(ko,explicit,focus=true){
 if(!seek(ko))return;
 let index=data.list.findIndex(({r})=>r[1]===ko);
 while(index>=data.limit&&!$('moreResults').hidden)$('moreResults').click();
 const was=desk.hasAttribute('data-mobile-detail');
 active=ko;forceActive=explicit;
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
 desk.removeAttribute('data-mobile-detail');forceActive=false;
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
  const target=openedBy?.isConnected?openedBy:($('dd-term-title')||input);
  target.focus({preventScroll:true});target.scrollIntoView({block:'center'});
 }
 openedBy=null;
}
window.GlossaryDesk={update(next){
 const first=!data;
 data=next;
 const prev=active;
 const matchingWanted=first&&wanted&&seek(wanted);
 active=(matchingWanted?wanted:seek(active)?active:next.list[0]?.r[1])??null;
 if(matchingWanted){desk.setAttribute('data-mobile-detail','');forceActive=true;}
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
host.addEventListener('click',e=>{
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
 if(term&&seek(term)){desk.setAttribute('data-mobile-detail','');active=term;list();detail();}
 else if(!term&&mobile.matches&&desk.hasAttribute('data-mobile-detail'))openList(false,false);
}
window.addEventListener('popstate',hashView);
window.addEventListener('hashchange',hashView);
hashView();
})();