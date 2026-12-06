// Small winter keepsakes, drawn with the same pen on screen and in exports.
export function symbol(ctx,id,x,y,size,color){
ctx.save();ctx.translate(x,y);ctx.scale(size/300,size/300);ctx.lineWidth=2.8;ctx.lineCap='round';ctx.lineJoin='round';
const green='#52694e',red='#ae5845',ink='#536149',cream='#fffaf0',gold='#cba75f';
const path=(d,fill,stroke=ink)=>{const p=new Path2D(d);if(fill){ctx.fillStyle=fill;ctx.fill(p);}if(stroke){ctx.strokeStyle=stroke;ctx.stroke(p);}};
const oval=(x,y,rx,ry,fill,stroke)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.stroke();}};
const line=(d,c=ink)=>path(d,null,c);
const face=(x,y)=>{oval(x-12,y,2,3,ink);oval(x+12,y,2,3,ink);line(`M${x-6} ${y+10}Q${x} ${y+15} ${x+6} ${y+10}`);};
oval(0,109,91,7,'#dce0ce');
if(id==='explorer'){
 path('M-54-62Q-53-84-32-83H34Q56-83 56-62L68 70Q69 86 49 86H-48Q-70 85-65 66Z','#c29365');
 path('M-53-63Q-1-48 55-63L54-35Q1-20-54-35Z','#e4c9a0');
 path('M-20-81V-98Q0-116 22-98V-82',null);path('M-34 15Q0 5 35 15V66H-34Z','#e3bc86');
 line('M-46-43V-14M46-43V-14');path('M-5-44H8V-26H-5Z',gold);face(0,32);
 path('M49 3L105-36L115-20L62 22','#faf3dd');line('M93-27L104-11');
}else if(id==='grower'){
 path('M-20 52H21V109H-20Z','#ab8060');
 path('M0-116L-48-49H-28L-75 15H-43L-94 70Q0 89 94 70L44 15H73L29-49H47Z','#81916b');
 line('M0-99L1 71','#596d50');line('M-32-16Q3-4 30-15M-55 40Q0 57 55 40','#d9c795');
 oval(-22,-31,5,5,red);oval(35,29,5,5,red);oval(-31,49,5,5,gold);
 path('M0-137L5-125L18-123L8-114L11-101L0-108L-12-101L-9-114L-19-123L-5-125Z',gold,'#b59451');
}else if(id==='connector'){
 path('M-76-32Q-83-66-59-72Q-32-77-26-49L-10 21L-4 3Q2-13 17-6Q31 3 18 30L-4 75Q-20 106-50 88Q-60 81-61 64Z','#c88b73');
 path('M73-44Q80-76 55-80Q31-84 26-57L9 13L1-3Q-5-19-19-9Q-29 1-15 24L6 70Q22 96 48 82Q60 77 60 56Z','#809273');
 path('M-59 55L-8 45L0 73L-52 87Z','#f2e3c8');path('M10 43L61 53L55 80L4 69Z','#f2e3c8');
 line('M-53 62L-13 54M-51 73L-9 64M13 53L56 62M11 64L53 73','#b6a589');
 line('M-49-91Q-20-120 0-94Q21-121 51-96',red);
}else if(id==='resilient'){
 path('M-44-73Q0-105 45-73L37-50H-36Z',gold);path('M-38-49H38L54 69Q0 86-54 69Z','#e8d8a7');
 path('M-24-36H24L34 54Q0 64-34 54Z','#fff5c9');
 path('M-17 30Q-32 4-2-18Q-3 6 12 4Q34 31 12 43Q-6 50-17 30Z','#d29250',null);
 path('M-46 71Q0 84 47 71L52 90H-52Z',green);line('M-18-91V-105Q0-132 20-105V-92');
 line('M-90-30L-72-22M82-30L100-37M-68-92L-79-105M77-91L86-103',gold);
}else if(id==='shining'){
 path('M0-109L29-43L102-34L49 16L62 90L0 54L-62 90L-48 17L-103-34L-29-44Z','#e6c77b','#a68c4c');
 face(0,0);oval(-30,14,9,5,'#dfa58b');oval(30,14,9,5,'#dfa58b');
 line('M0-110V-135');path('M-9-143Q0-154 10-143L6-134H-5Z',red);line('M-106 64L-119 79M102 65L116 79M-107-81L-120-89',gold);
}else if(id==='discoverer'){
 oval(0,-15,84,88,'#e6ede4','#778c76');
 path('M-68 32Q-15 7 10 36Q41 14 69 35L51 59H-53Z',cream,'#c4cec0');
 oval(0,17,25,24,cream,ink);oval(0,-14,21,22,cream,ink);face(0,-17);
 path('M-21 1Q0 10 21 0L23 10Q0 20-22 10Z',red);path('M9 10L13 33L24 29L18 8',red);
 path('M-54 59H54L65 92H-65Z','#c3a079');path('M-70 91H70V104H-70Z','#e6c9a2');
 oval(-43,-44,3,3,cream);oval(39,-34,3,3,cream);oval(19,-69,3,3,cream);oval(-19,32,2,2,cream);
}else if(id==='restorer'){
 path('M-60-27Q-72 101 8 96Q58 92 54-27Z','#e5d4b7');
 path('M54-9Q108-29 98 28Q92 58 52 52L55 32Q76 36 78 12Q80-3 54 9Z','#d2b994');
 oval(-3,-27,57,13,cream,ink);oval(-3,-27,47,7,'#9b7654');face(-7,27);
 line('M-28-52Q-44-70-26-89Q-11-102-24-117M4-57Q-10-74 7-92M29-53Q44-68 29-84','#9ba48d');
 path('M-39 67Q-6 77 30 67',null,'#c08b6d');
}else{
 path('M-67 101V-55Q0-136 68-55V101Z','#b2bc9e');
 path('M-50 101V-53Q0-113 51-53V101Z','#fff5d8');
 path('M-49-53L18-82V102H-49Z','#819271');oval(-1,16,4,4,gold);
 path('M55 99Q78 75 103 93',null,green);line('M-80 105H87');
 path('M-23-98Q-9-120 0-105Q14-122 26-99L3-87Z',red,red);
}
// A few snow flecks, placed by hand rather than randomly.
oval(-111,13,2.4,2.4,'#c6c7af');oval(105,-68,2,2,'#c6c7af');oval(80,98,2.5,2.5,'#c6c7af');
ctx.restore();}
export function drawSymbol(canvas,id,color){const r=canvas.getBoundingClientRect();canvas.width=Math.max(300,r.width*2);canvas.height=canvas.width;symbol(canvas.getContext('2d'),id,canvas.width/2,canvas.height/2,canvas.width*.85,color);}
