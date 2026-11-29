const {chromium}=require('playwright');const fs=require('fs');const dir=process.argv[2];
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files','--use-gl=angle','--use-angle=swiftshader']});const p=await b.newPage();
await p.goto('file://'+dir+'/sb.html');await p.waitForFunction('window.ready');
const n=await p.evaluate('Math.ceil(BEATS.length/12)');
for(let i=0;i<n;i++){const d=await p.evaluate(`sheet(${i})`);fs.writeFileSync(`${dir}/storyboard_${i+1}.jpg`,Buffer.from(d.split(',')[1],'base64'));}
await b.close();})();
