import {CONFIG} from './config.js';
import {symbol} from './graphics.js';

const PAPER='#fff9ed', INK='#304c3b', RED='#a74e3f', GOLD='#cfb377';
function rounded(c,x,y,w,h,r,fill,stroke){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke();}}
function text(c,value,x,y,size,color=INK,font='Pretendard',weight=400,align='center'){
 c.font=`${weight} ${size}px ${font}, sans-serif`;c.fillStyle=color;c.textAlign=align;c.fillText(value,x,y);
}
function fit(c,value,max,size,min=20,font='Pretendard'){
 while(size>min){c.font=`${size}px ${font}, sans-serif`;if(c.measureText(value).width<=max)break;size--;}
 return size;
}
function wrap(c,value,x,y,width,lineHeight,limit){
 const rows=[];let row='';for(const ch of value){if(ch==='\n'||c.measureText(row+ch).width>width){rows.push(row);row=ch==='\n'?'':ch;}else row+=ch;}if(row)rows.push(row);
 rows.slice(0,limit).forEach((s,i)=>{if(i===limit-1&&rows.length>limit){while(c.measureText(s+'…').width>width)s=s.slice(0,-1);s+='…';}c.fillText(s,x,y+i*lineHeight);});
}
function sprig(c,x,y,angle=0,scale=1){c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale);c.strokeStyle='#718567';c.lineWidth=3;c.beginPath();c.moveTo(-45,12);c.quadraticCurveTo(0,-11,48,-15);c.stroke();
 for(let i=0;i<5;i++){const a=-35+i*17,b=5-i*4;c.fillStyle=i%2?'#82926d':'#526c50';c.beginPath();c.ellipse(a,b-9,6,15,-.65,0,Math.PI*2);c.fill();c.beginPath();c.ellipse(a+5,b+8,6,14,.7,0,Math.PI*2);c.fill();}
 c.fillStyle=RED;for(const [a,b] of [[24,-12],[36,-9],[31,-22]]){c.beginPath();c.arc(a,b,5,0,Math.PI*2);c.fill();}c.restore();}
function star(c,x,y,s,color=GOLD){c.save();c.translate(x,y);c.fillStyle=color;c.beginPath();c.moveTo(0,-s);c.quadraticCurveTo(s*.15,-s*.12,s,0);c.quadraticCurveTo(s*.15,s*.12,0,s);c.quadraticCurveTo(-s*.15,s*.12,-s,0);c.quadraticCurveTo(-s*.15,-s*.12,0,-s);c.fill();c.restore();}
function winterWindow(c,cx,cy,size){
 c.save();c.translate(cx,cy);const w=size*1.5,h=size*.95;
 rounded(c,-w/2,-h/2,w,h,[w/2,w/2,12,12],'#e5eadb');
 c.save();c.beginPath();c.roundRect(-w/2,-h/2,w,h,[w/2,w/2,12,12]);c.clip();
 // Faint snow on an arched winter window.
 c.fillStyle='#f5f3e7';c.beginPath();c.moveTo(-w/2,h*.27);c.quadraticCurveTo(-w*.2,h*.04,0,h*.27);c.quadraticCurveTo(w*.23,h*.43,w/2,h*.17);c.lineTo(w/2,h/2);c.lineTo(-w/2,h/2);c.fill();
 for(const [x,y,r] of [[-.48,-.18,3],[-.36,.12,4],[.37,-.05,4],[.19,-.34,3],[-.2,-.38,3],[.48,.27,3]]){c.fillStyle='#fffdf5';c.beginPath();c.arc(x*w,y*h,r,0,Math.PI*2);c.fill();}
 c.restore();c.restore();
}
export async function renderCard(result,height=1350,personal=false){
 if(![1080,1350,1920].includes(height))throw Error('Unsupported card size');
 await document.fonts.load('40px Gowun');await document.fonts.load('400 32px Pretendard');await document.fonts.ready;
 const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=height;const c=canvas.getContext('2d');if(!c)throw Error('Canvas unavailable');
 const layout=height===1080?{year:215,art:359,size:255,title:582,tags:672,stats:746,statsH:134,note:920,foot:1000}
 :height===1350?{year:250,art:458,size:375,title:770,tags:872,stats:937,statsH:160,note:1151,foot:1265}
 :{year:314,art:682,size:545,title:1125,tags:1240,stats:1360,statsH:200,note:1630,foot:1830};
 c.fillStyle='#2f4c3b';c.fillRect(0,0,1080,height);
 // An ornamental frame, with alternating short stitches like a winter ribbon.
 c.strokeStyle='#c1ac76';c.lineWidth=2;c.strokeRect(23,23,1034,height-46);
 rounded(c,48,48,984,height-96,8,PAPER);
 for(let x=74;x<1010;x+=36){c.fillStyle=((x-74)/36)%2?RED:'#658060';c.fillRect(x,48,18,5);c.fillRect(x,height-53,18,5);}
 sprig(c,126,122,-.2,.8);sprig(c,954,122,Math.PI+.2,.8);
 text(c,'365, ME',540,height===1080?103:118,31,RED,'Georgia',400);
 const greeting=height===1920?185:height===1350?159:138;
 text(c,'차곡차곡 모아 둔, 나의 한 해',540,greeting,22,'#7d8069','Gowun');
 text(c,String(CONFIG.year),540,layout.year, height===1920?145:height===1350?105:86,INK,'Georgia');
 // The keepsake is large enough to be the centre of the card.
 winterWindow(c,540,layout.art,layout.size);
 symbol(c,result.type.id,540,layout.art+layout.size*.04,layout.size, result.type.color);
 sprig(c,540-layout.size*.7,layout.art+layout.size*.35,.2,.7);sprig(c,540+layout.size*.7,layout.art+layout.size*.35,2.9,.7);
 star(c,540-layout.size*.68,layout.art-layout.size*.2,11);
 star(c,540+layout.size*.62,layout.art-layout.size*.38,13);
 text(c,'올해의 나에게 붙여준 이름',540,layout.title-(height===1920?125:height===1350?100:76),23,'#9a7155','Gowun');
 text(c,result.type.name,540,layout.title,height===1920?102:height===1350?88:76,INK,'Gowun');
 text(c,result.line,540,layout.title+49,fit(c,result.line,830,29,24), '#6b7461');
 const tags=result.keywords.slice(0,3);c.font='26px Pretendard';
 const widths=tags.map(t=>Math.min(268,c.measureText(t).width+52));const total=widths.reduce((a,b)=>a+b,0)+(tags.length-1)*15;let x=(1080-total)/2;
 tags.forEach((t,i)=>{rounded(c,x,layout.tags-30,widths[i],51,25,'#f0e8d4');text(c,t,x+widths[i]/2,layout.tags+4,fit(c,t,widths[i]-30,26,19),'#756449');x+=widths[i]+15;});
 // Three little labels on the reverse of a keepsake. No private text by default.
 const sy=layout.stats,sh=layout.statsH;rounded(c,96,sy,888,sh,4,'#f0f0e4');
 c.strokeStyle='#c9cfb9';c.lineWidth=1.5;c.setLineDash([3,6]);for(const xx of [392,688]){c.beginPath();c.moveTo(xx,sy+22);c.lineTo(xx,sy+sh-22);c.stroke();}c.setLineDash([]);
 const info=[['기억에 남는 달',result.month?`${result.month}월`:'여러 달의 기억'],['올해의 마음',result.emotion],[`${CONFIG.nextYear}년에 담을 말`,result.nextKeyword]];
 info.forEach(([label,value],i)=>{const cx=244+i*296;text(c,label,cx,sy+sh*.37,21,'#7c826b');text(c,value,cx,sy+sh*.71,fit(c,value,253,33,23),INK,'Gowun');});
 if(personal){
  text(c,'나에게 남기는 작은 메모',540,layout.note-12,19,'#9b735a');
  c.textAlign='center';c.font='25px Gowun';c.fillStyle='#52604b';const privateText=[result.memory,result.message,result.letter].filter(Boolean).join(' · ');
  wrap(c,privateText,540,layout.note+27,820,35,height===1920?4:height===1080?1:2);
 }else{
  const y=height===1920?1680:height===1350?1163:936;
  if(height===1080){text(c,'한 해의 모든 날을, 오래 간직하기.',540,y,23,'#8a826c','Gowun');}
  else{text(c,'잘 지내온 날도, 조금 서툴렀던 날도.',540,y,23,'#8a826c','Gowun');text(c,'모두 나의 한 해였으니까.',540,y+34,23,'#8a826c','Gowun');}
 }
 sprig(c,140,layout.foot-4,.2,.64);sprig(c,940,layout.foot-4,Math.PI-.2,.64);
 text(c,'올해의 나를, 오래 간직하기.',540,layout.foot-15,19,'#747d65','Gowun');
 const url=new URL(CONFIG.url);text(c,url.host+url.pathname,540,layout.foot+16,16,'#92927d');
 return canvas;
}
export function png(canvas){return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('png')),'image/png'));}
