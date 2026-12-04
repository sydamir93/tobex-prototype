'use strict';
/* =====================================================================
   TOBEX Commodities - prototype. All data is illustrative.
   ===================================================================== */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const I=(n,c='')=>`<svg class="ico${c?' '+c:''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[n]||ICONS.circle}</svg>`;
const IB=n=>`<i class="fa-brands fa-${n} ico" aria-hidden="true"></i>`;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const rnd=mulberry32(20261204);
const pick=a=>a[Math.floor(rnd()*a.length)];
const r2=n=>Math.round(n*100)/100;
/* ---------- formatting ---------- */
const NOW=new Date(2026,11,4,9,41,0);
const TODAY=new Date(2026,11,4);
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAYN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const p2=n=>String(n).padStart(2,'0');
const addDays=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,d.getHours(),d.getMinutes());
const fD=d=>`${p2(d.getDate())} ${MON[d.getMonth()]} ${d.getFullYear()}`;
const fS=d=>`${p2(d.getDate())} ${MON[d.getMonth()]}`;
const fT=d=>{if(S.set.h12){const h=d.getHours();return `${h%12||12}:${p2(d.getMinutes())} ${h<12?'AM':'PM'}`}return `${p2(d.getHours())}:${p2(d.getMinutes())}`};
const fDT=d=>`${fD(d)}, ${fT(d)}`;
const money=(n,o={})=>{const a=Math.abs(n).toLocaleString('en-US',{minimumFractionDigits:o.dec??2,maximumFractionDigits:o.dec??2});return (n<0?'-':o.sign&&n>0?'+':'')+'$'+a};
const num=n=>Math.round(n).toLocaleString('en-US');
const pct=(n,d=1)=>n.toFixed(d)+'%';
const daysBetween=(a,b)=>Math.round((new Date(b.getFullYear(),b.getMonth(),b.getDate())-new Date(a.getFullYear(),a.getMonth(),a.getDate()))/864e5);
const initials=n=>n.split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();
/* ---------- data ---------- */
const USER={name:'Daniel Tan Wei Ming',first:'Daniel',email:'daniel.tan@example.com',phone:'+60 12-448 2093',id:'TBK-204815',joined:new Date(2026,2,18),country:'Malaysia',dob:'14 Aug 1989',gender:'Male',city:'Kuala Lumpur',ref:'DTAN-8K2R',kyc:'Verified'};
const CATS=['Precious Metals','Energy','Agriculture','Base Metals'];
const CATK={'Precious Metals':'precious','Energy':'energy','Agriculture':'agri','Base Metals':'base'};
const PRODUCTS=[
 {id:'p1',name:'Gold Spot Series A',cat:'Precious Metals',icon:'coins',price:500,rate:4.2,days:45,slots:312,total:1000,vip:1,tag:'Popular',risk:'Low',unit:'0.12 oz allocated gold (fractional)',origin:'Perth Mint, AU',grade:'99.99% fine',desc:'Exposure to physically allocated gold held in an insured vault. Returns accrue daily and principal returns at maturity.'},
 {id:'p2',name:'Silver Reserve 60',cat:'Precious Metals',icon:'medal',price:250,rate:3.8,days:60,slots:540,total:1200,vip:1,tag:'',risk:'Low',unit:'5 oz allocated silver (fractional)',origin:'Royal Canadian Mint',grade:'99.95% fine',desc:'Allocated silver bullion with a 60-day term, suited to smaller starting positions with steady distributions.'},
 {id:'p3',name:'Platinum Vault 90',cat:'Precious Metals',icon:'gem',price:2000,rate:5.6,days:90,slots:38,total:200,vip:3,tag:'Limited',risk:'Moderate',unit:'1 oz platinum allocation',origin:'Johnson Matthey, UK',grade:'99.95% pure',desc:'A long-term platinum position for Gold members and above. A higher indicative return in exchange for a 90-day lock-in.'},
 {id:'p4',name:'Brent Crude Cycle',cat:'Energy',icon:'oil-well',price:800,rate:6.8,days:30,slots:150,total:600,vip:1,tag:'',risk:'Moderate',unit:'10 bbl Brent forward exposure',origin:'North Sea, Brent blend',grade:'API 38',desc:'A 30-day cycle linked to Brent crude forward contracts. Price movement can affect the next cycle rate.'},
 {id:'p5',name:'LNG Spot Series',cat:'Energy',icon:'fire-flame-curved',price:1200,rate:7.2,days:30,slots:0,total:400,vip:2,tag:'',risk:'Moderate',unit:'100 MMBtu LNG exposure',origin:'Bintulu, Sarawak',grade:'Spot cargo',desc:'Liquefied natural gas cargo tranche. This series is fully subscribed and reopens with the next cycle.'},
 {id:'p6',name:'Crude Palm Oil Forward',cat:'Agriculture',icon:'droplet',price:300,rate:5.4,days:50,slots:720,total:2000,vip:1,tag:'New',risk:'Low',unit:'0.3 MT CPO forward exposure',origin:'Port Klang, Malaysia',grade:'RBD grade, MPOB certified',desc:'Forward position on Malaysian crude palm oil, with delivery documents held by the custodian until maturity.'},
 {id:'p7',name:'Natural Rubber SMR 20',cat:'Agriculture',icon:'tree',price:150,rate:4.6,days:40,slots:1100,total:3000,vip:1,tag:'',risk:'Low',unit:'80 kg SMR 20 allocation',origin:'Johor, Malaysia',grade:'SMR 20',desc:'Standard Malaysian Rubber lot held in a licensed warehouse. A low entry price and a short 40-day term.'},
 {id:'p8',name:'Arabica Coffee Harvest',cat:'Agriculture',icon:'mug-hot',price:200,rate:6.2,days:35,slots:460,total:1500,vip:1,tag:'',risk:'Moderate',unit:'55 lb arabica allocation',origin:'Minas Gerais, Brazil',grade:'Grade 2, screen 16',desc:'Seasonal arabica lot tied to the current harvest. Subject to weather and freight timing.'},
 {id:'p9',name:'LME Copper Grade A',cat:'Base Metals',icon:'industry',price:600,rate:5.3,days:45,slots:205,total:800,vip:1,tag:'',risk:'Moderate',unit:'60 kg copper cathode allocation',origin:'LME-registered warehouse',grade:'Grade A, 99.99% Cu',desc:'Copper cathode lot referenced to LME warehouse warrants. Industrial demand drives the reference price.'},
 {id:'p10',name:'Tin Ingot 99.9',cat:'Base Metals',icon:'layer-group',price:400,rate:5.0,days:60,slots:12,total:300,vip:2,tag:'Limited',risk:'Moderate',unit:'11 kg tin ingot allocation',origin:'Kuala Lumpur Tin Market',grade:'99.9% Sn',desc:'Tin ingots from the Malaysian smelting sector. Only a few allocations remain in the current series.'}
];
const PM=Object.fromEntries(PRODUCTS.map(p=>[p.id,p]));
const dailyOf=(pid,qty)=>PM[pid].price*qty*PM[pid].rate/100/365;
const termReturn=p=>p.rate*p.days/365;
const RISKS=p=>[['Capital at risk','The value of the commodity can fall as well as rise. You may get back less than you put in.'],['Returns are not guaranteed','The indicative return is a target for this cycle. It can be lower, or zero, and can change between cycles.'],['Locked for the term',`Your money is committed for ${p.days} days and cannot be withdrawn early.`],[p.cat==='Agriculture'?'Harvest and freight':p.cat==='Energy'?'Price volatility':'Market and custody','Weather, freight, supply shocks, exchange rates and custodian performance can all affect returns.'],['Referral and game rewards','Referral commissions and prize games are promotional. They are not part of a product’s return and should not be a reason to invest.']];
const riskNote=()=>`<p class="xs muted risk-note">${I('triangle-exclamation')}Capital at risk. Indicative returns are not guaranteed, and past performance is not a guide to future results.</p>`;
const endOf=o=>addDays(o.start,PM[o.pid].days);
let OWNED=[
 {id:'ORD-100482',pid:'p1',qty:2,start:new Date(2026,10,6,10,12),status:'Active'},
 {id:'ORD-100496',pid:'p4',qty:1,start:new Date(2026,10,10,15,48),status:'Active'},
 {id:'ORD-100517',pid:'p9',qty:1,start:new Date(2026,10,18,11,3),status:'Active'},
 {id:'ORD-100559',pid:'p6',qty:3,start:new Date(2026,10,25,11,30),status:'Active'},
 {id:'ORD-099915',pid:'p1',qty:1,start:new Date(2026,9,2,9,20),status:'Matured'},
 {id:'ORD-099240',pid:'p8',qty:1,start:new Date(2026,9,1,14,5),status:'Matured'},
 {id:'ORD-098977',pid:'p7',qty:4,start:new Date(2026,8,14,16,40),status:'Matured'},
 {id:'ORD-098731',pid:'p2',qty:2,start:new Date(2026,8,3,10,2),status:'Matured'},
 {id:'ORD-100003',pid:'p10',qty:1,start:new Date(2026,9,20,13,26),status:'Cancelled'}
];
const MEMBERS=(()=>{
  const L=[
   ['Aisha Karim',1,null,'2026-03-29',1,'A',1840],['Marcus Lee',1,null,'2026-04-12',1,'A',2310],['Priya Nair',1,null,'2026-05-03',1,'A',960],['Hafiz Rahman',1,null,'2026-05-21',1,'A',1450],['Chloe Ong',1,null,'2026-07-08',1,'A',700],['Jonathan Pillai',1,null,'2026-09-17',0,'I',300],
   ['Nurul Huda',2,0,'2026-05-14',1,'A',1200],['Brandon Teo',2,0,'2026-06-02',1,'A',880],['Siti Aminah',2,1,'2026-06-19',1,'A',1050],['Kevin Lim',2,1,'2026-07-25',1,'A',420],['Arun Kumar',2,2,'2026-08-11',1,'A',640],['Farah Zain',2,3,'2026-08-30',0,'I',250],['Mei Ling Chong',2,4,'2026-09-22',1,'A',500],['Ryan Gomez',2,5,'2026-10-14',0,'A',350],
   ['Zara Lim',3,6,'2026-07-02',1,'A',400],['Faizal Omar',3,6,'2026-08-19',0,'I',150],['Evelyn Tan',3,7,'2026-09-05',1,'A',600],['Amir Shah',3,8,'2026-10-09',1,'A',300],['Grace Wong',3,9,'2026-10-27',0,'A',200],['Dev Patel',3,10,'2026-11-16',1,'A',250]
  ];
  return L.map((r,i)=>{const [y,m,d]=r[3].split('-').map(Number);return {id:'TBK-'+(310440+i*37),idx:i,name:r[0],lvl:r[1],parent:r[2],joined:new Date(y,m-1,d),vip:r[4]?2:1,active:r[5]==='A',hold:r[6],phone:'+60 1'+(1+i%9)+'-'+(200+i*13)+' '+(1000+i*271).toString().slice(0,4),email:r[0].toLowerCase().replace(/[^a-z]+/g,'.')+'@example.com'}});
})();
const RATE={1:1,2:0.5,3:0.25};
/* commission events (referral commission on a downline purchase) */
const COMM=[];
(function(){
  let n=70120;
  for(let i=89;i>=0;i--){
    const d=addDays(TODAY,-i);
    const cnt=rnd()<.5?1:rnd()<.3?2:0;
    for(let k=0;k<cnt;k++){
      const el=MEMBERS.filter(m=>m.joined<d&&(m.active||rnd()<.3));
      if(!el.length)continue;
      const m=pick(el);const pr=pick(PRODUCTS.filter(p=>p.price<=900));
      const when=new Date(d.getFullYear(),d.getMonth(),d.getDate(),8+Math.floor(rnd()*13),Math.floor(rnd()*60));
      if(when>NOW)continue;
      COMM.push({id:'CM'+(n++),date:when,m:m.idx,lvl:m.lvl,pid:pr.id,base:pr.price,rate:RATE[m.lvl],amt:r2(pr.price*RATE[m.lvl]/100)});
    }
  }
  COMM.sort((a,b)=>b.date-a.date);
})();
/* earnings series (90 days) */
const EARN=(()=>{
  const out=[];
  const bonusPool=[0.5,1,1.5,2.5,0.75];
  for(let i=89;i>=0;i--){
    const d=addDays(TODAY,-i);
    let y=0;
    OWNED.forEach(o=>{if(o.status==='Cancelled')return;const e=endOf(o);if(o.start<=addDays(d,0)&&d<addDays(e,0)&&daysBetween(o.start,d)>=1)y+=dailyOf(o.pid,o.qty)});
    const dc=COMM.filter(c=>daysBetween(c.date,d)===0);
    const direct=dc.filter(c=>c.lvl===1).reduce((s,c)=>s+c.amt,0);
    const team=dc.filter(c=>c.lvl>1).reduce((s,c)=>s+c.amt,0);
    const bonus=rnd()<.13?pick(bonusPool):0;
    out.push({date:d,yield:r2(y),direct:r2(direct),team:r2(team),bonus,total:r2(y+direct+team+bonus)});
  }
  return out;
})();
const PRE_MONTHS=[['Mar',6.2],['Apr',13.8],['May',22.5],['Jun',31.4],['Jul',38.9],['Aug',44.6]];
const EARN_PRE=PRE_MONTHS.reduce((s,m)=>s+m[1],0);
const sumE=(arr,k='total')=>r2(arr.reduce((s,e)=>s+e[k],0));
const lastE=n=>EARN.slice(-n);
const EARN_ALL=()=>r2(EARN_PRE+sumE(EARN));
/* wallet ledger */
const TXT={recharge:{l:'Recharge',i:'circle-arrow-down',t:'in'},withdrawal:{l:'Withdrawal',i:'circle-arrow-up',t:'out'},purchase:{l:'Purchase',i:'cart-shopping',t:'out'},yield:{l:'Product yield',i:'chart-line',t:'in'},commission:{l:'Commission',i:'users',t:'in'},reward:{l:'Reward',i:'gift',t:'in'},refund:{l:'Principal return',i:'rotate-left',t:'in'}};
let TXN=48211000;
const TX=[];
const tx=(o)=>{TX.push(Object.assign({id:'TX'+(TXN--),status:'completed',fee:0},o))};
(function(){
  const dt=(m,d,h,mi)=>new Date(2026,m,d,h,mi);
  tx({type:'withdrawal',title:'Withdrawal to Maybank •••• 4821',amount:-500,status:'pending',date:dt(11,3,14,20),method:'Bank transfer',fee:7.5,ref:'WD-883412'});
  tx({type:'recharge',title:'Recharge via Bank QR Transfer',amount:1000,date:dt(11,2,10,5),method:'Bank QR Transfer',ref:'RC-771920'});
  tx({type:'reward',title:'Golden Egg Smashing reward',amount:2.5,date:dt(10,30,18,44),method:'Rewards',ref:'GE-2291'});
  tx({type:'recharge',title:'Recharge via Visa •••• 0094',amount:300,status:'failed',date:dt(10,28,9,12),method:'Visa / Mastercard',ref:'RC-770611',note:'The card issuer declined the payment. No funds were taken.'});
  tx({type:'purchase',title:'Purchase · Crude Palm Oil Forward ×3',amount:-900,date:dt(10,25,11,30),method:'Wallet',ref:'ORD-100559'});
  tx({type:'withdrawal',title:'Withdrawal to Maybank •••• 4821',amount:-250,date:dt(10,22,16,2),method:'Bank transfer',fee:3.75,ref:'WD-880104'});
  tx({type:'purchase',title:'Purchase · LME Copper Grade A',amount:-600,date:dt(10,18,11,3),method:'Wallet',ref:'ORD-100517'});
  tx({type:'recharge',title:'Recharge via USDT (TRC-20)',amount:600,date:dt(10,15,13,40),method:'USDT (TRC-20)',ref:'RC-768802'});
  tx({type:'purchase',title:'Purchase · Brent Crude Cycle',amount:-800,date:dt(10,10,15,48),method:'Wallet',ref:'ORD-100496'});
  tx({type:'recharge',title:'Recharge via Bank QR Transfer',amount:1200,date:dt(10,9,9,30),method:'Bank QR Transfer',ref:'RC-767115'});
  tx({type:'purchase',title:'Purchase · Gold Spot Series A ×2',amount:-1000,date:dt(10,6,10,12),method:'Wallet',ref:'ORD-100482'});
  tx({type:'refund',title:'Principal returned · Arabica Coffee Harvest',amount:200,date:dt(10,5,0,5),method:'Maturity',ref:'ORD-099240'});
  tx({type:'refund',title:'Principal returned · Silver Reserve 60 ×2',amount:500,date:dt(10,2,0,5),method:'Maturity',ref:'ORD-098731'});
  for(let i=0;i<=40;i++){
    const e=EARN[EARN.length-1-i];if(!e||e.yield<=0)continue;
    tx({type:'yield',title:'Daily yield payout',amount:e.yield,date:new Date(e.date.getFullYear(),e.date.getMonth(),e.date.getDate(),0,5),method:'Products',ref:'YD-'+fS(e.date).replace(' ','')});
  }
  COMM.filter(c=>daysBetween(c.date,TODAY)<=40).forEach(c=>tx({type:'commission',title:`Referral commission · ${MEMBERS[c.m].name} (L${c.lvl})`,amount:c.amt,date:c.date,method:'Team',ref:c.id}));
  TX.sort((a,b)=>b.date-a.date);
})();
const NOTIFS=[
 {id:1,t:'red',ic:'triangle-exclamation',title:'New sign-in from Chrome on Windows',txt:'A sign-in to your account was detected from Johor Bahru, Malaysia. If this was not you, change your password now.',date:new Date(2026,11,4,8,12),read:false,cat:'Security'},
 {id:2,t:'ok',ic:'circle-check',title:'Recharge of $1,000.00 confirmed',txt:'Your Bank QR Transfer has been credited to your wallet.',date:new Date(2026,11,2,10,6),read:false,cat:'Wallet'},
 {id:3,t:'info',ic:'hourglass-half',title:'Withdrawal under review',txt:'$500.00 to Maybank •••• 4821 is being processed. This usually takes up to 24 hours.',date:new Date(2026,11,3,14,21),read:false,cat:'Wallet'},
 {id:4,t:'gold',ic:'gift',title:'Gold Coin Rain starts tonight at 20:00',txt:'Join the event to collect Energy Points. You have 2 event passes.',date:new Date(2026,11,3,9,0),read:false,cat:'Rewards'},
 {id:5,t:'ok',ic:'users',title:'Dev Patel joined your team',txt:'A new Level 3 member registered with your referral code.',date:new Date(2026,10,16,19,40),read:true,cat:'Team'},
 {id:6,t:'info',ic:'box-open',title:'Brent Crude Cycle matures on 10 Dec',txt:'Principal and the final daily yield will be credited to your wallet at 00:05.',date:new Date(2026,11,1,8,0),read:true,cat:'Products'},
 {id:7,t:'gold',ic:'crown',title:'You are 66% of the way to VIP 3 Gold',txt:'Add $1,700 in active holdings and 4 direct members to unlock Gold benefits.',date:new Date(2026,10,29,9,30),read:true,cat:'Rewards'},
 {id:8,t:'info',ic:'circle-info',title:'Scheduled maintenance on 8 Dec, 02:00 to 03:00',txt:'Wallet actions will be unavailable for up to one hour.',date:new Date(2026,10,28,12,0),read:true,cat:'System'},
 {id:9,t:'red',ic:'circle-xmark',title:'Recharge of $300.00 failed',txt:'The card issuer declined the payment. No funds were taken.',date:new Date(2026,10,28,9,13),read:true,cat:'Wallet'},
 {id:10,t:'ok',ic:'shield-halved',title:'Identity verification approved',txt:'Your account now has full withdrawal limits.',date:new Date(2026,9,2,11,0),read:true,cat:'Security'}
];
let BANKS=[
 {id:'b1',kind:'bank',name:'Maybank',holder:'DANIEL TAN WEI MING',no:'•••• 4821',def:true},
 {id:'b2',kind:'bank',name:'CIMB Bank',holder:'DANIEL TAN WEI MING',no:'•••• 7730',def:false},
 {id:'b3',kind:'usdt',name:'USDT (TRC-20)',holder:'Personal wallet',no:'TQ9k…7mPx',def:false}
];
const VIP=[
 {n:1,name:'Copper',hold:0,team:0,ep:0,bonus:0,fee:2,chances:1,perk:['Access to all standard products','1 Golden Egg chance per week','Standard withdrawals within 48 hours']},
 {n:2,name:'Silver',hold:1000,team:3,ep:2000,bonus:0.1,fee:1.5,chances:2,perk:['+0.10% p.a. return bonus','2 Golden Egg chances per week','Withdrawals within 24 hours','Access to Silver series products']},
 {n:3,name:'Gold',hold:5000,team:10,ep:10000,bonus:0.2,fee:1,chances:4,perk:['+0.20% p.a. return bonus','4 Golden Egg chances per week','Withdrawal fee reduced to 1%','Platinum Vault access']},
 {n:4,name:'Platinum',hold:15000,team:30,ep:25000,bonus:0.35,fee:0.5,chances:6,perk:['+0.35% p.a. return bonus','6 Golden Egg chances per week','Withdrawal fee reduced to 0.5%','Priority support line']},
 {n:5,name:'Palladium',hold:50000,team:100,ep:60000,bonus:0.5,fee:0,chances:10,perk:['+0.50% p.a. return bonus','10 Golden Egg chances per week','Zero withdrawal fee','Dedicated account manager']}
];
const FAQ=[
 ['How are returns calculated?','Each product shows an indicative annual return. It accrues daily (price × annual rate ÷ 365), is credited to your wallet at 00:05 and appears under Transactions as Product yield. Indicative returns are not guaranteed and can change between cycles.'],
 ['Can I lose money?','Yes. Commodity prices move, and the value of a product can fall as well as rise. Past or indicative returns do not guarantee future results. Only invest money you can afford to set aside for the full term, and read the risk disclosure on each product.'],
 ['When do I get my principal back?','Principal is returned to your wallet on the maturity date shown in My Products, together with the final accrued return. You can track every contract in My Products.'],
 ['How long do withdrawals take?','Standard withdrawals reach your bank within 48 hours. Silver members receive funds within 24 hours. USDT withdrawals usually arrive within 30 minutes of approval.'],
 ['What are the withdrawal limits and fees?','The minimum withdrawal is $50.00 and the daily maximum is $10,000.00. The fee depends on your VIP level, from 2% for Copper to 0% for Palladium.'],
 ['How do referral commissions work?','You earn a commission when a member of your team buys a product: 1% for Level 1, 0.5% for Level 2 and 0.25% for Level 3. Commission is credited as soon as their purchase is confirmed.'],
 ['What are Energy Points used for?','Energy Points unlock extra Golden Egg chances and Gold Coin Rain passes, and count toward VIP progression. You can also redeem 1,000 points for $1.00 wallet credit.'],
 ['I sent a recharge but my balance has not changed.','Bank QR transfers normally confirm within a few minutes. If it has been longer than 30 minutes, open the transaction in Transactions and choose Report an issue, or contact support with the reference number.'],
 ['How do I change my transaction PIN?','Open Profile, then Security, and choose Change PIN. You will be asked for your current PIN and a verification code.']
];
const EP_LOG=[
 {id:'EP-9041',title:'Daily check-in · Day 4',d:50,date:new Date(2026,11,3,9,2)},
 {id:'EP-9040',title:'Recharge bonus · $1,000.00',d:100,date:new Date(2026,11,2,10,6)},
 {id:'EP-9039',title:'Golden Egg chance purchased',d:-500,date:new Date(2026,10,30,18,40)},
 {id:'EP-9038',title:'Gold Coin Rain · 38 coins',d:420,date:new Date(2026,10,29,20,6)},
 {id:'EP-9037',title:'Invite bonus · Dev Patel joined',d:200,date:new Date(2026,10,16,19,41)},
 {id:'EP-9036',title:'Product purchase · Crude Palm Oil Forward',d:90,date:new Date(2026,10,25,11,31)},
 {id:'EP-9035',title:'Redeemed to wallet credit',d:-2000,date:new Date(2026,10,20,15,10)},
 {id:'EP-9034',title:'Gold Coin Rain · 29 coins',d:310,date:new Date(2026,10,15,20,5)}
];
const REW_LOG=[
 {id:'RW-5521',kind:'Golden Egg',title:'Golden Egg Smashing',val:'+$2.50',date:new Date(2026,10,30,18,44)},
 {id:'RW-5520',kind:'Gold Coin Rain',title:'Gold Coin Rain · 38 coins',val:'+420 EP',date:new Date(2026,10,29,20,6)},
 {id:'RW-5519',kind:'Task',title:'Invite bonus',val:'+200 EP',date:new Date(2026,10,16,19,41)},
 {id:'RW-5518',kind:'Golden Egg',title:'Golden Egg Smashing',val:'+800 EP',date:new Date(2026,10,12,13,20)},
 {id:'RW-5517',kind:'Gold Coin Rain',title:'Gold Coin Rain · 29 coins',val:'+310 EP',date:new Date(2026,10,15,20,5)},
 {id:'RW-5516',kind:'VIP',title:'VIP 2 Silver upgrade bonus',val:'+$5.00',date:new Date(2026,9,2,11,0)}
];
/* ---------- state ---------- */
const S={
  auth:false,route:'login',loaded:new Set(),theme:'system',navCollapsed:false,hideBal:false,
  wallet:{avail:3248.6,frozen:500},ep:12480,eggChances:3,rainPasses:2,streak:4,checkedIn:false,
  set:{density:'comfortable',motion:false,h12:false,sidebar:'expanded'},
  prefs:{email:true,push:true,sms:false,wallet:true,team:true,promo:false,security:true},
  twofa:false,
  ui:{},flow:{}
};
S.notifs=NOTIFS;S.banks=BANKS;
const U=(k,d)=>(k in S.ui)?S.ui[k]:(S.ui[k]=d);
const unread=()=>S.notifs.filter(n=>!n.read).length;
const holdings=()=>OWNED.filter(o=>o.status==='Active').reduce((s,o)=>s+PM[o.pid].price*o.qty,0);
const dailyTotal=()=>OWNED.filter(o=>o.status==='Active').reduce((s,o)=>s+dailyOf(o.pid,o.qty),0);
const vipLevel=()=>2;
const teamL1=()=>MEMBERS.filter(m=>m.lvl===1).length;
/* ---------- primitives ---------- */
const btn=(label,o={})=>{
  const cls=['btn',o.v||'',o.size||'',o.full?'full':'',o.cls||''].filter(Boolean).join(' ');
  const attrs=Object.entries(o.d||{}).map(([k,v])=>`data-${k}="${esc(v)}"`).join(' ');
  const el=o.go?`data-go="${o.go}"`:'';
  return `<button type="${o.type||'button'}" class="${cls}" ${o.act?`data-act="${o.act}"`:''} ${el} ${attrs} ${o.id?`id="${o.id}"`:''} ${o.dis?'disabled':''} ${o.aria?`aria-label="${esc(o.aria)}"`:''}>${o.i?I(o.i):''}${label?`<span>${label}</span>`:''}${o.ir?I(o.ir):''}</button>`;
};
const chip=(t,tone='',ic='')=>`<span class="chip ${tone}">${ic?I(ic):''}${t}</span>`;
const stChip=s=>({completed:chip('Completed','ok','check'),pending:chip('Pending','gold','clock'),failed:chip('Failed','red','xmark'),Active:chip('Active','ok','circle'),Matured:chip('Matured','info','flag-checkered'),Cancelled:chip('Cancelled','','ban'),Inactive:chip('Inactive','','circle-pause')}[s]||chip(s));
const card=(title,body,o={})=>`<section class="card ${o.cls||''}">${title?`<header class="card-h"><div><h2 class="t-h2">${title}</h2>${o.sub?`<p class="muted sm">${o.sub}</p>`:''}</div>${o.act?`<div class="card-act">${o.act}</div>`:''}</header>`:''}<div class="card-b ${o.flush?'flush':''}">${body}</div></section>`;
const pageHead=(title,sub='',acts='')=>`<div class="page-h"><div><h1 class="t-h1">${title}</h1>${sub?`<p class="sm">${sub}</p>`:''}</div>${acts?`<div class="acts">${acts}</div>`:''}</div>`;
const seg=(k,items,active,label='')=>`<div class="seg" role="tablist" aria-label="${esc(label||k)}">${items.map(it=>`<button type="button" role="tab" aria-selected="${it.v===active}" data-act="seg" data-k="${k}" data-v="${it.v}">${it.i?I(it.i):''}${it.l||''}</button>`).join('')}</div>`;
const tabs=(k,items,active)=>`<div class="tabs" role="tablist">${items.map(it=>`<button type="button" role="tab" aria-selected="${it.v===active}" data-act="seg" data-k="${k}" data-v="${it.v}">${it.i?I(it.i):''}${it.l}${it.n!=null?` <span class="chip">${it.n}</span>`:''}</button>`).join('')}</div>`;
const prog=(p,cls='')=>`<div class="prog ${cls}" role="progressbar" aria-valuenow="${Math.round(p)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${clamp(p,0,100)}%"></i></div>`;
const kv=(a,b)=>`<div class="kv"><span>${a}</span><span>${b}</span></div>`;
const alertBox=(t,txt,ic,body='')=>`<div class="alert ${t}" role="${t==='err'?'alert':'status'}">${I(ic)}<div>${txt}${body}</div></div>`;
const empty=(ic,title,txt,action='')=>`<div class="empty"><div class="eico">${I(ic)}</div><h3 class="t-h3">${title}</h3><p class="sm">${txt}</p>${action}</div>`;
const avatar=(name,cls='')=>`<span class="avatar ${cls}" aria-hidden="true">${initials(name)}</span>`;
const region=(name,fn)=>{REG[name]=fn;return `<div data-region="${name}">${fn()}</div>`};
const REG={};
function refresh(name){const el=$(`[data-region="${name}"]`);if(el){el.innerHTML=REG[name]();mountCharts(el)}}
const signCls=a=>a>0?'pos':'';
const skeleton=(rows=4)=>`<div class="stack">${Array.from({length:rows},()=>`<div class="skel" style="height:${40+Math.floor(rnd()*40)}px"></div>`).join('')}</div>`;
function logoMark(sz=36){return `<img class="logo-mark" src="${IMG.mark}" width="${sz}" height="${sz}" alt="" aria-hidden="true">`}
function wordmark(o={}){return logoFull(o)}
function logoFull(o={}){const h=o.h||40;return `<img class="logo-full logo-l" src="${IMG.logo}" alt="TOBEX Commodities" height="${h}" style="height:${h}px;width:auto"><img class="logo-full logo-d" src="${IMG.logoDark}" alt="TOBEX Commodities" height="${h}" style="height:${h}px;width:auto">`}
function balancePanel(o={}){
  const mask=v=>S.hideBal?'••••••':v;const av=S.wallet.avail,fr=S.wallet.frozen,inv=holdings(),tot=av+fr+inv;
  const seg=[[av,'var(--c1)','Available'],[fr,'var(--c3)','Pending withdrawal'],[inv,'var(--c2)','In active products']];
  return `<section class="card bal-panel" aria-label="Account balance"><div class="card-b">
  <div class="row-b" style="align-items:flex-start"><div><div class="lab-s">Account value</div><div class="bal num">${mask(money(tot))}</div><div class="xs muted" style="margin-top:2px">Wallet ${mask(money(av+fr))} plus ${mask(money(inv,{dec:0}))} held in products</div></div><button class="icon-btn" data-act="hideBal" aria-label="${S.hideBal?'Show':'Hide'} balances" aria-pressed="${S.hideBal}">${I(S.hideBal?'eye-slash':'eye')}</button></div>
  <div class="comp" role="img" aria-label="${seg.map(x=>x[2]+' '+money(x[0])).join(', ')}">${seg.map(x=>`<span style="flex:${x[0]};background:${x[1]}"></span>`).join('')}</div>
  <dl class="comp-l">${seg.map(x=>`<div><dt><i class="sw" style="background:${x[1]}"></i>${x[2]}</dt><dd class="num">${mask(money(x[0]))}</dd></div>`).join('')}</dl>
  <div class="acts">${btn('Recharge',{i:'arrow-down',go:'recharge'})}${btn('Withdraw',{v:'sec',i:'arrow-up',go:'withdraw'})}${o.tx?btn('Statement',{v:'ghost',i:'file-lines',go:'transactions',cls:'hide-m'}):''}</div></div></section>`;
}
/* ---------- QR (illustrative pattern, not a real payment code) ---------- */
function qrSvg(seed){
  const n=29,g=mulberry32(seed),m=Array.from({length:n},()=>Array(n).fill(0)),res=Array.from({length:n},()=>Array(n).fill(0));
  const finder=(x,y)=>{for(let i=-1;i<8;i++)for(let j=-1;j<8;j++){const a=x+i,b=y+j;if(a<0||b<0||a>=n||b>=n)continue;res[a][b]=1;const on=(i>=0&&i<7&&j>=0&&j<7)&&(i===0||i===6||j===0||j===6||(i>=2&&i<=4&&j>=2&&j<=4));m[a][b]=on?1:0}};
  finder(0,0);finder(n-7,0);finder(0,n-7);
  for(let i=8;i<n-8;i++){m[i][6]=i%2?0:1;m[6][i]=i%2?0:1;res[i][6]=res[6][i]=1}
  for(let i=n-9;i<n-4;i++)for(let j=n-9;j<n-4;j++){res[i][j]=1;m[i][j]=(i===n-9||i===n-5||j===n-9||j===n-5||(i===n-7&&j===n-7))?1:0}
  let d='';for(let i=0;i<n;i++)for(let j=0;j<n;j++){const cx=Math.abs(i-14),cy=Math.abs(j-14);if(!res[i][j]){m[i][j]=g()<.48?1:0;if(cx<3&&cy<3)m[i][j]=0}if(m[i][j])d+=`M${i} ${j}h1v1h-1z`}
  return `<svg viewBox="-1 -1 ${n+2} ${n+2}" shape-rendering="crispEdges" role="img" aria-label="Sample QR code, not a real payment code"><path d="${d}" fill="#0B1A13"/></svg>`;
}
/* ---------- overlays ---------- */
let lastFocus=null,modalClose=null,drawerClose=null;
function focusables(root){return $$('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])',root).filter(e=>e.offsetParent!==null)}
function openModal(html,o={}){
  closeModal(true);lastFocus=document.activeElement;
  const el=document.createElement('div');el.className='ov';el.id='modalOv';
  el.innerHTML=`<div class="modal ${o.cls||''}" role="dialog" aria-modal="true" aria-labelledby="mTitle">${html}</div>`;
  el.addEventListener('mousedown',e=>{if(e.target===el&&!o.sticky)closeModal()});
  $('#layer').appendChild(el);modalClose=o.onClose||null;
  const f=$('[data-autofocus]',el)||focusables(el)[0];f&&f.focus();
  return el;
}
function closeModal(silent){const el=$('#modalOv');if(el){el.remove();modalClose&&!silent&&modalClose();modalClose=null;if(!silent&&lastFocus&&document.contains(lastFocus))lastFocus.focus()}}
function modalHead(t,x=true){return `<div class="modal-h"><h2 class="t-h2" id="mTitle">${t}</h2>${x?`<button class="icon-btn" data-act="closeModal" aria-label="Close dialog">${I('xmark')}</button>`:''}</div>`}
function openDrawer(title,body,foot=''){
  closeDrawer(true);lastFocus=document.activeElement;
  const el=document.createElement('div');el.className='dr-ov';el.id='drawerOv';
  el.innerHTML=`<aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="dTitle"><div class="drawer-h"><h2 class="t-h2" id="dTitle">${title}</h2><button class="icon-btn" data-act="closeDrawer" aria-label="Close panel">${I('xmark')}</button></div><div class="drawer-b">${body}</div>${foot?`<div class="drawer-f">${foot}</div>`:''}</aside>`;
  el.addEventListener('mousedown',e=>{if(e.target===el)closeDrawer()});
  $('#layer').appendChild(el);const f=focusables(el)[0];f&&f.focus();
}
function closeDrawer(silent){const el=$('#drawerOv');if(el){el.remove();if(!silent&&lastFocus&&document.contains(lastFocus))lastFocus.focus()}}
function confirmDialog({title,body,label='Confirm',tone='',icon='circle-question',onYes,cancel='Cancel'}){
  const el=openModal(`${modalHead(title)}<div class="modal-b"><div class="row" style="align-items:flex-start;gap:14px"><div class="big-ic ${tone==='danger'?'red':''}" style="margin:0;width:44px;height:44px;font-size:18px;flex:none">${I(icon)}</div><div class="sm" style="padding-top:2px">${body}</div></div></div><div class="modal-f"><button class="btn sec" data-act="closeModal">${cancel}</button><button class="btn ${tone==='danger'?'danger':''}" data-autofocus id="confirmYes">${label}</button></div>`);
  $('#confirmYes',el).addEventListener('click',async e=>{const b=e.currentTarget;b.classList.add('loading');await (onYes&&onYes());closeModal()});
}
let menuEl=null;
function openMenu(anchor,html,o={}){
  closeMenu();const m=document.createElement('div');m.className='menu '+(o.cls||'');m.setAttribute('role','menu');m.innerHTML=html;document.body.appendChild(m);
  const r=anchor.getBoundingClientRect();const mw=m.offsetWidth,mh=m.offsetHeight;
  let left=o.align==='left'?r.left:r.right-mw;left=clamp(left,8,innerWidth-mw-8);
  let top=r.bottom+6;if(top+mh>innerHeight-8)top=Math.max(8,r.top-mh-6);
  m.style.left=left+'px';m.style.top=top+'px';menuEl=m;m._anchor=anchor;anchor.setAttribute('aria-expanded','true');
  const f=$('.menu-i',m);return m;
}
function closeMenu(){if(menuEl){menuEl._anchor&&menuEl._anchor.setAttribute('aria-expanded','false');menuEl.remove();menuEl=null}}
function toast(msg,type='',title=''){
  const t=document.createElement('div');t.className='toast '+type;
  const ic={ok:'circle-check',err:'circle-exclamation','':'circle-info'}[type];
  t.innerHTML=`${I(ic)}<div>${title?`<b>${esc(title)}</b>`:''}<span>${msg}</span></div>`;
  const box=$('#toasts');box.appendChild(t);while(box.children.length>3)box.firstChild.remove();
  setTimeout(()=>{t.style.transition='opacity .3s';t.style.opacity='0';setTimeout(()=>t.remove(),300)},4200);
}
function copyText(text,label='Copied to clipboard'){
  const done=()=>toast(label,'ok');
  const fallback=()=>{const ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done()}catch{toast('Select the text and copy it manually','err')}ta.remove()};
  try{navigator.clipboard.writeText(text).then(done,fallback)}catch{fallback()}
}
/* ---------- forms ---------- */
const field=o=>{
  const {id,label,type='text',value='',ph='',hint='',icon='',req=false,pw=false,attrs='',ac='',pre='',select=null,area=false}=o;
  let ctl;
  if(select)ctl=`<select id="${id}" name="${id}" aria-describedby="${id}-m" ${attrs}>${select.map(s=>`<option value="${esc(s[0])}" ${s[0]===value?'selected':''}>${esc(s[1])}</option>`).join('')}</select>`;
  else if(area)ctl=`<textarea id="${id}" name="${id}" placeholder="${esc(ph)}" aria-describedby="${id}-m" ${attrs}>${esc(value)}</textarea>`;
  else ctl=`<input id="${id}" name="${id}" type="${type}" value="${esc(value)}" placeholder="${esc(ph)}" ${ac?`autocomplete="${ac}"`:''} aria-describedby="${id}-m" ${req?'aria-required="true"':''} ${attrs}>`;
  return `<div class="field" data-f="${id}"><label for="${id}">${label}${req?'<span class="req" aria-hidden="true">*</span>':''}</label><div class="inp ${icon?'has-i':''} ${pw?'has-b':''} ${pre?'has-pre':''}">${icon?`<span class="inp-i">${I(icon)}</span>`:''}${pre?`<span class="inp-pre">${pre}</span>`:''}${ctl}${pw?`<button type="button" class="inp-b" data-act="pw" data-for="${id}" aria-label="Show password" aria-pressed="false">${I('eye')}</button>`:''}</div><div class="f-msg" id="${id}-m" data-hint="${esc(hint)}">${hint}</div></div>`;
};
const checkField=(id,html,checked=false)=>`<div class="field" data-f="${id}"><label class="check"><input type="checkbox" id="${id}" ${checked?'checked':''} aria-describedby="${id}-m"><span>${html}</span></label><div class="f-msg" id="${id}-m" data-hint=""></div></div>`;
const switchRow=(k,title,sub,on)=>`<div class="row-b" style="padding:14px 0;border-bottom:1px solid var(--line);align-items:flex-start"><div style="min-width:0"><div class="t-h3">${title}</div><div class="muted sm">${sub}</div></div><button type="button" class="switch" role="switch" aria-checked="${!!on}" aria-label="${esc(title)}" data-act="toggle" data-k="${k}"></button></div>`;
const RULES={};
const V={
  req:m=>v=>(v==null||String(v).trim()==='')?m:'',
  email:v=>!v?'Enter your email address.':/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)?'':'Enter a valid email address, for example name@example.com.',
  min:(n,m)=>v=>(v||'').length>=n?'':m||`Use at least ${n} characters.`,
  match:(id,m)=>(v,all)=>v===all[id]?'':m,
  phone:v=>!v?'Enter your mobile number.':/^[+\d][\d\s-]{7,15}$/.test(v)?'':'Enter a valid mobile number, for example +60 12-345 6789.',
  pw:v=>!v?'Create a password.':v.length<8?'Use at least 8 characters.':!/[A-Z]/.test(v)||!/\d/.test(v)?'Include an uppercase letter and a number.':'',
  chk:m=>v=>v?'':m
};
const run=(...fns)=>(v,all)=>{for(const f of fns){const e=f(v,all);if(e)return e}return ''};
function formVals(form){const o={};$$('input,select,textarea',form).forEach(el=>{if(!el.id)return;o[el.id]=el.type==='checkbox'?el.checked:el.value});return o}
function setErr(form,id,msg){const f=$(`[data-f="${id}"]`,form);if(!f)return;f.classList.toggle('err',!!msg);const m=$(`#${id}-m`,f);if(m)m.textContent=msg||m.dataset.hint||'';const i=$('input,select,textarea',f);if(i)i.setAttribute('aria-invalid',msg?'true':'false')}
function validate(form,only){
  const rules=RULES[form.dataset.form]||{};const vals=formVals(form);let ok=true,first=null;
  for(const id in rules){if(only&&id!==only)continue;const e=rules[id](vals[id],vals);setErr(form,id,e);if(e){ok=false;first=first||id}}
  if(!only&&first){const el=$('#'+first,form);el&&el.focus()}
  return ok;
}
function pwScore(v){let s=0;if(v.length>=8)s++;if(/[A-Z]/.test(v)&&/[a-z]/.test(v))s++;if(/\d/.test(v))s++;if(/[^A-Za-z0-9]/.test(v)||v.length>=12)s++;return v?Math.max(1,s):0}
const pwMeter=id=>`<div class="pw-meter" id="${id}-meter" data-s="0" aria-hidden="true"><i></i><i></i><i></i><i></i></div>`;
/* ---------- charts ---------- */
const CH={};
const niceMax=v=>{if(!(v>0))return 1;const p=Math.pow(10,Math.floor(Math.log10(v)));const n=v/p;return(n<=1?1:n<=2?2:n<=2.5?2.5:n<=5?5:10)*p};
const kfmt=v=>v>=1000?(v/1000).toFixed(v%1000?1:0).replace('.0','')+'k':String(Math.round(v*10)/10);
const CC=['var(--c1)','var(--c2)','var(--c3)','var(--c4)'];
function chartBox(id,spec){
  CH[id]=spec;const view=U('cv_'+id,'chart');
  const tbl=()=>`<div class="tbl-w" style="max-height:300px;overflow:auto"><table class="tbl"><thead><tr><th>${spec.xl||'Date'}</th>${spec.series.map(s=>`<th class="r">${esc(s.name)}</th>`).join('')}</tr></thead><tbody>${spec.labels.map((l,i)=>`<tr><td>${esc(l)}</td>${spec.series.map(s=>`<td class="r num">${(spec.fmt||money)(s.values[i])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  return view==='table'?tbl():`<div class="chart" data-cid="${id}" role="img" aria-label="${esc(spec.aria||spec.title||'Chart')}" style="min-height:${spec.h||260}px"></div>`;
}
const viewSeg=id=>`<div class="seg" role="tablist" aria-label="Chart view"><button type="button" role="tab" aria-selected="${U('cv_'+id,'chart')==='chart'}" data-act="seg" data-k="cv_${id}" data-v="chart" aria-label="Chart view" data-tip="Chart" class="tip-b">${I('chart-line')}</button><button type="button" role="tab" aria-selected="${U('cv_'+id,'chart')==='table'}" data-act="seg" data-k="cv_${id}" data-v="table" aria-label="Table view" data-tip="Table" class="tip-b">${I('table-cells')}</button></div>`;
const legend=(items)=>`<div class="legend">${items.map((s,i)=>`<span><i style="background:${CC[i]}"></i>${esc(s.name)}${s.total!=null?`<span class="v num">${money(s.total)}</span>`:''}</span>`).join('')}</div>`;
let ROs=[];
function mountCharts(root=document){
  $$('.chart[data-cid]',root).forEach(el=>{
    const draw=()=>{const sp=CH[el.dataset.cid];if(!sp)return;if(sp.type==='donut')drawDonut(el,sp);else if(sp.type==='bars')drawBars(el,sp);else drawLine(el,sp)};
    draw();
    if('ResizeObserver' in window){let w=el.clientWidth;const ro=new ResizeObserver(()=>{if(Math.abs(el.clientWidth-w)>1){w=el.clientWidth;draw()}});ro.observe(el);ROs.push(ro)}
  });
}
function clearROs(){ROs.forEach(r=>r.disconnect());ROs=[]}
function axisY(m,iw,ih,max,sp){let g='';const nt=4;for(let i=0;i<=nt;i++){const v=max*i/nt,y=m.t+ih-ih*i/nt;g+=`<line x1="${m.l}" x2="${m.l+iw}" y1="${y}" y2="${y}" style="${i===0?'stroke:var(--line-strong)':''}"/>`;}
  let t='';for(let i=0;i<=nt;i++){const v=max*i/nt,y=m.t+ih-ih*i/nt;t+=`<text x="${m.l-8}" y="${y+4}" text-anchor="end">${sp.ycur===false?kfmt(v):'$'+kfmt(v)}</text>`}
  return `<g class="grid">${g}</g>${t}`}
function xLabels(m,iw,labels,xf,H){const n=labels.length;const maxL=Math.max(2,Math.floor(iw/62));const step=Math.ceil(n/maxL);let t='';for(let i=0;i<n;i+=step){t+=`<text x="${xf(i)}" y="${H-8}" text-anchor="middle">${esc(labels[i])}</text>`}return t}
function tipHtml(sp,i){const F=sp.fmt||money;const rows=sp.series.map((s,k)=>`<div class="r"><span><i style="background:${CC[k]}"></i>${esc(s.name)}</span><b style="display:inline;margin:0">${F(s.values[i])}</b></div>`).join('');const tot=sp.stacked&&sp.series.length>1?`<div class="r" style="border-top:1px solid rgba(128,128,128,.4);margin-top:4px;padding-top:4px"><span>Total</span><b style="display:inline;margin:0">${F(sp.series.reduce((a,s)=>a+s.values[i],0))}</b></div>`:'';return `<b>${esc(sp.tipLabels?sp.tipLabels[i]:sp.labels[i])}</b>${rows}${tot}`}
function placeTip(el,tip,x,y,W){tip.style.left=clamp(x,70,W-70)+'px';tip.style.top=Math.max(y,70)+'px'}
function drawLine(el,sp){
  const W=Math.max(220,el.clientWidth),H=sp.h||260,m={l:sp.ycur===false?36:44,r:14,t:14,b:30},iw=W-m.l-m.r,ih=H-m.t-m.b,n=sp.labels.length;
  const mx=niceMax(Math.max(...sp.series.flatMap(s=>s.values),1)*1.06);
  const x=i=>m.l+(n<2?iw/2:iw*i/(n-1)),y=v=>m.t+ih-ih*v/mx;
  let paths='';
  sp.series.forEach((s,k)=>{
    const pts=s.values.map((v,i)=>[x(i),y(v)]);const d=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('');
    if(sp.area!==false&&k===0)paths+=`<path d="${d}L${x(n-1)} ${m.t+ih}L${x(0)} ${m.t+ih}Z" style="fill:url(#ag${el.dataset.cid});"/>`;
    paths+=`<path d="${d}" fill="none" style="stroke:${CC[k]};stroke-width:2;stroke-linejoin:round;stroke-linecap:round"/>`;
    const l=pts[pts.length-1];paths+=`<circle cx="${l[0]}" cy="${l[1]}" r="4" style="fill:${CC[k]};stroke:var(--surface);stroke-width:2"/>`;
  });
  el.innerHTML=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="ag${el.dataset.cid}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:var(--c1);stop-opacity:.22"/><stop offset="1" style="stop-color:var(--c1);stop-opacity:0"/></linearGradient></defs>${axisY(m,iw,ih,mx,sp)}${xLabels(m,iw,sp.labels,x,H)}${paths}<g class="hv" style="display:none"><line y1="${m.t}" y2="${m.t+ih}" style="stroke:var(--ink-3);stroke-dasharray:3 3"/>${sp.series.map((s,k)=>`<circle r="5" style="fill:${CC[k]};stroke:var(--surface);stroke-width:2"/>`).join('')}</g><rect class="hit" x="${m.l}" y="${m.t}" width="${iw}" height="${ih}" fill="transparent"/></svg><div class="ct" hidden></div>`;
  const hv=$('.hv',el),tip=$('.ct',el),hit=$('.hit',el);
  const move=e=>{const r=hit.getBoundingClientRect();const px=(e.touches?e.touches[0].clientX:e.clientX)-r.left;const i=clamp(Math.round(px/iw*(n-1)),0,n-1);hv.style.display='';$('line',hv).setAttribute('x1',x(i));$('line',hv).setAttribute('x2',x(i));$$('circle',hv).forEach((c,k)=>{c.setAttribute('cx',x(i));c.setAttribute('cy',y(sp.series[k].values[i]))});tip.hidden=false;tip.innerHTML=tipHtml(sp,i);placeTip(el,tip,x(i),Math.min(...sp.series.map(s=>y(s.values[i])))-10,W)};
  hit.addEventListener('pointermove',move);hit.addEventListener('pointerdown',move);hit.addEventListener('pointerleave',()=>{hv.style.display='none';tip.hidden=true});
}
function drawBars(el,sp){
  const W=Math.max(220,el.clientWidth),H=sp.h||260,m={l:sp.ycur===false?36:44,r:8,t:14,b:30},iw=W-m.l-m.r,ih=H-m.t-m.b,n=sp.labels.length;
  const tots=sp.labels.map((_,i)=>sp.stacked?sp.series.reduce((a,s)=>a+s.values[i],0):Math.max(...sp.series.map(s=>s.values[i])));
  const tmax=Math.max(...tots,1),allInt=tots.every(Number.isInteger),mx=(allInt&&tmax<=20)?Math.ceil(tmax/4)*4:niceMax(tmax*1.05),slot=iw/n,bw=Math.min(34,Math.max(3,slot*.64)),y=v=>m.t+ih-ih*v/mx;
  let bars='';
  for(let i=0;i<n;i++){let acc=0;const cx=m.l+slot*i+slot/2;
    if(sp.stacked){sp.series.forEach((s,k)=>{const v=s.values[i];if(v<=0)return;const y1=y(acc+v),y0=y(acc);acc+=v;bars+=`<rect x="${cx-bw/2}" y="${y1}" width="${bw}" height="${Math.max(0,y0-y1)}" rx="${bw>6?2:0}" style="fill:${CC[k]};stroke:var(--surface);stroke-width:1.5"/>`})}
    else{const gw=bw/sp.series.length;sp.series.forEach((s,k)=>{bars+=`<rect x="${cx-bw/2+gw*k}" y="${y(s.values[i])}" width="${gw-1}" height="${m.t+ih-y(s.values[i])}" rx="2" style="fill:${CC[k]}"/>`})}
  }
  const xl=(()=>{const maxL=Math.max(2,Math.floor(iw/50));const step=Math.ceil(n/maxL);let t='';for(let i=0;i<n;i+=step)t+=`<text x="${m.l+slot*i+slot/2}" y="${H-8}" text-anchor="middle">${esc(sp.labels[i])}</text>`;return t})();
  el.innerHTML=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${axisY(m,iw,ih,mx,sp)}<rect class="colbg" width="${slot}" y="${m.t}" height="${ih}" style="fill:var(--surface-3);opacity:.7" display="none"/>${bars}${xl}<rect class="hit" x="${m.l}" y="${m.t}" width="${iw}" height="${ih}" fill="transparent"/></svg><div class="ct" hidden></div>`;
  const hit=$('.hit',el),tip=$('.ct',el),bg=$('.colbg',el);
  const move=e=>{const r=hit.getBoundingClientRect();const px=(e.touches?e.touches[0].clientX:e.clientX)-r.left;const i=clamp(Math.floor(px/slot),0,n-1);bg.setAttribute('display','');bg.setAttribute('x',m.l+slot*i);tip.hidden=false;tip.innerHTML=tipHtml(sp,i);placeTip(el,tip,m.l+slot*i+slot/2,y(tots[i])-8,W)};
  hit.addEventListener('pointermove',move);hit.addEventListener('pointerdown',move);hit.addEventListener('pointerleave',()=>{bg.setAttribute('display','none');tip.hidden=true});
}
function drawDonut(el,sp){
  const W=Math.max(200,el.clientWidth),S0=Math.min(W,sp.size||220),R=S0/2-6,r=R*.64,cx=W/2,cy=S0/2,tot=sp.items.reduce((a,b)=>a+b.v,0);
  let a0=-Math.PI/2,segs='';
  sp.items.forEach((it,i)=>{const a1=a0+it.v/tot*Math.PI*2-.025;const pt=(rr,a)=>[cx+rr*Math.cos(a),cy+rr*Math.sin(a)];const [x0,y0]=pt(R,a0+.0125),[x1,y1]=pt(R,a1),[x2,y2]=pt(r,a1),[x3,y3]=pt(r,a0+.0125);const lg=(a1-a0)>Math.PI?1:0;
    segs+=`<path class="seg-p" data-i="${i}" tabindex="0" d="M${x0} ${y0}A${R} ${R} 0 ${lg} 1 ${x1} ${y1}L${x2} ${y2}A${r} ${r} 0 ${lg} 0 ${x3} ${y3}Z" style="fill:${CC[i]}"/>`;a0=a1+.025});
  el.innerHTML=`<svg width="${W}" height="${S0}" viewBox="0 0 ${W} ${S0}">${segs}<text class="dc-v" x="${cx}" y="${cy+2}" text-anchor="middle" style="font-size:20px;font-weight:600;fill:var(--ink)">${money(tot)}</text><text class="dc-l" x="${cx}" y="${cy+20}" text-anchor="middle">${sp.center||'Total'}</text></svg>`;
  const set=i=>{$$('.seg-p',el).forEach((p,k)=>p.style.opacity=(i==null||k===i)?1:.35);const v=$('.dc-v',el),l=$('.dc-l',el);if(i==null){v.textContent=money(tot);l.textContent=sp.center||'Total'}else{v.textContent=money(sp.items[i].v);l.textContent=sp.items[i].name+' · '+(sp.items[i].v/tot*100).toFixed(0)+'%'}};
  $$('.seg-p',el).forEach(p=>{const i=+p.dataset.i;p.addEventListener('pointerenter',()=>set(i));p.addEventListener('focus',()=>set(i));p.addEventListener('pointerleave',()=>set(null));p.addEventListener('blur',()=>set(null))});
}
function spark(values,color='var(--c1)',h=34){
  const w=120,mx=Math.max(...values,1),mn=Math.min(...values,0),n=values.length;
  const pts=values.map((v,i)=>[(w-4)*i/(n-1)+2,h-4-(h-8)*(v-mn)/((mx-mn)||1)]);
  const d=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('');const l=pts[n-1];
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}L${l[0]} ${h}L2 ${h}Z" style="fill:${color};opacity:.12"/><path d="${d}" fill="none" style="stroke:${color};stroke-width:1.6;vector-effect:non-scaling-stroke"/></svg>`;
}
/* ---------- table helper (responsive) ---------- */
function table(cols,rows,o={}){
  return `<div class="tbl-w"><table class="tbl rt"><thead><tr>${cols.map(c=>`<th class="${c.r?'r':''}">${c.sort?`<button type="button" data-act="sort" data-k="${o.sortKey}" data-v="${c.sort}">${c.h}${I(U(o.sortKey,{}).f===c.sort?(U(o.sortKey).d>0?'arrow-up':'arrow-down'):'sort')}</button>`:c.h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
}
