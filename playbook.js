(() => {
const bench=document.querySelector('[data-rd-bench]');
if(!bench)return;
const scenes=[...bench.querySelectorAll('.rd-scene')],tabs=[...bench.querySelectorAll('[data-demo]')],caption=bench.querySelector('.rd-explain'),status=bench.querySelector('[role=status]');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const demos={
panel:{html:'<div class="panel">필터 설정<i></i><i></i></div>',copy:'전: 설정 창이 바로 나타나요. 후: 오른쪽에서 들어와 어디서 열렸는지 보여줘요.',effect:(s,el,after)=>el.animate(after?[{opacity:0,transform:'translateX(85%)'},{opacity:1,transform:'none'}]:[{opacity:1},{opacity:1}],{duration:550,easing:after?'cubic-bezier(.18,.75,.22,1)':'linear'})},
speed:{html:'<i class="rd-lane"></i><i class="rd-dot"></i>',copy:'둘 다 1초예요. 전: 같은 속도로 이동. 후: 빠르게 출발하고 도착 직전에 감속해요.',effect:(s,el,after)=>el.animate([{transform:'translateX(0)'},{transform:'translateX('+Math.max(0,s.clientWidth*.86-21)+'px)'}],{duration:1000,easing:after?'cubic-bezier(.16,1,.3,1)':'linear',fill:'forwards'})},
list:{html:'<div class="rd-stack"><i></i><i></i><i></i></div>',copy:'전: 카드가 한꺼번에 나와요. 후: 위에서부터 차례로 나타나 읽는 순서를 보여줘요.',effect:(s,el,after)=>[...el.children].map((x,i)=>x.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:410,delay:after?i*220:0,fill:'backwards'}))},
done:{html:'<div class="rd-chip">✓ 저장 완료</div>',copy:'전: 완료 표시가 바로 떠요. 후: 배지가 짧게 커졌다 돌아와 변경을 알아채기 쉬워요.',effect:(s,el,after)=>el.animate(after?[{opacity:0,transform:'scale(.65)'},{opacity:1,transform:'scale(1.17)',offset:.62},{transform:'scale(1)'}]:[{opacity:1},{opacity:1}],{duration:500})}
};
let started=false,key='panel',timer,animations=[];
function stop(){clearTimeout(timer);animations.forEach(a=>a.cancel());animations=[];}
function render(){stop();const d=demos[key];scenes.forEach(s=>s.innerHTML=d.html);caption.textContent=d.copy;}
function play(explicit=false){started=true;render();if(typeof scenes[0].animate!=='function'||(reduce.matches&&!explicit))return;animations=scenes.flatMap((s,i)=>demos[key].effect(s,key==='speed'?s.lastElementChild:s.firstElementChild,Boolean(i)));status.textContent='비교 재생 중';timer=setTimeout(()=>{status.textContent='비교 재생 완료';},1100);}
tabs.forEach(t=>t.addEventListener('click',()=>{key=t.dataset.demo;tabs.forEach(x=>x.setAttribute('aria-pressed',String(x===t)));play(true);}));
bench.querySelector('.rd-play').addEventListener('click',()=>play(true));
bench.querySelector('.rd-stop').addEventListener('click',()=>{started=true;render();status.textContent='정지됨';});
reduce.addEventListener?.('change',()=>{render();status.textContent='재생 준비';});
render();
if(!reduce.matches&&'IntersectionObserver' in window){const view=new IntersectionObserver(entries=>{if(entries.some(e=>e.intersectionRatio>=.55)){view.disconnect();if(!started)play();}}, {threshold:.55});view.observe(bench);}
})();