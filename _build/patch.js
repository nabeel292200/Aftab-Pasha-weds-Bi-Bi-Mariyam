// Patches the original Blush Blossom bundle with the new client's details.
// Every replacement must match exactly once, otherwise the build aborts.
const fs = require('fs');
const [SRC, OUT] = process.argv.slice(2);
let js = fs.readFileSync(SRC + '/assets/index-Uxw2h5Xe.js', 'utf8');
let css = fs.readFileSync(SRC + '/assets/index-BwSEdqH2.css', 'utf8');

function rep(from, to) {
  const n = js.split(from).length - 1;
  if (n !== 1) throw new Error(`Expected 1 match, found ${n}: ${from.slice(0, 90)}`);
  js = js.replace(from, () => to);
}
function repAll(from, to, expected) {
  const n = js.split(from).length - 1;
  if (n !== expected) throw new Error(`Expected ${expected} matches, found ${n}: ${from}`);
  js = js.split(from).join(to);
}

// ---------- assets ----------
rep('wt="/images/ayswarya-akhil"', 'wt="/images/aftab-mariyam"');
rep('cross:`${wt}/cross.webp`', 'cross:`${wt}/crescent.webp`,couple:`${wt}/couple.webp`');
rep('church:`${wt}/church.webp`,', '');
rep("`url('${wt}/cross-mask.png')`", "`url('${wt}/crescent-mask.png')`");
rep('slug:"ayswarya-akhil"', 'slug:"aftab-mariyam"');

// ---------- event / calendar ----------
rep('ef="2026-11-28T12:15:00+05:30"', 'ef="2026-12-21T19:30:00+05:30"');
rep('title:"Engagement — Ayswarya & Akhil"', 'title:"Ring Ceremony — Aftab & Mariyam"');
rep('end:new Date("2026-11-28T14:15:00+05:30")', 'end:new Date("2026-12-21T21:30:00+05:30")');
rep('location:"Holy Magi Forane Church, Muvattupuzha, Kerala"', 'location:"Nakshatra Palace, Kunigal Town, Karnataka"');
rep('details:"The engagement of Ayswarya Alex & Akhil Roy. Reception to follow."',
    'details:"The Ring Ceremony of Alhaj Choudry Aftab Pasha & Bi. Bi. Mariyam. In Sha Allah."');
rep('fileName:"ayswarya-akhil-engagement"', 'fileName:"aftab-mariyam-ring-ceremony"');

// ---------- palette: royal green & gold ----------
rep('ee="#4a3a2e",Ln="#6b5646"', 'ee="#163a2b",Ln="#3f5a4b"');
rep('wa=[["#f7d6d1","#e8aaa3"],["#fcebe6","#f0c5be"],["#f4c9c3","#dc9e97"],["#fff5f0","#f0d2cb"]]',
    'wa=[["#e4f1e8","#8fc2a6"],["#f7edc9","#d6b25e"],["#cfe6d8","#4f9473"],["#fbf3dc","#e0c482"]]');
rep('stroke:"rgba(186,116,108,.32)"', 'stroke:"rgba(110,88,38,.32)"');
rep('.aa-interior{position:absolute;inset:0;background:linear-gradient(180deg,#dac7ad 0%,#e5d5bf 40%,#eee2d1 100%)}',
    '.aa-interior{position:absolute;inset:0;background:linear-gradient(180deg,#0b3324 0%,#114a31 45%,#17593c 100%)}');
rep('.aa-face-back{transform:rotateX(180deg);background:linear-gradient(0deg,#e9dac6,#d8c4a8)}',
    '.aa-face-back{transform:rotateX(180deg);background:linear-gradient(0deg,#17593c,#0b3324)}');
rep('.aa-foot{background:#f4ebdf;', '.aa-foot{background:#0e3b2a;');
rep('border-top:1px solid rgba(160,124,69,.25)}', 'border-top:1px solid rgba(201,162,79,.55)}.aa-foot p{color:#d9b866!important}');
rep('.aa-foot a{color:${J};', '.aa-foot a{color:#d9b866;');
rep('fill:"#ecc3bc"', 'fill:"#7fb89a"');
// birds a touch greener
repAll('stroke:"#7e6b58"', 'stroke:"#4d6a5a"', 2);

// ---------- envelope cover ----------
rep('children:["A",(0,s.jsx)("span",{style:{fontStyle:"italic",fontSize:".5em",color:se,margin:"0 .28em",verticalAlign:".32em"},children:"&"}),"A"]',
    'children:["A",(0,s.jsx)("span",{style:{fontStyle:"italic",fontSize:".5em",color:se,margin:"0 .28em",verticalAlign:".32em"},children:"&"}),"M"]');
repAll('"28 November 2026"', '"21 December 2026"', 1);
rep('style:{...F(.8),...u(3.1,.5,ee)},children:"Engagement"', 'style:{...F(.8),...u(3.1,.5,ee)},children:"Ring Ceremony"');

// ---------- page 1 : the invitation ----------
rep('(0,s.jsx)(Ds,{text:"“Where you go, I will go;",delay:.2})', '(0,s.jsx)(Ds,{text:"“In the name of Allah,",delay:.2})');
rep('(0,s.jsx)(Ds,{text:"where you lodge, I will lodge.”",delay:.9})', '(0,s.jsx)(Ds,{text:"the Most Beneficent, the Most Merciful.”",delay:.9})');
rep('children:"Ruth 1:16"', 'children:"Bismillahir Rahmanir Raheem"');
rep('(0,s.jsx)(it,{text:"Ayswarya Alex",size:7.2,delay:2.5})', '(0,s.jsx)(it,{text:"Aftab Pasha",size:7.2,delay:2.5})');
rep('(0,s.jsx)(it,{text:"Akhil Roy",size:7.2,delay:3.6})', '(0,s.jsx)(it,{text:"Bi Bi Mariyam",size:7.2,delay:3.6})');
rep('style:{marginTop:v(.8)},children:"Engagement"', 'style:{marginTop:v(.8)},children:"Ring Ceremony"');

// ---------- page 2 : date ----------
rep('label:"The engagement date"', 'label:"The ring ceremony date"');
rep('children:"The Engagement"', 'children:"The Ring Ceremony"');
rep('"Saturday, 28 November 2026 at 12:15 PM"', '"Monday, 21 December 2026 at 7:30 PM"');
rep('children:"November"', 'children:"December"');
rep('children:"28"', 'children:"21"');
rep('children:"Saturday"', 'children:"Monday"');
rep('children:"12:15 PM"', 'children:"7:30 PM"');
rep('"aria-label":"Countdown to the engagement"', '"aria-label":"Countdown to the ring ceremony"');

// ---------- page 3 : venue (church painting -> neutral lake landscape) ----------
rep('art:Ve.church,overlays:(0,s.jsx)(s0,{})', 'art:Ve.landscape,overlays:(0,s.jsx)(s0,{})');
rep('(0,s.jsx)(it,{text:"Holy Magi",size:6.6,delay:.9,step:.05})', '(0,s.jsx)(it,{text:"Nakshatra",size:6.6,delay:.9,step:.05})');
rep('(0,s.jsx)(it,{text:"Forane Church",size:6.6,delay:1.3,step:.05})', '(0,s.jsx)(it,{text:"Palace",size:6.6,delay:1.3,step:.05})');
rep('children:"Muvattupuzha"}),(0,s.jsxs)("a",{href:"https://maps.app.goo.gl/W3qsSYBG8iU2F17r7"',
    'children:"Kunigal Town"}),(0,s.jsxs)("a",{href:"https://maps.app.goo.gl/4CXU4GTfXs5UENMx9?g_st=aw"');
rep('children:"Reception to follow"', 'children:"In Sha Allah"');

// ---------- page 4 : family ----------
rep('[["Bride’s Parents","Alex P James & Laly Paul","Parakattel House, Muvattupuzha",1.9],["Groom’s Parents","Roy Thomas & Kavitha Pious","Kavitha, Kollam",3.9]]',
    '[["Groom’s Parents","Alhaj Choudry Amjad Pasha","Nelamangala",1.9],["Bride’s Father","R.N. Makhtar Ahmed Qureshi","Kunigal",3.9]]');
rep('children:"Sharing the Happiness"}),["Arya Alex, Don George Alex,","Arsha Roy and John Christo Geevarghese"]',
    'children:"With the Blessings of"}),["Late Alhaj Choudry Pyaru Saheb Qureshi","(Paternal Grandfather, Nelamangala)"]');

// ---------- music ----------
rep('src:"/audio/Thousand_years_instrument.mp3"', 'src:"/audio/wedding-nasheed.mp3"');
// ---------- page 5 : RSVP ----------
rep('Kp="918075988090"', 'Kp="917892839369"');
rep(`- Ayswarya & Akhil's engagement`, `- Aftab & Mariyam's ring ceremony`);

// ---------- page 6 : former wedding page -> couple page ----------
rep('(0,s.jsx)(Ut,{id:"aa-wedding",art:Ve.landscape,overlays:(0,s.jsx)(u0,{}),label:"The wedding"',
    '(0,s.jsx)(Ut,{id:"aa-wedding",art:Ve.landscape,flip:"x",overlays:(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(u0,{}),(0,s.jsx)("div",{style:{position:"absolute",left:0,right:0,bottom:"3%",height:"42%",display:"flex",justifyContent:"center",pointerEvents:"none"},children:(0,s.jsx)("img",{src:Ve.couple,alt:"",className:"aa-r",draggable:!1,loading:"lazy",decoding:"async",style:{...F(1),height:"100%",width:"auto",display:"block",filter:"drop-shadow(0 6px 10px rgba(40,50,30,.18))"}})})]}),label:"The couple"');
rep('children:"Wedding will be solemnized at"', 'children:"With the blessings of Allah"');
rep('(0,s.jsx)(it,{text:"Infant Jesus",size:6.4,delay:.4,step:.05})', '(0,s.jsx)(it,{text:"Aftab Pasha",size:6.4,delay:.4,step:.05})');
rep('(0,s.jsx)(it,{text:"Cathedral",size:6.4,delay:.9,step:.05})', '(0,s.jsx)(it,{text:"& Bi Bi Mariyam",size:6.4,delay:.9,step:.05})');
rep('children:"Thangassery, Kollam"', 'children:"Ring Ceremony"');
rep('children:["on December 28",(0,s.jsx)("span",{style:{fontSize:".62em",verticalAlign:".5em"},children:"th"}),", 2026"]',
    'children:["on December 21",(0,s.jsx)("span",{style:{fontSize:".62em",verticalAlign:".5em"},children:"st"}),", 2026"]');

// ---------- page 7 : closing ----------
rep('d:"M60 1V19M54.5 6.5H65.5"', 'd:"M66.5 2.2A8.6 8.6 0 1 0 66.5 17.8A9.5 9.5 0 0 1 66.5 2.2Z"');
rep('children:["A",(0,s.jsx)("span",{style:{fontStyle:"italic",fontSize:".55em",color:se,margin:"0 .22em"},children:"&"}),"A"]',
    'children:["A",(0,s.jsx)("span",{style:{fontStyle:"italic",fontSize:".55em",color:se,margin:"0 .22em"},children:"&"}),"M"]');
rep('children:"Ayswarya & Akhil"', 'children:"Aftab & Mariyam"');
rep('style:{marginTop:v(1.2)},children:"28 · 11 · 2026"})',
    'style:{marginTop:v(1.2)},children:"21 · 12 · 2026"}),(0,s.jsx)(we,{size:2.3,track:.4,color:Ln,delay:3.4,style:{marginTop:v(4.2)},children:"Best Compliments from"}),(0,s.jsx)(it,{text:"Qureshi Brothers",size:4.8,caps:!1,track:0,delay:3.7,step:.04,style:{marginTop:v(.6)}})');

// ---------- sanity: no old client data left ----------
for (const k of ['Ayswarya', 'Akhil', 'Alex', 'Roy Thomas', 'Kavitha', 'Laly', 'Muvattupuzha', 'Holy Magi', 'Kollam', 'Thangassery', 'Cathedral', 'Infant Jesus', 'November', 'Saturday', '12:15', 'W3qsSYBG8iU2F17r7', 'Ruth', 'Geevarghese', 'Parakattel', 'cross.webp', 'church.webp', 'cross-mask']) {
  if (js.includes(k)) throw new Error('Old client data still present: ' + k);
}

fs.mkdirSync(OUT + '/assets', { recursive: true });
fs.writeFileSync(OUT + '/assets/index-am2026.js', js);
fs.writeFileSync(OUT + '/assets/index-am2026.css', css);
console.log('patched OK', js.length);
