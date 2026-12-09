const sharp=require('sharp');
function rgb2hsv(r,g,b){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;let h=0;if(d){if(mx===r)h=((g-b)/d)%6;else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;h*=60;if(h<0)h+=360;}return[h,mx?d/mx:0,mx];}
function hsv2rgb(h,s,v){const c=v*s,x=c*(1-Math.abs((h/60)%2-1)),m=v-c;let r,g,b;if(h<60)[r,g,b]=[c,x,0];else if(h<120)[r,g,b]=[x,c,0];else if(h<180)[r,g,b]=[0,c,x];else if(h<240)[r,g,b]=[0,x,c];else if(h<300)[r,g,b]=[x,0,c];else[r,g,b]=[c,0,x];return[(r+m)*255,(g+m)*255,(b+m)*255];}
const sm=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
function boxBlur(a,w,h,r){const t=new Float32Array(a.length);for(let y=0;y<h;y++){let s=0,n=0;for(let x=-r;x<w;x++){if(x+r<w){s+=a[y*w+x+r];n++;}if(x-r-1>=0){s-=a[y*w+x-r-1];n--;}if(x>=0)t[y*w+x]=s/n;}}const o=new Float32Array(a.length);for(let x=0;x<w;x++){let s=0,n=0;for(let y=-r;y<h;y++){if(y+r<h){s+=t[(y+r)*w+x];n++;}if(y-r-1>=0){s-=t[(y-r-1)*w+x];n--;}if(y>=0)o[y*w+x]=s/n;}}return o;}
async function run(src,dst){
  const {data,info}=await sharp(src).removeAlpha().raw().toBuffer({resolveWithObject:true});
  const W=info.width,H=info.height,N=W*H,C=info.channels;
  let WP=new Float32Array(N),WL=new Float32Array(N);
  for(let p=0;p<N;p++){const i=p*C,r=data[i],g=data[i+1],b=data[i+2];const [h,s,v]=rgb2hsv(r,g,b);
    WP[p]=sm(7,22,(r-g)-0.8*(g-b))*sm(0.35,0.55,v);
    WL[p]=(1-sm(22,38,Math.abs(h-108)))*sm(0.08,0.16,s);}
  WP=boxBlur(WP,W,H,2);WL=boxBlur(WL,W,H,1);
  for(let p=0;p<N;p++){const i=p*C,r=data[i],g=data[i+1],b=data[i+2];const [h,s,v]=rgb2hsv(r,g,b);let nr=r,ng=g,nb=b;
    const wp=WP[p],wl=WL[p];
    if(wp>0.002){const c=hsv2rgb(156,Math.min(0.82,s*2.4+0.22),v*(0.42+0.22*(1-s)));nr+=(c[0]-nr)*wp;ng+=(c[1]-ng)*wp;nb+=(c[2]-nb)*wp;}
    if(wl>0.002){const c=hsv2rgb(150,Math.min(0.75,s*2.4+0.18),v*0.62);const k=wl*(1-wp);nr+=(c[0]-nr)*k;ng+=(c[1]-ng)*k;nb+=(c[2]-nb)*k;}
    data[i]=nr;data[i+1]=ng;data[i+2]=nb;}
  const img=sharp(data,{raw:info});
  if(dst.endsWith('.webp')) await img.webp({quality:86}).toFile(dst); else await img.png().toFile(dst);
}
module.exports=run;
