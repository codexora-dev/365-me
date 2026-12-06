export function symbol(ctx,id,x,y,size,color){ctx.save();ctx.translate(x,y);ctx.scale(size/300,size/300);ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=2.2;
 if(id==='explorer'){for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(-125+i*20,90);ctx.lineTo(i*10,-110+i*18);ctx.lineTo(125-i*14,90);ctx.stroke();}}
 else if(id==='grower'){for(let i=0;i<5;i++){ctx.beginPath();ctx.ellipse((i-2)*22,45-i*22,30,65,(i-2)*.3,0,Math.PI*2);ctx.stroke();}ctx.beginPath();ctx.moveTo(0,115);ctx.lineTo(0,-100);ctx.stroke();}
 else if(id==='connector'){for(let i=0;i<3;i++){ctx.beginPath();ctx.arc((i-1)*65,0,78,0,Math.PI*2);ctx.stroke();}}
 else if(id==='resilient'){for(let i=0;i<7;i++){ctx.beginPath();ctx.arc(0,65,45+i*14,Math.PI,Math.PI*2);ctx.stroke();}ctx.beginPath();ctx.moveTo(-130,90);ctx.lineTo(130,90);ctx.stroke();}
 else if(id==='shining'){for(let i=0;i<24;i++){const a=i*Math.PI/12;ctx.beginPath();ctx.moveTo(Math.cos(a)*40,Math.sin(a)*40);ctx.lineTo(Math.cos(a)*125,Math.sin(a)*125);ctx.stroke();}ctx.beginPath();ctx.arc(0,0,24,0,Math.PI*2);ctx.fill();}
 else if(id==='discoverer'){for(let i=0;i<5;i++){ctx.save();ctx.rotate(i*Math.PI/5);ctx.beginPath();ctx.ellipse(0,0,125,42,0,0,Math.PI*2);ctx.stroke();ctx.restore();}}
 else if(id==='restorer'){for(let j=0;j<6;j++){ctx.beginPath();for(let i=-125;i<=125;i++){const y0=Math.sin(i/45+j*.3)*20+(j-2.5)*27;i===-125?ctx.moveTo(i,y0):ctx.lineTo(i,y0);}ctx.stroke();}}
 else {for(let i=0;i<6;i++){ctx.save();ctx.rotate(i*.18);ctx.strokeRect(-90+i*8,-95+i*8,180-i*16,190-i*16);ctx.restore();}}
 ctx.restore();}
export function drawSymbol(canvas,id,color){const r=canvas.getBoundingClientRect();canvas.width=Math.max(300,r.width*2);canvas.height=canvas.width;symbol(canvas.getContext('2d'),id,canvas.width/2,canvas.height/2,canvas.width*.85,color);}
