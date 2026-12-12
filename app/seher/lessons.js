/* Guvvatli Şəhəri · binalar, otaqlar, dərslər
   Lövhədə kəsr: \f{surət}{məxrəc}. Dərs mətnləri: riyaziyyat və Sİ azərbaycanca, ingilis dili binası ingiliscə. */
(function(){
const W=(az,en,ru)=>({az,en,ru});
const BUILDINGS=[
 {id:'math',name:W('Riyaziyyat','Mathematics','Математика'),col:'#3B4A9D',acc:'#FFD447',pos:[-92,0],face:Math.PI/2,
  teacher:{name:'Nigar müəllimə',sex:'f',voice:'az',hair:'#2B1A12',top:'#E9E4F7',jacket:'#3B4A9D'},
  rooms:[
   {id:'m1',name:W('Kəsrlər','Fractions','Дроби'),lang:'az',tasks:[['M_fracadd',1],['M_fracadd',2],['P_frac',3]],slides:[
    {t:'Kəsrlər',l:['Kəsr bütövün hissəsidir','\\f{3}{4}  dörd bərabər hissədən üçü'],vis:{type:'pie',n:3,d:4},say:'Salam, uşaqlar! Mən Nigar müəlliməyəm. Bu gün kəsrləri öyrənəcəyik. Kəsr bir bütövün hissəsini göstərir. Şəkildə dairə dörd bərabər hissəyə bölünüb, onlardan üçü rənglənib.'},
    {t:'Surət və məxrəc',l:['\\f{surət}{məxrəc}','Məxrəc: bütöv neçə hissəyə bölünüb','Surət: neçə hissə götürülüb'],say:'Kəsrin üstündəki ədəd surət, altındakı ədəd məxrəc adlanır. Məxrəc bütövün neçə bərabər hissəyə bölündüyünü, surət isə neçə hissənin götürüldüyünü göstərir.'},
    {t:'Eyni məxrəcli kəsrlərin toplanması',l:['\\f{2}{7} + \\f{3}{7} = \\f{5}{7}','Surətlər toplanır, məxrəc dəyişmir'],vis:{type:'pie',n:5,d:7},say:'Məxrəcləri eyni olan kəsrləri toplayanda surətləri toplayırıq, məxrəc isə olduğu kimi qalır. Yeddidə iki üstəgəl yeddidə üç, yeddidə beş edir.'},
    {t:'Ədədin kəsr hissəsi',l:['24 ədədinin \\f{3}{4} hissəsi','24 : 4 = 6','6 · 3 = 18'],say:'Bir ədədin kəsr hissəsini tapmaq üçün ədədi məxrəcə bölür, sonra surətə vururuq. İyirmi dördün dörddə üçü on səkkizdir.'},
    {t:'Fərqli məxrəclər',l:['\\f{1}{2} + \\f{1}{3} = \\f{3}{6} + \\f{2}{6} = \\f{5}{6}','Əvvəl ortaq məxrəc tapılır'],say:'Məxrəclər fərqli olanda əvvəlcə ortaq məxrəc tapırıq. İkidə bir altıda üçə, üçdə bir isə altıda ikiyə bərabərdir. Cəmi altıda beş edir.'},
    {t:'Yadda saxla',l:['Məxrəcləri eyniləşdir','Surətləri topla','Cavabı ixtisar et'],say:'Yadda saxlayın: toplamadan əvvəl məxrəcləri eyniləşdirin, sonda isə cavabı ixtisar edin. İndi tapşırıqlara keçək!'}]},
   {id:'m2',name:W('Faiz','Percent','Проценты'),lang:'az',tasks:[['M_pct',1],['M_pct',2],['M_pctchg',1]],slides:[
    {t:'Faiz nədir?',l:['1% = \\f{1}{100}','Faiz bütövün yüzdə bir hissəsidir'],vis:{type:'grid',p:1},say:'Faiz bir bütövün yüzdə bir hissəsidir. Bir faiz yüzdə bir deməkdir. Lövhədəki yüz kvadratdan biri rənglənib, bu bir faizdir.'},
    {t:'Ədədin faizi',l:['300 ədədinin 20%-i','300 · \\f{20}{100} = 60'],vis:{type:'grid',p:20},say:'Ədədin faizini tapmaq üçün ədədi faizə vurub yüzə bölürük. Üç yüzün iyirmi faizi altmışdır.'},
    {t:'Ağılda sürətli hesab',l:['10%  ədədin onda biri','50%  ədədin yarısı','25%  ədədin dörddə biri'],say:'Bəzi faizləri ağılda tez hesablamaq olar. On faiz ədədin onda biri, əlli faiz yarısı, iyirmi beş faiz isə dörddə biridir.'},
    {t:'Qiymət artdı, sonra endi',l:['100 manat, 10% artdı: 110 manat','110 manat, 10% endi: 99 manat','Nəticə: 1% ucuzlaşdı'],say:'Diqqət! Qiymət əvvəl on faiz artıb, sonra on faiz enərsə, əvvəlki qiymətə qayıtmır. Yüz manatlıq mal əvvəl yüz on, sonra doxsan doqquz manat olur.'},
    {t:'Yadda saxla',l:['a ədədinin p%-i = a · \\f{p}{100}','Ardıcıl faizlər sadəcə toplanmır'],say:'Yadda saxlayın: faizlər ardıcıl tətbiq olunanda sadəcə toplanmır, hər dəfə yeni ədəddən hesablanır. Haydı, tapşırıqlara!'}]},
   {id:'m3',name:W('Hindistan üsulları','Indian methods','Индийские методы'),lang:'az',tasks:[['M_vedic11',1],['M_sq5',1],['M_sq5',2]],slides:[
    {t:'Hindistan riyaziyyatı',l:['Vedik riyaziyyat','Saniyələr içində ağıl hesabı'],say:'Bu gün Hindistan riyaziyyatından iki sehrli üsul öyrənəcəyik. Onlar uzun hesablamanı bir neçə saniyəyə endirir.'},
    {t:'11-ə vurma',l:['43 · 11','4 və 3 rəqəmlərini aralayırıq','ortaya cəmləri: 4 + 3 = 7','43 · 11 = 473'],say:'İkirəqəmli ədədi on birə vurmaq üçün rəqəmləri aralayırıq və ortaya onların cəmini yazırıq. Qırx üç vur on bir, dörd yüz yetmiş üç edir.'},
    {t:'Cəm 10-dan böyük olanda',l:['78 · 11','7 + 8 = 15','ortaya 5, 1 soldakı rəqəmə: 7 + 1 = 8','78 · 11 = 858'],say:'Əgər cəm ondan böyükdürsə, birlik rəqəmini ortaya yazırıq, onluğu isə soldakı rəqəmə əlavə edirik. Yetmiş səkkiz vur on bir, səkkiz yüz əlli səkkiz edir.'},
    {t:'5 ilə bitən ədədin kvadratı',l:['65² = ?','6 · 7 = 42','sonuna 25 yazırıq','65² = 4225'],say:'Beşlə bitən ədədin kvadratı üçün onluq rəqəmini özündən bir vahid böyük ədədə vururuq və sonuna iyirmi beş yazırıq. Altmış beşin kvadratı dörd min iki yüz iyirmi beşdir.'},
    {t:'Yoxlayaq',l:['35² = 1225','85² = 7225','105² = 11025'],say:'Bir neçə nümunə: otuz beşin kvadratı min iki yüz iyirmi beş, səksən beşin kvadratı yeddi min iki yüz iyirmi beşdir. İndi özünüz yoxlayın!'}]},
   {id:'m4',name:W('Pifaqor teoremi','Pythagoras','Теорема Пифагора'),lang:'az',tasks:[['M_pyth',1]],slides:[
    {t:'Düzbucaqlı üçbucaq',l:['Katetlər: a və b','Hipotenuz: c'],vis:{type:'tri',a:'a',b:'b',c:'c'},say:'Düzbucaqlı üçbucağın düz bucağa bitişik tərəfləri katet, düz bucağın qarşısındakı tərəfi isə hipotenuz adlanır.'},
    {t:'Pifaqor teoremi',l:['a² + b² = c²'],vis:{type:'tri',a:'a',b:'b',c:'c'},say:'Pifaqor teoremi deyir: katetlərin kvadratları cəmi hipotenuzun kvadratına bərabərdir.'},
    {t:'Nümunə',l:['a = 3,  b = 4','9 + 16 = 25','c = 5'],vis:{type:'tri',a:'3',b:'4',c:'5'},say:'Katetlər üç və dörddürsə, kvadratları doqquz və on altıdır. Cəmi iyirmi beşdir, deməli hipotenuz beşdir.'},
    {t:'Pifaqor üçlükləri',l:['3, 4, 5','5, 12, 13','8, 15, 17','7, 24, 25'],say:'Bu üçlükləri yadda saxlamaq olimpiadalarda çox vaxt qazandırır. Onların misilləri də işləyir, məsələn altı, səkkiz, on.'},
    {t:'Katet tapmaq',l:['c = 13,  a = 5','b² = 169 − 25 = 144','b = 12'],vis:{type:'tri',a:'5',b:'b',c:'13'},say:'Hipotenuz və bir katet verilibsə, hipotenuzun kvadratından katetin kvadratını çıxırıq. On üç və beş verilibsə, digər katet on ikidir.'}]}
  ]},
 {id:'eng',name:W('İngilis dili','English','Английский язык'),sign:'ENGLISH',col:'#C2412C',acc:'#FFFFFF',pos:[92,0],face:-Math.PI/2,
  teacher:{name:'Mr Murad',sex:'m',voice:'en',hair:'#1C130E',top:'#FFFFFF',jacket:'#20304F'},
  rooms:[
   {id:'e1',name:W('To be','To be','To be'),lang:'en',tasks:[['E_be',1]],slides:[
    {t:'Hello!',l:['Hello! I am Mr Murad.','Nice to meet you!'],say:'Hello, everyone! I am Mr Murad, your English teacher. Today we will learn the verb to be.'},
    {t:'am, is, are',l:['I am','he, she, it is','we, you, they are'],say:'We use am with I. We use is with he, she and it. And we use are with we, you and they.'},
    {t:'Examples',l:['I am a student.','She is my sister.','They are at school.'],say:'Listen. I am a student. She is my sister. They are at school.'},
    {t:'Questions',l:['Are you happy?  Yes, I am.','Is he ten?  No, he isn’t.'],say:'To make a question, we put the verb first. Are you happy? Yes, I am. Is he ten? No, he isn’t.'},
    {t:'Short forms',l:['I am = I’m','he is = he’s','they are = they’re'],say:'In everyday English we often use short forms: I’m, he’s, they’re. Now it is your turn!'}]},
   {id:'e2',name:W('Present Continuous','Present Continuous','Present Continuous'),lang:'en',tasks:[['E_ing',1]],slides:[
    {t:'What are you doing now?',l:['am, is, are  +  verb + ing'],say:'We use the present continuous for actions happening right now. We need am, is or are, and a verb with i n g.'},
    {t:'Examples',l:['I am reading.','She is swimming.','They are playing football.'],say:'I am reading. She is swimming. They are playing football.'},
    {t:'Spelling',l:['run: running','write: writing','play: playing'],say:'Be careful with spelling. Short verbs like run double the last letter. Verbs ending in e, like write, lose the e.'},
    {t:'Now or every day?',l:['Now: I am reading.','Every day: I read.'],say:'Do not mix them up. Now, I am reading. Every day, I read. Let’s practise!'}]},
   {id:'e3',name:W('Past Simple','Past Simple','Past Simple'),lang:'en',tasks:[['E_past',1],['E_past',2]],slides:[
    {t:'Yesterday',l:['play: played','watch: watched','jump: jumped'],say:'We use the past simple for finished actions. Most verbs simply add e d. Play, played. Watch, watched.'},
    {t:'Irregular verbs',l:['go: went','see: saw','eat: ate','take: took'],say:'Some verbs are irregular, so we learn them by heart. Go, went. See, saw. Eat, ate.'},
    {t:'Negatives',l:['I didn’t go.','She didn’t play.'],say:'For negatives we use didn’t and the base verb. I didn’t go. She didn’t play.'},
    {t:'Questions',l:['Did you go to the park?','Yes, I did.'],say:'For questions we start with did. Did you go to the park? Yes, I did. Your turn!'}]},
   {id:'e4',name:W('Comparatives','Comparatives','Comparatives'),lang:'en',tasks:[['E_comp',1],['E_comp',3]],slides:[
    {t:'Bigger and smaller',l:['big: bigger','small: smaller','tall: taller'],say:'To compare two things, short adjectives add e r. An elephant is bigger than a cat.'},
    {t:'Long adjectives',l:['beautiful: more beautiful','interesting: more interesting'],say:'Long adjectives use more. This flower is more beautiful than that one.'},
    {t:'Irregular',l:['good, better, best','bad, worse, worst'],say:'Some adjectives are irregular. Good, better, best. Bad, worse, worst.'},
    {t:'The best!',l:['the biggest','the most beautiful'],say:'To say number one, we use the and e s t, or the most. The whale is the biggest animal in the sea. Let’s practise!'}]}
  ]},
 {id:'ai',name:W('Süni intellekt və robotika','AI and robotics','ИИ и робототехника'),col:'#127A4F',acc:'#C6F26B',pos:[0,92],face:Math.PI,
  teacher:{name:'Orxan müəllim',sex:'m',voice:'az',hair:'#15100C',top:'#DDF1EF',jacket:'#127A4F'},
  rooms:[
   {id:'a1',name:W('Robot nədir?','What is a robot?','Что такое робот?'),lang:'az',tasks:[['A_quiz',1,0,5],['A_quiz',1,9,10],['A_quiz',1,12,14]],slides:[
    {t:'Robot nədir?',l:['Hiss edir: sensorlar','Düşünür: mikrokontroller','Hərəkət edir: mühərriklər'],vis:{type:'robot'},say:'Salam! Mən Orxan müəlliməm. Hər robotun üç əsas hissəsi var: hiss edən sensorlar, düşünən beyin və hərəkət edən mühərriklər.'},
    {t:'Sensorlar',l:['Ultrasəs: məsafəni ölçür','Fotorezistor: işığı hiss edir','Temperatur sensoru'],say:'Sensorlar robotun gözü və qulağıdır. Ultrasəs sensoru əşyaya qədər məsafəni, fotorezistor isə işığı ölçür.'},
    {t:'Beyin: Arduino',l:['Proqramı biz yazırıq','Arduino sensoru oxuyur','və qərar verir'],say:'Robotun beyni mikrokontrollerdir, məsələn Arduino. O, sensordan gələn məlumatı oxuyur və yazdığımız proqrama görə qərar verir.'},
    {t:'Mühərriklər',l:['Adi mühərrik: təkəri fırladır','Servo: verilən bucağa dönür'],say:'Mühərriklər robotu hərəkətə gətirir. Adi mühərrik təkəri fırladır, servomotor isə dəqiq bucağa dönür.'},
    {t:'Təhlükəsizlik',l:['Naqilləri birləşdirəndə enerjini ayır','Lehimi yalnız böyüklərlə et'],say:'Ən vacib qayda: naqilləri birləşdirəndə enerjini ayırın və lehim işlərini mütləq böyüklərin yanında edin.'}]},
   {id:'a2',name:W('İkilik kod','Binary code','Двоичный код'),lang:'az',tasks:[['A_bin',1],['A_bin',2]],slides:[
    {t:'Kompüter necə sayır?',l:['Yalnız 0 və 1','0: cərəyan yoxdur','1: cərəyan var'],say:'Kompüter yalnız iki rəqəm tanıyır: sıfır və bir. Sıfır cərəyan yoxdur, bir isə cərəyan var deməkdir.'},
    {t:'Mərtəbələr',l:['Hər mərtəbə əvvəlkinin iki misli'],vis:{type:'bits',bits:'1011'},say:'İkilik sistemdə hər mərtəbə əvvəlkindən iki dəfə böyükdür: bir, iki, dörd, səkkiz.'},
    {t:'Oxuyaq',l:['1011₂ = 8 + 2 + 1 = 11'],vis:{type:'bits',bits:'1011'},say:'Bir, sıfır, bir, bir yazılışında səkkiz, iki və bir var. Onları toplayanda on bir alınır.'},
    {t:'Yazaq',l:['13 = 8 + 4 + 1','13 = 1101₂'],vis:{type:'bits',bits:'1101'},say:'On üçü ikilik sistemdə yazmaq üçün onu səkkiz, dörd və birin cəmi kimi göstəririk. Nəticə: bir, bir, sıfır, bir.'},
    {t:'Robot da belə danışır',l:['LED: 1 yanır, 0 sönür'],say:'Robotun bütün əmrləri sıfır və birlərdən ibarətdir. İndi özünüz sınayın!'}]},
   {id:'a3',name:W('Elektrik dövrəsi','Circuits','Электрическая цепь'),lang:'az',tasks:[['A_ohm',1],['A_series',1]],slides:[
    {t:'Dövrə',l:['Batareya, naqil, rezistor, LED','Dövrə qapalı olmalıdır'],vis:{type:'circuit'},say:'Elektrik dövrəsində cərəyan batareyadan çıxır, naqildən keçir və yenidən batareyaya qayıdır. Dövrə qapalı olmasa, LED yanmaz.'},
    {t:'Üç kəmiyyət',l:['U: gərginlik, volt (V)','I: cərəyan, amper (A)','R: müqavimət, om (Ω)'],say:'Gərginlik voltla, cərəyan amperlə, müqavimət isə omla ölçülür.'},
    {t:'Om qanunu',l:['U = I · R','R = \\f{U}{I}'],say:'Om qanunu deyir: gərginlik cərəyanla müqavimətin hasilinə bərabərdir. Buradan müqavimət gərginliyin cərəyana nisbətidir.'},
    {t:'LED üçün rezistor',l:['Batareya 5 V, LED 2 V, 20 mA','R = \\f{5 − 2}{0,02} = 150 Ω'],vis:{type:'circuit'},say:'LED-i rezistorsuz batareyaya qoşmaq olmaz, yanar. Beş voltluq batareya və iki voltluq LED üçün yüz əlli omluq rezistor lazımdır.'},
    {t:'Ardıcıl batareyalar',l:['1,5 V + 1,5 V + 1,5 V = 4,5 V'],say:'Batareyaları ardıcıl qoşanda gərginliklər toplanır. Üç ədəd bir yarım voltluq batareya dörd yarım volt verir.'}]},
   {id:'a4',name:W('Sİ necə öyrənir','How AI learns','Как учится ИИ'),lang:'az',tasks:[['A_quiz',1,5,9],['A_quiz',1,11,12]],slides:[
    {t:'Süni intellekt',l:['Nümunələrdən öyrənir'],say:'Süni intellekt qaydaları əzbərləmir, çoxlu nümunəyə baxaraq qanunauyğunluq tapır.'},
    {t:'Təlim verilənləri',l:['1000 pişik şəkli','1000 it şəkli'],say:'Məsələn, modelə min pişik və min it şəkli göstəririk. Bu şəkillər təlim verilənləri adlanır.'},
    {t:'Təsnifat',l:['Yeni şəkil: pişikdir, yoxsa it?'],say:'Model öyrəndikdən sonra yeni şəklə baxıb onun pişik, yoxsa it olduğunu deyir. Buna təsnifat deyilir.'},
    {t:'Səhvlər',l:['Nümunə azdırsa, model yanılır','Cavabları həmişə yoxla'],say:'Əgər nümunələr az və ya birtərəflidirsə, model səhv edir. Ona görə süni intellektin cavablarını həmişə yoxlamaq lazımdır.'},
    {t:'Görən robot',l:['Kamera + model = görən robot'],vis:{type:'robot'},say:'Kameranı və süni intellekt modelini robota qoşsaq, robot ətrafındakı əşyaları tanıya bilər. Gələcəyin mühəndisləri məhz bunu edir!'}]}
  ]}
];
window.GC_CITY={BUILDINGS,W};
})();
