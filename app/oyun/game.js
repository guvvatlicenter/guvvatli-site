/* Guvvatli Center · Açar yolu */
(function(){
const $=id=>document.getElementById(id);
const {G,setN,shuf}=window.GC_BANK; const {BOOKS,SERIES}=window.GC_CAT;
const store={get(k,d){try{const v=localStorage.getItem('gc_'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('gc_'+k,JSON.stringify(v))}catch(e){}}};
let LANG=store.get('lang',(navigator.language||'az').slice(0,2)); if(!['az','en','ru'].includes(LANG)) LANG='az';
const BYID=Object.fromEntries(BOOKS.map(b=>[b.id,b]));
const tr=o=>o==null?'':typeof o==='string'?o:(o[LANG]||o.az);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const U={
az:{title:'Açar <span>yolu</span>',title_p:'Açar yolu',lead:'Kitablarımızın yolları ilə səyahət et. Hər dayanacaqda tapşırıqları həll et, açarları topla.',keys:'açar',xp:'xal',total_keys:'Toplanan açarlar',total_xp:'Xal',grade:g=>`${g}${azOrd(+g)} sinif`,stops:n=>`${n} dayanacaq`,start:'Başla',again:'Yenidən oyna',next:'Növbəti dayanacaq',map:'Xəritəyə qayıt',locked:'Əvvəlki dayanacaqdan ən azı bir açar qazan',correct:['Düzdür!','Əla!','Bəli, belədir!','Afərin!','Möhtəşəm!'],wrong:'Bu dəfə alınmadı',right_ans:'Düzgün cavab',cont:'Davam et',check:'Yoxla',type:'Cavabı yazın',coded:'Kodlaşdırılan tapşırıq: cavabı rəqəmlə yazın',done:'Dayanacaq keçildi!',fail:'Ürəklər bitdi',fail_p:'Narahat olma, yenidən cəhd et. Hər dəfə suallar yenilənir.',score:(a,b)=>`Düz cavablar: ${a} / ${b}`,gain:x=>`+${x} xal`,boss:'Böyük sınaq',quit:'Oyundan çıxmaq istəyirsiniz?',quit_p:'Bu dayanacaqdakı irəliləyiş yadda qalmayacaq.',stay:'Davam edirəm',leave:'Çıx',keys_got:n=>`${n} açar qazandınız`,road_keys:(a,b)=>`Açarlar: ${a} / ${b}`,back_app:'Tətbiqə qayıt',hint_route:'Şəhərə toxunun',open_book:'Kitabı aç',reset:'Bütün irəliləyişi sıfırla',reset_q:'Bütün açarlar və xallar silinsin?',yes:'Bəli, sıfırla',no:'Xeyr',guce:['Gəl, birlikdə həll edək!','Diqqətlə oxu, sonra seç.','Qırat və Dürat səni gözləyir!'],praise:['Güce sevindi!','Qırat sənə qoşuldu!','Dürat qanad açdı!','Belə davam et!'],motto:'Guvvatli Center&nbsp;&nbsp;guvvatli.az',ser_n:n=>`${n} kitab`},
en:{title:'Key <span>Road</span>',title_p:'Key Road',lead:'Travel along the roads of our books. Solve the tasks at every stop and collect the keys.',keys:'keys',xp:'points',total_keys:'Keys collected',total_xp:'Points',grade:g=>`Grade ${g}`,stops:n=>`${n} stops`,start:'Start',again:'Play again',next:'Next stop',map:'Back to the map',locked:'Win at least one key at the previous stop',correct:['Correct!','Great!','Yes, that’s it!','Well done!','Brilliant!'],wrong:'Not this time',right_ans:'Correct answer',cont:'Continue',check:'Check',type:'Type your answer',coded:'Coded task: type the answer as a number',done:'Stop completed!',fail:'Out of hearts',fail_p:'Don’t worry, try again. The questions change every time.',score:(a,b)=>`Correct answers: ${a} / ${b}`,gain:x=>`+${x} points`,boss:'Final challenge',quit:'Leave the game?',quit_p:'Progress at this stop will not be saved.',stay:'Keep playing',leave:'Leave',keys_got:n=>`You won ${n} ${n===1?'key':'keys'}`,road_keys:(a,b)=>`Keys: ${a} / ${b}`,back_app:'Back to the app',hint_route:'Tap a city',open_book:'Open the book',reset:'Reset all progress',reset_q:'Delete all keys and points?',yes:'Yes, reset',no:'No',guce:['Let’s solve it together!','Read carefully, then choose.','Qırat and Dürat are waiting for you!'],praise:['Güce is happy!','Qırat joins you!','Dürat spreads its wings!','Keep going!'],motto:'Guvvatli Center&nbsp;&nbsp;guvvatli.az',ser_n:n=>`${n} ${n===1?'book':'books'}`},
ru:{title:'Путь <span>ключей</span>',title_p:'Путь ключей',lead:'Путешествуй по маршрутам наших книг. Решай задания на каждой остановке и собирай ключи.',keys:'ключи',xp:'баллы',total_keys:'Собрано ключей',total_xp:'Баллы',grade:g=>`${g} класс`,stops:n=>`Остановок: ${n}`,start:'Начать',again:'Сыграть ещё',next:'Следующая остановка',map:'Вернуться к карте',locked:'Получите хотя бы один ключ на предыдущей остановке',correct:['Верно!','Отлично!','Да, именно так!','Молодец!','Блестяще!'],wrong:'В этот раз не получилось',right_ans:'Правильный ответ',cont:'Дальше',check:'Проверить',type:'Введите ответ',coded:'Кодируемое задание: введите ответ числом',done:'Остановка пройдена!',fail:'Сердечки закончились',fail_p:'Не переживай, попробуй ещё раз. Вопросы каждый раз новые.',score:(a,b)=>`Верных ответов: ${a} из ${b}`,gain:x=>`+${x} баллов`,boss:'Большое испытание',quit:'Выйти из игры?',quit_p:'Прогресс на этой остановке не сохранится.',stay:'Играть дальше',leave:'Выйти',keys_got:n=>`Получено ключей: ${n}`,road_keys:(a,b)=>`Ключи: ${a} из ${b}`,back_app:'Назад в приложение',hint_route:'Нажмите на город',open_book:'Открыть книгу',reset:'Сбросить весь прогресс',reset_q:'Удалить все ключи и баллы?',yes:'Да, сбросить',no:'Нет',guce:['Давай решим вместе!','Читай внимательно, потом выбирай.','Гырат и Дюрат ждут тебя!'],praise:['Гюдже доволен!','Гырат с тобой!','Дюрат расправил крылья!','Так держать!'],motto:'Guvvatli Center&nbsp;&nbsp;guvvatli.az',ser_n:n=>`Книг: ${n}`}
};
const AZU=['sıfır','bir','iki','üç','dörd','beş','altı','yeddi','səkkiz','doqquz'], AZT=['','on','iyirmi','otuz','qırx','əlli','altmış','yetmiş','səksən','doxsan'];
function azOrd(n){const w=n%10?AZU[n%10]:AZT[(n%100)/10]||'yüz';const v=w.match(/[aıoueəiöü]/g).pop();return '-c'+('aı'.includes(v)?'ı':'eəi'.includes(v)?'i':'ou'.includes(v)?'u':'ü')}
const t=k=>U[LANG][k];
const EN_PRAISE=['Great job!','Super!','Well done!','Fantastic!','You got it!'];

/* ---------- vəziyyət ---------- */
let ST=store.get('game',{b:{},xp:0});
const keysOf=(bid,i)=>((ST.b[bid]||[])[i]||0);
const bookKeys=b=>(ST.b[b.id]||[]).reduce((a,x)=>a+(x||0),0);
const bookMax=b=>b.stops.length*4;
const totalKeys=()=>BOOKS.reduce((a,b)=>a+bookKeys(b),0);
const isOpen=(b,i)=>i===0||keysOf(b.id,i-1)>0;
const save=()=>store.set('game',ST);

/* ---------- ikonlar ---------- */
const IC={back:'<svg viewBox="0 0 24 24"><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></svg>',
 key:'<svg viewBox="0 0 24 24" class="kic"><circle cx="7.5" cy="12" r="4.5"/><path d="M12 12h9M18 12v3.5M15 12v2.5"/></svg>',
 heart:'<svg viewBox="0 0 24 24" class="hic"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3 4.5 6.6 4.5c2.1 0 3.6 1.2 4.4 2.6.8-1.4 2.3-2.6 4.4-2.6 3.6 0 5.7 3.7 4.2 7.2C19.5 16.4 12 21 12 21z"/></svg>',
 x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 lock:'<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
 play:'<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
 robot:'<svg viewBox="0 0 64 64" class="robo"><rect x="14" y="20" width="36" height="28" rx="9"/><path d="M32 8v12M10 32v8M54 32v8M24 56v-8M40 56v-8"/><circle cx="32" cy="7" r="3"/><circle cx="25" cy="33" r="3.5"/><circle cx="39" cy="33" r="3.5"/><path d="M25 41h14"/></svg>'};
const FLAGS={
az:'<svg class="flag" viewBox="0 0 24 16"><rect width="24" height="16" fill="#00B5E2"/><rect y="5.33" width="24" height="5.34" fill="#EF3340"/><rect y="10.67" width="24" height="5.33" fill="#509E2F"/><circle cx="11" cy="8" r="2.3" fill="#fff"/><circle cx="11.7" cy="8" r="1.85" fill="#EF3340"/><path d="M14.3 6.9l.3.75.8.05-.62.5.2.78-.68-.43-.68.43.2-.78-.62-.5.8-.05z" fill="#fff"/></svg>',
en:'<svg class="flag" viewBox="0 0 60 40"><rect width="60" height="40" fill="#012169"/><path d="M0 0l60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0l60 40M60 0L0 40" stroke="#C8102E" stroke-width="3"/><path d="M30 0v40M0 20h60" stroke="#fff" stroke-width="12"/><path d="M30 0v40M0 20h60" stroke="#C8102E" stroke-width="7"/></svg>',
ru:'<svg class="flag" viewBox="0 0 24 16"><rect width="24" height="16" fill="#fff"/><rect y="5.33" width="24" height="5.34" fill="#0039A6"/><rect y="10.67" width="24" height="5.33" fill="#D52B1E"/></svg>'};
const LNAME={az:'Azərbaycanca',en:'English',ru:'Русский'};
const keyRow=(n,max=4,cls='')=>`<span class="krow ${cls}">${Array.from({length:max},(_,i)=>`<i class="${i<n?'on':''}">${IC.key}</i>`).join('')}</span>`;

/* ---------- riyazi yazı ---------- */
function tex(el){ if(window.renderMathInElement) try{ renderMathInElement(el,{delimiters:[{left:'$',right:'$',display:false}],throwOnError:false}) }catch(e){} else setTimeout(()=>tex(el),120) }

/* ---------- ümumi başlıq ---------- */
function langUI(){
  $('lbtn').innerHTML=FLAGS[LANG]+LANG.toUpperCase();
  $('lmenu').innerHTML=['az','en','ru'].map(l=>`<button data-l="${l}" class="${l===LANG?'on':''}">${FLAGS[l]}${LNAME[l]}</button>`).join('');
  $('lmenu').querySelectorAll('button').forEach(b=>b.onclick=()=>{LANG=b.dataset.l;store.set('lang',LANG);$('lmenu').hidden=true;langUI();route()});
}
$('lbtn').onclick=e=>{e.stopPropagation();$('lmenu').hidden=!$('lmenu').hidden};
document.addEventListener('click',e=>{if(!e.target.closest('.lsel'))$('lmenu').hidden=true});
function top(title,back){
  $('hLeft').innerHTML=back?`<button class="sq" id="backBtn" aria-label="back">${IC.back}</button>`:`<a class="sq" href="../" aria-label="${t('back_app')}">${IC.back}</a>`;
  $('hTitle').textContent=title;
  if(back) $('backBtn').onclick=()=>{location.hash=back};
  document.documentElement.lang=LANG; document.title=`${t('title_p')} | Guvvatli Center`;
}
const coverSrc=b=>!b.cover?null:b.cover.startsWith('kids/')?`/books/${b.cover}`:`/books/${LANG}/${b.cover}`;
const bookName=b=>b.title?tr(b.title):b.ser==='e'?`Kids English ${b.num}`:t('grade')(b.num);
const bookSub=b=>b.ser==='m'?tr(b.from):b.ser==='e'?b.era:tr(b.sub);
function badge(b){
  const c=coverSrc(b);
  if(c) return `<img src="${c}" alt="" loading="lazy">`;
  if(b.ser==='a') return `<span class="bdg" style="background:${b.col}">${IC.robot}</span>`;
  return `<span class="bdg" style="background:${b.col}"><b>${b.num}</b></span>`;
}

/* ---------- ana səhifə ---------- */
function viewHub(){
  document.body.className='hub'; document.body.style.removeProperty('--hc'); top(t('title_p'),null); hidePlay();
  $('pageHead').innerHTML=`<div class="ph"><h2>${t('title')}</h2><p>${t('lead')}</p></div>`;
  const stat=`<div class="stats"><div class="st"><span class="sk">${IC.key}</span><span><b>${totalKeys()}</b><small>${t('total_keys')}</small></span></div><div class="st"><span class="sx">${IC.play}</span><span><b>${ST.xp||0}</b><small>${t('total_xp')}</small></span></div></div>`;
  const stacks=SERIES.map(s=>{
    const bs=BOOKS.filter(b=>b.ser===s.id);
    const rows=bs.map(b=>`<button class="row" data-b="${b.id}"><span class="ri">${badge(b)}</span><span class="rt2"><b>${esc(bookName(b))}</b><small>${esc(bookSub(b))}</small></span><span class="tag kt">${IC.key}${bookKeys(b)}/${bookMax(b)}</span><span class="go">›</span></button>`).join('');
    return `<div class="stack"><div class="bk b1" style="background:${s.b1}"></div><div class="bk b2" style="background:${s.b2}"></div><div class="front" style="--fc:${s.fc}"><div class="fh"><b>${esc(tr(s.t))}</b><span>${esc(tr(s.d))}</span></div><div class="rows">${rows}</div></div></div>`;
  }).join('');
  $('view').innerHTML=stat+stacks+`<button class="reset" id="resetBtn">${t('reset')}</button><div class="motto">${t('motto')}</div>`;
  $('view').querySelectorAll('.row[data-b]').forEach(r=>r.onclick=()=>{location.hash='b/'+r.dataset.b});
  $('resetBtn').onclick=()=>confirmSheet(t('reset_q'),'',t('yes'),t('no'),()=>{ST={b:{},xp:0};save();viewHub()});
}

/* ---------- kitabın yolu ---------- */
function smoothPath(P){
  if(P.length<2) return '';
  let d=`M${P[0][0]},${P[0][1]}`;
  for(let i=0;i<P.length-1;i++){
    const p0=P[i-1]||P[i], p1=P[i], p2=P[i+1], p3=P[i+2]||p2;
    const c1=[p1[0]+(p2[0]-p0[0])/6, p1[1]+(p2[1]-p0[1])/6], c2=[p2[0]-(p3[0]-p1[0])/6, p2[1]-(p3[1]-p1[1])/6];
    d+=` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0]},${p2[1]}`;
  }
  return d;
}
function routeSVG(b){
  const P=b.stops.map(s=>s.p); const xs=P.map(p=>p[0]), ys=P.map(p=>p[1]);
  const cx=xs.reduce((a,b)=>a+b)/xs.length, cy=ys.reduce((a,b)=>a+b)/ys.length;
  const cur=b.stops.findIndex((s,i)=>isOpen(b,i)&&!keysOf(b.id,i));
  const dirs=b.stops.map((s,i)=>{ const [x,y]=s.p; const prev=P[i-1]||P[i], next=P[i+1]||P[i];
    let nx=x-(prev[0]+next[0])/2, ny=y-(prev[1]+next[1])/2; if(i===0||i===P.length-1){nx=x-cx;ny=y-cy}
    if(s.lb){[nx,ny]=s.lb} const L=Math.hypot(nx,ny)||1; return [nx/L,ny/L] });
  const SW=350; let u=(Math.max(...xs)-Math.min(...xs))*1.5/SW, box;
  const layout=()=>{ let X0=1e9,X1=-1e9,Y0=1e9,Y1=-1e9; const out=[];
    b.stops.forEach((s,i)=>{ const [x,y]=s.p, [nx,ny]=dirs[i], big=i===0||i===P.length-1; const fs=(big?13.5:11)*u;
      const name=tr(s.n); const lines=(name.length>11&&name.includes(' '))?[name.slice(0,name.lastIndexOf(' ')),name.slice(name.lastIndexOf(' ')+1)]:[name]; const w=Math.max(...lines.map(x=>x.length))*fs*0.56, off=12*u, extra=(lines.length-1)*fs*1.05;
      const anc=nx>0.35?'start':nx<-0.35?'end':'middle';
      const lx=x+nx*off, ly=y+ny*off+(ny>0.35?fs*0.85:ny<-0.35?-fs*0.15-extra:fs*0.35-extra/2);
      const bx0=anc==='start'?lx:anc==='end'?lx-w:lx-w/2; const by0=ly-fs*0.85;
      X0=Math.min(X0,bx0,x-10*u);X1=Math.max(X1,bx0+w,x+10*u);Y0=Math.min(Y0,by0,y-10*u);Y1=Math.max(Y1,ly+extra+fs*0.25,y+10*u);
      out.push({x,y,lx,ly,anc,fs,big,name,lines}) });
    return {X0,X1,Y0,Y1,out} };
  for(let it=0;it<3;it++){ box=layout(); let W0=box.X1-box.X0+16*u, H0=box.Y1-box.Y0+16*u; if(H0>W0*1.05) W0=H0/1.05; u=W0/SW }
  box=layout(); let W0=box.X1-box.X0+16*u, H0=box.Y1-box.Y0+16*u; let x0=box.X0-8*u, y0=box.Y0-8*u; if(H0>W0*1.05){const nw=H0/1.05; x0-=(nw-W0)/2; W0=nw}
  let nodes='', labels='';
  box.out.forEach((o,i)=>{ const k=keysOf(b.id,i), open=isOpen(b,i), r=(o.big?6.5:5.5)*u;
    labels+=`<text x="${o.lx.toFixed(1)}" y="${o.ly.toFixed(1)}" text-anchor="${o.anc}" font-size="${o.fs.toFixed(1)}" class="rl${o.big?' big':''}${open?'':' lck'}">${o.lines.map((ln,j)=>`<tspan x="${o.lx.toFixed(1)}" dy="${j?(o.fs*1.05).toFixed(1):0}">${esc(ln)}</tspan>`).join('')}</text>`;
    nodes+=`<g class="rn${k?' done':''}${i===cur?' cur':''}${open?'':' lck'}" data-i="${i}" transform="translate(${o.x},${o.y})"><circle r="${(16*u).toFixed(1)}" fill="transparent"/><rect x="${-r}" y="${-r}" width="${2*r}" height="${2*r}" transform="rotate(45)" rx="${(u*1.2).toFixed(1)}" stroke-width="${(2.2*u).toFixed(1)}"/></g>`;
  });
  return `<svg class="route" viewBox="${x0.toFixed(1)} ${y0.toFixed(1)} ${W0.toFixed(1)} ${H0.toFixed(1)}" preserveAspectRatio="xMidYMid meet"><path d="${smoothPath(P)}" class="rp" stroke-width="${(3.4*u).toFixed(1)}"/>${nodes}${labels}</svg>`;
}
function pathMap(b){
  const n=b.stops.length, H=104, Wd=340; let pts=[];
  for(let i=0;i<n;i++){ pts.push([Wd/2+Math.sin(i*1.05)*105, 56+i*H]) }
  const cur=b.stops.findIndex((s,i)=>isOpen(b,i)&&!keysOf(b.id,i));
  const svg=`<svg class="pline" viewBox="0 0 ${Wd} ${56+n*H}" preserveAspectRatio="none"><path d="${smoothPath(pts)}"/></svg>`;
  const nodes=b.stops.map((s,i)=>{const k=keysOf(b.id,i), open=isOpen(b,i);
    return `<button class="pn${k?' done':''}${i===cur?' cur':''}${open?'':' lck'}${s.boss?' boss':''}" data-i="${i}" style="left:${(pts[i][0]/Wd*100).toFixed(2)}%;top:${pts[i][1]}px"><span class="pc">${open?(s.boss?'<b>★</b>':`<b>${i+1}</b>`):IC.lock}</span><span class="pl"><b>${esc(tr(s.n))}</b>${k?keyRow(k):''}</span></button>`}).join('');
  const hero=(b.ser==='p'&&cur>=0)?`<img class="walker" src="img/guce.webp" alt="" style="left:calc(${(pts[cur][0]/Wd*100).toFixed(2)}% ${pts[cur][0]>Wd/2?'- 108px':'+ 46px'});top:${pts[cur][1]-46}px">`:'';
  return `<div class="pmap" style="height:${56+n*H}px">${svg}${nodes}${hero}</div>`;
}
function heroCard(b){
  const bk=bookKeys(b), mx=bookMax(b), c=coverSrc(b);
  if(b.kind==='route'){
    return `<div class="hero rte" style="--hc:${b.col}"><div class="hh"><span class="hn">${b.num}</span><span class="ht"><small>${esc(tr(b.road))}</small><b>${LANG==='az'?'Riyaziyyat':LANG==='en'?'Mathematics':'Математика'}</b><em>${esc(tr(b.sub))}</em></span></div>${routeSVG(b)}<div class="hf"><span>${esc(tr(b.from))}</span><span class="kt">${IC.key}${bk} / ${mx}</span></div></div>`;
  }
  const mascots=b.ser==='p'?`<div class="hmasc"><img src="img/qirat.webp" alt=""><img src="img/guce.webp" alt=""><img src="img/durat.webp" alt=""></div>`:'';
  const art=c?`<img class="hcov" src="${c}" alt="">`:b.ser==='a'?`<span class="hcov ai">${IC.robot}</span>`:`<span class="hcov dimc"><img src="/favicon.svg" alt=""><b>${esc(tr(b.title))}</b><small>Guvvatli Center</small></span>`;
  return `<div class="hero pt ${b.ser}" style="--hc:${b.col};--hi:${b.ink}"><div class="hrow"><span class="htx">${b.num&&b.ser!=='d'?`<span class="hn">${b.num}</span>`:''}<b>${esc(b.title?tr(b.title):b.ser==='e'?'English Kids':(LANG==='az'?'Riyaziyyat':LANG==='en'?'Mathematics':'Математика'))}</b><em>${esc(tr(b.sub))}</em></span>${art}</div>${mascots}<div class="hf"><span>${t('stops')(b.stops.length)}</span><span class="kt">${IC.key}${bk} / ${mx}</span></div></div>`;
}
function viewBook(id){
  const b=BYID[id]; if(!b) return viewHub();
  document.body.className='book s-'+b.ser; document.body.style.setProperty('--hc',b.col); top(bookName(b),'#'); hidePlay();
  $('pageHead').innerHTML='';
  let body=heroCard(b);
  if(b.kind==='route'){
    body+=`<div class="slist">`+b.stops.map((s,i)=>{const k=keysOf(b.id,i),open=isOpen(b,i);return `<button class="srow${open?'':' lck'}${s.boss?' boss':''}" data-i="${i}"><span class="sd${k?' on':''}"><i></i></span><span class="rt2"><b>${esc(tr(s.n))}</b><small>${esc(tr(s.t))}</small></span>${open?keyRow(k):`<span class="lk">${IC.lock}</span>`}</button>`}).join('')+`</div>`;
  } else body+=pathMap(b);
  $('view').innerHTML=body+`<div class="motto">${t('motto')}</div>`;
  $('view').querySelectorAll('[data-i]').forEach(el=>el.addEventListener('click',()=>stopSheet(b,+el.dataset.i)));
  const cur=$('view').querySelector('.pn.cur'); if(cur&&cur.offsetTop>window.innerHeight*0.6) setTimeout(()=>window.scrollTo({top:cur.offsetTop-window.innerHeight/2+200,behavior:'smooth'}),250);
}
function stopSheet(b,i){
  const s=b.stops[i], open=isOpen(b,i), k=keysOf(b.id,i);
  const box=$('sheetBox');
  box.innerHTML=`<div class="ssh" style="--hc:${b.col}"><small>${esc(bookName(b))}${s.boss?`&nbsp;&nbsp;<span class="bt">${t('boss')}</span>`:''}</small><h3>${esc(tr(s.n))}</h3><p>${esc(tr(s.t))}</p>${keyRow(k,4,'lg')}</div>${open?`<button class="ok go" id="goBtn">${t('start')}</button>`:`<p class="lkp">${IC.lock}${t('locked')}</p>`}<button class="cancel" id="shClose">${t('map')}</button>`;
  $('sheet').hidden=false;
  $('shClose').onclick=()=>{$('sheet').hidden=true};
  if(open) $('goBtn').onclick=()=>{$('sheet').hidden=true;location.hash=`p/${b.id}/${i}`};
}
$('sheet').onclick=e=>{if(e.target.id==='sheet')$('sheet').hidden=true};
function confirmSheet(h,p,yes,no,fn){
  $('sheetBox').innerHTML=`<h3>${h}</h3>${p?`<p style="color:var(--muted)">${p}</p>`:''}<button class="ok" id="cfY">${yes}</button><button class="cancel" id="cfN">${no}</button>`;
  $('sheet').hidden=false; $('cfY').onclick=()=>{$('sheet').hidden=true;fn()}; $('cfN').onclick=()=>{$('sheet').hidden=true};
}

/* ---------- oyun ---------- */
let P=null;
function makeQuestions(b,s){
  const N=s.boss?10:8; setN(b.dim?5:4);
  const qs=[], seen=new Set(); let guard=0;
  const pool=shuf(s.gen);
  while(qs.length<N&&guard<400){ guard++; const g=pool[qs.length%pool.length]; const [id,d,...a]=g;
    let q; try{ q=G[id](d,...a) }catch(e){ continue }
    const key=q.q.az+'|'+(q.o?q.o.map(o=>o.az).join(','):q.val); if(seen.has(key)) continue; seen.add(key);
    if(s.code&&q.num!=null&&qs.length%3===2){ q={q:q.q,ex:q.ex,fig:q.fig,inp:1,val:q.num,show:q.o[q.a],coded:1} }
    qs.push(q);
  }
  return qs;
}
function hidePlay(){ $('play').hidden=true; document.body.classList.remove('playing') }
function startPlay(bid,i){
  const b=BYID[bid]; if(!b||!b.stops[i]) return viewHub(); if(!isOpen(b,i)){ location.hash='b/'+bid; return }
  const s=b.stops[i];
  P={b,i,s,qs:makeQuestions(b,s),n:0,ok:0,hearts:3,combo:0,xp:0,answered:false};
  document.body.classList.add('playing'); $('play').hidden=false;
  $('play').style.setProperty('--hc',b.col); $('play').className='play s-'+b.ser+(b.eng?' eng':'');
  $('pStop').innerHTML=tr(s.n)===tr(s.t)?`<b>${esc(bookName(b))}</b><small>${esc(tr(s.t))}</small>`:`<b>${esc(tr(s.n))}</b><small>${esc(tr(s.t))}</small>`;
  $('pClose').onclick=()=>confirmSheet(t('quit'),t('quit_p'),t('leave'),t('stay'),()=>{location.hash='b/'+bid});
  renderQ();
}
function hearts(){ $('pHearts').innerHTML=[0,1,2].map(k=>`<i class="${k<P.hearts?'on':''}">${IC.heart}</i>`).join('') }
let bubT=null;
function bubble(text,ms){ const m=$('pMasc'); clearTimeout(bubT); if(P.b.ser==='p'||P.b.ser==='e'){ m.hidden=false; m.querySelector('span').textContent=text; m.classList.remove('pop'); void m.offsetWidth; m.classList.add('pop'); bubT=setTimeout(()=>{m.hidden=true},ms||3200) } else m.hidden=true }
function renderQ(){
  const q=P.qs[P.n]; P.answered=false; hearts();
  $('pBar').style.width=`${(P.n/P.qs.length)*100}%`;
  $('pFb').hidden=true; $('pFb').className='fb';
  const lang=P.b.eng?'en':LANG;
  $('pQ').innerHTML=(q.coded?`<span class="coded">${t('coded')}</span>`:'')+q.q[lang];
  $('pFig').innerHTML=q.fig||''; $('pFig').hidden=!q.fig;
  const box=$('pOpts');
  if(q.inp){
    box.className='opts inp';
    box.innerHTML=`<input id="pIn" inputmode="decimal" autocomplete="off" placeholder="${t('type')}"><button class="ok" id="pChk">${t('check')}</button>`;
    const go=()=>{ const v=$('pIn').value.trim().replace(',','.').replace('−','-'); if(!v) return; answer(Math.abs(parseFloat(v)-q.val)<1e-6) };
    $('pChk').onclick=go; $('pIn').onkeydown=e=>{if(e.key==='Enter')go()}; setTimeout(()=>$('pIn').focus(),50);
  } else {
    const lab=P.b.dim?['A','B','C','D','E']:null;
    box.className='opts'+(q.big?' grid':'')+(q.o.every(o=>String(o[lang]).length<12)&&!q.big&&!lab?' two':'');
    box.innerHTML=q.o.map((o,k)=>`<button class="opt" data-k="${k}">${lab?`<span class="ol">${lab[k]}</span>`:''}<span class="ot">${o[lang]}</span></button>`).join('');
    box.querySelectorAll('.opt').forEach(btn=>btn.onclick=()=>{ if(P.answered) return; const k=+btn.dataset.k; btn.classList.add('pick'); answer(k===q.a,k) });
  }
  tex($('pCard')); tex(box);
  if(P.n===0) bubble(P.b.eng?'Let’s go! Amaravati, Amaravati, Chandrika, Kintamani, Kintamani, Ishvara!':pickOne(t('guce')));
  else if(P.b.ser!=='p'&&P.b.ser!=='e') $('pMasc').hidden=true;
  window.scrollTo(0,0); $('play').scrollTop=0;
}
const pickOne=a=>a[Math.floor(Math.random()*a.length)];
function sound(ok){ try{ const A=window.__ac||(window.__ac=new (window.AudioContext||window.webkitAudioContext)()); const o=A.createOscillator(), g=A.createGain(); o.connect(g); g.connect(A.destination);
  const now=A.currentTime; o.type=ok?'sine':'triangle'; o.frequency.setValueAtTime(ok?660:220,now); if(ok) o.frequency.setValueAtTime(880,now+0.09);
  g.gain.setValueAtTime(0.0001,now); g.gain.exponentialRampToValueAtTime(0.18,now+0.02); g.gain.exponentialRampToValueAtTime(0.0001,now+(ok?0.28:0.32)); o.start(now); o.stop(now+0.35) }catch(e){} }
function answer(ok,k){
  if(P.answered) return; P.answered=true; const q=P.qs[P.n]; const lang=P.b.eng?'en':LANG;
  sound(ok); if(!ok&&navigator.vibrate) try{navigator.vibrate(60)}catch(e){}
  const opts=$('pOpts').querySelectorAll('.opt');
  if(!q.inp){ opts.forEach((b,j)=>{ b.disabled=true; if(j===q.a) b.classList.add('right'); else if(j===k) b.classList.add('wrong') }) }
  else { $('pIn').disabled=true; $('pChk').disabled=true; $('pIn').classList.add(ok?'right':'wrong') }
  let gain=0;
  if(ok){ P.ok++; P.combo++; gain=10+(P.combo>=3?5:0)+(P.s.boss?5:0); P.xp+=gain }
  else { P.combo=0; P.hearts--; hearts(); const h=$('pHearts').querySelectorAll('i')[P.hearts]; if(h){h.classList.add('lose')} }
  const ans=q.inp?(q.show?q.show[lang]:q.val):q.o[q.a][lang];
  const fb=$('pFb'); fb.className='fb '+(ok?'good':'bad'); fb.hidden=false;
  const praise=ok?(P.b.eng?pickOne(EN_PRAISE):pickOne(t('correct'))):t('wrong');
  fb.innerHTML=`<div class="fbh"><b>${praise}</b>${ok?`<span class="gain">${t('gain')(gain)}</span>`:''}</div>${ok?'':`<p class="ra">${t('right_ans')}: <span>${ans}</span></p>`}${q.ex?`<p class="ex">${q.ex[lang]}</p>`:''}<button class="ok" id="pNext">${t('cont')}</button>`;
  tex(fb);
  if(ok&&(P.b.ser==='p')&&Math.random()<.5) bubble(pickOne(t('praise')),2000); else if(!ok){ clearTimeout(bubT); $('pMasc').hidden=true }
  $('pNext').onclick=next; setTimeout(()=>{ const nb=$('pNext'); if(nb) nb.focus({preventScroll:true}); fb.scrollIntoView({behavior:'smooth',block:'end'}) },60);
}
function next(){
  if(P.hearts<=0) return finish(false);
  P.n++; if(P.n>=P.qs.length) return finish(true); renderQ();
}
function finish(passed){
  const N=P.qs.length; let keys=0;
  if(passed){ keys=1; if(P.ok>=N-2) keys=2; if(P.ok>=N-1) keys=3; if(P.ok===N) keys=4 }
  const b=P.b, i=P.i; const prev=keysOf(b.id,i);
  if(passed){ ST.b[b.id]=ST.b[b.id]||[]; ST.b[b.id][i]=Math.max(prev,keys) }
  ST.xp=(ST.xp||0)+P.xp; save();
  $('pBar').style.width=passed?'100%':`${(P.n/N)*100}%`;
  const hasNext=passed&&i+1<b.stops.length;
  $('pFb').hidden=true; $('pFig').hidden=true; $('pMasc').hidden=true;
  $('pQ').innerHTML=`<div class="res ${passed?'win':'lose'}">${passed?keyRow(keys,4,'xl anim'):`<div class="broken">${IC.heart}</div>`}<h3>${passed?t('done'):t('fail')}</h3><p>${passed?t('keys_got')(keys):t('fail_p')}</p><div class="rs"><span>${t('score')(P.ok,N)}</span><span>${t('gain')(P.xp)}</span></div></div>`;
  $('pOpts').className='opts res-b';
  $('pOpts').innerHTML=(hasNext?`<button class="ok" id="rNext">${t('next')}</button>`:'')+`<button class="ok alt" id="rAgain">${t('again')}</button><button class="cancel" id="rMap">${t('map')}</button>`;
  if(hasNext) $('rNext').onclick=()=>{location.hash=`p/${b.id}/${i+1}`};
  $('rAgain').onclick=()=>startPlay(b.id,i);
  $('rMap').onclick=()=>{location.hash='b/'+b.id};
  if(b.ser==='p'&&passed){ $('pMasc').hidden=false; $('pMasc').querySelector('span').textContent=pickOne(t('praise')) }
}

/* ---------- marşrut ---------- */
function route(){
  const h=location.hash.replace('#','');
  $('sheet').hidden=true;
  if(h.startsWith('b/')){ window.scrollTo(0,0); viewBook(h.slice(2)) }
  else if(h.startsWith('p/')){ const [,bid,i]=h.split('/'); if(!$('view').innerHTML) viewBook(bid); startPlay(bid,+i) }
  else { window.scrollTo(0,0); viewHub() }
}
window.addEventListener('hashchange',route);
langUI(); route();
})();
