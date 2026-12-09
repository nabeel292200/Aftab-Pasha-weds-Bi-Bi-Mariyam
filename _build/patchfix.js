const sharp=require('sharp');const S=process.argv[2];const src=S+'/ref/site/images/ayswarya-akhil/';
(async()=>{
 const X=399,Y=66,MW=141,MH=268,SY=430;
 const mr=await sharp(src+'cross-mask.png').ensureAlpha().raw().toBuffer({resolveWithObject:true});
 console.log(mr.info);
 const A=new Float32Array(MW*MH);for(let i=0;i<MW*MH;i++)A[i]=mr.data[i*mr.info.channels+3]/255;
 // dilate radius R then feather
 const R=9,F=12,D=new Float32Array(MW*MH);
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){let m=0;for(let dy=-R-F;dy<=R+F;dy++)for(let dx=-R-F;dx<=R+F;dx++){const yy=y+dy,xx=x+dx;if(yy<0||xx<0||yy>=MH||xx>=MW)continue;const v=A[yy*MW+xx];if(v<0.2)continue;const dist=Math.hypot(dx,dy);const w=dist<=R?1:Math.max(0,1-(dist-R)/F);if(w>m)m=w;}D[y*MW+x]=m;}
 const {data,info}=await sharp(src+'cross.webp').removeAlpha().raw().toBuffer({resolveWithObject:true});
 const W=info.width;
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const t=D[y*MW+x];if(!t)continue;const d=((Y+y)*W+X+x)*3,s=((SY+y)*W+X+x)*3;for(let c=0;c<3;c++)data[d+c]=data[d+c]*(1-t)+data[s+c]*t;}
 await sharp(data,{raw:info}).png().toFile(S+'/test/cleaned.png');
 await sharp(S+'/test/cleaned.png').extract({left:300,top:0,width:340,height:420}).toFile(S+'/test/clean_crop.png');
})();
