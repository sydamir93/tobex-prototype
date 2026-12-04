// Builds index.html from src/. Usage: node tools/build.js
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),src=path.join(root,'src');
const b64=(f,t)=>`data:${t};base64,`+fs.readFileSync(path.join(src,'assets',f)).toString('base64');
const map={p1:'gold',p2:'silver',p3:'platinum',p4:'crude',p5:'lng',p6:'palm',p7:'rubber',p8:'coffee',p9:'copper',p10:'tin'};
const IMG={};for(const [k,v] of Object.entries(map))IMG[k]=b64('products/'+v+'.webp','image/webp');
IMG.logo=b64('logo.webp','image/webp');IMG.logoDark=b64('logo-dark.webp','image/webp');IMG.eggCard=b64('games/egg.webp','image/webp');IMG.rainCard=b64('games/coin-rain.webp','image/webp');IMG.mark=b64('mark.webp','image/webp');IMG.fav=b64('favicon.png','image/png');
let head=fs.readFileSync(path.join(src,'01-head.html'),'utf8').replace('<meta charset="utf-8">\n','');
head=head.split('/*DARKVARS*/').join(fs.readFileSync(path.join(src,'dark.css'),'utf8').replace(/\n/g,''));
const js=['00b-icons.js','02-core.js','03-auth-dash.js','04-products-wallet.js','05-earn-team-rewards.js','06-account.js','07-games.js','08-boot.js'].map(f=>fs.readFileSync(path.join(src,f),'utf8')).join('\n');
const doc='<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<meta name="description" content="TOBEX Commodities web app prototype with illustrative data.">\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">\n<style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0}img{max-width:100%}</style>\n';
const i=head.indexOf('<style>');
const out=doc+head.slice(0,i)+'</head>\n<body>\n'+head.slice(i)+'\n<script>\nconst IMG='+JSON.stringify(IMG)+';\n'+js+'\n</script>\n</body>\n</html>\n';
fs.writeFileSync(path.join(root,'index.html'),out);console.log('index.html',out.length,'bytes');
