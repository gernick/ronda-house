// Perspective rasterizer for the Three.js scene. Does not require a WebGL context.
class InteriorRenderer {
 constructor(){
  this.domElement=document.createElement('canvas');
  this.ctx=this.domElement.getContext('2d',{alpha:false});
  this.domElement.setAttribute('aria-label','Интерьер в 3D. Вращайте пальцем или мышью.');
  this.cache=new WeakMap();
 }
 setSize(width,height){this.w=width;this.h=height}
 render(scene,camera,preview=false){
  const scale=Math.min(preview?.76:1.95, Math.sqrt((preview?125000:1550000)/(this.w*this.h)));
  const w=Math.round(this.w*scale),h=Math.round(this.h*scale);
  if(w<1||h<1)return;
  if(this.domElement.width!==w||this.domElement.height!==h){
   this.domElement.width=w;this.domElement.height=h;
   this.image=this.ctx.createImageData(w,h);
   this.z=new Float32Array(w*h);this.inks=new Uint32Array(w*h);this.faces=new Uint8Array(w*h);
  }
  const depth=this.z,inks=this.inks,faces=this.faces;
  depth.fill(0);faces.fill(0);inks.fill(0);
  const lighting=state.light||'day',night=lighting==='work'||lighting==='cozy'||lighting==='path';
  camera.updateMatrixWorld();scene.updateMatrixWorld();
  const mw=camera.matrixWorld.elements;
  const f=h*.5*camera.projectionMatrix.elements[5],cx=w/2,cy=h/2;
  const near=12,orth=state.two&&state.view==='windowBay'&&Math.abs(mw[10]+1)<.0001?2020:0;
  function triangle(a,b,c,ink,face){
   const x0=cx+f*a.x/(orth||a.z),y0=cy-f*a.y/(orth||a.z),x1=cx+f*b.x/(orth||b.z),y1=cy-f*b.y/(orth||b.z),x2=cx+f*c.x/(orth||c.z),y2=cy-f*c.y/(orth||c.z);
   const area=(x1-x0)*(y2-y0)-(y1-y0)*(x2-x0);
   if(area>=-0.00001)return;
   const l=Math.max(0,Math.ceil(Math.min(x0,x1,x2))),r=Math.min(w-1,Math.floor(Math.max(x0,x1,x2))),t=Math.max(0,Math.ceil(Math.min(y0,y1,y2))),bt=Math.min(h-1,Math.floor(Math.max(y0,y1,y2)));
   if(l>r||t>bt)return;
   const du=(y2-y0)/area,dv=(y0-y1)/area,uz=1/b.z-1/a.z,vz=1/c.z-1/a.z;
   for(let y=t;y<=bt;y++){
    let u=((l-x0)*(y2-y0)-(y-y0)*(x2-x0))/area,v=((y-y0)*(x1-x0)-(l-x0)*(y1-y0))/area;
    for(let x=l,i=y*w+l;x<=r;x++,i++,u+=du,v+=dv){
     if(u<-.000001||v<-.000001||u+v>1.000001)continue;
     const d=1/a.z+u*uz+v*vz;
     if(d>depth[i]){depth[i]=d;inks[i]=ink;faces[i]=face}
    }
   }
  }
  function clip(a,b){const t=(near-a.z)/(b.z-a.z);return {x:a.x+t*(b.x-a.x),y:a.y+t*(b.y-a.y),z:near}}
  const transform=new THREE.Matrix4();
  scene.traverseVisible(obj=>{
   if(!obj.isMesh||obj.material.transparent||obj.geometry.type==='PlaneGeometry')return;
   const geo=obj.geometry,raw=obj.material.userData.ink;
   const color=raw??obj.material.color.getHex();
   let cached=this.cache.get(obj);
   if(!cached){
    const pos=geo.attributes.position,ids=geo.index?.array,vertices=[],tris=[];
    for(let i=0;i<pos.count;i++)vertices.push(new THREE.Vector3().fromBufferAttribute(pos,i).applyMatrix4(obj.matrixWorld));
    const ab=new THREE.Vector3(),ac=new THREE.Vector3();
    for(let j=0;j<(ids?ids.length:pos.count);j+=3){
     const ia=ids?ids[j]:j,ib=ids?ids[j+1]:j+1,ic=ids?ids[j+2]:j+2;
     const a=vertices[ia],b=vertices[ib],c=vertices[ic];
     ab.subVectors(b,a);ac.subVectors(c,a);ab.cross(ac).normalize();
     const color=obj.userData.tones[j]|0;const k=.87+.106*ab.y+.075*ab.z-.055*ab.x;
     const R=Math.min(255,Math.round((color>>16)*k)),G=Math.min(255,Math.round(((color>>8)&255)*k)),B=Math.min(255,Math.round((color&255)*k));
     const dir=Math.abs(ab.y)>.7?1:Math.abs(ab.x)>.7?2:3;
     const type=obj.userData.tones[j+2];
     tris.push([ia,ib,ic,(R<<16)|(G<<8)|B,dir+type*4]);
    }
    cached={vertices,tris,projected:vertices.map(()=>new THREE.Vector3())};this.cache.set(obj,cached);
   }
   const {vertices,tris,projected}=cached;
   transform.copy(camera.matrixWorldInverse);
   for(let j=0;j<vertices.length;j++){let u=projected[j].copy(vertices[j]).applyMatrix4(transform);u.z=-u.z}
   for(const [ia,ib,ic,ink,face] of tris){
    const a=projected[ia],b=projected[ib],c=projected[ic],mask=(a.z<near?1:0)|(b.z<near?2:0)|(c.z<near?4:0);
    if(!mask){triangle(a,b,c,ink,face);continue}
    if(mask===7)continue;
    const poly=[];
    for(const [p,q] of [[a,b],[b,c],[c,a]]){if(p.z>=near)poly.push(p);if((p.z>=near)!==(q.z>=near))poly.push(clip(p,q))}
    for(let j=2;j<poly.length;j++)triangle(poly[0],poly[j-1],poly[j],ink,face);
   }
  });
  const out=this.image.data,step=Math.max(1,Math.round(scale*.7));
  const d1=step*w,d2=3*d1,d3=d1*7;
  const pool=(X,Y,Z,x,y,z,sx,sy,sz,power)=>power/(1+((X-x)/sx)**2+((Y-y)/sy)**2+((Z-z)/sz)**2);
  for(let y=0,i=0;y<h;y++){
   const vy=(cy-y)/f;
   for(let x=0;x<w;x++,i++){
    const p=4*i,d=depth[i],rgb=inks[i];
    if(!d){
     const gradient=y/h;
     out[p]=night?43+gradient*12:202+gradient*23;out[p+1]=night?55+gradient*12:216+gradient*14;out[p+2]=night?61+gradient*15:214+gradient*9;out[p+3]=255;continue
    }
    const vx=(x-cx)/f,face=faces[i],kind=face>>2,dir=face&3;
    let light=1;
    const X=mw[12]+((orth?d*orth:1)*vx*mw[0]+(orth?d*orth:1)*vy*mw[4]-mw[8])/d,Y=mw[13]+((orth?d*orth:1)*vx*mw[1]+(orth?d*orth:1)*vy*mw[5]-mw[9])/d,Z=mw[14]+((orth?d*orth:1)*vx*mw[2]+(orth?d*orth:1)*vy*mw[6]-mw[10])/d;
    if(kind===5&&state.scene==='cinema'&&dir===3){
     // Distant ridges and a sunset reflected in water, mapped onto the TV glass.
     const u=(1408-X)/1216,v=(Y-1158)/684;
     const river=v<.32, ripple=river?.007*Math.sin(v*178+3*Math.sin(31*u))+.004*Math.sin(517*v+u*36):0;
     const q=river?.64-v+ripple:v;
     const sun=(u-.645)**2*3.16+(q-.612)**2;
     const haze=1/(1+sun*17);
     let r=260-184*(q-.31)+haze*45,g=163-80*(q-.31)+haze*44,b=108+61*(q-.31)+haze*18;
     if(sun<.006){r=255;g=244;b=187}
     const ridge=.48+.072*Math.cos(12*u+2)+.024*Math.sin(54*u)+.012*Math.cos(87*u);
     if(q<ridge){r=146;g=102;b=107}
     if(q<.375+.18*Math.abs(u-.685)+.036*Math.sin(16*u)+.008*Math.cos(67*u)){r=64;g=81;b=101}
     if(q<.325+.33*(u-.49)**2+.028*Math.cos(21*u)+.009*Math.sin(392*u)){r=27;g=52;b=64}
     if(river){
      const glow=Math.max(0,1-Math.abs(u-.645+ripple*3)*15)*(.6+.4*Math.cos(325*v));
      r=r*.67+12+glow*142;g=g*.72+19+glow*103;b=b*.77+26+glow*48;
     }
     if(v<.085-.16*u+.028*Math.cos(18*u)||v<.18-.58*(1-u)+.012*Math.cos(46*u)){r=18;g=39;b=45}
     out[p]=r;out[p+1]=g;out[p+2]=b;out[p+3]=255;continue
    }
    if(!preview){
     const limit=d*2.3/f;
     const delta=Math.max(faces[i-step]!==face?depth[i-step]-d||0:0,faces[i+step]!==face?depth[i+step]-d||0:0,faces[i-d1]!==face?depth[i-d1]-d||0:0,faces[i+d1]!==face?depth[i+d1]-d||0:0);
     if(delta>limit)light*=.71;
     if(delta<=limit&&((faces[i+step]&3)!==dir||(faces[i+d1]&3)!==dir))light*=.86;
     const mid=d+limit*2.3,far=d+limit*5;
     light-=.046*((faces[i-d2]!==face&&depth[i-d2]>mid)+(faces[i+d2]!==face&&depth[i+d2]>mid)+(faces[i-step*3]!==face&&depth[i-step*3]>mid)+(faces[i+step*3]!==face&&depth[i+step*3]>mid));
     light-=.028*((faces[i-d3]!==face&&depth[i-d3]>far)+(faces[i+d3]!==face&&depth[i+d3]>far)+(faces[i-step*7]!==face&&depth[i-step*7]>far)+(faces[i+step*7]!==face&&depth[i+step*7]>far));
     if(kind===1||kind===4){
      const a=dir===1?X:Y,b=dir===3?X:Z;
      const grain=b+.9*Math.sin(a*.014+b*.024)+2*Math.sin(b*.022+a*.004);
      light+=.031*Math.sin(grain*.36)+.015*Math.sin(grain*.78+a*.004)+.022*Math.sin(grain*.084);
     }
     if(kind===2)light+=.018*Math.sin(X*2+Z*3+Y*3)*Math.sin(Y*1.3+Z*.9);
    }
    // Daylight from both exterior walls, occlusion at interior corners and contact shadows.
    const inside=X>=0&&X<=6620&&Z>=0&&Z<=2170;
    if(inside&&state.view!=='heat'){
     const minWall=Math.min(X,6620-X,Z,2170-Z);
     if(Y>30&&Y<2275&&dir!==1)light*=1-.14*Math.max(0,1-Math.min(Y,2300-Y)/270);
     if(dir===1)light*=1-.16*Math.max(0,1-minWall/255);
     if(!night){
      const lightThrough=1-(+state.blind+ +state.middleBlind+ +state.hallBlind)/3;
      const daylight=Math.max(0,1-Math.abs(X-1900)/3300)*lightThrough;
      if(X<3650)light*=.77+.23*lightThrough;
      light*=.96+.136*daylight*(.33+.67*Z/2170);
      if(Y<780&&X<4200&&Z>80&&Z<2150){
       const v=X+.23*(2170-Z),sh=v>850&&v<3250&&Math.abs(v-1600)>32&&Math.abs(v-2425)>31;
       if(sh&&!(v<1600?state.blind:v<2425?state.middleBlind:state.hallBlind)&&Z>920+Y*.33)light+=.068;
      }
     }
     if(Y<15){
      const shadow=(x,z,w,d)=>Math.max(0,1-((X-x)/w)**2-((Z-z)/d)**2);
      if(state.mode==='eat'||state.mode==='deep'){
       light-=.18*shadow(2600,1840,620,740)+.24*shadow(2000,1740,370,378);
       if(state.mode==='eat')light-=.24*shadow(3200,1740,370,378);
      }
      if(X<4220)light-=.21*Math.max(0,1-(Z-600)/235)+.13*Math.max(0,1-(X-1600)/190);
     }
     if(Y>730&&Y<1440&&Z<305&&X>2200&&X<4210)light+=.17;
    }else if(!inside&&Y>0&&Y<8000&&!night)light+=.10;
    light*=.94+.06*Math.min(1,Math.max(0,Y/750));
    let warm=0,neutral=0,base=1;
    if(night){
     const n=lighting==='cozy'?6:lighting==='path'?8:7,items=scene.userData.pools;
     base=n===8?.18:.35;
     for(let q=inside?0:10;q<(inside?10:items.length);q++){
      const a=items[q];
      if(!a[n])continue;
      const u=pool(X,Y,Z,a[0],a[1],a[2],a[3],a[4],a[5],1);
      warm+=a[n]*u*u
     }
     if(Y>2410||(Z>2450&&Y>2480-(Z-2450)*.105))warm=0;
     warm=Math.min(1.06,warm);
     if(n===7&&inside){neutral=warm;warm=0}
    }
    const bathLit=false;
    if(kind===6&&lighting==='day'){
     const glow=7*Math.sin(X*.006)*Math.cos(Y*.011)+4*Math.sin(Y*.019+X*.009);
     out[p]=219+glow;out[p+1]=240+glow;out[p+2]=237+glow;out[p+3]=255;continue
    }
    const fixtureOn=night&&(!inside&&(lighting!=='path'||Y<300)||lighting==='cozy')||bathLit&&lighting==='cozy'||lighting==='bright'||lighting==='work'&&X>2100&&X<4250||lighting==='cozy'&&(X<1650||X>2450&&X<3750&&Y<1900)||lighting==='path'&&Y<350;
    if(kind===3&&fixtureOn){out[p]=255;out[p+1]=lighting==='bright'?244:210;out[p+2]=lighting==='bright'?224:145}
    else{
     out[p]=(rgb>>16)*light*(base+neutral+warm);
     out[p+1]=((rgb>>8)&255)*light*(base+neutral*.98+warm*.77);
     out[p+2]=(rgb&255)*light*(base+neutral*.94+warm*.53);
    }
    if(lighting==='cozy'&&Z>(scene.userData.signZ-10)&&Z<(scene.userData.signZ+2)){
     const u=Math.floor(X-scene.userData.left+100),v=Math.floor(1870-Y);
     if(u>=0&&u<1200&&v>=0&&v<610){const f=scene.userData.halo[(v*1200+u)*4+3];out[p]+=f;out[p+1]+=.60*f;out[p+2]+=.22*f}
    }
    out[p+3]=255;
   }
  }
  this.ctx.putImageData(this.image,0,0);
 }
}
