(() => { const data=[
 ['패널 열기','갑자기 나타남','오른쪽에서 이어서 열림','같은 패널인데 오른쪽에서 들어오면 어디서 열린 건지 눈으로 따라가기 쉬워.','panel'],
 ['속도 곡선','일정한 속도 · Linear','처음은 빠르게 · Ease-out','둘 다 1초야. 오른쪽은 초반에 더 많이 이동하고 끝에 갈수록 느려져.','ease'],
 ['카드 등장','한꺼번에 나타남','차례대로 나타남','0.16초씩 어긋나게 나타나서, 1 → 2 → 3 순으로 보기 쉬워.','stagger'],
 ['완료 표시','텍스트만 바뀜','체크가 짧게 강조됨','완료 상태는 양쪽 모두 보여. 오른쪽은 짧은 움직임으로 바뀐 순간을 강조해.','check']
 ];
 const frame=(kind)=>kind==='panel'?'<span class="ml-opener">배치</span><div class="ml-panel">배치 옵션<span></span><span></span></div>':kind==='ease'?'<div class="ml-track"></div><div class="ml-dot"></div>':kind==='stagger'?'<div class="ml-trio"><span class="ml-tile" style="--i:0">1</span><span class="ml-tile" style="--i:1">2</span><span class="ml-tile" style="--i:2">3</span></div>':'<div class="ml-confirm">✓ 저장 완료</div>';
 document.querySelectorAll('[data-motion-lab]').forEach((root,i)=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let index=0, timer=null, playing=false;
 root.className='motion-lab';
 root.innerHTML='<h2>움직임으로 보는 UI 전후</h2><p>같은 동작을 왼쪽·오른쪽에서 비교해봐. 아래 버튼으로 다른 움직임도 바로 볼 수 있어.</p><div class="ml-steps" role="group" aria-label="모션 예시 선택">'+data.map((d,k)=>'<button type="button" data-example="'+k+'" aria-pressed="'+(k===0)+'">'+d[0]+'</button>').join('')+'</div><div class="ml-grid" aria-label="적용 전후 화면"><div class="ml-side ml-before"><strong class="ml-label"></strong><div class="ml-stage" aria-hidden="true"></div></div><div class="ml-side ml-after"><strong class="ml-label"></strong><div class="ml-stage" aria-hidden="true"></div></div></div><div class="ml-control"><button type="button" data-replay>↻ 다시 재생</button><button type="button" data-stop hidden>정지</button><span class="ml-stop">'+(reduced.matches?'움직임 줄이기 설정에 따라 자동 재생은 꺼져 있어.':'처음에 두 번만 자동 재생돼.')+'</span></div><p class="ml-caption" aria-live="polite"></p>';
 const cap=root.querySelector('.ml-caption'), replay=root.querySelector('[data-replay]'), stop=root.querySelector('[data-stop]');
 const clear=()=>{clearTimeout(timer);timer=null;playing=false;root.classList.remove('ml-running');stop.hidden=true;};
 function play(n=1,manual=false){clear();if(reduced.matches&&!manual)return;if(manual)root.setAttribute('data-user-play','');else root.removeAttribute('data-user-play');playing=true;stop.hidden=false;
 const run=(left)=>{if(!playing)return;root.classList.remove('ml-running');void root.offsetWidth;root.classList.add('ml-running');timer=setTimeout(()=>{if(left>1)run(left-1);else clear();},1180);};run(n);}
 function select(k,manual){index=k;const d=data[k];root.querySelectorAll('[data-example]').forEach((b,j)=>b.setAttribute('aria-pressed',String(k===j)));root.querySelector('.ml-before .ml-label').textContent='전 · '+d[1];root.querySelector('.ml-after .ml-label').textContent='후 · '+d[2];root.querySelectorAll('.ml-stage').forEach(el=>el.innerHTML=frame(d[4]));cap.textContent=d[3];play(manual?1:2,manual);}
 root.addEventListener('click',e=>{const b=e.target.closest('[data-example]');if(b)select(Number(b.dataset.example),true);});
 replay.addEventListener('click',()=>play(1,true));stop.addEventListener('click',()=>{clear();replay.focus();});
 const first=data[index];root.querySelector('.ml-before .ml-label').textContent='전 · '+first[1];root.querySelector('.ml-after .ml-label').textContent='후 · '+first[2];root.querySelectorAll('.ml-stage').forEach(el=>el.innerHTML=frame(first[4]));cap.textContent=first[3];
 if(!reduced.matches){const observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){observer.disconnect();if(!root.hasAttribute('data-user-play'))play(2);}}, {threshold:.55});observer.observe(root.querySelector('.ml-grid'));}
 });})();