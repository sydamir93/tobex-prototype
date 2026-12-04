/* ================= 3D GAMES (three.js) ================= */
const REDUCED=()=>S.set.motion||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function whenTHREE(cb){if(window.THREE)return cb();let n=0;const t=setInterval(()=>{if(window.THREE){clearInterval(t);cb()}else if(++n>150){clearInterval(t);cb(new Error('three.js did not load'))}},100);onLeave(()=>clearInterval(t))}
function glFallback(stage,msg){const d=document.createElement('div');d.className='no-gl';d.innerHTML=`<div class="stack" style="align-items:center;max-width:380px"><div class="big-ic gold">${I('triangle-exclamation')}</div><h3 class="t-h2" style="color:#FFE9A6">3D view unavailable</h3><p class="sm" style="color:#BFD6C7">${msg||'Your browser could not start WebGL, so this animation cannot run here.'} Try a current version of Chrome, Edge, Firefox or Safari.</p><button class="btn-ghost-l" data-go="rewards">Back to Rewards</button></div>`;stage.appendChild(d)}
function makeEnv(renderer){
  const sc=new THREE.Scene();
  sc.add(new THREE.Mesh(new THREE.BoxGeometry(44,26,44),new THREE.MeshBasicMaterial({color:0x06100b,side:THREE.BackSide})));
  const panel=(w,h,x,y,z,c)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,1,0);sc.add(m)};
  panel(14,7,-10,11,9,new THREE.Color(10,8,4.8));
  panel(3,15,13,3,3,new THREE.Color(5.5,5,3.8));
  panel(16,3,0,7,-15,new THREE.Color(4.2,4.2,3.8));
  panel(18,3,0,-1,15,new THREE.Color(.8,1.7,1.1));
  panel(10,10,2,12,0,new THREE.Color(3.2,2.7,1.9));
  panel(4,10,-14,2,-4,new THREE.Color(2,2.4,2.2));
  const pm=new THREE.PMREMGenerator(renderer);const rt=pm.fromScene(sc,0.02);pm.dispose();return rt.texture;
}
function newRenderer(canvas){
  const r=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
  r.setPixelRatio(Math.min(window.devicePixelRatio||1,2));r.outputEncoding=THREE.sRGBEncoding;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.08;
  r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;return r;
}
const cvs=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
/* ----- egg engraving ----- */
function paintEgg(ctx,W,H,m){
  const b=m==='b';const base=b?'#7d7d7d':'#7e7e7e',deep=b?'#000':'#fff',soft=b?'#2c2c2c':'#c8c8c8',hi=b?'#ededed':'#7e7e7e';
  ctx.fillStyle=base;ctx.fillRect(0,0,W,H);ctx.lineCap='round';ctx.lineJoin='round';
  const L=(fn,w=3)=>{ctx.strokeStyle=soft;ctx.lineWidth=w+5;fn();ctx.stroke();ctx.strokeStyle=deep;ctx.lineWidth=w;fn();ctx.stroke()};
  for(let r=0;r<5;r++){const y=40+r*40;for(let i=-1;i<=33;i++){const x=(i+(r%2?.5:0))*(W/32);L(()=>{ctx.beginPath();ctx.arc(x,y,W/64,0,Math.PI)},2.4)}}
  const band=y=>{L(()=>{ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y)},3);L(()=>{ctx.beginPath();ctx.moveTo(0,y+18);ctx.lineTo(W,y+18)},3);ctx.fillStyle=deep;for(let x=16;x<W;x+=32){ctx.beginPath();ctx.arc(x,y+9,4,0,7);ctx.fill()}};
  band(236);band(540);band(880);
  const cy=395;
  const motif=cx=>{[96,70,44].forEach((s,i)=>L(()=>{ctx.beginPath();ctx.moveTo(cx,cy-s*1.3);ctx.lineTo(cx+s,cy);ctx.lineTo(cx,cy+s*1.3);ctx.lineTo(cx-s,cy);ctx.closePath()},i?2.2:3));
    for(let p=0;p<8;p++){const a=p/8*Math.PI*2;L(()=>{ctx.beginPath();ctx.ellipse(cx+Math.cos(a)*22,cy+Math.sin(a)*22,13,5,a,0,Math.PI*2)},2)}
    ctx.fillStyle=deep;ctx.beginPath();ctx.arc(cx,cy,6,0,7);ctx.fill();
    const wv=x0=>L(()=>{ctx.beginPath();for(let y=282;y<=508;y+=5)ctx.lineTo(x0+Math.sin(y/20)*16,y)},2.4);wv(cx+128);};
  for(let k=0;k<8;k++){if(k===2||k===6)continue;motif(k*256);if(k===0)motif(W)}
  [512,1536].forEach(cx=>{
    L(()=>{ctx.beginPath();ctx.arc(cx,cy,150,0,7)},3.5);L(()=>{ctx.beginPath();ctx.arc(cx,cy,134,0,7)},2);
    ctx.fillStyle=deep;for(let a=0;a<48;a++){const t=a/48*Math.PI*2;ctx.beginPath();ctx.arc(cx+Math.cos(t)*142,cy+Math.sin(t)*142,3.2,0,7);ctx.fill()}
    ctx.fillStyle=b?'#c4c4c4':base;ctx.beginPath();ctx.arc(cx,cy,120,0,7);ctx.fill();
    ctx.fillStyle=deep;ctx.font='700 176px Cinzel, Georgia, serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('T',cx,cy+10);
    L(()=>{ctx.beginPath();ctx.moveTo(cx-90,cy+98);ctx.quadraticCurveTo(cx,cy+60,cx+90,cy-58)},2.6);
  });
  for(let i=0;i<96;i++){const x=i*W/96+W/192;L(()=>{ctx.beginPath();ctx.moveTo(x,578);ctx.quadraticCurveTo(x+4,720,x,862)},2)}
  ctx.fillStyle=deep;for(let x=20;x<W;x+=40){ctx.beginPath();ctx.arc(x,960,5,0,7);ctx.fill();ctx.beginPath();ctx.arc(x+20,990,3.5,0,7);ctx.fill()}
}
function eggTextures(r){
  const W=2048,H=1024;const bc=cvs(W,H),rc=cvs(W,H);paintEgg(bc.getContext('2d'),W,H,'b');paintEgg(rc.getContext('2d'),W,H,'r');
  const bump=new THREE.CanvasTexture(bc),rough=new THREE.CanvasTexture(rc);const an=r.capabilities.getMaxAnisotropy();bump.anisotropy=rough.anisotropy=an;bump.wrapS=rough.wrapS=THREE.RepeatWrapping;
  return {bump,rough};
}
function eggPoints(n=80){const p=[];for(let i=0;i<=n;i++){const t=Math.PI*i/n;p.push(new THREE.Vector2(Math.max(0,Math.sin(t))*0.95*(1+0.14*Math.cos(t)),-Math.cos(t)*1.35))}return p}
/* ----- coin ----- */
function circText(ctx,text,cx,cy,rad,size,start){ctx.save();ctx.translate(cx,cy);ctx.font=`700 ${size}px Cinzel, Georgia, serif`;ctx.textAlign='center';ctx.textBaseline='middle';const step=Math.PI*2/text.length;for(let i=0;i<text.length;i++){ctx.save();ctx.rotate(start+i*step);ctx.translate(0,-rad);ctx.fillText(text[i],0,0);ctx.restore()}ctx.restore()}
function coinTextures(r){
  const N=512,c=N/2;const mk=mode=>{const cv=cvs(N,N),x=cv.getContext('2d');const b=mode==='b';
    if(b){x.fillStyle='#7a7a7a';x.fillRect(0,0,N,N)}else{const g=x.createRadialGradient(c*.8,c*.7,20,c,c,c);g.addColorStop(0,'#F4C95A');g.addColorStop(.55,'#D9A12A');g.addColorStop(1,'#9A680C');x.fillStyle=g;x.fillRect(0,0,N,N)}
    const hi=b?'#fff':'rgba(250,200,90,.55)',lo=b?'#000':'rgba(80,45,0,.6)';
    x.strokeStyle=hi;x.lineWidth=14;x.beginPath();x.arc(c,c,c-14,0,7);x.stroke();
    x.strokeStyle=lo;x.lineWidth=3;x.beginPath();x.arc(c,c,c-26,0,7);x.stroke();
    x.fillStyle=hi;for(let a=0;a<64;a++){const t=a/64*Math.PI*2;x.beginPath();x.arc(c+Math.cos(t)*(c-42),c+Math.sin(t)*(c-42),5,0,7);x.fill()}
    x.fillStyle=b?'#d8d8d8':'rgba(255,246,200,.5)';circText(x,'TOBEX COMMODITIES · FINE GOLD 999.9 · ',c,c,c-80,30,-Math.PI/2+.05);
    x.strokeStyle=hi;x.lineWidth=5;x.beginPath();x.arc(c,c,c-112,0,7);x.stroke();
    x.fillStyle=b?'#a6a6a6':'rgba(255,240,170,.18)';x.beginPath();x.arc(c,c,c-120,0,7);x.fill();
    for(let k=0;k<20;k++){const t=k/20*Math.PI*2;x.save();x.translate(c+Math.cos(t)*100,c+Math.sin(t)*100);x.rotate(t);x.fillStyle=hi;x.beginPath();x.ellipse(0,0,16,6,0,0,7);x.fill();x.restore()}
    x.fillStyle=b?'#fff':'rgba(120,75,0,.75)';x.font='700 190px Cinzel, Georgia, serif';x.textAlign='center';x.textBaseline='middle';x.fillText('T',c,c+8);
    if(!b){x.fillStyle='rgba(120,75,0,.6)';x.font='700 22px Cinzel, Georgia, serif';x.fillText('1 OZ',c,c+104)}else{x.fillStyle='#fff';x.font='700 22px Cinzel, Georgia, serif';x.fillText('1 OZ',c,c+104)}
    return cv};
  const face=new THREE.CanvasTexture(mk('c'));face.encoding=THREE.sRGBEncoding;const bump=new THREE.CanvasTexture(mk('b'));
  const ec=cvs(128,16),ex=ec.getContext('2d');ex.fillStyle='#808080';ex.fillRect(0,0,128,16);ex.fillStyle='#fff';for(let i=0;i<128;i+=4)ex.fillRect(i,0,2,16);const edge=new THREE.CanvasTexture(ec);edge.wrapS=edge.wrapT=THREE.RepeatWrapping;edge.repeat.set(3,1);
  const an=r.capabilities.getMaxAnisotropy();face.anisotropy=bump.anisotropy=an;
  return {face,bump,edge};
}
function coinKit(r,env){
  const t=coinTextures(r);t.face.encoding=THREE.sRGBEncoding;
  const faceM=new THREE.MeshStandardMaterial({map:t.face,bumpMap:t.bump,bumpScale:3.2,metalness:1,roughness:.27,envMap:env,envMapIntensity:1.35});
  const edgeM=new THREE.MeshStandardMaterial({color:new THREE.Color(0xE0AE3A).convertSRGBToLinear(),bumpMap:t.edge,bumpScale:2,metalness:1,roughness:.34,envMap:env,envMapIntensity:1.05});
  const geo=new THREE.CylinderGeometry(1,1,.15,64,1);
  return {geo,mats:[edgeM,faceM,faceM],dispose(){geo.dispose();faceM.dispose();edgeM.dispose();Object.values(t).forEach(x=>x.dispose())}};
}
const glowTex=()=>{const c=cvs(64,64),x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,240,180,1)');g.addColorStop(.3,'rgba(255,200,90,.6)');g.addColorStop(1,'rgba(255,200,90,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)};
/* ================= GOLDEN EGG ================= */
const EGG_PRIZES=[
 {k:'ep',v:200,w:34,tier:'Common',t:'200 Energy Points'},{k:'ep',v:500,w:24,tier:'Uncommon',t:'500 Energy Points'},{k:'cash',v:1,w:17,tier:'Rare',t:'$1.00 wallet bonus'},
 {k:'ep',v:800,w:10,tier:'Rare',t:'800 Energy Points'},{k:'pass',v:1,w:6,tier:'Uncommon',t:'Gold Coin Rain pass'},{k:'cash',v:2.5,w:6,tier:'Epic',t:'$2.50 wallet bonus'},{k:'cash',v:10,w:3,tier:'Legendary',t:'$10.00 wallet bonus'}
];
const pickPrize=()=>{const tot=EGG_PRIZES.reduce((a,p)=>a+p.w,0);let x=Math.random()*tot;for(const p of EGG_PRIZES){x-=p.w;if(x<=0)return p}return EGG_PRIZES[0]};
function vEgg(){
  return `${pageHead('Golden Egg Smashing','Three hits crack the egg. Each smash uses one chance.',btn('Rewards Centre',{v:'sec',i:'arrow-left',go:'rewards'})+btn('Get chances',{v:'sec',i:'bolt',act:'buyChance',d:{k:'egg'}}))}
  <div class="stage" id="eggStage" aria-label="Golden egg 3D scene"><div class="stage-bg"><div class="rays"></div></div><canvas id="eggCv" aria-label="Golden egg on a pedestal. Press Smash to crack it." tabindex="0"></canvas><div class="flash" id="eggFlash"></div>
   <div class="hud"><div class="hud-pill"><span><small>Chances</small><b class="num" id="eggChances">${S.eggChances}</b></span></div><div class="hud-pill"><span><small>Hits</small><b class="num" id="eggHits">0 / 3</b></span></div></div>
   <div class="stage-ctl"><div class="hint" id="eggHint" role="status">Press Smash or tap the egg</div><button class="btn-gold-l" id="smashBtn" type="button">${I('hammer')}<span>Smash</span></button></div><div id="eggReveal"></div></div>
  <div class="grid s-7-5" style="margin-top:16px;align-items:start">${card('Prizes and odds',`${EGG_PRIZES.map(p=>`<div class="prize-row"><span class="tx-ic out">${I(p.k==='cash'?'sack-dollar':p.k==='ep'?'bolt':'ticket')}</span><div><b class="sm">${p.t}</b><div class="xs muted">${p.tier}</div></div><span class="pct num">${p.w}%</span></div>`).join('')}<p class="xs muted" style="margin-top:10px">Illustrative prototype outcomes. No real rewards are processed.</p>`)}
  ${card('Your recent rewards',`<div class="list" style="margin:-8px -18px">${REW_LOG.filter(r=>r.kind==='Golden Egg').sort((a,b)=>b.date-a.date).slice(0,5).map(r=>`<div class="list-i"><span class="tx-ic out">${I('egg')}</span><span class="grow sm"><b>${r.title}</b><span class="muted" style="display:block">${fDT(r.date)}</span></span><b class="num pos">${r.val}</b></div>`).join('')}</div>`)}</div>`;
}
function mountEgg(){
  const stage=$('#eggStage'),canvas=$('#eggCv');if(!stage)return;
  whenTHREE(err=>{
    if(err||!$('#eggStage')){return err&&glFallback(stage,'The 3D library could not be loaded.')}
    let renderer;try{renderer=newRenderer(canvas)}catch(e){return glFallback(stage)}
    const reduced=REDUCED();
    const scene=new THREE.Scene(),env=makeEnv(renderer);scene.environment=env;
    const cam=new THREE.PerspectiveCamera(34,1,.1,100);
    const tx=eggTextures(renderer);
    const goldM=new THREE.MeshStandardMaterial({color:0xF0BC4E,metalness:1,roughness:.42,roughnessMap:tx.rough,bumpMap:tx.bump,bumpScale:5,envMap:env,envMapIntensity:1.45});
    const innerM=new THREE.MeshStandardMaterial({color:0xB5832A,metalness:1,roughness:.5,envMap:env,side:THREE.DoubleSide});
    const trimM=new THREE.MeshStandardMaterial({color:0xE2B650,metalness:1,roughness:.22,envMap:env,envMapIntensity:1.4});
    const marbleM=new THREE.MeshStandardMaterial({color:0x0E3B25,metalness:.2,roughness:.16,envMap:env,envMapIntensity:.9});
    const floorM=new THREE.MeshStandardMaterial({color:0x071710,metalness:.5,roughness:.4,envMap:env,envMapIntensity:.6});
    const disposables=[goldM,innerM,trimM,marbleM,floorM,tx.bump,tx.rough,env];
    /* stage */
    const Y0=0;
    const floor=new THREE.Mesh(new THREE.CircleGeometry(16,64),floorM);floor.rotation.x=-Math.PI/2;floor.position.y=-1.1;floor.receiveShadow=true;scene.add(floor);
    const cyl=(rt,rb,h,y,m)=>{const g=new THREE.CylinderGeometry(rt,rb,h,72);const me=new THREE.Mesh(g,m);me.position.y=y;me.castShadow=true;me.receiveShadow=true;scene.add(me);disposables.push(g);return me};
    cyl(2.5,2.6,.3,-.95,marbleM);cyl(2.1,2.2,.36,-.62,marbleM);cyl(1.4,1.6,.46,-.21,marbleM);
    const torus=(r,t,y)=>{const g=new THREE.TorusGeometry(r,t,20,96);const m=new THREE.Mesh(g,trimM);m.rotation.x=Math.PI/2;m.position.y=y;m.castShadow=true;scene.add(m);disposables.push(g)};
    torus(2.52,.045,-.8);torus(2.12,.04,-.44);torus(1.62,.05,.0);torus(1.42,.035,-.04);
    const top=new THREE.Mesh(new THREE.CylinderGeometry(1.64,1.64,.04,72),marbleM);top.position.y=-.02;top.receiveShadow=true;scene.add(top);disposables.push(top.geometry);
    const cradle=(()=>{const g=new THREE.TorusGeometry(.6,.085,20,64);const m=new THREE.Mesh(g,trimM);m.rotation.x=Math.PI/2;m.position.y=Y0+.12;m.castShadow=true;scene.add(m);disposables.push(g);return m})();
    /* egg */
    const eggS=.86,eggY=Y0+.1+1.35*eggS;
    const eggGeo=new THREE.LatheGeometry(eggPoints(80),128);disposables.push(eggGeo);
    const egg=new THREE.Mesh(eggGeo,goldM);egg.castShadow=true;egg.scale.setScalar(eggS);egg.position.y=eggY;scene.add(egg);
    /* cracks */
    const CW=2048,CH=1024,crackC=cvs(CW,CH),cx=crackC.getContext('2d');const crackTex=new THREE.CanvasTexture(crackC);
    const crackM=new THREE.MeshBasicMaterial({map:crackTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,color:new THREE.Color(2.4,1.7,.7)});
    const crack=new THREE.Mesh(eggGeo,crackM);crack.scale.setScalar(eggS*1.004);crack.position.y=eggY;scene.add(crack);
    const glowM=new THREE.MeshBasicMaterial({map:glowTex(),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0});const glow=new THREE.Mesh(new THREE.PlaneGeometry(7,7),glowM);glow.position.set(0,eggY,1.2);scene.add(glow);disposables.push(glow.geometry,glowM.map,glowM);
    function drawCracks(level){
      cx.save();cx.lineCap='round';cx.lineJoin='round';
      const n=2+level*2;
      for(let i=0;i<n;i++){
        let x=W0()+ (Math.random()-.5)*(60+level*40),y=480+(Math.random()-.5)*(80+level*60),a=Math.random()*Math.PI*2;const len=10+Math.floor(Math.random()*8)+level*6;const pts=[[x,y]];
        for(let s=0;s<len;s++){a+=(Math.random()-.5)*1.1;const st=14+Math.random()*16;x+=Math.cos(a)*st;y+=Math.sin(a)*st;pts.push([x,y]);if(Math.random()<.16&&s>2){branch(x,y,a+(Math.random()<.5?1:-1)*(.7+Math.random()*.6),6+level*2)}}
        stroke(pts,5+level);
      }
      cx.restore();crackTex.needsUpdate=true;
      function W0(){return CW*.375}
      function branch(x,y,a,len){const p=[[x,y]];for(let s=0;s<len;s++){a+=(Math.random()-.5)*1.2;x+=Math.cos(a)*(10+Math.random()*12);y+=Math.sin(a)*(10+Math.random()*12);p.push([x,y])}stroke(p,3)}
      function stroke(p,w){cx.shadowColor='rgba(255,190,70,1)';cx.shadowBlur=22;cx.strokeStyle='rgba(255,240,190,.95)';cx.lineWidth=w;cx.beginPath();p.forEach((q,i)=>i?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1]));cx.stroke();cx.shadowBlur=0;cx.strokeStyle='#fff';cx.lineWidth=Math.max(1,w*.35);cx.stroke()}
    }
    /* mallet */
    const mallet=new THREE.Group();
    const handle=new THREE.Mesh(new THREE.CylinderGeometry(.07,.085,2.6,20),new THREE.MeshStandardMaterial({color:0x4a2e18,roughness:.6,metalness:.05,envMap:env}));handle.position.y=-1.3;handle.castShadow=true;
    const head=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.85,40),trimM);head.rotation.x=Math.PI/2;head.position.y=-2.62;head.castShadow=true;
    const caps=[-.46,.46].map(z=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.33,.33,.08,40),new THREE.MeshStandardMaterial({color:0x0E5A33,metalness:.6,roughness:.3,envMap:env}));m.rotation.x=Math.PI/2;m.position.set(0,-2.62,z);return m});
    mallet.add(handle,head,...caps);const arm=new THREE.Group();arm.rotation.y=-.8;arm.add(mallet);mallet.position.set(2.9,3.4,0);mallet.rotation.z=1.0;mallet.visible=false;scene.add(arm);
    disposables.push(handle.geometry,head.geometry,handle.material,caps[0].geometry,caps[0].material);
    /* lights */
    scene.add(new THREE.AmbientLight(0x88aa99,.18));
    const key=new THREE.DirectionalLight(0xfff0d0,1.4);key.position.set(-4,8,6);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-5;key.shadow.camera.right=5;key.shadow.camera.top=6;key.shadow.camera.bottom=-4;key.shadow.bias=-.0004;scene.add(key);
    const spot=new THREE.SpotLight(0xffe2a0,2.2,30,.5,.7,1);spot.position.set(0,11,2);spot.target.position.set(0,1,0);scene.add(spot,spot.target);
    const inner=new THREE.PointLight(0xffc060,0,10,2);inner.position.set(0,eggY,0);scene.add(inner);
    /* beam + dust */
    const ac=cvs(4,256),ax=ac.getContext('2d'),ag=ax.createLinearGradient(0,0,0,256);ag.addColorStop(0,'#fff');ag.addColorStop(1,'#000');ax.fillStyle=ag;ax.fillRect(0,0,4,256);const aTex=new THREE.CanvasTexture(ac);
    const beam=new THREE.Mesh(new THREE.ConeGeometry(2.8,12,64,1,true),new THREE.MeshBasicMaterial({color:0xffe3a0,transparent:true,opacity:.09,alphaMap:aTex,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));beam.position.y=6;scene.add(beam);disposables.push(beam.geometry,beam.material,aTex);
    const dustN=reduced?40:110,dg=new THREE.BufferGeometry(),dp=new Float32Array(dustN*3),dv=[];for(let i=0;i<dustN;i++){dp.set([(Math.random()-.5)*5,Math.random()*9-1,(Math.random()-.5)*5],i*3);dv.push(.05+Math.random()*.12)}dg.setAttribute('position',new THREE.BufferAttribute(dp,3));
    const gt=glowTex();const dust=new THREE.Points(dg,new THREE.PointsMaterial({size:.07,map:gt,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false,color:0xffe0a0}));scene.add(dust);disposables.push(dg,dust.material,gt);
    /* sparks */
    const SN=260,sg=new THREE.BufferGeometry(),sp=new Float32Array(SN*3).fill(-999),sv=new Float32Array(SN*3),sl=new Float32Array(SN);sg.setAttribute('position',new THREE.BufferAttribute(sp,3));
    const sparks=new THREE.Points(sg,new THREE.PointsMaterial({size:.14,map:gt,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,color:0xffd060}));sparks.frustumCulled=false;scene.add(sparks);disposables.push(sg,sparks.material);
    let sparkI=0;const emit=(p,n,sp0,up)=>{for(let k=0;k<n;k++){const i=(sparkI++)%SN;sp.set([p.x,p.y,p.z],i*3);const a=Math.random()*Math.PI*2,b=Math.random()*Math.PI-.4,s=sp0*(.4+Math.random());sv.set([Math.cos(a)*Math.cos(b)*s,Math.sin(b)*s+up,Math.sin(a)*Math.cos(b)*s],i*3);sl[i]=.6+Math.random()*.7}};
    /* coins + shards */
    const kit=coinKit(renderer,env);disposables.push({dispose:kit.dispose});
    const coins=[],shards=[];
    /* state */
    const st={hits:0,phase:'ready',prize:null,t:0,shake:0,swing:-1,impacted:false,burstT:0,revealT:-1,coinQ:0,flash:0};
    const hint=$('#eggHint'),hitsEl=$('#eggHits'),chEl=$('#eggChances'),smash=$('#smashBtn'),flashEl=$('#eggFlash');
    function size(){const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);cam.aspect=w/h;let d=8.6;const need=5.8/(2*Math.tan(cam.fov*Math.PI/360)*cam.aspect);d=Math.max(d,need);cam.position.set(0,1.7+d*.02,d);cam.lookAt(0,1.1,0);cam.updateProjectionMatrix()}
    size();const ro=new ResizeObserver(size);ro.observe(stage);
    /* shards from egg surface */
    function buildShards(){
      const g=new THREE.LatheGeometry(eggPoints(64),96);const pos=g.attributes.position,nor=g.attributes.normal,uv=g.attributes.uv,idx=g.index.array;const nV=pos.count;
      const seeds=[];for(let i=0;i<34;i++){const v=Math.floor(Math.random()*nV);seeds.push(new THREE.Vector3(pos.getX(v),pos.getY(v),pos.getZ(v)))}
      const lab=new Int16Array(nV);const tp=new THREE.Vector3();for(let v=0;v<nV;v++){tp.set(pos.getX(v),pos.getY(v),pos.getZ(v));let b=1e9,bi=0;seeds.forEach((s,i)=>{const d=s.distanceToSquared(tp);if(d<b){b=d;bi=i}});lab[v]=bi}
      const per=seeds.map(()=>[]);for(let t=0;t<idx.length;t+=3){const a=idx[t],b=idx[t+1],c=idx[t+2];if(a===b||b===c||a===c)continue;const l=lab[a]===lab[b]||lab[a]===lab[c]?lab[a]:lab[b];per[l].push(a,b,c)}
      const out=[];
      per.forEach(tris=>{
        if(tris.length<6)return;
        const ec=new Map();for(let i=0;i<tris.length;i+=3){for(let k=0;k<3;k++){const a=tris[i+k],b=tris[i+(k+1)%3];const key=a<b?a+'_'+b:b+'_'+a;const e=ec.get(key);if(e)e.n++;else ec.set(key,{a,b,n:1})}}
        const P=[],N=[],UV=[],P2=[],N2=[];const c=new THREE.Vector3();let cn=0;
        const V=i=>new THREE.Vector3(pos.getX(i),pos.getY(i),pos.getZ(i));
        tris.forEach(i=>{c.add(V(i));cn++});c.multiplyScalar(1/cn);
        tris.forEach(i=>{P.push(pos.getX(i)-c.x,pos.getY(i)-c.y,pos.getZ(i)-c.z);N.push(nor.getX(i),nor.getY(i),nor.getZ(i));UV.push(uv.getX(i),uv.getY(i))});
        const sc2=.93;
        for(let i=0;i<tris.length;i+=3){for(const k of [0,2,1]){const v=tris[i+k];P2.push((pos.getX(v)*sc2)-c.x,(pos.getY(v)*sc2)-c.y,(pos.getZ(v)*sc2)-c.z);N2.push(-nor.getX(v),-nor.getY(v),-nor.getZ(v))}}
        ec.forEach(e=>{if(e.n!==1)return;const a=V(e.a),b=V(e.b),a2=a.clone().multiplyScalar(sc2),b2=b.clone().multiplyScalar(sc2);const nn=b.clone().sub(a).cross(a2.clone().sub(a)).normalize();[[a,b,b2],[a,b2,a2]].forEach(tr=>tr.forEach(p=>{P2.push(p.x-c.x,p.y-c.y,p.z-c.z);N2.push(nn.x,nn.y,nn.z)}))});
        const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(P.concat(P2),3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(N.concat(N2),3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(UV.concat(new Array(P2.length/3*2).fill(0)),2));
        geo.addGroup(0,P.length/3,0);geo.addGroup(P.length/3,P2.length/3,1);geo.computeBoundingSphere();
        out.push({geo,c});
      });
      g.dispose();return out;
    }
    function burst(){
      egg.visible=false;crack.visible=false;
      egg.updateMatrixWorld();const E=new THREE.Vector3(0,eggY,0);
      buildShards().forEach(s=>{
        const m=new THREE.Mesh(s.geo,[goldM,innerM]);m.castShadow=true;const wp=s.c.clone().multiplyScalar(eggS).add(new THREE.Vector3(0,eggY,0)).applyAxisAngle(new THREE.Vector3(0,1,0),egg.rotation.y);
        m.scale.setScalar(eggS);m.rotation.y=egg.rotation.y;m.position.copy(wp);scene.add(m);
        const dir=wp.clone().sub(E);const up=dir.y>0?1:.4;dir.normalize();const sp0=2.2+Math.random()*3.2;
        shards.push({m,v:dir.multiplyScalar(sp0).add(new THREE.Vector3(0,2.4+Math.random()*3.6*up,0)),w:new THREE.Vector3((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14),r:Math.max(.12,s.geo.boundingSphere.radius*eggS*.55),rest:false,geo:s.geo});
      });
      st.coinQ=reduced?18:38;st.burstT=0;st.burstAt=performance.now();st.flash=1;emit(E,reduced?60:200,6,2);
    }
    function spawnCoin(){
      const m=new THREE.Mesh(kit.geo,kit.mats);const s=.22+Math.random()*.08;m.scale.setScalar(s);m.castShadow=true;m.position.set((Math.random()-.5)*.4,eggY+(Math.random()-.5)*.4,(Math.random()-.5)*.4);m.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6);scene.add(m);
      const a=Math.random()*Math.PI*2,h=1.2+Math.random()*2.2;coins.push({m,s,v:new THREE.Vector3(Math.cos(a)*h,6+Math.random()*5,Math.sin(a)*h),w:new THREE.Vector3((Math.random()-.5)*16,(Math.random()-.5)*16,(Math.random()-.5)*16),rest:false});
    }
    function phys(o,dt,rad){
      if(o.rest)return;const p=o.m.position;o.v.y-=17*dt;p.addScaledVector(o.v,dt);o.m.rotation.x+=o.w.x*dt;o.m.rotation.y+=o.w.y*dt;o.m.rotation.z+=o.w.z*dt;
      const rr=Math.hypot(p.x,p.z);const fy=(rr<1.55?Y0:rr<2.15?-.44:rr<2.55?-.8:-1.08)+rad;
      if(p.y<fy){p.y=fy;if(Math.abs(o.v.y)>1.1){o.v.y*=-.32;o.v.x*=.72;o.v.z*=.72;o.w.multiplyScalar(.6)}else{o.rest=true;o.v.set(0,0,0);if(o.s){o.m.rotation.set(0,o.m.rotation.y,0);p.y=fy-rad+.075*o.s}}}
    }
    function hitFx(){
      st.shake=1;st.flash=.35;const p=new THREE.Vector3(.6,1.5,.62);emit(p,reduced?16:48,4.5,1.5);inner.intensity=3;
      st.hits++;hitsEl.textContent=st.hits+' / 3';
      if(st.hits<3){drawCracks(st.hits);hint.textContent=st.hits===1?'A crack appears. Two more hits.':'The shell is giving way. One more hit.';}
      else{st.phase='bursting';hint.textContent='';smash.disabled=true;smash.hidden=true;$('#eggHint').hidden=true;setTimeout(burst,80)}
    }
    function doSmash(){
      if(st.phase!=='ready'||st.swing>=0)return;
      if(st.hits===0){
        if(S.eggChances<=0){closeModal();confirmDialog({title:'No chances left',body:'Buy an extra Golden Egg chance for 500 Energy Points, or come back after your weekly reset.',label:'Buy for 500 EP',icon:'egg',onYes:()=>{buyChance('egg')}});return}
        S.eggChances--;chEl.textContent=S.eggChances;st.prize=pickPrize();
      }
      st.swing=0;st.impacted=false;
    }
    smash.addEventListener('click',doSmash);
    canvas.addEventListener('pointerdown',e=>{e.preventDefault();const r=canvas.getBoundingClientRect();const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;if(x>.25&&x<.75&&y>.12&&y<.85)doSmash()});
    canvas.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();doSmash()}});
    function showReveal(){
      const p=st.prize;st.phase='reveal';
      applyPrize(p);
      const wrap=$('#eggReveal');if(!wrap)return;
      const val=p.k==='cash'?`${money(p.v)}`:p.k==='ep'?`${num(p.v)}<small>EP</small>`:`+1<small>pass</small>`;
      wrap.innerHTML=`<div class="reveal" role="dialog" aria-label="Reward"><div class="reveal-card"><div class="tier">${p.tier} reward</div><h3>You cracked the golden egg</h3><div class="amt num">${val}</div><p>${p.k==='cash'?'Added to your wallet as a bonus.':p.k==='ep'?'Added to your Energy Points balance.':'Added to your Gold Coin Rain passes.'}</p><div class="stats"><div><b class="num">${S.eggChances}</b><span>Chances left</span></div><div><b class="num">${num(S.ep)}</b><span>Energy Points</span></div><div><b class="num">${money(S.wallet.avail)}</b><span>Wallet</span></div></div><div class="btns"><button class="btn-gold-l" id="again" type="button">${I('rotate-right')}<span>${S.eggChances>0?'Smash again':'Get more chances'}</span></button><button class="btn-ghost-l" data-go="rewards" type="button">Rewards</button></div></div></div>`;
      $('#again').addEventListener('click',()=>{if(S.eggChances>0){reset()}else{buyChance('egg',()=>{chEl.textContent=S.eggChances;showRevealBtn()})}});
      $('#again').focus();
    }
    function showRevealBtn(){const b=$('#again');if(b)$('span',b).textContent='Smash again'}
    function reset(){
      $('#eggReveal').innerHTML='';shards.forEach(s=>{scene.remove(s.m);s.geo.dispose()});shards.length=0;coins.forEach(c=>scene.remove(c.m));coins.length=0;
      cx.clearRect(0,0,CW,CH);crackTex.needsUpdate=true;egg.visible=true;crack.visible=true;st.hits=0;st.phase='ready';st.prize=null;st.coinQ=0;hitsEl.textContent='0 / 3';chEl.textContent=S.eggChances;smash.hidden=false;$('#eggHint').hidden=false;smash.disabled=false;hint.textContent='Press Smash or tap the egg';smash.focus();
    }
    /* loop */
    let last=performance.now(),raf=0,alive=true;const clock0=last;
    function frame(now){
      if(!alive)return;raf=requestAnimationFrame(frame);if(document.hidden){last=now;return}
      const dt=Math.min(.05,(now-last)/1000);last=now;const t=(now-clock0)/1000;
      if(!reduced&&(st.phase==='ready')){egg.rotation.y=-Math.PI/2+Math.sin(t*.5)*.22;crack.rotation.y=egg.rotation.y;}
      else if(st.phase==='ready'){egg.rotation.y=-Math.PI/2;crack.rotation.y=egg.rotation.y}
      if(st.shake>0){st.shake=Math.max(0,st.shake-dt*3.2);if(!reduced){const s=st.shake;egg.position.x=Math.sin(t*70)*.07*s;egg.position.y=eggY+Math.abs(Math.sin(t*55))*.02*s;crack.position.copy(egg.position);const q=1-.04*s;egg.scale.set(eggS*(1+.03*s),eggS*q,eggS*(1+.03*s));crack.scale.copy(egg.scale).multiplyScalar(1.004)}}
      else if(st.phase==='ready'){egg.position.set(0,eggY,0);crack.position.copy(egg.position);egg.scale.setScalar(eggS);crack.scale.setScalar(eggS*1.004)}
      if(st.swing>=0){mallet.visible=true;st.swing+=dt;const u=Math.min(1,st.swing/.34);mallet.rotation.z=u<.6?1.0-1.75*Math.pow(u/.6,2):-.75+1.75*Math.pow((u-.6)/.4,1.5);
        if(u>=.6&&!st.impacted){st.impacted=true;hitFx()}
        if(u>=1){st.swing=-1;mallet.rotation.z=1.0;mallet.visible=false}}
      inner.intensity=Math.max(0,inner.intensity-dt*9);
      if(st.flash>0){st.flash=Math.max(0,st.flash-dt*2.2);flashEl.style.opacity=st.flash*.9;glowM.opacity=st.flash}
      if(st.phase==='bursting'){st.burstT+=dt;if(st.coinQ>0&&st.burstT>.08){const n=Math.min(st.coinQ,Math.ceil(dt*60));for(let i=0;i<n;i++)spawnCoin();st.coinQ-=n}
        inner.intensity=Math.max(inner.intensity,st.burstT<.9?6*(1-st.burstT):0);
        if(st.phase==='bursting'&&(st.burstT>(reduced?1.2:2.6)||performance.now()-st.burstAt>(reduced?1500:3200))){st.phase='wait';showReveal()}}
      shards.forEach(s=>phys(s,dt,s.r));coins.forEach(c=>phys(c,dt,c.s));
      for(let i=0;i<SN;i++){if(sl[i]>0){sl[i]-=dt;sv[i*3+1]-=9*dt;sp[i*3]+=sv[i*3]*dt;sp[i*3+1]+=sv[i*3+1]*dt;sp[i*3+2]+=sv[i*3+2]*dt;if(sl[i]<=0)sp[i*3+1]=-999}}
      sg.attributes.position.needsUpdate=true;
      const dpa=dg.attributes.position.array;for(let i=0;i<dustN;i++){dpa[i*3+1]+=dv[i]*dt*(reduced?.3:1);if(dpa[i*3+1]>8)dpa[i*3+1]=-1}dg.attributes.position.needsUpdate=true;
      renderer.render(scene,cam);
    }
    raf=requestAnimationFrame(frame);
    onLeave(()=>{alive=false;cancelAnimationFrame(raf);ro.disconnect();disposables.forEach(d=>{try{d.dispose&&d.dispose()}catch(e){}});shards.forEach(s=>s.geo.dispose());renderer.dispose();try{renderer.forceContextLoss()}catch(e){}});
    window.__egg={doSmash,st,reset};
  });
}
function applyPrize(p){
  const now=new Date(NOW);
  if(p.k==='cash'){S.wallet.avail=r2(S.wallet.avail+p.v);tx({type:'reward',title:'Golden Egg Smashing reward',amount:p.v,date:now,method:'Rewards',ref:'GE-'+(2300+Math.floor(Math.random()*90))});TX.sort((a,b)=>b.date-a.date)}
  else if(p.k==='ep'){S.ep+=p.v;EP_LOG.unshift({id:'EP-'+(9042+EP_LOG.length),title:'Golden Egg reward',d:p.v,date:now})}
  else S.rainPasses+=p.v;
  REW_LOG.unshift({id:'RW-'+(5522+REW_LOG.length),kind:'Golden Egg',title:'Golden Egg Smashing',val:p.k==='cash'?'+'+money(p.v):p.k==='ep'?'+'+num(p.v)+' EP':'+1 pass',date:now});
  S.notifs.unshift({id:Date.now(),t:'gold',ic:'egg',title:'Golden Egg reward: '+p.t,txt:'Your reward has been added to your account.',date:now,read:false,cat:'Rewards'});updateBadges();
}
function buyChance(k,cb){
  const cost=k==='egg'?500:300;
  if(S.ep<cost){toast(`You need ${num(cost)} Energy Points. You have ${num(S.ep)}.`,'err','Not enough points');return}
  confirmDialog({title:k==='egg'?'Buy a Golden Egg chance':'Buy a Gold Coin Rain pass',body:`This uses <b class="num">${num(cost)} Energy Points</b>. Your balance after: <b class="num">${num(S.ep-cost)} EP</b>.`,label:'Buy for '+num(cost)+' EP',icon:k==='egg'?'egg':'ticket',onYes:()=>{S.ep-=cost;EP_LOG.unshift({id:'EP-'+(9042+EP_LOG.length),title:k==='egg'?'Golden Egg chance purchased':'Gold Coin Rain pass purchased',d:-cost,date:new Date(NOW)});if(k==='egg')S.eggChances++;else S.rainPasses++;toast(k==='egg'?'1 Golden Egg chance added.':'1 Gold Coin Rain pass added.','ok','Purchased');if(cb)cb();if(['energy','rewards'].includes(S.route))renderMain()}});
}
/* ================= GOLD COIN RAIN ================= */
const RAIN_SECS=20;
function vCoinRain(){
  return `${pageHead('Gold Coin Rain','Catch as many falling coins as you can in 20 seconds.',btn('Rewards Centre',{v:'sec',i:'arrow-left',go:'rewards'})+btn('Get pass',{v:'sec',i:'ticket',act:'buyChance',d:{k:'rain'}}))}
  <div class="stage" id="rainStage" aria-label="Gold coin rain game"><div class="stage-bg"><div class="rays"></div></div><canvas id="rainCv" aria-label="Falling gold coins. Click or tap a coin to collect it."></canvas>
  <div class="hud" id="rainHud" hidden><div class="hud-pill"><span><small>Time</small><b class="num" id="rainTime">${RAIN_SECS}</b></span><div class="tbar"><i id="rainBar" style="width:100%"></i></div></div><div class="hud-pill"><span><small>Coins</small><b class="num" id="rainCoins">0</b></span><span><small>Points</small><b class="num" id="rainPts">0</b></span></div></div>
  <div id="rainOverlay"></div></div>
  <div class="grid cols-3" style="margin-top:16px">${[['Small coin','5 EP','circle'],['Medium coin','10 EP','circle'],['Large coin','25 EP','circle']].map((c,i)=>`<div class="card stat"><div class="row"><span class="tx-ic out" style="border-radius:50%;width:${28+i*6}px;height:${28+i*6}px">${I('coins')}</span><div><div class="t-h3">${c[0]}</div><div class="xs muted">${c[1]} each</div></div></div></div>`).join('')}</div>
  <div class="grid cols-2" style="margin-top:16px">${alertBox('info','Collect 20 coins for a $0.50 wallet bonus and 30 coins for $2.00. Illustrative prototype outcomes.','circle-info')}${alertBox('warn',`You have <b>${S.rainPasses}</b> event pass${S.rainPasses===1?'':'es'}. Each round uses one pass.`,'ticket')}</div>`;
}
function mountRain(){
  const stage=$('#rainStage'),canvas=$('#rainCv');if(!stage)return;
  const ov=$('#rainOverlay'),hud=$('#rainHud');
  const intro=()=>{ov.innerHTML=`<div class="reveal" style="background:radial-gradient(circle at 50% 45%,rgba(214,165,43,.12),rgba(2,10,6,.55) 70%)"><div class="reveal-card"><div class="tier">Tonight 20:00 event</div><h3>Gold Coin Rain</h3><p>Click or tap coins as they fall. Larger coins are worth more points. The round lasts ${RAIN_SECS} seconds.</p><div class="stats"><div><b class="num">${S.rainPasses}</b><span>Passes</span></div><div><b class="num">${RAIN_SECS}s</b><span>Round</span></div><div><b class="num">25</b><span>Max per coin</span></div></div><div class="btns"><button class="btn-gold-l" id="rainStart" type="button">${I('play')}<span>Start round</span></button></div></div></div>`;const b=$('#rainStart');b.addEventListener('click',()=>window.__rainStart&&window.__rainStart());b.focus()};
  whenTHREE(err=>{
    if(err||!$('#rainStage'))return err&&glFallback(stage,'The 3D library could not be loaded.');
    let renderer;try{renderer=newRenderer(canvas)}catch(e){return glFallback(stage)}
    renderer.shadowMap.enabled=false;
    const reduced=REDUCED();const scene=new THREE.Scene(),env=makeEnv(renderer);scene.environment=env;
    const cam=new THREE.PerspectiveCamera(45,1,.1,100);cam.position.set(0,0,16);
    const kit=coinKit(renderer,env);
    scene.add(new THREE.AmbientLight(0x88aa99,.25));const dl=new THREE.DirectionalLight(0xfff0d0,1.2);dl.position.set(-4,6,8);scene.add(dl);
    const N=reduced?70:150,mesh=new THREE.InstancedMesh(kit.geo,kit.mats,N);mesh.frustumCulled=false;scene.add(mesh);
    const cs=[];const dummy=new THREE.Object3D();
    for(let i=0;i<N;i++)cs.push({on:false,x:0,y:0,z:0,vy:0,s:1,rx:0,ry:0,rz:0,wx:0,wy:0,wz:0,sw:0,sf:0,ph:0,val:0,col:false,ct:0});
    const st={phase:'intro',t:0,count:0,pts:0,spawned:0,large:0,cd:0,elapsed:0};
    const hw=z=>Math.tan(cam.fov*Math.PI/360)*(cam.position.z-z)*cam.aspect,hh=z=>Math.tan(cam.fov*Math.PI/360)*(cam.position.z-z);
    function spawn(c,top){
      const r=Math.random();c.s=r<.5?.5+Math.random()*.12:r<.85?.78+Math.random()*.14:1.15+Math.random()*.15;c.val=c.s<.7?5:c.s<1?10:25;if(c.val===25)st.large++;
      c.z=-8+Math.random()*11;c.x=(Math.random()*2-1)*hw(c.z)*.95;c.y=hh(c.z)+c.s*1.5+(top?Math.random()*hh(c.z)*2:0);c.vy=2.6+Math.random()*3.2+(c.s>1?-.6:0);
      c.rx=Math.random()*6;c.ry=Math.random()*6;c.rz=Math.random()*6;const k=reduced?.35:1;c.wx=(Math.random()-.5)*5*k;c.wy=(1.5+Math.random()*4)*k;c.wz=(Math.random()-.5)*3*k;c.sw=.3+Math.random()*.6;c.sf=.6+Math.random()*1.2;c.ph=Math.random()*6;c.on=true;c.col=false;st.spawned++;
    }
    function size(){const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
    size();const ro=new ResizeObserver(size);ro.observe(stage);
    for(let i=0;i<14;i++){spawn(cs[i],true)}st.spawned=0;st.large=0;
    function start(){
      if(S.rainPasses<=0){confirmDialog({title:'No event passes left',body:'Buy a Gold Coin Rain pass for 300 Energy Points to join another round.',label:'Buy for 300 EP',icon:'ticket',onYes:()=>{buyChance('rain')}});return}
      stage.classList.add('playing');{const r=stage.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)stage.scrollIntoView({block:r.height>innerHeight?'start':'center',behavior:REDUCED()?'auto':'smooth'})}
      S.rainPasses--;ov.innerHTML='';hud.hidden=false;cs.forEach(c=>c.on=false);st.phase='count';st.cd=3.99;st.count=0;st.pts=0;st.spawned=0;st.large=0;st.elapsed=0;$('#rainCoins').textContent='0';$('#rainPts').textContent='0';
    }
    window.__rainStart=start;
    function end(){
      st.phase='done';hud.hidden=true;stage.classList.remove('playing');
      const coins=st.count,pts=st.pts,bonus=coins>=30?2:coins>=20?.5:0,acc=st.spawned?Math.round(coins/st.spawned*100):0;
      const now=new Date(NOW);S.ep+=pts;EP_LOG.unshift({id:'EP-'+(9042+EP_LOG.length),title:`Gold Coin Rain · ${coins} coins`,d:pts,date:now});
      REW_LOG.unshift({id:'RW-'+(5522+REW_LOG.length),kind:'Gold Coin Rain',title:`Gold Coin Rain · ${coins} coins`,val:'+'+num(pts)+' EP'+(bonus?' +'+money(bonus):''),date:now});
      if(bonus){S.wallet.avail=r2(S.wallet.avail+bonus);tx({type:'reward',title:'Gold Coin Rain bonus',amount:bonus,date:now,method:'Rewards',ref:'GC-'+(4400+Math.floor(Math.random()*90))});TX.sort((a,b)=>b.date-a.date)}
      S.notifs.unshift({id:Date.now(),t:'gold',ic:'coins',title:`Gold Coin Rain: ${coins} coins collected`,txt:`You earned ${num(pts)} Energy Points${bonus?' and a '+money(bonus)+' bonus':''}.`,date:now,read:false,cat:'Rewards'});updateBadges();
      ov.innerHTML=`<div class="reveal"><div class="reveal-card"><div class="tier">Round complete</div><h3>${coins>=30?'A golden downpour':coins>=20?'Great catch':'Nice work'}</h3><div class="amt num">${num(pts)}<small>EP</small></div><p>${bonus?`Plus a ${money(bonus)} wallet bonus. Credited to your account.`:'Credited to your Energy Points balance. Collect 20 coins for a cash bonus.'}</p><div class="stats"><div><b class="num">${coins}</b><span>Coins</span></div><div><b class="num">${acc}%</b><span>Caught</span></div><div><b class="num">${S.rainPasses}</b><span>Passes left</span></div></div><div class="btns"><button class="btn-gold-l" id="rainAgain" type="button">${I('rotate-right')}<span>${S.rainPasses>0?'Play again':'Get a pass'}</span></button><button class="btn-ghost-l" data-go="rewards" type="button">Rewards</button></div></div></div>`;
      $('#rainAgain').addEventListener('click',()=>{if(S.rainPasses>0){ov.innerHTML='';start()}else buyChance('rain',()=>{const s=$('#rainAgain span');if(s)s.textContent='Play again'})});$('#rainAgain').focus();
    }
    canvas.addEventListener('pointerdown',e=>{
      if(st.phase==='run'||st.phase==='count')e.preventDefault();
      if(st.phase!=='run')return;const r=canvas.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top,H=r.height;let best=null,bz=-99;
      cs.forEach(c=>{if(!c.on||c.col)return;const d=cam.position.z-c.z,sx=(c.x/(Math.tan(cam.fov*Math.PI/360)*d*cam.aspect)*.5+.5)*r.width,sy=(-c.y/(Math.tan(cam.fov*Math.PI/360)*d)*.5+.5)*H,rad=Math.max(c.s*(H/2)/(Math.tan(cam.fov*Math.PI/360)*d)*1.15,26);if(Math.hypot(px-sx,py-sy)<=rad&&c.z>bz){best=c;bz=c.z}});
      if(best){best.col=true;best.ct=0;st.count++;st.pts+=best.val;$('#rainCoins').textContent=st.count;$('#rainPts').textContent=st.pts;const f=document.createElement('div');f.className='float-pt';f.textContent='+'+best.val;f.style.left=(px+r.left-stage.getBoundingClientRect().left)+'px';f.style.top=(py-10)+'px';stage.appendChild(f);setTimeout(()=>f.remove(),900)}
    });
    let last=performance.now(),raf=0,alive=true;const t0=last;
    function frame(now){
      if(!alive)return;raf=requestAnimationFrame(frame);if(document.hidden){last=now;return}
      const dt=Math.min(.05,(now-last)/1000);last=now;const t=(now-t0)/1000;
      if(st.phase==='count'){st.cd-=dt;const n=Math.ceil(st.cd);let el=$('.countdown',stage);if(n>0){if(!el){el=document.createElement('div');el.className='countdown';stage.appendChild(el)}if(el.textContent!==String(n))el.textContent=n}else{if(el)el.remove();st.phase='run';st.elapsed=0}}
      if(st.phase==='run'){st.elapsed+=dt;const left=Math.max(0,RAIN_SECS-st.elapsed);$('#rainTime').textContent=Math.ceil(left);$('#rainBar').style.width=(left/RAIN_SECS*100)+'%';if(left<=0){const el=$('.countdown',stage);el&&el.remove();end()}}
      const p=st.elapsed/RAIN_SECS;const target=st.phase==='run'?Math.round((reduced?14:22)+(reduced?18:46)*p+(p>.75?(reduced?10:30):0)):st.phase==='intro'||st.phase==='done'?14:0;
      let active=0;cs.forEach(c=>{if(c.on)active++});
      for(let k=0;k<2&&active<target;k++){const c=cs.find(x=>!x.on);if(!c)break;spawn(c,false);active++}
      cs.forEach((c,i)=>{
        if(!c.on){dummy.scale.setScalar(0);dummy.position.set(0,-99,0);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);return}
        if(c.col){c.ct+=dt;const u=c.ct/.28;c.y+=dt*3;c.wy+=dt*30;const sc=c.s*(u<.4?1+u:Math.max(0,1.4*(1-(u-.4)/.6)));c.ry+=c.wy*dt;if(u>=1){c.on=false}dummy.scale.setScalar(Math.max(.001,sc))}
        else{c.y-=c.vy*dt;c.x+=Math.sin(t*c.sf+c.ph)*c.sw*dt;c.rx+=c.wx*dt;c.ry+=c.wy*dt;c.rz+=c.wz*dt;if(c.y<-hh(c.z)-c.s*2)c.on=false;dummy.scale.setScalar(c.s)}
        dummy.position.set(c.x,c.y,c.z);dummy.rotation.set(c.rx,c.ry,c.rz);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);
      });
      mesh.instanceMatrix.needsUpdate=true;renderer.render(scene,cam);
    }
    raf=requestAnimationFrame(frame);
    intro();
    onLeave(()=>{alive=false;cancelAnimationFrame(raf);ro.disconnect();kit.dispose();mesh.dispose();env.dispose&&env.dispose();renderer.dispose();try{renderer.forceContextLoss()}catch(e){}});
  });
}
