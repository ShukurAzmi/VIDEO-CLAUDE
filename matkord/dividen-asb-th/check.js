const {chromium}=require('playwright');const dir=process.argv[2];
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage();
await p.goto('file://'+dir+'/video.html');await p.waitForFunction('window.ready');
const r=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=360;c.height=640;const x=c.getContext('2d');const out=[];
 const Z=[[133,425,313,475,'sari kata'],[-10,397,172,640,'Adila'],[20,68,316,115,'tag']];
 BEATS.forEach((b,i)=>{for(let k=0;k<=8;k++){const t=b._st+b._dur*k/8;x.clearRect(0,0,360,640);drawCard(x,b,t,{noOverlay:true,itemsOnly:true});
   for(const [x0,y0,x1,y1,n] of Z){const X0=Math.max(0,x0);const d=x.getImageData(X0,y0,x1-X0,y1-y0).data;let s=0;for(let j=3;j<d.length;j+=4) if(d[j]>40) s++;if(s>0) out.push(`beat ${i+1} t${k}: ${n} ${s}px`);}}});
 return out;});
console.log(r.length?r.join('\n'):'KOSONG: tiada tindih');await b.close();})();
