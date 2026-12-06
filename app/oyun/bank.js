/* Guvvatli Center · Açar yolu · sual bankı
   Hər generator G[id](d) bir sual qaytarır: {q, o, a, ex, fig} və ya rəqəmli cavab üçün {q, inp, val}.
   Bütün cavablar kodla hesablanır, əl ilə yazılmır. */
(function(){
const LG=['az','en','ru'];
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
const lcm=(a,b)=>a/gcd(a,b)*b;
const C=(n,k)=>{if(k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)};
const mpow=(b,e,m)=>{let r=1n,B=BigInt(b)%BigInt(m),E=BigInt(e),Mm=BigInt(m);while(E>0n){if(E&1n)r=r*B%Mm;B=B*B%Mm;E>>=1n}return Number(r)};
const fm=(x,l)=>{ if(Number.isInteger(x)) return String(x); const s=String(+x.toFixed(4)); return l==='en'?s:s.replace('.','{,}') };
const fmt=(x,l)=>{ if(Number.isInteger(x)) return String(x); const s=String(+x.toFixed(4)); return l==='en'?s:s.replace('.',',') };
const ruPl=(n,a,b,c)=>{const m10=n%10,m100=n%100;if(m10===1&&m100!==11)return a;if(m10>=2&&m10<=4&&(m100<10||m100>=20))return b;return c};
const W=(az,en,ru)=>({az,en,ru});
/* ---- azərbaycan dilində rəqəmdən sonra şəkilçi ---- */
const AZU=['sıfır','bir','iki','üç','dörd','beş','altı','yeddi','səkkiz','doqquz'], AZT=['','on','iyirmi','otuz','qırx','əlli','altmış','yetmiş','səksən','doxsan'];
const azW=n=>{n=Math.abs(n);if(n%10)return AZU[n%10];if(n%100)return AZT[(n%100)/10];if(n%1000)return 'yüz';if(n===0)return 'sıfır';return 'min'};
const azV=n=>{const w=azW(n);const v=w.match(/[aıoueəiöü]/g);return v[v.length-1]};
const azEndV=n=>/[aıoueəiöü]$/.test(azW(n));
const azDat=n=>{const back='aıou'.includes(azV(n));return '-'+(azEndV(n)?'y':'')+(back?'a':'ə')};
const azCop=n=>{const v=azV(n);return '-d'+('aı'.includes(v)?'ır':'eəi'.includes(v)?'ir':'ou'.includes(v)?'ur':'ür')};
const azOrd=n=>{const v=azV(n);return '-c'+('aı'.includes(v)?'ı':'eəi'.includes(v)?'i':'ou'.includes(v)?'u':'ü')};

function T(x){
  if(x==null) return null;
  if(typeof x==='number') return {az:`$${fm(x,'az')}$`,en:`$${fm(x,'en')}$`,ru:`$${fm(x,'ru')}$`};
  if(typeof x==='string') return {az:x,en:x,ru:x};
  if(typeof x==='function'){const o={};LG.forEach(l=>o[l]=x(l));return o}
  return x;
}
const M=s=>T(`$${s}$`);                    // latex hər dildə eyni
const FR=(p,q)=>{ const g=gcd(p,q); p/=g; q/=g; if(q<0){p=-p;q=-q} return q===1?`${p}`:`${p<0?'-':''}\\dfrac{${Math.abs(p)}}{${q}}` };
let NOPT=4;
function Q(o){
  const q=T(o.q), ex=o.ex?T(o.ex):null;
  if(o.inp) return {q,ex,fig:o.fig||'',inp:1,val:o.val,show:T(o.show!=null?o.show:o.val),eng:!!o.eng};
  const A=T(o.a); const seen=new Set([A.az]);
  let D=(o.d||[]).map(T).filter(x=>x&&!seen.has(x.az)&&(seen.add(x.az),true));
  const need=(o.n||NOPT)-1;
  if(D.length<need){
    const isN=typeof o.a==='number';
    const gen=o.pk||(isN?(i=>{const st=Math.ceil(i/2)*(isN&&!Number.isInteger(o.a)?0.5:1);const c=i%2?o.a+st:o.a-st;return (c<0&&o.a>=0)?null:+c.toFixed(2)}):null);
    for(let i=1;gen&&D.length<need&&i<80;i++){const c=T(gen(i));if(c&&!seen.has(c.az)){seen.add(c.az);D.push(c)}}
  }
  D=shuf(D).slice(0,need);
  const opts=shuf([A,...D]);
  const r={q,ex,fig:o.fig||'',o:opts,a:opts.indexOf(A),eng:!!o.eng,big:!!o.big};
  if(typeof o.a==='number') r.num=o.a;
  return r;
}
const near=(a,k=6,minv=-1e9)=>{const s=new Set();const c=[a+1,a-1,a+2,a-2,a+10,a-10,a*2,Math.round(a/2),a+3,a-3,a+5,a-5,a+k,a-k,a+11,a-9];c.forEach(v=>{if(v!==a&&v>=minv&&Number.isFinite(v))s.add(v)});return [...s]};
const nearP=a=>near(a,6,0);

/* ---- adlar (yalnız ibtidai siniflər) ---- */
const HERO=[{az:'Güce',en:'Güce',ru:'Гюдже',gen:'Gücenin',rug:'Гюдже'},{az:'Qırat',en:'Qırat',ru:'Гырат',gen:'Qıratın',rug:'Гырата'},{az:'Dürat',en:'Dürat',ru:'Дюрат',gen:'Düratın',rug:'Дюрата'},{az:'Həmzə',en:'Həmzə',ru:'Хамза',gen:'Həmzənin',rug:'Хамзы'}];
const FRUIT=[{e:'🍎',az:'alma',poss:'alması',acc:'almanı',en:['apple','apples'],ru:['яблоко','яблока','яблок']},{e:'🍐',az:'armud',poss:'armudu',acc:'armudu',en:['pear','pears'],ru:['груша','груши','груш']},{e:'🥕',az:'kök',poss:'kökü',acc:'kökü',en:['carrot','carrots'],ru:['морковка','морковки','морковок']},{e:'⭐',az:'ulduz',en:['star','stars'],ru:['звезда','звезды','звёзд']},{e:'🌸',az:'çiçək',en:['flower','flowers'],ru:['цветок','цветка','цветков']},{e:'🍪',az:'peçenye',en:['cookie','cookies'],ru:['печенье','печенья','печений']}];
const fn=(f,n,l)=>l==='az'?f.az:l==='en'?f.en[n===1?0:1]:ruPl(n,...f.ru);

/* ---- fiqurlar ---- */
function clockSVG(h,m){
  const a=(m/60)*360, b=((h%12)+m/60)*30, r=Math.PI/180;
  const hx=60+30*Math.sin(b*r), hy=60-30*Math.cos(b*r), mx=60+43*Math.sin(a*r), my=60-43*Math.cos(a*r);
  let t=''; for(let i=1;i<=12;i++){const q=i*30*r;t+=`<text x="${60+40*Math.sin(q)}" y="${64+40*-Math.cos(q)}" text-anchor="middle" font-size="10" font-weight="700" fill="#10161A">${i}</text>`}
  let ticks=''; for(let i=0;i<60;i++){const q=i*6*r,L=i%5?3:6;ticks+=`<line x1="${60+52*Math.sin(q)}" y1="${60-52*Math.cos(q)}" x2="${60+(52-L)*Math.sin(q)}" y2="${60-(52-L)*Math.cos(q)}" stroke="#10161A" stroke-width="${i%5?1:2}"/>`}
  return `<svg class="fig clock" viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="#fff" stroke="#0B5A3A" stroke-width="5"/>${ticks}${t}<line x1="60" y1="60" x2="${hx}" y2="${hy}" stroke="#10161A" stroke-width="5" stroke-linecap="round"/><line x1="60" y1="60" x2="${mx}" y2="${my}" stroke="#E4573D" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="60" r="4" fill="#10161A"/></svg>`;
}
function polySVG(n){
  let p=[]; for(let i=0;i<n;i++){const q=(i/n)*2*Math.PI-Math.PI/2;p.push(`${(60+44*Math.cos(q)).toFixed(1)},${(62+44*Math.sin(q)).toFixed(1)}`)}
  return `<svg class="fig" viewBox="0 0 120 120"><polygon points="${p.join(' ')}" fill="#C6F26B" stroke="#0B5A3A" stroke-width="4" stroke-linejoin="round"/></svg>`;
}
function gridSVG(w,h){
  const s=Math.min(22,200/Math.max(w,h)); let r='';
  for(let i=0;i<w;i++)for(let j=0;j<h;j++) r+=`<rect x="${4+i*s}" y="${4+j*s}" width="${s}" height="${s}" fill="#DDF1EF" stroke="#0F8B84" stroke-width="1.5"/>`;
  return `<svg class="fig wide" viewBox="0 0 ${8+w*s} ${8+h*s}">${r}</svg>`;
}
function rectSVG(a,b,l){
  return `<svg class="fig wide" viewBox="0 0 220 130"><rect x="30" y="20" width="160" height="80" rx="4" fill="#E3E7F7" stroke="#3B4A9C" stroke-width="4"/><text x="110" y="122" text-anchor="middle" font-size="15" font-weight="700" fill="#10161A">${a} ${l==='ru'?'см':l==='en'?'cm':'sm'}</text><text x="20" y="64" text-anchor="end" font-size="15" font-weight="700" fill="#10161A">${b}</text></svg>`;
}
const emojis=(e,n)=>`<div class="emo">${Array.from({length:n},()=>`<span>${e}</span>`).join('')}</div>`;

const G={};

/* =================== İBTİDAİ SİNİFLƏR =================== */
G.P_count=d=>{ const f=pick(FRUIT), n=R(3,d>1?15:9);
  return Q({q:l=>l==='az'?`Şəkildə neçə ${f.az} var?`:l==='en'?`How many ${f.en[1]} are there?`:`Сколько здесь предметов?`, fig:emojis(f.e,n), a:n, d:nearP(n)}) };
G.P_add=d=>{ let a,b; if(d===1){a=R(1,10);b=R(1,10)} else if(d===2){a=R(11,69);b=R(5,30)} else {a=R(120,799);b=R(100,199)}
  return Q({q:M(`${a} + ${b} = \\;?`), a:a+b, d:nearP(a+b), ex:M(`${a} + ${b} = ${a+b}`)}) };
G.P_sub=d=>{ let a,b; if(d===1){a=R(6,20);b=R(1,a-1)} else if(d===2){a=R(40,99);b=R(11,a-10)} else {a=R(400,999);b=R(120,a-100)}
  return Q({q:M(`${a} - ${b} = \\;?`), a:a-b, d:nearP(a-b), ex:M(`${a} - ${b} = ${a-b}`)}) };
G.P_miss=d=>{ const a=R(2,d>1?40:9), b=R(2,d>1?40:9), c=a+b; const t=R(0,2);
  const s=t===0?`${a} + \\square = ${c}`:t===1?`\\square + ${b} = ${c}`:`${c} - \\square = ${a}`;
  const ans=t===0?b:t===1?a:b;
  return Q({q:l=>(l==='az'?'Boş xanaya hansı ədəd yazılmalıdır?':l==='en'?'Which number goes in the box?':'Какое число нужно вписать в клетку?')+`<br>$${s}$`, a:ans, d:nearP(ans)}) };
G.P_cmp=d=>{ const top=d>1?999:99; const s=new Set(); while(s.size<4) s.add(R(d>1?100:10,top)); const v=[...s]; const big=Math.random()<.5; const ans=big?Math.max(...v):Math.min(...v);
  return Q({q:l=>big?(l==='az'?'Ən böyük ədəd hansıdır?':l==='en'?'Which number is the greatest?':'Какое число самое большое?'):(l==='az'?'Ən kiçik ədəd hansıdır?':l==='en'?'Which number is the smallest?':'Какое число самое маленькое?'), a:ans, d:v.filter(x=>x!==ans)}) };
G.P_seq=d=>{ let s,ans,ex;
  if(d<3){ const a=R(1,20), st=R(2,d>1?9:5); s=[a,a+st,a+2*st,a+3*st]; ans=a+4*st; ex=W(`Hər dəfə ${st} artır.`,`It grows by ${st} each time.`,`Каждый раз прибавляется ${st}.`) }
  else { const a=R(1,4), q=pick([2,3]); s=[a,a*q,a*q*q,a*q*q*q]; ans=a*q**4; ex=W(`Hər ədəd əvvəlkinin ${q} mislidir.`,`Each number is ${q} times the previous one.`,`Каждое число в ${q} раза больше предыдущего.`) }
  return Q({q:l=>(l==='az'?'Ardıcıllığı davam etdirin:':l==='en'?'Continue the pattern:':'Продолжите ряд:')+`<br>$${s.join(',\\; ')},\\; ?$`, a:ans, d:nearP(ans), ex}) };
G.P_mul=d=>{ let a,b; if(d===1){a=R(2,5);b=R(2,10)} else if(d===2){a=R(3,9);b=R(3,9)} else {a=R(12,49);b=R(3,9)}
  return Q({q:M(`${a} \\cdot ${b} = \\;?`), a:a*b, d:[a*b+a,a*b-a,a*b+b,a*b-b,a*b+1,a*b-1,a*b+10].filter(x=>x>0), ex:M(`${a} \\cdot ${b} = ${a*b}`)}) };
G.P_div=d=>{ const b=R(2,d>1?9:5), q=R(2,d>2?25:10), a=b*q;
  return Q({q:l=>`$${a} ${l==='en'?'\\div':':'} ${b} = \\;?$`, a:q, d:nearP(q).filter(x=>x>0)}) };
G.P_divr=d=>{ const b=R(3,9), q=R(3,12), r=R(1,b-1), a=b*q+r;
  return Q({q:l=>(l==='az'?`$${a} : ${b}$ bölməsində qalıq neçədir?`:l==='en'?`What is the remainder of $${a} \\div ${b}$?`:`Какой остаток при делении $${a} : ${b}$?`), a:r, d:[...Array(b).keys()].filter(x=>x!==r).concat([b]), ex:M(`${a} = ${b}\\cdot${q} + ${r}`)}) };
G.P_even=d=>{ const odd=Math.random()<.5, top=d>1?999:99; const v=new Set(); while(v.size<3){const x=R(10,top); if((x%2===1)!==odd) v.add(x)} let a; do{a=R(10,top)}while((a%2===1)!==odd);
  return Q({q:l=>odd?(l==='az'?'Hansı ədəd təkdir?':l==='en'?'Which number is odd?':'Какое число нечётное?'):(l==='az'?'Hansı ədəd cütdür?':l==='en'?'Which number is even?':'Какое число чётное?'), a, d:[...v]}) };
G.P_place=d=>{ const n=R(100,d>2?9999:999); const s=String(n); const pos=pick(s.length===4?[0,1,2]:[0,1]);
  const names={az:['təklik','onluq','yüzlük'],en:['ones','tens','hundreds'],ru:['единиц','десятков','сотен']};
  const dig=+s[s.length-1-pos];
  return Q({q:l=>l==='az'?`$${n}$ ədədində ${names.az[pos]} mərtəbəsində hansı rəqəm durur?`:l==='en'?`In $${n}$, which digit is in the ${names.en[pos]} place?`:`Какая цифра стоит в разряде ${names.ru[pos]} в числе $${n}$?`,
    a:dig, d:[...new Set(s.split('').map(Number))].filter(x=>x!==dig).concat([0,1,2,3,4,5,6,7,8,9].filter(x=>x!==dig))}) };
G.P_shape=d=>{ const n=pick([3,4,5,6,8]);
  return Q({q:l=>l==='az'?'Bu fiqurun neçə tərəfi var?':l==='en'?'How many sides does this shape have?':'Сколько сторон у этой фигуры?', fig:polySVG(n), a:n, d:[3,4,5,6,7,8,9].filter(x=>x!==n)}) };
G.P_clock=d=>{ const h=R(1,12); const m=d===1?pick([0,30]):d===2?pick([0,15,30,45]):R(0,11)*5;
  const f=(H,Mn)=>`$${H}{:}${String(Mn).padStart(2,'0')}$`;
  const ds=[[h%12+1,m],[h===1?12:h-1,m],[h,(m+30)%60],[(m/5)||12,h*5%60],[h,(m+15)%60]];
  return Q({q:l=>l==='az'?'Saat neçədir?':l==='en'?'What time is it?':'Который час?', fig:clockSVG(h,m), a:f(h,m), d:ds.map(([H,Mn])=>f(H,Mn))}) };
G.P_frac=d=>{ const k=pick(d>1?[2,3,4,5]:[2,4]), n=k*R(2,d>1?12:6), a=d>2?R(1,k-1):1;
  const ans=n/k*a;
  return Q({q:l=>l==='az'?`$${n}$ ədədinin $\\dfrac{${a}}{${k}}$ hissəsi neçədir?`:l==='en'?`What is $\\dfrac{${a}}{${k}}$ of $${n}$?`:`Чему равна $\\dfrac{${a}}{${k}}$ от числа $${n}$?`, a:ans, d:nearP(ans).concat([n/k,n-ans]).filter(x=>x>0), ex:M(`${n} : ${k} \\cdot ${a} = ${ans}`)}) };
G.P_units=d=>{ const t=R(0,3); let q,a,dd;
  if(t===0){const m=R(2,9);a=m*100;q=W(`$${m}$ m neçə santimetrdir?`,`How many centimetres are in $${m}$ m?`,`Сколько сантиметров в $${m}$ м?`);dd=[m*10,m*1000,a+100,a-100]}
  else if(t===1){const k=R(2,9);a=k*1000;q=W(`$${k}$ kq neçə qramdır?`,`How many grams are in $${k}$ kg?`,`Сколько граммов в $${k}$ кг?`);dd=[k*100,k*10,a+500,k*10000]}
  else if(t===2){const h=R(2,5);a=h*60;q=W(`$${h}$ saat neçə dəqiqədir?`,`How many minutes are in $${h}$ hours?`,`Сколько минут в $${h}$ ч?`);dd=[h*100,h*30,a+60,a-60]}
  else {const w=R(2,6);a=w*7;q=W(`$${w}$ həftə neçə gündür?`,`How many days are in $${w}$ weeks?`,`Сколько дней в $${w}$ неделях?`);dd=[w*5,w*10,a+7,a-1]}
  return Q({q,a,d:dd}) };
G.P_perim=d=>{ const a=R(3,15), b=R(2,a-1); const sq=Math.random()<.3; const P=sq?4*a:2*(a+b);
  return Q({q:l=>sq?(l==='az'?`Kvadratın tərəfi $${a}$ sm-dir. Perimetri neçə santimetrdir?`:l==='en'?`A square has side $${a}$ cm. What is its perimeter in cm?`:`Сторона квадрата $${a}$ см. Чему равен его периметр в см?`):(l==='az'?`Düzbucaqlının tərəfləri $${a}$ sm və $${b}$ sm-dir. Perimetri neçə santimetrdir?`:l==='en'?`A rectangle has sides $${a}$ cm and $${b}$ cm. What is its perimeter in cm?`:`Стороны прямоугольника $${a}$ см и $${b}$ см. Чему равен периметр в см?`),
    a:P, d:[sq?a*a:a*b, sq?2*a:a+b, P+2, P-2, P+4].filter(x=>x>0), ex:sq?M(`4\\cdot ${a} = ${P}`):M(`2\\cdot(${a}+${b}) = ${P}`)}) };
G.P_area=d=>{ const w=R(2,d>1?8:6), h=R(2,d>1?6:4);
  if(d<3) return Q({q:l=>l==='az'?'Fiqur neçə kvadratdan ibarətdir?':l==='en'?'How many squares make this shape?':'Из скольких квадратов состоит фигура?', fig:gridSVG(w,h), a:w*h, d:[w*h+1,w*h-1,2*(w+h),w+h,w*h+w].filter(x=>x>0)});
  const a=R(4,15), b=R(2,9);
  return Q({q:l=>l==='az'?`Düzbucaqlının uzunluğu $${a}$ sm, eni $${b}$ sm-dir. Sahəsi neçə kvadrat santimetrdir?`:l==='en'?`A rectangle is $${a}$ cm long and $${b}$ cm wide. What is its area in square cm?`:`Длина прямоугольника $${a}$ см, ширина $${b}$ см. Чему равна площадь в см²?`, a:a*b, d:[2*(a+b),a+b,a*b+a,a*b-b,a*b+10], ex:M(`${a}\\cdot ${b} = ${a*b}`)}) };
G.P_word=d=>{ const h=pick(HERO), f=pick(FRUIT.slice(0,3)); const t=d===1?R(0,1):R(0,2); let a,b,ans,q,ex;
  if(t===0){a=R(3,d>1?40:9);b=R(2,d>1?30:9);ans=a+b;
    q=l=>l==='az'?`${h.gen} $${a}$ ${f.poss} var idi. Ona daha $${b}$ ${f.az} verdilər. İndi onun neçə ${f.poss} var?`:l==='en'?`${h.en} had $${a}$ ${fn(f,a,'en')}. Then ${h.en} got $${b}$ more. How many ${f.en[1]} does ${h.en} have now?`:`У ${h.rug} было $${a}$ ${fn(f,a,'ru')}. Ему дали ещё $${b}$. Сколько стало?`; ex=M(`${a}+${b}=${ans}`)}
  else if(t===1){a=R(8,d>1?60:18);b=R(2,a-2);ans=a-b;
    q=l=>l==='az'?`${h.gen} $${a}$ ${f.poss} var idi. $${b}$ ${f.acc} dostlarına verdi. Neçə ${f.az} qaldı?`:l==='en'?`${h.en} had $${a}$ ${fn(f,a,'en')} and gave $${b}$ to friends. How many are left?`:`У ${h.rug} было $${a}$ ${fn(f,a,'ru')}. $${b}$ он отдал друзьям. Сколько осталось?`; ex=M(`${a}-${b}=${ans}`)}
  else {a=R(3,9);b=R(2,9);ans=a*b;
    q=l=>l==='az'?`Hər səbətdə $${b}$ ${f.az} var. ${h.az} $${a}$ səbət gətirdi. Cəmi neçə ${f.az} gətirdi?`:l==='en'?`Each basket has $${b}$ ${fn(f,b,'en')}. ${h.en} brought $${a}$ baskets. How many ${f.en[1]} in total?`:`В каждой корзине по $${b}$ ${fn(f,b,'ru')}. ${h.ru} принёс $${a}$ ${ruPl(a,'корзину','корзины','корзин')}. Сколько всего?`; ex=M(`${a}\\cdot${b}=${ans}`)}
  // az: şəkilçilər üçün adı sabit formada saxlayırıq
  return Q({q:T(q),a:ans,d:nearP(ans),ex}) };
G.P_queue=d=>{ const a=R(2,9), b=R(2,9), n=a+b-1, h=pick(HERO);
  return Q({q:l=>l==='az'?`Uşaqlar bir sırada dayanıb. ${h.az} soldan $${a}$${azOrd(a)}, sağdan isə $${b}$${azOrd(b)} yerdədir. Sırada neçə uşaq var?`:l==='en'?`Children stand in a row. ${h.en} is number $${a}$ from the left and number $${b}$ from the right. How many children are in the row?`:`Дети стоят в ряд. ${h.ru} стоит $${a}$-м слева и $${b}$-м справа. Сколько детей в ряду?`,
    a:n, d:[a+b,a+b+1,a+b-2,Math.abs(a-b)+1,a*b].filter(x=>x>0), ex:M(`${a}+${b}-1=${n}`)}) };
G.P_legs=d=>{ const c=R(2,9), hs=R(2,9), heads=c+hs, legs=2*c+4*hs;
  return Q({q:l=>l==='az'?`Həyətdə toyuqlar və atlar var. Cəmi $${heads}$ baş və $${legs}$ ayaq sayılır. Neçə at var?`:l==='en'?`In a yard there are chickens and horses: $${heads}$ heads and $${legs}$ legs in total. How many horses are there?`:`Во дворе куры и лошади. Всего $${heads}$ ${ruPl(heads,'голова','головы','голов')} и $${legs}$ ${ruPl(legs,'нога','ноги','ног')}. Сколько лошадей?`,
    a:hs, d:[c,hs+1,hs-1,heads,hs+2].filter(x=>x>0), ex:W(`Hamısı toyuq olsaydı, $${2*heads}$ ayaq olardı. Artıq $${legs-2*heads}$ ayaq atlarındır: $${legs-2*heads} : 2 = ${hs}$.`,`If all were chickens there would be $${2*heads}$ legs. The extra $${legs-2*heads}$ legs belong to horses: $${legs-2*heads} \\div 2 = ${hs}$.`,`Если бы все были курами, ног было бы $${2*heads}$. Лишние $${legs-2*heads}$ ног у лошадей: $${legs-2*heads} : 2 = ${hs}$.`)}) };

/* =================== 5-ci SİNİF (Lütfi Zadə) =================== */
G.M_order=d=>{ let s,v,wrong; const t=R(0,3);
  if(t===0){const b=R(2,9),c=R(2,9),a=R(10,60);s=`${a} + ${b} \\cdot ${c}`;v=a+b*c;wrong=(a+b)*c}
  else if(t===1){const a=R(2,9),b=R(2,9),c=R(2,9);s=`(${a} + ${b}) \\cdot ${c}`;v=(a+b)*c;wrong=a+b*c}
  else if(t===2){const a=R(1,6),b=R(1,6),c=R(2,6),k=R(2,5);const D=(a+b)*k*c;s=`${D} : (${a} + ${b}) \\cdot ${c}`;v=k*c*c;wrong=k}
  else {const a=R(50,99),b=R(2,9),c=R(2,9),e=R(2,9);s=`${a} - ${b} \\cdot ${c} + ${e}`;v=a-b*c+e;wrong=a-b*c-e}
  return Q({q:l=>(l==='az'?'İfadənin qiymətini tapın:':l==='en'?'Evaluate:':'Найдите значение выражения:')+`<br>$${l==='en'?s.replace(/ : /g,' \\div '):s}$`, a:v, d:[wrong,...nearP(v)]}) };
G.M_div39=d=>{ const nine=Math.random()<.5, k=nine?9:3; const ds=[R(1,9),R(0,9),R(0,9),R(0,9)]; const pos=R(1,3); const s0=ds.reduce((a,b,i)=>i===pos?a:a+b,0);
  let sol=[...Array(10).keys()].filter(x=>(s0+x)%k===0); const ans=nine?Math.max(...sol):Math.min(...sol);
  const num=ds.map((x,i)=>i===pos?'*':x).join('');
  return Q({q:l=>l==='az'?`$${num}$ ədədi ${k}-a bölünür. Ulduzun yerində dura bilən ${nine?'ən böyük':'ən kiçik'} rəqəm hansıdır?`:l==='en'?`The number $${num}$ is divisible by ${k}. What is the ${nine?'largest':'smallest'} digit that can replace the star?`:`Число $${num}$ делится на ${k}. Какая ${nine?'наибольшая':'наименьшая'} цифра может стоять вместо звёздочки?`,
    a:ans, d:[0,1,2,3,4,5,6,7,8,9].filter(x=>x!==ans), ex:W(`Rəqəmlər cəmi ${k}-a bölünməlidir: $${s0} + ${ans} = ${s0+ans}$.`,`The digit sum must be divisible by ${k}: $${s0} + ${ans} = ${s0+ans}$.`,`Сумма цифр должна делиться на ${k}: $${s0} + ${ans} = ${s0+ans}$.`)}) };
G.M_gcd=d=>{ const g=pick(d>2?[12,14,15,16,18,21,24,25,36]:[2,3,4,5,6,7,8,9,12]); let m,n; do{m=R(2,d>2?40:12);n=R(2,d>2?40:12)}while(gcd(m,n)!==1||m===n); const a=g*m,b=g*n;
  return Q({q:l=>l==='az'?`$\\text{ƏBOB}(${a};\\,${b})$ neçədir?`:l==='en'?`What is $\\gcd(${a}, ${b})$?`:`Чему равен $\\text{НОД}(${a};\\,${b})$?`, a:g, d:[g*2,g/2|0,m,n,g+1,g*3,1].filter(x=>x>0), ex:M(`${a}=${g}\\cdot${m},\\; ${b}=${g}\\cdot${n}`)}) };
G.M_lcm=d=>{ let a,b; do{a=R(4,d>1?30:15);b=R(4,d>1?30:15)}while(a===b||gcd(a,b)===Math.min(a,b)); const L=lcm(a,b);
  if(Math.random()<.5) return Q({q:l=>l==='az'?`$\\text{ƏKOB}(${a};\\,${b})$ neçədir?`:l==='en'?`What is $\\text{lcm}(${a}, ${b})$?`:`Чему равно $\\text{НОК}(${a};\\,${b})$?`, a:L, d:[a*b,L*2,L/2,gcd(a,b),L+a,L-b].filter(x=>x>0&&Number.isInteger(x))});
  return Q({q:l=>l==='az'?`Bir avtobus dayanacaqdan hər $${a}$ dəqiqədən bir, digəri hər $${b}$ dəqiqədən bir yola düşür. Səhər ikisi birlikdə çıxdı. Ən azı neçə dəqiqədən sonra yenə birlikdə çıxacaqlar?`:l==='en'?`One bus leaves every $${a}$ minutes and another every $${b}$ minutes. They left together in the morning. After how many minutes will they next leave together?`:`Один автобус отправляется каждые $${a}$ мин, другой каждые $${b}$ мин. Утром они выехали вместе. Через сколько минут они снова выедут вместе?`,
    a:L, d:[a*b,L*2,a+b,L+a,L-b].filter(x=>x>0&&x!==L), ex:l=>`$${l==='az'?'\\text{ƏKOB}':l==='en'?'\\text{lcm}':'\\text{НОК}'}(${a};${b})=${L}$`}) };
G.M_fracadd=d=>{ if(d===1){ const n=R(5,15), a=R(1,n-2), b=R(1,n-a-1);
    return Q({q:M(`\\dfrac{${a}}{${n}} + \\dfrac{${b}}{${n}} = \\;?`), a:M(FR(a+b,n)), d:[M(FR(a+b,2*n)),M(FR(a*b,n)),M(FR(a+b+1,n)),M(FR(Math.max(1,a+b-1),n)),M(FR(a+b,n+1))]}) }
  const p=R(2,9), q=R(2,9); if(p===q) return G.M_fracadd(d); const a=R(1,p-1), b=R(1,q-1);
  const num=a*q+b*p, den=p*q;
  return Q({q:M(`\\dfrac{${a}}{${p}} + \\dfrac{${b}}{${q}} = \\;?`), a:M(FR(num,den)), d:[M(FR(a+b,p+q)),M(FR(a+b,den)),M(FR(num+1,den)),M(FR(num,den+1)),M(FR(Math.abs(a*q-b*p)||1,den))], ex:M(`\\dfrac{${a*q}}{${den}} + \\dfrac{${b*p}}{${den}} = \\dfrac{${num}}{${den}}`)}) };
G.M_fraccmp=d=>{ const s=new Map(); while(s.size<4){const q=R(3,12),p=R(1,q-1);const v=p/q;const key=v.toFixed(6);if(!s.has(key))s.set(key,[p,q])} const v=[...s.values()];
  const big=Math.random()<.5; const best=v.reduce((m,x)=>((x[0]/x[1])>(m[0]/m[1]))===big?x:m);
  return Q({q:l=>big?(l==='az'?'Ən böyük kəsr hansıdır?':l==='en'?'Which fraction is the greatest?':'Какая дробь наибольшая?'):(l==='az'?'Ən kiçik kəsr hansıdır?':l==='en'?'Which fraction is the smallest?':'Какая дробь наименьшая?'),
    a:M(`\\dfrac{${best[0]}}{${best[1]}}`), d:v.filter(x=>x!==best).map(x=>M(`\\dfrac{${x[0]}}{${x[1]}}`))}) };
G.M_dec=d=>{ const a=R(11,99)/10, b=R(11,99)/(Math.random()<.5?10:100); const plus=Math.random()<.6; const v=+(plus?a+b:a-b).toFixed(2); if(v<=0) return G.M_dec(d);
  return Q({q:l=>`$${fm(a,l)} ${plus?'+':'-'} ${fm(b,l)} = \\;?$`, a:v, d:[+(v+0.1).toFixed(2),+(v-0.1).toFixed(2),+(v+1).toFixed(2),+(v+0.01).toFixed(2),+(v*10).toFixed(2)].filter(x=>x>0)}) };
G.M_pct=d=>{ const p=pick(d>1?[5,12,15,25,35,40,60,75,120]:[10,20,25,50]), n=R(2,30)*(p%25===0?4:p%5===0?20:100); const v=n*p/100;
  return Q({q:l=>l==='az'?`$${n}$ ədədinin $${p}\\%$-i neçədir?`:l==='en'?`What is $${p}\\%$ of $${n}$?`:`Сколько составляет $${p}\\%$ от $${n}$?`, a:v, d:[v*2,v/2,n-v,v+10,n*p/10,v+p].filter(x=>x>0&&Number.isInteger(x)), ex:M(`${n}\\cdot \\dfrac{${p}}{100} = ${v}`)}) };
G.M_eq1=d=>{ const x=R(2,d>1?25:12), a=R(2,9), b=R(1,40), c=a*x+b;
  return Q({q:l=>(l==='az'?'Tənliyi həll edin:':l==='en'?'Solve:':'Решите уравнение:')+`<br>$${a}x + ${b} = ${c}$`, a:x, d:nearP(x).concat([c-b,(c+b)/a].filter(Number.isInteger)), ex:M(`${a}x = ${c-b},\\; x = ${x}`)}) };
G.M_angle=d=>{ const t=R(0,2);
  if(t===0){const a=R(25,80),b=R(25,150-a);const c=180-a-b;return Q({q:l=>l==='az'?`Üçbucağın iki bucağı $${a}^\\circ$ və $${b}^\\circ$-dir. Üçüncü bucaq neçə dərəcədir?`:l==='en'?`Two angles of a triangle are $${a}^\\circ$ and $${b}^\\circ$. Find the third angle in degrees.`:`Два угла треугольника равны $${a}^\\circ$ и $${b}^\\circ$. Найдите третий угол в градусах.`,a:c,d:[360-a-b,c+10,c-10,90-a+b,a+b].filter(x=>x>0&&x!==c),ex:M(`180-${a}-${b}=${c}`)})}
  if(t===1){const a=R(20,160);return Q({q:l=>l==='az'?`Qonşu bucaqlardan biri $${a}^\\circ$-dir. Digəri neçə dərəcədir?`:l==='en'?`One of two adjacent (linear pair) angles is $${a}^\\circ$. Find the other.`:`Один из смежных углов равен $${a}^\\circ$. Найдите другой.`,a:180-a,d:[a,90-a,360-a,180-a+10,180-a-10].filter(x=>x>0&&x!==180-a)})}
  const a=R(10,80);return Q({q:l=>l==='az'?`Tamamlayıcı bucaqlardan biri $${a}^\\circ$-dir (cəmi $90^\\circ$). Digəri neçə dərəcədir?`:l==='en'?`Two complementary angles add up to $90^\\circ$. One is $${a}^\\circ$. Find the other.`:`Сумма двух углов $90^\\circ$, один равен $${a}^\\circ$. Найдите другой.`,a:90-a,d:[180-a,a,90-a+10,90-a-10,90+a].filter(x=>x>0&&x!==90-a)}) };
G.M_gauss=d=>{ if(Math.random()<.5){const n=R(2,10)*10;const s=n*(n+1)/2;return Q({q:M(`1 + 2 + 3 + \\ldots + ${n} = \\;?`),a:s,d:[n*n/2,s+n,s-n,n*(n-1)/2,s+1],ex:M(`\\dfrac{${n}\\cdot ${n+1}}{2}=${s}`)})}
  const k=R(8,30);const last=2*k-1;return Q({q:M(`1 + 3 + 5 + \\ldots + ${last} = \\;?`),a:k*k,d:[k*k+k,k*(k+1),last*k,k*k-1,(k+1)*(k+1)],ex:W(`$${k}$ tək ədəd var, cəmi $${k}^2=${k*k}$.`,`There are $${k}$ odd numbers, so the sum is $${k}^2=${k*k}$.`,`Здесь $${k}$ нечётных чисел, сумма $${k}^2=${k*k}$.`)}) };
G.M_lastdig=d=>{ const a=R(2,9), n=R(20,2026); const v=mpow(a,n,10);
  return Q({q:l=>l==='az'?`$${a}^{${n}}$ ədədinin son rəqəmi hansıdır?`:l==='en'?`What is the last digit of $${a}^{${n}}$?`:`Какой последней цифрой оканчивается $${a}^{${n}}$?`, a:v, d:[0,1,2,3,4,5,6,7,8,9].filter(x=>x!==v), ex:W('Son rəqəmlər 4 addımdan bir təkrarlanır.','Last digits repeat in a cycle of at most 4.','Последние цифры повторяются с периодом не больше 4.')}) };
G.M_pages=d=>{ const n=R(105,600), v=9+180+3*(n-99);
  return Q({q:l=>l==='az'?`Kitabın səhifələri $1$-dən $${n}$${azDat(n)} qədər nömrələnib. Bunun üçün neçə rəqəm yazılıb?`:l==='en'?`A book's pages are numbered from $1$ to $${n}$. How many digits are printed in total?`:`Страницы книги пронумерованы от $1$ до $${n}$. Сколько всего цифр напечатано?`,
    a:v, d:[3*n,v-9,v+9,v-180+90,3*n-99,v+3], ex:M(`9 + 90\\cdot2 + ${n-99}\\cdot 3 = ${v}`)}) };
G.M_digitsum=d=>{ const S=R(10,40); const k=Math.ceil(S/9); const first=S-9*(k-1); const nines='9'.repeat(k-1); const v=+(String(first)+nines);
  const cand=['9'.repeat(k-1)+first, '1'+(first-1)+nines, (first+1)+'8'+'9'.repeat(Math.max(0,k-2)), String(first)+nines+'0', '1'+String(first-1)+'8'+'9'.repeat(Math.max(0,k-2))+'1']
    .filter(x=>/^[1-9][0-9]*$/.test(x)&&x.split('').reduce((a,b)=>a+ +b,0)===S).map(Number).filter(x=>x!==v);
  return Q({q:l=>l==='az'?`Rəqəmlərinin cəmi $${S}$ olan ən kiçik natural ədəd hansıdır?`:l==='en'?`What is the smallest natural number whose digits add up to $${S}$?`:`Какое наименьшее натуральное число имеет сумму цифр $${S}$?`,
    a:v, d:cand.concat([v+9*10**(k-1)>0?+(String(first)+'8'+'9'.repeat(Math.max(0,k-2))):0].filter(x=>x>0&&x!==v)), ex:W('Rəqəm sayı ən az olmalıdır, ona görə sonda 9-lar durur.','Use as few digits as possible, so the number ends with nines.','Цифр должно быть как можно меньше, поэтому в конце стоят девятки.')}) };
G.M_cube=d=>{ const n=R(3,6), k=R(0,3); const v=[ (n-2)**3, 6*(n-2)**2, 12*(n-2), 8 ][k];
  const nm={az:['heç bir üzü rənglənməyib','yalnız bir üzü rənglidir','düz iki üzü rənglidir','üç üzü rənglidir'],en:['no faces','exactly one face','exactly two faces','three faces'],ru:['не окрашено ни одной грани','окрашена ровно одна грань','окрашены ровно две грани','окрашены три грани']};
  return Q({q:l=>l==='az'?`Tili $${n}$ olan kubun üzləri rənglənib və o, $${n**3}$ kiçik kuba bölünüb. Neçə kiçik kubun ${nm.az[k]}?`:l==='en'?`A cube of edge $${n}$ is painted and cut into $${n**3}$ unit cubes. How many unit cubes have ${nm.en[k]} painted?`:`Куб с ребром $${n}$ покрасили и разрезали на $${n**3}$ ${ruPl(n**3,'кубик','кубика','кубиков')}. У скольких кубиков ${nm.ru[k]}?`,
    a:v, d:[(n-2)**3,6*(n-2)**2,12*(n-2),8,n*n,6*n,12*n].filter(x=>x!==v&&x>=0)}) };

/* =================== 6-cı SİNİF (RFM, Hindistan) =================== */
G.M_neg=d=>{ const a=R(-20,20), b=R(-20,20); if(!a||!b) return G.M_neg(d); const t=R(0,2); const w=x=>x<0?`(${x})`:`${x}`;
  let s,v; if(t===0){s=`${a} + ${w(b)}`;v=a+b} else if(t===1){s=`${a} - ${w(b)}`;v=a-b} else {const p=R(-9,9)||3,q=R(-9,9)||-4;s=`${w(p)} \\cdot ${w(q)}`;v=p*q}
  return Q({q:M(`${s} = \\;?`), a:v, d:[-v,v+2,v-2,v+10,v-1].filter(x=>x!==v)}) };
G.M_ratio=d=>{ const a=R(1,7), b=R(a+1,9); if(gcd(a,b)!==1) return G.M_ratio(d); const k=R(3,15), N=k*(a+b);
  return Q({q:l=>l==='az'?`$${N}$ ədədini $${a} : ${b}$ nisbətində iki hissəyə bölün. Böyük hissə neçədir?`:l==='en'?`Divide $${N}$ in the ratio $${a} : ${b}$. What is the larger part?`:`Разделите $${N}$ в отношении $${a} : ${b}$. Чему равна большая часть?`,
    a:k*b, d:[k*a,N/2|0,k*b+k,k*b-k,N-a].filter(x=>x>0), ex:M(`${N} : ${a+b} = ${k},\\; ${k}\\cdot ${b} = ${k*b}`)}) };
G.M_prop=d=>{ let n,m,v,t; do{ n=pick([2,3,4,5,6]); m=pick([2,3,4,6,8,10,12]); v=R(2,12); t=m*v/n }while(n===m||!Number.isInteger(t)||t<2||t>40);
  const work=n*t;
  return Q({q:l=>l==='az'?`$${n}$ usta bir işi $${t}$ günə görür. Eyni sürətlə işləyən $${m}$ usta bu işi neçə günə görər?`:l==='en'?`$${n}$ workers finish a job in $${t}$ days. How many days will $${m}$ workers need at the same rate?`:`$${n}$ ${ruPl(n,'мастер выполняет','мастера выполняют','мастеров выполняют')} работу за $${t}$ ${ruPl(t,'день','дня','дней')}. За сколько дней её выполнят $${m}$ ${ruPl(m,'мастер','мастера','мастеров')} с той же скоростью?`,
    a:v, d:[t*m/n,t+m-n,v+1,v-1,v*2].filter(x=>x>0&&Number.isInteger(x)), ex:M(`${n}\\cdot ${t} = ${work},\\; ${work} : ${m} = ${v}`)}) };
G.M_pctchg=d=>{ if(Math.random()<.5){ const p=pick([10,20,25,50]); const v=-(p*p)/100;
    return Q({q:l=>l==='az'?`Malın qiyməti əvvəl $${p}\\%$ artırıldı, sonra $${p}\\%$ endirildi. Qiymət ilkin qiymətə nisbətən neçə faiz dəyişdi?`:l==='en'?`A price is raised by $${p}\\%$ and then lowered by $${p}\\%$. By what percent did it change overall?`:`Цену сначала повысили на $${p}\\%$, потом снизили на $${p}\\%$. На сколько процентов изменилась цена?`,
      a:T(l=>`$${fm(v,l)}\\%$`), d:[T('$0\\%$'),T(l=>`$${fm(-v,l)}\\%$`),T(`$-${p}\\%$`),T(`$-${2*p}\\%$`),T(l=>`$${fm(v/2,l)}\\%$`)], ex:l=>`$${fm(1+p/100,l)}\\cdot ${fm(1-p/100,l)} = ${fm((1+p/100)*(1-p/100),l)}$`}) }
  const P=R(2,20)*100, p=pick([10,20,25,30,40]), q=pick([10,20,25,50]); const v=P*(100+p)/100*(100-q)/100;
  return Q({q:l=>l==='az'?`Qiymət $${P}$ manat idi. Əvvəl $${p}\\%$ artdı, sonra $${q}\\%$ endirim edildi. Yeni qiymət neçə manatdır?`:l==='en'?`A price was $${P}$ manat. It rose by $${p}\\%$, then dropped by $${q}\\%$. What is the new price in manat?`:`Цена была $${P}$ манат. Сначала она выросла на $${p}\\%$, потом снизилась на $${q}\\%$. Какой стала цена в манатах?`,
    a:v, d:[P*(100+p-q)/100,P,v+P/10,v-P/10,P*(100-p)/100].filter(x=>x>0&&x!==v), ex:l=>`$${P}\\cdot ${fm((100+p)/100,l)}\\cdot ${fm((100-q)/100,l)} = ${fm(v,l)}$`}) };
G.M_eq2=d=>{ const x=R(-9,15), a=R(2,7), b=R(1,9), c=R(2,5); const rhs=a*(x+b)-c*x; // a(x+b) = cx + rhs
  if(a===c) return G.M_eq2(d);
  const r=rhs>=0?`+ ${rhs}`:`- ${-rhs}`;
  return Q({q:l=>(l==='az'?'Tənliyi həll edin:':l==='en'?'Solve:':'Решите уравнение:')+`<br>$${a}(x + ${b}) = ${c}x ${r}$`, a:x, d:[-x,x+1,x-1,x+b,x*2].filter(v=>v!==x), ex:M(`${a}x + ${a*b} = ${c}x ${r} \\Rightarrow x = ${x}`)}) };
G.M_vedic11=d=>{ const n=R(12,98), v=n*11; const s=Math.floor(n/10)+n%10;
  return Q({q:M(`${n} \\cdot 11 = \\;?`), a:v, d:[v+10,v-10,v+100,n*10+n%10,Math.floor(n/10)*100+(s%10)*10+n%10+ (s>=10?0:100)].filter(x=>x!==v&&x>0),
    ex:W(`Hind üsulu: rəqəmləri aralayın, ortaya cəmlərini yazın: $${Math.floor(n/10)} + ${n%10} = ${s}$.`,`Indian trick: split the digits and put their sum in the middle: $${Math.floor(n/10)} + ${n%10} = ${s}$.`,`Индийский приём: раздвиньте цифры и впишите между ними их сумму: $${Math.floor(n/10)} + ${n%10} = ${s}$.`)}) };
G.M_sq5=d=>{ const a=R(1,d>1?19:9), n=10*a+5, v=n*n;
  return Q({q:M(`${n}^2 = \\;?`), a:v, d:[a*a*100+25,a*(a+1)*100+50,v+100,v-100,n*20].filter(x=>x!==v),
    ex:W(`$${a}\\cdot ${a+1} = ${a*(a+1)}$, sonuna $25$ yazırıq: $${v}$.`,`$${a}\\cdot ${a+1} = ${a*(a+1)}$, then write $25$ at the end: $${v}$.`,`$${a}\\cdot ${a+1} = ${a*(a+1)}$, приписываем $25$: $${v}$.`)}) };
G.M_nik=d=>{ const a=R(1,9), b=R(1,9), x=100-a, y=100-b, v=x*y;
  return Q({q:M(`${x} \\cdot ${y} = \\;?`), a:v, d:[v+100,v-100,(100-a-b)*100+a+b,v+10,v-a*b+10].filter(z=>z!==v),
    ex:W(`Nikhilam: $100$-dən fərqlər $${a}$ və $${b}$. Sol hissə $${x} - ${b} = ${x-b}$, sağ hissə $${a}\\cdot${b} = ${String(a*b).padStart(2,'0')}$.`,`Nikhilam: differences from $100$ are $${a}$ and $${b}$. Left part $${x} - ${b} = ${x-b}$, right part $${a}\\cdot${b} = ${String(a*b).padStart(2,'0')}$.`,`Никхилам: дополнения до $100$ равны $${a}$ и $${b}$. Слева $${x} - ${b} = ${x-b}$, справа $${a}\\cdot${b} = ${String(a*b).padStart(2,'0')}$.`)}) };
G.M_circle=d=>{ const r=R(2,12); const area=Math.random()<.5; const v=area?r*r:2*r;
  return Q({q:l=>area?(l==='az'?`Radiusu $${r}$ sm olan dairənin sahəsi nəyə bərabərdir?`:l==='en'?`Find the area of a circle with radius $${r}$ cm.`:`Найдите площадь круга радиусом $${r}$ см.`):(l==='az'?`Radiusu $${r}$ sm olan çevrənin uzunluğu nəyə bərabərdir?`:l==='en'?`Find the circumference of a circle with radius $${r}$ cm.`:`Найдите длину окружности радиусом $${r}$ см.`),
    a:M(`${v}\\pi`), d:[r*r,2*r,4*r,r,2*r*r,r*r*2].filter(x=>x!==v).map(x=>M(`${x}\\pi`)), pk:i=>M(`${v+i*r}\\pi`), ex:area?M(`S=\\pi r^2=${v}\\pi`):M(`C=2\\pi r=${v}\\pi`)}) };
G.M_motion=d=>{ const v1=R(4,12)*5, v2=R(4,12)*5, t=R(2,6), D=(v1+v2)*t;
  return Q({q:l=>l==='az'?`Aralarındakı məsafə $${D}$ km olan iki şəhərdən eyni vaxtda qarşı-qarşıya iki maşın çıxdı. Sürətləri $${v1}$ km/saat və $${v2}$ km/saatdır. Neçə saatdan sonra görüşəcəklər?`:l==='en'?`Two cars start at the same time from two cities $${D}$ km apart and drive towards each other at $${v1}$ km/h and $${v2}$ km/h. After how many hours do they meet?`:`Из двух городов, расстояние между которыми $${D}$ км, одновременно навстречу друг другу выехали две машины со скоростями $${v1}$ км/ч и $${v2}$ км/ч. Через сколько часов они встретятся?`,
    a:t, d:[t+1,t-1,t*2,t+2,Math.round(D/Math.max(v1,v2))].filter(x=>x>0&&x!==t), ex:M(`${D} : (${v1}+${v2}) = ${t}`)}) };
G.M_mixed=d=>{ const w=R(1,6), q=R(3,9), p=R(1,q-1); if(gcd(p,q)!==1) return G.M_mixed(d); const num=w*q+p;
  return Q({q:l=>(l==='az'?'Qarışıq ədədi düzgün olmayan kəsr şəklində yazın:':l==='en'?'Write as an improper fraction:':'Запишите в виде неправильной дроби:')+`<br>$${w}\\dfrac{${p}}{${q}}$`,
    a:M(`\\dfrac{${num}}{${q}}`), d:[M(`\\dfrac{${w+p}}{${q}}`),M(`\\dfrac{${w*p+q}}{${q}}`),M(`\\dfrac{${num}}{${q*w}}`),M(`\\dfrac{${w*q-p}}{${q}}`),M(`\\dfrac{${num+1}}{${q}}`)], pk:i=>M(`\\dfrac{${num+i+1}}{${q}}`)}) };

/* =================== 7-ci SİNİF (RFM, Sinqapur, Yaponiya, Koreya, Vyetnam) =================== */
G.M_bar=d=>{ const B=R(4,30), k=R(2,5); if(Math.random()<.5){ const S=B*(k+1);
    return Q({q:l=>l==='az'?`Kənan Səbinədən $${k}$ dəfə çox kitab oxuyub. İkisi birlikdə $${S}$ kitab oxuyub. Səbinə neçə kitab oxuyub?`:l==='en'?`Kanan read $${k}$ times as many books as Sabina. Together they read $${S}$ books. How many did Sabina read?`:`Канан прочитал в $${k}$ раза больше книг, чем Сабина. Вместе они прочитали $${S}$ ${ruPl(S,'книгу','книги','книг')}. Сколько прочитала Сабина?`,
      a:B, d:[S/k|0,B*k,B+1,B-1,S-B].filter(x=>x>0&&x!==B), ex:W(`Model üsulu: $${k+1}$ bərabər hissə, $${S} : ${k+1} = ${B}$.`,`Bar model: $${k+1}$ equal units, $${S} \\div ${k+1} = ${B}$.`,`Метод модели: $${k+1}$ равных частей, $${S} : ${k+1} = ${B}$.`)}) }
  const Dd=B*(k-1);
  return Q({q:l=>l==='az'?`Aylinin pulu Elnurun pulundan $${k}$ dəfə çoxdur və ondan $${Dd}$ manat artıqdır. Elnurun neçə manatı var?`:l==='en'?`Aylin has $${k}$ times as much money as Elnur, which is $${Dd}$ manat more. How much does Elnur have?`:`У Айлин в $${k}$ раза больше денег, чем у Эльнура, и на $${Dd}$ манат больше. Сколько денег у Эльнура?`,
    a:B, d:[Dd/k|0,B*k,B+2,Dd,B-2].filter(x=>x>0&&x!==B), ex:M(`${Dd} : ${k-1} = ${B}`)}) };
G.M_age=d=>{ for(let i=0;i<50;i++){ const s=R(4,14), x=R(2,12), k=pick([2,3,4]); const f=k*(s+x)-x; if(f-s>=20&&f<=60){
    return Q({q:l=>l==='az'?`Atanın $${f}$, oğlunun $${s}$ yaşı var. Neçə ildən sonra ata oğlundan $${k}$ dəfə böyük olacaq?`:l==='en'?`A father is $${f}$ and his son is $${s}$. In how many years will the father be $${k}$ times as old as his son?`:`Отцу $${f}$ ${ruPl(f,'год','года','лет')}, сыну $${s}$. Через сколько лет отец будет в $${k}$ раза старше сына?`,
      a:x, d:[x+1,x-1,x+2,x*2,f-k*s].filter(v=>v>0&&v!==x), ex:M(`${f}+x = ${k}(${s}+x) \\Rightarrow x=${x}`)}) } } return G.M_bar(d) };
G.M_pow=d=>{ const a=pick([2,3,5]), m=R(3,9), n=R(2,8), k=R(2,m+n-2); const e=m+n-k;
  return Q({q:l=>(l==='az'?'Sadələşdirin:':l==='en'?'Simplify:':'Упростите:')+`<br>$\\dfrac{${a}^{${m}}\\cdot ${a}^{${n}}}{${a}^{${k}}}$`, a:M(`${a}^{${e}}`), d:[m*n-k,m+n+k,e+1,e-1,m*n/k].filter(x=>Number.isInteger(x)&&x>0&&x!==e).map(x=>M(`${a}^{${x}}`)).concat([M(`${a*a}^{${e}}`)]), pk:i=>M(`${a}^{${e+i+1}}`), ex:M(`${a}^{${m}+${n}-${k}}=${a}^{${e}}`)}) };
G.M_sqid=d=>{ const t=R(0,2); let s,v,ex;
  if(t===0){const a=R(11,99)*10+1, b=a-1; s=`${a}^2`; v=a*a; ex=M(`(${b}+1)^2=${b*b}+${2*b}+1`)}
  else if(t===1){const a=R(2,9)*10, b=a-1; s=`${b}^2`; v=b*b; ex=M(`(${a}-1)^2=${a*a}-${2*a}+1`)}
  else {const a=R(3,9)*10, c=R(1,4); s=`${a+c}\\cdot ${a-c}`; v=(a+c)*(a-c); ex=M(`${a}^2-${c}^2=${a*a}-${c*c}`)}
  return Q({q:M(`${s} = \\;?`), a:v, d:[v+1,v-1,v+2,v+100,v-20].filter(x=>x!==v), ex}) };
G.M_expand=d=>{ const a=R(2,7), b=R(1,9), sg=Math.random()<.5?1:-1; const v=2*a*b*sg;
  return Q({q:l=>l==='az'?`$(${a}x ${sg>0?'+':'-'} ${b})^2$ ifadəsini çoxhədli şəklində yazsaq, $x$-in əmsalı nə olar?`:l==='en'?`When $(${a}x ${sg>0?'+':'-'} ${b})^2$ is expanded, what is the coefficient of $x$?`:`Чему равен коэффициент при $x$ в разложении $(${a}x ${sg>0?'+':'-'} ${b})^2$?`,
    a:v, d:[a*b*sg,-v,a*a,b*b,2*a*b*sg+1,(a+b)*sg].filter(x=>x!==v), ex:M(`2\\cdot ${a}x\\cdot ${b} = ${Math.abs(v)}x`)}) };
G.M_mean=d=>{ const n=R(3,6), m=R(10,40), m2=m+R(1,5)*(Math.random()<.5?1:-1); const v=(n+1)*m2-n*m; if(v<=0) return G.M_mean(d);
  return Q({q:l=>l==='az'?`$${n}$ ədədin ədədi ortası $${m}$${azCop(m)}. Onlara bir ədəd əlavə etdikdə ədədi orta $${m2}$ oldu. Əlavə olunan ədəd neçədir?`:l==='en'?`The mean of $${n}$ numbers is $${m}$. After adding one more number the mean becomes $${m2}$. What number was added?`:`Среднее арифметическое $${n}$ чисел равно $${m}$. После добавления ещё одного числа среднее стало $${m2}$. Какое число добавили?`,
    a:v, d:[m2,m+m2,v+n,v-n,2*m2-m].filter(x=>x>0&&x!==v), ex:M(`${n+1}\\cdot ${m2} - ${n}\\cdot ${m} = ${v}`)}) };
G.M_lin=d=>{ const k=R(-5,6)||2, b=R(-9,9), x1=R(-3,2), x2=x1+R(1,4); const y1=k*x1+b, y2=k*x2+b;
  return Q({q:l=>l==='az'?`$y = kx + b$ xətti funksiyasının qrafiki $A(${x1};\\,${y1})$ və $B(${x2};\\,${y2})$ nöqtələrindən keçir. $k$ neçədir?`:l==='en'?`The graph of $y = kx + b$ passes through $A(${x1}, ${y1})$ and $B(${x2}, ${y2})$. Find $k$.`:`График функции $y = kx + b$ проходит через точки $A(${x1};\\,${y1})$ и $B(${x2};\\,${y2})$. Найдите $k$.`,
    a:k, d:[-k,b,k+1,k-1,y2-y1].filter(x=>x!==k), ex:M(`k=\\dfrac{${y2}-(${y1})}{${x2}-(${x1})}=${k}`)}) };
G.M_sys=d=>{ const x=R(-6,9), y=R(-6,9), a=R(1,4), b=R(1,4); const c1=a*x+b*y, c2=x-y;
  return Q({q:l=>(l==='az'?'Sistemi həll edin və $x$-i tapın:':l==='en'?'Solve the system and find $x$:':'Решите систему и найдите $x$:')+`<br>$\\begin{cases} ${a===1?'':a}x + ${b===1?'':b}y = ${c1} \\\\ x - y = ${c2} \\end{cases}$`,
    a:x, d:[y,-x,x+1,x-1,c2].filter(v=>v!==x), ex:W(`$x = ${x},\\; y = ${y}$`,`$x = ${x},\\; y = ${y}$`,`$x = ${x},\\; y = ${y}$`)}) };
G.M_triang=d=>{ const r=pick([[1,2,3],[2,3,4],[1,3,5],[2,3,5],[3,4,5],[1,4,7],[4,5,6],[2,5,8],[1,1,4],[3,5,7]]); const s=r[0]+r[1]+r[2]; if(180%s) return G.M_triang(d); const k=180/s;
  return Q({q:l=>l==='az'?`Üçbucağın bucaqları $${r.join(' : ')}$ nisbətindədir. Ən böyük bucaq neçə dərəcədir?`:l==='en'?`The angles of a triangle are in the ratio $${r.join(' : ')}$. Find the largest angle in degrees.`:`Углы треугольника относятся как $${r.join(' : ')}$. Найдите наибольший угол в градусах.`,
    a:k*r[2], d:[k*r[0],k*r[1],k*r[2]+10,180-k*r[2],k*(r[2]+1)].filter(x=>x>0&&x!==k*r[2]), ex:M(`180 : ${s} = ${k},\\; ${k}\\cdot ${r[2]} = ${k*r[2]}`)}) };
G.M_par=d=>{ const a=R(35,145); if(a===90) return G.M_par(d); const t=R(0,1);
  if(t===0) return Q({q:l=>l==='az'?`İki paralel düz xətti üçüncü düz xətt kəsir. Daxili birtərəfli bucaqlardan biri $${a}^\\circ$-dir. Digəri neçə dərəcədir?`:l==='en'?`Two parallel lines are cut by a transversal. One of the co-interior (same-side interior) angles is $${a}^\\circ$. Find the other.`:`Две параллельные прямые пересечены секущей. Один из внутренних односторонних углов равен $${a}^\\circ$. Найдите другой.`,a:180-a,d:[a,90-a,360-a,180-a+10,a-10].filter(x=>x>0&&x!==180-a),ex:W('Daxili birtərəfli bucaqların cəmi $180^\\circ$-dir.','Co-interior angles add up to $180^\\circ$.','Сумма внутренних односторонних углов $180^\\circ$.')});
  return Q({q:l=>l==='az'?`İki paralel düz xətti üçüncü düz xətt kəsir. Daxili çarpaz bucaqlardan biri $${a}^\\circ$-dir. Digəri neçə dərəcədir?`:l==='en'?`Two parallel lines are cut by a transversal. One of the alternate interior angles is $${a}^\\circ$. Find the other.`:`Две параллельные прямые пересечены секущей. Один из внутренних накрест лежащих углов равен $${a}^\\circ$. Найдите другой.`,a:a,d:[180-a,90-Math.min(a,90)+5,a+10,a-10,360-2*a].filter(x=>x>0&&x!==a),ex:W('Daxili çarpaz bucaqlar bərabərdir.','Alternate interior angles are equal.','Внутренние накрест лежащие углы равны.')}) };

/* =================== 8-ci SİNİF (RFO) =================== */
const poly2=(b,c)=>`x^2 ${b<0?'-':'+'} ${Math.abs(b)===1?'':Math.abs(b)}x ${c<0?'-':'+'} ${Math.abs(c)}`.replace('+ 0x','').replace('- 0x','');
G.M_sqrt=d=>{ if(Math.random()<.5){ const a=R(2,9), b=pick([2,3,5,6,7,10,11]); const n=a*a*b;
    return Q({q:l=>(l==='az'?'Kökaltından vuruğu çıxarın:':l==='en'?'Simplify:':'Вынесите множитель из-под корня:')+`<br>$\\sqrt{${n}}$`, a:M(`${a}\\sqrt{${b}}`), d:[[b,a],[a+1,b],[a,b+1],[a*a,b],[a-1,b],[a,b+2],[a+2,b]].filter(([c,r])=>c>1&&![4,8,9,12,16,18,20,24,25,27,28,32].includes(r)).map(([c,r])=>M(`${c}\\sqrt{${r}}`)), pk:i=>M(`${a+2+i}\\sqrt{${b}}`), ex:M(`\\sqrt{${a*a}\\cdot${b}} = ${a}\\sqrt{${b}}`)}) }
  const a=pick([2,3,5,6,7]), m=R(2,6), n=R(2,6); if(m===n) return G.M_sqrt(d); const v=a*m*n;
  return Q({q:M(`\\sqrt{${a*m*m}}\\cdot\\sqrt{${a*n*n}} = \\;?`), a:v, d:[m*n,a*m*n+a,a*(m+n),v*a,v-a], ex:M(`\\sqrt{${a*a*m*m*n*n}} = ${v}`)}) };
G.M_fact=d=>{ const n=R(2000,2100); if(Math.random()<.5){ const v=2*n+1;
    return Q({q:M(`${n+1}^2 - ${n}^2 = \\;?`), a:v, d:[1,v-1,v+1,2*n,n+1], ex:M(`(${n+1}-${n})(${n+1}+${n}) = ${v}`)}) }
  const a=R(30,99), b=R(2,a-5); const v=a+b;
  return Q({q:M(`\\dfrac{${a}^2 - ${b}^2}{${a-b}} = \\;?`), a:v, d:[a-b,a*b,v+1,v-1,a*a-b], ex:M(`\\dfrac{(${a}-${b})(${a}+${b})}{${a-b}} = ${v}`)}) };
G.M_quad=d=>{ let r1=R(-9,9), r2=R(-9,9); if(r1===r2) return G.M_quad(d); const b=-(r1+r2), c=r1*r2; if(!c||!b) return G.M_quad(d); const big=Math.max(r1,r2);
  return Q({q:l=>(l==='az'?'Tənliyin böyük kökünü tapın:':l==='en'?'Find the larger root:':'Найдите больший корень уравнения:')+`<br>$${poly2(b,c)} = 0$`, a:big, d:[Math.min(r1,r2),-big,-Math.min(r1,r2),big+1,b,c].filter(x=>x!==big), ex:M(`x_1 = ${r1},\\; x_2 = ${r2}`)}) };
G.M_vieta=d=>{ let r1=R(-8,8), r2=R(-8,8); const s=r1+r2, p=r1*r2; if(!s||!p) return G.M_vieta(d); const t=R(0,1);
  const eq=`${poly2(-s,p)} = 0`;
  if(t===0){const v=s*s-2*p; return Q({q:l=>(l==='az'?`$x_1$ və $x_2$ tənliyin kökləridir. $x_1^2 + x_2^2$ neçədir?`:l==='en'?`$x_1$ and $x_2$ are the roots. Find $x_1^2 + x_2^2$.`:`$x_1$ и $x_2$ корни уравнения. Найдите $x_1^2 + x_2^2$.`)+`<br>$${eq}$`, a:v, d:[s*s,s*s+2*p,p*p,v+2,2*p-s].filter(x=>x!==v), ex:M(`(x_1+x_2)^2-2x_1x_2 = ${s*s}-${2*p<0?`(${2*p})`:2*p} = ${v}`)})}
  return Q({q:l=>(l==='az'?`Köklərin hasilini tapın:`:l==='en'?`Find the product of the roots:`:`Найдите произведение корней:`)+`<br>$${eq}$`, a:p, d:[-p,s,-s,p+1,p-1].filter(x=>x!==p), ex:W('Viyet teoremi: $x_1x_2 = c$.','Vieta: $x_1x_2 = c$.','Теорема Виета: $x_1x_2 = c$.')}) };
G.M_ineq=d=>{ const a=R(2,6), c=R(1,5), b=R(1,9); const k=R(5,20); const right=(a-c)*k+b; // ax - b < cx + (right - ...)
  // a x - b < c x + m  =>  x < (m+b)/(a-c)
  if(a<=c) return G.M_ineq(d); const m=(a-c)*k-b; // x < k
  const nat=k-1;
  return Q({q:l=>(l==='az'?'Bərabərsizliyin neçə natural həlli var?':l==='en'?'How many natural numbers satisfy the inequality?':'Сколько натуральных решений имеет неравенство?')+`<br>$${a}x - ${b} < ${c===1?'':c}x ${m<0?'-':'+'} ${Math.abs(m)}$`,
    a:nat, d:[k,k+1,nat-1,2*k,k+2].filter(x=>x>0&&x!==nat), ex:M(`${a-c}x < ${(a-c)*k} \\Rightarrow x < ${k}`)}) };
G.M_abs=d=>{ const a=R(-9,9), b=R(1,12); const v=2*a;
  return Q({q:l=>l==='az'?`$|x ${a<0?'+':'-'} ${Math.abs(a)}| = ${b}$ tənliyinin köklərinin cəmi neçədir?`:l==='en'?`Find the sum of the roots of $|x ${a<0?'+':'-'} ${Math.abs(a)}| = ${b}$.`:`Найдите сумму корней уравнения $|x ${a<0?'+':'-'} ${Math.abs(a)}| = ${b}$.`,
    a:v, d:[a,0,2*b,-v,a+b,b].filter(x=>x!==v), ex:M(`x_1 = ${a+b},\\; x_2 = ${a-b}`)}) };
G.M_pyth=d=>{ const tr=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41]]), k=pick(tr[2]>17?[1]:[1,2,3]); const [a,b,c]=tr.map(x=>x*k);
  if(Math.random()<.5) return Q({q:l=>l==='az'?`Düzbucaqlı üçbucağın katetləri $${a}$ və $${b}$${azCop(b)}. Hipotenuzu tapın.`:l==='en'?`The legs of a right triangle are $${a}$ and $${b}$. Find the hypotenuse.`:`Катеты прямоугольного треугольника равны $${a}$ и $${b}$. Найдите гипотенузу.`, a:c, d:[a+b,c+1,c-1,c+2,b+1].filter(x=>x!==c), ex:M(`\\sqrt{${a*a}+${b*b}}=\\sqrt{${c*c}}=${c}`)});
  return Q({q:l=>l==='az'?`Düzbucaqlı üçbucağın hipotenuzu $${c}$, bir kateti $${a}$${azCop(a)}. Digər kateti tapın.`:l==='en'?`A right triangle has hypotenuse $${c}$ and one leg $${a}$. Find the other leg.`:`Гипотенуза прямоугольного треугольника $${c}$, один катет $${a}$. Найдите другой катет.`, a:b, d:[c-a,b+1,b-1,c+a,b+2].filter(x=>x!==b), ex:M(`\\sqrt{${c*c}-${a*a}}=${b}`)}) };
G.M_sim=d=>{ const k=R(2,5), s=R(2,15); const t=R(0,1);
  if(t===0) return Q({q:l=>l==='az'?`İki oxşar üçbucağın oxşarlıq əmsalı $${k}$${azCop(k)}. Kiçik üçbucağın sahəsi $${s}$${azCop(s)}. Böyük üçbucağın sahəsi neçədir?`:l==='en'?`Two similar triangles have similarity ratio $${k}$. The smaller one has area $${s}$. Find the area of the larger one.`:`Коэффициент подобия двух треугольников равен $${k}$. Площадь меньшего $${s}$. Найдите площадь большего.`, a:s*k*k, d:[s*k,s*k*k*k,s+k,s*2*k,s*k*k+s].filter(x=>x!==s*k*k), ex:M(`${s}\\cdot ${k}^2 = ${s*k*k}`)});
  const P=s*k; return Q({q:l=>l==='az'?`Oxşar üçbucaqların perimetrləri $${s}$ və $${P}$${azCop(P)}. Sahələrinin nisbəti neçədir (böyük : kiçik)?`:l==='en'?`Two similar triangles have perimeters $${s}$ and $${P}$. What is the ratio of their areas (larger : smaller)?`:`Периметры подобных треугольников $${s}$ и $${P}$. Найдите отношение их площадей (большей к меньшей).`, a:k*k, d:[k,2*k,k*k*k,k+1,k*k+1].filter(x=>x!==k*k), ex:M(`k=${k},\\; k^2=${k*k}`)}) };
G.M_mod=d=>{ const a=R(2,9), n=R(20,999), m=pick([3,5,7,9,11,13]); if(a%m===0) return G.M_mod(d); const v=mpow(a,n,m);
  return Q({q:l=>l==='az'?`$${a}^{${n}}$ ədədini $${m}$ ədədinə böləndə qalıq neçə olar?`:l==='en'?`What is the remainder when $${a}^{${n}}$ is divided by $${m}$?`:`Какой остаток даёт $${a}^{${n}}$ при делении на $${m}$?`,
    a:v, d:[...Array(m).keys()].filter(x=>x!==v), ex:W('Qalıqlar dövri təkrarlanır, dövrün uzunluğunu tapın.','Remainders repeat in a cycle; find its length.','Остатки повторяются периодически; найдите длину периода.')}) };
G.M_count=d=>{ const t=R(0,2), n=R(5,d>1?25:12);
  if(t===0){const v=n*(n-1)/2;return Q({q:l=>l==='az'?`Görüşdə $${n}$ nəfər var. Hər kəs digər hər kəslə bir dəfə əl sıxdı. Cəmi neçə əl sıxma oldu?`:l==='en'?`$${n}$ people meet and every two shake hands once. How many handshakes are there?`:`Встретились $${n}$ человек, каждые двое пожали руки один раз. Сколько было рукопожатий?`,a:v,d:[n*(n-1),n*n/2|0,v+n,v-n,n*(n+1)/2].filter(x=>x!==v),ex:M(`\\dfrac{${n}\\cdot${n-1}}{2}=${v}`)})}
  if(t===1){const v=n*(n-3)/2;return Q({q:l=>l==='az'?`Qabarıq $${n}$-bucaqlının neçə diaqonalı var?`:l==='en'?`How many diagonals does a convex $${n}$-gon have?`:`Сколько диагоналей у выпуклого $${n}$-угольника?`,a:v,d:[n*(n-1)/2,n*(n-3),v+n,v-1,n*(n-2)/2].filter(x=>x!==v&&Number.isInteger(x)),ex:M(`\\dfrac{${n}\\cdot${n-3}}{2}=${v}`)})}
  const v=n*(n-1);return Q({q:l=>l==='az'?`Turnirdə $${n}$ komanda var. Hər komanda digər hər komanda ilə öz meydanında və səfərdə bir dəfə oynayır. Cəmi neçə oyun olur?`:l==='en'?`$${n}$ teams play each other twice (home and away). How many games are played?`:`В турнире $${n}$ ${ruPl(n,'команда','команды','команд')}, каждая играет с каждой дважды (дома и в гостях). Сколько всего игр?`,a:v,d:[v/2,n*n,v+n,2*n,v-2].filter(x=>x!==v)}) };

/* =================== 9-cu SİNİF (RFO) =================== */
G.M_circ=d=>{ const c=R(20,170)*2/2|0; const cc=c%2?c+1:c; const v=cc/2;
  if(Math.random()<.6) return Q({q:l=>l==='az'?`Çevrənin mərkəzi bucağı $${cc}^\\circ$-dir. Eyni qövsə söykənən daxilə çəkilmiş bucaq neçə dərəcədir?`:l==='en'?`A central angle is $${cc}^\\circ$. Find the inscribed angle subtending the same arc.`:`Центральный угол равен $${cc}^\\circ$. Найдите вписанный угол, опирающийся на ту же дугу.`, a:v, d:[cc,2*cc,180-v,180-cc,v+10].filter(x=>x>0&&x!==v), ex:W('Daxilə çəkilmiş bucaq mərkəzi bucağın yarısıdır.','An inscribed angle is half the central angle.','Вписанный угол равен половине центрального.')});
  const a=R(30,80); return Q({q:l=>l==='az'?`Çevrəyə daxilə çəkilmiş dördbucaqlının bir bucağı $${a}^\\circ$-dir. Qarşı bucaq neçə dərəcədir?`:l==='en'?`In a cyclic quadrilateral one angle is $${a}^\\circ$. Find the opposite angle.`:`Во вписанном четырёхугольнике один угол равен $${a}^\\circ$. Найдите противоположный угол.`, a:180-a, d:[a,90-a,360-a,2*a,180-2*a].filter(x=>x>0&&x!==180-a), ex:W('Qarşı bucaqların cəmi $180^\\circ$-dir.','Opposite angles add up to $180^\\circ$.','Сумма противоположных углов $180^\\circ$.')}) };
G.M_ap=d=>{ const a=R(-10,20), dd=R(-5,9)||3, n=R(8,30);
  if(Math.random()<.5){const v=a+(n-1)*dd;return Q({q:l=>l==='az'?`Ədədi silsilədə $a_1 = ${a}$, $d = ${dd}$. $a_{${n}}$ neçədir?`:l==='en'?`In an arithmetic progression $a_1 = ${a}$ and $d = ${dd}$. Find $a_{${n}}$.`:`В арифметической прогрессии $a_1 = ${a}$, $d = ${dd}$. Найдите $a_{${n}}$.`,a:v,d:[a+n*dd,v+dd,v-dd,a*n,n*dd].filter(x=>x!==v),ex:M(`a_{${n}} = ${a} + ${n-1}\\cdot ${dd<0?`(${dd})`:dd} = ${v}`)})}
  const m=R(5,20), v=m*(2*a+(m-1)*dd)/2; return Q({q:l=>l==='az'?`Ədədi silsilədə $a_1 = ${a}$, $d = ${dd}$. İlk $${m}$ həddin cəmi neçədir?`:l==='en'?`In an arithmetic progression $a_1 = ${a}$, $d = ${dd}$. Find the sum of the first $${m}$ terms.`:`В арифметической прогрессии $a_1 = ${a}$, $d = ${dd}$. Найдите сумму первых $${m}$ членов.`,a:v,d:[m*(a+m*dd),v+dd,v-a,m*a,v+m].filter(x=>x!==v),ex:M(`S_{${m}} = \\dfrac{2\\cdot ${a} + ${m-1}\\cdot ${dd<0?`(${dd})`:dd}}{2}\\cdot ${m} = ${v}`)}) };
G.M_gp=d=>{ const b=pick([1,2,3,-1,-2,5]), q=pick([2,3,-2,-3]), n=R(4,7); const v=b*q**(n-1);
  return Q({q:l=>l==='az'?`Həndəsi silsilədə $b_1 = ${b}$, $q = ${q}$. $b_{${n}}$ neçədir?`:l==='en'?`In a geometric progression $b_1 = ${b}$ and $q = ${q}$. Find $b_{${n}}$.`:`В геометрической прогрессии $b_1 = ${b}$, $q = ${q}$. Найдите $b_{${n}}$.`,
    a:v, d:[b*q**n,-v,b*q**(n-2),b*q*(n-1),b+q*(n-1)].filter(x=>x!==v), ex:M(`b_{${n}} = ${b<0?`(${b})`:b}\\cdot ${q<0?`(${q})`:q}^{${n-1}} = ${v}`)}) };
G.M_vertex=d=>{ const h=R(-6,6), k=R(-12,12); const b=-2*h, c=h*h+k;
  if(Math.random()<.5) return Q({q:l=>l==='az'?`$y = ${poly2(b,c)}$ funksiyasının ən kiçik qiyməti neçədir?`:l==='en'?`Find the minimum value of $y = ${poly2(b,c)}$.`:`Найдите наименьшее значение функции $y = ${poly2(b,c)}$.`, a:k, d:[c,h,-k,k+1,k-h].filter(x=>x!==k), ex:M(`y = (x ${h<0?'+':'-'} ${Math.abs(h)})^2 ${k<0?'-':'+'} ${Math.abs(k)}`)});
  if(!h) return G.M_vertex(d);
  return Q({q:l=>l==='az'?`$y = ${poly2(b,c)}$ parabolasının təpə nöqtəsinin absisi neçədir?`:l==='en'?`Find the $x$-coordinate of the vertex of $y = ${poly2(b,c)}$.`:`Найдите абсциссу вершины параболы $y = ${poly2(b,c)}$.`, a:h, d:[-h,b,k,h+1,2*h].filter(x=>x!==h), ex:M(`x_0 = -\\dfrac{b}{2a} = ${h}`)}) };
const TRIG=[['2\\sin 30^\\circ + \\operatorname{tg} 45^\\circ','2'],['\\sin^2 45^\\circ','\\dfrac{1}{2}'],['\\sin 60^\\circ \\cdot \\cos 30^\\circ','\\dfrac{3}{4}'],['\\operatorname{tg} 60^\\circ \\cdot \\operatorname{tg} 30^\\circ','1'],['4\\cos^2 30^\\circ','3'],['\\cos 60^\\circ + \\sin 90^\\circ','\\dfrac{3}{2}'],['2\\cos 45^\\circ','\\sqrt{2}'],['\\sin 30^\\circ - \\cos 60^\\circ','0'],['\\operatorname{tg}^2 60^\\circ','3'],['6\\sin 30^\\circ \\cdot \\cos 60^\\circ','\\dfrac{3}{2}'],['2\\sin 60^\\circ','\\sqrt{3}'],['\\cos 0^\\circ + \\cos 90^\\circ','1'],['8\\sin 30^\\circ\\cdot\\sin 30^\\circ','2'],['\\sin^2 60^\\circ + \\cos^2 60^\\circ','1']];
const TRIGV=['0','1','2','3','\\dfrac{1}{2}','\\dfrac{3}{4}','\\dfrac{3}{2}','\\sqrt{2}','\\sqrt{3}','\\dfrac{\\sqrt{3}}{2}','\\dfrac{\\sqrt{2}}{2}','4'];
const tg=l=>s=>l==='en'?s.replace(/\\operatorname\{tg\}/g,'\\tan'):s;
G.M_trig=d=>{ const [e,v]=pick(TRIG);
  return Q({q:l=>(l==='az'?'Hesablayın:':l==='en'?'Evaluate:':'Вычислите:')+`<br>$${tg(l)(e)}$`, a:M(v), d:TRIGV.filter(x=>x!==v).map(M)}) };
G.M_prob=d=>{ if(Math.random()<.6){ const s=R(3,11); const cnt=6-Math.abs(7-s);
    return Q({q:l=>l==='az'?`İki zər atılır. Düşən xalların cəminin $${s}$ olması ehtimalı nədir?`:l==='en'?`Two dice are rolled. What is the probability that the sum is $${s}$?`:`Бросают две игральные кости. Какова вероятность, что сумма очков равна $${s}$?`,
      a:M(FR(cnt,36)), d:[M(FR(cnt+1,36)),M(FR(Math.max(1,cnt-1),36)),M(FR(1,s)),M(FR(cnt,12)),M(FR(1,6)),M(FR(s,36))], pk:i=>M(FR(cnt+i+1,36)), ex:M(`\\dfrac{${cnt}}{36}${cnt===1||36%cnt?'':' = '+FR(cnt,36)}`)}) }
  const r=R(2,7), b=R(2,7), t=r+b;
  return Q({q:l=>l==='az'?`Qutuda $${r}$ qırmızı və $${b}$ göy kürə var. Təsadüfən götürülən kürənin qırmızı olması ehtimalı nədir?`:l==='en'?`A box holds $${r}$ red and $${b}$ blue balls. What is the probability that a random ball is red?`:`В коробке шары: красных $${r}$, синих $${b}$. Какова вероятность вынуть красный шар?`,
    a:M(FR(r,t)), d:[M(FR(b,t)),M(FR(r,b)),M(FR(1,r)),M(FR(r,t+1)),M(FR(1,2))], pk:i=>M(FR(i,t))}) };
G.M_ncr=d=>{ const n=R(5,12), k=R(2,Math.min(4,n-2)); const v=C(n,k);
  return Q({q:l=>l==='az'?`$${n}$ şagirddən $${k}$ nəfərlik komanda neçə üsulla seçilə bilər?`:l==='en'?`In how many ways can a team of $${k}$ be chosen from $${n}$ students?`:`Сколькими способами можно выбрать команду из $${k}$ человек среди $${n}$ учеников?`,
    a:v, d:[v*k,n*k,C(n,k+1),C(n-1,k),n**k>5000?v+n:n**k,v*2].filter(x=>x!==v&&x>0), ex:l=>`$${l==='en'?`\\binom{${n}}{${k}}`:`C_{${n}}^{${k}}`} = ${v}$`}) };
G.M_sysnl=d=>{ const x=R(-6,9), y=R(-6,9); if(!x||!y) return G.M_sysnl(d); const s=x+y, p=x*y, v=x*x+y*y;
  return Q({q:l=>(l==='az'?'Verilib:':l==='en'?'Given:':'Дано:')+` $x + y = ${s}$, $xy = ${p}$. `+(l==='az'?'$x^2 + y^2$ neçədir?':l==='en'?'Find $x^2 + y^2$.':'Найдите $x^2 + y^2$.'), a:v, d:[s*s,s*s+2*p,p*p,v+2,s+p].filter(z=>z!==v), ex:M(`${s}^2 - 2\\cdot ${p<0?`(${p})`:p} = ${v}`)}) };
G.M_divcount=d=>{ const ps=[2,3,5,7]; let N=1, cnt=1; const ex=[]; shuf(ps).slice(0,R(2,3)).forEach(p=>{const e=R(1,3);N*=p**e;cnt*=e+1;ex.push(`${p}^{${e}}`)}); if(N>5000) return G.M_divcount(d);
  return Q({q:l=>l==='az'?`$${N}$ ədədinin neçə natural böləni var?`:l==='en'?`How many positive divisors does $${N}$ have?`:`Сколько натуральных делителей у числа $${N}$?`, a:cnt, d:[cnt+1,cnt-1,cnt*2,cnt+2,ex.length+1].filter(x=>x>0&&x!==cnt), ex:M(`${N} = ${ex.join('\\cdot ')}`)}) };
G.M_fermat=d=>{ const p=pick([7,11,13,17]), a=R(2,p-1), n=R(100,2026); const v=mpow(a,n,p);
  return Q({q:l=>l==='az'?`$${a}^{${n}}$ ədədini $${p}$ ədədinə böləndə qalıq neçədir?`:l==='en'?`Find the remainder of $${a}^{${n}}$ modulo $${p}$.`:`Найдите остаток от деления $${a}^{${n}}$ на $${p}$.`.replace('$${p}$-yə','$'+p+'$-ə'),
    a:v, d:[...Array(p).keys()].filter(x=>x!==v), ex:l=>l==='az'?`Ferma teoremi: $${a}^{${p-1}} \\equiv 1 \\pmod{${p}}$.`:l==='en'?`Fermat: $${a}^{${p-1}} \\equiv 1 \\pmod{${p}}$.`:`Теорема Ферма: $${a}^{${p-1}} \\equiv 1 \\pmod{${p}}$.`}) };
G.M_amgm=d=>{ const a=R(1,6), b=pick([1,4,9,16,25,36]).valueOf(); const k=R(1,6); const A=a, B=a*k*k; // A x + B/x, min 2 sqrt(AB) = 2 a k
  const v=2*a*k;
  return Q({q:l=>l==='az'?`$x > 0$ olduqda $${A===1?'':A}x + \\dfrac{${B}}{x}$ ifadəsinin ən kiçik qiyməti neçədir?`:l==='en'?`For $x > 0$, find the minimum of $${A===1?'':A}x + \\dfrac{${B}}{x}$.`:`При $x > 0$ найдите наименьшее значение $${A===1?'':A}x + \\dfrac{${B}}{x}$.`,
    a:v, d:[a*k,A+B,v+1,2*B,v*2,k].filter(x=>x!==v), ex:M(`${A===1?'':A}x + \\dfrac{${B}}{x} \\ge 2\\sqrt{${A*B}} = ${v}`)}) };

/* =================== 10-cu SİNİF =================== */
G.M_trigid=d=>{ const [a,b,c]=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]); const t=R(0,2);
  if(t===0) return Q({q:l=>l==='az'?`$\\sin\\alpha = \\dfrac{${a}}{${c}}$ və $\\alpha$ iti bucaqdır. $\\cos\\alpha$ neçədir?`:l==='en'?`$\\sin\\alpha = \\dfrac{${a}}{${c}}$ and $\\alpha$ is acute. Find $\\cos\\alpha$.`:`$\\sin\\alpha = \\dfrac{${a}}{${c}}$, угол $\\alpha$ острый. Найдите $\\cos\\alpha$.`, a:M(FR(b,c)), d:[M(FR(a,b)),M(FR(b,a)),M(FR(c-a,c)),M(FR(a,c)),M(`-${FR(b,c)}`)], ex:M(`\\sqrt{1-\\dfrac{${a*a}}{${c*c}}}=\\dfrac{${b}}{${c}}`)});
  if(t===1) return Q({q:l=>l==='az'?`$\\cos\\alpha = \\dfrac{${b}}{${c}}$ və $\\alpha$ iti bucaqdır. $\\operatorname{tg}\\alpha$ neçədir?`:l==='en'?`$\\cos\\alpha = \\dfrac{${b}}{${c}}$ and $\\alpha$ is acute. Find $\\tan\\alpha$.`:`$\\cos\\alpha = \\dfrac{${b}}{${c}}$, угол $\\alpha$ острый. Найдите $\\operatorname{tg}\\alpha$.`, a:M(FR(a,b)), d:[M(FR(b,a)),M(FR(a,c)),M(FR(c,b)),M(FR(b,c)),M(FR(c,a))]});
  return Q({q:l=>l==='az'?`$\\sin\\alpha = \\dfrac{${a}}{${c}}$, $\\cos\\alpha = \\dfrac{${b}}{${c}}$. $\\sin 2\\alpha$ neçədir?`:l==='en'?`$\\sin\\alpha = \\dfrac{${a}}{${c}}$, $\\cos\\alpha = \\dfrac{${b}}{${c}}$. Find $\\sin 2\\alpha$.`:`$\\sin\\alpha = \\dfrac{${a}}{${c}}$, $\\cos\\alpha = \\dfrac{${b}}{${c}}$. Найдите $\\sin 2\\alpha$.`, a:M(FR(2*a*b,c*c)), d:[M(FR(a*b,c*c)),M(FR(2*a,c)),M(FR(b*b-a*a,c*c)),M(FR(a+b,c)),M(FR(2*a*b,c))], ex:M(`2\\cdot\\dfrac{${a}}{${c}}\\cdot\\dfrac{${b}}{${c}} = ${FR(2*a*b,c*c)}`)}) };
G.M_bezout=d=>{ const a=R(-6,6), b=R(-9,9), c=R(-3,3)||2; const P=x=>x**3+a*x+b; const v=P(c);
  const pol=`x^3 ${a<0?'-':'+'} ${Math.abs(a)}x ${b<0?'-':'+'} ${Math.abs(b)}`.replace(/\+ 0x |\- 0x /,'');
  return Q({q:l=>l==='az'?`$P(x) = ${pol}$ çoxhədlisini $x ${c<0?'+':'-'} ${Math.abs(c)}$ ikihədlisinə böləndə qalıq nə olar?`:l==='en'?`Find the remainder when $P(x) = ${pol}$ is divided by $x ${c<0?'+':'-'} ${Math.abs(c)}$.`:`Найдите остаток от деления $P(x) = ${pol}$ на $x ${c<0?'+':'-'} ${Math.abs(c)}$.`,
    a:v, d:[P(-c),b,v+1,v-1,a+b].filter(x=>x!==v), ex:l=>(l==='az'?'Bezu teoremi: ':l==='en'?'Remainder theorem: ':'Теорема Безу: ')+`$P(${c}) = ${v}$`}) };
G.M_vieta2=d=>{ const r1=R(-5,6), r2=R(-5,6); const s=r1+r2,p=r1*r2; if(!s||!p) return G.M_vieta2(d); const v=s**3-3*p*s;
  return Q({q:l=>(l==='az'?'$x_1, x_2$ köklərdir. $x_1^3 + x_2^3$ neçədir?':l==='en'?'$x_1, x_2$ are the roots. Find $x_1^3 + x_2^3$.':'$x_1, x_2$ корни. Найдите $x_1^3 + x_2^3$.')+`<br>$${poly2(-s,p)} = 0$`, a:v, d:[s**3,s**3+3*p*s,p**3,v+s,s*s-2*p].filter(x=>x!==v), ex:M(`s^3 - 3ps = ${s**3} - ${3*p*s<0?`(${3*p*s})`:3*p*s} = ${v}`)}) };
G.M_gcdbig=d=>{ const g=R(11,97); let m,n; do{m=R(5,60);n=R(5,60)}while(gcd(m,n)!==1); const a=g*m,b=g*n;
  return Q({q:l=>l==='az'?`$\\text{ƏBOB}(${a};\\,${b})$ neçədir?`:l==='en'?`Find $\\gcd(${a}, ${b})$.`:`Найдите $\\text{НОД}(${a};\\,${b})$.`, a:g, d:[g*2,m,n,g+2,g-2,1].filter(x=>x>0&&x!==g), ex:W('Evklid alqoritmi ilə ardıcıl bölmə.','Use the Euclidean algorithm.','Используйте алгоритм Евклида.')}) };
G.M_last2=d=>{ const a=pick([3,7,11,13,17,19,21,23]), n=R(100,2026); const v=mpow(a,n,100);
  return Q({q:l=>l==='az'?`$${a}^{${n}}$ ədədinin son iki rəqəmi hansıdır?`:l==='en'?`What are the last two digits of $${a}^{${n}}$?`:`Какими двумя последними цифрами оканчивается $${a}^{${n}}$?`,
    a:T(String(v).padStart(2,'0')), d:[mpow(a,n+1,100),mpow(a,n-1,100),(v+20)%100,(v+50)%100,mpow(a,n,10)*11%100,(100-v)%100].map(x=>T(String(x).padStart(2,'0')))}) };
G.M_divsum=d=>{ const p=pick([2,3,5]), q=pick([3,5,7,11].filter(x=>x!==p)), e=R(1,3), f=R(1,2); const N=p**e*q**f; const sig=((p**(e+1)-1)/(p-1))*((q**(f+1)-1)/(q-1));
  return Q({q:l=>l==='az'?`$${N}$ ədədinin bütün natural bölənlərinin cəmi neçədir?`:l==='en'?`Find the sum of all positive divisors of $${N}$.`:`Найдите сумму всех натуральных делителей числа $${N}$.`, a:sig, d:[sig-N,sig+1,(e+1)*(f+1),sig-1,2*N].filter(x=>x!==sig), ex:M(`${N} = ${p}^{${e}}\\cdot ${q}^{${f}}`)}) };
G.M_incl=d=>{ const N=R(5,20)*50, a=pick([2,3,4,5]), b=pick([3,5,6,7].filter(x=>x!==a&&x%a)); const v=Math.floor(N/a)+Math.floor(N/b)-Math.floor(N/lcm(a,b));
  if(Math.random()<.5) return Q({q:l=>l==='az'?`$1$-dən $${N}$${azDat(N)} qədər natural ədədlərdən neçəsi $${a}$-ə və ya $${b}$-yə bölünür?`.replace(`$${b}$-yə`,`$${b}$ ədədinə`).replace(`$${a}$-ə`,`$${a}$ ədədinə`):l==='en'?`How many integers from $1$ to $${N}$ are divisible by $${a}$ or $${b}$?`:`Сколько чисел от $1$ до $${N}$ делятся на $${a}$ или на $${b}$?`,
    a:v, d:[Math.floor(N/a)+Math.floor(N/b),v+Math.floor(N/lcm(a,b)),N-v,v-1,v+1], ex:M(`${Math.floor(N/a)} + ${Math.floor(N/b)} - ${Math.floor(N/lcm(a,b))} = ${v}`)});
  return Q({q:l=>l==='az'?`$1$-dən $${N}$${azDat(N)} qədər natural ədədlərdən neçəsi nə $${a}$ ədədinə, nə də $${b}$ ədədinə bölünür?`:l==='en'?`How many integers from $1$ to $${N}$ are divisible by neither $${a}$ nor $${b}$?`:`Сколько чисел от $1$ до $${N}$ не делятся ни на $${a}$, ни на $${b}$?`, a:N-v, d:[v,N-v+Math.floor(N/lcm(a,b)),N-v-1,N-Math.floor(N/a)-Math.floor(N/b),N-v+1].filter(x=>x!==N-v), ex:M(`${N} - ${v} = ${N-v}`)}) };
G.M_stars=d=>{ const k=R(3,4), n=R(5,12); const pos=Math.random()<.5; const v=pos?C(n-1,k-1):C(n+k-1,k-1);
  const vars=[...Array(k)].map((_,i)=>`x_${i+1}`).join(' + ');
  return Q({q:l=>pos?(l==='az'?`$${vars} = ${n}$ tənliyinin neçə natural həlli var?`:l==='en'?`How many solutions in positive integers does $${vars} = ${n}$ have?`:`Сколько решений в натуральных числах имеет уравнение $${vars} = ${n}$?`):(l==='az'?`$${vars} = ${n}$ tənliyinin neçə mənfi olmayan tam həlli var?`:l==='en'?`How many solutions in non-negative integers does $${vars} = ${n}$ have?`:`Сколько решений в целых неотрицательных числах имеет уравнение $${vars} = ${n}$?`),
    a:v, d:[C(n-1,k-1),C(n+k-1,k-1),C(n,k),C(n+k,k),C(n-1,k)].filter(x=>x!==v&&x>0), ex:l=>`$${pos?(l==='en'?`\\binom{${n-1}}{${k-1}}`:`C_{${n-1}}^{${k-1}}`):(l==='en'?`\\binom{${n+k-1}}{${k-1}}`:`C_{${n+k-1}}^{${k-1}}`)} = ${v}$`}) };
G.M_heron=d=>{ const [a,b,c]=pick([[13,14,15],[5,5,6],[5,5,8],[10,13,13],[9,10,17],[7,15,20],[6,25,29],[3,4,5],[13,13,24]]); const k=pick([1,1,2]); const A=a*k,B=b*k,Cc=c*k; const s=(A+B+Cc)/2; const S=Math.round(Math.sqrt(s*(s-A)*(s-B)*(s-Cc)));
  return Q({q:l=>l==='az'?`Tərəfləri $${A}$, $${B}$ və $${Cc}$ olan üçbucağın sahəsini tapın.`:l==='en'?`Find the area of a triangle with sides $${A}$, $${B}$ and $${Cc}$.`:`Найдите площадь треугольника со сторонами $${A}$, $${B}$ и $${Cc}$.`, a:S, d:[S*2,S/2|0,A*B/2,S+k*6,s*k].filter(x=>x>0&&x!==S&&Number.isInteger(x)), ex:M(`p=${s},\\; S=\\sqrt{${s}\\cdot${s-A}\\cdot${s-B}\\cdot${s-Cc}}=${S}`)}) };
G.M_power=d=>{ let a,b,c,v; do{a=R(2,12);b=R(2,12);c=R(2,12);v=a*b/c}while(!Number.isInteger(v)||v===c);
  return Q({q:l=>l==='az'?`Çevrənin $AB$ və $CD$ vətərləri $E$ nöqtəsində kəsişir. $AE = ${a}$, $EB = ${b}$, $CE = ${c}$. $ED$ neçədir?`:l==='en'?`Chords $AB$ and $CD$ of a circle meet at $E$. $AE = ${a}$, $EB = ${b}$, $CE = ${c}$. Find $ED$.`:`Хорды $AB$ и $CD$ окружности пересекаются в точке $E$. $AE = ${a}$, $EB = ${b}$, $CE = ${c}$. Найдите $ED$.`,
    a:v, d:[a+b-c,a*c/b,v+1,v-1,a*b].filter(x=>x>0&&Number.isInteger(x)&&x!==v), ex:M(`AE\\cdot EB = CE\\cdot ED \\Rightarrow ED = \\dfrac{${a*b}}{${c}} = ${v}`)}) };
G.M_rec=d=>{ const a1=R(1,5), a2=R(1,6), n=R(6,9); const s=[a1,a2]; while(s.length<n) s.push(s[s.length-1]+s[s.length-2]); const v=s[n-1];
  return Q({q:l=>l==='az'?`$a_1 = ${a1}$, $a_2 = ${a2}$ və $a_{n+2} = a_{n+1} + a_n$. $a_{${n}}$ neçədir?`:l==='en'?`$a_1 = ${a1}$, $a_2 = ${a2}$ and $a_{n+2} = a_{n+1} + a_n$. Find $a_{${n}}$.`:`$a_1 = ${a1}$, $a_2 = ${a2}$, $a_{n+2} = a_{n+1} + a_n$. Найдите $a_{${n}}$.`, a:v, d:[s[n-2],s[n-2]+v,v+1,v-1,s[n-3]+v].filter(x=>x!==v), ex:M(s.join(',\\,'))}) };

/* =================== 11-ci SİNİF =================== */
G.M_deriv=d=>{ const a=R(1,4), b=R(-5,5), c=R(-6,6), x=R(-3,3); const v=3*a*x*x+2*b*x+c;
  const tm=(k,v)=>k===0?'':`${k<0?'-':'+'} ${Math.abs(k)===1?'':Math.abs(k)}${v}`; const f=[`${a===1?'':a}x^3`,tm(b,'x^2'),tm(c,'x')].filter(Boolean).join(' ');
  return Q({q:l=>l==='az'?`$f(x) = ${f}$ olarsa, $f'(${x})$ neçədir?`:l==='en'?`If $f(x) = ${f}$, find $f'(${x})$.`:`Если $f(x) = ${f}$, найдите $f'(${x})$.`, a:v, d:[a*x**3+b*x*x+c*x,v+c,v-2*b*x,3*a*x+2*b+c,v+1].filter(z=>z!==v), ex:M(`f'(x) = ${3*a}x^2 ${2*b<0?'-':'+'} ${Math.abs(2*b)}x ${c<0?'-':'+'} ${Math.abs(c)}`)}) };
G.M_tangent=d=>{ const b=R(-6,6), c=R(-5,5), x=R(-4,4); const v=2*x+b;
  return Q({q:l=>l==='az'?`$y = ${poly2(b,c)}$ funksiyasının qrafikinə absisi $x_0 = ${x}$ olan nöqtədə çəkilmiş toxunanın bucaq əmsalı neçədir?`:l==='en'?`Find the slope of the tangent to $y = ${poly2(b,c)}$ at $x_0 = ${x}$.`:`Найдите угловой коэффициент касательной к графику $y = ${poly2(b,c)}$ в точке $x_0 = ${x}$.`, a:v, d:[x*x+b*x+c,v+b,2*x,v-1,x+b].filter(z=>z!==v), ex:M(`y' = 2x ${b<0?'-':'+'} ${Math.abs(b)},\\; y'(${x}) = ${v}`)}) };
G.M_extr=d=>{ const a=R(1,4); const p=a*a; const v=2*a**3;
  return Q({q:l=>l==='az'?`$f(x) = x^3 - ${3*p}x$ funksiyasının maksimum nöqtəsindəki qiyməti neçədir?`:l==='en'?`Find the local maximum value of $f(x) = x^3 - ${3*p}x$.`:`Найдите значение функции $f(x) = x^3 - ${3*p}x$ в точке максимума.`, a:v, d:[-v,a,-a,3*p,v+a].filter(x=>x!==v), ex:M(`f'(x)=3x^2-${3*p}=0 \\Rightarrow x=-${a},\\; f(-${a})=${v}`)}) };
G.M_integ=d=>{ const k=R(1,4); if(Math.random()<.5){ const v=k**3; return Q({q:M(`\\displaystyle\\int_0^{${k}} 3x^2\\,dx = \\;?`), a:v, d:[3*k*k,k*k,v+1,3*v,v-k].filter(x=>x!==v), ex:M(`x^3\\Big|_0^{${k}} = ${v}`)}) }
  const a=pick([2,4,6]), b=R(1,6); const v=a*k*k/2+b*k;
  return Q({q:M(`\\displaystyle\\int_0^{${k}} (${a}x + ${b})\\,dx = \\;?`), a:v, d:[a*k+b,a*k*k+b*k,v+b,v-k,a+b].filter(x=>x!==v), ex:M(`\\left(${a/2===1?'':a/2}x^2 + ${b}x\\right)\\Big|_0^{${k}} = ${v}`)}) };
G.M_expeq=d=>{ const a=pick([2,3,5]), p=R(1,3), x=R(-2,5), q=R(-3,3); const r=p*x+q; if(r<0||r>({2:10,3:7,5:4})[a]) return G.M_expeq(d); const rhs=a**r;
  const e=`${p===1?'':p}x ${q<0?'-':'+'} ${Math.abs(q)}`.replace(/ [+-] 0$/,'');
  return Q({q:l=>(l==='az'?'Tənliyi həll edin:':l==='en'?'Solve:':'Решите уравнение:')+`<br>$${a}^{${e}} = ${rhs}$`, a:x, d:[r,x+1,x-1,-x,r-q].filter(z=>z!==x), ex:M(`${e} = ${r} \\Rightarrow x = ${x}`)}) };
const LOGS=[['\\log_2 8 + \\log_3 9',5],['\\log_6 4 + \\log_6 9',2],['\\log_2 48 - \\log_2 3',4],['\\log_5 125',3],['\\lg 1000 + \\lg 0{,}01',1],['\\log_3 81 - \\log_2 4',2],['2^{\\log_2 7}',7],['\\log_2 \\dfrac{1}{16}',-4],['\\log_4 64',3],['\\log_9 3',null],['\\log_{12} 3 + \\log_{12} 48',2],['3\\log_2 4',6],['\\log_7 49 + \\log_2 32',7]];
G.M_log=d=>{ const [e,v]=pick(LOGS);
  if(v===null) return Q({q:l=>(l==='az'?'Hesablayın:':l==='en'?'Evaluate:':'Вычислите:')+`<br>$${e}$`, a:M('\\dfrac{1}{2}'), d:[M('2'),M('3'),M('\\dfrac{1}{3}'),M('-\\dfrac{1}{2}'),M('1')]});
  return Q({q:l=>(l==='az'?'Hesablayın:':l==='en'?'Evaluate:':'Вычислите:')+`<br>$${l==='en'?e.replace('0{,}01','0.01'):e}$`, a:v, d:near(v,4)}) };
G.M_binom=d=>{ const n=R(5,9), k=R(2,n-2), a=pick([1,2]); const v=C(n,k)*a**(n-k);
  return Q({q:l=>l==='az'?`$(x + ${a})^{${n}}$ ifadəsinin açılışında $x^{${k}}$-nın əmsalı neçədir?`.replace(`$x^{${k}}$-nın`,`$x^{${k}}$ həddinin`):l==='en'?`Find the coefficient of $x^{${k}}$ in the expansion of $(x + ${a})^{${n}}$.`:`Найдите коэффициент при $x^{${k}}$ в разложении $(x + ${a})^{${n}}$.`,
    a:v, d:[C(n,k),C(n,k)*a**k,C(n,k+1)*a**(n-k-1),v+n,C(n-1,k)*a**(n-k)].filter(x=>x!==v), ex:l=>`$${l==='en'?`\\binom{${n}}{${k}}`:`C_{${n}}^{${k}}`}\\cdot ${a}^{${n-k}} = ${v}$`}) };
G.M_prob2=d=>{ const r=R(3,7), b=R(2,6), t=r+b; const num=C(r,2), den=C(t,2);
  return Q({q:l=>l==='az'?`Qutuda $${r}$ qırmızı və $${b}$ ağ kürə var. Təsadüfən iki kürə götürülür. Hər ikisinin qırmızı olması ehtimalı nədir?`:l==='en'?`A box has $${r}$ red and $${b}$ white balls. Two balls are drawn at random. What is the probability both are red?`:`В коробке шары: красных $${r}$, белых $${b}$. Наугад вынимают два шара. Какова вероятность, что оба красные?`,
    a:M(FR(num,den)), d:[M(FR(r*r,t*t)),M(FR(r,t)),M(FR(C(b,2)||1,den)),M(FR(num+1,den)),M(FR(2*r,t*(t-1)))], pk:i=>M(FR(num+i+1,den)), ex:M(`\\dfrac{C_{${r}}^2}{C_{${t}}^2} = \\dfrac{${num}}{${den}} = ${FR(num,den)}`)}) };
G.M_zeros=d=>{ const n=R(25,500); let v=0,p=5; while(p<=n){v+=Math.floor(n/p);p*=5}
  return Q({q:l=>l==='az'?`$${n}!$ ədədi neçə sıfırla bitir?`:l==='en'?`How many zeros does $${n}!$ end with?`:`Сколькими нулями оканчивается число $${n}!$?`, a:v, d:[Math.floor(n/5),Math.floor(n/10),v+1,v-1,Math.floor(n/5)+Math.floor(n/10)].filter(x=>x!==v), ex:W('Leqandr düsturu: $5$-in qüvvətlərinə bölünən ədədləri sayırıq.','Legendre: count multiples of the powers of $5$.','Формула Лежандра: считаем кратные степеням $5$.')}) };
G.M_crt=d=>{ const a=R(1,2), b=R(1,4), c=R(1,6); let x=1; while(!(x%3===a&&x%5===b&&x%7===c)) x++;
  return Q({q:l=>l==='az'?`$3$-ə böləndə $${a}$, $5$-ə böləndə $${b}$, $7$-yə böləndə $${c}$ qalığı verən ən kiçik natural ədəd hansıdır?`:l==='en'?`Find the smallest natural number that leaves remainder $${a}$ when divided by $3$, $${b}$ by $5$ and $${c}$ by $7$.`:`Найдите наименьшее натуральное число, которое при делении на $3$ даёт остаток $${a}$, на $5$ остаток $${b}$, на $7$ остаток $${c}$.`,
    a:x, d:[x+105,x+35,x+21,x+15,Math.abs(x-7)||8].filter(z=>z!==x), ex:W('Çin qalıq teoremi: cavab $105$ modulu ilə yeganədir.','Chinese remainder theorem: the answer is unique modulo $105$.','Китайская теорема об остатках: ответ единственен по модулю $105$.')}) };
G.M_solid=d=>{ const t=R(0,2); let q,v;
  if(t===0){const r=R(2,6),h=R(2,10);v=r*r*h;q=W(`Radiusu $${r}$, hündürlüyü $${h}$ olan silindrin həcmi nəyə bərabərdir?`,`Find the volume of a cylinder with radius $${r}$ and height $${h}$.`,`Найдите объём цилиндра с радиусом $${r}$ и высотой $${h}$.`)}
  else if(t===1){const r=R(2,6),h=3*R(1,4);v=r*r*h/3;q=W(`Radiusu $${r}$, hündürlüyü $${h}$ olan konusun həcmi nəyə bərabərdir?`,`Find the volume of a cone with radius $${r}$ and height $${h}$.`,`Найдите объём конуса с радиусом $${r}$ и высотой $${h}$.`)}
  else {const r=3*R(1,2);v=4*r**3/3;q=W(`Radiusu $${r}$ olan kürənin həcmi nəyə bərabərdir?`,`Find the volume of a sphere with radius $${r}$.`,`Найдите объём шара радиусом $${r}$.`)}
  return Q({q, a:M(`${v}\\pi`), d:[v*3,v/3,v*2,v+4,v*4/3].filter(x=>Number.isInteger(x)&&x!==v).map(x=>M(`${x}\\pi`)), pk:i=>M(`${v+i*(i%2?2:-1)}\\pi`)}) };

/* =================== KIDS ENGLISH =================== */
const V={
 colour:[['red','#E53935'],['blue','#1E63D6'],['green','#2E9E4A'],['yellow','#F6C81E'],['orange','#F28A1B'],['purple','#7B3FB8'],['pink','#F06BA8'],['brown','#7A4A24'],['black','#151515'],['white','#FFFFFF'],['grey','#9AA0A6']],
 animal:[['cat','🐱'],['dog','🐶'],['cow','🐮'],['horse','🐴'],['lion','🦁'],['fish','🐟'],['bird','🐦'],['duck','🦆'],['rabbit','🐰'],['monkey','🐵'],['elephant','🐘'],['frog','🐸'],['sheep','🐑'],['bear','🐻'],['tiger','🐯'],['snake','🐍'],['owl','🦉'],['camel','🐫'],['giraffe','🦒'],['zebra','🦓'],['penguin','🐧'],['turtle','🐢']],
 food:[['apple','🍎'],['banana','🍌'],['bread','🍞'],['cake','🍰'],['egg','🥚'],['milk','🥛'],['orange','🍊'],['grapes','🍇'],['cheese','🧀'],['carrot','🥕'],['tomato','🍅'],['pizza','🍕'],['ice cream','🍦'],['soup','🍲'],['lemon','🍋'],['watermelon','🍉'],['honey','🍯'],['pear','🍐']],
 school:[['book','📖'],['pencil','✏️'],['bag','🎒'],['ruler','📏'],['scissors','✂️'],['computer','💻'],['clock','⏰'],['chair','🪑'],['crayon','🖍️'],['notebook','📓'],['globe','🌍'],['paintbrush','🖌️']],
 family:[['mother','👩'],['father','👨'],['sister','👧'],['brother','👦'],['grandmother','👵'],['grandfather','👴'],['baby','👶']],
 body:[['eye','👁️'],['ear','👂'],['nose','👃'],['mouth','👄'],['hand','✋'],['foot','🦶'],['leg','🦵'],['tooth','🦷'],['arm','💪']],
 clothes:[['cap','🧢'],['T-shirt','👕'],['dress','👗'],['shoes','👟'],['socks','🧦'],['coat','🧥'],['scarf','🧣'],['gloves','🧤'],['jeans','👖'],['boots','👢']],
 home:[['house','🏠'],['bed','🛏️'],['door','🚪'],['sofa','🛋️'],['bath','🛁'],['key','🔑'],['lamp','💡'],['window','🪟'],['TV','📺'],['phone','📱']],
 transport:[['car','🚗'],['bus','🚌'],['train','🚆'],['plane','✈️'],['ship','🚢'],['bike','🚲'],['rocket','🚀'],['helicopter','🚁'],['taxi','🚕'],['tractor','🚜']],
 weather:[['sun','☀️'],['rain','🌧️'],['snow','❄️'],['cloud','☁️'],['wind','🌬️'],['rainbow','🌈'],['moon','🌙'],['star','⭐'],['tree','🌳'],['flower','🌸'],['mountain','⛰️'],['sea','🌊']],
 action:[['run','🏃'],['swim','🏊'],['sing','🎤'],['dance','💃'],['sleep','😴'],['cook','🧑‍🍳'],['write','✍️'],['paint','🎨'],['ride a bike','🚴'],['climb','🧗'],['read','📚'],['play football','⚽']],
 job:[['doctor','🧑‍⚕️'],['teacher','🧑‍🏫'],['farmer','🧑‍🌾'],['cook','🧑‍🍳'],['pilot','🧑‍✈️'],['firefighter','🧑‍🚒'],['police officer','👮'],['astronaut','🧑‍🚀'],['scientist','🧑‍🔬'],['artist','🧑‍🎨']],
 sea:[['octopus','🐙'],['crab','🦀'],['shark','🦈'],['whale','🐳'],['seal','🦭'],['shell','🐚'],['dolphin','🐬'],['fish','🐠'],['turtle','🐢'],['shrimp','🦐']],
 space:[['planet','🪐'],['robot','🤖'],['rocket','🚀'],['moon','🌙'],['star','⭐'],['satellite','🛰️'],['alien','👽'],['telescope','🔭'],['comet','☄️'],['Earth','🌍']]
};
const EN_NUM=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
const enNum=n=>n<=20?EN_NUM[n]:(['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'][Math.floor(n/10)]+(n%10?'-'+EN_NUM[n%10]:''));
const E=(q,a,d,o={})=>Q(Object.assign({q,a,d,eng:1},o));
G.E_pic=(d,cat)=>{ const set=V[cat]; const [w,e]=pick(set); return E(cat==='action'?'What are they doing? They can…':cat==='job'||cat==='family'?'Who is this?':'What is this?',w,set.filter(x=>x[0]!==w).map(x=>x[0]),{fig:`<div class="bigemo">${e}</div>`}) };
G.E_find=(d,cat)=>{ const set=V[cat]; const [w,e]=pick(set); return E(`Find the <b>${w}</b>.`,e,set.filter(x=>x[0]!==w).map(x=>x[1]),{big:1}) };
G.E_colour=d=>{ const [w,c]=pick(V.colour); return E('What colour is it?',w,V.colour.filter(x=>x[0]!==w).map(x=>x[0]),{fig:`<div class="blob" style="background:${c}"></div>`}) };
G.E_num=d=>{ const n=R(d>1?11:1,d>2?99:d>1?20:10); if(Math.random()<.5) return E(`How do you write <b>${n}</b> in words?`,enNum(n),[n+1,n-1,n+2,n+10,n-10,n-2,n-11,n+11].filter(x=>x>0&&x<100&&x!==n).map(enNum));
  const f=pick(V.animal.slice(0,10)); const k=R(2,d>1?9:6); return E(`How many animals can you see?`,enNum(k),[k+1,k-1,k+2,k+3].filter(x=>x>0).map(enNum),{fig:emojis(f[1],k)}) };
G.E_spell=(d,cat)=>{ const set=(V[cat]||V.animal).filter(x=>/^[a-z]{3,8}$/.test(x[0])); const [w,e]=pick(set); const i=R(0,w.length-1); const ch=w[i];
  const shown=w.slice(0,i)+'_'+w.slice(i+1); const letters='abcdefghijklmnoprstuvwy'.split('').filter(c=>c!==ch);
  return E(`Which letter is missing? <span class="spell">${shown}</span>`,ch,shuf(letters).slice(0,6),{fig:`<div class="bigemo sm">${e}</div>`}) };
G.E_aan=d=>{ const n=pick(['apple','egg','orange','elephant','umbrella','owl','ice cream','octopus','ant','bag','dog','cat','banana','pencil','house','car','book','tiger','robot','island']); const an=/^[aeiou]/.test(n);
  return E(`Choose the right word: ___ ${n}`,an?'an':'a',[an?'a':'an','the two','some']) };
const NOUNS=[['cat','cats'],['dog','dogs'],['book','books'],['box','boxes'],['bus','buses'],['baby','babies'],['child','children'],['man','men'],['woman','women'],['mouse','mice'],['foot','feet'],['tooth','teeth'],['sheep','sheep'],['fish','fish'],['tomato','tomatoes'],['city','cities'],['knife','knives'],['leaf','leaves']];
G.E_plural=d=>{ const pool=d>1?NOUNS:NOUNS.slice(0,6); const [s,p]=pick(pool); const wrong=[s+'s',s+'es',s.replace(/y$/,'ies'),s+'en',s.replace(/f$|fe$/,'ves')].filter(x=>x!==p);
  return E(`One ${s}, two ___`,p,[...new Set(wrong)].concat([s])) };
G.E_be=d=>{ const S=[['I','am'],['You','are'],['He','is'],['She','is'],['It','is'],['We','are'],['They','are'],['My mum','is'],['The cats','are'],['Rəşid and Zərifə','are'],['Güce','is']]; const [s,v]=pick(S); const rest=pick(['happy','at school','in the garden','hungry','ten years old'.replace('ten years old',s==='I'||s==='He'||s==='She'?'ten years old':'friends')]);
  return E(`${s} ___ ${rest}.`,v,['am','is','are'].filter(x=>x!==v).concat(['be'])) };
G.E_have=d=>{ const S=[['I','have'],['You','have'],['He','has'],['She','has'],['We','have'],['They','have'],['My brother','has'],['Güce','has']]; const [s,v]=pick(S); const o=pick(['a red bike','two sisters','a big dog','green eyes','a new bag']);
  return E(`${s} ___ ${o}.`,v,[v==='has'?'have':'has','is','are']) };
G.E_this=d=>{ const t=R(0,3); const sg=pick(['book','ball','cat','apple']), pl=pick(['books','balls','cats','apples']);
  const opts=[['This',`___ is my ${sg}. (here, one)`],['These',`___ are my ${pl}. (here, many)`],['That',`___ is your ${sg}. (there, one)`],['Those',`___ are your ${pl}. (there, many)`]];
  const [a,q]=opts[t]; return E(q,a,['This','These','That','Those'].filter(x=>x!==a)) };
G.E_prep=d=>{ const P=[['on','🐱','📦','top'],['under','🐱','🪑','under'],['next to','🐶','🏠','side'],['in','🐟','🥣','in']]; const [w,a,b,mode]=pick(P);
  const fig=mode==='top'?`<div class="scene"><span class="s2">${a}</span><span class="s1">${b}</span></div>`:mode==='under'?`<div class="scene"><span class="s1">${b}</span><span class="s2 lo">${a}</span></div>`:mode==='side'?`<div class="scene row"><span class="s1">${b}</span><span class="s2">${a}</span></div>`:`<div class="scene"><span class="s1 in">${b}<i>${a}</i></span></div>`;
  return E('Where is it?',w,['on','under','next to','in','behind'].filter(x=>x!==w),{fig}) };
G.E_can=d=>{ const S=[['A fish can','swim',['fly','climb trees','read']],['A bird can','fly',['swim like a fish','write','drive']],['A monkey can','climb',['fly','read books','cook']],['A frog can','jump',['fly','sing songs','write']],['Güce can','fly',['drive a bus','cook pizza','swim like a fish']],['A horse can','run',['fly','read','sing']]]; const [s,a,d2]=pick(S);
  return E(`${s} ___ .`,a,d2) };
const VERBS=[['run','running','ran'],['swim','swimming','swam'],['sit','sitting','sat'],['write','writing','wrote'],['dance','dancing','danced'],['play','playing','played'],['read','reading','read'],['go','going','went'],['eat','eating','ate'],['see','seeing','saw'],['make','making','made'],['come','coming','came'],['take','taking','took'],['drink','drinking','drank'],['fly','flying','flew'],['sing','singing','sang'],['ride','riding','rode'],['watch','watching','watched'],['jump','jumping','jumped'],['stop','stopping','stopped']];
G.E_ing=d=>{ const [b,i]=pick(VERBS); const who=pick(['She is','He is','They are','We are','Zərifə is','Rəşid is']);
  return E(`${who} ___ now. (${b})`,i,[b+'ing',b.replace(/e$/,'')+'ing',b+b.slice(-1)+'ing',b+'s',b+'ed'].filter(x=>x!==i)) };
G.E_past=d=>{ const [b,,p]=pick(VERBS); const when=pick(['Yesterday','Last week','Last summer','Two days ago']); const who=pick(['I','we','Rəşid','Zərifə','the Khan']);
  return E(`${when} ${who} ___ . (${b})`,p,[b+'ed',b,b+'s',b.replace(/e$/,'')+'ed',b+'ing'].filter(x=>x!==p)) };
const ADJ=[['big','bigger','biggest','An elephant is ___ than a cat.','The whale is the ___ animal in the sea.'],['small','smaller','smallest','A mouse is ___ than a horse.','The baby is the ___ person in our family.'],['tall','taller','tallest','A giraffe is ___ than a dog.','The giraffe is the ___ animal in the zoo.'],['fast','faster','fastest','A plane is ___ than a bike.','The rocket is the ___ of all.'],['happy','happier','happiest','Today I am ___ than yesterday.','Today is the ___ day of my life.'],['hot','hotter','hottest','Summer is ___ than winter.','July is the ___ month of the year.'],['good','better','best','This cake is ___ than that one.','This is the ___ book in the library.'],['bad','worse','worst','The weather today is ___ than yesterday.','That was the ___ film I have ever seen.'],['old','older','oldest','My grandfather is ___ than my father.','Grandfather is the ___ person in our family.'],['funny','funnier','funniest','This film is ___ than that one.','Güce is the ___ dragon I know.'],['long','longer','longest','A train is ___ than a car.','The Nile is the ___ river in Africa.'],['beautiful','more beautiful','most beautiful','This flower is ___ than that one.','This is the ___ flower in the garden.']];
G.E_comp=d=>{ const [a,c,s,f1,f2]=pick(ADJ); if(d<3) return E(`${f1} (${a})`,c,[a+'er',a+'est','more '+a,s,'most '+a,a].filter(x=>x!==c));
  return E(`${f2} (${a})`,s,[a+'est',c,'most '+a,a,'more '+a].filter(x=>x!==s)) };
G.E_opp=d=>{ const O=[['big','small'],['hot','cold'],['happy','sad'],['fast','slow'],['old','new'],['tall','short'],['day','night'],['open','closed'],['up','down'],['clean','dirty'],['full','empty'],['light','dark']]; const [a,b]=pick(O); const rev=Math.random()<.5; const [x,y]=rev?[b,a]:[a,b];
  return E(`What is the opposite of <b>${x}</b>?`,y,shuf(O.flat().filter(w=>w!==x&&w!==y)).slice(0,6)) };
G.E_qword=d=>{ const S=[['___ is your name?','What'],['___ do you live?','Where'],['___ is your birthday?','When'],['___ is that boy?','Who'],['___ old are you?','How'],['___ is your bag, the red one or the blue one?','Which'],['___ are you sad?','Why']]; const [q,a]=pick(S);
  return E(q,a,['What','Where','When','Who','How','Which','Why'].filter(x=>x!==a)) };
G.E_order=d=>{ const S=[['I','like','apples'],['She','has','a','cat'],['We','go','to','school'],['They','are','my','friends'],['Güce','can','fly'],['He','is','very','tall'],['My','sister','plays','the','piano']]; const w=pick(S); const right=w.join(' ')+'.';
  const variants=new Set(); for(let i=0;i<20&&variants.size<5;i++){const s=shuf(w).join(' ')+'.'; if(s!==right) variants.add(s)}
  return E('Which sentence is correct?',right,[...variants]) };
G.E_will=d=>{ const S=[['Tomorrow I ___ visit my grandmother.','will'],['Look at the clouds! It ___ rain soon.','is going to'],['You ___ wear a helmet on a bike.','must'],['You look tired. You ___ go to bed.','should']]; const [q,a]=pick(S);
  return E(q,a,['will','is going to','must','should','did'].filter(x=>x!==a)) };
G.E_odd=(d,cat)=>{ const cats=['animal','food','school','clothes','transport','body','family','home']; const c1=pick(cats); let c2; do{c2=pick(cats)}while(c2===c1);
  const w2=new Set(V[c2].map(x=>x[0])), w1=new Set(V[c1].map(x=>x[0]));
  const three=shuf(V[c1].filter(x=>!w2.has(x[0]))).slice(0,3).map(x=>x[0]); const odd=pick(V[c2].filter(x=>!w1.has(x[0])))[0];
  return E('The Khan asks: which word does not belong?',odd,three) };

/* =================== SÜNİ İNTELLEKT VƏ ROBOTİKA =================== */
G.A_bin=d=>{ const n=R(d>1?9:2,d>1?63:15); const b=n.toString(2);
  if(Math.random()<.5) return Q({q:l=>l==='az'?`İkilik say sistemində yazılmış $${b}_2$ ədədi onluq sistemdə neçədir?`:l==='en'?`What is the binary number $${b}_2$ in decimal?`:`Чему равно двоичное число $${b}_2$ в десятичной системе?`, a:n, d:[n+1,n-1,n*2,+b>999?n+4:+b,n+2].filter(x=>x>0&&x!==n), ex:M(b.split('').map((c,i)=>c==='1'?`2^{${b.length-1-i}}`:'').filter(Boolean).join('+')+`=${n}`)});
  return Q({q:l=>l==='az'?`$${n}$ ədədini ikilik say sistemində yazın.`:l==='en'?`Write $${n}$ in binary.`:`Запишите число $${n}$ в двоичной системе.`, a:M(b), d:[n+1,n-1,n^1,n*2,n+2].filter(x=>x>0&&x!==n).map(x=>M(x.toString(2)))}) };
G.A_ohm=d=>{ const Vs=pick([5,9,12]), Vf=pick([2,3]), I=pick([10,20,25,50]); const Rv=(Vs-Vf)*1000/I; if(!Number.isInteger(Rv)) return G.A_ohm(d);
  return Q({q:l=>l==='az'?`$${Vs}$ V batareyaya LED qoşuruq. LED-in gərginliyi $${Vf}$ V, cərəyan $${I}$ mA olmalıdır. Rezistorun müqaviməti neçə Om olmalıdır?`:l==='en'?`An LED is powered from a $${Vs}$ V battery. The LED needs $${Vf}$ V and $${I}$ mA. What resistor (in ohms) is needed?`:`Светодиод питается от батареи $${Vs}$ В. Ему нужно $${Vf}$ В и ток $${I}$ мА. Какое сопротивление резистора (в омах) нужно?`,
    a:Rv, d:[Vs*1000/I,Vf*1000/I,Rv*2,Rv/2,Rv+100].filter(x=>Number.isInteger(x)&&x>0&&x!==Rv), ex:M(`R = \\dfrac{${Vs}-${Vf}}{${fm(I/1000,'az')}} = ${Rv}\\;\\Omega`)}) };
G.A_series=d=>{ const n=R(2,6), v=pick([1.5,3.7]); const tot=+(n*v).toFixed(1);
  return Q({q:l=>l==='az'?`Hər biri $${fm(v,l)}$ V olan $${n}$ batareya ardıcıl qoşulub. Ümumi gərginlik neçə voltdur?`:l==='en'?`$${n}$ batteries of $${fm(v,l)}$ V each are connected in series. What is the total voltage?`:`$${n}$ ${ruPl(n,'батарея','батареи','батарей')} по $${fm(v,l)}$ В соединены последовательно. Каково общее напряжение?`,
    a:tot, d:[v,+(tot+v).toFixed(1),+(tot-v).toFixed(1),n,+(v*2).toFixed(1)].filter(x=>x>0&&x!==tot)}) };
G.A_loop=d=>{ const a=R(2,6), b=R(2,5); const nest=d>1; const v=nest?a*b:a;
  const code=nest?`repeat ${a}:\n    repeat ${b}:\n        led.blink()`:`repeat ${a}:\n    led.blink()`;
  return Q({q:l=>(l==='az'?'Bu proqram işə düşəndə LED neçə dəfə yanıb-sönəcək?':l==='en'?'How many times will the LED blink?':'Сколько раз мигнёт светодиод?')+`<pre class="code">${code}</pre>`, a:v, d:[a+b,v+1,v-1,a,b,v*2].filter(x=>x>0&&x!==v)}) };
G.A_logic=d=>{ const A=R(0,1), B=R(0,1); const ops=[['AND',A&B],['OR',A|B],['XOR',A^B]]; const [op,v]=pick(d>1?ops:ops.slice(0,2));
  return Q({q:l=>(l==='az'?`$A = ${A}$, $B = ${B}$ olduqda <b>A ${op} B</b> nəyə bərabərdir?`:l==='en'?`If $A = ${A}$ and $B = ${B}$, what is <b>A ${op} B</b>?`:`Если $A = ${A}$ и $B = ${B}$, чему равно <b>A ${op} B</b>?`), a:v, d:[1-v,2,-1], n:3}) };
G.A_turn=d=>{ const dirs={az:['şimal','şərq','cənub','qərb'],en:['north','east','south','west'],ru:['север','восток','юг','запад']}; const s=R(0,3); const cmds=[...Array(R(2,d>1?5:3))].map(()=>pick(['R','L'])); let h=s; cmds.forEach(c=>{h=(h+(c==='R'?1:3))%4});
  const cn={az:{R:'sağa dön',L:'sola dön'},en:{R:'turn right',L:'turn left'},ru:{R:'поворот направо',L:'поворот налево'}};
  return Q({q:l=>(l==='az'?`Robot ${dirs.az[s]} istiqamətinə baxır. Əmrlər:`:l==='en'?`The robot faces ${dirs.en[s]}. Commands:`:`Робот смотрит на ${dirs.ru[s]}. Команды:`)+`<br><b>${cmds.map(c=>cn[l][c]).join(', ')}</b><br>`+(l==='az'?'İndi hansı istiqamətə baxır?':l==='en'?'Which way does it face now?':'Куда он смотрит теперь?'),
    a:T(l=>dirs[l][h]), d:[0,1,2,3].filter(x=>x!==h).map(x=>T(l=>dirs[l][x]))}) };
G.A_grid=d=>{ let x=0,y=0,h=0; const cmds=[]; const n=R(4,d>1?8:6); const dx=[0,1,0,-1], dy=[1,0,-1,0];
  for(let i=0;i<n;i++){const c=i===0?'F':pick(['F','F','R','L']);cmds.push(c);if(c==='F'){x+=dx[h];y+=dy[h]}else h=(h+(c==='R'?1:3))%4}
  const p=`(${x};\\,${y})`, pe=`(${x}, ${y})`;
  return Q({q:l=>(l==='az'?'Robot $(0;\\,0)$ nöqtəsində şimala (yuxarı) baxır. F bir xana irəli, R sağa dön, L sola dön deməkdir. Proqram:':l==='en'?'A robot is at $(0, 0)$ facing north (up). F means one step forward, R turn right, L turn left. Program:':'Робот стоит в точке $(0;\\,0)$ и смотрит на север (вверх). F шаг вперёд, R поворот направо, L поворот налево. Программа:')+`<br><b class="mono">${cmds.join(' ')}</b><br>`+(l==='az'?'Robot hansı nöqtədə dayanacaq?':l==='en'?'Where does it stop?':'Где он остановится?'),
    a:T(l=>`$${l==='en'?pe:p}$`), d:[[y,x],[-x,y],[x,-y],[x+1,y],[x,y+1],[x-1,y]].filter(([a,b])=>!(a===x&&b===y)).map(([a,b])=>T(l=>`$${l==='en'?`(${a}, ${b})`:`(${a};\\,${b})`}$`))}) };
G.A_pwm=d=>{ const pct=pick([0,25,50,75,100]); const v=Math.round(255*pct/100);
  return Q({q:l=>l==='az'?`Arduino-da <b>analogWrite(pin, x)</b> əmrində $x$ $0$ ilə $255$ arasındadır. LED-in parlaqlığı təxminən $${pct}\\%$ olsun deyə $x$ neçə olmalıdır?`:l==='en'?`In Arduino, <b>analogWrite(pin, x)</b> takes $x$ from $0$ to $255$. Which $x$ gives about $${pct}\\%$ brightness?`:`В Arduino команда <b>analogWrite(pin, x)</b> принимает $x$ от $0$ до $255$. Какое $x$ даёт яркость около $${pct}\\%$?`,
    a:v, d:[0,64,128,191,255,pct,100].filter(x=>x!==v)}) };
const AI=[
 [W('Robotun “gözü” rolunu çox vaxt hansı hissə oynayır?','Which part usually acts as a robot’s “eye”?','Какая деталь обычно служит роботу «глазом»?'),W('Kamera və ya məsafə sensoru','A camera or a distance sensor','Камера или датчик расстояния'),[W('Batareya','The battery','Батарея'),W('Təkər','A wheel','Колесо'),W('Mühərrik','The motor','Мотор')]],
 [W('Ultrasəs sensoru (məsələn, HC-SR04) nəyi ölçür?','What does an ultrasonic sensor (like HC-SR04) measure?','Что измеряет ультразвуковой датчик (например, HC-SR04)?'),W('Əşyaya qədər məsafəni','The distance to an object','Расстояние до предмета'),[W('Temperaturu','Temperature','Температуру'),W('Rəngi','Colour','Цвет'),W('Səsin sözlərini','Spoken words','Слова речи')]],
 [W('Fotorezistor nəyə reaksiya verir?','What does a photoresistor react to?','На что реагирует фоторезистор?'),W('İşığa','Light','На свет'),[W('Səsə','Sound','На звук'),W('Suya','Water','На воду'),W('Maqnitə','Magnets','На магнит')]],
 [W('Servomotor nə edir?','What does a servo motor do?','Что делает сервопривод?'),W('Verilən bucağa dönür','Turns to a given angle','Поворачивается на заданный угол'),[W('İşıq saçır','Gives light','Светится'),W('Səs yazır','Records sound','Записывает звук'),W('Enerji toplayır','Stores energy','Накапливает энергию')]],
 [W('Arduino-da <b>digitalWrite(13, HIGH)</b> nə edir?','In Arduino, what does <b>digitalWrite(13, HIGH)</b> do?','Что делает в Arduino команда <b>digitalWrite(13, HIGH)</b>?'),W('13-cü pinə gərginlik verir, LED yanır','Puts voltage on pin 13, the LED turns on','Подаёт напряжение на пин 13, светодиод загорается'),[W('13 saniyə gözləyir','Waits 13 seconds','Ждёт 13 секунд'),W('Pini oxuyur','Reads the pin','Считывает пин'),W('Proqramı silir','Deletes the program','Стирает программу')]],
 [W('Süni intellekt modeli necə öyrənir?','How does an AI model learn?','Как учится модель искусственного интеллекта?'),W('Çoxlu nümunədən qanunauyğunluq taparaq','By finding patterns in many examples','Находя закономерности во множестве примеров'),[W('Kitabları əzbərləyərək','By memorising books by heart','Заучивая книги наизусть'),W('Heç öyrənmir, hər şeyi bilir','It never learns, it knows everything','Никак, она всё знает сразу'),W('Yalnız internetə qoşulanda','Only when the Wi-Fi is on','Только при включённом Wi-Fi')]],
 [W('Pişik və it şəkillərini ayıran model hansı tapşırığı yerinə yetirir?','A model that tells cat photos from dog photos is doing…','Модель, отличающая фото кошек от фото собак, решает задачу…'),W('Təsnifat','Classification','Классификации'),[W('Tərcümə','Translation','Перевода'),W('Sıralama','Sorting by size','Сортировки по размеру'),W('Hesablama','Arithmetic','Арифметики')]],
 [W('Modeli öyrətmək üçün istifadə olunan nümunələr toplusu necə adlanır?','What is the set of examples used to teach a model called?','Как называют набор примеров для обучения модели?'),W('Təlim verilənləri','Training data','Обучающие данные'),[W('Proqram təminatı','Hardware','Железо'),W('Batareya','Battery','Батарея'),W('Ekran','Screen','Экран')]],
 [W('Model yalnız bir rəngdə pişiklərlə öyrədilsə, nə baş verə bilər?','If a model only sees cats of one colour while learning, what can happen?','Что может случиться, если модель учили только на кошках одного цвета?'),W('Başqa rəngli pişikləri tanımaya bilər','It may fail on cats of other colours','Она может не узнать кошек другого цвета'),[W('Daha ağıllı olar','It becomes smarter','Она станет умнее'),W('Heç nə dəyişməz','Nothing changes','Ничего не изменится'),W('İtləri də tanıyar','It learns dogs too','Она узнает и собак')]],
 [W('Robotu yığarkən ilk təhlükəsizlik qaydası hansıdır?','What is the first safety rule when building a robot?','Какое первое правило безопасности при сборке робота?'),W('Naqilləri birləşdirəndə enerjini ayırmaq','Disconnect power while wiring','Отключить питание во время подключения проводов'),[W('Batareyanı suya salmaq','Dip the battery in water','Опустить батарею в воду'),W('Naqilləri dişlə soymaq','Strip wires with your teeth','Зачищать провода зубами'),W('Böyüklərə demədən lehimləmək','Solder without telling an adult','Паять, не сказав взрослым')]],
 [W('Alqoritm nədir?','What is an algorithm?','Что такое алгоритм?'),W('Məsələni həll edən addımların ardıcıllığı','A sequence of steps that solves a task','Последовательность шагов для решения задачи'),[W('Kompüterin ekranı','A computer screen','Экран компьютера'),W('Robotun rəngi','The robot’s colour','Цвет робота'),W('Bir növ batareya','A type of battery','Вид батареи')]],
 [W('Çat-bot sualınıza yanlış cavab verərsə, düzgün davranış hansıdır?','If a chatbot gives a wrong answer, what should you do?','Что делать, если чат-бот ответил неправильно?'),W('Mənbədən yoxlamaq və müəllimə demək','Check another source and tell your teacher','Проверить по источнику и сказать учителю'),[W('Hər zaman inanmaq','Always believe it','Всегда верить'),W('Telefonu atmaq','Throw the phone away','Выбросить телефон'),W('Heç vaxt sual verməmək','Never ask again','Больше никогда не спрашивать')]],
 [W('Breadboard (montaj lövhəsi) nə üçündür?','What is a breadboard for?','Для чего нужна макетная плата (breadboard)?'),W('Lehimsiz dövrə yığmaq üçün','Building circuits without soldering','Для сборки схем без пайки'),[W('Çörək kəsmək üçün','Cutting bread','Резать хлеб'),W('Kod yazmaq üçün','Writing code','Писать код'),W('Batareyanı doldurmaq üçün','Charging batteries','Заряжать батареи')]],
 [W('Robot maneəyə yaxınlaşanda dayanmalıdır. Hansı şərt düzgündür?','A robot must stop near an obstacle. Which condition is right?','Робот должен остановиться перед препятствием. Какое условие верное?'),W('Əgər məsafə 10 sm-dən azdırsa, dayan','If distance is less than 10 cm, stop','Если расстояние меньше 10 см, стоп'),[W('Əgər məsafə 10 sm-dən çoxdursa, dayan','If distance is more than 10 cm, stop','Если расстояние больше 10 см, стоп'),W('Həmişə dayan','Always stop','Всегда стоять'),W('Heç vaxt dayanma','Never stop','Никогда не останавливаться')]]
];
G.A_quiz=(d,from,to)=>{ const pool=AI.slice(from||0,to||AI.length); const [q,a,dd]=pick(pool); return Q({q,a,d:dd}) };

window.GC_BANK={G,Q,T,W,M,R,pick,shuf,gcd,lcm,C,mpow,fm,fmt,FR,near,nearP,setN:n=>{NOPT=n},ruPl};
})();
