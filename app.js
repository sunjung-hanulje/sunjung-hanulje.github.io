'use strict';
const cfg=window.FESTIVAL,P=cfg.programs,$=id=>document.getElementById(id),KEY='sunjung.hanulje.2026.stamps.v1';
const shapes={video:'<rect x="2" y="5" width="14" height="14" rx="2"/><path d="m16 10 6-4v12l-6-4"/>',footprints:'<ellipse cx="7" cy="7" rx="3" ry="5" transform="rotate(-18 7 7)"/><path d="M5 13l1 3 4-1-1-3"/><ellipse cx="17" cy="13" rx="3" ry="5" transform="rotate(18 17 13)"/><path d="m15 19-1 3 4 1 1-3"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 10h18M8 14h2m4 0h2m-8 3h2"/>',music:'<path d="M9 18V5l12-2v13M9 5l12-2"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="18" cy="16" rx="3" ry="2"/>',tent:'<path d="M2 21 12 3l10 18H2Zm6 0 4-8 4 8"/>',stamp:'<path d="M5 17h14v3H5zm2-3c0-3 3-3 3-6a3 3 0 0 1 6 0c0 3 3 3 3 6v3H5v-3z"/>',pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',check:'<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4V2h6v2M8 13l3 3 5-6"/>',food:'<path d="M4 2v7c0 3 6 3 6 0V2M7 2v20M18 2c-4 4-4 10 0 10h2V2h-2Zm2 10v10"/>',gift:'<rect x="3" y="8" width="18" height="4"/><path d="M5 12v10h14V12M12 8v14M12 8C1 8 5 0 9 3l3 5c11 0 7-8 3-5l-3 5"/>', dumbbell:'<path d="M3 9v6m3-8v10m12-10v10m3-8v6M6 12h12"/>',book:'<path d="M12 6C9 3 5 3 2 5v14c4-2 7-1 10 1 3-2 6-3 10-1V5c-3-2-7-2-10 1v14"/>',calculator:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 10h1m6 0h1m-8 4h1m6 0h1m-8 4h1m6 0h1"/>',palette:'<path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1-4 2 2 0 0 1 1-3h3a3 3 0 0 0 3-3c0-4-4-8-9-8Z"/><path d="M7 10h.01M10 6h.01M15 7h.01M18 11h.01" stroke-width="3"/>',heart:'<path d="M20.8 5.7a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8l8.8 8 8.8-8a5.5 5.5 0 0 0 0-7.8Z"/>',cap:'<path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v6c4 3 8 3 12 0v-6m4-2v7"/>',mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-4 0h8"/>',globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 7h14M5 17h14"/>',camera:'<path d="M3 6h4l2-3h6l2 3h4v14H3Z"/><circle cx="12" cy="13" r="4"/>',guitar:'<path d="m15 9 5-6 2 2-6 6c2 4-1 6-3 6-1 0-1 4-5 4-3 0-6-3-6-6 0-4 4-4 4-5 0-2 3-4 6-2l3 1Z"/><circle cx="10" cy="14" r="2"/><path d="m6 18 2-2"/>',drama:'<path d="M3 3c4 3 8 3 12 0v7c0 5-3 8-6 8s-6-3-6-8V3Zm12 7 6-2v7c0 5-3 7-6 7-2 0-4-1-5-3M6 8h1m4 0h1m-6 4c2 2 4 2 6 0m4 4h2"/>','あ':'<text x="12" y="19" text-anchor="middle" font-size="20" font-weight="bold" fill="currentColor" stroke="none">あ</text>'};
function icon(k){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[k]}</svg>`;}
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;}
function panel(parent,title,body){const d=el('div','panel');if(title)d.append(el('h2','',title));d.append(el('p','',body));parent.append(d);}
const requiredShow={id:'clubShowcase',name:'동아리 한마당',code:'db4f1d921936bb1fb36b'};
const stampSources=[requiredShow,...P];
function attendance(records){
 const checked=Object.hasOwn(records,requiredShow.id);
 const n=P.filter(p=>Object.hasOwn(records,p.id)).length;
 const left=cfg.threshold-n;
 const passed=checked&&left<=0;
 const message=checked?(passed?'두 조건을 모두 충족했어요. 담당 선생님께 보여 주세요.':`출석 인정까지 선택 프로그램 ${left}회가 더 필요해요.`):(left<=0?'동아리 한마당을 관람해 주세요':`동아리 한마당 관람과 선택 프로그램 ${left}회가 더 필요해요.`);
 return {checked,n,passed,message};
}
let stamps={},ok=true;
// V23: 카드의 방문 상태는 도장판과 동일한 스탬프 기록에서만 결정합니다.
function setupVisitCard(card,label,p){
 card.dataset.visitId=p.id;
 card.style.setProperty('--visit-color',p.color);
 const rgb=p.color.slice(1).match(/../g).map(h=>parseInt(h,16));
 const pastel=rgb.map((v,i)=>Math.round(v*.25+[255,253,245][i]*.75));
 card.style.setProperty('--visit-bg',`rgb(${pastel.join(',')})`);
 const mark=el('span','program-visit-badge','✓ 방문 완료');mark.hidden=true;label.append(mark);
 syncVisitCard(card);
}
function syncVisitCard(card){
 const done=Object.hasOwn(stamps,card.dataset.visitId);
 card.classList.toggle('program-visited',done);
 card.querySelector('.program-visit-badge').hidden=!done;
}
function updateProgramVisits(){document.querySelectorAll('[data-visit-id]').forEach(syncVisitCard);}
function read(){try{const data=JSON.parse(localStorage.getItem(KEY)||'{}');stamps=Object.fromEntries(stampSources.filter(p=>data&&typeof data[p.id]==='string').map(p=>[p.id,data[p.id]]));localStorage.setItem(KEY,JSON.stringify(stamps));ok=true;}catch{ok=false;}}
function render(){
 const {n,checked,passed,message}=attendance(stamps);
 $('topCount').textContent=`${n+Number(checked)}/${stampSources.length}`;
 $('count').textContent=passed?'✓ 출석 인정':'출석 미인정';
 $('showcase').classList.toggle('yes',checked);
 $('showcase').classList.toggle('done',checked);
 $('showcase').querySelector('span').textContent=checked?'✓ 체크인 완료':'관람 전';
 $('total').textContent=`${n}개 / 목표 ${cfg.threshold}개`;
 document.querySelectorAll('.progress .bar i').forEach((e,i)=>e.classList.toggle('on',i<n));
 $('status').textContent=message;
 document.querySelector('.progress').classList.toggle('complete',passed);
 $('stampGrid').replaceChildren();for(const p of P){const a=Object.hasOwn(stamps,p.id),d=el('div','stamp'+(a?' done':'')),c=el('div','circle');d.dataset.stampId=p.id;d.style.setProperty('--color',p.color);c.innerHTML=icon(p.icon);d.append(c,el('strong','',p.name),el('small','',a?'✓ 완료':'미완료'));$('stampGrid').append(d);}$('storageWarning').hidden=ok;$('storageWarning').textContent='이 브라우저에서 기록 저장이 불가능합니다. 담당 교사에게 문의하세요.';updateMapStamps();updateProgramVisits();}
read();render();window.addEventListener('storage',e=>{if(e.key===KEY||e.key===null){read();render();}});window.addEventListener('pageshow',e=>{if(e.persisted){read();render();}});
function list(type){
 const parent=$('boothList');parent.replaceChildren();
 const items=P.filter(p=>p.type===type);
 const isBooth=type==='부스';
 if(isBooth)items.sort((a,b)=>(a.id==='broadcast'?'방송부':a.name).localeCompare(b.id==='broadcast'?'방송부':b.name,'ko'));
 for(const p of items){
  const musicalName=!isBooth&&p.title?p.name.match(/^(.+?)\s*\(([^()]+)\)$/):null;
  const d=el('details',isBooth?'program booth-card':'program musical-card'+(musicalName?' titled-musical':'')),s=el('summary'),i=el('div','icon-box');d.dataset.programId=p.id;i.style.setProperty('--color',p.color);i.innerHTML=icon(p.icon);
  const label=el('div','booth-program-label'),loc=el('div','booth-program-location');
  if(musicalName){
   const heading=el('div','musical-heading');
   heading.append(el('strong','',musicalName[1]),el('span','musical-work-title',` <${p.title}>`));
   loc.append(el('span','',musicalName[2]));
   label.append(heading,loc,el('small','booth-program-title',(p.time||'추후 공개').replace(/\s*[–—]\s*/g,' ~ ')));
  }else{
   if(!isBooth&&p.title)loc.append(el('span','',p.title));
   else loc.append(inlineIcon('pin','booth-location-icon'),el('span','',p.location||'추후 공개'));
   label.append(el('strong','',p.name),loc);
   if(!isBooth)label.append(el('small','booth-program-title',p.time||'추후 공개'));
  }
  s.append(i,label);
  const detail=el('div','detail');
  if(isBooth){
   if(p.description)detail.append(el('p','booth-description',p.description));
   detail.append(el('strong','booth-activity-heading','체험 프로그램'),el('p','booth-activity',p.title||'추후 공개'));
   if(p.time)detail.append(el('p','booth-activity',`시간: ${p.time}`));
  }else{
   if(!musicalName){
    const lines=[`장소: ${p.location||'추후 공개'}`,`공연 시간: ${p.time||'추후 공개'}`];
    if(!p.title)lines.push('작품명 추후 공개');
    detail.append(el('div','musical-meta',lines.join('\n')));
   }
   if(p.description)detail.append(el('p','musical-description',p.description));
  }
  d.append(s,detail);setupVisitCard(d,label,p);parent.append(d);
 }
}
list('부스');document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-tab]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));list(b.dataset.tab);});
// 학년별 일정: 내용은 festival.js에서 수정합니다.
const sc=cfg.schedule;
function inlineIcon(key,cls='schedule-icon'){const e=el('span',cls);e.innerHTML=icon(key);return e;}
function withIcon(key,txt,cls='schedule-meta'){const e=el('div',cls);e.append(inlineIcon(key),el('span','',txt));return e;}
function stageCard(grade){const card=el('div','time-card time-stage');card.append(el('h3','',`${grade}부 동아리 한마당`),withIcon('pin',`대강당 · ${grade}학년 관람`));const list=el('div','stage-order');let n=0;for(const p of sc.stageOrder){if(p.grade1Only&&grade==='2')continue;if(p.event){list.append(withIcon('gift',p.name,'stage-event'));continue;}const row=el('div','stage-order-row');row.append(el('span','stage-number',String(++n)),el('span','',p.name));list.append(row);}card.append(list);return card;}
function timeRow(parent,time,key,kind,card){const item=el('div','time-row '+kind),content=el('div','time-content');content.append(el('h3','time-label',time),card);item.append(inlineIcon(key,'time-marker'),content);parent.append(item);}
function choiceSub(key,title,place,time,kind){const sub=el('div','choice-sub '+kind);sub.append(inlineIcon(key,'choice-icon'),el('h4','',title),withIcon('pin',place),el('div','choice-time',time));return sub;}
function selectionCard(grade,period){const morning=period==='morning',time=sc[period][grade],card=el('div','time-card time-choice'),hasOther=morning||sc.musicalCounts[grade]>0;card.append(el('h3','',morning?'부스 체험 & 밴드 공연':hasOther?'부스 체험 & 뮤지컬':'부스 체험'),el('p','choice-description',sc.selectionText));const grid=el('div','choice-grid'),booth=choiceSub('tent','동아리 부스','동아리별 교실',time,'choice-booth');booth.append(el('div','choice-detail',`${P.filter(p=>p.type==='부스').length}개 체험 부스`),withIcon('stamp','스탬프 획득','stamp-note'));if(!hasOther){grid.style.gridTemplateColumns='1fr';grid.append(booth);card.append(grid);return card;}const other=choiceSub(morning?'guitar':'drama',morning?'밴드 공연':'뮤지컬 공연',morning?'대강당':'예감실',morning?sc.band:'','choice-'+(morning?'band':'musical')),detail=el('div','choice-detail');if(morning){P.filter(p=>p.type==='공연').forEach((p,i)=>{const r=el('div','band-order');r.append(el('span','',`${['①','②'][i]||i+1} ${p.id==='band'?'기간테스':p.name}`),inlineIcon('stamp'));detail.append(r);});}else{sc.musicalTimes.slice(0,sc.musicalCounts[grade]).forEach((t,i)=>{const m=el('div','musical-time');m.append(el('strong','',P.find(p=>p.id==='musical'+(i+1))?.name||`뮤지컬 ${i+1}`),el('span','',t));detail.append(m);});}other.append(detail,withIcon('stamp','스탬프 획득','stamp-note'));grid.append(booth,other);card.append(grid);return card;}
function renderSchedule(grade){const parent=$('scheduleList');parent.replaceChildren();$('gradeTitle').textContent=`${grade}학년 한울제 일정`;document.querySelectorAll('[data-grade]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.grade===grade)));const a=el('div','time-card time-check');a.append(el('h3','','동아리별 출석 체크'),el('p','','동아리별 지정 교실에서 출석 체크 후 이동'));timeRow(parent,sc.attendance,'check','kind-check',a);if(grade==='1')timeRow(parent,sc.stage[grade],'music','kind-stage',stageCard(grade));timeRow(parent,sc.morning[grade],'tent','kind-choice',selectionCard(grade,'morning'));const lunch=el('div','time-card time-lunch');lunch.append(el('h3','','점심시간'),el('p','','LUNCH BREAK'));timeRow(parent,sc.lunch,'food','kind-lunch',lunch);timeRow(parent,sc.afternoon[grade],'tent','kind-choice',selectionCard(grade,'afternoon'));if(grade==='2')timeRow(parent,sc.stage[grade],'music','kind-stage',stageCard(grade));const end=el('div','time-card time-end');end.append(el('h3','','동아리별 종례 및 귀가'),el('p','','동아리별 지정 교실에서 활동 기록 확인'),withIcon('stamp',`동아리 한마당 필수 관람 + 선택 프로그램 ${cfg.threshold}개 이상`,'end-stamp'),el('p','','동아리 담당 선생님께 도장판을 제출하세요.'));timeRow(parent,sc.dismissal,'check','kind-check',end);}
let currentGrade='1';try{const saved=localStorage.getItem('sunjung.hanulje.2026.grade');if(saved==='1'||saved==='2')currentGrade=saved;}catch{}renderSchedule(currentGrade);document.querySelectorAll('[data-grade]').forEach(b=>b.onclick=()=>{currentGrade=b.dataset.grade;try{localStorage.setItem('sunjung.hanulje.2026.grade',currentGrade);}catch{}renderSchedule(currentGrade);});
// 대강당 공연 소개: 기존 부스 안내와 같은 펼침형 카드. 시간 및 순서는 한울제 일정에서 확인합니다.
function stageHeading(parent,title,subtitle){const h=el('h2','stage-section-heading',title);h.append(el('small','',subtitle));parent.append(h);}
function stageProgram(parent,p,genre,stamp=false){const d=el('details','program stage-program'),summary=el('summary'),i=el('div','icon-box');i.style.setProperty('--color',p.color);i.innerHTML=icon(p.icon);const label=el('div','stage-program-label');label.append(el('strong','',p.stageName||p.name),el('small','',(p.activity||genre)+(stamp?' · 스탬프 획득':'')));summary.append(i,label);const detail=el('div','detail');detail.append(el('div','stage-description',p.description||''));d.append(summary,detail);if(stamp)setupVisitCard(d,label,p);parent.append(d);}
const stageList=$('stageList');
stageList.replaceChildren();
stageHeading(stageList,'동아리 한마당','CLUB PERFORMANCE');
stageList.append(withIcon('stamp','필수 관람 · 동아리 한마당 전용 QR코드로 체크인해 주세요.','stage-stamp-guide'));
for(const p of cfg.stage)stageProgram(stageList,p,p.genre);
stageHeading(stageList,'밴드 공연','BAND PERFORMANCE');
stageList.append(withIcon('stamp','스탬프를 획득할 수 있는 공연입니다.','stage-stamp-guide'));
for(const p of P.filter(p=>p.type==='공연')){const international=p.id==='internationalband';stageProgram(stageList,{...p,name:international?p.name:'기간테스',color:international?'#57D8D1':'#FF6565'},international?'유학생 밴드부':'밴드부',true);}
$('stageScheduleLink').prepend(inlineIcon('calendar','stage-link-icon'));
// 반별 좌석표: 무대를 위쪽으로, 1층의 각 좌석을 왼쪽부터 순서대로 배정.
const seatColors=['#ffc6c6','#ffdcab','#fff19c','#d3e99e','#64b5f6','#a2e5e4','#a4d1ff','#b6b9fa','#ef92cd','#f8b9e6','#efa5b9','#c5d9be','#5276bd'];
const seatZones=[{name:'가 구역',x:30,cols:9},{name:'나 구역',x:232,cols:11},{name:'다 구역',x:474,cols:9}];
function seatClass(z,r,c){
 if(z===1){if(r===0)return 0;const n=(r-1)*11+c;return n<108?6+Math.floor(n/27):n<110?0:n<137?5:0;}
 if(z===0&&((r===0&&c<4)||(r===1&&c<3)))return -1;
 if(z===2&&((r===0&&c>4)||(r===1&&c>5)))return -1;
 const n=r===0?(z===0?c-4:c):r===1?(z===0?5+c-3:5+c):11+(r-2)*9+c;
 return n<108?(z===0?1:10)+Math.floor(n/27):0;
}
function initSeating(){
 const svg=$('seatingSvg'),ns='http://www.w3.org/2000/svg',buttons=$('seatingClassButtons');
 function node(tag,attrs={},txt){const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(txt!==undefined)e.textContent=txt;return e;}
 function label(x,y,txt,extra={}){return node('text',{x,y,'text-anchor':'middle',fill:'#191717','font-size':13,'font-weight':800,...extra},txt);}
 svg.append(node('rect',{x:100,y:6,width:480,height:34,rx:3,fill:'#57d8d1',stroke:'#191717','stroke-width':2}),label(340,28,'무 대',{'font-size':17}));
 for(let r=0;r<14;r++)svg.append(label(15,86+r*22,String(r+1),{'font-size':10,'font-weight':600}));
 for(const x of [221,463])svg.append(label(x,220,'통로',{transform:`rotate(-90 ${x} 220)`,'font-size':11}));
 seatZones.forEach((zone,z)=>{
  svg.append(label(zone.x+zone.cols*20/2-1,59,zone.name,{'font-size':15}));
  for(let r=0;r<14;r++)for(let c=0;c<zone.cols;c++){
   const n=seatClass(z,r,c);if(n<0)continue;
   const x=zone.x+c*20,y=72+r*22,g=node('g',{'data-seat-class':n,'data-zone':z,'data-row':r+1,'data-col':c+1,class:'seating-cell'});
   g.append(node('rect',{x,y,width:18,height:20,rx:1,fill:n?seatColors[n-1]:'#ffffff',stroke:'#888','stroke-width':.75}));
   if(n)g.append(label(x+9,y+14,String(n),{'font-size':11,fill:n===13?'#ffffff':'#191717'}));svg.append(g);
  }
 });
 let selected=0;
 function choose(n){selected=n;buttons.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.class)===n)));svg.querySelectorAll('[data-seat-class]').forEach(g=>{const match=Number(g.dataset.seatClass)===n;g.classList.toggle('seat-muted',n!==0&&!match);g.classList.toggle('seat-active',n!==0&&match);});$('seatingSelection').textContent=n?`${n}반 · ${n<=4?'가':n<=9?'나':'다'} 구역`:'전체 좌석표';}
 for(let n=0;n<=13;n++){const b=el('button','seating-class-button',n?`${n}반`:'전체 보기');b.type='button';b.dataset.class=n;b.style.setProperty('--seat-color',n?seatColors[n-1]:'#ffffff');if(n===13)b.style.color='#fff';b.onclick=()=>choose(n===selected?0:n);buttons.append(b);}choose(0);
 const zoom=$('seatingZoom');zoom.onclick=()=>{const expanded=zoom.getAttribute('aria-pressed')!=='true';zoom.setAttribute('aria-pressed',String(expanded));zoom.textContent=expanded?'좌석표 축소 −':'좌석표 확대 ＋';$('seatingScroll').classList.toggle('seating-expanded',expanded);if(!expanded)$('seatingScroll').scrollLeft=0;};
}
function selectStageTab(tab){const seating=tab==='seating';$('stagePerformance').hidden=seating;$('stageSeating').hidden=!seating;document.querySelectorAll('[data-stage-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.stageTab===tab)));}
initSeating();document.querySelectorAll('[data-stage-tab]').forEach(b=>b.onclick=()=>{location.hash=b.dataset.stageTab;});

// 본관 배치도: 이미지 파일 없이 HTML/CSS로 표시. 지도 클릭은 소개 이동만 수행합니다.
function updateMapStamps(){
 document.querySelectorAll('[data-map-stamp]').forEach(node=>{
  const done=Object.hasOwn(stamps,node.dataset.mapStamp);
  node.classList.toggle('map-visited',done);
  const status=node.querySelector('.map-visit-status');if(status)status.textContent=done?'✓ 방문 완료':'미방문';
  const mark=node.querySelector('.map-check');if(mark)mark.hidden=!done;
 });
}
function openMapBooth(id){
 const tab=document.querySelector('[data-tab="부스"]');if(tab)tab.click();
 const reveal=()=>{const card=document.querySelector(`#boothList [data-program-id="${id}"]`);if(card){card.open=true;card.scrollIntoView({block:'start'});}};
 if(location.hash==='#booths')reveal();else{window.addEventListener('hashchange',()=>requestAnimationFrame(reveal),{once:true});location.hash='booths';}
}
function mapButton(cls,label){const b=el('button',cls,label);b.type='button';return b;}
function mapRoom(room,compact){
 const [label,width,id,name,kind]=room;
 const cell=compact||!id?el('div','map-room'):mapButton('map-room');
 cell.classList.add(id?'map-active':kind==='facility'?'map-facility':kind==='entry'?'map-entry':'map-normal');
 if(id){cell.dataset.mapStamp=id;const rooms=el('div','map-room-label');for(const part of label.split(' / '))rooms.append(el('span','',part));cell.append(rooms,el('span','room-tag','부스'),el('strong','map-room-name',name));const check=el('span','map-check','✓');check.hidden=true;cell.append(check);
 if(!compact){cell.setAttribute('aria-label',`${label} ${name} 소개 보기`);cell.onclick=()=>openMapBooth(id);}}
 else if(label){cell.append(el('span','map-room-plain',label));if(width<50)cell.classList.add('map-room-narrow');}
 return cell;
}
function mapRoomRow(rooms,compact){const row=el('div','map-room-row');row.style.gridTemplateColumns=rooms.map(r=>`${r[1]}fr`).join(' ');for(const r of rooms)row.append(mapRoom(r,compact));return row;}
function initFestivalMap(){
 const root=$('mapContent'),floors=cfg.mapFloors,order=['1','3','4'];root.replaceChildren();
 const buildings=el('div','map-building-tabs');buildings.setAttribute('role','group');buildings.setAttribute('aria-label','건물 선택');
 const main=el('div','map-building-pane'),hall=el('div','map-building-pane');main.id='mapMainBuilding';hall.id='mapChungjeongHall';
 const mainTab=mapButton('map-building-tab','본관'),hallTab=mapButton('map-building-tab','충정회관');
 mainTab.setAttribute('aria-controls',main.id);hallTab.setAttribute('aria-controls',hall.id);
 function selectBuilding(isMain){main.hidden=!isMain;hall.hidden=isMain;mainTab.setAttribute('aria-pressed',String(isMain));hallTab.setAttribute('aria-pressed',String(!isMain));}
 mainTab.onclick=()=>selectBuilding(true);hallTab.onclick=()=>selectBuilding(false);buildings.append(mainTab,hallTab);root.append(buildings,main,hall);
 const legend=el('div','map-legend');for(const [cls,label] of [['map-normal','일반 교실'],['map-facility','교내 시설'],['map-visited','방문 완료']]){const item=el('span','map-legend-item'),sw=el('i',cls);sw.setAttribute('aria-hidden','true');item.append(sw,el('span','',label));legend.append(item);}
 const overview=el('div','map-panel');overview.append(el('h2','','본관 전체 배치도'),legend);
 const overviewScroll=el('div','map-scroll');overviewScroll.tabIndex=0;overviewScroll.setAttribute('aria-label','본관 전체 배치도 좌우 스크롤');const building=el('div','map-building');building.append(el('div','map-building-title','SUNJUNG HIGH SCHOOL'));
 const tabs=el('div','map-floor-tabs');tabs.setAttribute('role','group');tabs.setAttribute('aria-label','층 선택');const list=el('div','map-floor-list');let current='1';
 function selectFloor(f){current=f;tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.floor===f)));building.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.floor===f)));list.replaceChildren();const active=floors[f].filter(r=>r[2]);list.append(el('h2','',`${f}층 전시·체험 부스`));
 for(const r of active){const p=P.find(x=>x.id===r[2]);const b=mapButton('map-booth-card');b.dataset.mapStamp=p.id;const i=el('span','map-booth-icon');i.style.background=p.color;i.innerHTML=icon(p.icon);const text=el('span','map-booth-text');text.append(el('strong','',p.name),el('small','map-visit-status','미방문'));const loc=el('span','map-booth-location',r[0].replace(' / ',' · '));b.append(i,text,loc,el('span','map-booth-arrow','›'));b.onclick=()=>openMapBooth(p.id);list.append(b);}
 updateMapStamps();}
 for(const f of ['4','3','2','1']){
 if(f==='2'){
  const row=el('div','map-overview-floor');
  row.append(el('span','map-floor-label','2F'),mapRoomRow(floors[f],true));building.append(row);continue;
 }
 const b=mapButton('map-overview-floor');b.dataset.floor=f;b.setAttribute('aria-label',`${f}층 전시·체험 부스 보기`);const label=el('span','map-floor-label',`${f}F`);b.append(label,mapRoomRow(floors[f],true));b.onclick=()=>{selectFloor(f);tabs.scrollIntoView({block:'start'});};building.append(b);}
 overviewScroll.append(building);overview.append(overviewScroll,el('p','map-scroll-hint','↔ 작은 화면에서는 좌우로 밀어 확인하세요.'));main.append(overview,el('h2','map-select-title','층별 전시·체험 부스'));
 for(const f of order){const b=mapButton('map-floor-tab');b.dataset.floor=f;b.append(el('strong','',`${f}F`),el('span','',`${f}층`));b.onclick=()=>selectFloor(f);tabs.append(b);}
 main.append(tabs,list);
 const hallPanel=el('div','map-panel map-hall-panel');hallPanel.append(el('h2','','충정회관 층별 안내'));const hallBuilding=el('div','map-hall-building');hallBuilding.append(el('div','map-building-title','충정회관'));
 for(const [floor,name,desc,key,color] of [['2','대강당','동아리 한마당 · 밴드 공연','music','#B98AF2'],['1','예감실','뮤지컬 공연','drama','#FF8BC1']]){
  const row=mapButton('map-hall-floor');row.setAttribute('aria-label',`${floor}층 ${name} 공연 안내 보기`);const loc=el('span','map-hall-floor-label',`${floor}F`),room=el('span','map-hall-room');room.style.background=color;const sym=inlineIcon(key,'map-hall-icon'),txt=el('span','map-hall-text');txt.append(el('strong','',name),el('small','',desc));room.append(sym,txt,el('span','map-booth-arrow','›'));row.append(loc,room);row.onclick=()=>{if(floor==='2'){location.hash='stage';}else{document.querySelector('[data-tab="뮤지컬"]')?.click();location.hash='booths';}};hallBuilding.append(row);
 }
 hallPanel.append(hallBuilding);const seatLink=mapButton('primary map-seating-link');seatLink.append(inlineIcon('pin','stage-link-icon'));const seatLabel=el('span','stage-link-label');seatLabel.append(el('strong','','대강당 반별 좌석표 확인하기'),el('small','','학급별 지정 좌석 안내'));seatLink.append(seatLabel,el('span','stage-link-arrow','›'));seatLink.onclick=()=>{location.hash='seating';};hallPanel.append(seatLink);hall.append(hallPanel);selectFloor(current);selectBuilding(true);
}
initFestivalMap();

// 공지 및 유의사항: HTML의 동아리 편성표 접기 기능
$('noticeRosterClose').addEventListener('click',()=>{const roster=$('noticeRosterClose').closest('details');roster.open=false;roster.querySelector('summary').focus();roster.scrollIntoView({block:'nearest'});});
// 교장선생님 인사말
const greeting=cfg.greeting||{},message=String(greeting.message||'').trim();
if(message){
  for(const paragraph of message.split(/\r?\n[ \t]*\r?\n/)){
    if(paragraph.trim())$('greetingMessage').append(el('p','',paragraph));
  }
  const signature=$('greetingSignature');
  if(String(greeting.signature||'').trim()){
    if(greeting.signatureTitle&&greeting.signatureName){
      signature.append(document.createTextNode(greeting.signatureTitle+' '),el('b','',greeting.signatureName));
    }else signature.textContent=greeting.signature;
    signature.hidden=false;
  }
}else $('greetingMessage').append(el('p','greeting-pending','교장선생님 인사말은 추후 공개됩니다.'));
function show(){const h=location.hash.slice(1),target=h==='seating'?'stage':['home','greeting','schedule','booths','stage','map','passport','notice'].includes(h)?h:'home';if(target==='stage')selectStageTab(h==='seating'?'seating':'stage');document.querySelectorAll('.page').forEach(e=>e.hidden=e.id!==target);window.scrollTo(0,0);}window.addEventListener('hashchange',show);document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>location.hash=b.dataset.go);show();
function recognize(raw){let code=String(raw).trim();try{const u=new URL(code);if(u.origin!==location.origin||u.pathname.replace(/index\.html$/,'')!==location.pathname.replace(/index\.html$/,''))return null;code=u.searchParams.get('stamp')||'';}catch{}return stampSources.find(p=>p.code===code);}
// V28: visual feedback only after a newly earned stamp has been saved.
function celebrateStamp(id){
 requestAnimationFrame(()=>{
  const card=id===requiredShow.id?$('showcase'):Array.from($('stampGrid').children).find(node=>node.dataset.stampId===id);
  if(!card||!card.classList.contains('done')||$('passport').hidden)return;
  const rect=card.getBoundingClientRect(),header=document.querySelector('.top').getBoundingClientRect();
  if(rect.top<header.bottom+8||rect.bottom>window.innerHeight-8)card.scrollIntoView({block:'center',behavior:'instant'});
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  card.classList.add('stamp-new');
  const particles=el('span','stamp-particles');particles.setAttribute('aria-hidden','true');
  const colors=['#ED258C','#FFD42A','#00A8A5','#2459E8','#F47B20','#B98AF2','#BDE84A','#57D8D1'];
  for(let i=0;i<8;i++){const piece=el('i'),angle=(i*45-90)*Math.PI/180,radius=i%2?45:39;piece.style.setProperty('--particle',colors[i]);piece.style.setProperty('--dx',Math.round(Math.cos(angle)*radius)+'px');piece.style.setProperty('--dy',Math.round(Math.sin(angle)*radius)+'px');piece.style.setProperty('--rot',(i%2?1:-1)*(75+i*17)+'deg');particles.append(piece);}
  card.append(particles);
  const counters=[$('count'),$('topCount')];for(const count of counters){count.classList.remove('stamp-count-new');void count.offsetWidth;count.classList.add('stamp-count-new');}
  window.setTimeout(()=>{card.classList.remove('stamp-new');particles.remove();},700);
  for(const count of counters)count.addEventListener('animationend',()=>count.classList.remove('stamp-count-new'),{once:true});
 });
}
function award(p){read();if(!ok){render();$('feedback').textContent='저장에 실패했습니다. 담당 교사에게 문의하세요.';return;}if(Object.hasOwn(stamps,p.id)){$('feedback').textContent=p.name+' : 이미 획득한 스탬프입니다.';render();return;}try{const next={...stamps,[p.id]:new Date().toISOString()};localStorage.setItem(KEY,JSON.stringify(next));stamps=next;render();$('feedback').textContent=p.name+' 스탬프를 획득했습니다!';}catch{ok=false;render();$('feedback').textContent='저장에 실패했습니다. 담당 교사에게 문의하세요.';return;}celebrateStamp(p.id);}
const url=new URL(location.href);if(url.searchParams.has('stamp')){const p=recognize(url.href);url.searchParams.delete('stamp');url.hash='passport';history.replaceState(null,'',url);show();if(p)award(p);else $('feedback').textContent='한울제 활동 QR코드가 아닙니다.';}
let stream=null,run=0,decoder=null;const sd=$('scanDialog');function stop(){run++;stream?.getTracks().forEach(t=>t.stop());stream=null;$('video').srcObject=null;}sd.addEventListener('close',stop);window.addEventListener('pagehide',stop);document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>{if(b.dataset.close==='scanDialog')stop();$(b.dataset.close).close();});
function loadDecoder(){if(window.jsQR)return Promise.resolve(window.jsQR);if(!decoder)decoder=new Promise((res,rej)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js';s.referrerPolicy='no-referrer';s.onload=()=>window.jsQR?res(window.jsQR):rej(Error());s.onerror=()=>rej(Error());document.head.append(s);setTimeout(()=>rej(Error()),12000);}).catch(e=>{decoder=null;throw e;});return decoder;}
$('scanBtn').onclick=async()=>{sd.showModal();$('scanStatus').textContent='카메라 준비 중…';const token=++run;try{const incoming=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});if(token!==run||!sd.open){incoming.getTracks().forEach(t=>t.stop());return;}stream=incoming;const v=$('video');v.srcObject=stream;await v.play();let native=null,decode=null;try{if('BarcodeDetector'in window&&(await BarcodeDetector.getSupportedFormats()).includes('qr_code'))native=new BarcodeDetector({formats:['qr_code']});}catch{}if(!native){$('scanStatus').textContent='QR 인식 기능을 불러오는 중…';decode=await loadDecoder();}if(token!==run||!sd.open)return;$('scanStatus').textContent='활동 QR코드를 화면 중앙에 맞춰 주세요.';const c=document.createElement('canvas'),ctx=c.getContext('2d',{willReadFrequently:true});async function frame(){if(token!==run||!sd.open)return;try{let raw='';if(v.readyState>=2){if(native){try{raw=(await native.detect(v))[0]?.rawValue||'';}catch{native=null;decode=await loadDecoder();}}else{const scale=Math.min(1,720/v.videoWidth);c.width=Math.max(1,Math.round(v.videoWidth*scale));c.height=Math.max(1,Math.round(v.videoHeight*scale));ctx.drawImage(v,0,0,c.width,c.height);const d=ctx.getImageData(0,0,c.width,c.height);raw=decode(d.data,d.width,d.height,{inversionAttempts:'dontInvert'})?.data||'';}}if(token!==run||!sd.open)return;if(raw){const p=recognize(raw);if(p){award(p);stop();sd.close();return;}$('scanStatus').textContent='한울제 활동 QR코드를 비춰 주세요.';}setTimeout(frame,150);}catch{stop();$('scanStatus').textContent='QR 인식 오류. 기본 카메라로 열거나 담당 교사에게 문의하세요.';}}frame();}catch{if(token!==run||!sd.open)return;stop();$('scanStatus').textContent='카메라 또는 QR 인식 기능을 사용할 수 없습니다. 카메라 권한과 인터넷 연결을 확인하거나 기본 카메라로 QR을 열어 주세요.';}};
let exportURL=null,exportFile=null;const ed=$('saveDialog');$('saveBtn').onclick=()=>{$('saveForm').reset();$('exportArea').hidden=true;$('exportStatus').textContent='';ed.showModal();};ed.addEventListener('close',()=>{if(exportURL)URL.revokeObjectURL(exportURL);exportURL=null;exportFile=null;$('exportPreview').removeAttribute('src');$('downloadLink').removeAttribute('href');$('saveForm').reset();});
function image(src){return new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src;});}
function wrap(ctx,t,max){let line='',out=[];for(const ch of t){if(line&&ctx.measureText(line+ch).width>max){out.push(line);line=ch;}else line+=ch;}if(line)out.push(line);return out;}
async function makePNG(student,name){const snapshot={...stamps},c=document.createElement('canvas');c.width=1080;c.height=1680;const ctx=c.getContext('2d'),ink='#191717';ctx.fillStyle='#fff5df';ctx.fillRect(0,0,1080,1680);ctx.fillStyle='#ED258C';ctx.fillRect(0,0,1080,22);ctx.fillStyle='#00A8A5';ctx.fillRect(0,1658,1080,22);const font=(n,w)=>`${w} ${n}px system-ui, 'Malgun Gothic', 'Apple SD Gothic Neo', sans-serif`;function text(t,x,y,n=30,w=700,color=ink,max=1000){ctx.font=font(n,w);ctx.fillStyle=color;ctx.textAlign='center';ctx.fillText(t,x,y,max);}text('2026 선정고등학교 한울제',540,76,32,800);const logo=await image('logo.png');ctx.drawImage(logo,390,98,300,300*logo.height/logo.width);text('COLOR PASSPORT',540,355,52,900);text(`학번 ${student}  ·  이름 ${name}`,540,420,35,750);const {checked,n,passed}=attendance(snapshot);text(`동아리 한마당(필수) ${checked?'체크인 완료':'관람 전'}  ·  선택 프로그램 ${n}개 / 목표 ${cfg.threshold}개`,540,485,31,800);for(let i=0;i<P.length;i++){const p=P[i],a=Object.hasOwn(snapshot,p.id),x=54+i%3*328,y=525+Math.floor(i/3)*180;ctx.fillStyle='#fffdf5';ctx.fillRect(x,y,316,166);ctx.strokeStyle=a?p.color:'#b9b3a7';ctx.lineWidth=3;ctx.strokeRect(x,y,316,166);ctx.beginPath();ctx.arc(x+158,y+51,39,0,Math.PI*2);ctx.fillStyle=a?p.color:'#f3f0e9';ctx.fill();ctx.strokeStyle=a?ink:'#aaa';ctx.setLineDash(a?[]:[5,5]);ctx.stroke();ctx.setLineDash([]);if(p.icon==='あ')text('あ',x+158,y+67,47,800,a?ink:'#999');else{const svg=icon(p.icon).replaceAll('currentColor',a?ink:'#999');try{const im=await image('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg));ctx.drawImage(im,x+133,y+26,50,50);}catch{}}ctx.font=font(23,750);wrap(ctx,p.name,300).slice(0,2).forEach((t,j)=>text(t,x+158,y+108+j*25,23,750));text(a?'완료':'미완료',x+158,y+153,20,650,a?'#216b2c':'#777');}ctx.fillStyle=passed?'#d9f6c0':'#fff1c0';ctx.fillRect(54,1450,972,75);text(passed?'출석 인정 조건 충족':'출석 인정 조건 미충족',540,1500,39,900);text('저장 시각 (한국): '+new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',dateStyle:'medium',timeStyle:'medium'}).format(new Date()),540,1570,25,650);text('Let Your True Colors Shine.',540,1622,32,850);return new Promise((res,rej)=>c.toBlob(b=>b?res(b):rej(Error()),'image/png'));}
$('saveForm').onsubmit=async e=>{e.preventDefault();const s=$('student').value.trim(),n=$('studentName').value.trim();if(!/^\d{5}$/.test(s)||!n){$('exportStatus').textContent='학번과 이름을 정확히 입력해 주세요.';return;}e.submitter.disabled=true;$('exportArea').hidden=true;$('exportStatus').textContent='이미지 생성 중…';try{const b=await makePNG(s,n);if(!ed.open)return;if(exportURL)URL.revokeObjectURL(exportURL);exportURL=URL.createObjectURL(b);const file=`2026한울제_${s}_${n.replace(/[\\/:*?"<>|]/g,'_')}.png`;exportFile=new File([b],file,{type:'image/png'});$('exportPreview').src=exportURL;$('downloadLink').href=exportURL;$('downloadLink').download=file;try{$('shareBtn').hidden=!navigator.canShare?.({files:[exportFile]});}catch{$('shareBtn').hidden=true;}$('exportArea').hidden=false;$('exportStatus').textContent='아래 PNG 저장 버튼을 눌러 주세요.';}catch{$('exportStatus').textContent='이미지 생성 실패. 다시 시도해 주세요.';}finally{e.submitter.disabled=false;}};$('shareBtn').onclick=async()=>{try{if(exportFile)await navigator.share({files:[exportFile]});}catch(e){if(e.name!=='AbortError')$('exportStatus').textContent='공유가 안 되면 PNG 저장 버튼을 이용해 주세요.';}};

// 카카오톡 인앱 브라우저 안내. 기존 스탬프 저장 및 QR 인증 방식은 변경하지 않음.
(function browserGuide(){
 const dialog=$('browserDialog'), field=$('browserAddress'), status=$('browserCopyStatus');
 if(!dialog||!field||!status)return;
 const homeURL=new URL(location.href);homeURL.search='';homeURL.hash='home';field.value=homeURL.href;
 $('copyBrowserAddress').addEventListener('click',async()=>{
   try{if(!navigator.clipboard?.writeText)throw Error('clipboard unavailable');await navigator.clipboard.writeText(field.value);status.textContent='주소를 복사했습니다. 크롬 또는 사파리에 붙여넣어 주세요.';}
   catch{field.focus();field.select();try{field.setSelectionRange(0,field.value.length);}catch{}let copied=false;try{copied=document.execCommand('copy');}catch{}status.textContent=copied?'주소를 복사했습니다. 크롬 또는 사파리에 붙여넣어 주세요.':'주소를 길게 눌러 직접 복사해 주세요.';}
 });
 if(/KAKAOTALK/i.test(navigator.userAgent||'')){
   try{if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');}catch{dialog.setAttribute('open','');}
 }
})();

// V41: one-time confetti on the initial home page (no layout delay).
(function(){
  'use strict';
  const DURATION=2.55;
  const PALETTE=['#ED258C','#FFD42A','#00A8A5','#2459E8','#F47B20','#9853D1','#BDE84A'];
  let canvas=null,frame=0;
  function stop(){
    if(frame)cancelAnimationFrame(frame);
    frame=0;
    if(canvas)canvas.remove();
    canvas=null;
  }
  function play(){
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const home=document.getElementById('home');
    if(!home || home.hidden)return;
    stop();
    const w=window.innerWidth,h=window.innerHeight,dpr=Math.min(window.devicePixelRatio||1,2);
    const banner=home.querySelector('.hero').getBoundingClientRect();
    const y=Math.min(h*.56,Math.max(h*.28,banner.bottom-12));
    canvas=document.createElement('canvas');
    canvas.className='hanulje-opening-confetti';
    canvas.setAttribute('aria-hidden','true');
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    document.body.append(canvas);
    const ctx=canvas.getContext('2d');
    if(!ctx){stop();return;}
    ctx.scale(dpr,dpr);
    const pieces=[];
    const speed=Math.min(w,600);
    for(let side=0;side<2;side++){
      for(let i=0;i<46;i++){
        const r=Math.random;
        pieces.push({
          x:side? w+7:-7, y:y+(r()-.5)*20, dir:side?-1:1,
          vx:speed*(.45+r()*.86), vy:190+r()*330,
          drift:13+r()*30, phase:r()*Math.PI*2, spin:(r()-.5)*13,
          flip:4+r()*7, angle:r()*Math.PI*2,
          pw:5+r()*6,ph:8+r()*9,delay:r()*.14,
          color:PALETTE[Math.floor(r()*PALETTE.length)]
        });
      }
    }
    let start=null;
    function draw(now){
      if(start===null)start=now;
      const elapsed=(now-start)/1000;
      if(elapsed>=DURATION||home.hidden){stop();return;}
      ctx.clearRect(0,0,w,h);
      for(const p of pieces){
        const t=elapsed-p.delay;if(t<0)continue;
        const x=p.x+p.dir*p.vx*(1-Math.exp(-.85*t))/.85+p.drift*Math.sin(4.4*t+p.phase)*Math.min(1,t);
        const yy=p.y-p.vy*(1-Math.exp(-.45*t))/.45+170*t*t;
        const flip=Math.cos(p.phase+p.flip*t);
        const alpha=Math.max(0,Math.min(1,(DURATION-elapsed)/.62));
        if(x< -25||x>w+25||yy< -25||yy>h+25)continue;
        ctx.save();
        ctx.translate(x,yy);ctx.rotate(p.angle+p.spin*t);
        ctx.scale(Math.max(.18,Math.abs(flip)),1);
        ctx.globalAlpha=alpha*.95;
        ctx.fillStyle=p.color;
        ctx.fillRect(-p.pw/2,-p.ph/2,p.pw,p.ph);
        if(flip<0){
          ctx.globalAlpha=alpha*.2;ctx.fillStyle='#ffffff';
          ctx.fillRect(-p.pw/2,-p.ph/2,p.pw,p.ph);
        }
        ctx.restore();
      }
      frame=requestAnimationFrame(draw);
    }
    frame=requestAnimationFrame(draw);
  }
  window.addEventListener('pagehide',stop);
  window.addEventListener('resize',stop);
  window.addEventListener('hashchange',()=>{if(document.getElementById('home').hidden)stop()});
  // Start once, after the first paint; returning from a menu does not replay.
  if(!document.getElementById('home').hidden){
    frame=requestAnimationFrame(()=>{
      frame=requestAnimationFrame(()=>{frame=0;play();});
    });
  }
})();

const roomTabs=document.querySelectorAll('.room-tabs button');
for(const tab of roomTabs)tab.onclick=()=>{
 for(const option of roomTabs){
  option.setAttribute('aria-pressed',String(tab===option));
  $(option.getAttribute('aria-controls')).hidden=tab!==option;
 }
};
