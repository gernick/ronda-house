window.houseData={};
const state={two:true,light:'day',blind:false,middleBlind:false,hallBlind:false};
(()=>{
 const en=document.documentElement.lang==='en',modal=document.getElementById('orbit'),stage=document.getElementById('model'),msg=document.getElementById('loading');
 let scene,cam,controls,renderer,gl=false,net=false,winter=false,mode=0,token=0,paint,settle,active;
 const pending=new Map(),scenes={};
 function load(name){
   if(!pending.has(name))pending.set(name,new Promise((resolve,reject)=>{
    const script=document.createElement('script');script.onload=resolve;script.onerror=reject;script.src='model/'+name+'.js?v='+(name==='a'?'side14':name==='d'?'island15':'entry12');document.head.append(script)
   }));
   return pending.get(name)
 }
 // A only. Keep shared base data intact; rebuild the changed layers in memory.
 const splitKit={"patches":{"upper":[[541820,144],[541826,144],[541832,132],[541842,144],[541848,132],[541854,132],[541864,132],[541870,132],[541876,144],[541886,132],[541892,144],[541898,144],[541908,132],[541914,144],[541920,132],[541930,144],[541936,144],[541942,132],[541952,144],[541958,132],[541964,144],[541974,132],[541980,132],[541986,144],[541996,144],[542002,144],[542008,144],[542018,144],[542024,144],[542030,144],[542040,132],[542046,132],[542052,132],[542062,132],[542068,132],[542074,132],[542084,198],[542085,3],[542090,198],[542091,3],[542096,186],[542097,3],[542106,198],[542107,3],[542112,186],[542113,3],[542118,186],[542119,3],[542128,186],[542129,3],[542134,186],[542135,3],[542140,198],[542141,3],[542150,186],[542151,3],[542156,198],[542157,3],[542162,198],[542163,3],[542172,186],[542173,3],[542178,198],[542179,3],[542184,186],[542185,3],[542194,198],[542195,3],[542200,198],[542201,3],[542206,186],[542207,3],[542216,198],[542217,3],[542222,186],[542223,3],[542228,198],[542229,3],[542238,186],[542239,3],[542244,186],[542245,3],[542250,198],[542251,3],[542260,198],[542261,3],[542266,198],[542267,3],[542272,198],[542273,3],[542282,198],[542283,3],[542288,198],[542289,3],[542294,198],[542295,3],[542304,186],[542305,3],[542310,186],[542311,3],[542316,186],[542317,3],[542326,186],[542327,3],[542332,186],[542333,3],[542338,186],[542339,3],[542348,192],[542349,3],[542354,192],[542355,3],[542360,138],[542370,192],[542371,3],[542376,138],[542382,138],[542392,138],[542398,138],[542404,192],[542405,3],[542414,138],[542420,192],[542421,3],[542426,192],[542427,3],[542436,138],[542442,192],[542443,3],[542448,138],[542458,192],[542459,3],[542464,192],[542465,3],[542470,138],[542480,192],[542481,3],[542486,138],[542492,192],[542493,3],[542502,138],[542508,138],[542514,192],[542515,3],[542524,192],[542525,3],[542530,192],[542531,3],[542536,192],[542537,3],[542546,192],[542547,3],[542552,192],[542553,3],[542558,192],[542559,3],[542568,138],[542574,138],[542580,138],[542590,138],[542596,138],[542602,138]],"inside":[[992952,91],[992958,91],[992964,227],[992965,2],[992974,91],[992980,227],[992981,2],[992986,227],[992987,2],[992996,227],[992997,2],[993002,227],[993003,2],[993008,91],[993018,227],[993019,2],[993024,91],[993030,91],[993040,227],[993041,2],[993046,91],[993052,227],[993053,2],[993062,91],[993068,91],[993074,227],[993075,2],[993084,91],[993090,227],[993091,2],[993096,91],[993106,227],[993107,2],[993112,227],[993113,2],[993118,91],[993128,91],[993134,91],[993140,91],[993150,91],[993156,91],[993162,91],[993172,227],[993173,2],[993178,227],[993179,2],[993184,227],[993185,2],[993194,227],[993195,2],[993200,227],[993201,2],[993206,227],[993207,2]]},"ranges":{"upper":[1122088,[[44,88],[236016,236060],[236544,237864],[238920,238964],[540496,541816],[938520,979968]]]},"layers":{"new":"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","lid":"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","high":"H4sIAAAAAAAC/22PsRWDMAxEcRUqe4qwRDq/xwYq0ooN6L0g66SgoArS+YzJS6Mn7j538hTfjxymeIw5LMnmvn8GbEuCZ9NU28RVcVYaK54gAQTZXL/hQSXb56KHnfdctvU38DJ4TJDWdrHoQc5vLj2wW1zPf7dYzjknm8/8GrDNCd5aVdvUVXVWG6ueoAEEWanf8KCS7XPRw857Ltv6G3gZPCZoa7vYUt+mf3JLe7epX45FVkcQAgAA","low":"H4sIAAAAAAAC/22PsRWDMAxEcZFHZ6jYAJZI5xlU0mhnBmAEXgoaN0E6nzF5afTE3edOXuL2SmGJ0qcwjTbP89Nhm0Z4Nk21TVwVZ6Wy4gkSQJBN5RseVLJtLnrY+cxlW3sDL4PHBKltN4se5Pzm0gO7x+P6d4/5mutgc07vDts6wDuKapu6qs5qZdUTNIAgK+UbHlSybS562PnMZVt7Ay+DxwStbTeby9v0T26u7zb1Cx8L+KkQAgAA","inset":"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","entryL":"H4sIAAAAAAAC/2VPsRHDIBBz88YbmIouxxDp0ngC+p/hd80iKXznLsYvvbmk0YEkJKF5SatoPpZV7MJ9/0yGu2sdO9tPkgx4LJLolaTArtHrb6k5S++Y6z0WG8Zci857A5dZtBl6iPR6j+f85lJzb8slvaXleqJe+Hg9J8XdtQK2n7ZZgfVEere5AQvYFm+pOUvvmOs9GhvGXI3OewOXabQpeoj0Vvztf6+G5t4vH1VnZhACAAA=","entryR":"H4sIAAAAAAAC/22PvQ0DMQiFrwPdBK6uizxEuuzgnhlovILnTXHSUSWYn7OiNE8GPr8HVBB2oHLhDjz1PN8be20zVe3qqyO7Xtgx2I7kqrNg7W/MrBvs6ms5nDusvpyZ9w6xGWcae05osJZjPr++MTO2lQMGtFK/SlMfr+dGXtvs8K6+ZHZlspKsTAcBI4IdXrdkW7Krr+VQ7rD6UmaOxZdSJR0k0262+m3yx7fm3dr9ANFRZ7sQAgAA","niche1":"H4sIAAAAAAAC/12QsQ3EMAhFL/JJaVOnhRnsFZgs3Uk3RYbKGFekjuAbzLlBNjy/j1y3630uddvXcxGr9/17Sb9jplW7eqIive4rFWep1F515ize+gxdZ7MXORI7ZK9E5tjBN5NIk57j1VnkwDN7fQa22duW2M/3+NsBhHb1xNZlYzlYNgMXEM5Sv7dgW7DZm3929kpkUvKO3+EwcKQNFjnwzF6fgX0AWYgHhRACAAA=","niche2":"H4sIAAAAAAAC/12RsQ3DMAwEDVCAW9ceQNxAWoGTpQuQITRVxkjhOqaepJg0D1M8/b/gdrwLUzvOnUmmXtdnE5uxU9VT/RpFTM99FGdHaaa6cxZ3fYdTZ7MvciQ6ZF+JzNXBm0mkieW4Oosc+Pz7+g5sv29V6vdcZ4dKz9djE5uxU9XT/tNBHZzl6cAEwtlqcw+2B5t9kSPRIfuuF9fkK6EcDhxpi0XO+sfZ13dgv08DPnEQAgAA","returnBody":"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","returnLow":"H4sIAAAAAAAC/22PsRWDMAxEcZFHZ08RClZI5xm0gBakYJYMwktB4wak8xmTR6Mn7j538hS/rxymKGMOa7K5778B25rg2TTVNnFVnJXGiidIAEE21294UMn2uehh5z2Xbf0NvAweE6S1XSx6kPOfSw/sErfz3yWWc87J5jt/BmxzgrdV1TZ1VZ3VxqonaABBVuo3PKhk+1z0sPOey7b+Bl4Gjwna2i621LfpQ25p7zb1ACXQC1QQAgAA","returnL":"H4sIAAAAAAAC/22SOQ6DMBBFWYQo6WntcIl0OVeaNLmIJa5Dk9JcwUIpaGgSz/I9QWlG9szjfRuIw6ub6ziM/Vwnqvv+rpLseZZr7uaVa5PUsXetsq6NUvNMWX5WZ9xV1no5J+EM1puQWc6gJ0tIS5KjVVnOYc/ZqzNml2HrpmYZjm+NVC+3axVlz7NNunkVqBuIDWADGULDhLKT7BewC1jr5ZyIM1hvROZkvBE1wBCQVthD7hb+eA/cO3dXeoereWeP5/3nWzCRu3nlqeuJ9WA9GXzLhLJO9ivYFaz12j/s7E3IdMZb/hIPg0daYTmHPWevzpj9AOa5+JAYAwAA","returnR":"H4sIAAAAAAAC/2VSMQ7DIBCLBFXG7JlTeES3vqtLl74kUp/D0vH4winqkCVLQ+580Hax4GxsB0LD6xQdDWMfHR+4ru+OdS9cwTItq9mz4tjPHtrZk2LhoJWz4GQKbesrOWwdWl+2zNoBzdjSWHOA0EqO+Pz6ghNtGpbT06Vh25EOPF8vHeleuEWnZTV5Utx2hHbySXHRabKz4GQKbesrOWQdWl+yzNoBzcjSSHOA0G76bf99yTjR5v32gsv7vYTjLYK7P24d6164gmWav96i3CS08XCIThTQBt1n02bTtr6Sw9ah9a0vHxpfNozmEC2taiWn/uutLzjRfgBf2ryzGAMAAA=="}};
 function patchLayer(name,raw){
  for(const [i,v] of splitKit.patches[name])raw[i]=v;
  if(name==='inside')return raw.buffer;
  const [length,ranges]=splitKit.ranges.upper;
  if(length!==raw.byteLength)throw Error('Wrong A mesh version');
  const out=new Uint8Array(length-ranges.reduce((s,[a,b])=>s+b-a,0));
  let start=0,offset=0;
  for(const [a,b] of ranges){out.set(raw.subarray(start,a),offset);offset+=a-start;start=b}
  out.set(raw.subarray(start),offset);return out.buffer
 }
 let openLeaf='',acTimer,wrapKitchen=false;
 const insetParts=new Set(['low','niche1','niche2','inset']);
 const wrapParts=new Set(['returnL','returnR','returnLow','returnBody']);
 function kitchenMode(wrap){
  resetLeaf();wrapKitchen=wrap;menu();display()
 }
 const pivots={returnL:[4060,1492,422,-1],returnR:[4060,1492,1188,1],returnLow:[3622,1492,340,-1],high:[3622,1880,340,-1],low:[3622,1492,340,-1],niche1:[4150,1242,422,-1],niche2:[4150,1242,1188,1],entryL:[6240,1800,1303,-1],entryR:[6240,1800,2167,1]};
 function setLeaf(o,v){
  const [x,y,z,sign]=pivots[o.name];
  const pivot=new THREE.Vector3(x,y,z);
  o.rotation.y=sign*v*Math.PI*(o.name.startsWith("entry")?85:90)/180;
  o.position.copy(pivot).applyEuler(o.rotation).negate().add(pivot);
  o.userData.turn=v;if(!gl)renderer.cache.delete(o)
 }
 function swing(name){
  cancelAnimationFrame(acTimer);openLeaf=openLeaf===name?'':name;menu();
  const list=scene.children.filter(o=>pivots[o.name]).map(o=>[o,o.userData.turn||0,+(o.name===openLeaf||openLeaf==='niche1'&&o.name==='niche2'||openLeaf==='returnL'&&o.name==='returnR')]);
  const start=performance.now(),sequence=list.some(([,a,b])=>a&&!b)&&!!openLeaf;
  function update(time){
   const f=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1,(time-start)/(sequence?710:425));
   for(const [o,a,b] of list){
    const t=sequence?Math.min(1,Math.max(0,2*f-b)):f;
    setLeaf(o,a+(b-a)*(.5-.5*Math.cos(Math.PI*t)))
   }
   display();if(f<1)acTimer=requestAnimationFrame(update)
  }
  acTimer=requestAnimationFrame(update)
 }
 function airView(closeup=false){
  if(!scene||active!==0||tropical||!msg.hidden)return;
  preset(2);service=targetZone='ac';room='kitchen';
  cam.position.set(...(closeup?[3250,1720,1740]:[2240,1470,1260]));
  controls.target.set(...(closeup?[3920,1780,502]:[4210,1460,1210]));
  cam.fov=closeup?Math.min(98,Math.max(57,55/cam.aspect)):Math.min(100,Math.max(63,60/cam.aspect));
  cam.updateProjectionMatrix();controls.update();menu();display()
 }
 function entryView(){
  if(!scene||active!==0||tropical||!msg.hidden)return;
  preset(2);service='storage';room=targetZone='hall';
  cam.position.set(4850,1650,1740);controls.target.set(6400,1770,1730);
  cam.fov=Math.min(98,Math.max(47,49/cam.aspect));
  cam.updateProjectionMatrix();controls.update();menu();display()
 }
 function resetLeaf(){
  cancelAnimationFrame(acTimer);openLeaf='';
  if(scene)for(const o of scene.children)if(pivots[o.name])setLeaf(o,0)
 }
 async function mesh(name,body,cutSide=false,cut=false){
  const bytes=Uint8Array.from(atob(body),c=>c.charCodeAt(0));
  const raw=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();const data=new DataView(cut?patchLayer(name,new Uint8Array(raw)):raw);
  const count=data.byteLength/22,emit=new Float32Array(count*3),positions=new Float32Array(count*9),rgb=new Uint8Array(count*9),tones=gl?null:new Uint32Array(count*3);
  const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3();
  for(let i=0,k=0;i<count;i++,k+=22){
   for(let j=0;j<9;j++)positions[i*9+j]=data.getInt16(k+j*2,true);
   a.fromArray(positions,i*9);b.fromArray(positions,i*9+3);c.fromArray(positions,i*9+6);
   b.sub(a).cross(c.sub(a)).normalize();
   const gain=.90+b.y*.10+b.z*.065-b.x*.054;
   for(let j=0;j<9;j++)rgb[i*9+j]=Math.min(255,Math.round(data.getUint8(k+18+j%3)*gain));
   if(data.getUint8(k+21)===3)emit.fill(1,i*3,i*3+3);
   if(!gl){tones[i*3]=data.getUint32(k+18)>>>8;tones[i*3+2]=data.getUint8(k+21)}
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('glow',new THREE.BufferAttribute(emit,1));
  geo.setAttribute('position',new THREE.BufferAttribute(positions,3));
  geo.setAttribute('color',new THREE.BufferAttribute(rgb,3,true));
  const film=name==='film'||name==='clear';
  const o=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({vertexColors:true,transparent:film,opacity:film?.26:1,depthWrite:!film}));
  lit(o.material,0,cutSide);if(tones)o.userData.tones=tones;
  o.name=name;o.userData.source=data;return o
 }
 async function build(key){
  await load(key);
  const s=new THREE.Scene();
  for(const [name,body] of Object.entries(houseData[key]))s.add(await mesh(name,body,key,key==='a'&&['upper','inside'].includes(name)));
  if(key==='a')for(const [name,body] of Object.entries(splitKit.layers))s.add(await mesh(name,body,key));
  s.background=new THREE.Color(0xdee9e4);
  fittings(s,key);mount(s,key);s.userData.pools=lightPools(key);return s
 }
 const local=(ru,eng)=>en?eng:ru;
 let tropical=false,closed=false,service='';
 let furniture='rest',room='',drag,touched=false;
 const names={
  bed:[local('Разложить диван','Open bed'),local('Сложить кровать','Fold bed')],
  laptop:[local('Стол у дивана','Sofa desk'),local('Убрать стол','Stow desk')],
  closet:[local('Открыть шкаф','Open wardrobe'),local('Закрыть шкаф','Close wardrobe')],
  pull:[local('Стол из шкафа','Pull-out table'),local('Задвинуть','Slide back')],
  drawer:[local('Ящик подиума','Platform drawer'),local('Задвинуть','Slide back')],
  dine:[local('Обеденный стол','Dining table'),local('Сложить стол','Fold table')],
  kitchen:[local('Кухня','Kitchen')],bath:[local('Санузел','Bathroom')],hall:[local('Прихожая','Entry')]
 };
 const zones=['bed','closet','dine','kitchen','bath','hall'];
 const options={bed:['bed','laptop','drawer'],closet:['closet','pull'],dine:['dine']};
 const locationOf=k=>({bed:[600,800,1140],laptop:[1210,970,1150],drawer:[2090,190,1400],closet:[1920,1260,600],pull:[1910,820,1130],dine:[2590,820,1870],kitchen:[3550,950,350],bath:[5800,710,650],hall:active?[3990,450,1780]:[5410,450,1790]})[k];
 const cameraFor=k=>({
 bed:[[3050,1460,1450],[810,850,1040],61],
 laptop:[[2790,1540,1830],[1120,791,1000],61],
 drawer:[[3410,1420,1020],[1860,265,1310],68],
 closet:[[1950,1260,2090],[1900,1350,410],79],
 pull:[[3350,1530,2020],[1930,720,1000],67],
 dine:[[2650,1410,730],[2600,890,1900],82],
 kitchen:[[3370,1280,2090],[3360,1100,220],70],
 bath:active===2?[[4840,1530,1070],[6140,810,1000],87]:active?[[4870,1490,1190],[6260,790,840],83]:[[5020,1450,1120],[6210,870,480],87],
 hall:active?[[2810,1490,1450],[4480,1090,1640],66]:[[3840,1500,1510],[6260,980,1730],57]
 })[k];
 const style=document.createElement('style');
 style.textContent=`
 #model .pin{position:absolute;z-index:2;border:0;background:none;transform:translate(-50%,-50%);display:grid;place-items:center;width:44px;height:44px;padding:0;cursor:pointer}
 #model .pin[hidden],#model .walk[hidden],#model .cue[hidden]{display:none}
 #model .pin b{display:grid;place-items:center;color:white;font:600 19px/1 system-ui;border:2px solid white;background:#175444;width:30px;height:30px;border-radius:100%;box-shadow:0 0 0 6px #ffffff69,0 1px 10px #153a3099}
 #model .pin:is(:hover,:focus-visible,[aria-pressed=true]) b{background:#a24823;box-shadow:0 0 0 7px #fff9}
 .pin span,.cue{position:absolute;font:600 13px/1.2 system-ui;border-radius:8px;padding:7px 10px;color:white;background:#173c33ee;pointer-events:none}
 .pin span{display:none;white-space:nowrap;bottom:46px}
 #model .pin:is(:hover,:focus-visible) {z-index:5}
 #model .pin:is(:hover,:focus-visible) span{display:block}
 .walk{position:absolute;bottom:8px;left:5px;right:5px;display:flex;justify-content:center;gap:4px;flex-wrap:wrap}
 #model .walk button{font:600 13px/1.15 system-ui;color:#133e32;background:#fffffff2;border:0;border-radius:9px;padding:11px;box-shadow:0 1px 6px #1234;cursor:pointer}
 #model .walk button:is(:hover,[aria-pressed=true]){background:#175444;color:white}
 .cue{top:9px;left:50%;transform:translateX(-50%);width:max-content;max-width:94%;text-align:center}
 @media(max-width:550px){#model .walk button{font-size:12px;padding:10px 7px}#model .pin b{width:26px;height:26px}.cue{font-size:12px}}
 `;
 document.head.append(style);
 // All units in millimetres. Illustrative light pools, not a photometric calculation.
 const levels=['day','cozy','work','path'];
 const selectLight=document.createElement('select');
 selectLight.id='lightScene';selectLight.setAttribute('aria-label',local('Сценарий света','Lighting scene'));
 (en?['Day','Evening','Work','Night']:['День','Вечер','Работа','Ночь']).forEach((name,i)=>selectLight.add(new Option(name,levels[i])));
 document.getElementById('season').after(selectLight);
 style.textContent+=`
 #tools #lightScene{font:600 14px system-ui;color:#634318;background:#fff3da;border:1px solid #c8a566;border-radius:20px;padding:8px}
 @media(max-width:610px){#tools #lightScene{font-size:12px;padding:6px}}
 @media(max-width:510px),(max-height:510px){#orbit #tools{display:flex;flex-wrap:nowrap;overflow:auto;justify-content:flex-start;width:100%;flex-shrink:0;padding:2px}#tools>*{flex-shrink:0}#orbit #tools #lightScene{order:-1}#orbit #tools button{font-size:12px;padding:8px 7px;white-space:nowrap}}
 `;
 style.textContent+=`
 @media(max-width:615px) and (min-height:511px){
 #orbit #tools{display:grid;width:100%;max-width:420px;margin:auto;grid-template-columns:repeat(12,minmax(0,1fr));gap:4px;overflow:visible}
 #orbit #tools button{grid-column:span 3;font-size:12px;padding:8px 0;min-height:34px}
 #orbit #tools #lightScene,#orbit #tools #profiles,#orbit #tools #liveFinish{order:0;grid-column:span 4;min-width:0;width:100%;max-width:none;font-size:12px;padding:6px 2px;min-height:34px}
 }
 `;
 const sceneLight={value:0};
 selectLight.onchange=()=>{state.light=selectLight.value;sceneLight.value=levels.indexOf(state.light);if(service==='sign')menu();display()};
 // Pools are keyed to the actual positions of table, sofa, entry and platforms.
 const pools=[
 // centre, fall-off radii, evening, work, night
 [820,1260,220,860,830,790,.82,.07,0],
 [805,995,2040,780,610,480,.50,.05,0],
 [2650,1140,1720,890,1390,790,.76,1.04,0],
 [3230,1090,278,1690,780,605,.54,1.22,0],
 [1640,95,1320,340,240,1010,.2,.08,.76],
 [3260,70,700,1260,220,490,.1,.08,.58],
 [4050,155,1410,920,385,860,.13,.09,.41],
 [5580,160,1080,1120,370,1060,.22,.12,.48],
 [5590,1400,710,990,1020,860,.43,.47,0],
 [6050,1100,1750,650,970,690,.34,.32,0],
 // exterior
 [1030,920,3545,1160,1740,1300,.89,.30,0],
 [5530,1010,3340,1220,1720,1070,.86,.26,0],
 [3350,550,3040,900,1400,1000,.38,.31,.12],
 [3390,-270,5290,1270,480,760,.75,.68,.62],
 [7310,-270,3880,700,500,740,.75,.68,.62]
 ];
 const markers=[[-850,600],[-850,2080],[7500,715],[7500,2310],[1350,-800],[5360,-800]];
 for(const [x,z] of markers)pools.push([x,-580,z,610,240,610,.76,.46,.46]);
 pools.push([1110,2240,2420,1180,710,450,.64,.23,0],[5580,2200,2420,1160,780,470,.71,.26,0]);
 const stairCentre=key=>key==='a'?3061:key==='d'?4119:3880;
 const lightPools=key=>pools.map(v=>v[0]===7310?[v[0],v[1],stairCentre(key),...v.slice(3)]:v);
 const formula=key=>lightPools(key).map(([x,y,z,w,h,d,e,t,n],i)=>
   (i===0?'if(interior){':i===10?'}else{':'')+' energy+=poolAt(vRoom,vec3('+[x,y,z].join(',')+'),vec3('+[w,h,d].join(',')+'))*(level<1.5?'+e.toFixed(2)+':(level<2.5?'+t.toFixed(2)+':'+n.toFixed(2)+'));').join('\n')+'}';
 function lit(mat,kind=0,sideEntry=false){
  if(!gl)return mat;
  mat.customProgramCacheKey=()=> 'room-light-v1-'+kind+sideEntry;
  mat.onBeforeCompile=shader=>{
   shader.uniforms.level=sceneLight;
   shader.vertexShader='varying vec3 vRoom;attribute float glow;varying float emitter;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vRoom=(modelMatrix*vec4(position,1.)).xyz;emitter=glow;');
   shader.fragmentShader='uniform float level;varying vec3 vRoom;varying float emitter;float poolAt(vec3 p,vec3 q,vec3 r){vec3 a=(p-q)/r;float v=1./(1.+dot(a,a));return v*v;}\n'+shader.fragmentShader.replace('#include <tonemapping_fragment>',`
    if(level>0.5){
     bool interior=vRoom.x>=-1.&&vRoom.x<=6621.&&vRoom.z>=-1.&&vRoom.z<=2171.&&vRoom.y<=2310.;
     float energy=0.;
     ${formula(sideEntry)}
     if(vRoom.y>2410.||(vRoom.z>2450.&&vRoom.y>2480.-(vRoom.z-2450.)*.105))energy=0.;
     vec3 base=level>2.5?vec3(.145,.181,.25):vec3(.31,.36,.46);
     vec3 tint=level>2.5?vec3(1.25,.73,.29):(level>1.5&&interior?vec3(.99,.93,.83):vec3(1.23,.85,.48));
     gl_FragColor.rgb*=base+tint*min(energy,1.06);
     if(emitter>.5&&(level<2.5||vRoom.y<300.)&&(level<1.5||level>2.5||!interior||vRoom.x>2000.)){
      gl_FragColor.rgb=level>1.5&&level<2.5&&interior?vec3(1.,.96,.84):vec3(1.,.823,.54);
     }
    }
    #include <tonemapping_fragment>`)
  };return mat
 }
 function fittings(s,key){
  function block(name,x,y,z,w,h,d,on){
   const geo=new THREE.BoxGeometry(w,h,d),count=geo.attributes.position.count;
   geo.setAttribute('glow',new THREE.BufferAttribute(new Float32Array(count).fill(+on),1));
   const color=on?0xffefd2:0x394340;
   const obj=new THREE.Mesh(geo,lit(new THREE.MeshBasicMaterial({color}),1,key));obj.position.set(x+w/2,y+h/2,z+d/2);obj.name=name;
   if(!gl){const tones=new Uint32Array(geo.index.count);for(let i=0;i<tones.length;i+=3){tones[i]=color;tones[i+2]=on?3:0}obj.userData.tones=tones}
   s.add(obj)
  }
  for(const x of [280,4750]){
   block('beamLight',x,2395,2452,1640,18,28,false);block('beamLight',x+6,2390,2453,1628,6,19,true);
   block('beamLight',x,2152,4697,1640,18,28,false);block('beamLight',x+6,2147,4698,1628,6,19,true);
  }
  for(const [x,z] of markers){
   block('pathLight',x-32,-630,z-32,64,430,64,false);
   block('pathLight',x-50,-242,z-50,100,22,100,true);
   block('pathLight',x-62,-220,z-62,124,36,124,false)
  }
  for(let i=0;i<3;i++){
   block('stairLight',2365,-239-150*i,5119.5+i*320,2050,11,2,true);
   block('stairLight',7123+i*320,-239-150*i,stairCentre(key)-500,2,11,1000,true)
  }
 }

 const cue=document.createElement('div'),bar=document.createElement('div');
 cue.className='cue';cue.setAttribute('role','status');bar.className='walk';stage.append(cue,bar);
 cue.hidden=bar.hidden=true;
 const label=k=>tropical&&k==='bed'?local('Кровать','Bed'):names[k][+(k===furniture)];
 const pins={};
 for(const k of Object.keys(names)){
  const el=document.createElement('button');el.type='button';el.className='pin';el.dataset.pin=k;el.hidden=true;
  el.innerHTML='<b aria-hidden="true"></b><span></span>';el.onclick=()=>visit(k);
  pins[k]=el;stage.append(el)
 }
 const fast=document.createElement('div');fast.id='fast';stage.before(fast);
 const scenesRu=['Диван','Шкаф','Стол','Кухня','Санузел','Прихожая','Стирка'];
 const scenesEn=['Sofa','Wardrobe','Dining','Kitchen','Bathroom','Entry','Laundry'];
 let targetZone='';
 [...zones,'wash'].forEach((key,i)=>{
  const btn=document.createElement('button');btn.textContent=(en?scenesEn:scenesRu)[i];btn.dataset.scene=key;
  btn.onclick=()=>{if(!scene||!msg.hidden)return;preset(2);visit(key,true)};
  fast.append(btn)
 });
 const art=[[[[20,265],[20,25],[110,25],[114.626,25.085],[119.127,25.337],[123.502,25.754],[127.75,26.334],[131.869,27.074],[135.857,27.973],[139.714,29.027],[143.438,30.234],[147.026,31.593],[150.479,33.099],[153.793,34.752],[156.969,36.549],[160.004,38.487],[162.896,40.564],[165.646,42.777],[168.25,45.125],[170.708,47.605],[173.018,50.214],[175.178,52.95],[177.188,55.811],[179.045,58.794],[180.748,61.897],[182.296,65.117],[183.688,68.453],[184.921,71.902],[185.994,75.461],[186.906,79.128],[187.656,82.9],[188.242,86.776],[188.662,90.753],[188.915,94.829],[189.0,99.0],[188.942,102.516],[188.767,105.938],[188.478,109.268],[188.074,112.506],[187.558,115.652],[186.93,118.707],[186.192,121.672],[185.344,124.547],[184.387,127.332],[183.324,130.029],[182.154,132.637],[180.879,135.158],[179.5,137.592],[178.018,139.939],[176.434,142.2],[174.75,144.375],[172.966,146.465],[171.083,148.471],[169.104,150.394],[167.027,152.232],[164.856,153.988],[162.59,155.662],[160.232,157.255],[157.781,158.766],[155.24,160.196],[152.609,161.547],[149.889,162.818],[147.082,164.01],[144.188,165.124],[141.209,166.159],[138.146,167.118],[135.0,168.0],[203,265],[161,265],[98,173],[55,173],[55,265]],[[55,56],[55,142],[107,142],[109.686,141.962],[112.307,141.847],[114.86,141.654],[117.346,141.383],[119.761,141.033],[122.106,140.603],[124.379,140.092],[126.578,139.5],[128.703,138.826],[130.751,138.069],[132.723,137.229],[134.615,136.305],[136.428,135.295],[138.16,134.2],[139.809,133.019],[141.375,131.75],[142.856,130.393],[144.25,128.948],[145.557,127.414],[146.775,125.789],[147.903,124.074],[148.94,122.267],[149.884,120.367],[150.734,118.375],[151.489,116.289],[152.148,114.108],[152.708,111.833],[153.17,109.461],[153.531,106.993],[153.791,104.427],[153.947,101.763],[154.0,99.0],[153.947,96.325],[153.791,93.738],[153.531,91.238],[153.17,88.826],[152.708,86.501],[152.148,84.263],[151.489,82.112],[150.734,80.047],[149.884,78.069],[148.94,76.177],[147.903,74.371],[146.775,72.65],[145.557,71.016],[144.25,69.467],[142.856,68.003],[141.375,66.625],[139.809,65.332],[138.16,64.123],[136.428,62.999],[134.615,61.959],[132.723,61.004],[130.751,60.132],[128.703,59.345],[126.578,58.641],[124.379,58.02],[122.106,57.483],[119.761,57.029],[117.346,56.658],[114.86,56.37],[112.307,56.164],[109.686,56.041],[107.0,56.0]]],[[[395.0,181.0],[394.862,185.934],[394.447,190.853],[393.757,195.741],[392.794,200.582],[391.561,205.362],[390.062,210.065],[388.301,214.676],[386.285,219.182],[384.02,223.567],[381.512,227.819],[378.769,231.923],[375.801,235.867],[372.617,239.638],[369.225,243.225],[365.638,246.617],[361.867,249.801],[357.923,252.769],[353.819,255.512],[349.567,258.02],[345.182,260.285],[340.676,262.301],[336.065,264.062],[331.362,265.561],[326.582,266.794],[321.741,267.757],[316.853,268.447],[311.934,268.862],[307.0,269.0],[302.066,268.862],[297.147,268.447],[292.259,267.757],[287.418,266.794],[282.638,265.561],[277.935,264.062],[273.324,262.301],[268.818,260.285],[264.433,258.02],[260.181,255.512],[256.077,252.769],[252.133,249.801],[248.362,246.617],[244.775,243.225],[241.383,239.638],[238.199,235.867],[235.231,231.923],[232.488,227.819],[229.98,223.567],[227.715,219.182],[225.699,214.676],[223.938,210.065],[222.439,205.362],[221.206,200.582],[220.243,195.741],[219.553,190.853],[219.138,185.934],[219.0,181.0],[219.138,176.066],[219.553,171.147],[220.243,166.259],[221.206,161.418],[222.439,156.638],[223.938,151.935],[225.699,147.324],[227.715,142.818],[229.98,138.433],[232.488,134.181],[235.231,130.077],[238.199,126.133],[241.383,122.362],[244.775,118.775],[248.362,115.383],[252.133,112.199],[256.077,109.231],[260.181,106.488],[264.433,103.98],[268.818,101.715],[273.324,99.699],[277.935,97.938],[282.638,96.439],[287.418,95.206],[292.259,94.243],[297.147,93.553],[302.066,93.138],[307.0,93.0],[311.934,93.138],[316.853,93.553],[321.741,94.243],[326.582,95.206],[331.362,96.439],[336.065,97.938],[340.676,99.699],[345.182,101.715],[349.567,103.98],[353.819,106.488],[357.923,109.231],[361.867,112.199],[365.638,115.383],[369.225,118.775],[372.617,122.362],[375.801,126.133],[378.769,130.077],[381.512,134.181],[384.02,138.433],[386.285,142.818],[388.301,147.324],[390.062,151.935],[391.561,156.638],[392.794,161.418],[393.757,166.259],[394.447,171.147],[394.862,176.066]],[[362.0,181.0],[361.913,184.252],[361.654,187.494],[361.223,190.715],[360.621,193.906],[359.85,197.056],[358.914,200.156],[357.813,203.196],[356.553,206.165],[355.137,209.056],[353.57,211.858],[351.856,214.563],[350.001,217.162],[348.01,219.648],[345.891,222.012],[343.649,224.247],[341.292,226.346],[338.827,228.303],[336.262,230.11],[333.605,231.763],[330.864,233.256],[328.048,234.585],[325.165,235.745],[322.226,236.733],[319.239,237.546],[316.213,238.181],[313.158,238.635],[310.084,238.909],[307.0,239.0],[303.916,238.909],[300.842,238.635],[297.787,238.181],[294.761,237.546],[291.774,236.733],[288.835,235.745],[285.952,234.585],[283.136,233.256],[280.395,231.763],[277.738,230.11],[275.173,228.303],[272.708,226.346],[270.351,224.247],[268.109,222.012],[265.99,219.648],[263.999,217.162],[262.144,214.563],[260.43,211.858],[258.863,209.056],[257.447,206.165],[256.187,203.196],[255.086,200.156],[254.15,197.056],[253.379,193.906],[252.777,190.715],[252.346,187.494],[252.087,184.252],[252.0,181.0],[252.087,177.748],[252.346,174.506],[252.777,171.285],[253.379,168.094],[254.15,164.944],[255.086,161.844],[256.187,158.804],[257.447,155.835],[258.863,152.944],[260.43,150.142],[262.144,147.437],[263.999,144.838],[265.99,142.352],[268.109,139.988],[270.351,137.753],[272.708,135.654],[275.173,133.697],[277.738,131.89],[280.395,130.237],[283.136,128.744],[285.952,127.415],[288.835,126.255],[291.774,125.267],[294.761,124.454],[297.787,123.819],[300.842,123.365],[303.916,123.091],[307.0,123.0],[310.084,123.091],[313.158,123.365],[316.213,123.819],[319.239,124.454],[322.226,125.267],[325.165,126.255],[328.048,127.415],[330.864,128.744],[333.605,130.237],[336.262,131.89],[338.827,133.697],[341.292,135.654],[343.649,137.753],[345.891,139.988],[348.01,142.352],[350.001,144.838],[351.856,147.437],[353.57,150.142],[355.137,152.944],[356.553,155.835],[357.813,158.804],[358.914,161.844],[359.85,164.944],[360.621,168.094],[361.223,171.285],[361.654,174.506],[361.913,177.748]]],[[[429,265],[429,97],[461,97],[461,120],[462.057,118.427],[463.167,116.895],[464.326,115.406],[465.535,113.959],[466.793,112.555],[468.097,111.196],[469.448,109.88],[470.844,108.609],[472.284,107.384],[473.766,106.205],[475.29,105.072],[476.855,103.986],[478.46,102.948],[480.103,101.958],[481.783,101.017],[483.5,100.125],[485.252,99.283],[487.038,98.491],[488.856,97.75],[490.707,97.061],[492.588,96.423],[494.5,95.838],[496.439,95.306],[498.406,94.828],[500.4,94.404],[502.418,94.035],[504.461,93.721],[506.527,93.463],[508.615,93.261],[510.724,93.116],[512.853,93.029],[515.0,93.0],[518.978,93.076],[522.85,93.304],[526.613,93.682],[530.268,94.211],[533.811,94.889],[537.243,95.716],[540.561,96.691],[543.766,97.812],[546.854,99.081],[549.825,100.495],[552.679,102.054],[555.412,103.758],[558.025,105.605],[560.515,107.595],[562.883,109.727],[565.125,112.0],[567.241,114.414],[569.231,116.968],[571.091,119.661],[572.822,122.492],[574.422,125.461],[575.889,128.567],[577.223,131.81],[578.422,135.188],[579.484,138.7],[580.409,142.347],[581.196,146.127],[581.842,150.039],[582.347,154.083],[582.709,158.259],[582.927,162.565],[583.0,167.0],[583,265],[550,265],[550,172],[549.959,168.868],[549.836,165.847],[549.631,162.935],[549.344,160.133],[548.975,157.439],[548.523,154.853],[547.99,152.373],[547.375,150.0],[546.678,147.732],[545.898,145.569],[545.037,143.51],[544.094,141.555],[543.068,139.702],[541.961,137.95],[540.771,136.3],[539.5,134.75],[538.146,133.3],[536.711,131.948],[535.193,130.695],[533.594,129.539],[531.912,128.48],[530.148,127.517],[528.303,126.649],[526.375,125.875],[524.365,125.195],[522.273,124.608],[520.1,124.114],[517.844,123.711],[515.506,123.399],[513.086,123.177],[510.584,123.044],[508.0,123.0],[505.405,123.058],[502.869,123.232],[500.395,123.521],[497.984,123.922],[495.638,124.434],[493.357,125.057],[491.144,125.787],[489.0,126.625],[486.926,127.568],[484.924,128.615],[482.995,129.765],[481.141,131.016],[479.363,132.366],[477.662,133.814],[476.041,135.36],[474.5,137.0],[473.041,138.734],[471.666,140.561],[470.376,142.478],[469.172,144.484],[468.056,146.579],[467.029,148.76],[466.094,151.026],[465.25,153.375],[464.5,155.806],[463.846,158.318],[463.288,160.909],[462.828,163.578],[462.468,166.323],[462.209,169.143],[462.052,172.035],[462.0,175.0],[462,265]]],[[[753,119],[753,25],[786,25],[786,265],[754,265],[754,241],[752.849,242.664],[751.646,244.281],[750.391,245.85],[749.086,247.371],[747.731,248.844],[746.327,250.268],[744.875,251.643],[743.375,252.969],[741.828,254.245],[740.235,255.47],[738.597,256.645],[736.914,257.77],[735.187,258.842],[733.417,259.864],[731.604,260.833],[729.75,261.75],[727.855,262.614],[725.919,263.425],[723.944,264.183],[721.93,264.887],[719.878,265.536],[717.788,266.131],[715.662,266.671],[713.5,267.156],[711.303,267.585],[709.071,267.958],[706.806,268.275],[704.508,268.535],[702.177,268.738],[699.815,268.883],[697.423,268.971],[695.0,269.0],[690.718,268.895],[686.499,268.583],[682.348,268.067],[678.27,267.352],[674.269,266.44],[670.351,265.335],[666.52,264.041],[662.781,262.562],[659.139,260.902],[655.598,259.063],[652.164,257.051],[648.84,254.867],[645.632,252.517],[642.544,250.003],[639.582,247.329],[636.75,244.5],[634.053,241.518],[631.495,238.388],[629.081,235.112],[626.816,231.695],[624.706,228.141],[622.753,224.452],[620.965,220.633],[619.344,216.688],[617.896,212.619],[616.625,208.431],[615.538,204.127],[614.637,199.711],[613.928,195.187],[613.416,190.558],[613.105,185.828],[613.0,181.0],[613.102,176.26],[613.405,171.607],[613.904,167.044],[614.596,162.576],[615.476,158.207],[616.54,153.941],[617.784,149.782],[619.203,145.734],[620.794,141.803],[622.552,137.991],[624.473,134.303],[626.553,130.744],[628.787,127.317],[631.172,124.028],[633.702,120.879],[636.375,117.875],[639.185,115.021],[642.129,112.32],[645.202,109.777],[648.4,107.396],[651.719,105.182],[655.155,103.138],[658.703,101.269],[662.359,99.578],[666.12,98.071],[669.98,96.751],[673.935,95.622],[677.982,94.689],[682.117,93.957],[686.334,93.428],[690.63,93.108],[695.0,93.0],[697.332,93.026],[699.639,93.105],[701.922,93.236],[704.178,93.42],[706.407,93.655],[708.608,93.943],[710.78,94.282],[712.922,94.672],[715.033,95.113],[717.113,95.606],[719.16,96.15],[721.174,96.744],[723.153,97.389],[725.097,98.084],[727.005,98.83],[728.875,99.625],[730.707,100.47],[732.501,101.365],[734.254,102.309],[735.967,103.303],[737.638,104.345],[739.266,105.437],[740.85,106.577],[742.391,107.766],[743.885,109.003],[745.334,110.288],[746.735,111.621],[748.088,113.002],[749.392,114.431],[750.646,115.906],[751.849,117.43]],[[754.0,181.0],[753.915,184.252],[753.66,187.494],[753.237,190.715],[752.646,193.906],[751.89,197.056],[750.97,200.156],[749.889,203.196],[748.652,206.165],[747.262,209.056],[745.723,211.858],[744.04,214.563],[742.219,217.162],[740.265,219.648],[738.184,222.012],[735.983,224.247],[733.668,226.346],[731.248,228.303],[728.73,230.11],[726.121,231.763],[723.43,233.256],[720.665,234.585],[717.835,235.745],[714.949,236.733],[712.016,237.546],[709.045,238.181],[706.046,238.635],[703.028,238.909],[700.0,239.0],[696.972,238.909],[693.954,238.635],[690.955,238.181],[687.984,237.546],[685.051,236.733],[682.165,235.745],[679.335,234.585],[676.57,233.256],[673.879,231.763],[671.27,230.11],[668.752,228.303],[666.332,226.346],[664.017,224.247],[661.816,222.012],[659.735,219.648],[657.781,217.162],[655.96,214.563],[654.277,211.858],[652.738,209.056],[651.348,206.165],[650.111,203.196],[649.03,200.156],[648.11,197.056],[647.354,193.906],[646.763,190.715],[646.34,187.494],[646.085,184.252],[646.0,181.0],[646.085,177.748],[646.34,174.506],[646.763,171.285],[647.354,168.094],[648.11,164.944],[649.03,161.844],[650.111,158.804],[651.348,155.835],[652.738,152.944],[654.277,150.142],[655.96,147.437],[657.781,144.838],[659.735,142.352],[661.816,139.988],[664.017,137.753],[666.332,135.654],[668.752,133.697],[671.27,131.89],[673.879,130.237],[676.57,128.744],[679.335,127.415],[682.165,126.255],[685.051,125.267],[687.984,124.454],[690.955,123.819],[693.954,123.365],[696.972,123.091],[700.0,123.0],[703.028,123.091],[706.046,123.365],[709.045,123.819],[712.016,124.454],[714.949,125.267],[717.835,126.255],[720.665,127.415],[723.43,128.744],[726.121,130.237],[728.73,131.89],[731.248,133.697],[733.668,135.654],[735.983,137.753],[738.184,139.988],[740.265,142.352],[742.219,144.838],[744.04,147.437],[745.723,150.142],[747.262,152.944],[748.652,155.835],[749.889,158.804],[750.97,161.844],[751.89,164.944],[752.646,168.094],[753.237,171.285],[753.66,174.506],[753.915,177.748]]],[[[953,119],[953,97],[986,97],[986,265],[954,265],[954,241],[952.849,242.664],[951.646,244.281],[950.391,245.85],[949.086,247.371],[947.731,248.844],[946.327,250.268],[944.875,251.643],[943.375,252.969],[941.828,254.245],[940.235,255.47],[938.597,256.645],[936.914,257.77],[935.187,258.842],[933.417,259.864],[931.604,260.833],[929.75,261.75],[927.855,262.614],[925.919,263.425],[923.944,264.183],[921.93,264.887],[919.878,265.536],[917.788,266.131],[915.662,266.671],[913.5,267.156],[911.303,267.585],[909.071,267.958],[906.806,268.275],[904.508,268.535],[902.177,268.738],[899.815,268.883],[897.423,268.971],[895.0,269.0],[890.718,268.895],[886.499,268.583],[882.348,268.067],[878.27,267.352],[874.269,266.44],[870.351,265.335],[866.52,264.041],[862.781,262.562],[859.139,260.902],[855.598,259.063],[852.164,257.051],[848.84,254.867],[845.632,252.517],[842.544,250.003],[839.582,247.329],[836.75,244.5],[834.053,241.518],[831.495,238.388],[829.081,235.112],[826.816,231.695],[824.706,228.141],[822.753,224.452],[820.965,220.633],[819.344,216.688],[817.896,212.619],[816.625,208.431],[815.538,204.127],[814.637,199.711],[813.928,195.187],[813.416,190.558],[813.105,185.828],[813.0,181.0],[813.102,176.26],[813.405,171.607],[813.904,167.044],[814.596,162.576],[815.476,158.207],[816.54,153.941],[817.784,149.782],[819.203,145.734],[820.794,141.803],[822.552,137.991],[824.473,134.303],[826.553,130.744],[828.787,127.317],[831.172,124.028],[833.702,120.879],[836.375,117.875],[839.185,115.021],[842.129,112.32],[845.202,109.777],[848.4,107.396],[851.719,105.182],[855.155,103.138],[858.703,101.269],[862.359,99.578],[866.12,98.071],[869.98,96.751],[873.935,95.622],[877.982,94.689],[882.117,93.957],[886.334,93.428],[890.63,93.108],[895.0,93.0],[897.332,93.026],[899.639,93.105],[901.922,93.236],[904.178,93.42],[906.407,93.655],[908.608,93.943],[910.78,94.282],[912.922,94.672],[915.033,95.113],[917.113,95.606],[919.16,96.15],[921.174,96.744],[923.153,97.389],[925.097,98.084],[927.005,98.83],[928.875,99.625],[930.707,100.47],[932.501,101.365],[934.254,102.309],[935.967,103.303],[937.638,104.345],[939.266,105.437],[940.85,106.577],[942.391,107.766],[943.885,109.003],[945.334,110.288],[946.735,111.621],[948.088,113.002],[949.392,114.431],[950.646,115.906],[951.849,117.43]],[[954.0,181.0],[953.915,184.252],[953.66,187.494],[953.237,190.715],[952.646,193.906],[951.89,197.056],[950.97,200.156],[949.889,203.196],[948.652,206.165],[947.262,209.056],[945.723,211.858],[944.04,214.563],[942.219,217.162],[940.265,219.648],[938.184,222.012],[935.983,224.247],[933.668,226.346],[931.248,228.303],[928.73,230.11],[926.121,231.763],[923.43,233.256],[920.665,234.585],[917.835,235.745],[914.949,236.733],[912.016,237.546],[909.045,238.181],[906.046,238.635],[903.028,238.909],[900.0,239.0],[896.972,238.909],[893.954,238.635],[890.955,238.181],[887.984,237.546],[885.051,236.733],[882.165,235.745],[879.335,234.585],[876.57,233.256],[873.879,231.763],[871.27,230.11],[868.752,228.303],[866.332,226.346],[864.017,224.247],[861.816,222.012],[859.735,219.648],[857.781,217.162],[855.96,214.563],[854.277,211.858],[852.738,209.056],[851.348,206.165],[850.111,203.196],[849.03,200.156],[848.11,197.056],[847.354,193.906],[846.763,190.715],[846.34,187.494],[846.085,184.252],[846.0,181.0],[846.085,177.748],[846.34,174.506],[846.763,171.285],[847.354,168.094],[848.11,164.944],[849.03,161.844],[850.111,158.804],[851.348,155.835],[852.738,152.944],[854.277,150.142],[855.96,147.437],[857.781,144.838],[859.735,142.352],[861.816,139.988],[864.017,137.753],[866.332,135.654],[868.752,133.697],[871.27,131.89],[873.879,130.237],[876.57,128.744],[879.335,127.415],[882.165,126.255],[885.051,125.267],[887.984,124.454],[890.955,123.819],[893.954,123.365],[896.972,123.091],[900.0,123.0],[903.028,123.091],[906.046,123.365],[909.045,123.819],[912.016,124.454],[914.949,125.267],[917.835,126.255],[920.665,127.415],[923.43,128.744],[926.121,130.237],[928.73,131.89],[931.248,133.697],[933.668,135.654],[935.983,137.753],[938.184,139.988],[940.265,142.352],[942.219,144.838],[944.04,147.437],[945.723,150.142],[947.262,152.944],[948.652,155.835],[949.889,158.804],[950.97,161.844],[951.89,164.944],[952.646,168.094],[953.237,171.285],[953.66,174.506],[953.915,177.748]]],[[[228,384],[228,310],[239,310],[239,341],[275,341],[275,310],[286,310],[286,384],[275,384],[275,352],[239,352],[239,384]]],[[[421.0,347.0],[420.94,349.131],[420.761,351.255],[420.463,353.365],[420.047,355.456],[419.515,357.52],[418.868,359.551],[418.107,361.542],[417.237,363.488],[416.258,365.381],[415.176,367.217],[413.991,368.99],[412.71,370.693],[411.334,372.321],[409.87,373.87],[408.321,375.334],[406.693,376.71],[404.99,377.991],[403.217,379.176],[401.381,380.258],[399.488,381.237],[397.542,382.107],[395.551,382.868],[393.52,383.515],[391.456,384.047],[389.365,384.463],[387.255,384.761],[385.131,384.94],[383.0,385.0],[380.869,384.94],[378.745,384.761],[376.635,384.463],[374.544,384.047],[372.48,383.515],[370.449,382.868],[368.458,382.107],[366.512,381.237],[364.619,380.258],[362.783,379.176],[361.01,377.991],[359.307,376.71],[357.679,375.334],[356.13,373.87],[354.666,372.321],[353.29,370.693],[352.009,368.99],[350.824,367.217],[349.742,365.381],[348.763,363.488],[347.893,361.542],[347.132,359.551],[346.485,357.52],[345.953,355.456],[345.537,353.365],[345.239,351.255],[345.06,349.131],[345.0,347.0],[345.06,344.869],[345.239,342.745],[345.537,340.635],[345.953,338.544],[346.485,336.48],[347.132,334.449],[347.893,332.458],[348.763,330.512],[349.742,328.619],[350.824,326.783],[352.009,325.01],[353.29,323.307],[354.666,321.679],[356.13,320.13],[357.679,318.666],[359.307,317.29],[361.01,316.009],[362.783,314.824],[364.619,313.742],[366.512,312.763],[368.458,311.893],[370.449,311.132],[372.48,310.485],[374.544,309.953],[376.635,309.537],[378.745,309.239],[380.869,309.06],[383.0,309.0],[385.131,309.06],[387.255,309.239],[389.365,309.537],[391.456,309.953],[393.52,310.485],[395.551,311.132],[397.542,311.893],[399.488,312.763],[401.381,313.742],[403.217,314.824],[404.99,316.009],[406.693,317.29],[408.321,318.666],[409.87,320.13],[411.334,321.679],[412.71,323.307],[413.991,325.01],[415.176,326.783],[416.258,328.619],[417.237,330.512],[418.107,332.458],[418.868,334.449],[419.515,336.48],[420.047,338.544],[420.463,340.635],[420.761,342.745],[420.94,344.869]],[[409.0,347.0],[408.959,348.514],[408.837,350.023],[408.633,351.523],[408.348,353.008],[407.984,354.475],[407.541,355.918],[407.021,357.332],[406.425,358.715],[405.756,360.06],[405.015,361.365],[404.205,362.624],[403.328,363.834],[402.387,364.991],[401.385,366.092],[400.325,367.132],[399.211,368.109],[398.045,369.02],[396.833,369.862],[395.577,370.631],[394.281,371.326],[392.95,371.945],[391.587,372.485],[390.198,372.945],[388.786,373.323],[387.355,373.619],[385.911,373.83],[384.458,373.958],[383.0,374.0],[381.542,373.958],[380.089,373.83],[378.645,373.619],[377.214,373.323],[375.802,372.945],[374.413,372.485],[373.05,371.945],[371.719,371.326],[370.423,370.631],[369.167,369.862],[367.955,369.02],[366.789,368.109],[365.675,367.132],[364.615,366.092],[363.613,364.991],[362.672,363.834],[361.795,362.624],[360.985,361.365],[360.244,360.06],[359.575,358.715],[358.979,357.332],[358.459,355.918],[358.016,354.475],[357.652,353.008],[357.367,351.523],[357.163,350.023],[357.041,348.514],[357.0,347.0],[357.041,345.486],[357.163,343.977],[357.367,342.477],[357.652,340.992],[358.016,339.525],[358.459,338.082],[358.979,336.668],[359.575,335.285],[360.244,333.94],[360.985,332.635],[361.795,331.376],[362.672,330.166],[363.613,329.009],[364.615,327.908],[365.675,326.868],[366.789,325.891],[367.955,324.98],[369.167,324.138],[370.423,323.369],[371.719,322.674],[373.05,322.055],[374.413,321.515],[375.802,321.055],[377.214,320.677],[378.645,320.381],[380.089,320.17],[381.542,320.042],[383.0,320.0],[384.458,320.042],[385.911,320.17],[387.355,320.381],[388.786,320.677],[390.198,321.055],[391.587,321.515],[392.95,322.055],[394.281,322.674],[395.577,323.369],[396.833,324.138],[398.045,324.98],[399.211,325.891],[400.325,326.868],[401.385,327.908],[402.387,329.009],[403.328,330.166],[404.205,331.376],[405.015,332.635],[405.756,333.94],[406.425,335.285],[407.021,336.668],[407.541,338.082],[407.984,339.525],[408.348,340.992],[408.633,342.477],[408.837,343.977],[408.959,345.486]]],[[[479,310],[490,310],[490,354],[490.02,355.292],[490.082,356.543],[490.183,357.753],[490.324,358.922],[490.505,360.05],[490.725,361.137],[490.984,362.183],[491.281,363.188],[491.617,364.151],[491.99,365.074],[492.4,365.956],[492.848,366.797],[493.332,367.597],[493.852,368.355],[494.408,369.073],[495.0,369.75],[495.627,370.386],[496.289,370.98],[496.985,371.534],[497.715,372.047],[498.479,372.519],[499.276,372.949],[500.106,373.339],[500.969,373.688],[501.864,373.995],[502.791,374.262],[503.749,374.487],[504.738,374.672],[505.758,374.815],[506.809,374.918],[507.89,374.979],[509.0,375.0],[510.11,374.979],[511.191,374.918],[512.242,374.815],[513.262,374.672],[514.251,374.487],[515.209,374.262],[516.136,373.995],[517.031,373.688],[517.894,373.339],[518.724,372.949],[519.521,372.519],[520.285,372.047],[521.015,371.534],[521.711,370.98],[522.373,370.386],[523.0,369.75],[523.592,369.073],[524.148,368.355],[524.668,367.597],[525.152,366.797],[525.6,365.956],[526.01,365.074],[526.383,364.151],[526.719,363.188],[527.016,362.183],[527.275,361.137],[527.495,360.05],[527.676,358.922],[527.817,357.753],[527.918,356.543],[527.98,355.292],[528.0,354.0],[528,310],[539,310],[539,355],[538.965,356.761],[538.861,358.479],[538.689,360.155],[538.449,361.787],[538.144,363.374],[537.774,364.916],[537.34,366.412],[536.844,367.859],[536.286,369.259],[535.667,370.609],[534.99,371.909],[534.254,373.158],[533.461,374.355],[532.612,375.499],[531.708,376.59],[530.75,377.625],[529.739,378.605],[528.677,379.528],[527.565,380.394],[526.402,381.201],[525.192,381.949],[523.934,382.637],[522.63,383.264],[521.281,383.828],[519.888,384.33],[518.453,384.767],[516.975,385.14],[515.457,385.447],[513.899,385.688],[512.303,385.861],[510.67,385.965],[509.0,386.0],[507.33,385.965],[505.697,385.861],[504.101,385.688],[502.543,385.447],[501.025,385.14],[499.547,384.767],[498.112,384.33],[496.719,383.828],[495.37,383.264],[494.066,382.637],[492.808,381.949],[491.598,381.201],[490.435,380.394],[489.323,379.528],[488.261,378.605],[487.25,377.625],[486.292,376.59],[485.388,375.499],[484.539,374.355],[483.746,373.158],[483.01,371.909],[482.333,370.609],[481.714,369.259],[481.156,367.859],[480.66,366.412],[480.226,364.916],[479.856,363.374],[479.551,361.787],[479.311,360.155],[479.139,358.479],[479.035,356.761],[479.0,355.0]]],[[[599,373],[606,365],[606.568,365.645],[607.148,366.266],[607.739,366.864],[608.34,367.439],[608.951,367.992],[609.573,368.522],[610.204,369.03],[610.844,369.516],[611.493,369.979],[612.15,370.421],[612.815,370.841],[613.488,371.24],[614.169,371.618],[614.856,371.974],[615.55,372.31],[616.25,372.625],[616.956,372.919],[617.667,373.194],[618.384,373.448],[619.105,373.682],[619.831,373.896],[620.561,374.091],[621.294,374.266],[622.031,374.422],[622.771,374.559],[623.513,374.677],[624.258,374.776],[625.004,374.857],[625.752,374.92],[626.5,374.965],[627.25,374.991],[628.0,375.0],[628.926,374.985],[629.828,374.942],[630.705,374.871],[631.559,374.773],[632.387,374.649],[633.19,374.499],[633.967,374.324],[634.719,374.125],[635.444,373.902],[636.142,373.657],[636.813,373.39],[637.457,373.102],[638.073,372.793],[638.661,372.464],[639.22,372.116],[639.75,371.75],[640.251,371.366],[640.722,370.966],[641.163,370.549],[641.574,370.117],[641.954,369.671],[642.303,369.21],[642.621,368.736],[642.906,368.25],[643.16,367.752],[643.38,367.243],[643.568,366.724],[643.723,366.195],[643.843,365.658],[643.93,365.112],[643.982,364.559],[644.0,364.0],[643.985,363.355],[643.94,362.733],[643.865,362.133],[643.758,361.555],[643.619,360.996],[643.446,360.458],[643.24,359.939],[643.0,359.438],[642.724,358.954],[642.413,358.487],[642.065,358.037],[641.68,357.602],[641.256,357.181],[640.794,356.774],[640.292,356.381],[639.75,356.0],[639.167,355.631],[638.542,355.272],[637.875,354.924],[637.164,354.586],[636.41,354.256],[635.61,353.935],[634.766,353.62],[633.875,353.312],[632.937,353.011],[631.952,352.714],[630.919,352.422],[629.836,352.133],[628.703,351.847],[627.521,351.563],[626.286,351.281],[625.0,351.0],[623.347,350.619],[621.764,350.226],[620.249,349.82],[618.801,349.4],[617.419,348.967],[616.101,348.519],[614.847,348.056],[613.656,347.578],[612.527,347.084],[611.458,346.573],[610.448,346.044],[609.496,345.498],[608.602,344.934],[607.763,344.35],[606.98,343.748],[606.25,343.125],[605.573,342.482],[604.948,341.818],[604.373,341.132],[603.848,340.424],[603.371,339.693],[602.941,338.939],[602.557,338.161],[602.219,337.359],[601.924,336.532],[601.672,335.68],[601.462,334.801],[601.293,333.896],[601.163,332.964],[601.072,332.005],[601.018,331.017],[601.0,330.0],[601.029,328.796],[601.116,327.622],[601.26,326.478],[601.461,325.365],[601.717,324.284],[602.028,323.235],[602.394,322.218],[602.812,321.234],[603.284,320.285],[603.808,319.369],[604.382,318.488],[605.008,317.643],[605.683,316.833],[606.407,316.06],[607.18,315.324],[608.0,314.625],[608.867,313.964],[609.78,313.343],[610.739,312.76],[611.742,312.217],[612.789,311.714],[613.88,311.252],[615.013,310.832],[616.188,310.453],[617.403,310.117],[618.659,309.824],[619.955,309.574],[621.289,309.369],[622.661,309.208],[624.071,309.093],[625.518,309.023],[627.0,309.0],[627.935,309.009],[628.863,309.035],[629.785,309.079],[630.701,309.141],[631.61,309.22],[632.513,309.316],[633.408,309.431],[634.297,309.562],[635.178,309.712],[636.052,309.879],[636.917,310.063],[637.775,310.266],[638.625,310.485],[639.467,310.723],[640.3,310.978],[641.125,311.25],[641.941,311.54],[642.748,311.848],[643.546,312.173],[644.334,312.516],[645.113,312.876],[645.882,313.254],[646.641,313.649],[647.391,314.062],[648.13,314.493],[648.858,314.941],[649.576,315.407],[650.283,315.891],[650.979,316.392],[651.664,316.91],[652.338,317.446],[653.0,318.0],[647,327],[646.347,326.537],[645.698,326.086],[645.055,325.647],[644.416,325.221],[643.781,324.807],[643.148,324.405],[642.518,324.016],[641.891,323.641],[641.264,323.278],[640.639,322.929],[640.014,322.593],[639.389,322.271],[638.763,321.964],[638.135,321.67],[637.506,321.39],[636.875,321.125],[636.241,320.875],[635.603,320.639],[634.961,320.418],[634.314,320.213],[633.663,320.023],[633.006,319.848],[632.342,319.69],[631.672,319.547],[630.994,319.42],[630.309,319.31],[629.615,319.216],[628.912,319.139],[628.2,319.078],[627.477,319.035],[626.744,319.009],[626.0,319.0],[625.168,319.012],[624.36,319.046],[623.575,319.104],[622.814,319.184],[622.078,319.285],[621.366,319.409],[620.678,319.553],[620.016,319.719],[619.378,319.905],[618.765,320.111],[618.177,320.337],[617.615,320.582],[617.079,320.846],[616.568,321.129],[616.083,321.431],[615.625,321.75],[615.193,322.087],[614.787,322.441],[614.409,322.812],[614.057,323.199],[613.732,323.603],[613.434,324.022],[613.164,324.457],[612.922,324.906],[612.707,325.371],[612.521,325.849],[612.362,326.342],[612.232,326.848],[612.131,327.367],[612.058,327.899],[612.015,328.443],[612.0,329.0],[612.012,329.554],[612.048,330.091],[612.11,330.611],[612.199,331.115],[612.316,331.604],[612.461,332.078],[612.637,332.538],[612.844,332.984],[613.083,333.417],[613.355,333.838],[613.662,334.246],[614.004,334.643],[614.383,335.028],[614.799,335.404],[615.255,335.769],[615.75,336.125],[616.286,336.472],[616.865,336.811],[617.486,337.143],[618.152,337.467],[618.864,337.784],[619.622,338.096],[620.427,338.402],[621.281,338.703],[622.185,339.0],[623.14,339.293],[624.147,339.582],[625.207,339.869],[626.321,340.154],[627.491,340.437],[628.717,340.719],[630.0,341.0],[631.567,341.378],[633.082,341.763],[634.545,342.157],[635.955,342.561],[637.313,342.975],[638.62,343.402],[639.875,343.842],[641.078,344.297],[642.23,344.768],[643.331,345.257],[644.381,345.764],[645.381,346.291],[646.33,346.839],[647.228,347.41],[648.077,348.005],[648.875,348.625],[649.624,349.271],[650.323,349.945],[650.972,350.648],[651.572,351.381],[652.123,352.145],[652.626,352.943],[653.079,353.774],[653.484,354.641],[653.841,355.544],[654.15,356.485],[654.41,357.465],[654.623,358.486],[654.788,359.549],[654.906,360.655],[654.977,361.804],[655.0,363.0],[654.968,364.298],[654.873,365.565],[654.715,366.802],[654.496,368.008],[654.217,369.181],[653.879,370.321],[653.484,371.428],[653.031,372.5],[652.523,373.537],[651.96,374.538],[651.344,375.503],[650.676,376.43],[649.956,377.319],[649.186,378.169],[648.367,378.98],[647.5,379.75],[646.586,380.479],[645.626,381.167],[644.622,381.812],[643.574,382.414],[642.484,382.972],[641.352,383.485],[640.18,383.953],[638.969,384.375],[637.719,384.75],[636.433,385.077],[635.111,385.356],[633.754,385.586],[632.363,385.766],[630.94,385.896],[629.485,385.974],[628.0,386.0],[626.881,385.985],[625.774,385.942],[624.679,385.87],[623.596,385.77],[622.525,385.641],[621.468,385.486],[620.423,385.303],[619.391,385.094],[618.372,384.858],[617.366,384.596],[616.375,384.309],[615.396,383.996],[614.432,383.659],[613.482,383.296],[612.546,382.91],[611.625,382.5],[610.718,382.066],[609.826,381.61],[608.95,381.131],[608.088,380.629],[607.242,380.105],[606.411,379.56],[605.596,378.994],[604.797,378.406],[604.014,377.798],[603.247,377.17],[602.497,376.523],[601.764,375.855],[601.047,375.169],[600.347,374.464],[599.665,373.741]]],[[[716,310],[768,310],[768,320],[727,320],[727,341],[764,341],[764,351],[727,351],[727,374],[769,374],[769,384],[716,384]]],[[[20,342],[181,342],[181,352],[20,352]]],[[[825,342],[986,342],[986,352],[825,352]]]];
 const halo=document.createElement('canvas');halo.width=1200;halo.height=610;
 const pen=halo.getContext('2d');
 for (const shape of art){
  pen.beginPath();
  for(const ring of shape){ring.forEach(([x,y],i)=>pen[i?'lineTo':'moveTo'](100+x,100+y));pen.closePath()}
  pen.fillStyle='white';pen.shadowColor='#fff';pen.shadowBlur=35;pen.fill('evenodd');pen.shadowBlur=12;pen.fill('evenodd')
 }
 let mapHalo,openCorner=false;
 const flipped=document.createElement('canvas');flipped.width=1200;flipped.height=610;
 const reflected=flipped.getContext('2d');reflected.translate(1200,0);reflected.scale(-1,1);reflected.drawImage(halo,0,0);
 const pixels=[pen,reflected].map(ctx=>ctx.getImageData(0,0,1200,610).data);
 window.refreshOrientation=()=>{
  if(!scene)return;
  const sign=scene.getObjectByName('ronda');
  sign.scale.x=mirrored?-1:1;sign.position.x=scene.userData.left+(mirrored?1000:0);
  scene.userData.halo=pixels[+mirrored];
  mapHalo.image=mirrored?flipped:halo;mapHalo.needsUpdate=true;
  if(!gl)renderer.cache.delete(sign);
  display()
 };
 function mount(s,key){
  const left=(key==='a'||key==='d')?3540:5280;
  s.userData.signZ=key==='d'?2305:2360;s.userData.left=left;s.userData.halo=pen.getImageData(0,0,1200,610).data;
  if(!mapHalo){mapHalo=new THREE.CanvasTexture(halo);mapHalo.flipY=false}
  const m=s.getObjectByName('walls').material;
  const orig=m.onBeforeCompile;
  m.customProgramCacheKey=()=>'logo-wall-'+key;
  m.onBeforeCompile=function(shader){
   orig.call(this,shader);shader.uniforms.logo={value:mapHalo};
   shader.fragmentShader='uniform sampler2D logo;\n'+shader.fragmentShader.replace('#include <tonemapping_fragment>',`
    vec2 st=vec2((vRoom.x-${left-100}.)/1200.,(1870.-vRoom.y)/610.);
    if(level>.5&&level<1.5&&vRoom.z>${key==='d'?2295:2350}.&&vRoom.z<${key==='d'?2307:2362}.&&st.x>0.&&st.y>0.&&st.x<1.&&st.y<1.){
     gl_FragColor.rgb+=texture2D(logo,st).a*vec3(1.,.60,.22);
    }
    #include <tonemapping_fragment>`)
  };
  const ring=points=>points.map(([x,y])=>new THREE.Vector2(x,-y));
  const glyphs=art.map(([outside,...holes])=>{
    const sh=new THREE.Shape(ring(outside));sh.holes=holes.map(h=>new THREE.Path(ring(h)));return sh
  });
  const g=new THREE.ExtrudeGeometry(glyphs,{depth:12,bevelEnabled:false});
  const obj=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0x61452c}));
  obj.position.set(left,1770,key==="d"?2323:2378);obj.name='ronda';s.add(obj);
  if(!gl){const arr=obj.userData.tones=new Uint32Array(g.attributes.position.count);for(let j=0;j<arr.length;j+=3)arr[j]=0x61452c}
 }
 function flap(o){
  const end=o.name==='endFlaps',pivot=end?new THREE.Vector3(259,2280,0):new THREE.Vector3(0,2294,598);
  const a=openCorner?Math.PI*0.48:0;
  o.rotation.set(end?0:-a,0,end?a:0);
  o.position.copy(pivot).applyEuler(o.rotation).negate().add(pivot);
  if(!gl)renderer.cache.delete(o)
 }
 function focusExtra(which){
  if(!scene||!msg.hidden)return;
  preset(which==='sign'?0:2);service=which;targetZone=which;
  const x=scene.userData.left+500;
  const sign=which==='sign';
  if(sign){
   controls.target.set(x,1300,2360);
   cam.position.set(x+(active?-380:320),1400,Math.min(4540,2360+Math.max(1610,1340/cam.aspect)));
   cam.fov=Math.max(48,Math.min(95,51/cam.aspect));
  }else{
   controls.target.set(215,2110,1100);cam.position.set(1510,1420,1270);cam.fov=Math.min(101,Math.max(51,75/cam.aspect))
  }
  cam.updateProjectionMatrix();controls.update();menu();display()
 }
 for(const [key,title] of [['corner',local('Антресоли','Overheads')],['sign','Ronda House']]){
  const b=document.createElement('button');b.dataset.scene=key;b.textContent=title;b.onclick=()=>focusExtra(key);fast.append(b)
 }

 const features={
  fan:[local('Вентилятор','Fan'),[5260,1550,3980],[6440,1600,2520],44,0],
  rinse:[local('Ополаскивание','Rinse station'),[9400,1160,3570],[7360,535,2820],64,0],
  locker:[local('Личный отсек','Owner locker'),[2560,630,1300],[1550,245,1100],50,0]
 };
 function feature(key){
  if(!tropical||!scene||!msg.hidden)return;
  const [,eye,target,fov,n]=features[key];
  preset(n);service=targetZone=key;
  cam.fov=Math.min(106,fov+Math.max(0,1.2-cam.aspect)*36);cam.updateProjectionMatrix();
  controls.target.set(...target);cam.position.set(...eye);controls.update();menu();display()
 }
 for(const key of Object.keys(features).reverse()){
  const b=document.createElement('button');b.dataset.scene=key;b.textContent=features[key][0];b.hidden=true;
  b.onclick=()=>feature(key);fast.prepend(b)
 }
 function sideView(){
  if(!scene||active!==0||!msg.hidden)return;
  preset(0);targetZone='stairs';
  cam.position.set(10740,1260,tropical?3590:3120);controls.target.set(6670,760,tropical?3540:3090);
  cam.fov=Math.min(100,Math.max(53,67/cam.aspect));
  cam.updateProjectionMatrix();controls.update();menu();display()
 }
 const stairButton=document.createElement('button');stairButton.dataset.scene='stairs';stairButton.textContent=local('Боковой вход','Side steps');stairButton.onclick=sideView;fast.append(stairButton);
 const acButton=document.createElement('button');acButton.dataset.scene='ac';acButton.textContent=local('Кондиционер','AC unit');acButton.onclick=()=>airView();fast.prepend(acButton);
 function menu(){
  stairButton.hidden=!!active;acButton.hidden=!!active||tropical;
  for(const key of Object.keys(features))fast.querySelector('[data-scene='+key+']').hidden=!tropical;

  fast.querySelectorAll('button[data-scene]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.scene===targetZone)));

  bar.replaceChildren();bar.hidden=cue.hidden=mode!==2||!msg.hidden;
  if((service==='sign'||service==='corner')&&msg.hidden){
   bar.hidden=cue.hidden=false;
   const b=document.createElement('button');bar.append(b);
   if(service==='corner'){
    cue.textContent=local('Подъёмные фасады · зазор 4 мм','Lift fronts · 4 mm reveals');
    b.textContent=openCorner?local('Закрыть антресоли','Close cabinets'):local('Открыть обе стороны','Open both sides');
    b.onclick=()=>{openCorner=!openCorner;menu();display()}
   }else{
    cue.textContent=local('Ronda House · контражур','Ronda House · halo lighting');
    b.textContent=state.light==='cozy'?local('Днём','Daylight'):local('Включить подсветку','Light the sign');
    b.onclick=()=>{selectLight.value=state.light==='cozy'?'day':'cozy';selectLight.onchange();menu()}
   }
   return
  }
  if(features[service]){bar.hidden=cue.hidden=true;return}
  if(bar.hidden)return;
  stage.dataset.furniture=furniture;
  const button=(key,title,fn)=>{
   const b=document.createElement('button');b.textContent=title;b.dataset.act=key;
   b.onclick=fn;if(key===furniture)b.setAttribute('aria-pressed','true');bar.append(b)
  };
  cue.textContent=room?(names[room].length===1?names[room][0]:local('Нажмите на мебель или на метку','Tap the furniture or a marker')):local('Выберите точку на плане','Choose a spot on the plan');
 if(service==='storage'){
  cue.textContent=local('Антресоли · 494 и 365 мм · открывание до 85°','Overheads · 494 and 365 mm · 85° stops');
  for(const [key,title] of [['entryL',local('Над скамьёй','Over bench')],['entryR',local('Над пеналом','Over cupboard')]]){
   button(key,openLeaf===key?local('Закрыть','Close'):title,()=>swing(key));
   bar.lastChild.setAttribute('aria-pressed',String(openLeaf===key))
  }
  button('backHall',local('Прихожая','Entry'),()=>visit('hall',true));
  button('ac',local('Кухня','Kitchen'),()=>airView());
  return
 }
 if(room==='hall'&&!active&&!tropical)button('storage',local('Антресоли','Overheads'),entryView);
 if(service==='ac'){
  cue.textContent=wrapKitchen?local('Г-образная · 160 мм · низ 1 490 мм','L-shaped · 160 mm deep · base 1,490 mm'):local('Встроенный шкаф · 770 × 580 мм','Inset cabinet · 770 × 580 mm');
  for(const [wrap,title] of [[false,local('Встроенный','Inset')],[true,local('Г-образная','L-shaped')]]){
   button(wrap?'wrap':'inset',title,()=>kitchenMode(wrap));
   bar.lastChild.setAttribute('aria-pressed',String(wrapKitchen===wrap))
  }
  const lowKey=wrapKitchen?'returnLow':'low',endKey=wrapKitchen?'returnL':'niche1';
  for(const [key,text] of [['high',local('Верхний фасад','Top door')],[lowKey,local('Нижний фасад','Lower door')],[endKey,local('Под блоком','Under AC')]]){
   button(key,openLeaf===key?local('Закрыть','Close'):text,()=>swing(key));
   bar.lastChild.setAttribute('aria-pressed',String(openLeaf===key))
  }
  if(openLeaf==='niche1')cue.textContent=local('В стене 60 мм · выступ 70 мм · полки 100 мм','60 mm recessed · 70 mm proud · 100 mm shelves');
  if(openLeaf==='returnL')cue.textContent=local('Полка 125 мм · над шкафом 94 мм до блока','125 mm shelf · 94 mm below the AC');
  if(openLeaf===lowKey)cue.textContent=wrapKitchen?local('Створка 396 мм · зазор до угла 41 мм','396 mm door · 41 mm corner clearance'):local('Створка 496 мм · добор 96 мм','496 mm door · 96 mm filler');
  if(openLeaf==='high')cue.textContent=local('Створка 316 мм · зазор от блока ≥ 56 мм','316 mm door · ≥ 56 mm clear of AC');
  button('detail',local('Угол','Corner'),()=>airView(true));button('overview',local('Общий вид','Overview'),()=>airView(false));
  button('storage',local('Антресоли','Entry storage'),entryView);
  return
 }
 if((room==='kitchen'||room==='hall')&&!active&&!tropical)button('ac',local('Кондиционер','AC unit'),()=>airView());
  if(room){
   button('plan',local('↑ План','↑ Plan'),()=>preset(2));
   for(const k of options[room]||[])button(k,label(k),()=>visit(k));
   if(room==='bed'&&furniture==='bed'){
    button('sleeve',service==='sleeve'?local('Вся кровать','Full bed'):local('Куда убрать ноутбук','Laptop pocket'),()=>{
     if(service==='sleeve'){furniture='rest';visit('bed');return}
     service='sleeve';cam.fov=56;cam.position.set(930,1240,1155);controls.target.set(36,827,760);cam.updateProjectionMatrix();controls.update();menu();display()
    });
    if(service==='sleeve')cue.textContent=local('Карман для ноутбука до 360 × 250 × 25 мм','Fits a closed laptop up to 360 × 250 × 25 mm')
   }
   if(room==='hall'){
    const focusService=k=>{
     if(service===k){visit('hall',true);return}
     service=k;closed=false;
     const [eye,look,fov]=k==='vacuum'?(active?[[4270,1140,2000],[4370,1050,410],64]:[[5160,1090,1820],[6380,960,1940],75]):(active?[[3010,1480,1540],[4600,1750,1760],54]:[[4900,1450,1470],[6420,1680,1690],58]);
     cam.fov=Math.min(100,fov+Math.max(0,1-cam.aspect)*42);cam.updateProjectionMatrix();cam.position.set(...eye);controls.target.set(...look);controls.update();menu();display()
    };
    button('vacuum',service==='vacuum'?local('Закрыть пенал','Close cupboard'):local('Пылесос','Vacuum'),()=>focusService('vacuum'));
    if(active||tropical)button('climate',service==='climate'?local('Общий вид','Overview'):local('Кондиционер','AC unit'),()=>focusService('climate'));
    if(service)cue.textContent=service==='vacuum'?local('Пылесос · 130 см внутри','Vacuum · 130 cm clear height'):active?local('Макет 680 мм · сверить зазоры','680 mm concept · check clearances'):local('За съёмным экраном','Behind the removable cover');
   }
   if(room==='bath'||room==='hall')button('door',closed?local('Открыть дверь','Open door'):local('Закрыть дверь','Close door'),()=>{
    service='';closed=!closed;
    const [eye,look]=active?[[3390,1270,1200],[4750,1050,1150]]:[[4250,1420,2050],[4870,1120,1220]];
    cam.fov=active?84:92;cam.updateProjectionMatrix();cam.position.set(...eye);controls.target.set(...look);
    controls.update();menu();display()
   });
   const next=zones[(zones.indexOf(room)+1)%zones.length];
   button('next',local('Дальше →','Next →'),()=>visit(next,true))
  }else button('start',tropical?local('К кровати →','Start at the bed →'):local('Начать с дивана →','Start at the sofa →'),()=>visit('bed',true));
  for(const [k,el] of Object.entries(pins)){
   el.firstChild.textContent=furniture===k?'−':names[k].length===1?'↗':'+';
   el.lastChild.textContent=label(k);el.setAttribute('aria-label',label(k));el.setAttribute('aria-pressed',String(k===furniture))
  }
 }
 function positionPins(){
  cam.updateMatrixWorld(true);
  const list=[],w=stage.clientWidth,h=stage.clientHeight;
  for(const [k,el] of Object.entries(pins)){
   el.hidden=true;if(service)continue;
   if(mode!==2||!msg.hidden||!(room?(options[room]||[]).includes(k):zones.includes(k)))continue;
   const v=new THREE.Vector3(...locationOf(k)).project(cam);
   const x=(1+(mirrored?-v.x:v.x))*w/2,y=(1-v.y)*h/2;
   if(v.z>1||v.z<0||x<20||y<46||x>w-20||y>h-bar.offsetHeight-31||list.some(([a,b])=>Math.hypot(x-a,y-b)<39))continue;
   el.style.left=x+'px';el.style.top=y+'px';el.hidden=false;list.push([x,y])
  }
 }
 function visit(k,only=false){
  if(mode!==2||!scene||!msg.hidden)return;
  if(tropical&&['bed','laptop'].includes(k)){k='bed';only=true}
  resetLeaf();openCorner=false;service='';closed=false;targetZone=k==='wash'?'wash':['laptop','drawer'].includes(k)?'bed':k==='pull'?'closet':k;room=k==='wash'?'bath':['laptop','drawer'].includes(k)?'bed':k==='pull'?'closet':k;
  furniture=only||k===furniture||names[k].length===1?'rest':k;
  const [eye,look,angle]=k==='wash'?(active===2?[[5980,1190,850],[6290,630,1790],71]:active?[[5280,1190,850],[5510,630,1790],71]:[[4650,1170,1130],[4660,695,200],69]):cameraFor(furniture==='rest'?room:k);
  cam.fov=Math.min(104,angle+Math.max(0,1-cam.aspect)*40);
  cam.updateProjectionMatrix();controls.target.set(...look);cam.position.set(...eye);
  controls.update();menu();display()
 }
 function tapFurniture(canvas){
  const ray=new THREE.Raycaster();
  function hit(e){
   if(!scene||mode!==2||!msg.hidden)return;
   const r=canvas.getBoundingClientRect();
   ray.setFromCamera(new THREE.Vector2((mirrored?-1:1)*(2*(e.clientX-r.left)/r.width-1),1-2*(e.clientY-r.top)/r.height),cam);
   const h=ray.intersectObjects(scene.children.filter(o=>o.visible&&!o.material.transparent),false)[0];
   if(!h)return;
   const {x,y,z}=h.point;
   if(y<8)return;
   if(furniture==='drawer'&&y<180&&x<2860&&z>1100)return 'drawer';
   if(furniture==='laptop'&&x>840&&x<1660&&z>895&&z<1390&&y>690)return 'laptop';
   if(x<1598&&x>0&&z<2060&&z>0&&y>175)return 'bed';
   if(x>1598&&x<2205&&z<900&&y>855)return 'closet';
   if(x>1598&&x<2205&&y<860&&z<1640)return 'pull';
   if(x>1650&&x<3590&&z>1360&&y<980)return 'dine';
  }
  canvas.addEventListener('pointerdown',e=>{if(!e.isPrimary){touched=true;return}drag=[e.clientX,e.clientY];touched=false});
  canvas.addEventListener('pointermove',e=>{
   if(drag){if(Math.hypot(drag[0]-e.clientX,drag[1]-e.clientY)>6)touched=true;return}
   if(e.pointerType==='mouse'&&mode===2)canvas.style.cursor=hit(e)?'pointer':'grab'
  });
  canvas.addEventListener('pointercancel',()=>drag=null);
  canvas.addEventListener('pointerup',e=>{
   if(!drag||!e.isPrimary)return;
   drag=null;
   if(!touched&&e.button===0){const k=hit(e);if(k)visit(k)}
  })
 }
 function tint(){
  if(!scene)return;
  const chosen=window.finishChoice||0;
  const profile=window.profileChoice||0,styleId=chosen*3+profile;
  if(scene.userData.styleId===styleId)return;
  const n=Math.max(0,chosen-1),C={wood:0xd6a36e,wood2:0xa57249,white:0xe5dfd0,sage:0x306758,dark:0x405449,linen:0xe4d8c0,terra:0xc6754d,glass:0xa9d3d7,black:0x34423b,tile:0xd8ded9,cream:0xfff8e7};
  const [body,accent,column,oak,doors,lower,fabric,back,small,metal,splash]=[
   [0xf6f5f1,0xf6f5f1,0xb78555,0xe4c6a1,0xf1ebdd,0xdcc3a4,0x719289,0x829f92,0xb96843,0x3d4940,0xc3d4ca],
   [0xece8dd,0xa3a6a7,0xd7d7cf,0xe9dacf,0xf7f6f4,0xf4f2ee,0xbba58e,0xc9b59f,0x908274,0x676059,0xf0eee8],
   [0xf4f3ed,0x245249,0x284e44,0xc79d74,0xeee9db,0x838e77,0xcbbaa0,0xd8c8a9,0x31594f,0x353f3a,0xdce0cf],
   [0x9ea1a1,0x44494f,0x454a50,0x9d704c,0xe2d6c5,0x514d4b,0x817f7a,0x96928c,0xd4ad72,0x363638,0xb5b3ad],
   [0xead9b8,0x9e4f38,0x934b36,0xe2b687,0xf2e6cf,0xa15240,0xb0664c,0xc17c5b,0xf2d69c,0x684937,0xeee0c4],
   [0xf5f4ee,0x1d5283,0x304860,0xe1cbab,0xf6f4ed,0x344d65,0x50677b,0x667c8a,0xe4ab59,0x354153,0xe1e6e7]
  ][n];
  const contrast=(ink,k)=>((ink>>16)*k<<16)+((ink>>8&255)*k<<8)+Math.floor((ink&255)*k);
  const swap=new Map([[C.wood,oak],[C.wood2,contrast(oak,.79)],[C.sage,fabric],[0x44796a,back],[C.white,doors],[0x2f594f,contrast(fabric,.82)],[0x346555,contrast(fabric,.87)],[0x80a391,back],[0xc88053,small],[0xc6724e,small],[C.terra,small],[C.linen,0xf5ecd9],[C.black,metal],[C.dark,metal],[0x497460,fabric],[0xe8d6b3,doors],[0xe3c594,0xe3d5ba],[0x73523a,contrast(oak,.8)],[0x815c3d,contrast(oak,.8)],[0xd9d2c4,doors],[0x9fc3b6,contrast(splash,.97)],[0xb1cfc0,splash],[0xa5c9b9,contrast(splash,.98)]]);

  for(const o of scene.children){
   const data=o.userData.source,attr=o.geometry.attributes.color,pts=o.geometry.attributes.position.array;
   if(!data)continue;
   const rgb=attr.array,tones=o.userData.tones;
   const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3();
   for(let i=0,t=0;i<data.byteLength;i+=22,t+=9){
    a.fromArray(pts,t);b.fromArray(pts,t+3);c.fromArray(pts,t+6);
    const k=data.getUint32(i+18)>>>8,x=(a.x+b.x+c.x)/3,y=(a.y+b.y+c.y)/3,z=(a.z+b.z+c.z)/3;
    let ink=k,finish=data.getUint8(i+21);
    if(chosen){
     if(k===0xf5f4ed||k===0xd4d4c9){
      const use=n===1?x>6570:n===3?x>6570||z>2300&&x>3250:n===5?z>2300&&(x<850||x>3250):n!==0&&x>3250&&z>2300;
      ink=contrast(use?accent:body,k===0xf5f4ed?1:.875)
     }else if(k===0xad7d54)ink=column;
     else if(k===0x46766a&&z>2360)ink=fabric;
     else if(z<2361&&z>-191&&x>-191&&x<6811){
      ink=k===0xf6f6f2?doors:(swap.get(k)??k);
      if(x>2190&&x<4270&&z>=540&&z<630&&y<845&&y>74&&[0xf6f6f2,C.white,C.wood,0xd9d2c4,0xfaf6ef].includes(k)){ink=lower;finish=n===0?1:0}
      if((n===1||n===5&&x<1600)&&k===C.wood&&y>940&&z<400){ink=doors;finish=0}
      if(n===2&&x<1600&&y>1100&&z<380&&k===C.wood){ink=lower;finish=0}
      if(n===3&&x>2190&&z<630&&y>845&&y<900&&k===C.wood){ink=0xb6b0a6;finish=0}
     }
    }
    if(k===0x394148){ink=[0x394148,0xf4f4f1,0x212326][profile];finish=0}
    if(tones){tones[t/3]=ink;tones[t/3+2]=finish}
    else{
     b.sub(a).cross(c.sub(a)).normalize();
     const gain=.9+b.y*.1+b.z*.065-b.x*.054;
     for(let j=0;j<9;j++)rgb[t+j]=Math.min(255,Math.round(((ink>>(16-8*(j%3)))&255)*gain))
    }
   }
   if(tones)renderer.cache.delete(o);else attr.needsUpdate=true
  }
  scene.userData.styleId=styleId
 }
 window.restyle=()=>{if(modal.open){tint();display()}};
 function display(fast=false){
  if(!scene||!modal.open)return;
  cancelAnimationFrame(paint);clearTimeout(settle);
  paint=requestAnimationFrame(()=>{
   scene.background.setHex([0xdee9e4,0x28394c,0x273649,0x152136][sceneLight.value]);
   for(const o of scene.children){
    if(o.name==='ronda'){
     const color=state.light==='cozy'?0x493126:state.light==='path'?0x282122:([3,4,5,6].includes(window.finishChoice)?0xffdea6:0x72452b);
     if(o.material.color.getHex()!==color){o.material.color.setHex(color);if(!gl){const a=o.userData.tones;for(let j=0;j<a.length;j+=3)a[j]=color;renderer.cache.delete(o)}}
    }
    if(insetParts.has(o.name)||wrapParts.has(o.name)){
     o.visible=wrapKitchen===wrapParts.has(o.name)&&(mode!==2||!!room||service==='corner');
     continue
    }
    if(o.name.endsWith('Flaps'))flap(o);
    o.visible=o.name==='lid'?['ac','storage'].includes(service):o.name.endsWith('Flaps')?mode!==2||!!room||service==='corner':o.name==='beamLight'?mode===0:o.name==='utilityOpen'?service==='vacuum':o.name==='utilityClosed'?service!=='vacuum':o.name.startsWith('x_')?o.name==='x_'+furniture:o.name==='net'?net:o.name==='summer'?!winter:o.name==='film'?winter||net:o.name==='winter'?winter:
     ['roof','clear'].includes(o.name)?mode===0:['walls','upper','new',...Object.keys(pivots)].includes(o.name)?mode!==2||!!room||service==='corner':true
   }
   const slider=scene.getObjectByName('slider');
   if(slider){
    slider.position.set(closed&&!active?-700:0,0,closed&&active?-722:0);
    if(!gl)renderer.cache.delete(slider)
   }
   const film=scene.getObjectByName('film');
   if(film){film.material.opacity=net?.065:.26;film.material.color.setHex(net?0x55605c:0xffffff)}
   positionPins();
   if(gl)renderer.render(scene,cam);else{
    renderer.render(scene,cam,fast);
    const ctx=renderer.ctx;
    for(const name of ['clear','film']){
     const o=scene.getObjectByName(name);if(!o?.visible)continue;
     const points=o.geometry.attributes.position,v=new THREE.Vector3();
     ctx.fillStyle=name==='film'&&net?'rgba(65,76,69,.055)':'rgba(192,225,225,.115)';
     for(let j=0;j<points.count;j+=3){
      ctx.beginPath();let show=true;
      for(let k=0;k<3;k++){
       v.fromBufferAttribute(points,j+k).project(cam);if(v.z>1||v.z<0)show=false;
       ctx.lineTo((1+v.x)*ctx.canvas.width/2,(1-v.y)*ctx.canvas.height/2)
      }
      if(show)ctx.fill()
     }
    }
   }
   if(!gl&&fast)settle=setTimeout(()=>display(),130)
  })
 }
 function resize(){
  if(!modal.open||!renderer)return;
  const w=stage.clientWidth,h=stage.clientHeight;
  cam.aspect=w/h;cam.updateProjectionMatrix();renderer.setSize(w,h);display()
 }
 function preset(n){
  resetLeaf();openCorner=false;service='';closed=false;targetZone='';mode=n;room='';furniture='rest';menu();Object.values(pins).forEach(el=>el.hidden=true);
  modal.querySelectorAll('[data-mode]').forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===n)));
  if(!controls)return;cam.fov=48;cam.updateProjectionMatrix();renderer.domElement.style.cursor='grab';
  const [x,y,z,yaw,pitch,width,depth]=[
   [3310,850,2540,.34,.32,11400,7370],
   [3310,460,3490,.12,1.2,8800,5000],
   [3310,470,1160,.015,1.54,8450,4180]
  ][mode];
  const dist=Math.max(width/cam.aspect,depth)*1.24;
  controls.target.set(x,y,z);
  cam.position.set(x+dist*Math.sin(yaw)*Math.cos(pitch),y+dist*Math.sin(pitch),z+dist*Math.cos(yaw)*Math.cos(pitch));
  controls.maxDistance=Math.max(24000,dist*1.42);controls.update();display()
 }
 async function init(){
  await load('three');
  cam=new THREE.PerspectiveCamera(48,1,25,100000);
  try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});gl=true;renderer.setPixelRatio(Math.min(2,devicePixelRatio))}
  catch{await load('canvas');renderer=new InteriorRenderer()}
  const canvas=renderer.domElement;canvas.setAttribute('aria-label',en?'Drag to rotate the house':'Потяните, чтобы повернуть дом');
  stage.prepend(canvas);tapFurniture(canvas);controls=new THREE.OrbitControls(cam,canvas);
  controls.minDistance=920;controls.maxPolarAngle=Math.PI*.505;
  controls.addEventListener('change',()=>display(true));
  new ResizeObserver(resize).observe(stage);resize();preset(mode)
 }
 let ready;
 async function view(s){
  const t=++token;
  msg.hidden=false;msg.textContent=en?'Loading the model…':'Загружаю модель…';
  if(renderer)renderer.domElement.style.visibility='hidden';
  try{
   await (ready??=init());
   const key=['a','b','c','d'][s];
   const built=await (scenes[key]??=build(key));if(t!==token)return;
   resetLeaf();if(['ac','storage'].includes(service)){room=service=targetZone='';mode=0}scene=built;window.refreshOrientation();tint();state.bathMode=['shower','cross','long','shower'][s];active=s===3?0:s;
   tropical=s===3;
   options.bed=tropical?['drawer']:['bed','laptop','drawer'];
   fast.querySelector('[data-scene=bed]').textContent=tropical?local('Кровать','Bed'):local('Диван','Sofa');
   if(tropical&&['laptop','bed'].includes(furniture)){furniture='rest';service='';room='bed'}
   if(tropical)winter=false;
   const climate=document.getElementById('season');
   climate.textContent=net?local('Сетка','Mesh'):winter?local('❄ Зима','❄ Winter'):tropical?local('Открыто','Open'):local('☀ Лето','☀ Summer');
   climate.setAttribute('aria-pressed',String(net||winter));
   renderer.domElement.style.visibility='visible';msg.hidden=true;resize();if(features[service]||!room&&mode===0)preset(0);else if(service==='sign'||service==='corner')focusExtra(service);else if(room&&targetZone==='wash')visit('wash',true);else if(room){const choice=furniture;furniture='rest';visit(choice==='rest'?room:choice,choice==='rest')}else menu()
  }catch(e){console.error(e);msg.textContent=en?'The 3D view could not load. Reopen the page in a recent browser.':'Модель не загрузилась. Откройте страницу в современном браузере.'}
 }
 window.changeHouse=s=>{if(modal.open&&s!==(tropical?3:active)||modal.open&&!msg.hidden)view(s)};
 window.openFeature=async key=>{
  if(modal.open)return;
  selectLight.value=state.light='day';sceneLight.value=0;
  modal.showModal();resize();preset(0);await view(side);if(modal.open){if(key==='l-kitchen'){wrapKitchen=true;airView()}else if(key==='ac')airView();else if(key==='storage')entryView();else if(key==='stairs')sideView();else feature(key)}
 };
 document.getElementById('open3').onclick=()=>{
  // Start each new visit in natural light, even when the last visit ended at night.
  selectLight.value=state.light='day';sceneLight.value=0;
  modal.showModal();resize();preset(0);view(side)
 };
 document.getElementById('end3').onclick=()=>modal.close();
 modal.querySelectorAll('[data-mode]').forEach((btn,i)=>btn.onclick=()=>preset(i));
 document.getElementById('season').onclick=e=>{
  if(tropical){net=!net;e.currentTarget.textContent=net?local('Сетка','Mesh'):local('Открыто','Open');e.currentTarget.setAttribute('aria-pressed',String(net));display();return}
  if(winter){winter=false;net=true}else if(net){net=false}else winter=true;e.currentTarget.setAttribute('aria-pressed',String(winter));
  e.currentTarget.textContent=net?(en?'Mesh':'Сетка'):winter?(en?'❄ Winter':'❄ Зима'):(en?'☀ Summer':'☀ Лето');
  display()
 };
})();
