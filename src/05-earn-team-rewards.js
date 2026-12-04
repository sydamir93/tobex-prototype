/* ================= EARNINGS ================= */
const SRC=[['yield','Product yield'],['direct','Direct commission (L1)'],['team','Team commission (L2-L3)'],['bonus','Bonuses and rewards']];
function srcSeries(arr){return SRC.map(([k,n])=>({name:n,values:arr.map(e=>e[k]),total:sumE(arr,k)}))}
function monthly(){
  const out=PRE_MONTHS.map(([m,v])=>({l:m,yield:r2(v*.62),direct:r2(v*.2),team:r2(v*.12),bonus:r2(v*.06)}));
  [8,9,10,11].forEach(mo=>{const a=EARN.filter(e=>e.date.getMonth()===mo);out.push({l:MON[mo]+(mo===11?' (to date)':''),yield:sumE(a,'yield'),direct:sumE(a,'direct'),team:sumE(a,'team'),bonus:sumE(a,'bonus')})});
  return out;
}
function vEarnings(){
  const tab=U('earnTab','overview');
  const t=EARN[EARN.length-1];const mtd=EARN.filter(e=>e.date.getMonth()===11);
  const tiles=`<div class="grid cols-4 keep" style="margin-bottom:20px">${[['Today',t.total,'Credited so far'],['This month',sumE(mtd),'1 to 4 Dec'],['Last 30 days',sumE(lastE(30)),'rolling'],['Lifetime',EARN_ALL(),'since Mar 2026']].map(s=>`<div class="card stat"><div class="t-cap">${s[0]}</div><div class="v num">${money(s[1])}</div><div class="xs muted">${s[2]}</div></div>`).join('')}</div>`;
  let body='';
  const rng=U('earnRange','30'),arr=lastE(+rng);
  if(tab==='overview'){
    const ss=srcSeries(arr);const mo=monthly();
    const c1=chartBox('earnDaily',{type:'bars',stacked:true,labels:arr.map(e=>fS(e.date)),series:ss,aria:`Daily earnings by source, last ${rng} days, total ${money(sumE(arr))}.`,h:300});
    const c2=chartBox('earnMonth',{type:'bars',stacked:true,labels:mo.map(m=>m.l.replace(' (to date)','*')),tipLabels:mo.map(m=>m.l),series:SRC.map(([k,n])=>({name:n,values:mo.map(m=>m[k])})),aria:'Monthly earnings by source since March.',h:260,xl:'Month'});
    body=`<div class="stack">${card('Daily earnings',`<div class="row-b wrap" style="margin-bottom:14px">${legend(ss)}<span class="sm muted">Total <b class="num" style="color:var(--ink)">${money(sumE(arr))}</b></span></div>${c1}`,{act:seg('earnRange',[{v:'7',l:'7D'},{v:'30',l:'30D'},{v:'90',l:'90D'}],rng,'Range')+viewSeg('earnDaily')})}
    ${card('Monthly earnings',c2,{sub:'* Current month to date',act:viewSeg('earnMonth')})}</div>`;
  }else if(tab==='breakdown'){
    const ss=srcSeries(arr),tot=sumE(arr),prev=EARN.slice(-2*+rng,-+rng);
    const d=chartBox('earnDonut',{type:'donut',items:ss.map(s=>({name:s.name,v:s.total})),size:230,center:'Earned, '+rng+' days',aria:'Earnings breakdown by source.'});
    const byP=OWNED.filter(o=>o.status!=='Cancelled').map(o=>({p:PM[o.pid],o,e:ownedStats(o).earned})).sort((a,b)=>b.e-a.e);
    body=`<div class="stack"><div class="row-b wrap"><h2 class="t-h2">Breakdown by source</h2>${seg('earnRange',[{v:'7',l:'7D'},{v:'30',l:'30D'},{v:'90',l:'90D'}],rng,'Range')}</div>
    <div class="grid s-7-5" style="align-items:start">${card('By source',`<div class="tbl-w"><table class="tbl"><thead><tr><th>Source</th><th class="r">Amount</th><th class="r">Share</th><th class="r">vs previous</th></tr></thead><tbody>${ss.map((s,i)=>{const pv=sumE(prev,SRC[i][0]);const ch=pv?((s.total-pv)/pv*100):0;return `<tr><td><span class="legend"><span><i style="background:${CC[i]}"></i>${s.name}</span></span></td><td class="r num"><b>${money(s.total)}</b></td><td class="r num">${tot?(s.total/tot*100).toFixed(1):0}%</td><td class="r num"><span class="delta ${ch>=0?'up':'dn'}">${I(ch>=0?'arrow-trend-up':'arrow-trend-down')}${Math.abs(ch).toFixed(1)}%</span></td></tr>`}).join('')}</tbody><tfoot><tr><td><b>Total</b></td><td class="r num"><b>${money(tot)}</b></td><td class="r num">100%</td><td></td></tr></tfoot></table></div>`,{flush:true})}
    ${card('Share of earnings',d,{})}</div>
    ${card('Yield by product',`<div class="tbl-w"><table class="tbl rt"><thead><tr><th>Product</th><th>Status</th><th class="r">Daily yield</th><th class="r">Earned to date</th></tr></thead><tbody>${byP.map(x=>`<tr><td class="c-main"><div class="cell-main"><img class="thumb" src="${IMG[x.p.id]}" alt=""><div class="t"><b>${x.p.name} ×${x.o.qty}</b><small class="mono">${x.o.id}</small></div></div></td><td data-l="Status">${stChip(x.o.status)}</td><td class="r num" data-l="Daily yield">${x.o.status==='Active'?money(dailyOf(x.o.pid,x.o.qty)):'—'}</td><td class="r c-amt num">${money(x.e)}</td></tr>`).join('')}</tbody></table></div>`,{flush:true})}</div>`;
  }else{
    body=`<div class="stack">${vCommissionSummary()}<div class="toolbar"><div class="inp has-i"><span class="inp-i">${I('magnifying-glass')}</span><input id="cmQ" type="search" placeholder="Search by member or product" value="${esc(U('cmQ',''))}" data-in="cmQ" data-reset="cmPage" data-refresh="cmList" aria-label="Search commissions"></div><div class="cat-row" role="group" aria-label="Level">${[['all','All levels'],['1','Level 1'],['2','Level 2'],['3','Level 3']].map(c=>`<button class="filter-chip" data-act="setf" data-k="cmLvl" data-v="${c[0]}" data-reset="cmPage" data-refresh="cmList" aria-pressed="${U('cmLvl','all')===c[0]}">${c[1]}</button>`).join('')}</div></div>${region('cmList',REG.cmList)}</div>`;
  }
  return `${pageHead('My Earnings','Yield, commission and bonuses credited to your wallet.',btn('Transactions',{v:'sec',i:'receipt',go:'transactions'}))}${tiles}${tabs('earnTab',[{v:'overview',l:'Overview',i:'chart-column'},{v:'breakdown',l:'Breakdown',i:'chart-pie'},{v:'commissions',l:'Commission history',i:'users'}],tab)}${body}`;
}
function vCommissionSummary(){
  const a=COMM.filter(c=>daysBetween(c.date,TODAY)<=30);
  return `<div class="grid cols-3 keep">${[1,2,3].map(l=>{const s=a.filter(c=>c.lvl===l);return `<div class="card stat"><div class="row"><span class="lvl l${l}">L${l}</span><span class="t-cap">${RATE[l]}% of purchase</span></div><div class="v num">${money(s.reduce((x,c)=>x+c.amt,0))}</div><div class="xs muted">${s.length} commission${s.length===1?'':'s'}, 30 days</div></div>`}).join('')}</div>`;
}
function filteredComm(){const q=(U('cmQ','')||'').toLowerCase().trim(),l=U('cmLvl','all');return COMM.filter(c=>(l==='all'||String(c.lvl)===l)&&(!q||(MEMBERS[c.m].name+' '+PM[c.pid].name).toLowerCase().includes(q)))}
REG.cmList=()=>{
  const a=filteredComm(),per=10,pages=Math.max(1,Math.ceil(a.length/per)),pg=clamp(U('cmPage',1),1,pages);S.ui.cmPage=pg;const rows=a.slice((pg-1)*per,pg*per);
  if(!a.length)return `<section class="card">${empty('users','No commissions found','Nothing matches these filters.',btn('Clear filters',{v:'sec',act:'clearCm'}))}</section>`;
  return `<section class="card"><div class="tbl-w"><table class="tbl rt"><thead><tr><th>Member</th><th>Level</th><th>Purchase</th><th>Date</th><th class="r">Commission</th></tr></thead><tbody>${rows.map(c=>{const m=MEMBERS[c.m];return `<tr class="click" tabindex="0" data-act="commDetail" data-id="${c.id}"><td class="c-main"><div class="cell-main">${avatar(m.name,'sm m')}<div class="t"><b>${m.name}</b><small class="mono">${c.id}</small></div></div></td><td data-l="Level"><span class="lvl l${c.lvl}">L${c.lvl}</span></td><td data-l="Purchase" class="c-x">${PM[c.pid].name} · ${money(c.base,{dec:0})}</td><td data-l="Date" class="c-x">${fDT(c.date)}</td><td class="r c-amt num pos">${money(c.amt,{sign:true})}</td></tr>`}).join('')}</tbody></table></div><div class="pager"><span>${(pg-1)*per+1}–${Math.min(a.length,pg*per)} of ${a.length} · Total <b class="num pos">${money(a.reduce((s,c)=>s+c.amt,0))}</b></span><div class="row">${btn('',{v:'sec',size:'sm',i:'chevron-left',act:'cmPage',d:{d:-1},dis:pg<=1,aria:'Previous page'})}<span class="num">Page ${pg} of ${pages}</span>${btn('',{v:'sec',size:'sm',i:'chevron-right',act:'cmPage',d:{d:1},dis:pg>=pages,aria:'Next page'})}</div></div></section>`;
};
function commDrawer(id){
  const c=COMM.find(x=>x.id===id);if(!c)return;const m=MEMBERS[c.m];
  openDrawer('Commission details',`<div class="stack" style="gap:18px"><div class="center stack" style="align-items:center;gap:6px"><span class="tx-ic in" style="width:52px;height:52px;font-size:20px;border-radius:50%">${I('users')}</span><div class="t-big num pos">${money(c.amt,{sign:true})}</div>${stChip('completed')}</div>
  <div>${kv('Commission ID','<span class="mono">'+c.id+'</span>')}${kv('Member',`${m.name} <span class="lvl l${c.lvl}">L${c.lvl}</span>`)}${kv('Product purchased',PM[c.pid].name)}${kv('Purchase amount',money(c.base))}${kv('Commission rate',c.rate+'% (Level '+c.lvl+')')}${kv('Commission earned','<b class="num pos">'+money(c.amt)+'</b>')}${kv('Credited',fDT(c.date))}</div>
  ${alertBox('info',`Level ${c.lvl} members earn you ${c.rate}% of every product they buy. Commission is credited as soon as their order is confirmed.`,'circle-info')}</div>`,
  `${btn('View member',{act:'memberDetail',d:{i:m.idx}})}${btn('Copy ID',{v:'sec',i:'copy',act:'copy',d:{t:c.id,m:'Commission ID copied'}})}`);
}
/* ================= TEAM ================= */
const kidsOf=i=>MEMBERS.filter(m=>m.parent===i);
const descendants=i=>kidsOf(i).reduce((a,k)=>a.concat([k],descendants(k.idx)),[]);
const memComm=i=>r2(COMM.filter(c=>c.m===i).reduce((s,c)=>s+c.amt,0));
const INVITES=[{e:'amelia.chan@example.com',d:new Date(2026,11,1),s:'Pending'},{e:'raj.menon@example.com',d:new Date(2026,10,24),s:'Joined'},{e:'li.wei@example.com',d:new Date(2026,10,16),s:'Joined'}];
function vTeam(){
  const tab=U('teamTab','overview');const act=MEMBERS.filter(m=>m.active).length;
  const vol30=COMM.filter(c=>daysBetween(c.date,TODAY)<=30).reduce((s,c)=>s+c.base,0);
  const body={overview:teamOverview,members:teamMembers,hierarchy:teamTree,invite:teamInvite}[tab]();
  return `${pageHead('My Team','Your referral network, three levels deep.',btn('Invite members',{i:'user-plus',act:'toInvite'}))}
  <div class="grid cols-4 keep" style="margin-bottom:20px"><div class="card stat"><div class="t-cap">Team members</div><div class="v num">${MEMBERS.length}</div><div class="xs muted">${teamL1()} direct</div></div><div class="card stat"><div class="t-cap">Active members</div><div class="v num">${act}</div><div class="xs muted">${Math.round(act/MEMBERS.length*100)}% of team</div></div><div class="card stat"><div class="t-cap">Team purchases, 30d</div><div class="v num">${money(vol30,{dec:0})}</div></div><div class="card stat"><div class="t-cap">Commission, 30d</div><div class="v num pos">${money(COMM.filter(c=>daysBetween(c.date,TODAY)<=30).reduce((s,c)=>s+c.amt,0))}</div></div></div>
  ${tabs('teamTab',[{v:'overview',l:'Overview',i:'chart-simple'},{v:'members',l:'Members',i:'users',n:MEMBERS.length},{v:'hierarchy',l:'Hierarchy',i:'sitemap'},{v:'invite',l:'Invite',i:'user-plus'}],tab)}${body}`;
}
function teamOverview(){
  const months=[2,3,4,5,6,7,8,9,10];const cnt=months.map(mo=>MEMBERS.filter(m=>m.joined.getMonth()===mo).length);
  const ch=chartBox('teamGrow',{type:'bars',labels:months.map(m=>MON[m]),series:[{name:'New members',values:cnt}],fmt:v=>String(v),ycur:false,aria:'New team members per month.',h:240,xl:'Month'});
  const top=MEMBERS.map(m=>({m,c:memComm(m.idx)})).sort((a,b)=>b.c-a.c).slice(0,5);
  const lv=[1,2,3].map(l=>({l,n:MEMBERS.filter(m=>m.lvl===l).length,a:MEMBERS.filter(m=>m.lvl===l&&m.active).length}));
  return `<div class="grid s-8-4" style="align-items:start">${card('New members per month',ch,{act:viewSeg('teamGrow')})}<div class="stack">${card('Levels',lv.map(x=>`<div style="padding:8px 0"><div class="row-b"><span class="row"><span class="lvl l${x.l}">L${x.l}</span><b class="sm">${x.n} members</b></span><span class="xs muted">${RATE[x.l]}% commission</span></div><div style="margin-top:6px">${prog(x.n/MEMBERS.length*100,'thin')}</div><div class="xs muted" style="margin-top:4px">${x.a} active</div></div>`).join(''))}${card('Top contributors',`<div class="list" style="margin:-8px -18px">${top.map(t=>`<button class="list-i" data-act="memberDetail" data-i="${t.m.idx}">${avatar(t.m.name,'sm m')}<span class="grow"><b class="sm" style="display:block">${t.m.name}</b><span class="xs muted">Level ${t.m.lvl}</span></span><b class="num sm pos">${money(t.c)}</b></button>`).join('')}</div>`)}</div></div>`;
}
function filteredMembers(){
  const q=(U('memQ','')||'').toLowerCase().trim(),l=U('memLvl','all'),s=U('memSt','all'),so=U('memSort',{f:'joined',d:-1});
  const a=MEMBERS.filter(m=>(l==='all'||String(m.lvl)===l)&&(s==='all'||(s==='active')===m.active)&&(!q||(m.name+' '+m.id).toLowerCase().includes(q)));
  const key={name:m=>m.name,lvl:m=>m.lvl,joined:m=>+m.joined,hold:m=>m.hold,comm:m=>memComm(m.idx)}[so.f];
  return a.sort((x,y)=>(key(x)>key(y)?1:key(x)<key(y)?-1:0)*so.d);
}
REG.memList=()=>{
  const a=filteredMembers();if(!a.length)return `<section class="card">${empty('users','No members found','Try a different name or clear the filters.',btn('Clear filters',{v:'sec',act:'clearMem'}))}</section>`;
  return `<section class="card">${table([{h:'Member',sort:'name'},{h:'Level',sort:'lvl'},{h:'Joined',sort:'joined'},{h:'Status'},{h:'Holdings',sort:'hold',r:1},{h:'Your commission',sort:'comm',r:1}],a.map(m=>`<tr class="click" tabindex="0" data-act="memberDetail" data-i="${m.idx}"><td class="c-main"><div class="cell-main">${avatar(m.name,'sm m')}<div class="t"><b>${m.name}</b><small class="mono">${m.id}</small></div></div></td><td data-l="Level"><span class="lvl l${m.lvl}">L${m.lvl}</span></td><td data-l="Joined" class="c-x">${fD(m.joined)}</td><td data-l="Status">${stChip(m.active?'Active':'Inactive')}</td><td class="r num" data-l="Holdings">${money(m.hold,{dec:0})}</td><td class="r c-amt num pos">${money(memComm(m.idx))}</td></tr>`),{sortKey:'memSort'})}</section>`;
};
function teamMembers(){
  return `<div class="toolbar"><div class="inp has-i"><span class="inp-i">${I('magnifying-glass')}</span><input id="memQ" type="search" placeholder="Search by name or member ID" value="${esc(U('memQ',''))}" data-in="memQ" data-refresh="memList" aria-label="Search members"></div>
  <div class="inp sel"><select id="memLvl" data-in="memLvl" data-refresh="memList" aria-label="Level">${[['all','All levels'],['1','Level 1'],['2','Level 2'],['3','Level 3']].map(o=>`<option value="${o[0]}" ${U('memLvl','all')===o[0]?'selected':''}>${o[1]}</option>`).join('')}</select></div>
  <div class="inp sel"><select id="memSt" data-in="memSt" data-refresh="memList" aria-label="Status">${[['all','All statuses'],['active','Active'],['inactive','Inactive']].map(o=>`<option value="${o[0]}" ${U('memSt','all')===o[0]?'selected':''}>${o[1]}</option>`).join('')}</select></div></div>${region('memList',REG.memList)}`;
}
function treeNode(m,open){
  const kids=kidsOf(m.idx),o=open.has(m.idx);
  return `<li><div class="t-node"><${kids.length?`button type="button" class="tg" data-act="treeTg" data-i="${m.idx}" aria-expanded="${o}" aria-label="${o?'Collapse':'Expand'} ${esc(m.name)}"`:'span class="tg" style="opacity:.35" aria-hidden="true"'}>${I(kids.length?(o?'minus':'plus'):'circle')}</${kids.length?'button':'span'}>${avatar(m.name,'sm m')}<button type="button" class="nm" data-act="memberDetail" data-i="${m.idx}">${m.name}</button><span class="lvl l${m.lvl}">L${m.lvl}</span>${kids.length?`<span class="xs muted hide-m">${descendants(m.idx).length} below</span>`:''}<span class="dot-s" title="${m.active?'Active':'Inactive'}" style="width:8px;height:8px;border-radius:50%;background:${m.active?'var(--green)':'var(--line-strong)'};flex:none"></span></div>${kids.length&&o?`<ul>${kids.map(k=>treeNode(k,open)).join('')}</ul>`:''}</li>`;
}
function teamTree(){
  const open=U('treeOpen',new Set([0,1,6]));
  const roots=MEMBERS.filter(m=>m.lvl===1);
  return `<div class="row-b wrap" style="margin-bottom:12px"><div class="legend"><span><span class="lvl l1">L1</span>Direct · 1%</span><span><span class="lvl l2">L2</span>Second level · 0.5%</span><span><span class="lvl l3">L3</span>Third level · 0.25%</span></div><div class="row">${btn('Expand all',{v:'sec',size:'sm',i:'angles-down',act:'treeAll',d:{v:1}})}${btn('Collapse all',{v:'sec',size:'sm',i:'angles-up',act:'treeAll',d:{v:0}})}</div></div>
  <section class="card"><div class="card-b tree" style="overflow-x:auto"><div class="t-wrap"><div class="t-node root">${avatar(USER.name)}<b class="grow">You · ${USER.first}</b><span class="xs muted">${MEMBERS.length} in team</span></div><ul style="margin-left:22px">${roots.map(m=>treeNode(m,open)).join('')}</ul></div></div></section>`;
}
function teamInvite(){
  const link='https://tobex.example/join/'+USER.ref;
  const msg=`Join me on TOBEX Commodities. Use my referral code ${USER.ref} or sign up here: ${link}`;
  return `<div class="grid s-7-5" style="align-items:start"><div class="stack">${card('Your referral code',`<div class="grid cols-2" style="align-items:center;gap:20px"><div class="stack" style="gap:12px"><div><div class="xs muted" style="margin-bottom:4px">Referral code</div><div class="copy-line"><code style="font-size:18px;font-weight:500;letter-spacing:.06em">${USER.ref}</code>${btn('Copy',{v:'sec',size:'sm',i:'copy',act:'copy',d:{t:USER.ref,m:'Referral code copied'}})}</div></div><div><div class="xs muted" style="margin-bottom:4px">Invitation link</div><div class="copy-line"><code>${link}</code>${btn('',{v:'ghost',size:'sm',i:'copy',act:'copy',d:{t:link,m:'Invitation link copied'},aria:'Copy link'})}</div></div></div><div class="center"><div class="qr">${qrSvg(204815)}</div><div class="xs muted" style="margin-top:6px">Sample QR for your invitation link</div></div></div>
  <div style="margin-top:18px"><div class="t-cap" style="margin-bottom:8px">Share</div><div class="row wrap">${[['WhatsApp','whatsapp'],['Telegram','telegram'],['Facebook','facebook'],['X','x-twitter']].map(c=>`<button class="btn sec sm" data-act="shareCopy" data-c="${c[0]}" data-t="${esc(msg)}">${IB(c[1])}<span>${c[0]}</span></button>`).join('')}${btn('Copy message',{v:'sec',size:'sm',i:'message',act:'copy',d:{t:msg,m:'Invitation message copied'}})}</div></div>`)}
  ${card('Invite by email',`<form class="form" data-form="invite" novalidate><div class="form-row">${field({id:'iv-email',label:'Friend’s email',type:'email',icon:'envelope',ph:'name@example.com',req:true})}${field({id:'iv-name',label:'Name (optional)',icon:'user',ph:'First name'})}</div><div class="row" style="justify-content:flex-end">${btn('Send invitation',{type:'submit',i:'paper-plane'})}</div></form>`)}</div>
  <div class="stack">${card('How commission works',`<div class="list" style="margin:-8px -18px">${[1,2,3].map(l=>`<div class="list-i"><span class="lvl l${l}" style="width:34px;height:26px;font-size:13px">L${l}</span><span class="grow sm"><b>${l===1?'Direct referrals':l===2?'Their referrals':'Third level'}</b><span class="muted" style="display:block">${RATE[l]}% of every product they buy</span></span></div>`).join('')}</div>`)}
  ${card('Invitations',`<div id="invList">${invList()}</div>`)}</div></div>`;
}
function invList(){return INVITES.map(i=>`<div class="kv"><span style="color:var(--ink);min-width:0;overflow-wrap:anywhere">${esc(i.e)}<span class="xs muted" style="display:block">${fD(i.d)}</span></span><span>${chip(i.s,i.s==='Joined'?'ok':'gold')}</span></div>`).join('')}
RULES.invite={'iv-email':V.email};
function memberDrawer(i){
  const m=MEMBERS[+i];if(!m)return;const par=m.parent==null?'You':MEMBERS[m.parent].name;const below=descendants(m.idx).length;const rec=COMM.filter(c=>c.m===m.idx).slice(0,4);
  openDrawer('Member details',`<div class="stack" style="gap:18px"><div class="row" style="gap:14px">${avatar(m.name,'lg')}<div><h3 class="t-h2">${m.name}</h3><div class="mono xs muted">${m.id}</div><div class="row" style="margin-top:6px"><span class="lvl l${m.lvl}">L${m.lvl}</span>${stChip(m.active?'Active':'Inactive')}</div></div></div>
  <div>${kv('Joined',fD(m.joined))}${kv('Invited by',par)}${kv('VIP level','VIP '+m.vip)}${kv('Active holdings',money(m.hold,{dec:0}))}${kv('Members below',String(below))}${kv('Commission earned for you','<b class="num pos">'+money(memComm(m.idx))+'</b>')}${kv('Email',esc(m.email.replace(/^(.).*(@.*)$/,'$1•••$2')))}${kv('Mobile',esc(m.phone.replace(/\d(?=\d{3})/g,'•')))}</div>
  <div><h4 class="t-h3" style="margin-bottom:6px">Recent purchases</h4>${rec.length?rec.map(c=>kv(`${PM[c.pid].name}<span class="xs muted" style="display:block">${fD(c.date)}</span>`,'<span class="num pos">'+money(c.amt,{sign:true})+'</span>')).join(''):'<p class="sm muted">No purchases yet.</p>'}</div></div>`,
  `${btn('Copy member ID',{v:'sec',i:'copy',act:'copy',d:{t:m.id,m:'Member ID copied'}})}${!m.active?btn('Send reminder',{i:'bell',act:'remind',d:{n:m.name}}):''}`);
}
/* ================= REWARDS ================= */
const CHECKIN=[20,20,30,30,50,50,150];
const TASKS=[
 {id:'t1',ic:'box-open',t:'Make a product purchase this week',d:'Buy any product to earn points.',ep:90,cur:1,need:1},
 {id:'t2',ic:'user-plus',t:'Invite 2 new members',d:'Members who join with your code.',ep:200,cur:1,need:2},
 {id:'t3',ic:'circle-arrow-down',t:'Recharge $500 or more',d:'Single recharge in the last 7 days.',ep:100,cur:1,need:1},
 {id:'t4',ic:'calendar-check',t:'Check in for 7 days',d:'Daily check-in streak.',ep:300,cur:4,need:7}
];
function vRewards(){
  const tab=U('rewTab','overview');
  let body='';
  if(tab==='overview'){
    const vp=vipProg();
    body=`<div class="stack"><div class="grid s-8-4">
    ${card('Daily check-in',`<div class="streak" aria-label="Check-in streak">${CHECKIN.map((v,i)=>{const done=i<S.streak;const today=i===S.streak&&!S.checkedIn;return `<div class="day ${done?'done':''} ${today?'today':''} ${i===6?'big':''}"><span>Day ${i+1}</span>${done?I('circle-check'):I(i===6?'gift':'bolt')}<b class="num">+${v}</b></div>`}).join('')}</div><div class="row-b wrap" style="margin-top:14px"><span class="sm muted">${S.checkedIn?'You have checked in today. Come back tomorrow for +'+CHECKIN[Math.min(S.streak,6)]+' EP.':`Check in today to earn <b class="num" style="color:var(--ink)">+${CHECKIN[Math.min(S.streak,6)]} EP</b>.`}</span>${btn(S.checkedIn?'Checked in':'Check in',{act:'checkin',dis:S.checkedIn,i:S.checkedIn?'check':'calendar-check'})}</div>`)}
    <section class="card"><div class="card-b col" style="gap:12px"><div class="row-b"><span class="t-cap">Energy Points</span>${btn('Details',{v:'ghost',size:'sm',go:'energy'})}</div><div class="ep-big"><span class="tx-ic out" style="width:48px;height:48px;font-size:20px;border-radius:50%">${I('bolt')}</span><div><div class="t-big num">${num(S.ep)}</div><div class="xs muted">${money(S.ep/1000)} wallet value</div></div></div>${btn('Redeem to wallet',{v:'sec',full:true,act:'redeemOpen',i:'right-left'})}</div></section></div>
    <div class="grid cols-2">
      <a class="gcard" href="#egg" data-go="egg"><div class="gc-art"><img src="${IMG.eggCard}" alt="" loading="lazy"><span class="gc-tag">${S.eggChances} chances left</span></div><div class="gc-b"><div><h3 class="t-h2">Golden Egg Smashing</h3><p class="sm muted">Three strikes crack the egg. Prizes range from Energy Points to small wallet bonuses.</p></div><span class="btn sm">Play now</span></div></a>
      <a class="gcard" href="#coinrain" data-go="coinrain"><div class="gc-art"><img src="${IMG.rainCard}" alt="" loading="lazy"><span class="gc-tag">Tonight 20:00 · ${S.rainPasses} passes</span></div><div class="gc-b"><div><h3 class="t-h2">Gold Coin Rain</h3><p class="sm muted">Tap falling coins for 20 seconds. Larger coins are worth more points.</p></div><span class="btn sm">Join event</span></div></a></div>
    <div class="grid s-8-4">${card('Tasks',`<div class="list" style="margin:-18px">${TASKS.map(t=>{const cl=U('task_'+t.id,false);const done=t.cur>=t.need;return `<div class="list-i task"><span class="grow tk-t"><b class="sm" style="display:block">${t.t}</b><span class="xs muted">${t.d}</span></span><span class="tk-a"><span class="chip gold">+${t.ep} EP</span>${cl?chip('Claimed','ok','check'):done?btn('Claim',{size:'sm',act:'claimTask',d:{id:t.id}}):`<span class="xs muted num" style="min-width:48px;text-align:right">${t.cur}/${t.need}</span>`}</span></div>`}).join('')}</div>`)}
    <section class="card"><div class="card-b col" style="gap:12px"><div class="row-b"><div class="row"><span class="medal m2" style="width:40px;height:40px;font-size:16px">${I('crown')}</span><div><div class="t-h3">VIP 2 · Silver</div><div class="xs muted">Next: ${vp.nx.name}</div></div></div><b class="num">${Math.round(vp.pct)}%</b></div>${prog(vp.pct,'gold')}${btn('Membership levels',{v:'sec',full:true,go:'vip'})}</div></section></div></div>`;
  }else{
    const f=U('rewF','all');const rows=REW_LOG.slice().sort((a,b)=>b.date-a.date).filter(r=>f==='all'||r.kind===f);
    body=`<div class="cat-row" role="group" aria-label="Reward type" style="margin-bottom:14px">${['all','Golden Egg','Gold Coin Rain','Task','VIP'].map(c=>`<button class="filter-chip" data-act="setf" data-k="rewF" data-v="${c}" aria-pressed="${f===c}" data-rerender="1">${c==='all'?'All rewards':c}</button>`).join('')}</div><section class="card">${rows.length?`<div class="tbl-w"><table class="tbl rt"><thead><tr><th>Reward</th><th>Type</th><th>Date</th><th class="r">Value</th></tr></thead><tbody>${rows.map(r=>`<tr><td class="c-main"><div class="cell-main"><span class="tx-ic out">${I(r.kind==='Golden Egg'?'egg':r.kind==='Gold Coin Rain'?'coins':r.kind==='VIP'?'crown':'circle-check')}</span><div class="t"><b>${r.title}</b><small class="mono">${r.id}</small></div></div></td><td data-l="Type" class="hide-m">${r.kind}</td><td data-l="Date" class="c-x">${fDT(r.date)}</td><td class="r c-amt num pos">${r.val}</td></tr>`).join('')}</tbody></table></div>`:empty('gift','No rewards yet','Play Golden Egg or Gold Coin Rain to earn rewards.')}</section>`;
  }
  return `${pageHead('Rewards Centre','Earn Energy Points, play prize games and track your membership.')}${tabs('rewTab',[{v:'overview',l:'Overview',i:'gift'},{v:'history',l:'Reward history',i:'clock-rotate-left'}],tab)}${body}`;
}
function vEnergy(){
  const f=U('epF','all');
  let bal=S.ep;const log=EP_LOG.slice().sort((a,b)=>b.date-a.date).map(l=>{const r={...l,bal};bal-=l.d;return r});
  const asc=log.slice().reverse();
  const ch=chartBox('epTrend',{labels:asc.map(l=>fS(l.date)),series:[{name:'Energy Points balance',values:asc.map(l=>l.bal)}],fmt:v=>num(v)+' EP',ycur:false,aria:'Energy Points balance over recent activity.',h:240,xl:'Date'});
  const rows=log.filter(l=>f==='all'||(f==='earn'?l.d>0:l.d<0));
  const earn=EP_LOG.filter(l=>l.d>0).reduce((s,l)=>s+l.d,0),spent=-EP_LOG.filter(l=>l.d<0).reduce((s,l)=>s+l.d,0);
  return `${pageHead('Energy Points','Points unlock game chances, count toward VIP and redeem for wallet credit.',btn('Redeem to wallet',{i:'right-left',act:'redeemOpen'}))}
  <div class="stack"><div class="grid cols-3 keep"><div class="card stat"><div class="t-cap">Balance</div><div class="v num">${num(S.ep)} EP</div><div class="xs muted">${money(S.ep/1000)} value</div></div><div class="card stat"><div class="t-cap">Earned, 30 days</div><div class="v num pos">+${num(earn)}</div></div><div class="card stat"><div class="t-cap">Spent, 30 days</div><div class="v num">${num(spent)}</div></div></div>
  <div class="grid s-8-4" style="align-items:start">${card('Balance history',ch,{act:viewSeg('epTrend')})}<div class="stack">${card('Use your points',`<div class="list" style="margin:-8px -18px"><div class="list-i"><span class="tx-ic out">${I('egg')}</span><span class="grow sm"><b>Extra Golden Egg chance</b><span class="muted" style="display:block">500 EP</span></span>${btn('Buy',{size:'sm',v:'sec',act:'buyChance',d:{k:'egg'}})}</div><div class="list-i"><span class="tx-ic out">${I('ticket')}</span><span class="grow sm"><b>Gold Coin Rain pass</b><span class="muted" style="display:block">300 EP</span></span>${btn('Buy',{size:'sm',v:'sec',act:'buyChance',d:{k:'rain'}})}</div><div class="list-i"><span class="tx-ic out">${I('wallet')}</span><span class="grow sm"><b>Wallet credit</b><span class="muted" style="display:block">1,000 EP = $1.00</span></span>${btn('Redeem',{size:'sm',v:'sec',act:'redeemOpen'})}</div></div>`)}</div></div>
  <div><div class="row-b wrap" style="margin-bottom:12px"><h2 class="t-h2">History</h2>${seg('epF',[{v:'all',l:'All'},{v:'earn',l:'Earned'},{v:'spend',l:'Spent'}],f,'Filter')}</div><section class="card">${rows.length?`<div class="tbl-w"><table class="tbl rt"><thead><tr><th>Activity</th><th>Date</th><th class="r">Points</th><th class="r">Balance</th></tr></thead><tbody>${rows.map(l=>`<tr><td class="c-main"><div class="cell-main"><div class="t"><b>${l.title}</b><small class="mono">${l.id}</small></div></div></td><td data-l="Date" class="c-x">${fDT(l.date)}</td><td class="r c-amt num ${l.d>0?'pos':''}">${l.d>0?'+':''}${num(l.d)} EP</td><td class="r num c-x" data-l="Balance">${num(l.bal)} EP</td></tr>`).join('')}</tbody></table></div>`:empty('bolt','No activity','Nothing matches this filter.')}</section></div></div>`;
}
function vVip(){
  const cur=VIP[vipLevel()-1],vp=vipProg(),nx=vp.nx;
  const row=(l,f)=>`<tr><td><b>${l}</b></td>${VIP.map(v=>`<td class="${v.n===vipLevel()?'cur-col':''}">${f(v)}</td>`).join('')}</tr>`;
  return `${pageHead('VIP Membership','Higher levels unlock yield bonuses, lower fees and more chances.',btn('Boost holdings',{i:'cubes',go:'products'}))}
  <div class="stack"><section class="vip-hero"><div class="row-b wrap" style="gap:20px;align-items:flex-start"><div class="row" style="gap:16px"><span class="medal m${cur.n}" style="width:64px;height:64px;font-size:26px">${I('crown')}</span><div><div class="t-cap" style="color:var(--hero-ink-2)">Current level</div><div class="t-big">VIP ${cur.n} · ${cur.name}</div><div class="sm" style="color:var(--hero-ink-2)">Member since ${fD(USER.joined)}</div></div></div><div style="min-width:min(100%,320px);flex:1;max-width:440px"><div class="row-b sm" style="margin-bottom:8px"><span>Progress to VIP ${nx.n} ${nx.name}</span><b class="num">${Math.round(vp.pct)}%</b></div><div class="prog" style="height:10px"><i style="width:${vp.pct}%"></i></div><div class="xs" style="margin-top:8px;color:var(--hero-ink-2)">${vp.items.filter(i=>i.p<1).map(i=>`${i.k}: ${i.f(i.need-i.cur)} more`).join(' · ')||'All requirements met'}</div></div></div></section>
  <div class="grid cols-3">${vp.items.map(i=>`<div class="card stat"><div class="row-b"><span class="t-cap">${i.k}</span>${i.p>=1?chip('Met','ok','check'):''}</div><div class="v num">${i.f(i.cur)}</div><div class="xs muted">of ${i.f(i.need)} needed for ${nx.name}</div>${prog(i.p*100,i.p>=1?'':'gold')}</div>`).join('')}</div>
  <section><div class="row-b wrap" style="margin-bottom:12px"><h2 class="t-h2">Membership levels</h2><span class="sm muted">Level is reviewed daily at 00:05</span></div><div class="vip-row">${VIP.map(v=>`<div class="vip-card ${v.n===vipLevel()?'cur':v.n>vipLevel()?'lock':''}"><div class="row-b"><span class="medal m${v.n}">${I(v.n>vipLevel()?'lock':'crown')}</span>${v.n===vipLevel()?chip('Current','gold','star'):v.n<vipLevel()?chip('Unlocked','ok','check'):chip('Locked')}</div><div><div class="t-cap">VIP ${v.n}</div><h3 class="t-h2">${v.name}</h3></div><ul class="stack" style="gap:8px">${v.perk.map(p=>`<li class="row sm" style="align-items:flex-start;gap:8px">${I('check','pos')}<span>${p}</span></li>`).join('')}</ul>${v.n>vipLevel()?`<div class="xs muted" style="border-top:1px solid var(--line);padding-top:10px">Requires ${money(v.hold,{dec:0})} holdings, ${v.team} direct members, ${num(v.ep)} EP</div>`:''}</div>`).join('')}</div></section>
  ${card('Compare levels',`<div class="tbl-w"><table class="tbl" style="min-width:640px"><thead><tr><th>Benefit</th>${VIP.map(v=>`<th>${v.name}</th>`).join('')}</tr></thead><tbody>${row('Return bonus (p.a.)',v=>v.bonus?'+'+v.bonus.toFixed(2)+'%':'None')}${row('Egg chances per week',v=>v.chances)}${row('Withdrawal fee',v=>pct(v.fee))}${row('Active holdings',v=>money(v.hold,{dec:0}))}${row('Direct members',v=>v.team)}${row('Energy Points',v=>num(v.ep))}</tbody></table></div>`,{flush:true})}
  ${card('Next steps to Gold',`<div class="stack" style="gap:10px">${vp.items.map(i=>`<div class="row-b wrap"><span class="row">${I(i.p>=1?'circle-check':'circle',i.p>=1?'pos':'muted')}<span class="sm"><b>${i.k}</b> · ${i.f(i.cur)} of ${i.f(i.need)}</span></span>${i.p<1?btn(i.k==='Active holdings'?'Buy products':'Invite members',{v:'sec',size:'sm',go:i.k==='Active holdings'?'products':'team',...(i.k==='Direct members'?{act:'toInvite'}:{})}):chip('Done','ok')}</div>`).join('')}</div>`)}</div>`;
}
