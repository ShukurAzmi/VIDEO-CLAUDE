const {chromium}=require('playwright');const fs=require('fs');
const [dir,out,dur,w,W]=[process.argv[2],process.argv[3],+process.argv[4],+process.argv[5],+process.argv[6]];
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files','--use-gl=angle','--use-angle=swiftshader']});
const p=await b.newPage({viewport:{width:1080,height:1920}});await p.goto('file://'+dir+'/video.html');await p.waitForFunction('window.ready');
const N=Math.ceil(dur*30);
for(let f=w;f<N;f+=W){const fn=`${out}/f${String(f).padStart(5,'0')}.jpg`;if(fs.existsSync(fn))continue;
 const d=await p.evaluate(t=>{render(t);return document.getElementById('c').toDataURL('image/jpeg',0.9);},f/30);
 fs.writeFileSync(fn,Buffer.from(d.split(',')[1],'base64'));}
await b.close();})();
