const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--allow-file-access-from-files']});
 const p=await b.newPage({viewport:{width:1200,height:800}});p.on('pageerror',e=>console.log('PE',e.message));p.on('console',m=>m.type()==='error'&&console.log('CE',m.text()));
 for(const n of (process.argv[2]||'gold,silver,platinum,tin,copper,crude,lng,palm,rubber,coffee').split(',')){
  await p.goto('file://'+__dirname+'/scene.html?p='+n);await p.waitForFunction(()=>window.done,{timeout:120000});
  const d=await p.evaluate(()=>document.getElementById('c').toDataURL('image/png'));require('fs').writeFileSync(__dirname+'/'+n+'.png',Buffer.from(d.split(',')[1],'base64'));console.log('ok',n)}
 await b.close()})();
