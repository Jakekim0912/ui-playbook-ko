(() => {
'use strict';
const rows=[["자동완성","seq",["카","카페라테 · 카모마일차"],"상품 검색창에 ‘카’ 한 글자를 써봐. 아직 고르지 않았는데 후보가 먼저 떠.","autocomplete"],["콤보박스","seq",["카","카페라테 선택","입력값: 카페라테"],"같은 상품 검색창에 ‘카’를 쓰고 후보 하나를 골라봐. 이번에는 추천이 아니라 선택한 값이 칸에 들어오는 게 핵심이야.","combobox"],["브레드크럼","seq",["홈","설정","알림"],"하단에서 설정을 누른 다음, 위쪽 경로에 ‘홈 › 설정’이 표시되는지 봐. 위쪽 ‘홈’을 눌러 돌아올 수 있어."],["페이지네이션","seq",["1 / 3","다음","2 / 3"],"쇼핑 목록에서 ‘다음’을 눌러봐. 상품 전체가 한 페이지 단위로 바뀌고 번호도 달라져."],["무한 스크롤","seq",["소식 1–6","목록 끝","소식 7–12 추가"],"파란 목록 안에서 맨 아래까지 내려봐. 새 페이지로 가지 않고 기존 소식 아래에 줄이 추가돼."],["필터 · 정렬","compare",["필터|음료만 남기기","정렬|남은 음료를 가격순으로"],"‘분류’를 음료로 바꾼 뒤 ‘순서’를 가격 낮은 순으로 바꿔봐. 처음에는 항목 수, 다음에는 나열 순서가 바뀌어."],["전역 탐색 · 하단 탐색","compare",["전역 탐색|홈 · 검색 · 설정","하단 탐색|같은 메뉴를 모바일 맨 아래에"],"예시 아래의 ‘검색’을 눌러봐. 화면이 바뀌어도 홈·검색·설정 메뉴는 그대로 남아."],["사이드바 · 드로어","compare",["사이드바|본문 옆에 항상 자리함","드로어|누를 때 오른쪽에서 본문 위로 열림"],"‘오른쪽 패널 열기’를 눌러봐. 왼쪽 사이드바는 그대로 있고, 새 패널은 오른쪽에서 본문을 덮어.","drawer"],["디스클로저 · 아코디언","compare",["디스클로저|고급 옵션 하나만 펼침","아코디언|계정 열기 → 알림을 열면 계정 닫힘"],"‘고급 옵션’을 펼친 뒤 ‘계정’과 ‘알림’을 차례로 눌러봐. 계정과 알림만 서로 영향을 줘.","accordion"],["스티키 · 고정 배치","compare",["스티키|스크롤하다 목록 맨 위에 붙음","고정|처음부터 정한 위치에 떠 있음"],"파란 목록 안을 스크롤해 봐. 위쪽 제목과 아래 ‘고정 버튼’이 어디에 붙어 있는지 비교해."],["그리드 · 거터","compare",["그리드|A·B가 같은 열 기준에 정렬","거터|A와 B 열 사이의 간격"],"‘갭’ 값을 올려봐. 카드 A·B의 배치 틀은 유지되고 둘 사이만 넓어져."],["패딩 · 마진 · 갭","compare",["패딩|카드 테두리 안쪽","마진|카드 묶음 바깥쪽","갭|카드 A와 B 사이"],"세 슬라이더를 하나씩 올려봐. 하늘색 안쪽, 연보라 바깥, A·B 사이 중 어디가 커지는지 확인해."],["시각적 위계","compare",["먼저 읽을 것|이번 주 지출","나중에 읽을 것|보조 정보"],"‘이번 주 지출’과 ‘보조 정보’ 중 어느 쪽이 먼저 눈에 들어오는지 봐. 글자 굵기와 명암이 달라."],["디자인 토큰","seq",["기본 강조색: 파랑","토큰 한 번 바꿈","두 카드 모두 초록"],"‘색상 토큰 전환’을 눌러봐. 카드마다 색을 따로 바꾸지 않아도 둘 다 함께 바뀌어."],["브레이크포인트 · 반응형","seq",["넓을 때: A | B","폭 줄이기","좁을 때: A 아래 B"],"‘가상 폭’을 줄여봐. 어느 지점에서 카드가 두 열에서 한 열로 바뀌는지 봐."],["라벨 · 플레이스홀더 · 도움말","compare",["라벨|이메일 주소","플레이스홀더|name@example.com","도움말|입력은 저장되지 않음"],"메일 주소를 입력해 봐. 칸 속 예시는 사라져도 칸 이름과 아래 도움말은 남아."],["인라인 검증","seq",["abc 입력","입력 검사","입력칸 아래에 오류"],"이메일 칸에 ‘abc’를 입력하고 검사해 봐. 페이지 상단이 아니라 잘못 입력한 칸 바로 아래에 오류가 떠.","validate"],["빈 상태 · 검색 결과 없음","compare",["빈 상태|할 일이 0개 → 첫 항목 추가","결과 없음|할 일은 있음 → 검색 조건 지우기"],"‘비어 있음’을 눌러 빈 목록과 샘플 추가를 봐. 검색 결과 없음은 이 사전에서 없는 단어를 검색하면 비교할 수 있어."],["오류 상태 · 재시도","seq",["불러오기 실패","다시 시도","목록이 돌아옴"],"‘오류’를 눌러 실패 상태를 만든 뒤 ‘다시 시도’를 눌러봐."],["진행률 · 불확정 로딩","compare",["진행률|40% 완료","불확정 로딩|불러오는 중… 남은 양 모름"],"가상 다운로드에서 %가 올라가는 걸 봐. ‘컨트롤’의 스피너는 남은 양을 알려주지 않는 예시야."],["비활성 · 읽기 전용","compare",["비활성|포커스도 받을 수 없음","읽기 전용|읽고 복사할 수 있지만 수정 불가"],"‘읽기 전용’ 칸의 글자는 드래그해 선택할 수 있어. ‘비활성’ 칸에는 커서를 넣을 수 없어."],["커맨드 팔레트","seq",["명령 검색 열기","새 프로젝트 검색","명령 실행"],"‘명령 검색 열기’에서 ‘새’를 입력하고 항목을 골라봐. 메뉴 위치를 몰라도 명령 자체를 찾을 수 있어."],["점진적 공개","seq",["기본 화면","고급 설정만 펼치기","필요할 때만 추가 옵션"],"‘고급 설정만 펼치기’를 눌러봐. 평소에는 숨겨 두는 옵션만 펼쳐져."],["되돌리기 · 확인창","compare",["되돌리기|삭제하고 나서 → 복원","확인창|삭제하기 전에 → 계속할지 질문"],"‘삭제’를 누르면 뒤늦게 되돌릴 수 있어. ‘복구할 수 없는 삭제’는 실행 전에 확인부터 받아."],["온보딩 · 기능 설명","compare",["온보딩|처음에 할 일 한 가지 안내","기능 설명|사용 중인 버튼 옆에서 다음 조작 안내"],"‘안내 시작’을 눌러봐. 설명이 뜰 때 어떤 실제 컨트롤을 강조하는지 봐."],["포커스 링 · 키보드 탐색","seq",["Tab 키","편집 가능 칸에 테두리","다음 Tab → 읽기 전용 칸"],"Tab 키를 눌러봐. 마우스가 움직이지 않아도 현재 키보드 입력을 받을 곳에 테두리가 생겨."],["토글 버튼 · 모드","compare",["토글|좋아요 켬 ↔ 끔","모드|편집 ↔ 미리보기: 이후 조작 방식이 달라짐"],"‘좋아요’를 두 번 눌러 상태가 남는지 봐. 편집·미리보기 전환은 ‘컨트롤’의 탭 예시에서 비교할 수 있어."],["낙관적 업데이트","seq",["좋아요 누름","응답 전 바로 ♥","저장 실패 → ♡로 복구"],"‘실패 상황 재현’을 켜고 ‘좋아요’를 눌러봐. 성공을 가정한 표시가 먼저 보였다가 실패하면 돌아가."],["툴바 · 컨텍스트 툴바","compare",["툴바|항상 볼 수 있는 기본 명령","컨텍스트 툴바|도형을 골랐을 때 채우기·윤곽선"],"도형 선택을 켰다 꺼봐. 내 선택에 맞춰 위쪽에 추가 메뉴가 나타났다 사라져."],["속성 패널 · 캔버스 · 스플리터","compare",["캔버스|도형을 다루는 가운데 공간","속성 패널|도형 설정이 보이는 오른쪽","스플리터|두 영역 사이에 잡아 끄는 선"],"예시 중앙과 오른쪽 패널 사이 경계선을 끌어봐. 도형이 아니라 두 영역의 폭이 달라져."],["컨텍스트 메뉴 · 드롭다운","compare",["컨텍스트 메뉴|도형 우클릭 → 이 도형의 명령","드롭다운|색상표 버튼 → 색 옵션 목록"],"도형을 우클릭하고, 컨트롤 예시에서 색상표 버튼도 눌러봐. 여는 대상과 위치가 달라."],["더보기 · 전체 메뉴 · 앱 모음","compare",["더보기 ⋯|이 항목에 대한 추가 명령","전체 메뉴 ☰|앱의 큰 메뉴","앱 모음 ⠿|다른 앱이나 도구 진입"],"모양이 다른 아이콘을 눌러봐. 점 세 개와 격자 아이콘이 같은 기능을 뜻하지는 않아."],["메뉴 아이콘의 다른 별명","compare",["도너|길이가 다른 세 줄","베지 버거|짧은 두 줄","슬라이더|손잡이가 달린 조정선"],"예시에서 ‘도너’와 ‘베지 버거’를 차례로 눌러봐. 개발에 요청할 땐 별명에 ‘필터’처럼 역할도 적어줘."],["스위치 · 체크박스 · 라디오","compare",["스위치|눈금선 켬 / 끔","체크박스|주석과 이미지 둘 다 선택","라디오|가로 또는 세로 하나만"],"눈금선을 켜고 주석·이미지를 둘 다 체크한 뒤, 가로·세로를 골라봐. 선택을 몇 개 유지하는지 비교해."],["탭 · 세그먼트","compare",["탭|레이어 ↔ 속성: 보이는 내용 교체","세그먼트|편집 ↔ 미리보기: 선택한 모드 전환"],"레이어·속성을 눌러 내용이 바뀌는 걸 보고, 편집·미리보기에서 활성 모드도 바꿔봐."],["툴팁 · 팝오버","compare",["툴팁|도움말 위에 두기 → 짧은 설명","팝오버|색상표 누르기 → 고를 수 있는 옵션"],"도움말을 가리키거나 누른 뒤 색상표를 눌러봐. 하나는 읽기만, 하나는 안의 색을 선택할 수 있어."],["모달 · 바텀시트","compare",["모달|뒤 화면 조작이 잠김","바텀시트|화면 아래쪽에서 열림"],"‘모달’과 ‘바텀시트’를 차례로 열어봐. 이 예시에서는 둘 다 뒤 화면 조작을 막지만 위치가 달라."],["토스트 · 스낵바","compare",["토스트|저장했어요","스낵바|삭제했어요 · 되돌리기"],"예시의 저장과 삭제를 각각 눌러봐. 삭제 알림에는 방금 동작을 되돌리는 버튼이 있어.","toast"],["칩 · 배지","compare",["칩|‘사진만’을 눌러 목록을 거름","배지|알림 3: 숫자를 보여줌"],"‘사진만’을 눌러 목록을 거르고 ‘알림 3’ 숫자와 비교해봐."],["스피너 · 스켈레톤","compare",["스피너|◌ 처리 중임을 표시","스켈레톤|▰ ▰ 콘텐츠가 놓일 자리 표시"],"스피너와 스켈레톤을 번갈아 눌러봐. 하나는 진행 중이라는 신호, 다른 하나는 채워질 모양을 먼저 보여줘."],["스테퍼 · 슬라이더","compare",["스테퍼|+ 한 번 → 1.0pt에서 1.5pt","슬라이더|손잡이 밀기 → 투명도를 범위 안에서 선택"],"선 굵기 + 버튼을 한 번 누른 뒤 투명도 손잡이를 밀어봐. 굵기는 한 단계씩, 투명도는 범위 안에서 바뀌어."],["호버 · 포커스 · 선택","compare",["호버|마우스가 올라감","포커스|Tab으로 키 입력 대상이 됨","선택|편집할 대상을 클릭해서 고름"],"Tab으로 입력 칸에 테두리가 생기는 걸 봐. 셀 실습에서는 클릭하거나 드래그해서 별도로 선택해 봐."],["히트 영역 · 인라인 편집","compare",["히트 영역|얇은 선 옆을 눌러도 잡힘","인라인 편집|제목을 누른 그 자리에서 수정"],"선 바로 옆을 눌러도 선택되는지 보고, ‘시험 결과’를 눌러 새 창 없이 이름을 수정해 봐."],["드래그 앤 드롭 · 마키 선택 · 스냅","compare",["드래그 앤 드롭|A를 잡고 옮기기","마키 선택|빈 곳에서 사각형을 그려 함께 선택","스냅|중앙 기준선 근처에서 딱 맞음"],"A를 중앙선에 가까이 옮긴 뒤, 빈 곳을 끌어 A와 B를 함께 선택해 봐."],["탭 · 길게 누르기 · 두 번 탭","compare",["탭|한 번 터치","길게 누르기|떼지 않고 잠깐 유지","두 번 탭|짧은 간격으로 연속 두 번"],"회색 영역에서 세 가지를 직접 하거나 해당 버튼을 눌러 결과 문구를 비교해 봐."],["스와이프 · 밀어서 삭제 · 가장자리 스와이프","compare",["스와이프|카드 넘기기","밀어서 삭제|항목 밀기 → 삭제","가장자리 스와이프|화면 끝에서 시작 → 뒤로"],"‘스와이프’, ‘밀어서 삭제’, ‘가장자리’를 차례로 눌러 어떤 결과로 이어지는지 봐."],["핀치 확대 · 당겨서 새로고침","compare",["핀치|두 손가락 사이를 벌려 확대","당겨서 새로고침|목록 맨 위에서 아래로 당겨 갱신"],"‘핀치’와 ‘당겨 새로고침’ 버튼을 눌러 화면 크기와 데이터 갱신의 차이를 봐."],["이즈 인","motion",["처음 느림","끝에 가까울수록 빠름"],"재생 후 점의 첫 절반과 마지막 절반 속도를 비교해.","in"],["이즈 아웃","motion",["처음 빠름","목표 직전에 감속"],"재생을 눌러봐. 점이 시작하자마자 멀리 가지만 끝에 다가갈수록 느려져.","out"],["스프링","motion",["목표를 살짝 지나침","탄성 있게 제자리"],"재생 후 점이 목표 위치를 한 번 지나쳤다가 돌아오는 순간을 봐.","spring"],["바운스","motion",["바닥으로 내려옴","두 번 작게 튐"],"점이 바닥에 닿을 때 방향이 짧게 바뀌는지 봐.","bounce"],["순차 등장","motion",["첫 카드","둘째 카드","셋째 카드"],"재생 후 카드들이 같은 순간이 아니라 짧은 시간차로 나타나는지 봐.","stagger"],["페이드","motion",["흐리게","선명하게"],"점의 위치 대신 투명도만 변하는 걸 봐.","fade"],["슬라이드","motion",["화면 밖","옆에서 들어옴"],"나타날 때 위치가 옆에서 안으로 바뀌는 걸 봐.","slide"],["줌 전환","motion",["작은 크기","큰 크기"],"중심이 큰 폭으로 이동하지 않고 크기가 바뀌는 걸 봐.","zoom"],["공유 요소 전환","motion",["목록의 작은 카드","상세 화면의 같은 카드"],"같은 카드가 사라지고 다른 카드로 교체되는 대신, 연결된 채 이동하고 커지는지 봐.","shared"]];
const entries=new Map(rows.map(([term,...info])=>[term,info]));
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const starts={
  autocomplete:['‘카’ 입력해 보기','입력 전 · 후보 없음','<span class="ge-pop">상품 검색</span>'],
  combobox:['후보 열기','입력값: 카','<span class="ge-pop">카 ▾</span>'],
  drawer:['드로어 열기','왼쪽 사이드바는 그대로','<span class="ge-side">사이드바</span><span>본문</span>'],
  accordion:['알림 열기','현재 열린 항목: 계정','<b class="is-open">▾ 계정</b><b>› 알림</b>'],
  validate:['abc 검사하기','아직 오류가 표시되지 않음','<span>abc</span>'],
  toast:['저장과 삭제 비교','아직 알림 없음','<span>알림이 여기 나타나요</span>']
};
const motionKinds=new Set(['in','out','spring','bounce','stagger','fade','slide','zoom','shared']);
const initial=(k)=>starts[k]?.[2]??(
  k==='stagger'?'<b>01</b><b>02</b><b>03</b>':
  ['fade','slide','zoom'].includes(k)?'<b class="ge-pop">같은 요소</b>':
  k==='shared'?'<b class="ge-moving">카드 A</b><b>상세 위치</b>':
  '<span class="ge-demo-dot"></span><i></i>'
);
const live=(k)=>k?'<div class="ge-live" data-ge="'+k+'"><div class="ge-stage" data-kind="'+k+'" aria-hidden="true">'+initial(k)+'</div><button type="button" data-ge-play>'+esc(starts[k]?.[0]??'▶ 카드에서 재생')+'</button><output class="ge-state" aria-live="polite">'+esc(starts[k]?.[1]??'움직임을 바로 비교해 보세요.')+'</output></div>':'';
function render(term){
  const e=entries.get(term);if(!e)return '';
  const [style,steps,note,k]=e;
  const list=steps.map(x=>{const [label,detail]=x.split('|');return '<li class="ge-step">'+(detail?'<strong>'+esc(label)+'</strong><span>'+esc(detail)+'</span>':esc(label))+'</li>';}).join('');
  return '<figure class="ge-figure ge-'+style+'"><figcaption>'+ (style==='compare'?'한눈에 비교':style==='motion'?'움직임의 순서':'상황 예시')+'</figcaption><ul class="ge-steps">'+list+'</ul>'+live(k)+'</figure><p class="ge-watch"><b>예시에서 볼 것</b> · '+esc(note)+'</p>';
}
function callout(target,term){
  document.querySelector('.ge-callout')?.remove();
  const e=entries.get(term);if(!e||!target)return;
  const tip=document.createElement('div');
  tip.className='ge-callout';
  const name=document.createElement('strong');name.textContent='지금 보는 용어: '+term;
  tip.append(name,document.createTextNode(e[2]));
  const container=target.closest('.tile,.lab,section')||target;
  const head=container.querySelector('h2,h3');
  if(head)head.after(tip);else container.prepend(tip);
  requestAnimationFrame(()=>{if(!tip.isConnected)return;const top=tip.getBoundingClientRect().top;if(top<8||top>=innerHeight*.65)tip.scrollIntoView({block:'start'});});
}
const animated=new WeakMap();
function runMotion(stage,k){
  if(!Element.prototype.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return false;
  (animated.get(stage)||[]).forEach(a=>a.cancel());
  const a=stage.firstElementChild,d=Math.max(0,stage.clientWidth*.84-14);
  const move=(x,y=0)=>'translate('+x+'px,'+y+'px)';
  const frame=(x,y,offset)=>({transform:move(x,y),offset});
  let out;
  switch(k){
    case 'in':case 'out':
      out=[a.animate([{transform:move(0)},{transform:move(d)}],{duration:1100,easing:k==='in'?'ease-in':'ease-out',fill:'forwards'})];break;
    case 'spring':
      out=[a.animate([frame(0,0,0),frame(d*1.06,0,.63),frame(d*.96,0,.79),frame(d*1.025,0,.90),frame(d,0,1)],{duration:1050,fill:'forwards'})];break;
    case 'bounce':
      out=[a.animate([frame(d*.45,-14,0),frame(d*.45,17,.36),frame(d*.45,-4,.54),frame(d*.45,17,.72),frame(d*.45,8,.86),frame(d*.45,17,1)],{duration:1050,fill:'forwards'})];break;
    case 'stagger':
      out=[...stage.children].map((el,i)=>el.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:380,delay:i*235,fill:'backwards'}));break;
    case 'fade':
      out=[a.animate([{opacity:0},{opacity:1}],{duration:900})];break;
    case 'slide':
      out=[a.animate([{transform:move(stage.clientWidth*.6)},{transform:'none'}],{duration:760,easing:'ease-out'})];break;
    case 'zoom':
      out=[a.animate([{transform:'scale(.48)'},{transform:'scale(1.45)'}],{duration:770,easing:'ease-out',fill:'forwards'})];break;
    case 'shared':
      out=[a.animate([{transform:'none'},{transform:move(stage.clientWidth*.49)+' scale(1.25)'}],{duration:850,easing:'ease-in-out',fill:'forwards'})];break;
  }
  animated.set(stage,out||[]);return true;
}
document.addEventListener('click',e=>{
  const btn=e.target.closest('[data-ge-play]');
  if(!btn)return;
  const root=btn.closest('[data-ge]'), key=root.dataset.ge, stage=root.querySelector('.ge-stage'), out=root.querySelector('output');
  if(motionKinds.has(key)){
    out.textContent=runMotion(stage,key)?'재생했어요 · 다시 눌러 확인할 수 있어요.':'모션 줄이기 설정으로 움직임 대신 위 단계가 표시돼요.';
    return;
  }
  const count=(Number(root.dataset.step||0)+1)%(key==='combobox'||key==='toast'?3:2);
  root.dataset.step=String(count);
  if(!count){stage.innerHTML=initial(key);btn.textContent=starts[key][0];out.textContent=starts[key][1];return;}
  let [message,label,html]=({
    autocomplete:['‘카’를 입력하자 카페라테와 카모마일차가 추천됐어요. 아직 선택하지 않았어요.','초기 상태로','<span class="ge-pop">카</span><b>카페라테 · 카모마일차</b>'],
    combobox:count===1?['후보가 열렸어요. ‘카페라테 선택’을 누르면 값이 확정돼요.','카페라테 선택','<span class="ge-pop">카 ▾</span><b>카페라테</b>']:['선택한 카페라테가 입력값이 됐어요.','초기 상태로','<span class="ge-pop">입력값: 카페라테</span>'],
    drawer:['사이드바는 그대로. 오른쪽 설정이 본문 위에 열렸어요.','드로어 닫기','<span class="ge-side">사이드바</span><span>본문</span><b class="ge-pop">오른쪽 설정</b>'],
    accordion:['알림을 열자 기존 계정 항목은 닫혔어요.','계정 다시 열기','<b>› 계정</b><b class="is-open">▾ 알림</b>'],
    validate:['오류가 입력칸 바로 옆에 나타났어요.','오류 지우기','<span>abc</span><strong>이메일에 @가 필요해요</strong>'],
    toast:count===1?['토스트: 저장됐다는 소식만 보여줘요.','삭제 알림 보기','<b class="ge-pop">저장했어요</b>']:['스낵바: 삭제 알림과 ‘되돌리기’ 동작을 같이 보여줘요.','초기 상태로','<b class="ge-pop">삭제했어요 · 되돌리기</b>']
  })[key];
  stage.innerHTML=html;out.textContent=message;btn.textContent=label;
});
window.UIPlaybookExamples={render,callout};
})();