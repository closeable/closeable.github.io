mermaid.initialize({startOnLoad:false,securityLevel:'strict',htmlLabels:false,flowchart:{htmlLabels:false},theme:'neutral',maxTextSize:8000,maxEdges:160,suppressErrorRendering:true});
window.addEventListener('message',async ({source,data})=>{
 if(source!==parent || !data || typeof data.text!=='string') return;
 try {
  if(data.text.length>8000 || !data.text.trim()) throw Error('请输入 1–8000 个字符。');
  if(/%%\s*\{|^\s*---|^\s*(?:click|style|classDef|linkStyle)\s|<\/?[a-z!]|(?:url\s*\(|https?:|data:)/im.test(data.text)) throw Error('请使用纯文本节点和连线，不使用配置指令、链接或自定义样式。');
  if(!/^\s*(?:flowchart|graph)\s+(?:TD|TB|LR|RL|BT)\b/i.test(data.text)) throw Error('请以 flowchart TD 或 flowchart LR 等流程图声明开头。');
  await mermaid.parse(data.text);
  const {svg}=await mermaid.render('ragDiagram',data.text);
  const doc=new DOMParser().parseFromString(svg,'image/svg+xml');
  if(doc.documentElement.localName!=='svg') throw Error('图形输出不完整。');
  // Keep only SVG geometry. Replace all generated CSS before export.
  const allowed=new Set('svg style g defs marker path rect text tspan line polygon polyline circle ellipse title desc'.split(' '));
  for(const node of Array.from(doc.querySelectorAll('*'))){
   if(!allowed.has(node.localName)||node.namespaceURI!=='http://www.w3.org/2000/svg'){node.remove();continue;}
   if(node.localName==='style'){node.textContent='svg{background:white;color:#18232a;font:16px sans-serif}.node rect,.node polygon,.node path,.node circle,.node ellipse{fill:#eff6f4;stroke:#347969;stroke-width:1.6}.flowchart-link{fill:none;stroke:#465a56;stroke-width:2}marker path{fill:#465a56;stroke:#465a56}.cluster rect{fill:#f5f7f7;stroke:#9eafac}text,tspan{fill:#18232a}';}
   const attrs=/^(xmlns|viewBox|width|height|id|class|transform|d|x|y|dx|dy|x1|x2|y1|y2|cx|cy|r|rx|ry|points|markerWidth|markerHeight|markerUnits|refX|refY|orient|preserveAspectRatio|text-anchor|dominant-baseline|role|aria-[\w-]+)$/;
   for(const a of Array.from(node.attributes)) if(!attrs.test(a.name)&&!(/^marker-(start|mid|end)$/.test(a.name)&&/^url\(#[\w-]+\)$/.test(a.value))) node.removeAttribute(a.name);
  }
  parent.postMessage({svg:new XMLSerializer().serializeToString(doc.documentElement)},'*');
 }catch(err){parent.postMessage({error:String(err.message||err).slice(0,400)},'*');}
},{once:true});
parent.postMessage({ready:true},'*');
