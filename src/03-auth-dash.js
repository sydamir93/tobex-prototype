/* ================= AUTH ================= */
const AUTH_ROUTES=['login','register','forgot','reset','verify'];
const themeBtn=()=>`<button class="icon-btn" data-act="themeMenu" aria-label="Change theme" aria-haspopup="menu" aria-expanded="false">${I(S.theme==='dark'?'moon':S.theme==='light'?'sun':'circle-half-stroke')}</button>`;
function authShell(inner){
  return `<div class="auth"><aside class="auth-side"><div>${logoFull({h:64})}</div>
  <div class="stack" style="gap:22px"><div class="auth-art" aria-hidden="true">${['p1','p8','p4','p9'].map(k=>`<div><img src="${IMG[k]}" alt=""></div>`).join('')}</div><h2 class="auth-h1">Real commodities, held in custody, with returns accrued daily.</h2>
  <ul><li>${I('vault')}<span>Physical commodities held with licensed custodians and insured storage.</span></li><li>${I('chart-line')}<span>Indicative returns accrued daily and credited at 00:05, with a full ledger.</span></li><li>${I('shield-halved')}<span>Two-step verification, withdrawal PIN and device alerts on every account.</span></li></ul></div>
  <div><div class="t-cap" style="color:var(--side-ink-2);margin-bottom:10px">Reference prices (illustrative)</div><div class="ticker"><div><b class="num">$4,215.30</b><span>Gold /oz <span class="up">+0.42%</span></span></div><div><b class="num">$73.20</b><span>Brent /bbl <span class="up">+0.85%</span></span></div><div><b class="num">$10,840</b><span>Copper /MT <span class="up">+0.31%</span></span></div><div><b class="num">$1,085</b><span>CPO /MT <span class="up">+0.12%</span></span></div></div><p class="xs muted" style="margin:14px 0 0">Capital at risk. Commodity prices can fall as well as rise, and indicative returns are not guaranteed.</p></div></aside>
  <main class="auth-main" id="main"><div class="auth-top">${themeBtn()}</div><div class="auth-card"><div class="auth-mob-brand">${logoFull({h:52})}</div>${inner}</div></main></div>`;
}
function vLogin(){
  return authShell(`<div><h1 class="t-h1">Sign in</h1><p class="muted sm" style="margin-top:4px">Welcome back. Enter your details to access your account.</p></div>
  <div id="loginAlert"></div>
  <form class="form" data-form="login" novalidate>
    ${field({id:'li-email',label:'Email address',type:'email',value:USER.email,icon:'envelope',ac:'email',req:true})}
    ${field({id:'li-pass',label:'Password',type:'password',value:'Tobek2026',icon:'lock',pw:true,ac:'current-password',req:true})}
    <div class="row-b wrap"><label class="check"><input type="checkbox" id="li-rem" checked><span>Keep me signed in</span></label><a href="#forgot" data-go="forgot" class="sm" style="font-weight:600">Forgot password?</a></div>
    <button class="btn lg full" type="submit"><span>Sign in</span></button>
  </form>
  ${alertBox('info','Prototype sign-in. Any valid email with a password of 8 or more characters will work.','circle-info')}
  <p class="center sm muted">New to TOBEX? <a href="#register" data-go="register" style="font-weight:600">Create an account</a></p>`);
}
RULES.login={'li-email':V.email,'li-pass':run(V.req('Enter your password.'),V.min(8,'Password must be at least 8 characters.'))};
function vRegister(){
  return authShell(`<div><h1 class="t-h1">Create your account</h1><p class="muted sm" style="margin-top:4px">Start with a verified account. It takes about two minutes.</p></div>
  <form class="form" data-form="register" novalidate>
    ${field({id:'rg-name',label:'Full name',icon:'user',ac:'name',ph:'As shown on your ID',req:true})}
    ${field({id:'rg-email',label:'Email address',type:'email',icon:'envelope',ac:'email',ph:'name@example.com',req:true})}
    ${field({id:'rg-phone',label:'Mobile number',type:'tel',icon:'phone',ac:'tel',ph:'+60 12-345 6789',req:true})}
    ${field({id:'rg-ref',label:'Referral code (optional)',icon:'user-plus',value:'DTAN-8K2R',hint:'Entered from your invitation link.'})}
    <div class="field" data-f="rg-pass"><label for="rg-pass">Password<span class="req" aria-hidden="true">*</span></label><div class="inp has-i has-b"><span class="inp-i">${I('lock')}</span><input id="rg-pass" name="rg-pass" type="password" autocomplete="new-password" aria-describedby="rg-pass-m" placeholder="At least 8 characters"><button type="button" class="inp-b" data-act="pw" data-for="rg-pass" aria-label="Show password" aria-pressed="false">${I('eye')}</button></div>${pwMeter('rg-pass')}<div class="f-msg" id="rg-pass-m" data-hint="Use 8+ characters with an uppercase letter and a number.">Use 8+ characters with an uppercase letter and a number.</div></div>
    ${field({id:'rg-pass2',label:'Confirm password',type:'password',icon:'lock',pw:true,ac:'new-password',req:true})}
    ${checkField('rg-terms','I agree to the <a href="#help" data-go="help">Terms of Service</a>, <a href="#help" data-go="help">Privacy Policy</a> and <a href="#help" data-go="help">Risk Disclosure</a>, and understand my capital is at risk.')}
    <button class="btn lg full" type="submit"><span>Create account</span></button>
  </form>
  <p class="center sm muted">Already registered? <a href="#login" data-go="login" style="font-weight:600">Sign in</a></p>`);
}
RULES.register={'rg-name':run(V.req('Enter your full name.'),V.min(3,'Enter your full name.')),'rg-email':V.email,'rg-phone':V.phone,'rg-pass':V.pw,'rg-pass2':run(V.req('Confirm your password.'),V.match('rg-pass','Passwords do not match.')),'rg-terms':V.chk('Accept the terms to continue.')};
function vForgot(){
  if(S.flow.forgotSent)return authShell(`<div class="big-ic">${I('envelope-circle-check')}</div><div class="center"><h1 class="t-h1">Check your email</h1><p class="muted sm" style="margin-top:6px">We sent a reset link to <b>${esc(S.flow.forgotSent)}</b>. The link expires in 30 minutes.</p></div>
  ${btn('Open reset page',{full:true,size:'lg',go:'reset'})}<p class="center sm muted">Prototype shortcut. A real email link would open this page.</p><div class="center">${btn('Use a different email',{v:'ghost',act:'forgotAgain'})}</div>`);
  return authShell(`<div><h1 class="t-h1">Forgot your password?</h1><p class="muted sm" style="margin-top:4px">Enter your email and we will send you a link to reset it.</p></div>
  <form class="form" data-form="forgot" novalidate>${field({id:'fg-email',label:'Email address',type:'email',icon:'envelope',ac:'email',req:true})}<button class="btn lg full" type="submit"><span>Send reset link</span></button></form>
  <div class="center">${btn('Back to sign in',{v:'ghost',i:'arrow-left',go:'login'})}</div>`);
}
RULES.forgot={'fg-email':V.email};
function vReset(){
  if(S.flow.resetDone)return authShell(`<div class="big-ic">${I('circle-check')}</div><div class="center"><h1 class="t-h1">Password updated</h1><p class="muted sm" style="margin-top:6px">Your password has been changed. Sign in with your new password.</p></div>${btn('Go to sign in',{full:true,size:'lg',go:'login',act:'resetClear'})}`);
  return authShell(`<div><h1 class="t-h1">Set a new password</h1><p class="muted sm" style="margin-top:4px">Choose a password you have not used before.</p></div>
  <form class="form" data-form="reset" novalidate>
    <div class="field" data-f="rs-pass"><label for="rs-pass">New password<span class="req" aria-hidden="true">*</span></label><div class="inp has-i has-b"><span class="inp-i">${I('lock')}</span><input id="rs-pass" name="rs-pass" type="password" autocomplete="new-password" aria-describedby="rs-pass-m"><button type="button" class="inp-b" data-act="pw" data-for="rs-pass" aria-label="Show password" aria-pressed="false">${I('eye')}</button></div>${pwMeter('rs-pass')}<div class="f-msg" id="rs-pass-m" data-hint="Use 8+ characters with an uppercase letter and a number.">Use 8+ characters with an uppercase letter and a number.</div></div>
    ${field({id:'rs-pass2',label:'Confirm new password',type:'password',icon:'lock',pw:true,ac:'new-password',req:true})}
    <button class="btn lg full" type="submit"><span>Update password</span></button></form>`);
}
RULES.reset={'rs-pass':V.pw,'rs-pass2':run(V.req('Confirm your password.'),V.match('rs-pass','Passwords do not match.'))};
function vVerify(){
  const em=S.flow.verifyEmail||USER.email;
  if(S.flow.verified)return authShell(`<div class="big-ic">${I('circle-check')}</div><div class="center"><h1 class="t-h1">Account verified</h1><p class="muted sm" style="margin-top:6px">Your email has been confirmed. You can now explore products and fund your wallet.</p></div>${btn('Continue to dashboard',{full:true,size:'lg',act:'verifyDone'})}`);
  return authShell(`<div class="big-ic gold">${I('envelope-open-text')}</div><div class="center"><h1 class="t-h1">Verify your account</h1><p class="muted sm" style="margin-top:6px">Enter the 6-digit code sent to <b>${esc(em)}</b>.</p></div>
  <form class="form" data-form="verify" novalidate><div class="otp" id="otp" role="group" aria-label="Verification code">${Array.from({length:6},(_,i)=>`<input inputmode="numeric" maxlength="1" autocomplete="${i?'off':'one-time-code'}" aria-label="Digit ${i+1}" data-otp="${i}">`).join('')}</div><div class="f-msg center" id="otp-m" aria-live="polite">Prototype code: <b class="num">482913</b></div>
  <button class="btn lg full" type="submit"><span>Verify</span></button></form>
  <div class="center sm muted" id="resendBox">${S.flow.resendIn>0?`Resend code in <b class="num">${S.flow.resendIn}s</b>`:`Did not get a code? <button class="link-b" data-act="resend">Resend</button>`}</div>
  <div class="center">${btn('Back to sign up',{v:'ghost',i:'arrow-left',go:'register'})}</div>`);
}
const FORMS={};
FORMS.login=async f=>{
  const b=$('button[type=submit]',f);b.classList.add('loading');await wait(900);b.classList.remove('loading');
  S.auth=true;S.skel=true;toast('Welcome back, '+USER.first+'.','ok','Signed in');go('dashboard');setTimeout(()=>{S.skel=false;if(S.route==='dashboard')renderMain()},750);
};
FORMS.register=async f=>{
  const b=$('button[type=submit]',f);b.classList.add('loading');await wait(900);
  S.flow.verifyEmail=$('#rg-email',f).value.trim();S.flow.verified=false;S.flow.resendIn=30;startResend();go('verify');toast('A verification code was sent to your email.','ok');
};
FORMS.forgot=async f=>{const b=$('button[type=submit]',f);b.classList.add('loading');await wait(800);S.flow.forgotSent=$('#fg-email',f).value.trim();renderMain()};
FORMS.reset=async f=>{const b=$('button[type=submit]',f);b.classList.add('loading');await wait(800);S.flow.resetDone=true;renderMain()};
FORMS.verify=async f=>{
  const code=$$('[data-otp]',f).map(i=>i.value).join('');const box=$('#otp'),m=$('#otp-m');
  if(code.length<6){box.classList.add('err');m.className='f-msg center neg';m.textContent='Enter all 6 digits.';return}
  const b=$('button[type=submit]',f);b.classList.add('loading');await wait(800);b.classList.remove('loading');
  if(code!=='482913'){box.classList.add('err');m.className='f-msg center neg';m.innerHTML='That code is not correct. Check the code and try again.';$('[data-otp="0"]').focus();return}
  S.flow.verified=true;renderMain();
};
let resendT=null;
function startResend(){clearInterval(resendT);resendT=setInterval(()=>{S.flow.resendIn--;const b=$('#resendBox');if(b){b.innerHTML=S.flow.resendIn>0?`Resend code in <b class="num">${S.flow.resendIn}s</b>`:`Did not get a code? <button class="link-b" data-act="resend">Resend</button>`}if(S.flow.resendIn<=0)clearInterval(resendT)},1000)}
/* ================= DASHBOARD ================= */
function vipProg(){
  const nx=VIP[vipLevel()];
  const items=[{k:'Active holdings',cur:holdings(),need:nx.hold,f:money},{k:'Direct members',cur:teamL1(),need:nx.team,f:v=>v},{k:'Energy Points',cur:S.ep,need:nx.ep,f:num}];
  items.forEach(i=>i.p=Math.min(1,i.cur/i.need));
  return {nx,items,pct:items.reduce((a,i)=>a+i.p,0)/items.length*100};
}
function dashSkeleton(){return `<div class="stack"><div class="skel" style="height:44px;width:min(340px,100%)"></div><div class="grid s-8-4"><div class="skel" style="height:210px"></div><div class="skel" style="height:210px"></div></div><div class="grid cols-4">${Array.from({length:4},()=>'<div class="skel" style="height:104px"></div>').join('')}</div><div class="grid s-8-4"><div class="skel" style="height:340px"></div><div class="skel" style="height:340px"></div></div></div>`}
function earnSeries(range,kind){
  const arr=lastE(+range);
  const labels=arr.map(e=>fS(e.date));
  const vals=kind==='yield'?arr.map(e=>e.yield):kind==='comm'?arr.map(e=>r2(e.direct+e.team)):arr.map(e=>e.total);
  return {labels,vals,arr};
}
function vDashboard(){
  if(S.skel)return dashSkeleton();
  const t=EARN[EARN.length-1],y=EARN[EARN.length-2];
  const d30=sumE(lastE(30)),p30=sumE(EARN.slice(-60,-30));
  const comm30=r2(sumE(lastE(30),'direct')+sumE(lastE(30),'team'));
  const chg=(a,b)=>b?((a-b)/b*100):0;
  const dT=chg(t.total,y.total),d30c=chg(d30,p30);
  const vp=vipProg();const act=OWNED.filter(o=>o.status==='Active');
  const mask=v=>S.hideBal?'••••••':v;
  const tile=(label,val,delta,sub)=>`<div class="card stat"><div class="t-cap">${label}</div><div class="v num">${val}</div><div class="xs muted">${delta!==null?`<span class="delta ${delta>=0?'up':'dn'}">${delta>=0?'+':'−'}${Math.abs(delta).toFixed(1)}%</span> `:''}${sub}</div></div>`;
  const rng=U('dashRange','30'),kind=U('dashKind','total');const es=earnSeries(rng,kind);
  CH.dash=null;
  const chartHtml=chartBox('dash',{type:'bars',labels:es.labels,series:[{name:kind==='yield'?'Product yield':kind==='comm'?'Commission':'Total earnings',values:es.vals}],aria:`Daily earnings over the last ${rng} days. Latest ${money(es.vals[es.vals.length-1])}.`,h:280});
  const recent=TX.slice(0,6);
  const ev=new Date(NOW);ev.setHours(20,0,0,0);
  return `${pageHead('Overview',`${USER.name} · Member <span class="num">${USER.id}</span> · ${fD(NOW)}`,btn('Browse products',{v:'sec',go:'products'})+btn('Recharge',{i:'plus',go:'recharge'}))}
  <div class="stack" style="gap:16px">
  <div class="grid s-8-4">
    ${balancePanel({tx:true})}
    <section class="card"><div class="card-b col" style="gap:12px"><div class="row-b"><div><div class="lab-s">Membership</div><div class="t-h2">VIP 2 · Silver</div></div>${btn('Benefits',{v:'ghost',size:'sm',go:'vip'})}</div>${prog(vp.pct,'gold')}<div class="xs muted">${Math.round(vp.pct)}% to VIP 3 · ${vp.nx.name}. ${money(vp.nx.hold-holdings(),{dec:0})} more in holdings and ${vp.nx.team-teamL1()} more direct members.</div></div>
    <div class="card-b" style="border-top:1px solid var(--line)"><div class="row-b"><div><div class="lab-s">Energy Points</div><div class="t-h2 num">${num(S.ep)} EP</div><div class="xs muted">≈ ${money(S.ep/1000)} when redeemed</div></div>${btn('Redeem',{v:'sec',size:'sm',act:'redeemOpen'})}</div></div></section>
  </div>
  <div class="grid cols-4 keep">
    ${tile("Today's earnings",money(t.total),dT,'vs yesterday')}
    ${tile('Last 30 days',money(d30),d30c,'vs previous 30 days')}
    ${tile('Lifetime earnings',money(EARN_ALL()),null,`since ${USER.since||'Mar 2026'}`)}
    ${tile('Commission, 30 days',money(comm30),null,`${teamL1()} direct · ${MEMBERS.length} in network`)}
  </div>
  <div class="grid s-8-4">
    ${card('Earnings',`<div class="row-b wrap" style="margin-bottom:12px;gap:10px">${seg('dashKind',[{v:'total',l:'Total'},{v:'yield',l:'Yield'},{v:'comm',l:'Commission'}],kind,'Earnings type')}<span class="sm muted">${rng} days <b class="num" style="color:var(--ink)">${money(es.vals.reduce((a,b)=>a+b,0))}</b></span></div>${chartHtml}`,{act:seg('dashRange',[{v:'7',l:'7D'},{v:'30',l:'30D'},{v:'90',l:'90D'}],rng,'Range')+viewSeg('dash')})}
    <div class="stack">${card('Notifications',`<div class="list">${S.notifs.slice(0,3).map(n=>`<button class="n-i ${n.read?'':'unread'}" data-act="openNotif" data-id="${n.id}">${n.t==='red'?`<span class="n-ic red">${I(n.ic)}</span>`:''}<span style="min-width:0"><b class="sm" style="display:block;font-weight:600;padding-right:14px">${esc(n.title)}</b><span class="xs muted">${fD(n.date)}</span></span></button>`).join('')}</div>`,{flush:true,act:btn('View all',{v:'ghost',size:'sm',go:'notifications'})})}
    ${card('Today in Rewards',`<div class="list"><button class="list-i" data-go="coinrain"><span class="tx-ic">${I('coins')}</span><span class="grow"><b class="sm" style="display:block">Gold Coin Rain</b><span class="xs muted">Tonight 20:00 · ${S.rainPasses} passes</span></span>${I('chevron-right','muted')}</button><button class="list-i" data-go="egg"><span class="tx-ic">${I('egg')}</span><span class="grow"><b class="sm" style="display:block">Golden Egg</b><span class="xs muted">${S.eggChances} chances available</span></span>${I('chevron-right','muted')}</button><button class="list-i" data-go="team" data-tab="invite"><span class="tx-ic">${I('user-plus')}</span><span class="grow"><b class="sm" style="display:block">Invite a member</b><span class="xs muted">Earn ${RATE[1]}% of their purchases</span></span>${I('chevron-right','muted')}</button></div>`,{flush:true})}</div>
  </div>
  <div class="grid s-7-5">
    ${card('Active products',`<div class="list">${act.map(o=>{const p=PM[o.pid],el=clamp(daysBetween(o.start,TODAY),0,p.days);return `<button class="list-i" data-go="myproducts" style="flex-wrap:wrap"><img class="thumb" src="${IMG[p.id]}" alt=""><span class="grow"><b class="sm" style="display:block">${p.name} <span class="muted" style="font-weight:400">×${o.qty}</span></b><span class="xs muted">Matures ${fD(endOf(o))}</span></span><span class="right"><b class="num sm">${money(dailyOf(o.pid,o.qty))}</b><span class="xs muted" style="display:block">per day</span></span><span style="flex-basis:100%;display:grid;grid-template-columns:1fr auto;gap:10px;align-items:center;padding-left:58px">${prog(el/p.days*100,'thin')}<span class="xs muted num">${el}/${p.days} days</span></span></button>`}).join('')}</div>`,{flush:true,act:btn('My Products',{v:'ghost',size:'sm',go:'myproducts'})})}
    ${card('Recent transactions',`<div class="list">${recent.map(t=>txRow(t)).join('')}</div>`,{flush:true,act:btn('View all',{v:'ghost',size:'sm',go:'transactions'})})}
  </div></div>`;
}
function txRow(t){
  const T=TXT[t.type];const tone=t.status==='failed'?'bad':t.amount>0?'in':'out';
  return `<button class="list-i" data-act="txDetail" data-id="${t.id}"><span class="grow"><b class="sm" style="display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(t.title)}</b><span class="xs muted">${fDT(t.date)}${t.status!=='completed'?' · '+t.status[0].toUpperCase()+t.status.slice(1):''}</span></span><b class="num sm ${t.status==='failed'?'muted':t.amount>0?'pos':''}" ${t.status==='failed'?'style="text-decoration:line-through"':''}>${money(t.amount,{sign:true})}</b></button>`;
}
