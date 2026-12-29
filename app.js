const $=s=>document.querySelector(s), modal=$('dialog'),main=$('main')
const female=new URLSearchParams(location.search).get('cast')==='f'
const names=[...(female?['한지연','권태인','이소해']:['한정우','권태오','이수호']),'류해담','미등록','서지우','남도현','신다온','윤하람']
const [A,B,C,D]=names
const keys=['상견례프리패스 유죄인간 인간반장 전생에물개','말수절약형 축구에진심 인간삼각대 우리애착해요','천재개발자 분위기메이커 승부욕없음 아무튼없음','항상절전모드 미모는열일중 데이터수집중 해온에온걸환영해','프로필제출좀 제발 읽씹금지 기다릴게','윤슬의실세 추진력만렙 우리들의대장 충성충성','카메라의아버지 장비에진심 평소엔천사 가끔무서움','자기애만렙 '+(female?'오늘도잘생김':'오늘도예쁨')+' 연애는언제쯤 본인요청','걸어다니는기자단 카메라덕후 사모부성덕 정보력무엇']
const school=['2학년 5반 · 반장','2학년 3반','2학년 5반 · 부반장','2학년 3반','2학년 3반','3학년','3학년','1학년','1학년']
const clubRoles=['','부부장','홈페이지 관리자','','','부장','장비 담당','','']
const memberImages=['jungwoo','taeo','suho','haedam',null,'jiwoo','dohyeon','daon','haram']
const bio=[
['10.10',female?171:189,'수영, 풍경 사진','단것, 아이들, 드라마','폭력, 날벌레, 좁고 어두운 곳','좋은 풍경 발견하면 알려 줘. 같이 찍으러 가자!'],
['07.17',female?166:186,'축구, 인물 사진','고단백 음식, 동물, 클래식 음악(특히 바이올린)','꽃, 물놀이, 더위','사진 필요하면 말해. 찍어 줄게.'],
['04.05',female?158:187,'프로그래밍, 게임, 야간 러닝','게임, 고양이, 레드불','쓴 것, 독서','오류 제보 환영! 키워드에 대한 항의는 반려합니다ㅋㅋ'],
['12.31',female?173:192,'복싱','강아지, 잠, 과일, 생과일주스','매운 음식, 천둥번개, 숨바꼭질','잘 부탁해. …이 정도면 됐지?'],
[null,null,null,null,null,null],
[null,null,null,'후배들과 함께하는 동아리 활동',null,'신입들 환영해! 궁금한 거 있으면 언제든 물어봐.'],
[null,null,null,'카메라 장비','장비 함부로 다루는 것','모르는 건 물어봐. 장비는 빌린 자리에 돌려놓고.'],
[null,null,'셀카, 인물 사진 보정','칭찬',null,'선배들, 잘 부탁드려요♡ 제 사진은 제가 보정할게요!'],
[null,null,'사진 촬영','카메라, 윤슬 선배들',null,'선배님들!! 많이 가르쳐 주세요! 열심히 하겠습니다!']]
const schedule=[
['3월','02 개학 · 전학생 전입','05 학급 임원 선출','08–12 부원 모집','15 합격자 발표','17 첫 정기 모임','24 학력평가','27 출사 · 개항장과 자유공원'],
['4월','09 에버랜드 봄 소풍','27–30 중간고사'],['5월','14 체육대회 · 축구·농구 결승','22 출사 · 영종도 해변'],['6월','09 학력평가','29–7.2 기말고사'],['7월','16 방학식','17–8.16 여름방학'],['8월','17 개학','25 학력평가 예정','31–9.3 제주도 수학여행'],['9월','11 출사 · 송도 센트럴파크','14–16 추석 연휴','28–10.1 중간고사'],['10월','19 학력평가 예정','29 해온제 부스 설치','30 해온제 · 즉석사진 부스'],['11월','01 재량휴업','18 수능 · 고2 휴업','20 출사 · 월미도와 인천항'],['12월','07–10 기말고사','22–24 사진전 · 사진집 발간','31 방학식'],['2028년 1월','01–30 겨울방학','31 개학'],['2월','04 종업식']]
const books=['해온의 사계','청춘, 우리','윤슬이 담은 해온','해온의 자취','한 해의 온도','해온, 그해의 기록','어제의 우리','우리의 계절']
const shots=[
[1,'봄이 한 발 먼저','27.03.16',0,'학교생활','별관 쪽은 벌써 분홍빛.'],
[3,'수평선을 따라서','27.03.10',2,'자유작품','오늘도 하교는 조금 돌아서.'],
[8,'눈 오던 날','27.01.12',5,'자유작품','소리가 다 사라진 오후.'],
[5,'불이 켜지는 시간','26.11.21',0,'정기출사','해가 지고 나서도 한참을 서 있었다.'],
[6,'마지막 손님','26.10.30',1,'축제','사진부 부스 마감 직전.'],
[2,'여름의 끝','26.07.11',6,'정기출사','배 한 척이 지나갈 때까지.'],
[4,'결승선 너머','26.05.15',1,'체육대회','다들 물 마시러 갔다.'],
[7,'첫눈 같던 꽃비','26.04.10',2,'소풍','버스 오기 5분 전!'],
[9,'마지막 종례','26.12.31',5,'학교생활','1학년 두 반이 함께 남긴 겨울방학식 단체 사진.'],
[10,'사진부도 한 장!','26.10.30',6,'축제','해온제 부스 마감 후. '+A+', '+B+', '+C+'도 모처럼 카메라 앞에.'],
[11,'뒤돌아본 순간','26.10.30',2,'축제','접이식 의자를 다 접고 나서야 불렀다. 구석에서 돌아보는 '+B+'.'],
[12,'같은 자리, 1초 전','26.10.30',2,'축제','다 같이 바다를 보던 순간. 아직 아무도 뒤돌아보지 않았다.']]
// Explicit sale permissions. Publication consent alone does not authorize prints.
const sales=[6,9,7,12,null,5,18,8,58,186,97,14]
const printable=i=>Number.isInteger(sales[i])
const sold=i=>sales[i]+(db.orders||[]).reduce((total,t)=>total+(typeof t==='string'&&t.startsWith(number(i)+' ')?Number(t.split(' × ').pop())||0:0),0)
const recent=shots.map((_,i)=>i).sort((a,b)=>shots[b][2].localeCompare(shots[a][2]))
const posts=[
['1초 차이인데 왜 97장이나 팔린 거예요?','03.17','어제 저녁엔 81장이었는데 오늘 아침엔 97장… 바로 전 사진은 아직 14장이던데. 누가 밤새 16장 산 거예요? ㅋㅋ', [['윤하람','두 장 번갈아 보세요. 오른쪽 끝에 '+B+' 선배만 뒤돌아봐요.'],['익명','잠깐. 요즘 그 선배 좋아한다는 애 혹시…'],[C,'16명이 한 장씩 샀을 수도 있잖아 ㅋㅋ 숫자만 보고 실명 추측은 금지!']]],

['키워드는 본인이 직접 단 거예요??','03.16','분위기메이커까진 알겠는데 #승부욕없음 #아무튼없음 이건 대체 ㅋㅋㅋ',[[C,'네! 제가 직접 달았습니다.'],['익명','아뇨 각자 자기 거요 ㅋㅋㅋ'],[C,'제 건 제가 달았고요.'],[C,'나머지도 제가 달았습니다.'],[B,'그럼 지우는 것도 네가 해라.'],[C,'현재 관리자가 부재중입니다.']]],
['사진부 화보집 만들어 주세요','03.16','가격은 얼마든지 괜찮습니다.',[[C,'사진집은 12월에 나옵니다!'],['익명','사진부가 찍은 사진 말고 사진부를 찍은 사진이요.'],[C,'아.']]],
['2학년 합격자 그 전학생 맞음?','03.15','이번에 딱 한 자리 났다던데.',[['윤하람','저도 내일모레 처음 봬요!']]],
['부원 단독 사진은 구매 못 하나요?','03.15','진지하게 궁금합니다.',[[C,'다섯 명 중 네 명이 반대했습니다.'],['익명','한 명은 누군데요?'],[C,'저요.']]],
['카메라 꼭 있어야 하나요?','03.08','입문자도 받아주시나요?',[['남도현','당연하지. 부실에 공용 카메라 있어.']]]]
const notices=[['새로운 계절을 함께할 여섯 명의 부원을 소개합니다!','03.15','1학년 신다온, 윤하람 외 세 명과 2학년 류해담의 합류를 환영합니다.\n\n3월 17일 수요일 6교시, 별관 최상층 사진부실에서 만나요. 카메라는 없어도 됩니다. 간식은 가져오셔도 됩니다.'],['2027학년도 윤슬 활동 일정','03.05','격주 수요일 6–7교시 정기 모임. 시험과 학교 행사가 우선이며 출사 일정은 날씨에 따라 변경될 수 있습니다.'],['신입생 및 2학년 추가 모집 마감','03.12','3월 8–12일 지원서 및 면접 접수 마감. 1학년 5명, 2학년 결원 1명. 촬영 경험과 장비 소유 여부는 무관합니다.']]
const nav={home:'홈',about:'윤슬 소개',members:'부원 소개',gallery:'갤러리',archive:'연간사진집',store:'인화 신청',notice:'공지사항',board:'자유게시판'}
const fmt=(s,f)=>s.map(f).join(''), esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const btn=(label,act,cl='chip')=>`<button type="button" class="${cl}" onclick="${act}">${label}</button>`
const ring=i=>`<button class="ring" aria-label="기록 확인" onclick="record(${i})">◎</button>`
function pop(html,secret=false){
 modal.className=secret?'secret':''
 modal.innerHTML='<button class="close" aria-label="닫기" onclick="modal.close()">×</button>'+html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
modal.onclick=e=>{if(e.target.closest('a'))modal.close()}
$('#edition').textContent=female?'♀ 여성판':'♂ 남성판'
$('#edition').title='등장인물 버전 전환'
$('#edition').onclick=()=>location.search=female?'?cast=m':'?cast=f'
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('show'))
$('#foot').innerHTML=`<b>윤슬　·　해온고등학교 사진부</b><br>인천광역시 중구　별관 최상층<br>지도교사 오혜진　 부장 서지우　 부부장 ${B}　 장비 담당 남도현<br>홈페이지 관리 ${btn(C,'member(2)','')}<br>홈페이지 이용 중 발생한 오류는 관리자에게 알려주세요. ${ring(4)}<br>© 2027 YUNSEUL. All rights reserved.`
function recordPast(season,name,years,origin,gender,work) {
 return `<div class="record-past"><b>${season}　${name}</b><div>${years}</div><div>${origin} · ${gender} · ${work}</div></div>`
}
function record(i){
 const info=[
 `당신과는 태어날 때부터 함께한 소꿉친구임. 열 살 이후 서로가 전생 기억자임을 인지함. 각자의 전생을 대략적으로 공유했으며 서로의 버팀목이 되어 왔음. 전생의 인연은 없음.<hr>${recordPast('봄','살림 (Salim)','1798–1830','아랍권','남성','노예 신분')}${recordPast('여름','미즈노 치요 (水野千代)','1901–1978','일본','여성','조선 독립 지원 활동')}`,
 `당신과는 봄생에서 연인 관계였음. 현생에서는 고1부터 윤슬에서 함께 활동했으며 고2에 처음 같은 반이 됨. 당신은 고1 때 ${B}${female?'을':'를'} 알아보았으나, 상대는 전생을 기억하지 못함.<hr>${recordPast('봄','줄리언 베일 (Julian Vale)','1902–1938','영국','남성','바이올리니스트')}`,
 `당신과는 고1 때 ${A}${female?'을':'를'} 통해 친해진 사진부 친구임.<hr>이전 기록이 없습니다.`,
 `당신과는 3월 2일 전학 당일 처음 만난 같은 반 친구임.<hr>PREVIOUS LIFE　[ DATA UNAVAILABLE ]<p id="fail">기록을 불러올 수 없습니다.</p>${btn('RETRY',"document.getElementById('fail').textContent='정보가 부족합니다.'")}`,
 `해온고 2학년 3반 · 윤슬 부원<hr>봄　1930년 해외여행 중 요트가 전복되었습니다. 선체에 갇힌 당신은 익사했으며, 연인 줄리언 베일은 살아남았습니다. 이번 생에서 그의 이름은 ${B}입니다.<hr>여름　처음으로 전생의 기억이 각성했습니다.<hr>가을　열 살 이후 전생의 기억을 되찾았습니다.<br>현재 기록 중…`
 ]
 pop(`<b>◎　SYSTEM ERROR</b><hr>${i===4?'YOUR SOUL RECORD':names[i]}<br>SEASON　${['가을','여름','봄','겨울','가을'][i]}　/　혼륜 ${[3,2,1,4,3][i]}겹<br>MEMORY　${['ACTIVE','INACTIVE','N/A','UNKNOWN','ACTIVE'][i]}<hr>${info[i]}`,true)
}
function portrait(i){
 if(!female&&memberImages[i])return `<img class="member-photo" src="assets/members/m-${memberImages[i]}.webp" alt="${names[i]} 프로필 사진" loading="lazy" decoding="async">`
 return `<span class="portrait member-placeholder" style="--bg:linear-gradient(145deg,transparent,#0f345c78),url(${art([3,4,6,8,0,1,5,2,7][i])})">${(female?['JY','TI','SH','HD','?','JW','DH','DO','HR']:['JW','TO','SH','HD','?','JW','DH','DO','HR'])[i]}</span>`
}
function memberRole(i){return clubRoles[i]?`<span class="club-role">${clubRoles[i]}</span>`:''}
function memberTags(i){return `<span class="member-tags">${fmt(keys[i].split(' '),key=>`<span>#${esc(key)}</span>`)}</span>`}
function member(i){
 const [day,cm,hobby,like,dislike,note]=bio[i]
 const facts=[['학급',school[i]],['생일',day],['키',cm?cm+'cm':null],['취미',hobby],['좋아하는 것',like],['싫어하는 것',dislike]]
 pop(`<div class="member-profile"><div class="member-heading"><h2>${names[i]}</h2>${memberRole(i)}</div>${portrait(i)}${i===4?'<p class="profile-reminder">프로필 사진을 등록해 주세요.</p>':''}${memberTags(i)}<dl class="member-info">${fmt(facts.filter(([,value])=>value),([label,value])=>`<dt>${label}</dt><dd>${esc(value)}</dd>`)}</dl>${note?`<div class="note"><small>한 줄 소개</small>${esc(note)}</div>`:'<div class="note"><small>관리자 메시지</small>야…… 너만 보내면 된다니까?</div>'}<div class="spread">${btn('개인 갤러리 ↗','byMember('+i+')')}${i<5?ring(i):''}</div></div>`)
}
function members(){return fmt([[0,1,2,3,4],[5,6],[7,8]],(ids,j)=>`<section><h2>${[2,3,1][j]}학년</h2><div class="grid member-grid">${fmt(ids,i=>btn(portrait(i)+`<span class="member-heading"><b>${names[i]}</b>${memberRole(i)}</span>`+memberTags(i),'member('+i+')','tile member-card'))}</div></section>`)}
let db={},key='yunseul-'+female
try{db=JSON.parse(localStorage.getItem(key))||{}}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(db))}catch{alert('브라우저 저장이 제한되어 이번 화면에서만 유지됩니다.')}}
const reactions=id=>db[id]||={comments:[],vote:0}
function talk(id,items=[]){
 const d=reactions(id)
 return `<div class="row">${[1,-1].map(v=>btn((v===1?'♡ 좋아요 '+(82+Number(id.slice(1))*3):'싫어요 2').replace(/\d+$/,m=>+m+(d.vote===v)), "vote('"+id+"',"+v+")",d.vote===v?'chip on':'chip')).join('')} 댓글 ${items.length+d.comments.length}</div>${fmt([...items,...d.comments.map(v=>['나',v])],([a,b])=>`<div class="line"><small>${a}${a===C?' · 관리자':''}</small>${esc(b)}</div>`)}<form onsubmit="comment(event,'${id}')"><input name="msg" aria-label="댓글" maxlength="250" placeholder="댓글 쓰기" required><button class="solid">등록</button></form><p class="hint">내 댓글과 반응은 이 브라우저에만 저장됩니다.</p>`
}
function refresh(id){id[0]==='p'?photo(+id.slice(1)):post(+id.slice(1))}
function vote(id,v){const d=reactions(id);d.vote=d.vote===v?0:v;save();refresh(id)}
function comment(e,id){e.preventDefault();const m=e.target.msg.value.trim();if(m){reactions(id).comments.push(m);save();refresh(id);modal.scrollTop=modal.scrollHeight}}
function post(i,notice=false){
 const [title,date,body,comments]=(notice?notices:posts)[i]
 pop(`<small>2027.${date}　·　${notice?C+' 관리자':'익명'}</small><h2>${title}</h2><div class="note">${body}</div>${!notice&&i===0?'<div class="row">'+btn('1초 전','photo(11)')+btn('뒤돌아본 순간','photo(10)')+'</div>':''}${notice?i===1?calendar():btn('부원 소개 →',"modal.close();location.hash='members'"):talk('b'+i,comments)}`)
}
function list(notice=false,limit=10){return fmt((notice?notices:posts).slice(0,limit),([t,d],i)=>btn(`<small>${d}</small>${t}<span>↗</span>`,'post('+i+','+notice+')','line'))}
const number=i=>'YS-'+shots[i][2].replaceAll('.','')+'-'+String(i+1).padStart(2,'0')
function photo(i){
 const [img,t,d,k,ev,note]=shots[i]
 pop(`<small>${number(i)}　·　${ev}</small><h2>${t}</h2><a href="${art(img)}" download="${number(i)}.jpg"><img class="wide" alt="${t}" src="${art(img)}"></a><div class="spread">${btn(names[k]+' · 20'+d,'member('+k+')','')}${printable(i)?btn('누적 '+sold(i)+'장 · 인화 신청','order('+i+')'):'<small>전시 전용</small>'}</div><p>${note}</p>${i===10||i===11?'<div class="row">'+btn('다른 순간 보기','photo('+(21-i)+')')+btn('관련 게시글','post(0)')+'</div>':''}${talk('p'+i,i===4?[['익명','이거 찍은 사람도 좀 찍어 주세요.'],[C,'시도해 봤는데 카메라 뺏겼습니다.']]:[])}`)
}
function tiles(ids){return `<div class="grid">${fmt(ids,i=>btn(`<img src="${art(shots[i][0])}" alt="${shots[i][1]}"><b>${shots[i][1]}</b><small>${names[shots[i][3]]}　·　${shots[i][2]}</small>`,'photo('+i+')','tile'))}</div>`}
let person=-1,eventType='전체',sort=0
function byMember(i){modal.close();person=i;eventType='전체';location.hash='#gallery';render()}
const options=(arr,current)=>fmt(arr,(v,i)=>`<option value="${i}" ${i===current?'selected':''}>${v}</option>`)
function gallery(){
 const events=['전체',...new Set(shots.map(s=>s[4]))]
 let ids=recent.filter(i=>(person<0||shots[i][3]===person)&&(eventType==='전체'||eventType===shots[i][4]))
 if(sort)ids.sort((a,b)=>score(b)-score(a))
 function score(i){const d=reactions('p'+i);return sort===1?3*i+(d.vote===1):d.comments.length+(i===4?2:0)}
 return `<div class="row"><select aria-label="행사별" onchange="eventType=this.selectedOptions[0].text;render()">${options(events,events.indexOf(eventType))}</select><select aria-label="촬영자" onchange="person=this.value-1;render()">${options(['모든 촬영자',...names],person+1)}</select><select aria-label="정렬" onchange="sort=+this.value;render()">${options(['최신순','인기순','댓글순'],sort)}</select></div>${ids.length?tiles(ids):'<p>아직 등록된 사진이 없습니다.</p>'+btn('전체 보기','byMember(-1)')}`
}
function cover(i){
 const year=2020+i
 return i<7?`<img class="archive-cover" src="assets/yearbooks/${year}.webp" width="960" height="1440" alt="${year}년 윤슬 연간사진집 《${books[i]}》 표지" loading="lazy" decoding="async">`:`<span class="cover archive-upcoming"><span>YUNSEUL　/　${year}</span><strong>${books[i]}</strong><span>발간 예정</span></span>`
}
function book(i){pop(`<div style="max-width:290px;margin:auto">${cover(i)}</div><p>${i===7?'2027년 12월 발간 예정 · 올해의 이야기를 담아가는 중입니다.':(2020+i)+'년 12월 발간 · 윤슬 연간사진집'}</p>${i===7?'':btn('사진집 신청','order('+(shots.length+i)+')')}`)}
const products=[...shots.map((s,i)=>number(i)+' '+s[1]),...books.slice(0,7).map((v,i)=>(2020+i)+' '+v)]
const eligible=i=>Number.isInteger(i)&&i>=0&&i<products.length&&(i>=shots.length||printable(i))
function order(i=0){
 if(!eligible(i))return
 pop(`<h2>인화 · 사진집 신청</h2><p>윤슬 부실 수령용 모의 신청입니다. 실제 주문이나 결제는 발생하지 않습니다.</p><form onsubmit="submitOrder(event)"><label>품목<select name="item">${fmt(products,(v,k)=>eligible(k)?'<option value="'+k+'" '+(k===i?'selected':'')+'>'+v+'</option>':'')}</select></label><label>수량<input name="qty" type="number" min="1" max="20" value="1" required></label><button class="solid">신청서 저장</button></form>`)
}
function submitOrder(e){e.preventDefault();const f=e.target,i=Number(f.elements.namedItem('item').value),qty=Number(f.qty.value)
 if(!eligible(i)||!Number.isInteger(qty)||qty<1||qty>20)return
 ;(db.orders||=[]).push(products[i]+' × '+qty);save();modal.close();location.hash='#store';render()}
let bestselling=true
function store(){
 const ids=recent.filter(printable)
 if(bestselling)ids.sort((a,b)=>sold(b)-sold(a))
 return `<p>사진에 나온 모두가 판매에 동의한 컷만 인화합니다. 구매자는 비공개이며 수량은 누적 인화 매수입니다.</p>
 <div class="row">${btn('판매순','bestselling=true;render()',bestselling?'chip on':'chip')}${btn('최신순','bestselling=false;render()',bestselling?'chip':'chip on')}${btn('연간사진집 보기',"location.hash='archive'")}</div>
 <div class="grid">${fmt(ids,i=>`<article>${btn('<img alt="'+shots[i][1]+'" src="'+art(shots[i][0])+'"><small>'+number(i)+' · '+shots[i][4]+'</small><b>'+shots[i][1]+'</b>','photo('+i+')','tile')}<div class="row" style="margin-top:10px">${btn(sold(i)+'장 · 인화 신청','order('+i+')','chip on')}</div></article>`)}</div>
 <p class="hint">전시 전용 사진은 신청할 수 없습니다. 수익은 인화비와 윤슬 운영비로 사용합니다.</p>
 <section><h2>내 신청서</h2><p class="hint">모의 신청과 취소는 이 브라우저의 인화 수량에만 반영됩니다. 실제 결제는 없습니다.</p>${fmt(db.orders||[],(t,i)=>`<div class="spread">${esc(t)}${btn('취소','db.orders.splice('+i+',1);save();render()')}</div>`)}</section>`}
function calendar(){return `<div class="grid">${fmt(schedule,([m,...events],j)=>`<div class="month"><b>${m}</b>${fmt(events,(v,i)=>`<p class="${!j&&i<4?'past':''}">${v}</p>`)}</div>`)}</div>`}
const heading=(name,link)=>`<div class="spread"><h2>${name}</h2><a href="#${link}">전체 보기　↗</a></div>`
function home(){return `<div class="wrap home">
 <div class="hero"><img src="assets/hero-yunseul.png" alt="윤슬, 해온고등학교 사진부 — YUNSEUL / PHOTO CLUB. 햇빛에 반짝이는 푸른 바다" width="1800" height="420" fetchpriority="high"></div>
 <button class="announce" onclick="post(0,true)"><b>공지</b><strong>${notices[0][0]}</strong><time datetime="2027-03-15">2027.03.15</time><span class="arrow" aria-hidden="true">›</span></button>
 <section>${heading('최근 사진','gallery')}${tiles(recent.slice(0,4))}</section>
 <section class="split"><div class="panel">${heading('3월 일정','calendar')}${fmt(schedule[0].slice(5),s=>`<div class="line"><small>03.${s.slice(0,2)}</small>${s.slice(3)}</div>`)}</div><div class="panel">${heading('자유게시판','board')}${list(false,3)}</div></section>
 </div>`}

function render(){
 let page=location.hash.slice(1)
 const views={home,about:()=>`<div class="split about-intro"><img class="print clubroom-photo" src="assets/clubroom-yunseul.webp" alt="바다가 보이는 윤슬 동아리실 전경" width="2048" height="682"><div><h2>우리가 잊어버릴지도 모르는 순간들을 위하여.</h2><p>안녕하세요! 해온고등학교 사진부 윤슬입니다.</p><p>윤슬은 사진을 좋아하는 학생들이 모여 교정의 풍경부터 학교 행사, 친구들과 함께하는 일상까지 각자의 시선으로 기록하는 동아리입니다.</p><p>함께 출사를 다니고 서로의 사진을 나누며, 우리가 담은 순간들을 사진전과 사진집으로 남기고 있습니다.</p><a class="chip" href="#gallery">갤러리 둘러보기 →</a></div></div>`,members,gallery,archive:()=>'<div class="grid archive-grid">'+fmt(books,(_,i)=>btn(cover(7-i),'book('+(7-i)+')','tile archive-tile'))+'</div>',store,notice:()=>list(true),board:()=>list(),calendar}
 if(!Object.hasOwn(views,page))page='home'
 $('nav').innerHTML=fmt(Object.keys(nav),k=>`<a class="${page===k?'active':''}" ${page===k?'aria-current="page"':''} href="#${k}">${nav[k]}</a>`)
 $('nav').classList.remove('show');$('#menu').setAttribute('aria-expanded','false')
 main.innerHTML=page==='home'?home():`<div class="wrap page"><div class="page-heading"><h1>${nav[page]||'2027학년도 일정'}</h1></div>${views[page]()}</div>`
}
window.onhashchange=()=>{modal.close();render();scrollTo(0,0)}
$('nav').onclick=()=>{$('nav').classList.remove('show');$('#menu').setAttribute('aria-expanded','false')}
render()


