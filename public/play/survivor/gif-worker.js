import {GIFEncoder,quantize,applyPalette} from './gifenc-1.0.3/gifenc.esm.js';
const gif=GIFEncoder();let pending;
function flush(next){if(!pending)return;const {pixels,palette,w,h,time}=pending;gif.writeFrame(pixels,w,h,{palette,delay:Math.max(10,next-time),repeat:0});}
self.onmessage=({data})=>{try{
  if(data.finish){flush(3000);gif.finish();const bytes=gif.bytes();self.postMessage(bytes,[bytes.buffer]);return;}
  const rgba=new Uint8Array(data.buffer),palette=quantize(rgba,128),pixels=applyPalette(rgba,palette);
  const time=Math.round(data.time/10)*10;flush(time);pending={pixels,palette,w:data.w,h:data.h,time:pending?time:0};
}catch{self.postMessage({error:true});}};
