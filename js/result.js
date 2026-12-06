import {CONFIG} from './config.js';import {read,save,clear} from './storage.js';import {$,el,data,notice,restart} from './utils.js';import {analyze} from './analyzer.js';import {drawSymbol} from './graphics.js';import {renderCard,png} from './generator.js?v=3';import {download,copyLink,shareFile} from './share.js';
const state=read();if(!state?.complete){location.replace('./recap.html');}else{try{const {questions,types,messages}=await data();const r=analyze(state.answers,questions,types,messages);save({...state,result:r});document.documentElement.style.setProperty('--accent',r.type.color);let scene=0;let exportVersion=0;const box=$('#story');const titles=['당신의 2026년','올해의 감정','기억에 남는 달','올해의 키워드','올해의 유형','올해의 나에게','새로운 이야기','나의 2026년'];
 function render(){exportVersion++;box.replaceChildren();const segments=$('.segments');segments.replaceChildren(...titles.map((_,i)=>el('span',i<=scene?'active':'')));$('#scene-count').textContent=`${scene+1} / 8`;$('#prev').disabled=scene===0;$('#next').hidden=scene===7;$('#jump').hidden=scene===7;const s=el('section','scene enter');const copy=el('div');copy.append(el('p','eyebrow',titles[scene]));s.append(copy);const h=el('h1');h.tabIndex=-1;copy.append(h);let p=el('p','description');copy.append(p);
 if(scene===0){h.textContent='올해의 기억이\n도착했어요.';p.textContent=r.memory?`기억하고 싶은 한 장면.
“${r.memory}”`:'어떤 날은 선명하게, 어떤 날은 희미하게.\n당신이 고른 답으로 한 해의 기록을 엮었어요.';const envelope=el('img','story-letter');envelope.src='./assets/illustrations/winter-letter.svg';envelope.alt='올해의 기억을 담은 연말 편지';s.append(envelope);}
 if(scene===1){s.classList.add('emotion');h.textContent='올해의 마음에\n이름을 붙인다면.';p.textContent=`여러 마음 중 당신이 고른 감정은 ‘${r.emotion}’. 그 마음도 올해의 한 부분으로 남겨두어요.`;s.append(el('div','scene-big',r.emotion));}
 if(scene===2){h.textContent=r.month?'오래 남을 장면은\n이 달에 있었네요.':'기억은 여러 달에\n나뉘어 있어요.';p.textContent=r.month?`${r.month}월의 기억. ${r.memory||'그때의 공기와 마음을 잠시 떠올려보세요.'}`:'한 달을 고르지 않아도 괜찮아요. 여러 날이 모여 올해가 되었으니까요.';const art=el('div');art.append(el('div','scene-big',r.month?String(r.month).padStart(2,'0'):'—'));if(r.month){const season=el('canvas');art.append(season);requestAnimationFrame(()=>drawSymbol(season,['resilient','grower','shining','transformer'][Math.floor((r.month%12)/3)],r.type.color));}s.append(art);}
 if(scene===3){s.classList.add('keywords');h.textContent='세 단어로 남기는\n지금의 나.';p.textContent=`올해 소중하게 여긴 것, ‘${r.value}’. 답변 사이에서 이 세 단어가 남았어요.`;const words=el('div','word-stack');r.keywords.forEach(t=>words.append(el('span','',t)));s.append(words);}
 if(scene===4){h.textContent=r.type.name;p.textContent=r.line;copy.append(el('p','eyebrow',r.type.en));const c=el('canvas');c.setAttribute('role','img');c.setAttribute('aria-label',`${r.type.name}의 심볼`);s.append(c);requestAnimationFrame(()=>drawSymbol(c,r.type.id,r.type.color));}
 if(scene===5){s.classList.add('message');h.textContent=`“${r.message}”`;p.textContent='2026년의 나에게 남긴 말. 지금의 마음을 이곳에 간직해요.';}
 if(scene===6){h.textContent=`다음 장의 제목은,
${r.nextKeyword}.`;p.textContent=`2027년에 기대하는 것: ${r.future}${r.letter?'\n\n“'+r.letter+'”':''}`;s.append(el('div','scene-big','27'));}
 if(scene<7){box.append(s);h.focus({preventScroll:true});}else renderExport();}
 async function renderExport(){
 const layout=el('section','result-layout keepsake-layout enter');
 const stage=el('div','card-stage');
 const stageHead=el('div','card-stage-head');stageHead.append(el('span','','나의 연말 보관함'),el('span','',`${CONFIG.year} · 한 장의 기억`));
 const preview=el('div','card-preview');
 const previewNote=el('p','preview-caption','고른 크기 그대로 저장돼요.');
 stage.append(stageHead,preview,previewNote);
 const tools=el('div','export-tools');
 tools.append(el('p','eyebrow','올해의 기억, 포장 완료'),el('h1','','한 해를 담은\n작은 겨울 카드.'),el('p','description','올해의 나에게 붙여준 이름과 마음을 담았어요.\n좋아하는 크기로 골라 간직하세요.'));
 const label=el('label','format-label','어디에 담아둘까요?');label.id='card-format-label';tools.append(label);
 const select=el('select');select.id='card-format';select.className='format-select';select.hidden=true;select.tabIndex=-1;select.setAttribute('aria-label','이미지 크기');
 const formats=[[1350,'세로 엽서','1080 × 1350'],[1920,'스토리','1080 × 1920'],[1080,'정사각형','1080 × 1080']];
 const formatButtons=el('div','format-options');formatButtons.setAttribute('role','group');formatButtons.setAttribute('aria-labelledby','card-format-label');
 const buttons=[];
 formats.forEach(([height,title,detail])=>{
  const option=el('option','',`${title} · ${detail}`);option.value=height;select.append(option);
  const button=el('button','format-option');button.type='button';button.dataset.height=height;button.setAttribute('aria-pressed',String(height===1350));
  button.append(el('span',`format-icon format-${height}`),el('span','format-title',title),el('span','format-detail',detail));
  button.onclick=()=>{select.value=String(height);select.dispatchEvent(new Event('change'));};buttons.push(button);formatButtons.append(button);
 });tools.append(select,formatButtons);
 const personal=el('label','check personal-setting');const checkbox=el('input');checkbox.type='checkbox';
 const personalCopy=el('span','');personalCopy.append(el('span','setting-title','내가 쓴 문장도 담기'),el('span','setting-description','개인적인 메모는 기본으로 넣지 않아요.'));
 personal.append(checkbox,personalCopy);tools.append(personal);
 let blob;
 const actions=el('div','export-actions');const saveB=el('button','primary','내 연말 카드 저장');saveB.setAttribute('aria-label','PNG 이미지 저장');
 const share=el('button','secondary','이미지 공유');share.hidden=true;actions.append(saveB,share);tools.append(actions,el('p','download-note','선명한 PNG 이미지로 저장됩니다.'));
 const links=el('div','export-links');
 const replay=el('button','text-button','이야기 다시 보기');replay.onclick=()=>{scene=0;render();};
 const link=el('button','text-button','서비스 주소 복사');link.onclick=async()=>{try{await copyLink();notice('서비스 주소를 복사했어요.');}catch{notice('주소창에서 서비스 첫 화면 주소를 복사해주세요.');}};
 const reset=el('button','text-button','새롭게 결산하기');reset.onclick=()=>restart(clear);
 links.append(replay,link,reset);tools.append(links,el('p','disclaimer','답변을 정리한 재미용 연말 기록이에요. 심리검사나 진단이 아닙니다. 긴 메모는 카드 공간에 맞춰 줄여 표시해요.'));
 layout.append(stage,tools);box.append(layout);
 async function update(){
  const version=++exportVersion;saveB.disabled=true;share.hidden=true;preview.setAttribute('aria-busy','true');
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(formats[i][0]===Number(select.value))));
  try{
   const canvas=await renderCard(r,Number(select.value),checkbox.checked);const nextBlob=await png(canvas);if(version!==exportVersion)return;
   blob=nextBlob;preview.replaceChildren(canvas);canvas.setAttribute('role','img');canvas.setAttribute('aria-label',`${r.type.name} 연말 카드 미리보기`);
   saveB.disabled=false;preview.setAttribute('aria-busy','false');
   previewNote.textContent=`${canvas.width} × ${canvas.height} · ${checkbox.checked?'직접 쓴 문장 포함':'개인 메모 제외'}`;
   share.hidden=!(navigator.canShare&&navigator.canShare({files:[shareFile(blob)]})&&navigator.share);
  }catch{preview.setAttribute('aria-busy','false');notice('카드를 만들지 못했어요. 크기를 바꾸거나 다시 시도해주세요.');}
 }
 select.onchange=update;checkbox.onchange=update;
 saveB.onclick=()=>{if(blob)download(blob);};
 share.onclick=async()=>{try{await navigator.share({files:[shareFile(blob)],title:`나의 ${CONFIG.year} — 365, ME`});}catch(e){if(e.name!=='AbortError')notice('공유하지 못했어요. 카드 저장을 이용해주세요.');}};
 await update();
 }
 $('#prev').onclick=()=>{if(scene>0){scene--;render();}};$('#next').onclick=()=>{if(scene<7){scene++;render();}};$('#jump').onclick=()=>{scene=7;render();};document.addEventListener('keydown',e=>{if(e.target.matches('select,input,textarea')||document.querySelector('dialog[open]'))return;if(e.key==='ArrowRight'&&scene<7){e.preventDefault();scene++;render();}if(e.key==='ArrowLeft'&&scene>0){e.preventDefault();scene--;render();}});let start;box.addEventListener('touchstart',e=>{if(e.target.closest('button,select,input'))return;start={x:e.changedTouches[0].clientX,y:e.changedTouches[0].clientY};},{passive:true});box.addEventListener('touchend',e=>{if(!start)return;const dx=e.changedTouches[0].clientX-start.x,dy=e.changedTouches[0].clientY-start.y;start=null;if(Math.abs(dx)>65&&Math.abs(dy)<60){scene=Math.max(0,Math.min(7,scene+(dx<0?1:-1)));render();}},{passive:true});render();
 }catch{notice('기록을 불러오지 못했어요. 연결을 확인하고 새로고침해주세요.');}}
