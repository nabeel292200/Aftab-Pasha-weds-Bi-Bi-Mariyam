const sharp=require('sharp'),fs=require('fs');const recolor=require('./recolor.js');
const S=process.argv[2],OUT=process.argv[3];const src=S+'/ref/site/images/ayswarya-akhil/';
fs.mkdirSync(OUT,{recursive:true});
(async()=>{
 for(const f of ['envelope','foil','floral','landscape']) await recolor(src+f+'.webp',OUT+'/'+f+'.webp');
 // card: cleaned (cross removed) -> recolor -> crescent
 await recolor(S+'/test/cleaned.png',S+'/test/card_green.png');
 const X=399,Y=66,MW=141,MH=268;
 const svg=(fill,shadow)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${MW}" height="${MH}" viewBox="0 0 141 268">
 <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e2a6"/><stop offset=".3" stop-color="#cfa955"/><stop offset=".55" stop-color="#94702b"/><stop offset=".78" stop-color="#e0bf6c"/><stop offset="1" stop-color="#7d5a20"/></linearGradient>
 <mask id="c"><rect width="141" height="268" fill="#000"/><circle cx="62" cy="134" r="56" fill="#fff"/><circle cx="84" cy="121" r="47" fill="#000"/></mask>
 <filter id="s" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="1" dy="2" stdDeviation="1.6" flood-color="#4a3410" flood-opacity=".45"/></filter></defs>
 <g ${shadow?'filter="url(#s)"':''} fill="${fill}">
 <rect width="141" height="268" mask="url(#c)"/>
 <path transform="translate(99 130)" d="M0 -16 L4.4 -5.3 L16 -4.9 L6.9 2.2 L10 13.4 L0 7 L-10 13.4 L-6.9 2.2 L-16 -4.9 L-4.4 -5.3 Z"/>
 </g></svg>`;
 const cres=await sharp(Buffer.from(svg('url(#g)',1))).png().toBuffer();
 await sharp(S+'/test/card_green.png').composite([{input:cres,left:X,top:Y}]).webp({quality:88}).toFile(OUT+'/crescent.webp');
 await sharp(Buffer.from(svg('#fff',0))).png().toFile(OUT+'/crescent-mask.png');
 // foil mask unchanged (gold kept)
 fs.copyFileSync(src+'foil-mask.webp',OUT+'/foil-mask.webp');
 for(const f of fs.readdirSync(OUT)) if(f.endsWith('.webp')) await sharp(OUT+'/'+f).resize({width:600}).png().toFile(S+'/test/prev_'+f.replace('.webp','.png'));
 console.log(fs.readdirSync(OUT));
})();
