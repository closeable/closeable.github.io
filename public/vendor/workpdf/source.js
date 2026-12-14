import {generate} from '@pdfme/generator';
import {image} from '@pdfme/schemas';
export async function makeWorksheet(title,fields){
 const pages=[],inputs={};let canvas,ctx,y;
 function page(){if(canvas)pages.push(canvas.toDataURL('image/png'));canvas=document.createElement('canvas');canvas.width=992;canvas.height=1403;ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,992,1403);ctx.fillStyle='#344957';ctx.font='20px sans-serif';ctx.fillText('小天的AI作坊 · 创业手册',68,62);ctx.fillText(String(pages.length+1),908,1340);ctx.font='bold 38px sans-serif';ctx.fillText(title,68,135);y=205;}
 function line(text,bold){if(y>1260)page();ctx.fillStyle=bold?'#243f49':'#242a2c';ctx.font=(bold?'bold ':'')+'26px sans-serif';ctx.fillText(text,68,y);y+=42;}
 page();for(const [name,val] of fields){if(y>1170)page();line(name,true);for(const para of val.split(/\r?\n/)){let s='';ctx.font='26px sans-serif';for(const ch of para){if(s&&ctx.measureText(s+ch).width>850){line(s,false);s='';ctx.font='26px sans-serif'}s+=ch}line(s,false)}y+=18;}pages.push(canvas.toDataURL('image/png'));const schemas=pages.map((v,i)=>{const name='page'+i;inputs[name]=v;return [{name,type:'image',position:{x:0,y:0},width:210,height:297}]});return generate({template:{basePdf:{width:210,height:297,padding:[0,0,0,0]},schemas},inputs:[inputs],plugins:{image}});
}