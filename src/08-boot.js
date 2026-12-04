/* ================= ROUTER + SHELL ================= */
const LEAVE=[];const onLeave=fn=>LEAVE.push(fn);const runLeave=()=>{while(LEAVE.length){try{LEAVE.pop()()}catch(e){}}};
const NAV=[
 {g:'',i:[['dashboard','Overview','house']]},
 {g:'Invest',i:[['products','Products','boxes-stacked'],['wallet','Wallet','wallet'],['transactions','Transactions','arrow-right-arrow-left'],['earnings','Earnings','chart-line']]},
 {g:'Community',i:[['team','My Team','users'],['rewards','Rewards','gift']]},
 {g:'Account',i:[['profile','Profile','user'],['notifications','Notifications','bell'],['preferences','Settings','gear'],['help','Help & Support','circle-question']]}
];
const PAGES=[['dashboard','Overview','house'],['products','Products','boxes-stacked'],['myproducts','My Products','briefcase'],['wallet','Wallet','wallet'],['recharge','Recharge','arrow-down'],['withdraw','Withdraw','arrow-up'],['transactions','Transactions','arrow-right-arrow-left'],['earnings','My Earnings','chart-line'],['team','My Team','users'],['rewards','Rewards Centre','gift'],['energy','Energy Points','bolt'],['vip','VIP Membership','crown'],['egg','Golden Egg Smashing','egg'],['coinrain','Gold Coin Rain','coins'],['profile','Profile','user'],['notifications','Notifications','bell'],['preferences','Settings','gear'],['help','Help & Support','circle-question']];
const SUBNAV={
 products:[['products','Catalogue','boxes-stacked'],['myproducts','My Products','briefcase']],
 rewards:[['rewards','Overview','gift'],['energy','Energy Points','bolt'],['vip','VIP Membership','crown'],['egg','Golden Egg','egg'],['coinrain','Gold Coin Rain','coins']]
};
const SUBOF={products:'products',myproducts:'products',rewards:'rewards',energy:'rewards',vip:'rewards',egg:'rewards',coinrain:'rewards'};
const subnav=k=>{const g=SUBOF[k];if(!g)return '';return `<nav class="subnav" aria-label="${g==='products'?'Products':'Rewards'} sections">${SUBNAV[g].map(x=>`<a href="#${x[0]}" data-go="${x[0]}" ${x[0]===k?'aria-current="page"':''}>${I(x[2])}${x[1]}</a>`).join('')}</nav>`};
const MORE=[['earnings','My Earnings','chart-line'],['team','My Team','users'],['transactions','Transactions','arrow-right-arrow-left'],['egg','Golden Egg Smashing','egg'],['coinrain','Gold Coin Rain','coins'],['energy','Energy Points','bolt'],['vip','VIP Membership','crown'],['profile','Profile','user'],['notifications','Notifications','bell'],['preferences','Settings','gear']];
const R={
 dashboard:{t:'Overview',sec:'Home',nav:'dashboard',v:vDashboard},
 products:{t:'Products',sec:'Invest',nav:'products',v:vProducts},
 product:{t:'Product details',sec:'Products',nav:'products',v:()=>vProduct(S.arg)},
 checkout:{t:'Purchase',sec:'Products',nav:'products',v:()=>vCheckout(S.arg)},
 myproducts:{t:'My Products',sec:'Products',nav:'products',v:vMyProducts},
 wallet:{t:'Wallet',sec:'Invest',nav:'wallet',v:vWallet},
 recharge:{t:'Recharge',sec:'Wallet',nav:'wallet',v:vRecharge,m:()=>{const rc=S.flow.rc;if(rc&&rc.step===3&&rc.status==='idle'){if(rc.exp&&rc.exp<=Date.now()){rc.status='expired';renderMain()}else rcStartTimer(!!rc.exp)}}},
 withdraw:{t:'Withdraw',sec:'Wallet',nav:'wallet',v:vWithdraw},
 transactions:{t:'Transactions',sec:'Invest',nav:'transactions',v:vTransactions},
 earnings:{t:'My Earnings',sec:'Invest',nav:'earnings',v:vEarnings},
 team:{t:'My Team',sec:'Community',nav:'team',v:vTeam},
 rewards:{t:'Rewards Centre',sec:'Community',nav:'rewards',v:vRewards},
 energy:{t:'Energy Points',sec:'Rewards',nav:'rewards',v:vEnergy},
 vip:{t:'VIP Membership',sec:'Rewards',nav:'rewards',v:vVip},
 egg:{t:'Golden Egg Smashing',sec:'Rewards',nav:'rewards',v:vEgg,m:mountEgg,game:true},
 coinrain:{t:'Gold Coin Rain',sec:'Rewards',nav:'rewards',v:vCoinRain,m:mountRain,game:true},
 profile:{t:'Profile',sec:'Account',nav:'profile',v:vProfile},
 notifications:{t:'Notifications',sec:'Account',nav:'notifications',v:vNotifications},
 preferences:{t:'Settings',sec:'Account',nav:'preferences',v:vPrefs},
 help:{t:'Help & Support',sec:'Account',nav:'help',v:vHelp}
};
const AUTHV={login:vLogin,register:vRegister,forgot:vForgot,reset:vReset,verify:vVerify};
function parseRoute(h){h=(h||'').replace(/^#/,'');if(R[h]||AUTH_ROUTES.includes(h))return {key:h,arg:null,raw:h};const m=h.match(/^(product|checkout)-(p\d+)$/);return m?{key:m[1],arg:m[2],raw:h}:null}
function go(r,force){
  if(S.route===r&&!force){window.scrollTo(0,0);return}
  S.route=r;try{if(location.hash.slice(1)!==r)location.hash=r}catch(e){}render();
}
function render(){
  runLeave();clearROs();closeMenu();closeModal(true);closeDrawer(true);closeSheet(true);
  const pr=parseRoute(S.route)||(S.route='login',{key:'login',arg:null});S.arg=pr.arg;
  if(AUTH_ROUTES.includes(pr.key)){S.shell=false;$('#app').innerHTML=AUTHV[pr.key]();mountAuth(pr.key);window.scrollTo(0,0);syncNav();return}
  S.auth=true;if(!S.shell)buildShell();paintMain(true);
}
function renderMain(){const pr=parseRoute(S.route);if(!pr)return;if(AUTH_ROUTES.includes(pr.key)){$('#app').innerHTML=AUTHV[pr.key]();mountAuth(pr.key);return}paintMain(false)}
const SKEL_ROUTES=['products','myproducts','earnings','team','transactions','energy','notifications'];
function skeletonPage(){return `<div class="page-h" aria-hidden="true"><div style="width:100%"><div class="skel" style="height:26px;width:200px"></div><div class="skel" style="height:14px;width:320px;max-width:80%;margin-top:8px"></div></div></div><div class="grid cols-4 keep" aria-hidden="true">${'<div class="card stat"><div class="skel" style="height:12px;width:60%"></div><div class="skel" style="height:24px;width:80%;margin-top:8px"></div></div>'.repeat(4)}</div><div class="card" style="margin-top:16px"><div class="card-b">${skeleton(5)}</div></div><span class="sr" role="status">Loading</span>`}
function focusKey(el){if(!el||el===document.body||!$('#content')||!$('#content').contains(el)||el.id==='content')return null;if(el.id)return '#'+CSS.escape(el.id);const d=el.dataset||{};const a=['act','go','k','v','id','i','tab'].filter(k=>d[k]!=null).map(k=>`[data-${k}="${String(d[k]).replace(/["\\]/g,'\\$&')}"]`).join('');return a?el.tagName.toLowerCase()+a:null}
function focusMain(){const m=$('#content');if(!m)return;m.setAttribute('tabindex','-1');m.focus({preventScroll:true});m.addEventListener('blur',()=>m.removeAttribute('tabindex'),{once:true})}
function restoreFocus(k){if(!k)return;try{const el=$(k);if(el&&el.focus)el.focus({preventScroll:true})}catch(e){}}
let firstPaint=true;
function paintMain(top){
  const pr=parseRoute(S.route),r=R[pr.key];if(!r)return;if(r.game&&!top)return;
  const y=window.scrollY;const fk=top?null:focusKey(document.activeElement);clearROs();const main=$('#content');
  if(top&&!firstPaint&&SKEL_ROUTES.includes(pr.key)&&!S.loaded.has(pr.key)){S.loaded.add(pr.key);main.innerHTML=skeletonPage();updateChrome(pr);window.scrollTo(0,0);focusMain();const want=S.route;setTimeout(()=>{if(S.route===want)paintMain(true)},REDUCED()?150:520);return}
  main.innerHTML=subnav(pr.key)+r.v();mountCharts(main);r.m&&r.m();updateChrome(pr);
  if(top){window.scrollTo(0,0);if(!r.game&&!firstPaint&&!main.contains(document.activeElement)){focusMain()}}else{window.scrollTo(0,y);restoreFocus(fk)}
  firstPaint=false;
}
function pageTitle(pr){if(pr.key==='product'||pr.key==='checkout'){const p=PM[pr.arg];return p?p.name:'Product'}return R[pr.key].t}
const PARENT={product:'products',checkout:null,myproducts:'products',recharge:'wallet',withdraw:'wallet',help:'profile'};
function updateChrome(pr){
  const r=R[pr.key];const sub=pr.key in PARENT;document.body.classList.toggle('sub-route',sub);const mt=$('#mTitle');if(mt)mt.textContent=pageTitle(pr);const cr=$('#crumbs');if(cr)cr.innerHTML=`<span class="sec-l">${r.sec}</span>${I('chevron-right','sec-l')}<b>${esc(pageTitle(pr))}</b>`;
  $$('[data-navkey]').forEach(a=>{if(a.dataset.navkey===r.nav)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  const bn={dashboard:'dashboard',products:'products',myproducts:'products',product:'products',checkout:'products',wallet:'wallet',recharge:'wallet',withdraw:'wallet',rewards:'rewards'}[pr.key]||'more';
  $$('[data-bn]').forEach(a=>{if(a.dataset.bn===bn)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  updateBadges();
}
function updateBadges(){
  const n=unread();
  $$('[data-badge="notif"]').forEach(b=>{b.textContent=n;b.hidden=!n});
  $$('[data-dot="notif"]').forEach(b=>{b.textContent=n;b.hidden=!n});
}
function buildShell(){
  const sideNav=NAV.map(g=>`${g.g?`<div class="side-grp">${g.g}</div>`:'<div style="height:10px"></div>'}${g.i.map(i=>`<a class="nav-i" href="#${i[0]}" data-go="${i[0]}" data-navkey="${i[0]}" data-tip="${i[1]}">${I(i[2])}<span class="lbl">${i[1]}</span>${i[0]==='notifications'?`<span class="nav-badge" data-badge="notif" hidden>0</span>`:''}</a>`).join('')}`).join('');
  const bn=[['dashboard','Home','house'],['products','Products','boxes-stacked'],['wallet','Wallet','wallet'],['rewards','Rewards','gift']];
  $('#app').innerHTML=`<a class="skip" href="#content" data-act="skip">Skip to content</a>
  <aside class="side" id="side" aria-label="Main navigation"><div class="side-brand"><a href="#dashboard" data-go="dashboard" aria-label="TOBEX Commodities home">${logoMark(36)}${logoFull({h:40})}</a></div><nav class="side-nav" aria-label="Primary">${sideNav}</nav>
  <div class="side-foot"><button class="nav-i" data-act="navToggle" data-tip="Collapse menu" aria-label="Toggle sidebar">${I('angles-left')}<span class="lbl">Collapse</span></button></div></aside><div class="scrim nav-scrim" data-act="navClose"></div>
  <div class="main"><header class="top"><button class="icon-btn hide-m" data-act="navToggle" aria-label="Toggle navigation">${I('bars')}</button><a class="m-brand" href="#dashboard" data-go="dashboard" aria-label="TOBEX Commodities home">${logoFull({h:30})}</a><button class="icon-btn m-back" data-act="back" aria-label="Back">${I('arrow-left')}</button><span class="m-title" id="mTitle"></span><div class="crumbs" id="crumbs"></div>
   <div class="gsearch" role="search"><span class="inp-i">${I('magnifying-glass')}</span><input id="gq" type="search" placeholder="Search pages, products, transactions" autocomplete="off" aria-label="Search" role="combobox" aria-expanded="false" aria-controls="gres"><div class="search-res" id="gres" role="listbox" hidden></div></div>
   <div class="top-act"><button class="icon-btn only-m" data-act="searchOpen" aria-label="Search" style="display:none">${I('magnifying-glass')}</button><button class="icon-btn" data-act="themeMenu" id="themeBtn" aria-label="Change theme" aria-haspopup="menu" aria-expanded="false">${I('circle-half-stroke')}</button><button class="icon-btn" data-act="bell" aria-label="Notifications" aria-haspopup="menu" aria-expanded="false">${I('bell')}<span class="dot" data-dot="notif" hidden>0</span></button><button class="prof-btn" data-act="profMenu" aria-label="Account menu" aria-haspopup="menu" aria-expanded="false">${avatar(USER.name)}<span class="pn sm" style="font-weight:600;max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${USER.first}</span>${I('chevron-down','hide-m')}</button></div></header>
   <main class="page" id="content" style="outline:none"></main><footer class="foot"><span>© 2026 TOBEX Commodities [legal entity name] · Licence no. [to be inserted] · Prototype with illustrative data.</span><span>Capital at risk · All amounts in USD · GMT+8</span></footer></div>
  <nav class="bnav" aria-label="Mobile primary">${bn.map(b=>`<a class="bn-i" href="#${b[0]}" data-go="${b[0]}" data-bn="${b[0]}">${I(b[2])}<span>${b[1]}</span></a>`).join('')}<button class="bn-i" data-act="more" data-bn="more" aria-haspopup="dialog" aria-label="More">${I('ellipsis')}<span>More</span></button></nav>`;
  S.shell=true;syncNav();updateThemeIcon();
}
function syncNav(){
  const w=window.innerWidth,mob=w<768,rail=!mob&&(w<1100||S.navCollapsed);
  document.body.classList.toggle('is-rail',rail);if(!rail||mob)document.body.classList.remove('nav-open');
  const b=$('.side-foot [data-act="navToggle"]');if(b){b.setAttribute('data-tip',rail?'Expand menu':'Collapse menu');const ic=$('.ico,svg',b);}
}
function updateThemeIcon(){const b=$('#themeBtn');if(b)b.innerHTML=I(S.theme==='dark'?'moon':S.theme==='light'?'sun':'circle-half-stroke')}
function applyTheme(){const r=document.documentElement;if(S.theme==='system')r.removeAttribute('data-theme');else r.setAttribute('data-theme',S.theme);try{localStorage.setItem('tobek-theme',S.theme)}catch(e){}updateThemeIcon()}
function applySettings(){document.body.classList.toggle('compact',S.set.density==='compact');document.body.classList.toggle('no-motion',!!S.set.motion)}
/* ---- sheet (mobile More) ---- */
let sheetEl=null;
function openSheet(){
  closeSheet(true);lastFocus=document.activeElement;const w=document.createElement('div');w.className='sheet-wrap';w.id='sheetWrap';
  const cur=parseRoute(S.route)?.key;
  w.innerHTML=`<div class="scrim" data-act="moreClose"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="More destinations"><div class="sheet-grab" id="grab" aria-hidden="true"></div><div class="row-b" style="margin-bottom:12px"><h2 class="t-h2">More</h2><button class="icon-btn" data-act="moreClose" aria-label="Close menu">${I('xmark')}</button></div><div class="sheet-grid">${MORE.map(m=>`<button class="sheet-i" data-go="${m[0]}" ${cur===m[0]?'aria-current="page"':''}><span class="ib">${I(m[2])}</span><span>${m[1]}</span>${m[0]==='notifications'?`<span class="nav-badge" data-badge="notif" style="margin-left:auto" hidden>0</span>`:''}</button>`).join('')}</div>
  <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap"><div class="seg" style="flex:1;min-width:0" role="radiogroup" aria-label="Theme">${[['light','Light','sun'],['dark','Dark','moon'],['system','Auto','circle-half-stroke']].map(t=>`<button type="button" style="flex:1;justify-content:center" aria-selected="${S.theme===t[0]}" data-act="sheetTheme" data-v="${t[0]}">${I(t[2])}${t[1]}</button>`).join('')}</div></div>
  <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button class="btn sec grow" data-act="install">${I('mobile-screen-button')}<span>Install app</span></button><button class="btn sec grow" data-go="help">${I('life-ring')}<span>Help</span></button><button class="btn sec grow" data-act="logout">${I('right-from-bracket')}<span>Sign out</span></button></div></div>`;
  $('#layer').appendChild(w);sheetEl=w;updateBadges();
  const g=$('#grab',w),sh=$('.sheet',w);let y0=null,dy=0;
  const mv=e=>{if(y0==null)return;dy=Math.max(0,(e.touches?e.touches[0].clientY:e.clientY)-y0);sh.style.transform=`translateY(${dy}px)`;sh.style.animation='none'};
  const up=()=>{if(y0==null)return;y0=null;if(dy>80)closeSheet();else{sh.style.transition='transform .2s';sh.style.transform='';}dy=0;window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',up)};
  g.addEventListener('pointerdown',e=>{y0=e.clientY;sh.style.transition='';window.addEventListener('pointermove',mv);window.addEventListener('pointerup',up)});
  $('.sheet-i',w).focus();
}
function closeSheet(now){
  const w=$('#sheetWrap');if(!w)return;sheetEl=null;
  if(now||REDUCED()){w.remove();return}
  w.classList.add('closing');setTimeout(()=>w.remove(),200);
  if(lastFocus&&document.contains(lastFocus))lastFocus.focus();
}
/* ---- global search ---- */
function searchIndex(q){
  q=q.toLowerCase().trim();if(!q)return [];const out=[];
  PAGES.forEach(i=>{if(i[1].toLowerCase().includes(q))out.push({ic:i[2],t:i[1],s:'Page',go:i[0]})});
  PRODUCTS.forEach(p=>{if((p.name+' '+p.cat).toLowerCase().includes(q))out.push({ic:p.icon,t:p.name,s:money(p.price,{dec:0}),go:'product-'+p.id})});
  TX.filter(t=>(t.id+' '+t.title).toLowerCase().includes(q)).slice(0,3).forEach(t=>out.push({ic:TXT[t.type].i,t:t.title,s:t.id,tx:t.id}));
  MEMBERS.filter(m=>(m.name+' '+m.id).toLowerCase().includes(q)).slice(0,3).forEach(m=>out.push({ic:'user',t:m.name,s:'Team · L'+m.lvl,mem:m.idx}));
  FAQ.forEach((f,i)=>{if(f[0].toLowerCase().includes(q))out.push({ic:'circle-question',t:f[0],s:'Help',faq:i})});
  return out.slice(0,9);
}
const searchHtml=(res,q)=>res.length?res.map((r,i)=>`<button class="sr-i" role="option" data-act="srPick" data-i="${i}">${I(r.ic)}<span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(r.t)}</span><small>${esc(r.s)}</small></button>`).join(''):`<div class="sm muted" style="padding:14px 12px">No results for “${esc(q)}”.</div>`;
let srRes=[];
function pickSearch(r){
  closeModal(true);const bx=$('#gres');if(bx)bx.hidden=true;const gq=$('#gq');if(gq){gq.value='';gq.setAttribute('aria-expanded','false')}
  if(r.go)go(r.go);else if(r.tx){go('transactions');setTimeout(()=>txDrawer(r.tx),50)}else if(r.mem!=null){go('team');S.ui.teamTab='members';renderMain();memberDrawer(r.mem)}else if(r.faq!=null){S.ui.faqOpen=r.faq;go('help')}
}
/* ================= ACTIONS ================= */
const A={};
A.skip=(d,el,e)=>{e.preventDefault();focusMain()};
A.back=()=>{const pr=parseRoute(S.route);let to=PARENT[pr.key];if(pr.key==='checkout')to='product-'+pr.arg;go(to||'dashboard')};
A.install=()=>{closeMenu();closeSheet(true);openModal(`${modalHead('Install the TOBEX app')}<div class="modal-b stack" style="gap:14px"><div class="row" style="gap:14px"><img src="${IMG.fav}" width="48" height="48" alt="" style="border-radius:10px;border:1px solid var(--line)"><div><b>TOBEX Commodities</b><div class="xs muted">Opens full screen, with its own icon on your home screen.</div></div></div><ol class="steps-l"><li><b>iPhone or iPad:</b> tap Share in Safari, then <b>Add to Home Screen</b>.</li><li><b>Android:</b> open the browser menu, then <b>Install app</b> or <b>Add to Home screen</b>.</li><li><b>Desktop Chrome or Edge:</b> click the install icon at the right of the address bar.</li></ol>${alertBox('info','This prototype shows the install guidance only. Installation is available once the app is hosted on its production domain.','circle-info')}</div><div class="modal-f"><button class="btn" data-act="closeModal" data-autofocus>Got it</button></div>`)};
A.filterSheet=()=>{closeSheet(true);lastFocus=document.activeElement;const w=document.createElement('div');w.className='sheet-wrap';w.id='sheetWrap';
  const opt=(k,v,l,cur)=>`<button type="button" class="menu-i" role="menuitemradio" aria-checked="${cur===v}" data-act="fsPick" data-k="${k}" data-v="${v}">${l}${cur===v?`<span style="margin-left:auto">${I('check')}</span>`:''}</button>`;
  const pr=U('prodPrice','any'),so=U('prodSort','featured');
  w.innerHTML=`<div class="scrim" data-act="moreClose"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="Filter products"><div class="sheet-grab" aria-hidden="true"></div><div class="row-b" style="margin-bottom:8px"><h2 class="t-h2">Filters</h2><button class="icon-btn" data-act="moreClose" aria-label="Close filters">${I('xmark')}</button></div>
  <div class="t-cap" style="margin:8px 0 4px">Price</div>${[['any','Any price'],['lt300','Under $300'],['mid','$300 to $800'],['gt800','Over $800']].map(o=>opt('prodPrice',o[0],o[1],pr)).join('')}
  <div class="t-cap" style="margin:14px 0 4px">Sort by</div>${[['featured','Featured'],['rate','Return: high to low'],['pasc','Price: low to high'],['pdesc','Price: high to low'],['term','Term: shortest first']].map(o=>opt('prodSort',o[0],o[1],so)).join('')}
  <div style="margin-top:14px"><div class="row-b" style="padding:12px 0;border-top:1px solid var(--line);align-items:flex-start"><div style="min-width:0"><div class="t-h3">Only products available to me</div><div class="muted sm">Hides lots above your VIP level and sold-out lots.</div></div><button type="button" class="switch" role="switch" aria-checked="${!!U('prodAvail',false)}" aria-label="Only products available to me" data-act="fsAvail"></button></div></div>
  <div class="row" style="gap:8px;margin-top:16px"><button class="btn sec grow" data-act="fsReset">Reset</button><button class="btn grow" data-act="fsApply">Show results</button></div></div>`;
  $('#layer').appendChild(w);sheetEl=w;$('.sheet .menu-i',w).focus()};
A.fsPick=d=>{S.ui[d.k]=d.v;const ow=$('#sheetWrap');$$(`#sheetWrap [data-k="${d.k}"]`).forEach(b=>{const on=b.dataset.v===d.v;b.setAttribute('aria-checked',on);const c=$('span',b);if(c)c.remove();if(on)b.insertAdjacentHTML('beforeend',`<span style="margin-left:auto">${I('check')}</span>`)})};
A.fsAvail=(d,el)=>{S.ui.prodAvail=!U('prodAvail',false);el.setAttribute('aria-checked',S.ui.prodAvail)};
A.fsReset=()=>{Object.assign(S.ui,{prodPrice:'any',prodSort:'featured',prodAvail:false});closeSheet();renderMain()};
A.fsApply=()=>{closeSheet();renderMain()};
A.closeModal=()=>closeModal();A.closeDrawer=()=>closeDrawer();
A.navToggle=()=>{const w=innerWidth;if(w<1100){document.body.classList.toggle('nav-open')}else{S.navCollapsed=!S.navCollapsed;syncNav()}};
A.navClose=()=>document.body.classList.remove('nav-open');
A.more=()=>sheetEl?closeSheet():openSheet();A.moreClose=()=>closeSheet();
A.sheetTheme=d=>{S.theme=d.v;applyTheme();$$('#sheetWrap .seg button').forEach(b=>b.setAttribute('aria-selected',b.dataset.v===d.v))};
A.pw=(d,el)=>{const i=$('#'+d.for);const show=i.type==='password';i.type=show?'text':'password';el.setAttribute('aria-pressed',show);el.setAttribute('aria-label',show?'Hide password':'Show password');el.innerHTML=I(show?'eye-slash':'eye')};
A.themeMenu=(d,el)=>{if(menuEl&&menuEl._anchor===el)return closeMenu();openMenu(el,['light|Light|sun','dark|Dark|moon','system|System|circle-half-stroke'].map(x=>{const [v,l,i]=x.split('|');return `<button class="menu-i" role="menuitemradio" aria-checked="${S.theme===v}" data-act="setTheme" data-v="${v}">${I(i)}${l}${S.theme===v?`<span style="margin-left:auto">${I('check')}</span>`:''}</button>`}).join(''))};
A.setTheme=d=>{S.theme=d.v;applyTheme();closeMenu();if(S.route==='preferences')renderMain();toast(`Theme set to ${d.v}.`,'ok')};
A.bell=(d,el)=>{if(menuEl&&menuEl._anchor===el)return closeMenu();const l=S.notifs.slice(0,5);openMenu(el,`<div class="row-b" style="padding:12px 16px;border-bottom:1px solid var(--line)"><b class="t-h3">Notifications ${unread()?chip(unread()+' new','ok'):''}</b><button class="link-b" data-act="markAll" ${unread()?'':'disabled'}>Mark all read</button></div><div style="max-height:360px;overflow:auto">${l.map(n=>`<button class="n-i ${n.read?'':'unread'}" data-act="openNotif" data-id="${n.id}">${n.t==='red'?`<span class="n-ic red">${I(n.ic)}</span>`:''}<span style="min-width:0;padding-right:14px"><b class="sm" style="display:block">${esc(n.title)}</b><span class="xs muted">${fDT(n.date)}</span></span></button>`).join('')}</div><div style="padding:8px"><button class="btn sec sm full" data-go="notifications" data-act="closeMenu">View all notifications</button></div>`,{cls:'notif-pop'})};
A.closeMenu=()=>closeMenu();
A.profMenu=(d,el)=>{if(menuEl&&menuEl._anchor===el)return closeMenu();openMenu(el,`<div class="menu-h"><b class="t-h3">${USER.name}</b><div class="xs muted">${USER.email}</div></div><hr>${[['profile','Profile','circle-user'],['preferences','Settings','gear'],['vip','VIP Membership','crown'],['help','Help & Support','circle-question']].map(i=>`<button class="menu-i" data-go="${i[0]}" data-act="closeMenu">${I(i[2])}${i[1]}</button>`).join('')}<button class="menu-i" data-act="install">${I('mobile-screen-button')}Install app</button><hr><button class="menu-i danger" data-act="logout">${I('right-from-bracket')}Sign out</button>`)};
A.logout=()=>{closeMenu();closeSheet(true);S.auth=false;S.skel=false;toast('You have been signed out.','','Signed out');go('login')};
A.closeAcct=()=>confirmDialog({title:'Close your account?',body:'This is a prototype, so nothing will be deleted. In production this would start a 7-day account closure review.',label:'Request closure',tone:'danger',icon:'user-xmark',onYes:()=>{toast('Closure request recorded (simulated).','','Request received')}});
A.seg=d=>{
  const k=d.k,v=d.v;
  if(k.startsWith('set.')){const f=k.slice(4);if(f==='h12')S.set.h12=v==='12';else if(f==='sidebar'){S.navCollapsed=v==='collapsed';syncNav()}else S.set[f]=v;applySettings()}
  else S.ui[k]=v;
  if(k==='txType')S.ui.txPage=1;renderMain();
};
A.setf=(d,el)=>{S.ui[d.k]=d.v;if(d.reset)S.ui[d.reset]=1;$$(`[data-act="setf"][data-k="${d.k}"]`).forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===d.v));if(d.refresh)refresh(d.refresh);else renderMain()};
A.toggle=(d,el)=>{
  const k=d.k;if(k==='twofa'){if(!S.twofa)return twofaModal();return confirmDialog({title:'Turn off two-step verification?',body:'Your account will be less protected. You can turn it back on at any time.',label:'Turn off',tone:'danger',icon:'shield-halved',onYes:()=>{S.twofa=false;renderMain();toast('Two-step verification is off.','')}})}
  const path=k.split('.');let o=S;for(let i=0;i<path.length-1;i++)o=o[path[i]];const key=path[path.length-1];o[key]=!o[key];el.setAttribute('aria-checked',!!o[key]);
  if(k==='set.motion')applySettings();if(k==='hideBal'){}toast('Preference saved.','ok');
};
A.hideBal=()=>{S.hideBal=!S.hideBal;renderMain()};
A.copy=d=>copyText(d.t,d.m||'Copied to clipboard');
A.copyEmail=()=>copyText('support@tobex.example','Email address copied');A.copyPhone=()=>copyText('+60 3-2000 0000','Phone number copied');
A.shareCopy=d=>copyText(d.t,`Message copied. Paste it into ${d.c}.`);
A.remind=d=>toast(`Reminder queued for ${d.n}.`,'ok','Reminder sent');
A.toInvite=()=>{S.ui.teamTab='invite';if(S.route!=='team')go('team');else renderMain()};
A.goBank=()=>{S.ui.profTab='bank';go('profile');};
A.goMyHistory=()=>{S.ui.mpTab='history';go('myproducts')};
A.resend=()=>{S.flow.resendIn=30;startResend();toast('A new code has been sent.','ok');const b=$('#resendBox');if(b)b.innerHTML=`Resend code in <b class="num">30s</b>`};
A.forgotAgain=()=>{S.flow.forgotSent=null;renderMain()};
A.resetClear=()=>{S.flow.resetDone=false};
A.verifyDone=()=>{S.auth=true;S.skel=true;toast('Welcome to TOBEX Commodities.','ok','Account verified');go('dashboard');setTimeout(()=>{S.skel=false;if(S.route==='dashboard')renderMain()},700)};
/* notifications */
A.openNotif=d=>{closeMenu();notifDrawer(d.id)};
A.markAll=()=>{S.notifs.forEach(n=>n.read=true);closeMenu();updateBadges();if(['notifications','dashboard'].includes(S.route))renderMain();toast('All notifications marked as read.','ok')};
A.clearRead=()=>{S.notifs=S.notifs.filter(n=>!n.read);renderMain();toast('Read notifications cleared.','ok')};
A.nUnread=d=>{const n=S.notifs.find(x=>x.id==d.id);if(n)n.read=false;closeDrawer();updateBadges();renderMain()};
A.nDel=d=>{S.notifs=S.notifs.filter(x=>x.id!=d.id);closeDrawer();updateBadges();renderMain();toast('Notification deleted.','')};
A.nGo=d=>{const n=S.notifs.find(x=>x.id==d.id);closeDrawer();if(n.cat==='Security')S.ui.profTab='security';go(NGO[n.cat]||'dashboard')};
A.nAll=()=>{S.ui.nF='all';S.ui.nC='all';renderMain()};
/* transactions */
A.txDetail=d=>txDrawer(d.id);
A.txPage=d=>{S.ui.txPage=U('txPage',1)+(+d.d);refresh('txList')};
A.cmPage=d=>{S.ui.cmPage=U('cmPage',1)+(+d.d);refresh('cmList')};
A.txRefresh=()=>{const r=$('[data-region="txList"]');r.innerHTML=`<section class="card"><div class="card-b">${skeleton(5)}</div></section>`;setTimeout(()=>{refresh('txList');toast('Transactions are up to date.','ok')},700)};
A.clearTxFilters=()=>{Object.assign(S.ui,{txType:'all',txStatus:'all',txRange:'all',txQ:'',txPage:1});renderMain()};
A.clearCm=()=>{Object.assign(S.ui,{cmQ:'',cmLvl:'all',cmPage:1});renderMain()};
A.clearMem=()=>{Object.assign(S.ui,{memQ:'',memLvl:'all',memSt:'all'});renderMain()};
A.clearProdFilters=()=>{Object.assign(S.ui,{prodQ:'',prodCat:'all',prodPrice:'any',prodAvail:false,prodSort:'featured'});renderMain()};
A.txExport=(d,el)=>{if(menuEl&&menuEl._anchor===el)return closeMenu();openMenu(el,`<button class="menu-i" data-act="txCsv">${I('table-cells')}Copy as CSV</button><button class="menu-i" data-act="txSummary">${I('file-lines')}Copy summary</button>`)};
A.txCsv=()=>{closeMenu();const rows=filteredTx();copyText(['ID,Date,Type,Description,Status,Amount (USD)'].concat(rows.map(t=>[t.id,fDT(t.date),TXT[t.type].l,'"'+t.title.replace(/"/g,'""')+'"',t.status,t.amount.toFixed(2)].join(','))).join('\n'),`${rows.length} transactions copied as CSV`)};
A.txSummary=()=>{closeMenu();const a=filteredTx().filter(t=>t.status==='completed');copyText(`TOBEX Commodities statement\nTransactions: ${a.length}\nCredits: ${money(a.filter(t=>t.amount>0).reduce((s,t)=>s+t.amount,0))}\nDebits: ${money(a.filter(t=>t.amount<0).reduce((s,t)=>s+t.amount,0))}`,'Summary copied')};
A.reportIssue=d=>{closeDrawer();S.ui.tkTopic='Wallet and payments';S.ui.tkMsg='Regarding transaction '+d.id+': ';go('help');setTimeout(()=>{const m=$('#tk-msg');m&&m.focus()},60)};
A.ticketScroll=()=>{const b=$('#ticketBox');b&&b.scrollIntoView({behavior:'smooth',block:'center'});const m=$('#tk-msg');m&&m.focus()};
A.sort=d=>{const cur=U(d.k,{f:'joined',d:-1});S.ui[d.k]=cur.f===d.v?{f:d.v,d:-cur.d}:{f:d.v,d:1};refresh('memList')};
/* products */
A.toggleAvail=el=>{S.ui.prodAvail=!U('prodAvail',false);$$('[data-act="toggleAvail"]').forEach(b=>b.setAttribute('aria-pressed',S.ui.prodAvail));refresh('prodList')};
A.notifyMe=d=>toast(`We will notify you when ${PM[d.id].name} reopens.`,'ok','Reminder set');
A.watch=d=>toast(`${PM[d.id].name} added to your watchlist.`,'ok');
A.qty=d=>{S.ui['qty_'+d.id]=clamp(U('qty_'+d.id,1)+(+d.d),1,10);renderMain()};
A.startCheckout=d=>{S.flow.co={pid:d.id,qty:U('qty_'+d.id,1),agree:false,done:null};go('checkout-'+d.id)};
A.coqty=d=>{const co=S.flow.co;co.qty=clamp(co.qty+(+d.d),1,10);renderMain()};
A.checkoutConfirm=()=>{
  const co=S.flow.co,p=PM[co.pid];const ag=$('#co-agree');
  if(!ag.checked){setErr($('#content'),'co-agree','Please confirm that you have read the contract details.');ag.focus();return}
  confirmDialog({title:'Confirm purchase',body:`You are about to buy <b>${p.name} × ${co.qty}</b> for <b class="num">${money(p.price*co.qty)}</b>. The amount will be deducted from your wallet.`,label:'Place order',icon:'cart-shopping',onYes:async()=>{await wait(900);doPurchase();renderMain();window.scrollTo(0,0);toast('Your contract is now active.','ok','Order placed')}});
};
A.clearCo=()=>{S.flow.co=null};
A.riskTab=(d,el,e)=>{e.preventDefault();S.ui.pdTab='risks';go('product-'+d.id)};
A.ownedDetail=d=>ownedDrawer(d.id);
/* recharge */
A.rcQuick=d=>{const rc=S.flow.rc;rc.amount=d.v;const i=$('#rc-amt');if(i){i.value=d.v;setErr($('form[data-form="rcAmount"]'),'rc-amt','')}$$('[data-act="rcQuick"]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===d.v));updateRcSummary()};
function updateRcSummary(){renderSummaryOnly()}
function renderSummaryOnly(){/* summary updates on step change */}
A.rcMethod=d=>{S.flow.rc.method=d.v;renderMain()};
A.rcBack=()=>{const rc=S.flow.rc;clearInterval(rcTimer);rc.step=Math.max(1,rc.step-1);rc.status='idle';renderMain()};
A.rcToPay=()=>{const rc=S.flow.rc;rc.step=3;rc.status='idle';if(rc.method!=='card')rcStartTimer();renderMain()};
A.rcPaid=async()=>{const rc=S.flow.rc;clearInterval(rcTimer);rc.status='processing';renderMain();await wait(1800);if(S.route==='recharge')rcFinish(true)};
A.rcFail=async()=>{const rc=S.flow.rc;clearInterval(rcTimer);rc.status='processing';renderMain();await wait(1200);rcFinish(false)};
A.rcRenew=()=>{const rc=S.flow.rc;rc.status='idle';rc.ref='TBK204815-RC'+(9900+Math.floor(Math.random()*99));rcStartTimer();renderMain()};
A.rcRetry=()=>{const rc=S.flow.rc;rc.step=2;rc.status='idle';renderMain()};
A.rcReset=()=>{S.flow.rc=RC0();if(S.route==='recharge')renderMain()};
FORMS.rcAmount=f=>{const rc=S.flow.rc;rc.amount=String(parseFloat($('#rc-amt',f).value.replace(/,/g,'')));rc.step=2;renderMain()};
FORMS.rcCard=async f=>{const b=$('button[type=submit]',f);b.classList.add('loading');await wait(1400);rcFinish(true)};
/* withdraw */
A.wdAcc=d=>{S.flow.wd.acc=d.v;$$('[data-act="wdAcc"]').forEach(b=>b.setAttribute('aria-checked',b.dataset.v===d.v))};
A.wdQuick=d=>{const i=$('#wd-amt');i.value=d.v==='max'?String(S.wallet.avail):d.v;i.dispatchEvent(new Event('input',{bubbles:true}));setErr($('#wdForm'),'wd-amt','');wdUpdateFee()};
A.wdReset=()=>{S.flow.wd=null};
FORMS.withdraw=f=>{
  const a=parseFloat($('#wd-amt',f).value.replace(/,/g,'')),fee=wdFee(a),acc=S.banks.find(b=>b.id===S.flow.wd.acc);
  openModal(`${modalHead('Review withdrawal')}<div class="modal-b">${kv('To',`${acc.name} ${acc.no}`)}${kv('Amount',money(a))}${kv('Fee ('+pct(VIP[vipLevel()-1].fee)+')',money(fee))}${kv('You receive','<b class="num">'+money(a-fee)+'</b>')}${kv('Estimated arrival',vipLevel()>=2?'Within 24 hours':'Within 48 hours')}<div style="margin-top:12px">${alertBox('warn','Withdrawals cannot be cancelled once submitted.','triangle-exclamation')}</div></div><div class="modal-f"><button class="btn sec" data-act="closeModal">Back</button><button class="btn" id="wdGo" data-autofocus>Confirm withdrawal</button></div>`);
  $('#wdGo').addEventListener('click',async e=>{e.currentTarget.classList.add('loading');await wait(1100);closeModal(true);
    S.wallet.avail=r2(S.wallet.avail-a);S.wallet.frozen=r2(S.wallet.frozen+a);const t={type:'withdrawal',title:`Withdrawal to ${acc.name} ${acc.no}`,amount:-a,status:'pending',date:new Date(NOW),method:acc.kind==='usdt'?'USDT (TRC-20)':'Bank transfer',fee,ref:'WD-'+(883500+Math.floor(Math.random()*99))};tx(t);TX.sort((x,y)=>y.date-x.date);const rec=TX.find(x=>x.ref===t.ref);S.flow.wd.done={...rec,dest:`${acc.name} ${acc.no}`};
    S.notifs.unshift({id:Date.now(),t:'info',ic:'hourglass-half',title:'Withdrawal submitted',txt:`${money(a)} to ${acc.name} is under review.`,date:new Date(NOW),read:false,cat:'Wallet'});renderMain();window.scrollTo(0,0);toast('Your withdrawal is under review.','ok','Submitted')});
};
/* team */
A.commDetail=d=>commDrawer(d.id);A.memberDetail=d=>{closeMenu();memberDrawer(d.i)};
A.treeTg=d=>{const s=U('treeOpen',new Set());const i=+d.i;s.has(i)?s.delete(i):s.add(i);renderMain()};
A.treeAll=d=>{const s=new Set();if(+d.v)MEMBERS.forEach(m=>{if(kidsOf(m.idx).length)s.add(m.idx)});S.ui.treeOpen=s;renderMain()};
FORMS.invite=async f=>{const b=$('button[type=submit]',f);b.classList.add('loading');await wait(700);const e=$('#iv-email',f).value.trim();INVITES.unshift({e,d:new Date(NOW),s:'Pending'});renderMain();toast(`Invitation recorded for ${e} (simulated, no email is sent).`,'ok','Invitation created')};
/* rewards */
A.checkin=()=>{if(S.checkedIn)return;const ep=CHECKIN[Math.min(S.streak,6)];S.ep+=ep;S.streak=Math.min(7,S.streak+1);S.checkedIn=true;EP_LOG.unshift({id:'EP-'+(9042+EP_LOG.length),title:'Daily check-in · Day '+S.streak,d:ep,date:new Date(NOW)});renderMain();toast(`+${ep} Energy Points added.`,'ok','Checked in')};
A.claimTask=d=>{const t=TASKS.find(x=>x.id===d.id);S.ui['task_'+t.id]=true;S.ep+=t.ep;EP_LOG.unshift({id:'EP-'+(9042+EP_LOG.length),title:'Task reward · '+t.t,d:t.ep,date:new Date(NOW)});REW_LOG.unshift({id:'RW-'+(5522+REW_LOG.length),kind:'Task',title:t.t,val:'+'+t.ep+' EP',date:new Date(NOW)});renderMain();toast(`+${t.ep} Energy Points added.`,'ok','Reward claimed')};
A.buyChance=d=>buyChance(d.k);
A.redeemOpen=()=>openModal(`${modalHead('Redeem Energy Points')}<form data-form="redeem" novalidate><div class="modal-b form"><p class="sm muted">1,000 EP = $1.00 wallet credit. Your balance is <b class="num" style="color:var(--ink)">${num(S.ep)} EP</b>.</p>${field({id:'rd-amt',label:'Points to redeem',ph:'1000',attrs:'inputmode="numeric" data-autofocus',hint:'Enter a multiple of 1,000.',req:true})}<div id="rdPrev" class="sm" aria-live="polite"></div></div><div class="modal-f"><button type="button" class="btn sec" data-act="closeModal">Cancel</button><button type="submit" class="btn">Redeem</button></div></form>`);
RULES.redeem={'rd-amt':v=>{const n=+String(v).replace(/,/g,'');if(!v)return 'Enter the points to redeem.';if(!Number.isInteger(n)||n<=0)return 'Enter a whole number.';if(n%1000)return 'Redeem in multiples of 1,000 points.';if(n>S.ep)return `You only have ${num(S.ep)} points.`;return ''}};
FORMS.redeem=async f=>{const n=+$('#rd-amt',f).value.replace(/,/g,'');const b=$('button[type=submit]',f);b.classList.add('loading');await wait(700);S.ep-=n;S.wallet.avail=r2(S.wallet.avail+n/1000);EP_LOG.unshift({id:'EP-'+(9042+EP_LOG.length),title:'Redeemed to wallet credit',d:-n,date:new Date(NOW)});tx({type:'reward',title:'Energy Points redeemed',amount:n/1000,date:new Date(NOW),method:'Rewards',ref:'RD-'+(7100+Math.floor(Math.random()*90))});TX.sort((a,b)=>b.date-a.date);closeModal(true);renderMain();toast(`${money(n/1000)} added to your wallet.`,'ok','Points redeemed')};
/* account */
A.resetForm=()=>renderMain();
FORMS.personal=async f=>{const b=$('button[type=submit]',f);b.classList.add('loading');await wait(700);USER.name=$('#pi-name',f).value.trim();USER.email=$('#pi-email',f).value.trim();USER.phone=$('#pi-phone',f).value.trim();USER.gender=$('#pi-gender',f).value;USER.country=$('#pi-country',f).value;USER.city=$('#pi-city',f).value.trim();USER.first=USER.name.split(' ')[0];renderMain();const pn=$('.prof-btn .pn');if(pn)pn.textContent=USER.first;toast('Your details have been saved.','ok','Profile updated')};
A.bankAdd=()=>bankModal();
A.bankDefault=d=>{S.banks.forEach(b=>b.def=b.id===d.id);renderMain();toast('Default account updated.','ok')};
A.bankRemove=d=>{const b=S.banks.find(x=>x.id===d.id);if(S.banks.length<=1)return toast('You need at least one withdrawal account.','err','Cannot remove');confirmDialog({title:'Remove this account?',body:`${b.name} ${b.no} will no longer be available for withdrawals.`,label:'Remove account',tone:'danger',icon:'trash',onYes:()=>{S.banks=S.banks.filter(x=>x.id!==d.id);if(!S.banks.some(x=>x.def))S.banks[0].def=true;renderMain();toast('Account removed.','')}})};
FORMS.bank=async f=>{const v=formVals(f);const b=$('button[type=submit]',f);b.classList.add('loading');await wait(800);const usdt=v['bk-type']==='usdt';S.banks.push({id:'b'+Date.now(),kind:usdt?'usdt':'bank',name:usdt?'USDT (TRC-20)':v['bk-name'],holder:usdt?'Personal wallet':USER.name.toUpperCase(),no:usdt?v['bk-no'].slice(0,4)+'…'+v['bk-no'].slice(-4):'•••• '+v['bk-no'].slice(-4),def:false});closeModal(true);renderMain();toast('Account added.','ok','Withdrawal account')};
A.pinOpen=()=>openModal(`${modalHead('Change transaction PIN')}<form data-form="pin" novalidate><div class="modal-b form">${field({id:'pn-cur',label:'Current PIN',type:'password',icon:'key',attrs:'inputmode="numeric" maxlength="6"',hint:'Prototype PIN: 123456.',req:true})}${field({id:'pn-new',label:'New PIN',type:'password',icon:'key',attrs:'inputmode="numeric" maxlength="6"',req:true})}${field({id:'pn-new2',label:'Confirm new PIN',type:'password',icon:'key',attrs:'inputmode="numeric" maxlength="6"',req:true})}</div><div class="modal-f"><button type="button" class="btn sec" data-act="closeModal">Cancel</button><button type="submit" class="btn">Update PIN</button></div></form>`);
RULES.pin={'pn-cur':v=>v==='123456'?'':!v?'Enter your current PIN.':'Incorrect PIN. Use 123456 in this prototype.','pn-new':(v,a)=>!/^\d{6}$/.test(v||'')?'The PIN must be exactly 6 digits.':v===a['pn-cur']?'Choose a PIN that is different from your current one.':'','pn-new2':(v,a)=>v===a['pn-new']?(v?'':'Confirm your new PIN.'):'PINs do not match.'};
FORMS.pin=async f=>{const b=$('button[type=submit]',f);b.classList.add('loading');await wait(700);closeModal(true);toast('Your transaction PIN has been changed.','ok','PIN updated')};
function twofaModal(){openModal(`${modalHead('Set up two-step verification')}<form data-form="twofa" novalidate><div class="modal-b form"><div class="row" style="gap:16px;align-items:flex-start;flex-wrap:wrap"><div class="qr" style="padding:10px">${qrSvg(77123).replace('<svg','<svg style="width:132px;height:132px"')}</div><div class="grow stack" style="gap:8px;min-width:180px"><p class="sm">Scan this sample code with an authenticator app, or enter the key manually.</p><div class="copy-line"><code>TBEK 7QX2 MNPA 94LC</code>${btn('',{v:'ghost',size:'sm',i:'copy',act:'copy',d:{t:'TBEK7QX2MNPA94LC',m:'Setup key copied'},aria:'Copy key'})}</div></div></div>${field({id:'tf-code',label:'6-digit code',attrs:'inputmode="numeric" maxlength="6" data-autofocus',hint:'Prototype code: 123456.',req:true})}</div><div class="modal-f"><button type="button" class="btn sec" data-act="closeModal">Cancel</button><button type="submit" class="btn">Turn on</button></div></form>`)}
RULES.twofa={'tf-code':v=>v==='123456'?'':!v?'Enter the 6-digit code.':'That code is not correct. Use 123456 in this prototype.'};
FORMS.twofa=async f=>{const b=$('button[type=submit]',f);b.classList.add('loading');await wait(700);S.twofa=true;closeModal(true);renderMain();toast('Two-step verification is on.','ok','Account protected')};
A.devOut=d=>{S.ui['devOut'+d.i]=true;renderMain();toast('Device signed out.','ok')};
A.devAll=()=>confirmDialog({title:'Sign out all other devices?',body:'Every device except this one will be signed out immediately.',label:'Sign out devices',tone:'danger',icon:'right-from-bracket',onYes:()=>{S.ui.devOut1=true;S.ui.devOut2=true;renderMain();toast('Other devices have been signed out.','ok')}});
FORMS.pwchange=async f=>{const b=$('button[type=submit]',f);b.classList.add('loading');await wait(800);renderMain();toast('Your password has been changed. Other devices were signed out.','ok','Password updated')};
A.faq=d=>{const o=U('faqOpen',-1);S.ui.faqOpen=o===+d.i?-1:+d.i;refresh('faqList')};
A.chatOpen=()=>chatModal();
const BOT=['Thanks for reaching out. Let me check that for you.','I can see your account. Could you share the transaction ID so I can look it up?','Recharges by bank QR usually confirm within 5 minutes. I will keep an eye on yours.','Is there anything else I can help you with today?'];
FORMS.chat=async f=>{const i=$('#chat-in',f),v=i.value.trim();if(!v)return;S.flow.chat.push({me:true,t:v});i.value='';const l=$('#chatLog');l.innerHTML=chatMsgs();l.scrollTop=l.scrollHeight;await wait(900);S.flow.chat.push({me:false,t:BOT[(S.flow.chat.length>>1)%BOT.length]});if($('#chatLog')){$('#chatLog').innerHTML=chatMsgs();$('#chatLog').scrollTop=1e5}};
FORMS.ticket=async f=>{const b=$('button[type=submit]',f);b.classList.add('loading');await wait(800);const id='SR-'+(20500+Math.floor(Math.random()*90));TICKETS.unshift({id,s:$('#tk-sub',f).value,d:new Date(NOW),st:'Open'});S.ui.tkMsg='';S.ui.tkTopic='Wallet and payments';renderMain();toast(`Ticket ${id} created. We will reply within one business day.`,'ok','Message sent')};
A.searchOpen=()=>{openModal(`${modalHead('Search')}<div class="modal-b"><div class="inp has-i"><span class="inp-i">${I('magnifying-glass')}</span><input id="mq" type="search" placeholder="Search pages, products, transactions" autocomplete="off" data-autofocus aria-label="Search"></div><div id="mres" style="margin-top:10px;max-height:50vh;overflow:auto"></div></div>`);const i=$('#mq');i.addEventListener('input',()=>{srRes=searchIndex(i.value);$('#mres').innerHTML=i.value?searchHtml(srRes,i.value):''})};
A.srPick=d=>pickSearch(srRes[+d.i]);
/* ================= EVENTS ================= */
document.addEventListener('click',e=>{
  const t=e.target;
  if(menuEl&&!menuEl.contains(t)&&!(t.closest&&t.closest('[aria-haspopup="menu"]')))closeMenu();
  const gs=$('#gres');if(gs&&!gs.hidden&&!t.closest('.gsearch'))gs.hidden=true;
  const a=t.closest('[data-act]');
  if(a&&!a.disabled){const f=A[a.dataset.act];if(f){f(a.dataset,a,e)}}
  const g=t.closest('[data-go]');
  if(g&&!g.disabled){e.preventDefault();if(g.dataset.tab)S.ui.teamTab=g.dataset.tab;closeSheet(true);document.body.classList.remove('nav-open');go(g.dataset.go)}
  const row=t.closest('tr.click');
});
document.addEventListener('keydown',e=>{
  const t=e.target;
  if((e.key==='Enter'||e.key===' ')&&t.matches&&t.matches('tr.click[data-act]')){e.preventDefault();t.click();return}
  if(e.key==='Escape'){if(menuEl)return closeMenu();if($('#sheetWrap'))return closeSheet();if($('#modalOv'))return closeModal();if($('#drawerOv'))return closeDrawer();const gs=$('#gres');if(gs&&!gs.hidden){gs.hidden=true}return}
  if(e.key==='Tab'){const ov=$('#modalOv .modal')||$('#sheetWrap .sheet')||$('#drawerOv .drawer');if(ov){const f=focusables(ov);if(!f.length)return;const first=f[0],last=f[f.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}else if(!ov.contains(document.activeElement)){e.preventDefault();first.focus()}}}
  if(t.id==='gq'){const gs=$('#gres'),it=$$('.sr-i',gs);const on=it.findIndex(x=>x.classList.contains('on'));if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!it.length)return;it.forEach(x=>x.classList.remove('on'));const n=e.key==='ArrowDown'?(on+1)%it.length:(on-1+it.length)%it.length;it[n].classList.add('on');it[n].scrollIntoView({block:'nearest'})}else if(e.key==='Enter'){e.preventDefault();const p=on>=0?on:0;if(srRes[p])pickSearch(srRes[p])}}
});
function otpField(t){const d=$$('[data-otp]');return d}
document.addEventListener('input',e=>{
  const t=e.target;
  if(t.dataset&&t.dataset.otp!=null){t.value=t.value.replace(/\D/g,'').slice(0,1);const box=$('#otp');if(box){box.classList.remove('err');const m=$('#otp-m');m.className='f-msg center';m.innerHTML='Prototype code: <b class="num">482913</b>'}const i=+t.dataset.otp;if(t.value&&i<5)$(`[data-otp="${i+1}"]`).focus();return}
  if(t.dataset&&t.dataset.in){S.ui[t.dataset.in]=t.type==='checkbox'?t.checked:t.value;if(t.dataset.reset)S.ui[t.dataset.reset]=1;if(t.dataset.refresh)refresh(t.dataset.refresh)}
  if(t.id==='gq'){const q=t.value;srRes=searchIndex(q);const bx=$('#gres');bx.hidden=!q;t.setAttribute('aria-expanded',!!q);bx.innerHTML=q?searchHtml(srRes,q):''}
  if(t.id&&/(-pass|pc-new)$/.test(t.id)){const m=$('#'+t.id+'-meter');if(m)m.dataset.s=pwScore(t.value)}
  if(t.id==='wd-amt')wdUpdateFee();
  if(t.id==='rc-amt'){S.flow.rc.amount=t.value;$$('[data-act="rcQuick"]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===t.value))}
  if(t.id==='rd-amt'){const n=+t.value.replace(/,/g,'');const p=$('#rdPrev');if(p)p.innerHTML=n>0&&n%1000===0?`You will receive <b class="num pos">${money(n/1000)}</b> in your wallet.`:''}
  if(t.id==='cd-num'){const v=t.value.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim();t.value=v}
  if(t.id==='cd-exp'){let v=t.value.replace(/\D/g,'').slice(0,4);if(v.length>2)v=v.slice(0,2)+'/'+v.slice(2);t.value=v}
  const form=t.closest&&t.closest('form[data-form]');if(form){const f=t.closest('[data-f]');if(f&&f.classList.contains('err'))validate(form,t.id);if(t.id==='bk-type'){$('#bkFields').innerHTML=bankFields(t.value)}}
  if(t.id==='tk-msg')S.ui.tkMsg=t.value;
});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.in&&t.tagName==='SELECT'){S.ui[t.dataset.in]=t.value;if(t.dataset.reset)S.ui[t.dataset.reset]=1;if(t.dataset.refresh)refresh(t.dataset.refresh)}if(t.id==='bk-type'){$('#bkFields').innerHTML=bankFields(t.value)}if(t.id==='tk-sub')S.ui.tkTopic=t.value;if(t.id==='co-agree'){const c=S.flow.co;if(c)c.agree=t.checked;setErr($('#content'),'co-agree','')}});
document.addEventListener('focusout',e=>{const t=e.target;const form=t.closest&&t.closest('form[data-form]');if(!form||!t.id)return;if(RULES[form.dataset.form]&&RULES[form.dataset.form][t.id]&&t.type!=='checkbox'&&t.value!=='')validate(form,t.id)});
document.addEventListener('keydown',e=>{const t=e.target;if(t.dataset&&t.dataset.otp!=null){const i=+t.dataset.otp;if(e.key==='Backspace'&&!t.value&&i>0){$(`[data-otp="${i-1}"]`).focus()}else if(e.key==='ArrowLeft'&&i>0)$(`[data-otp="${i-1}"]`).focus();else if(e.key==='ArrowRight'&&i<5)$(`[data-otp="${i+1}"]`).focus()}});
document.addEventListener('paste',e=>{const t=e.target;if(t.dataset&&t.dataset.otp!=null){e.preventDefault();const d=(e.clipboardData.getData('text')||'').replace(/\D/g,'').slice(0,6);d.split('').forEach((c,i)=>{const el=$(`[data-otp="${i}"]`);if(el)el.value=c});const n=$(`[data-otp="${Math.min(5,d.length)}"]`);n&&n.focus()}});
document.addEventListener('submit',e=>{const f=e.target.closest('form[data-form]');if(!f)return;e.preventDefault();if(f.dataset.busy)return;if(RULES[f.dataset.form]&&!validate(f))return;const h=FORMS[f.dataset.form];if(h){f.dataset.busy='1';Promise.resolve(h(f)).finally(()=>{delete f.dataset.busy;$$('button.loading',f).forEach(b=>b.classList.remove('loading'))})}});
function mountAuth(key){
  if(key==='verify'){const i=$('[data-otp="0"]');i&&!S.flow.verified&&i.focus();if(S.flow.resendIn>0&&!resendT)startResend()}
}
window.addEventListener('hashchange',()=>{const pr=parseRoute(location.hash);if(pr&&pr.raw!==S.route){const app=!AUTH_ROUTES.includes(pr.key);if(app&&!S.auth)S.auth=true;S.route=pr.raw;render()}});
window.addEventListener('resize',()=>{syncNav()});
/* ================= BOOT ================= */
(function init(){
  try{S.theme=localStorage.getItem('tobek-theme')||'system'}catch(e){}
  applyTheme();applySettings();try{$('#favicon').href=IMG.fav}catch(e){}
  const pr=parseRoute(location.hash);
  S.route=pr?pr.raw:'login';S.auth=!!pr&&!AUTH_ROUTES.includes(pr.key);
  S.flow.rc=RC0();
  render();
  if(!pr){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
})();
