(() => {
  const button=document.querySelector('#gif-record'), status=document.querySelector('#gif-state'), save=document.querySelector('#gif-save'), source=document.querySelector('#cv');
  let worker, timer, deadline, output;
  function stop(message){clearTimeout(timer);clearTimeout(deadline);worker?.terminate();worker=null;button.disabled=false;status.textContent=message;}
  button.onclick=()=>{
    button.disabled=true;status.textContent='正在录制…';
    try {
      const w=320,h=180,canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
      const ctx=canvas.getContext('2d',{willReadFrequently:true});let count=0;const start=performance.now();
      worker=new Worker('./gif-worker.js',{type:'module'});
      worker.onerror=worker.onmessageerror=()=>stop('录制失败，请重试');
      worker.onmessage=({data})=>{if(data.error){stop('编码失败，请重试');return;}if(output)URL.revokeObjectURL(output);output=URL.createObjectURL(new Blob([data],{type:'image/gif'}));save.href=output;save.hidden=false;stop('完成，可保存或重新录制');};
      function tick(){try{const elapsed=performance.now()-start;if(elapsed>=3000){status.textContent='正在生成 GIF…';worker.postMessage({finish:true});return;}
        ctx.drawImage(source,0,0,w,h);const {buffer}=ctx.getImageData(0,0,w,h).data;worker.postMessage({buffer,w,h,time:Math.round(elapsed)},[buffer]);count++;timer=setTimeout(tick,Math.max(10, (Math.floor((performance.now()-start)/125)+1)*125-(performance.now()-start)));
      }catch{stop('无法读取画面，请重试');}}
      deadline=setTimeout(()=>stop('编码超时，请重试'),30000);tick();
    }catch{stop('当前浏览器无法录制，请重试');}
  };
  document.addEventListener('visibilitychange',()=>{if(worker&&document.hidden)stop('已中断，请回到游戏重新录制');});
  addEventListener('pagehide',()=>{if(worker)stop('录制已中断');if(output){URL.revokeObjectURL(output);output=null;save.hidden=true;}});
})();
