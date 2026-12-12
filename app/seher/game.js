/* Guvvatli Şəhəri · 3D oyun */
import * as THREE from './three.module.min.js';
const $=id=>document.getElementById(id);
const {BUILDINGS}=window.GC_CITY;
const BANK=window.GC_BANK;
const store={get(k,d){try{const v=localStorage.getItem('gc_'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('gc_'+k,JSON.stringify(v))}catch(e){}}};
let LANG=store.get('lang','az'); if(!['az','en','ru'].includes(LANG)) LANG='az';
let SAVE=store.get('city',{sex:null,done:{},xp:0});
const save=()=>store.set('city',SAVE);
const tr=o=>o==null?'':typeof o==='string'?o:(o[LANG]||o.az);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const U={
az:{title:'Guvvatli Şəhəri',sub:'Binalara gir, sinif otaqlarında müəllimləri dinlə, tapşırıqları həll et və açarları topla.',boy:'Oğlan',girl:'Qız',start:'Başla',enter:'Binaya daxil ol',exit:'Şəhərə çıx',room:'Sinfə gir',sit:'Otur və dinlə',leave:'Sinifdən çıx',run:'Qaç',next:'Növbəti',prev:'Əvvəlki',again:'Təkrar',close:'Çıx',tasks:'Tapşırıqlara keç',correct:'Düzdür!',wrong:'Bu dəfə alınmadı',right_ans:'Düzgün cavab',cont:'Davam et',done:'Dərs bitdi!',keys_got:n=>`${n} açar qazandınız`,retry:'Yenidən cəhd et',back:'Sinfə qayıt',score:(a,b)=>`Düz cavablar: ${a} / ${b}`,goal:'Hara gedirik?',go_to:n=>`${n} binasına get`,keys:'açar',lesson:'Dərs',voice_none:'Bu cihazda azərbaycanca səs tapılmadı, mətni lövhədən oxuyun.',hint_move:'Sol tərəfdə barmağınla hərəkət et, sağ tərəfdə sürüşdürərək ətrafa bax',hint_desk:'W A S D ilə hərəkət, siçanla ətrafa bax, E ilə daxil ol',hq:'Guvvatli Center',back_app:'Tətbiqə qayıt',teacher_says:'deyir',fail_p:'Ən azı 3 düz cavab lazımdır. Dərsi yenidən dinləyə bilərsiniz.',sec:'binası',progress:(a,b)=>`${a} / ${b} açar`,rot:'Telefonu yan çevirin, lövhə daha böyük görünəcək'},
en:{title:'Guvvatli City',sub:'Enter the buildings, listen to the teachers in the classrooms, solve the tasks and collect keys.',boy:'Boy',girl:'Girl',start:'Start',enter:'Enter the building',exit:'Go out to the city',room:'Enter the classroom',sit:'Sit down and listen',leave:'Leave the classroom',run:'Run',next:'Next',prev:'Back',again:'Repeat',close:'Close',tasks:'Go to the tasks',correct:'Correct!',wrong:'Not this time',right_ans:'Correct answer',cont:'Continue',done:'Lesson complete!',keys_got:n=>`You won ${n} ${n===1?'key':'keys'}`,retry:'Try again',back:'Back to the classroom',score:(a,b)=>`Correct answers: ${a} / ${b}`,goal:'Where to?',go_to:n=>`Go to the ${n} building`,keys:'keys',lesson:'Lesson',voice_none:'No Azerbaijani voice on this device, please read the board.',hint_move:'Move with your finger on the left, look around by dragging on the right',hint_desk:'Move with W A S D, look with the mouse, press E to enter',hq:'Guvvatli Center',back_app:'Back to the app',teacher_says:'says',fail_p:'You need at least 3 correct answers. You can listen to the lesson again.',sec:'building',progress:(a,b)=>`${a} / ${b} keys`,rot:'Turn your phone sideways to see the board bigger'},
ru:{title:'Город Guvvatli',sub:'Заходи в здания, слушай учителей в классах, решай задания и собирай ключи.',boy:'Мальчик',girl:'Девочка',start:'Начать',enter:'Войти в здание',exit:'Выйти в город',room:'Войти в класс',sit:'Сесть и слушать',leave:'Выйти из класса',run:'Бег',next:'Дальше',prev:'Назад',again:'Повторить',close:'Выйти',tasks:'Перейти к заданиям',correct:'Верно!',wrong:'В этот раз не получилось',right_ans:'Правильный ответ',cont:'Дальше',done:'Урок окончен!',keys_got:n=>`Получено ключей: ${n}`,retry:'Попробовать ещё',back:'Вернуться в класс',score:(a,b)=>`Верных ответов: ${a} из ${b}`,goal:'Куда идём?',go_to:n=>`Иди в здание: ${n}`,keys:'ключи',lesson:'Урок',voice_none:'На этом устройстве нет азербайджанского голоса, читайте доску.',hint_move:'Двигайся пальцем слева, осматривайся, проводя справа',hint_desk:'Движение W A S D, обзор мышью, E чтобы войти',hq:'Guvvatli Center',back_app:'Назад в приложение',teacher_says:'говорит',fail_p:'Нужно минимум 3 верных ответа. Урок можно прослушать снова.',sec:'здание',progress:(a,b)=>`Ключи: ${a} из ${b}`,rot:'Поверните телефон горизонтально, доска станет больше'}
};
const t=k=>U[LANG][k];
const FLAGS={
az:'<svg class="flag" viewBox="0 0 24 16"><rect width="24" height="16" fill="#00B5E2"/><rect y="5.33" width="24" height="5.34" fill="#EF3340"/><rect y="10.67" width="24" height="5.33" fill="#509E2F"/><circle cx="11" cy="8" r="2.3" fill="#fff"/><circle cx="11.7" cy="8" r="1.85" fill="#EF3340"/><path d="M14.3 6.9l.3.75.8.05-.62.5.2.78-.68-.43-.68.43.2-.78-.62-.5.8-.05z" fill="#fff"/></svg>',
en:'<svg class="flag" viewBox="0 0 60 40"><rect width="60" height="40" fill="#012169"/><path d="M0 0l60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0l60 40M60 0L0 40" stroke="#C8102E" stroke-width="3"/><path d="M30 0v40M0 20h60" stroke="#fff" stroke-width="12"/><path d="M30 0v40M0 20h60" stroke="#C8102E" stroke-width="7"/></svg>',
ru:'<svg class="flag" viewBox="0 0 24 16"><rect width="24" height="16" fill="#fff"/><rect y="5.33" width="24" height="5.34" fill="#0039A6"/><rect y="10.67" width="24" height="5.33" fill="#D52B1E"/></svg>'};
const KEY='<svg viewBox="0 0 24 24" class="kic"><circle cx="7.5" cy="12" r="4.5"/><path d="M12 12h9M18 12v3.5M15 12v2.5"/></svg>';
const keyRow=n=>`<span class="krow">${[0,1,2].map(i=>`<i class="${i<n?'on':''}">${KEY}</i>`).join('')}</span>`;
const totalKeys=()=>Object.values(SAVE.done).reduce((a,b)=>a+b,0);
const bKeys=b=>b.rooms.reduce((a,r)=>a+(SAVE.done[r.id]||0),0);

/* ============ renderer ============ */
const canvas=$('c');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
const PR=Math.min(window.devicePixelRatio||1,1.75);
renderer.setPixelRatio(PR);
renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
const camera=new THREE.PerspectiveCamera(60,1,0.1,600);
function resize(){ const w=window.innerWidth,h=window.innerHeight; renderer.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix() }
window.addEventListener('resize',()=>{resize(); const rn=document.getElementById('rotNote'); if(rn&&mode==='lesson') rn.hidden=!(window.innerHeight>window.innerWidth)}); resize();

/* ============ köməkçilər ============ */
const matCache={};
const M=(c,o={})=>{const k=c+JSON.stringify(o);return matCache[k]||(matCache[k]=new THREE.MeshLambertMaterial(Object.assign({color:c},o)))};
function box(w,h,d,c,x=0,y=0,z=0,parent){ const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof c==='string'?M(c):c); m.position.set(x,y,z); m.castShadow=true; m.receiveShadow=true; if(parent) parent.add(m); return m }
function cyl(rt,rb,h,c,x=0,y=0,z=0,parent,seg=12){ const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),typeof c==='string'?M(c):c); m.position.set(x,y,z); m.castShadow=true; if(parent) parent.add(m); return m }
function sph(r,c,x=0,y=0,z=0,parent,ws=16,hs=12){ const m=new THREE.Mesh(new THREE.SphereGeometry(r,ws,hs),typeof c==='string'?M(c):c); m.position.set(x,y,z); m.castShadow=true; if(parent) parent.add(m); return m }
function canvasTex(w,h,draw){ const cv=document.createElement('canvas'); cv.width=w; cv.height=h; const g=cv.getContext('2d'); draw(g,w,h); const tx=new THREE.CanvasTexture(cv); tx.colorSpace=THREE.SRGBColorSpace; tx.anisotropy=4; tx.userData.cv=cv; return tx }
const FONT='"DM Sans",Onest,system-ui,sans-serif';
function fitText(g,txt,maxW,size,weight=800){ let s=size; do{ g.font=`${weight} ${s}px ${FONT}`; s-=2 }while(g.measureText(txt).width>maxW&&s>10); return s }
function signTex(lines,bg,fg,w=1024,h=256){ return canvasTex(w,h,(g)=>{ g.fillStyle=bg; g.fillRect(0,0,w,h); g.fillStyle=fg; g.textAlign='center'; g.textBaseline='middle';
  if(lines.length===1){ fitText(g,lines[0],w*0.9,h*0.52); g.fillText(lines[0],w/2,h/2+4) }
  else { fitText(g,lines[0],w*0.9,h*0.36); g.fillText(lines[0],w/2,h*0.36); g.globalAlpha=.85; fitText(g,lines[1],w*0.9,h*0.2,600); g.fillText(lines[1],w/2,h*0.74); g.globalAlpha=1 } }) }
function windowTex(base,glass,cols=6,rows=8){ const tx=canvasTex(256,256,(g,w,h)=>{ g.fillStyle=base; g.fillRect(0,0,w,h); const cw=w/cols,rh=h/rows; for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){ g.fillStyle=Math.random()<.15?'#FFE9A8':glass; g.fillRect(i*cw+cw*0.16,j*rh+rh*0.18,cw*0.68,rh*0.6) } }); tx.wrapS=tx.wrapT=THREE.RepeatWrapping; return tx }

/* ============ insan ============ */
const SKIN=['#E8C1A0','#D9AE8B','#C99B78'];
function makeHuman(o){
  const g=new THREE.Group(); const p={};
  const skin=o.skin||SKIN[0];
  const hip=new THREE.Group(); hip.position.y=0.95; g.add(hip);
  // ayaqlar
  const legMat=M(o.bottom||'#1E2A44');
  const mkLeg=(x)=>{ const L=new THREE.Group(); L.position.set(x,0,0); hip.add(L); box(0.22,0.86,0.24,legMat,0,-0.43,0,L); box(0.24,0.12,0.36,M(o.shoe||'#1A1A1A'),0,-0.9,0.05,L); return L };
  p.legL=mkLeg(-0.14); p.legR=mkLeg(0.14);
  if(o.sex==='f'&&o.skirt){ const sk=cyl(0.26,0.4,0.42,M(o.bottom||'#1E2A44'),0,-0.16,0,hip,14); sk.castShadow=true; p.legL.children[0].material=M(o.tights||'#2B2B33'); p.legR.children[0].material=M(o.tights||'#2B2B33') }
  // gövdə
  const torso=new THREE.Group(); torso.position.y=0.95; g.add(torso); p.torso=torso;
  box(0.56,0.66,0.32,M(o.jacket||o.top),0,0.36,0,torso);
  box(0.2,0.5,0.02,M(o.top||'#FFFFFF'),0,0.42,0.165,torso);
  if(o.tie) box(0.07,0.32,0.02,M(o.tie),0,0.46,0.18,torso);
  if(o.bag){ box(0.44,0.5,0.18,M(o.bag),0,0.38,-0.25,torso); box(0.3,0.16,0.04,M('#C6F26B'),0,0.3,-0.35,torso) }
  // qollar
  const mkArm=(x)=>{ const A=new THREE.Group(); A.position.set(x,0.66,0); torso.add(A); box(0.17,0.6,0.2,M(o.jacket||o.top),0,-0.28,0,A); box(0.15,0.13,0.17,M(skin),0,-0.64,0,A); return A };
  p.armL=mkArm(-0.37); p.armR=mkArm(0.37);
  // baş
  const head=new THREE.Group(); head.position.y=1.0; torso.add(head); p.head=head;
  box(0.12,0.1,0.12,M(skin),0,0.04,0,head);
  sph(0.27,M(skin),0,0.3,0,head);
  // saç
  const hair=M(o.hair||'#20140E');
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.29,16,12,0,Math.PI*2,0,Math.PI*0.55),hair); cap.position.set(0,0.33,-0.015); cap.castShadow=true; head.add(cap);
  if(o.sex==='f'){ box(0.5,0.42,0.12,hair,0,0.2,-0.2,head); if(o.pony){ sph(0.12,hair,0,0.36,-0.32,head); box(0.12,0.34,0.12,hair,0,0.16,-0.36,head) } }
  else box(0.5,0.16,0.3,hair,0,0.47,-0.03,head);
  // üz
  const eye=M('#1B1B1B'); sph(0.035,eye,-0.095,0.33,0.25,head,8,6); sph(0.035,eye,0.095,0.33,0.25,head,8,6);
  box(0.09,0.02,0.02,M('#3A2418'),-0.095,0.41,0.255,head); box(0.09,0.02,0.02,M('#3A2418'),0.095,0.41,0.255,head);
  const mouth=box(0.11,0.025,0.02,M('#8A3B32'),0,0.2,0.262,head); p.mouth=mouth;
  if(o.glasses){ const gm=M('#222'); box(0.3,0.025,0.02,gm,0,0.34,0.27,head) }
  g.userData.p=p; g.userData.phase=0;
  return g;
}
function animHuman(g,speed,dt,talk=0,point=0){
  const p=g.userData.p; g.userData.phase+=dt*(speed>0.05?(4+speed*1.6):0);
  const ph=g.userData.phase, sw=Math.min(1,speed/4)*0.75;
  p.legL.rotation.x=Math.sin(ph)*sw; p.legR.rotation.x=-Math.sin(ph)*sw;
  p.armL.rotation.x=-Math.sin(ph)*sw*0.9; p.armR.rotation.x=Math.sin(ph)*sw*0.9;
  p.torso.position.y=0.95+Math.abs(Math.sin(ph))*sw*0.06;
  if(speed<0.05){ const b=performance.now()/1000; p.torso.position.y=0.95+Math.sin(b*2)*0.008 }
  if(point>0){ p.armR.rotation.x=-1.25*point; p.armR.rotation.z=-0.35*point }
  else p.armR.rotation.z=0;
  if(talk){ const s=performance.now()/90; p.mouth.scale.y=1+Math.abs(Math.sin(s))*3; p.head.rotation.y=Math.sin(s/7)*0.12; p.armL.rotation.x=-0.25-Math.sin(s/6)*0.25 }
  else { p.mouth.scale.y=1; p.head.rotation.y*=0.9 }
}
function makePlayer(sex){
  return sex==='girl'?makeHuman({sex:'f',skirt:1,pony:1,hair:'#2A1810',jacket:'#1F3A5F',top:'#FFFFFF',bottom:'#1F3A5F',tights:'#2B2B33',bag:'#0B5A3A',tie:'#0B5A3A',skin:SKIN[0]})
    :makeHuman({sex:'m',hair:'#1A120C',jacket:'#1F3A5F',top:'#FFFFFF',bottom:'#2A3346',bag:'#0B5A3A',tie:'#0B5A3A',skin:SKIN[1]});
}

/* ============ işıq və səma ============ */
function addLights(scene,outdoor){
  const hemi=new THREE.HemisphereLight(outdoor?0xDDEBFF:0xFFFFFF,outdoor?0x6E8F55:0x8A8A8A,outdoor?1.05:1.15); scene.add(hemi);
  const sun=new THREE.DirectionalLight(0xFFF2DA,outdoor?1.6:0.9); sun.position.set(40,70,30); sun.castShadow=true;
  sun.shadow.mapSize.set(1024,1024); const sc=sun.shadow.camera; sc.left=-30; sc.right=30; sc.top=30; sc.bottom=-30; sc.near=10; sc.far=200; sun.shadow.bias=-0.0006;
  scene.add(sun); scene.add(sun.target); scene.userData.sun=sun;
}

/* ============ ŞƏHƏR ============ */
let colliders=[]; // {x0,x1,z0,z1}
const zones=[];   // {x,z,r,label,act}
const city={scene:null,colliders:[],zones:[],cars:[],npcs:[],beacons:[]};
function addCol(list,x,z,w,d){ list.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2}) }

function buildCity(){
  const s=new THREE.Scene(); city.scene=s;
  s.background=new THREE.Color(0xBFE3F5); s.fog=new THREE.Fog(0xBFE3F5,90,260);
  addLights(s,true);
  // səma qübbəsi
  const sky=new THREE.Mesh(new THREE.SphereGeometry(400,24,12),new THREE.MeshBasicMaterial({side:THREE.BackSide,map:canvasTex(16,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#5FA9E0');gr.addColorStop(0.5,'#BFE3F5');gr.addColorStop(1,'#EAF7C8');g.fillStyle=gr;g.fillRect(0,0,w,h)}),fog:false}));
  s.add(sky);
  // yer
  const grass=new THREE.Mesh(new THREE.PlaneGeometry(700,700),M('#8CC66A')); grass.rotation.x=-Math.PI/2; grass.receiveShadow=true; s.add(grass);
  const roadMat=M('#3C4247'), walkMat=M('#D9D4C7'), lineMat=new THREE.MeshBasicMaterial({color:0xF2F2F2});
  const plane=(w,d,mat,x,z,y=0.02)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat); m.rotation.x=-Math.PI/2; m.position.set(x,y,z); m.receiveShadow=true; s.add(m); return m };
  // halqa yol (±60) və şəhərdən çıxan prospektlər
  const R=60, RW=12;
  [[0,-R,2*R+RW,RW],[0,R,2*R+RW,RW],[-R,0,RW,2*R+RW],[R,0,RW,2*R+RW]].forEach(([x,z,w,d])=>plane(w,d,roadMat,x,z,0.03));
  [[0,-R,2*R+RW+6,RW+5],[0,R,2*R+RW+6,RW+5],[-R,0,RW+5,2*R+RW+6],[R,0,RW+5,2*R+RW+6]].forEach(([x,z,w,d])=>plane(w,d,walkMat,x,z,0.02));
  // zolaq xətləri
  const dash=new THREE.PlaneGeometry(2.4,0.25); const dashes=new THREE.InstancedMesh(dash,lineMat,220); let di=0; const dm=new THREE.Matrix4(), q=new THREE.Quaternion(), e=new THREE.Euler();
  for(let a=-R+4;a<=R-4;a+=6){ for(const [x,z,rot] of [[a,-R,0],[a,R,0],[-R,a,Math.PI/2],[R,a,Math.PI/2]]){ e.set(-Math.PI/2,0,rot); q.setFromEuler(e); dm.compose(new THREE.Vector3(x,0.05,z),q,new THREE.Vector3(1,1,1)); if(di<220) dashes.setMatrixAt(di++,dm) } }
  dashes.count=di; s.add(dashes);
  // mərkəzi meydan
  const plaza=new THREE.Mesh(new THREE.CircleGeometry(30,48),M('#E6E0D2')); plaza.rotation.x=-Math.PI/2; plaza.position.y=0.04; plaza.receiveShadow=true; s.add(plaza);
  const ring=new THREE.Mesh(new THREE.RingGeometry(9,10.5,40),M('#0B5A3A')); ring.rotation.x=-Math.PI/2; ring.position.y=0.06; s.add(ring);
  // fəvvarə
  cyl(5,5.4,0.9,'#CFC8B6',0,0.45,0,s,32); const water=cyl(4.5,4.5,0.2,new THREE.MeshLambertMaterial({color:0x5DB7E6,emissive:0x0A3550}),0,0.85,0,s,32); water.castShadow=false;
  cyl(0.5,0.7,2.4,'#CFC8B6',0,1.6,0,s); sph(0.7,'#C6F26B',0,3.1,0,s); addCol(city.colliders,0,0,10,10);
  // meydana gedən səki yolları
  [[0,-45,6,30],[0,45,6,30],[-45,0,30,6],[45,0,30,6]].forEach(([x,z,w,d])=>plane(w,d,walkMat,x,z,0.035));
  // binalar
  BUILDINGS.forEach(b=>buildAcademic(s,b));
  buildHQ(s);
  // doldurucu binalar
  const fills=[[-100,-100],[100,-100],[-100,100],[100,100],[-30,-110],[30,-112],[-125,-30],[-125,40],[125,-35],[125,38],[-32,125],[35,126]];
  const pal=[['#E8E1D3','#8DB3C9'],['#F1D7C2','#7FA6BD'],['#D7E3D5','#6E98B0'],['#ECE3F2','#8BA2C9']];
  fills.forEach(([x,z],i)=>{ const w=18+Math.random()*10,d=18+Math.random()*10,h=14+Math.random()*26; const [base,glass]=pal[i%pal.length];
    const tx=windowTex(base,glass); tx.repeat.set(Math.round(w/5),Math.round(h/4)); const side=new THREE.MeshLambertMaterial({map:tx});
    const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),[side,side,M(base),M(base),side,side]); m.position.set(x,h/2,z); m.castShadow=true; m.receiveShadow=true; s.add(m); addCol(city.colliders,x,z,w,d) });
  // ağaclar (instanced)
  const trunkG=new THREE.CylinderGeometry(0.25,0.35,2.2,6), crownG=new THREE.IcosahedronGeometry(1.8,0);
  const trees=[]; for(let i=0;i<70;i++){ let x,z,ok; let tries=0; do{ x=(Math.random()*2-1)*150; z=(Math.random()*2-1)*150; ok=!inRoad(x,z)&&!inBuild(x,z)&&Math.hypot(x,z)>34; tries++ }while(!ok&&tries<40); if(ok) trees.push([x,z]) }
  for(let a=-50;a<=50;a+=12){ trees.push([a,-R+11],[a,R-11],[-R+11,a],[R-11,a]) }
  const tf=trees.filter(([x,z])=>Math.hypot(x,z)>31&&!inBuild(x,z)&&!(Math.abs(x)<5||Math.abs(z)<5));
  const trunks=new THREE.InstancedMesh(trunkG,M('#7A5233'),tf.length), crowns=new THREE.InstancedMesh(crownG,M('#3E9A4E',{flatShading:true}),tf.length);
  tf.forEach(([x,z],i)=>{ const sc=0.8+Math.random()*0.6; dm.compose(new THREE.Vector3(x,1.1*sc,z),new THREE.Quaternion(),new THREE.Vector3(sc,sc,sc)); trunks.setMatrixAt(i,dm); dm.compose(new THREE.Vector3(x,3.2*sc,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,Math.random()*3,0)),new THREE.Vector3(sc,sc*1.1,sc)); crowns.setMatrixAt(i,dm); addCol(city.colliders,x,z,0.8,0.8) });
  trunks.castShadow=crowns.castShadow=true; s.add(trunks,crowns);
  // fənərlər
  const lampG=new THREE.CylinderGeometry(0.08,0.1,4.2,6), bulbG=new THREE.SphereGeometry(0.28,8,6);
  const lamps=[]; for(let a=-54;a<=54;a+=18){ lamps.push([a,-R-7.5],[a,R+7.5],[-R-7.5,a],[R+7.5,a]) }
  const lp=new THREE.InstancedMesh(lampG,M('#2E3438'),lamps.length), lb=new THREE.InstancedMesh(bulbG,new THREE.MeshBasicMaterial({color:0xFFF4C2}),lamps.length);
  lamps.forEach(([x,z],i)=>{ dm.compose(new THREE.Vector3(x,2.1,z),new THREE.Quaternion(),new THREE.Vector3(1,1,1)); lp.setMatrixAt(i,dm); dm.compose(new THREE.Vector3(x,4.3,z),new THREE.Quaternion(),new THREE.Vector3(1,1,1)); lb.setMatrixAt(i,dm) });
  s.add(lp,lb);
  // skamyalar
  for(const [x,z,r] of [[14,-14,Math.PI/4],[-14,-14,-Math.PI/4],[14,14,-Math.PI/4],[-14,14,Math.PI/4]]){ const bg=new THREE.Group(); bg.position.set(x,0,z); bg.rotation.y=r; box(3,0.15,0.8,'#8A5A36',0,0.55,0,bg); box(3,0.7,0.12,'#8A5A36',0,0.95,-0.35,bg); box(0.15,0.55,0.7,'#2E3438',-1.3,0.27,0,bg); box(0.15,0.55,0.7,'#2E3438',1.3,0.27,0,bg); s.add(bg); addCol(city.colliders,x,z,2.6,2.6) }
  // maşınlar
  const carCols=['#E4573D','#F2C230','#2F7DD1','#F4F4F4','#16A085','#1C1C1C','#9B59B6'];
  for(let i=0;i<7;i++){ const c=makeCar(carCols[i]); s.add(c); city.cars.push({m:c,u:i/7,v:0.018+Math.random()*0.01,lane:i%2?1:-1}) }
  // piyadalar
  const npcLooks=[{sex:'m',hair:'#1E1510',jacket:'#5A6B7D',top:'#FFFFFF',bottom:'#2B2B2B'},{sex:'f',hair:'#3A2416',jacket:'#B2453A',top:'#F4EDE4',bottom:'#3B3B4A',skirt:1},{sex:'m',hair:'#0F0C0A',jacket:'#2E7D5B',top:'#EEE',bottom:'#3A3F4A',glasses:1},{sex:'f',hair:'#1A120D',jacket:'#E9A23B',top:'#FFF',bottom:'#2D3142',pony:1},{sex:'m',hair:'#2B1D14',jacket:'#3B4A9D',top:'#fff',bottom:'#22252B'},{sex:'f',hair:'#24170F',jacket:'#7A2E5C',top:'#fff',bottom:'#1F2230',skirt:1}];
  npcLooks.forEach((lk,i)=>{ const h=makeHuman(Object.assign({skin:SKIN[i%3]},lk)); s.add(h); const path=i%2?[[R+7.5,-50],[R+7.5,50]]:[[-50,R+7.5],[50,R+7.5]]; const rot=i%3; const pth=rot===0?path:rot===1?[[-R-7.5,-50],[-R-7.5,50]]:[[-50,-R-7.5],[50,-R-7.5]];
    city.npcs.push({m:h,path:pth,u:Math.random(),dir:1,v:0.03+Math.random()*0.02}) });
  return s;
}
function inRoad(x,z){ const R=60,hw=9; return (Math.abs(Math.abs(z)-R)<hw&&Math.abs(x)<R+hw)||(Math.abs(Math.abs(x)-R)<hw&&Math.abs(z)<R+hw)||(Math.abs(x)<5&&Math.abs(z)<75)||(Math.abs(z)<5&&Math.abs(x)<75) }
function inBuild(x,z){ return city.colliders.some(c=>x>c.x0-3&&x<c.x1+3&&z>c.z0-3&&z<c.z1+3) }
function makeCar(col){
  const g=new THREE.Group(); box(2.1,0.8,4.2,col,0,0.75,0,g); const top=box(1.8,0.7,2.2,col,0,1.45,-0.2,g);
  box(1.82,0.5,2.0,new THREE.MeshLambertMaterial({color:0x223344}),0,1.48,-0.2,g);
  for(const [x,z] of [[-1,1.3],[1,1.3],[-1,-1.3],[1,-1.3]]){ const w=cyl(0.42,0.42,0.3,'#151515',x,0.42,z,g,12); w.rotation.z=Math.PI/2 }
  box(0.4,0.2,0.05,new THREE.MeshBasicMaterial({color:0xFFF6C8}),-0.65,0.85,2.11,g); box(0.4,0.2,0.05,new THREE.MeshBasicMaterial({color:0xFFF6C8}),0.65,0.85,2.11,g);
  box(0.4,0.18,0.05,new THREE.MeshBasicMaterial({color:0xD62E2E}),-0.65,0.85,-2.11,g); box(0.4,0.18,0.05,new THREE.MeshBasicMaterial({color:0xD62E2E}),0.65,0.85,-2.11,g);
  return g;
}
function carPos(u,lane){ // halqa üzrə dövrə
  const R=60, L=8*R; let d=((u%1)+1)%1*L; const off=lane*2.8; let x,z,dir;
  if(d<2*R){ x=-R+d; z=-R+off; dir=Math.PI/2 } else if((d-=2*R)<2*R){ x=R-off; z=-R+d; dir=0 } else if((d-=2*R)<2*R){ x=R-d; z=R-off; dir=-Math.PI/2 } else { d-=2*R; x=-R+off; z=R-d; dir=Math.PI }
  if(lane<0) dir+=Math.PI; return [x,z,dir];
}
function buildAcademic(s,b){
  const g=new THREE.Group(); const [bx,bz]=b.pos; g.position.set(bx,0,bz); g.rotation.y=b.face; s.add(g);
  const W=30,D=20,H=b.id==='ai'?16:14;
  const tx=windowTex('#F4F2EC','#2C4A63',8,5); tx.repeat.set(4,2);
  const side=new THREE.MeshLambertMaterial({map:tx});
  const main=new THREE.Mesh(new THREE.BoxGeometry(W,H,D),[side,side,M('#F4F2EC'),M('#F4F2EC'),side,side]); main.position.y=H/2; main.castShadow=main.receiveShadow=true; g.add(main);
  box(W+0.6,1.6,D+0.6,b.col,0,H+0.3,0,g);
  box(W+0.4,0.8,D+0.4,b.col,0,2.4,0,g);
  // giriş
  box(10,0.4,6,'#D9D4C7',0,0.2,D/2+3,g);
  box(11,0.5,5,b.col,0,5.4,D/2+2.4,g);
  cyl(0.25,0.25,5,'#F4F2EC',-5,2.7,D/2+4.5,g); cyl(0.25,0.25,5,'#F4F2EC',5,2.7,D/2+4.5,g);
  const door=box(4.6,4.2,0.2,new THREE.MeshLambertMaterial({color:0x173040,emissive:0x0A2030}),0,2.3,D/2+0.12,g); door.castShadow=false;
  box(0.12,4.2,0.25,'#C9D3D8',0,2.3,D/2+0.2,g);
  // lövhə yazısı
  const label=b.sign||tr(b.name).toUpperCase();
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(18,3),new THREE.MeshBasicMaterial({map:signTex([label,'Guvvatli Center'],b.col,'#FFFFFF')})); sign.position.set(0,H-2.6,D/2+0.05); g.add(sign);
  const sign2=sign.clone(); sign2.position.set(0,H-2.6,-D/2-0.05); sign2.rotation.y=Math.PI; g.add(sign2);
  // dam simvolu
  if(b.id==='math'){ const sym=new THREE.Mesh(new THREE.PlaneGeometry(7,7),new THREE.MeshBasicMaterial({map:canvasTex(256,256,(gg,w,h)=>{gg.fillStyle=b.acc;gg.font=`900 220px ${FONT}`;gg.textAlign='center';gg.textBaseline='middle';gg.fillText('π',w/2,h/2+10)}),transparent:true,side:THREE.DoubleSide})); sym.position.set(0,H+5.5,0); g.add(sym); g.userData.spin=sym }
  if(b.id==='eng'){ const sym=new THREE.Mesh(new THREE.PlaneGeometry(10,4.5),new THREE.MeshBasicMaterial({map:canvasTex(512,230,(gg,w,h)=>{gg.fillStyle='#FFFFFF';gg.font=`900 200px ${FONT}`;gg.textAlign='center';gg.textBaseline='middle';gg.fillText('ABC',w/2,h/2+10)}),transparent:true,side:THREE.DoubleSide})); sym.position.set(0,H+4,0); g.add(sym); g.userData.spin=sym }
  if(b.id==='ai'){ const r=new THREE.Group(); r.position.set(0,H+1,0); g.add(r); box(4,3,3,'#DDE6E1',0,2.2,0,r); box(3.2,1,0.1,new THREE.MeshBasicMaterial({color:0x10161A}),0,2.4,1.55,r); sph(0.35,new THREE.MeshBasicMaterial({color:0xC6F26B}),-0.8,2.4,1.62,r); sph(0.35,new THREE.MeshBasicMaterial({color:0xC6F26B}),0.8,2.4,1.62,r); cyl(0.08,0.08,1.6,'#888',0,4.4,0,r); sph(0.3,new THREE.MeshBasicMaterial({color:0xE4573D}),0,5.3,0,r); g.userData.spin=r }
  // mayak
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.4,40,16,1,true),new THREE.MeshBasicMaterial({color:new THREE.Color(b.acc==='#FFFFFF'?'#FFB4A5':b.acc),transparent:true,opacity:0.18,depthWrite:false,side:THREE.DoubleSide})); beam.position.set(0,20,D/2+8); g.add(beam);
  const arrow=new THREE.Mesh(new THREE.ConeGeometry(0.9,1.8,4),new THREE.MeshBasicMaterial({color:new THREE.Color(b.acc==='#FFFFFF'?'#FFD447':b.acc)})); arrow.rotation.x=Math.PI; arrow.position.set(0,7.5,D/2+8); g.add(arrow);
  city.beacons.push({arrow,beam});
  // toqquşma və zona (dünya koordinatları)
  const wp=v=>{ const p=new THREE.Vector3(...v).applyEuler(new THREE.Euler(0,b.face,0)); return [p.x+bx,p.z+bz] };
  const rotated=Math.abs(Math.sin(b.face))>0.5; addCol(city.colliders,bx,bz,rotated?D:W,rotated?W:D);
  const [dx,dz]=wp([0,0,D/2+3.4]);
  city.zones.push({x:dx,z:dz,r:3.6,kind:'enter',b});
  b._door=wp([0,0,D/2+6]); b._doorYaw=b.face; b._g=g;
}
function buildHQ(s){
  const g=new THREE.Group(); g.position.set(0,0,-96); s.add(g);
  const tx=windowTex('#0B5A3A','#9FD9B8',6,10); tx.repeat.set(3,6);
  const glass=new THREE.MeshLambertMaterial({map:tx});
  const tw=new THREE.Mesh(new THREE.BoxGeometry(18,46,18),[glass,glass,M('#0B5A3A'),M('#0B5A3A'),glass,glass]); tw.position.y=23; tw.castShadow=tw.receiveShadow=true; g.add(tw);
  box(30,8,24,'#F4F2EC',0,4,4,g); box(30.4,0.8,24.4,'#C6F26B',0,8.2,4,g);
  const logo=new THREE.Mesh(new THREE.PlaneGeometry(10,10),new THREE.MeshBasicMaterial({map:canvasTex(256,256,(gg,w,h)=>{gg.fillStyle='#0B5A3A';gg.fillRect(0,0,w,h);gg.strokeStyle='#C6F26B';gg.lineWidth=26;gg.beginPath();gg.arc(w/2,h/2,80,0.25,Math.PI*1.85);gg.stroke();gg.beginPath();gg.moveTo(w/2+10,h/2+4);gg.lineTo(w/2+80,h/2+4);gg.stroke()})}));
  logo.position.set(0,38,9.06); g.add(logo);
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(22,3.4),new THREE.MeshBasicMaterial({map:signTex(['GUVVATLI CENTER','Qüvvət elmdədir'],'#0B5A3A','#C6F26B')})); sign.position.set(0,6,16.1); g.add(sign);
  addCol(city.colliders,0,-92,30,24); addCol(city.colliders,0,-96,18,18);
}

/* ============ İNTERYER: dəhliz ============ */
let interior=null;
function buildCorridor(b){
  const s=new THREE.Scene(); s.background=new THREE.Color(0xF4F2EC); addLights(s,false);
  const n=b.rooms.length, len=10+Math.ceil(n/2)*14, W=10, H=4.4;
  const floorTex=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#E9E4D8';g.fillRect(0,0,w,h);g.strokeStyle='#D8D1C2';g.lineWidth=4;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64,h);g.stroke();g.beginPath();g.moveTo(0,i*64);g.lineTo(w,i*64);g.stroke()}}); floorTex.wrapS=floorTex.wrapT=THREE.RepeatWrapping; floorTex.repeat.set(W/2,len/2);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(W,len),new THREE.MeshLambertMaterial({map:floorTex})); fl.rotation.x=-Math.PI/2; fl.position.z=len/2; fl.receiveShadow=true; s.add(fl);
  const ceil=new THREE.Mesh(new THREE.PlaneGeometry(W,len),M('#FFFFFF')); ceil.rotation.x=Math.PI/2; ceil.position.set(0,H,len/2); s.add(ceil);
  const wallM=M('#FBFAF6'), band=M(b.col);
  box(0.3,H,len,wallM,-W/2,H/2,len/2,s); box(0.3,H,len,wallM,W/2,H/2,len/2,s); box(W,H,0.3,wallM,0,H/2,len,s); box(W,H,0.3,wallM,0,H/2,0,s);
  box(0.32,0.9,len,band,-W/2+0.01,0.45,len/2,s); box(0.32,0.9,len,band,W/2-0.01,0.45,len/2,s);
  for(let z=4;z<len;z+=5){ const lm=new THREE.Mesh(new THREE.PlaneGeometry(1.6,0.5),new THREE.MeshBasicMaterial({color:0xFFFFF4})); lm.rotation.x=Math.PI/2; lm.position.set(0,H-0.02,z); s.add(lm) }
  // girişdə böyük lövhə
  const welcome=new THREE.Mesh(new THREE.PlaneGeometry(7,1.6),new THREE.MeshBasicMaterial({map:signTex([tr(b.name),'Guvvatli Center'],b.col,'#FFFFFF')})); welcome.position.set(0,3.2,len-0.17); welcome.rotation.y=Math.PI; s.add(welcome);
  const cols=[]; const zs=[];
  addCol(cols,-W/2-0.5,len/2,1,len+2); addCol(cols,W/2+0.5,len/2,1,len+2); addCol(cols,0,-0.5,W+2,1); addCol(cols,0,len+0.5,W+2,1);
  // çıxış qapısı
  box(2.4,3.2,0.12,new THREE.MeshLambertMaterial({color:0x173040,emissive:0x0A2030}),0,1.6,0.2,s);
  const ex=new THREE.Mesh(new THREE.PlaneGeometry(2.6,0.5),new THREE.MeshBasicMaterial({map:signTex([t('exit')],'#127A4F','#FFFFFF',512,96)})); ex.position.set(0,3.6,0.18); s.add(ex);
  zs.push({x:0,z:1.6,r:1.6,kind:'exit'});
  // sinif qapıları
  b.rooms.forEach((r,i)=>{ const left=i%2===0, z=9+Math.floor(i/2)*14, x=left?-W/2+0.18:W/2-0.18, ry=left?Math.PI/2:-Math.PI/2;
    const d=box(0.12,3,1.9,M(b.col),x,1.5,z,s); d.castShadow=false;
    box(0.14,0.15,0.15,'#C9D3D8',x+(left?0.05:-0.05),1.5,z+0.6,s);
    const done=SAVE.done[r.id]||0;
    const lab=new THREE.Mesh(new THREE.PlaneGeometry(3.4,0.9),new THREE.MeshBasicMaterial({map:signTex([tr(r.name),done?'✓ '+'★'.repeat(done):(t('lesson')+' '+(i+1))],'#10161A',done?'#C6F26B':'#FFFFFF',768,200)}));
    lab.position.set(x+(left?0.08:-0.08),3.55,z); lab.rotation.y=ry; s.add(lab);
    zs.push({x:left?-W/2+1.4:W/2-1.4,z,r:1.5,kind:'room',room:r,idx:i}) });
  // dekor: bitki və skamya
  for(let z=6;z<len-3;z+=14){ cyl(0.35,0.28,0.7,'#C9B79C',-W/2+0.8,0.35,z+5,s,10); sph(0.7,M('#3E9A4E',{flatShading:true}),-W/2+0.8,1.2,z+5,s,8,6); addCol(cols,-W/2+0.8,z+5,1.2,1.2) }
  return {scene:s,colliders:cols,zones:zs,spawn:[0,3,0],len};
}

/* ============ SİNİF ============ */
function buildClassroom(b,r){
  const s=new THREE.Scene(); s.background=new THREE.Color(0xF4F2EC); addLights(s,false);
  const W=14,D=16,H=4.2;
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(W,D),M('#D9C4A3')); fl.rotation.x=-Math.PI/2; fl.receiveShadow=true; s.add(fl);
  const ceil=new THREE.Mesh(new THREE.PlaneGeometry(W,D),M('#FFFFFF')); ceil.rotation.x=Math.PI/2; ceil.position.y=H; s.add(ceil);
  const wallM=M('#FBFAF6');
  box(W,H,0.3,wallM,0,H/2,-D/2,s); box(W,H,0.3,wallM,0,H/2,D/2,s); box(0.3,H,D,wallM,-W/2,H/2,0,s); box(0.3,H,D,wallM,W/2,H/2,0,s);
  box(W,0.8,0.32,M(b.col),0,0.4,D/2-0.01,s);
  // pəncərələr (sol divar)
  for(const z of [-4,0,4]){ const wnd=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2),new THREE.MeshBasicMaterial({map:canvasTex(128,100,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#8EC9F2');gr.addColorStop(1,'#DFF2FB');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='#3E9A4E';g.beginPath();g.ellipse(30,h,40,26,0,0,Math.PI*2);g.fill();g.strokeStyle='#FFFFFF';g.lineWidth=6;g.strokeRect(0,0,w,h);g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,h);g.stroke()})})); wnd.position.set(-W/2+0.17,2.2,z); wnd.rotation.y=Math.PI/2; s.add(wnd) }
  for(const x of [-3,0,3]) for(const z of [-3,1.5,6]){ const lm=new THREE.Mesh(new THREE.PlaneGeometry(1.4,0.5),new THREE.MeshBasicMaterial({color:0xFFFFF4})); lm.rotation.x=Math.PI/2; lm.position.set(x,H-0.02,z); s.add(lm) }
  // elektron lövhə (ön divar, z=+D/2)
  const board=new THREE.Group(); board.position.set(0.2,2.35,D/2-0.2); board.rotation.y=Math.PI; s.add(board);
  box(6.8,3.9,0.12,'#1A1F24',0,0,0.02,board);
  const tex=canvasTex(1280,720,()=>{}); const scr=new THREE.Mesh(new THREE.PlaneGeometry(6.4,3.6),new THREE.MeshBasicMaterial({map:tex})); scr.position.z=0.1; board.add(scr);
  box(6.8,0.12,0.25,'#2E3438',0,-2.0,0.15,board);
  // müəllim masası və müəllim
  box(2.4,0.9,1.1,'#8A5A36',-4.4,0.45,D/2-2.9,s);
  const tc=b.teacher; const teacher=makeHuman({sex:tc.sex,hair:tc.hair,jacket:tc.jacket,top:tc.top,bottom:'#2A2F3A',skirt:tc.sex==='f',glasses:tc.sex==='m',skin:SKIN[1]});
  teacher.position.set(-4.0,0,D/2-1.4); teacher.rotation.y=Math.PI+0.5; s.add(teacher);
  // müəllimin adı masada
  const nm=new THREE.Mesh(new THREE.PlaneGeometry(1.6,0.36),new THREE.MeshBasicMaterial({map:signTex([tc.name],b.col,'#FFFFFF',512,116)})); nm.position.set(-4.4,0.75,D/2-3.46); nm.rotation.y=Math.PI; s.add(nm);
  const cols=[]; const zs=[];
  addCol(cols,-W/2-0.5,0,1,D+2); addCol(cols,W/2+0.5,0,1,D+2); addCol(cols,0,-D/2-0.5,W+2,1); addCol(cols,0,D/2+0.5,W+2,1); addCol(cols,-4.4,D/2-2.9,2.6,1.3); addCol(cols,-4.0,D/2-1.4,0.9,0.9);
  // partalar
  const deskM=M('#F2EEE4'), legM=M('#3C4247'), chairM=M(b.col);
  for(const x of [-3.2,0.6,4.4]) for(const z of [1.2,-1.8,-4.8]){ box(2.2,0.08,1,deskM,x,0.78,z,s); for(const [lx,lz] of [[-1,-0.4],[1,-0.4],[-1,0.4],[1,0.4]]) box(0.06,0.76,0.06,legM,x+lx,0.38,z+lz,s); box(0.9,0.08,0.8,chairM,x,0.48,z-0.95,s); box(0.9,0.7,0.08,chairM,x,0.85,z-1.35,s); addCol(cols,x,z-0.3,2.3,1.9) }
  // sinif yoldaşları (3 şagird)
  const mates=[[-3.2,-1.8,{sex:'f',hair:'#2B1A12',jacket:'#1F3A5F',top:'#fff',bottom:'#1F3A5F',skirt:1,pony:1}],[4.4,1.2,{sex:'m',hair:'#1A120C',jacket:'#1F3A5F',top:'#fff',bottom:'#2A3346'}],[4.4,-4.8,{sex:'f',hair:'#3A2416',jacket:'#1F3A5F',top:'#fff',bottom:'#1F3A5F',skirt:1}]];
  mates.forEach(([x,z,lk],i)=>{ const h=makeHuman(Object.assign({skin:SKIN[(i+1)%3]},lk)); h.position.set(x,-0.38,z-0.95); h.userData.p.legL.rotation.x=-1.4; h.userData.p.legR.rotation.x=-1.4; h.userData.p.legL.position.z=0.05; s.add(h) });
  // qapı (arxa divar)
  box(1.6,3,0.12,M(b.col),6.0,1.5,-D/2+0.2,s);
  zs.push({x:6.2,z:-7.0,r:1.0,kind:'leave'});
  zs.push({x:2.5,z:-0.6,r:1.8,kind:'sit'});
  return {scene:s,colliders:cols,zones:zs,spawn:[6.2,-4.6],board:tex,teacher,seat:new THREE.Vector3(-0.4,1.9,-1.9),boardPos:new THREE.Vector3(-0.4,2.1,D/2-0.3)};
}

/* ============ lövhə çəkilişi ============ */
function drawRich(g,line,x,y,size,color,align){ // \f{a}{b} kəsrləri ilə sətir
  const parts=[]; const re=/\\f\{([^}]*)\}\{([^}]*)\}/g; let last=0,m;
  while((m=re.exec(line))){ if(m.index>last) parts.push({s:line.slice(last,m.index)}); parts.push({n:m[1],d:m[2]}); last=re.lastIndex }
  if(last<line.length) parts.push({s:line.slice(last)});
  const fs=Math.round(size*0.78);
  const wOf=p=>{ if(p.s!=null){ g.font=`600 ${size}px ${FONT}`; return g.measureText(p.s).width } g.font=`600 ${fs}px ${FONT}`; return Math.max(g.measureText(p.n).width,g.measureText(p.d).width)+size*0.3 };
  const total=parts.reduce((a,p)=>a+wOf(p),0); let cx=align==='center'?x-total/2:x;
  g.fillStyle=color; g.strokeStyle=color; g.textBaseline='middle'; g.textAlign='left';
  parts.forEach(p=>{ const w=wOf(p); if(p.s!=null){ g.font=`600 ${size}px ${FONT}`; g.fillText(p.s,cx,y) } else { g.font=`600 ${fs}px ${FONT}`; const mid=cx+w/2; g.textAlign='center'; g.fillText(p.n,mid,y-fs*0.62); g.fillText(p.d,mid,y+fs*0.68); g.lineWidth=Math.max(3,size*0.06); g.beginPath(); g.moveTo(cx+size*0.1,y+2); g.lineTo(cx+w-size*0.1,y+2); g.stroke(); g.textAlign='left' } cx+=w });
  return total;
}
function drawVis(g,v,x,y,w,h,acc){
  g.save(); g.lineWidth=6; g.strokeStyle='#FFFFFF'; g.fillStyle=acc;
  if(v.type==='pie'){ const r=Math.min(w,h)/2.3, cx=x+w/2, cy=y+h/2; for(let i=0;i<v.d;i++){ const a0=-Math.PI/2+i*2*Math.PI/v.d, a1=a0+2*Math.PI/v.d; g.beginPath(); g.moveTo(cx,cy); g.arc(cx,cy,r,a0,a1); g.closePath(); g.fillStyle=i<v.n?acc:'rgba(255,255,255,.08)'; g.fill(); g.stroke() } }
  if(v.type==='grid'){ const s=Math.min(w,h)/10.5, ox=x+(w-s*10)/2, oy=y+(h-s*10)/2; g.lineWidth=2; for(let i=0;i<100;i++){ const cx=ox+(i%10)*s, cy=oy+Math.floor(i/10)*s; g.fillStyle=i<v.p?acc:'rgba(255,255,255,.08)'; g.fillRect(cx+2,cy+2,s-4,s-4) } }
  if(v.type==='tri'){ const ax=x+w*0.18, ay=y+h*0.85, bx2=x+w*0.82, cy2=y+h*0.15; g.beginPath(); g.moveTo(ax,ay); g.lineTo(bx2,ay); g.lineTo(ax,cy2); g.closePath(); g.fillStyle='rgba(198,242,107,.18)'; g.fill(); g.stroke(); g.strokeRect(ax,ay-34,34,34);
    g.fillStyle='#FFFFFF'; g.font=`700 44px ${FONT}`; g.textAlign='center'; g.textBaseline='middle'; g.fillText(v.b,(ax+bx2)/2,ay+38); g.fillText(v.a,ax-34,(ay+cy2)/2); g.fillStyle=acc; g.fillText(v.c,(bx2+ax)/2+34,(ay+cy2)/2-22) }
  if(v.type==='bits'){ const vals=[8,4,2,1]; const cw=w/4.4; g.textAlign='center'; g.textBaseline='middle'; vals.forEach((vv,i)=>{ const cx=x+w*0.1+i*cw+cw/2; g.fillStyle='rgba(255,255,255,.7)'; g.font=`700 40px ${FONT}`; g.fillText(vv,cx,y+h*0.25); const on=v.bits[i]==='1'; g.beginPath(); g.arc(cx,y+h*0.6,cw*0.32,0,Math.PI*2); g.fillStyle=on?acc:'rgba(255,255,255,.08)'; g.fill(); g.stroke(); g.fillStyle=on?'#10161A':'#FFFFFF'; g.font=`800 52px ${FONT}`; g.fillText(v.bits[i],cx,y+h*0.6+2) }) }
  if(v.type==='circuit'){ const l=x+w*0.15,r=x+w*0.85,tp=y+h*0.2,bt=y+h*0.8; g.strokeRect(l,tp,r-l,bt-tp); g.fillStyle='#10161A'; g.fillRect(l-26,(tp+bt)/2-40,52,80); g.strokeRect(l-26,(tp+bt)/2-40,52,80); g.fillStyle='#FFFFFF'; g.font=`800 34px ${FONT}`; g.textAlign='center'; g.fillText('+',l,(tp+bt)/2-12); g.fillText('−',l,(tp+bt)/2+26);
    g.fillStyle='#10161A'; g.fillRect((l+r)/2-60,tp-18,120,36); g.strokeRect((l+r)/2-60,tp-18,120,36); for(let i=0;i<4;i++){ g.beginPath(); g.moveTo((l+r)/2-48+i*28,tp-18); g.lineTo((l+r)/2-34+i*28,tp+18); g.stroke() }
    g.beginPath(); g.arc(r,(tp+bt)/2,34,0,Math.PI*2); g.fillStyle=acc; g.fill(); g.stroke(); g.fillStyle='#FFFFFF'; g.font=`700 30px ${FONT}`; g.fillText('LED',r,(tp+bt)/2+74); g.fillText('R',(l+r)/2,tp-46) }
  if(v.type==='robot'){ const cx=x+w/2, cy=y+h/2; g.fillStyle='rgba(255,255,255,.1)'; g.fillRect(cx-110,cy-70,220,160); g.strokeRect(cx-110,cy-70,220,160); g.beginPath(); g.moveTo(cx,cy-70); g.lineTo(cx,cy-120); g.stroke(); g.beginPath(); g.arc(cx,cy-130,14,0,Math.PI*2); g.fillStyle='#E4573D'; g.fill(); g.fillStyle=acc; g.beginPath(); g.arc(cx-45,cy-10,22,0,Math.PI*2); g.fill(); g.beginPath(); g.arc(cx+45,cy-10,22,0,Math.PI*2); g.fill(); g.beginPath(); g.moveTo(cx-40,cy+45); g.lineTo(cx+40,cy+45); g.stroke() }
  g.restore();
}
function drawBoard(tex,b,r,i){
  const cv=tex.userData.cv, g=cv.getContext('2d'), w=cv.width, h=cv.height; const sl=r.slides[i]; const acc=b.acc==='#FFFFFF'?'#FFD447':b.acc;
  const gr=g.createLinearGradient(0,0,w,h); gr.addColorStop(0,'#0E2A3A'); gr.addColorStop(1,'#123A4C'); g.fillStyle=gr; g.fillRect(0,0,w,h);
  g.fillStyle=b.col; g.fillRect(0,0,w,84); g.fillStyle='#FFFFFF'; g.font=`700 30px ${FONT}`; g.textBaseline='middle'; g.textAlign='left'; g.fillText(tr(b.name)+'   '+tr(r.name),40,44);
  g.textAlign='right'; g.fillText(`${i+1} / ${r.slides.length}`,w-40,44);
  const hasVis=!!sl.vis; const tw=hasVis?w*0.56:w-80;
  g.textAlign='left'; g.fillStyle=acc; const ts=fitText(g,sl.t,tw,64,800); g.font=`800 ${ts}px ${FONT}`; g.fillText(sl.t,40,150);
  let y=250; const lh=sl.l.some(x=>x.includes('\\f'))?120:96;
  sl.l.forEach(line=>{ let size=52; g.font=`600 ${size}px ${FONT}`; while(g.measureText(line.replace(/\\f\{([^}]*)\}\{([^}]*)\}/g,'$1  ')).width>tw&&size>28){ size-=2; g.font=`600 ${size}px ${FONT}` }
    drawRich(g,line,40,y,size,'#FFFFFF','left'); y+=lh });
  if(hasVis) drawVis(g,sl.vis,w*0.6,110,w*0.37,h-160,acc);
  g.fillStyle='rgba(255,255,255,.35)'; g.font=`600 22px ${FONT}`; g.textAlign='right'; g.fillText('Guvvatli Center',w-40,h-30);
  tex.needsUpdate=true;
}

/* ============ oyunçu, kamera, idarə ============ */
let player=null, P={pos:new THREE.Vector3(0,0,24),yaw:Math.PI,speed:0};
let camYaw=Math.PI, camPitch=0.32, camDist=6.2;
let cur=null; // {scene,colliders,zones,type,b,r,...}
let mode='menu'; // menu | walk | lesson | quiz
const input={x:0,y:0,run:false,keys:{}};
function setScene(sc){ cur=sc; if(player) sc.scene.add(player); }
function goCity(atDoor){
  setScene(Object.assign(city,{type:'city'}));
  if(atDoor){ const b=atDoor; P.pos.set(b._door[0],0,b._door[1]); P.yaw=b._doorYaw; camYaw=P.yaw }
  hud(); setGoal();
}
function goCorridor(b){
  const c=buildCorridor(b); c.type='corridor'; c.b=b; if(interior&&interior.scene) disposeScene(interior.scene); interior=c;
  setScene(c); P.pos.set(0,0,5.5); P.yaw=0; camYaw=0; hud();
}
function goClassroom(b,r){
  const c=buildClassroom(b,r); c.type='class'; c.b=b; c.r=r; c.corr=interior; c.slide=0; drawBoard(c.board,b,r,0);
  setScene(c); P.pos.set(c.spawn[0],0,c.spawn[1]); P.yaw=0; camYaw=0; hud();
}
function disposeScene(s){ s.traverse(o=>{ if(o.geometry) o.geometry.dispose() }) }

/* klaviatura */
window.addEventListener('keydown',e=>{ input.keys[e.code]=true; if(e.code==='KeyE'||e.code==='Enter'){ if(mode==='walk'&&curZone) act() } if(e.code==='ShiftLeft') input.run=true });
window.addEventListener('keyup',e=>{ input.keys[e.code]=false; if(e.code==='ShiftLeft') input.run=false });
/* toxunuş: sol joystick, sağ kamera */
const joy=$('joy'), knob=$('knob'); let joyId=null, joyC={x:0,y:0}, lookId=null, lookLast={x:0,y:0};
function onDown(e){ if(mode!=='walk') return; for(const tch of e.changedTouches?[...e.changedTouches]:[e]){ const id=tch.identifier??'m'; const x=tch.clientX,y=tch.clientY;
  if(e.target.closest&&e.target.closest('button,.ui')) continue;
  if(x<window.innerWidth*0.45&&joyId===null&&e.changedTouches){ joyId=id; joyC={x,y}; joy.style.left=(x-60)+'px'; joy.style.top=(y-60)+'px'; joy.classList.add('on'); knob.style.transform='translate(0,0)' }
  else if(lookId===null){ lookId=id; lookLast={x,y} } } }
function onMove(e){ if(mode!=='walk') return; for(const tch of e.changedTouches?[...e.changedTouches]:[e]){ const id=tch.identifier??'m';
  if(id===joyId){ let dx=tch.clientX-joyC.x, dy=tch.clientY-joyC.y; const L=Math.hypot(dx,dy), mx=50; if(L>mx){dx*=mx/L;dy*=mx/L} knob.style.transform=`translate(${dx}px,${dy}px)`; input.x=dx/mx; input.y=-dy/mx }
  else if(id===lookId){ const dx=tch.clientX-lookLast.x, dy=tch.clientY-lookLast.y; lookLast={x:tch.clientX,y:tch.clientY}; camYaw-=dx*0.006; camPitch=Math.max(0.05,Math.min(0.9,camPitch+dy*0.004)) } } if(e.cancelable&&e.changedTouches) e.preventDefault() }
function onUp(e){ for(const tch of e.changedTouches?[...e.changedTouches]:[e]){ const id=tch.identifier??'m'; if(id===joyId){ joyId=null; input.x=input.y=0; joy.classList.remove('on') } if(id===lookId) lookId=null } }
canvas.addEventListener('touchstart',onDown,{passive:false}); canvas.addEventListener('touchmove',onMove,{passive:false}); canvas.addEventListener('touchend',onUp); canvas.addEventListener('touchcancel',onUp);
let mouseDown=false; canvas.addEventListener('mousedown',e=>{mouseDown=true;lookLast={x:e.clientX,y:e.clientY}}); window.addEventListener('mouseup',()=>mouseDown=false);
window.addEventListener('mousemove',e=>{ if(!mouseDown||mode!=='walk') return; const dx=e.clientX-lookLast.x, dy=e.clientY-lookLast.y; lookLast={x:e.clientX,y:e.clientY}; camYaw-=dx*0.005; camPitch=Math.max(0.05,Math.min(0.9,camPitch+dy*0.003)) });
$('runBtn').addEventListener('touchstart',e=>{e.preventDefault();input.run=!input.run;$('runBtn').classList.toggle('on',input.run)},{passive:false});
$('runBtn').addEventListener('click',()=>{input.run=!input.run;$('runBtn').classList.toggle('on',input.run)});

/* ============ toqquşma ============ */
function collide(p,list,r=0.45){ for(const c of list){ const cx=Math.max(c.x0,Math.min(p.x,c.x1)), cz=Math.max(c.z0,Math.min(p.z,c.z1)); const dx=p.x-cx, dz=p.z-cz, d2=dx*dx+dz*dz; if(d2<r*r){ if(d2>1e-8){ const d=Math.sqrt(d2); p.x=cx+dx/d*r; p.z=cz+dz/d*r } else { const l=p.x-c.x0,rr=c.x1-p.x,t2=p.z-c.z0,bb=c.z1-p.z,mn=Math.min(l,rr,t2,bb); if(mn===l)p.x=c.x0-r; else if(mn===rr)p.x=c.x1+r; else if(mn===t2)p.z=c.z0-r; else p.z=c.z1+r } } } }

/* ============ zonalar ============ */
let curZone=null;
function zoneLabel(z){ if(z.kind==='enter') return `${t('enter')}: ${tr(z.b.name)}`; if(z.kind==='exit') return t('exit'); if(z.kind==='room') return `${t('room')}: ${tr(z.room.name)}`; if(z.kind==='sit') return t('sit'); if(z.kind==='leave') return t('leave'); return '' }
function checkZones(){ let best=null; for(const z of cur.zones){ const d=Math.hypot(P.pos.x-z.x,P.pos.z-z.z); if(d<z.r&&(!best||d<best.d)) best={z,d} } const nz=best?best.z:null;
  if(nz!==curZone){ curZone=nz; const btn=$('actBtn'); if(nz){ btn.textContent=zoneLabel(nz); btn.hidden=false } else btn.hidden=true } }
function act(){ const z=curZone; if(!z) return; $('actBtn').hidden=true; curZone=null; unlockAudio();
  if(z.kind==='enter') fade(()=>goCorridor(z.b));
  else if(z.kind==='exit') fade(()=>goCity(cur.b));
  else if(z.kind==='room') fade(()=>goClassroom(cur.b,z.room));
  else if(z.kind==='leave'){ const b=cur.b, idx=cur.b.rooms.indexOf(cur.r); fade(()=>{ goCorridor(b); const zz=cur.zones.find(q=>q.kind==='room'&&q.idx===idx); if(zz){ P.pos.set(zz.x*0.6,0,zz.z); } }) }
  else if(z.kind==='sit') startLesson();
}
$('actBtn').addEventListener('click',act);
function fade(fn){ const f=$('fade'); f.classList.add('on'); setTimeout(()=>{ fn(); setTimeout(()=>f.classList.remove('on'),60) },260) }

/* ============ dərs ============ */
let L=null;
function startLesson(){
  mode='lesson'; L={i:0}; document.body.classList.add('lesson'); $('lessonUI').hidden=false; $('actBtn').hidden=true; $('rotNote').hidden=!(window.innerHeight>window.innerWidth);
  player.visible=false; showSlide(0);
}
function showSlide(i){
  const c=cur; L.i=i; c.slide=i; drawBoard(c.board,c.b,c.r,i);
  const sl=c.r.slides[i];
  $('subName').textContent=c.b.teacher.name; $('subText').textContent=sl.say;
  $('lPrev').disabled=i===0; const last=i===c.r.slides.length-1;
  $('lNext').textContent=last?t('tasks'):t('next'); $('lNext').classList.toggle('go',last);
  speak(sl.say,c.r.lang,c.r.id+'_'+(i+1));
}
$('lNext').onclick=()=>{ stopSpeak(); if(L.i<cur.r.slides.length-1) showSlide(L.i+1); else startQuiz() };
$('lPrev').onclick=()=>{ stopSpeak(); if(L.i>0) showSlide(L.i-1) };
$('lAgain').onclick=()=>{ stopSpeak(); showSlide(L.i) };
$('lClose').onclick=()=>endLesson();
function endLesson(){ stopSpeak(); mode='walk'; document.body.classList.remove('lesson'); $('lessonUI').hidden=true; $('quiz').hidden=true; player.visible=true; P.pos.set(2.5,0,-0.6); P.yaw=0; camYaw=0; curZone=null; hud() }

/* səs: əvvəlcə audio/<id>.mp3 (ElevenLabs), yoxdursa cihazın səsi */
let speaking=false, audioEl=null, voices=[];
function loadVoices(){ try{ voices=speechSynthesis.getVoices() }catch(e){} }
if('speechSynthesis' in window){ loadVoices(); speechSynthesis.onvoiceschanged=loadVoices }
function pickVoice(lang){ if(!voices.length) loadVoices(); const by=p=>voices.find(v=>v.lang&&v.lang.toLowerCase().startsWith(p));
  if(lang==='az') return by('az')||by('tr')||null; if(lang==='en') return voices.find(v=>/en[-_]GB/i.test(v.lang))||by('en')||null; return by(lang)||null }
function unlockAudio(){ try{ if('speechSynthesis' in window){ const u=new SpeechSynthesisUtterance(' '); u.volume=0; speechSynthesis.speak(u) } }catch(e){} }
function speak(text,lang,id){
  stopSpeak(); speaking=true; setTalk(true);
  const clean=text;
  audioEl=new Audio(`audio/${id}.mp3`); let fell=false;
  const fallback=()=>{ if(fell) return; fell=true; audioEl=null; deviceSpeak(clean,lang) };
  audioEl.onended=()=>{ speaking=false; setTalk(false) };
  audioEl.onerror=fallback;
  const pr=audioEl.play(); if(pr&&pr.catch) pr.catch(fallback);
}
function deviceSpeak(text,lang){
  const v=pickVoice(lang);
  if(!('speechSynthesis' in window)||!v){ $('voiceNote').hidden=false; const ms=Math.max(2500,text.length*65); clearTimeout(speak._t); speak._t=setTimeout(()=>{speaking=false;setTalk(false)},ms); return }
  $('voiceNote').hidden=true;
  const u=new SpeechSynthesisUtterance(text.replace(/\\f\{([^}]*)\}\{([^}]*)\}/g,'$1 / $2')); u.voice=v; u.lang=v.lang; u.rate=lang==='en'?0.92:0.95;
  u.onend=()=>{speaking=false;setTalk(false)}; u.onerror=()=>{speaking=false;setTalk(false)};
  speechSynthesis.speak(u);
}
function stopSpeak(){ speaking=false; setTalk(false); clearTimeout(speak._t); if(audioEl){ audioEl.onerror=null; audioEl.pause(); audioEl=null } try{ speechSynthesis.cancel() }catch(e){} }
let talkNow=false; function setTalk(v){ talkNow=v }

/* ============ tapşırıqlar ============ */
let QZ=null;
function startQuiz(){
  stopSpeak(); mode='quiz'; const r=cur.r; const N=5; BANK.setN(4);
  const qs=[], seen=new Set(); let guard=0;
  while(qs.length<N&&guard<200){ guard++; const g=r.tasks[qs.length%r.tasks.length]; const [id,d,...a]=g; let q; try{ q=BANK.G[id](d,...a) }catch(e){ continue } const k=q.q.az+'|'+(q.o||[]).map(o=>o.az).join(); if(seen.has(k)) continue; seen.add(k); qs.push(q) }
  QZ={qs,n:0,ok:0,lang:r.lang==='en'?'en':LANG};
  $('quiz').hidden=false; renderQ();
}
function tex(el){ if(window.renderMathInElement) try{ renderMathInElement(el,{delimiters:[{left:'$',right:'$',display:false}],throwOnError:false}) }catch(e){} }
function renderQ(){
  const q=QZ.qs[QZ.n], l=q.eng?'en':QZ.lang;
  $('qBar').style.width=(QZ.n/QZ.qs.length*100)+'%';
  $('qBody').innerHTML=`<div class="qq">${q.q[l]}</div>${q.fig?`<div class="qfig">${q.fig}</div>`:''}<div class="qopts${q.big?' grid':''}">${q.o.map((o,k)=>`<button class="qo" data-k="${k}">${o[l]}</button>`).join('')}</div><div class="qfb" id="qFb" hidden></div>`;
  tex($('qBody'));
  $('qBody').querySelectorAll('.qo').forEach(b=>b.onclick=()=>answer(+b.dataset.k));
}
function answer(k){
  const q=QZ.qs[QZ.n], l=q.eng?'en':QZ.lang, ok=k===q.a;
  $('qBody').querySelectorAll('.qo').forEach((b,j)=>{ b.disabled=true; if(j===q.a) b.classList.add('right'); else if(j===k) b.classList.add('wrong') });
  if(ok) QZ.ok++;
  const fb=$('qFb'); fb.hidden=false; fb.className='qfb '+(ok?'good':'bad');
  fb.innerHTML=`<b>${ok?t('correct'):t('wrong')}</b>${ok?'':`<p>${t('right_ans')}: ${q.o[q.a][l]}</p>`}${q.ex?`<p class="ex">${q.ex[l]}</p>`:''}<button class="bigbtn" id="qNext">${t('cont')}</button>`;
  tex(fb); $('qNext').onclick=()=>{ QZ.n++; if(QZ.n>=QZ.qs.length) finishQuiz(); else renderQ() };
}
function finishQuiz(){
  const N=QZ.qs.length, ok=QZ.ok; const keys=ok>=N?3:ok>=N-1?2:ok>=3?1:0;
  const r=cur.r; const prev=SAVE.done[r.id]||0;
  if(keys>0){ SAVE.done[r.id]=Math.max(prev,keys) } SAVE.xp=(SAVE.xp||0)+ok*10; save();
  $('qBar').style.width='100%';
  $('qBody').innerHTML=`<div class="qres">${keys?keyRow(keys):''}<h3>${keys?t('done'):t('wrong')}</h3><p>${keys?t('keys_got')(keys):t('fail_p')}</p><p class="sc">${t('score')(ok,N)}</p><button class="bigbtn" id="qBack">${t('back')}</button>${keys?'':`<button class="bigbtn alt" id="qRetry">${t('again')}</button>`}</div>`;
  $('qBack').onclick=()=>endLesson();
  if(!keys) $('qRetry').onclick=()=>{ $('quiz').hidden=true; mode='lesson'; showSlide(0) };
}

/* ============ HUD ============ */
function hud(){
  $('hudKeys').innerHTML=`${KEY}<b>${totalKeys()}</b>`;
  $('hudPlace').textContent=cur.type==='city'?t('title'):cur.type==='corridor'?tr(cur.b.name):tr(cur.r.name);
  $('mini').hidden=cur.type!=='city'; $('goal').hidden=cur.type!=='city';
}
let goalB=null;
function setGoal(){
  const next=BUILDINGS.find(b=>bKeys(b)<b.rooms.length*3)||BUILDINGS[0];
  if(!goalB) goalB=next;
  const open=$('goal').classList.contains('open');
  $('goal').innerHTML=`<small>${t('goal')}</small>`+BUILDINGS.filter(b=>open||b===goalB).map(b=>`<button class="gb${b===goalB?' on':''}" data-b="${b.id}" style="--bc:${b.col}"><span>${esc(tr(b.name))}</span><em>${t('progress')(bKeys(b),b.rooms.length*3)}</em></button>`).join('');
  $('goal').querySelectorAll('.gb').forEach(el=>el.onclick=()=>{ if(!$('goal').classList.contains('open')){ $('goal').classList.add('open'); setGoal(); return } goalB=BUILDINGS.find(b=>b.id===el.dataset.b); $('goal').classList.remove('open'); setGoal() });
}
const mini=$('mini'), mg=mini.getContext('2d');
function drawMini(){
  const S=mini.width, sc=S/320; mg.clearRect(0,0,S,S); mg.save(); mg.translate(S/2,S/2); mg.rotate(camYaw-Math.PI);
  const toM=(x,z)=>[(x-P.pos.x)*sc*1.6,(z-P.pos.z)*sc*1.6];
  mg.fillStyle='#8CC66A'; mg.fillRect(-S,-S,2*S,2*S);
  mg.strokeStyle='#4A5157'; mg.lineWidth=12*sc*1.6; const [a1,b1]=toM(-60,-60),[a2,b2]=toM(60,60); mg.strokeRect(a1,b1,a2-a1,b2-b1);
  mg.fillStyle='#E6E0D2'; const [px,pz]=toM(0,0); mg.beginPath(); mg.arc(px,pz,30*sc*1.6,0,Math.PI*2); mg.fill();
  BUILDINGS.forEach(b=>{ const [x,z]=toM(b.pos[0],b.pos[1]); mg.fillStyle=b.col; mg.fillRect(x-14*sc*1.6,z-14*sc*1.6,28*sc*1.6,28*sc*1.6); if(b===goalB){ mg.strokeStyle='#FFD447'; mg.lineWidth=4; mg.strokeRect(x-16*sc*1.6,z-16*sc*1.6,32*sc*1.6,32*sc*1.6) } });
  const [hx,hz]=toM(0,-96); mg.fillStyle='#0B5A3A'; mg.fillRect(hx-12*sc*1.6,hz-12*sc*1.6,24*sc*1.6,24*sc*1.6);
  mg.restore();
  mg.save(); mg.translate(S/2,S/2); mg.rotate(-(P.yaw-camYaw)); mg.fillStyle='#E4573D'; mg.strokeStyle='#fff'; mg.lineWidth=2; mg.beginPath(); mg.moveTo(0,-9); mg.lineTo(7,7); mg.lineTo(0,3); mg.lineTo(-7,7); mg.closePath(); mg.fill(); mg.stroke(); mg.restore();
}

/* ============ istiqamət oxu (GTA tipli nişan) ============ */
const guide=new THREE.Mesh(new THREE.ConeGeometry(0.16,0.5,4),new THREE.MeshBasicMaterial({color:0xFFD447,transparent:true,opacity:0.9})); guide.rotation.order='YXZ';

/* ============ əsas dövr ============ */
const clock=new THREE.Clock(); let tAcc=0;
const tmpV=new THREE.Vector3();
function loop(){
  requestAnimationFrame(loop);
  const dt=Math.min(clock.getDelta(),0.05); tAcc+=dt;
  if(!cur){ renderer.render(new THREE.Scene(),camera); return }
  // hərəkət
  if(mode==='walk'||mode==='menu'){
    let ix=input.x, iy=input.y; const k=input.keys;
    if(k.KeyW||k.ArrowUp) iy=1; if(k.KeyS||k.ArrowDown) iy=-1; if(k.KeyA||k.ArrowLeft) ix=-1; if(k.KeyD||k.ArrowRight) ix=1;
    if(mode==='menu'){ ix=iy=0 }
    const mag=Math.min(1,Math.hypot(ix,iy));
    const maxS=(input.run?8.5:4.2)*(cur.type==='city'?1:0.8);
    const target=mag*maxS; P.speed+=(target-P.speed)*Math.min(1,dt*8);
    if(mag>0.05){ const fx=Math.sin(camYaw), fz=Math.cos(camYaw), rx=-Math.cos(camYaw), rz=Math.sin(camYaw);
      const dx=fx*iy+rx*ix, dz=fz*iy+rz*ix; const L2=Math.hypot(dx,dz)||1; const dirx=dx/L2, dirz=dz/L2;
      P.pos.x+=dirx*P.speed*dt; P.pos.z+=dirz*P.speed*dt;
      const ty=Math.atan2(dirx,dirz); let dy=ty-P.yaw; while(dy>Math.PI)dy-=2*Math.PI; while(dy<-Math.PI)dy+=2*Math.PI; P.yaw+=dy*Math.min(1,dt*10) }
    collide(P.pos,cur.colliders);
    if(cur.type==='city'){ P.pos.x=Math.max(-170,Math.min(170,P.pos.x)); P.pos.z=Math.max(-170,Math.min(170,P.pos.z)) }
    if(mode==='menu'){ P.yaw+=dt*0.5 }
    player.position.copy(P.pos); player.rotation.y=P.yaw; animHuman(player,P.speed,dt);
    if(mode==='walk') checkZones();
    // kamera
    const portrait=camera.aspect<1; let dist=cur.type==='city'?(portrait?7.6:camDist):(portrait?5.6:4.6); const pit=cur.type==='city'?camPitch:Math.max(camPitch,0.62);
    const cx=P.pos.x-Math.sin(camYaw)*dist*Math.cos(pit), cz=P.pos.z-Math.cos(camYaw)*dist*Math.cos(pit), cy=1.6+Math.sin(pit)*dist+0.6;
    tmpV.set(cx,cy,cz);
    if(cur.type!=='city'){ // otaq daxilində kameranı divarlar arasında saxla
      const bx=cur.type==='corridor'?4.4:6.6, bz0=cur.type==='corridor'?0.4:-7.6, bz1=cur.type==='corridor'?cur.len-0.4:7.6;
      tmpV.x=Math.max(-bx,Math.min(bx,tmpV.x)); tmpV.z=Math.max(bz0,Math.min(bz1,tmpV.z)); tmpV.y=Math.min(tmpV.y,3.9) }
    if(mode==='menu'){ tmpV.set(P.pos.x+1.4,2.0,P.pos.z+4.4) }
    camera.position.lerp(tmpV,mode==='menu'?1:Math.min(1,dt*9));
    if(mode==='menu') camera.lookAt(P.pos.x+0.3,0.55,P.pos.z); else camera.lookAt(P.pos.x,1.5,P.pos.z);
  }
  if(mode==='lesson'||mode==='quiz'){ const f=Math.max(48,Math.min(88,2*Math.atan(8.8/2/9.6/camera.aspect)*180/Math.PI)); if(Math.abs(camera.fov-f)>0.5){ camera.fov=f; camera.updateProjectionMatrix() } camera.position.lerp(cur.seat,Math.min(1,dt*4)); camera.lookAt(cur.boardPos) }
  else if(camera.fov!==60){ camera.fov=60; camera.updateProjectionMatrix() }
  // sinif müəllimi
  if(cur.type==='class'){ const near=mode==='lesson'&&talkNow; animHuman(cur.teacher,0,dt,near?1:0,mode==='lesson'?0.6+Math.sin(tAcc*0.8)*0.2:0) }
  // şəhər animasiyaları
  if(cur.type==='city'){
    const sun=city.scene.userData.sun; sun.position.set(P.pos.x+40,70,P.pos.z+30); sun.target.position.copy(P.pos);
    city.cars.forEach(c=>{ const [x,z,dir]=carPos(c.u+c.v*0.0,c.lane); const ahead=carPos(c.u+0.012*(c.lane>0?1:-1),c.lane); const blocked=Math.hypot(P.pos.x-ahead[0],P.pos.z-ahead[1])<4.2;
      if(!blocked) c.u+=c.v*dt*(c.lane>0?1:-1)*0.6; c.m.position.set(x,0,z); c.m.rotation.y=dir; collide(P.pos,[{x0:x-1.4,x1:x+1.4,z0:z-1.4,z1:z+1.4}],0.5) });
    city.npcs.forEach(n=>{ n.u+=n.v*dt*n.dir; if(n.u>1){n.u=1;n.dir=-1} if(n.u<0){n.u=0;n.dir=1} const [a,b]=n.path; const x=a[0]+(b[0]-a[0])*n.u, z=a[1]+(b[1]-a[1])*n.u; n.m.position.set(x,0,z); n.m.rotation.y=Math.atan2((b[0]-a[0])*n.dir,(b[1]-a[1])*n.dir); animHuman(n.m,1.6,dt) });
    BUILDINGS.forEach(b=>{ if(b._g.userData.spin) b._g.userData.spin.rotation.y+=dt*0.6 });
    city.beacons.forEach((bc,i)=>{ bc.arrow.position.y=7.5+Math.sin(tAcc*2+i)*0.5; bc.arrow.rotation.y+=dt*2 });
    // istiqamət oxu
    if(goalB&&mode==='walk'){ if(guide.parent!==city.scene) city.scene.add(guide); const [gx,gz]=goalB._door; const d=Math.hypot(gx-P.pos.x,gz-P.pos.z); guide.visible=d>8; guide.position.set(P.pos.x,2.55+Math.sin(tAcc*3)*0.06,P.pos.z); guide.rotation.set(Math.PI/2,Math.atan2(gx-P.pos.x,gz-P.pos.z),0) } else guide.visible=false;
    drawMini();
  }
  renderer.render(cur.scene,camera);
}

/* ============ menyu və başlanğıc ============ */
function langUI(){
  $('lbtn').innerHTML=FLAGS[LANG]+LANG.toUpperCase();
  $('lmenu').innerHTML=['az','en','ru'].map(l=>`<button data-l="${l}">${FLAGS[l]}${{az:'Azərbaycanca',en:'English',ru:'Русский'}[l]}</button>`).join('');
  $('lmenu').querySelectorAll('button').forEach(b=>b.onclick=()=>{LANG=b.dataset.l;store.set('lang',LANG);$('lmenu').hidden=true;applyText()});
}
$('lbtn').onclick=e=>{e.stopPropagation();$('lmenu').hidden=!$('lmenu').hidden};
document.addEventListener('click',e=>{if(!e.target.closest('.lsel'))$('lmenu').hidden=true});
function applyText(){
  langUI(); document.documentElement.lang=LANG; document.title=t('title')+' | Guvvatli Center';
  $('mTitle').textContent=t('title'); $('mSub').textContent=t('sub'); $('bBoy').textContent=t('boy'); $('bGirl').textContent=t('girl'); $('bStart').textContent=t('start');
  $('runBtn').textContent=t('run'); $('lPrev').textContent=t('prev'); $('lAgain').textContent=t('again'); $('lClose').textContent=t('close'); $('voiceNote').textContent=t('voice_none'); $('rotNote').textContent=t('rot');
  $('hint').textContent=('ontouchstart' in window)?t('hint_move'):t('hint_desk'); $('backApp').setAttribute('aria-label',t('back_app'));
  if(cur) { hud(); if(cur.type==='city') setGoal() }
}
function choose(sex){ SAVE.sex=sex; save(); if(player){ player.parent&&player.parent.remove(player) } player=makePlayer(sex); cur.scene.add(player); $('bBoy').classList.toggle('on',sex==='boy'); $('bGirl').classList.toggle('on',sex==='girl') }
$('bBoy').onclick=()=>choose('boy'); $('bGirl').onclick=()=>choose('girl');
$('bStart').onclick=()=>{ unlockAudio(); $('menu').hidden=true; mode='walk'; camYaw=P.yaw=Math.PI; document.body.classList.add('playing'); setGoal(); hud(); $('hint').classList.add('show'); setTimeout(()=>$('hint').classList.remove('show'),6000) };
$('menuBtn').onclick=()=>{ if(mode!=='walk') return; mode='menu'; $('menu').hidden=false; document.body.classList.remove('playing') };

(async function init(){
  try{ await Promise.race([document.fonts.load(`800 40px "DM Sans"`),new Promise(r=>setTimeout(r,1500))]) }catch(e){}
  buildCity(); goCity(null);
  P.pos.set(0,0,22); P.yaw=Math.PI;
  choose(SAVE.sex||'boy'); applyText();
  $('loading').hidden=true; loop();
})();
