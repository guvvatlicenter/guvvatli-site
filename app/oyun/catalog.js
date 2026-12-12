/* Açar yolu · kitablar, yollar, dayanacaqlar */
(function(){
const W=(az,en,ru)=>({az,en,ru});
const S=(name,topic,gen,o={})=>Object.assign({n:typeof name==='string'?W(name,name,name):name,t:topic,gen},o);
const T={
 add:W('Toplama','Addition','Сложение'), sub:W('Çıxma','Subtraction','Вычитание'), cnt:W('Saymaq','Counting','Счёт'), miss:W('Boş xana','Missing number','Пропущенное число'),
 seq:W('Ardıcıllıq','Patterns','Закономерности'), shape:W('Fiqurlar','Shapes','Фигуры'), clock:W('Saat','Clock','Часы'), olymp:W('Olimpiada tapmacası','Olympiad puzzle','Олимпиадная задача'),
 even:W('Cüt və tək','Odd and even','Чётные и нечётные'), place:W('Mərtəbə vahidləri','Place value','Разряды'), mul:W('Vurma','Multiplication','Умножение'), div:W('Bölmə','Division','Деление'),
 frac:W('Kəsrlər','Fractions','Дроби'), units:W('Ölçü vahidləri','Units','Единицы измерения'), perim:W('Perimetr','Perimeter','Периметр'), area:W('Sahə','Area','Площадь'), word:W('Məsələlər','Word problems','Задачи'),
 divr:W('Qalıqlı bölmə','Division with remainder','Деление с остатком'), big:W('Çoxrəqəmli ədədlər','Large numbers','Многозначные числа'), logic:W('Məntiq','Logic','Логика'), final:W('Böyük sınaq','Final challenge','Большое испытание')
};
const HERO_IMG={guce:'img/guce.webp',qirat:'img/qirat.webp',durat:'img/durat.webp'};

/* 5-9-cu siniflərin yolları: koordinatlar kitabların üz qabığındakı xəritədən götürülüb (1600 × 2190 üz qabığı) */
const B=[];
B.push({id:'g1',ser:'p',num:'1',kind:'path',col:'#FFD447',ink:'#10161A',cover:'g1tb_0.jpg',sub:W('Məktəb proqramı və olimpiada hazırlığı bir kitabda','School programme and olympiad prep in one book','Школьная программа и олимпиадная подготовка в одной книге'),
 stops:[S(T.cnt,T.cnt,[['P_count',1]]),S(T.add,T.add,[['P_add',1]]),S(T.sub,T.sub,[['P_sub',1]]),S(T.miss,T.miss,[['P_miss',1]]),S(T.seq,T.seq,[['P_seq',1]]),S(T.shape,T.shape,[['P_shape',1]]),S(T.clock,T.clock,[['P_clock',1]]),S(T.final,T.olymp,[['P_add',1],['P_sub',1],['P_word',1],['P_queue',1],['P_seq',1]],{boss:1})]});
B.push({id:'g2',ser:'p',num:'2',kind:'path',col:'#8ECDF6',ink:'#10161A',cover:'g2tb_0.jpg',sub:W('Qıratın izi ilə','On Qırat’s trail','По следам Гырата'),
 stops:[S(T.add,T.add,[['P_add',2]]),S(T.sub,T.sub,[['P_sub',2]]),S(T.even,T.even,[['P_even',1]]),S(T.place,T.place,[['P_place',1]]),S(T.mul,T.mul,[['P_mul',1]]),S(T.div,T.div,[['P_div',1]]),S(T.clock,T.clock,[['P_clock',2]]),S(T.final,T.olymp,[['P_word',2],['P_miss',2],['P_queue',1],['P_mul',1],['P_seq',2]],{boss:1})]});
B.push({id:'g3',ser:'p',num:'3',kind:'path',col:'#FF9C85',ink:'#10161A',cover:'g3tb_0.jpg',sub:W('Böyük İpək Yolu ilə','Along the Great Silk Road','По Великому шёлковому пути'),
 stops:[S(T.mul,T.mul,[['P_mul',2]]),S(T.div,T.div,[['P_div',2]]),S(T.frac,T.frac,[['P_frac',1]]),S(T.units,T.units,[['P_units',1]]),S(T.perim,T.perim,[['P_perim',1]]),S(T.area,T.area,[['P_area',1]]),S(T.word,T.word,[['P_word',3]]),S(T.final,T.olymp,[['P_legs',1],['P_queue',1],['P_seq',3],['P_word',3]],{boss:1})]});
B.push({id:'g4',ser:'p',num:'4',kind:'path',col:'#B8A0EA',ink:'#10161A',cover:'g4tb_0.jpg',sub:W('Evə dönüş: ibtidai sinfin son kitabı','The way home: the last primary book','Возвращение домой: последняя книга начальной школы'),
 stops:[S(T.big,T.big,[['P_add',3],['P_sub',3],['P_place',3]]),S(T.mul,T.mul,[['P_mul',3]]),S(T.divr,T.divr,[['P_divr',1]]),S(T.frac,T.frac,[['P_frac',3]]),S(T.clock,T.clock,[['P_clock',3]]),S(T.area,W('Perimetr və sahə','Perimeter and area','Периметр и площадь'),[['P_perim',1],['P_area',3]]),S(T.logic,T.logic,[['P_legs',1],['P_queue',1]]),S(T.final,T.olymp,[['P_legs',1],['P_divr',1],['P_frac',3],['P_seq',3],['P_area',3]],{boss:1})]});

const city=(az,en,ru)=>W(az,en||az,ru||az);
B.push({id:'g5',ser:'m',num:'5',kind:'route',col:'#C2412C',ink:'#fff',cover:'g5tb_0.jpg',road:W('Şərq yolu','The Eastern Road','Восточный путь'),sub:W('Lütfi Zadə olimpiadası üçün, Çin, Hindistan və Sinqapur üsulları ilə','For the Lütfi Zadə olympiad, with Chinese, Indian and Singapore methods','Для олимпиады Лютфи Заде, с китайскими, индийскими и сингапурскими методами'),
 from:W('Kaşqardan Pekinə','From Kashgar to Beijing','Из Кашгара в Пекин'),
 stops:[
  S(city('Kaşqar','Kashgar','Кашгар'),W('Əməllərin ardıcıllığı','Order of operations','Порядок действий'),[['M_order',1]],{p:[157,1386],lb:[-0.5,-1]}),
  S(city('Taklamakan','Taklamakan','Такла-Макан'),W('Bölünmə əlamətləri','Divisibility rules','Признаки делимости'),[['M_div39',1]],{p:[364,1438],lb:[0,1]}),
  S(city('Turfan','Turpan','Турфан'),W('ƏBOB və ƏKOB','GCD and LCM','НОД и НОК'),[['M_gcd',1],['M_lcm',1]],{p:[571,1246],lb:[0,-1]}),
  S(city('Nefrit darvazası','Jade Gate','Нефритовые ворота'),W('Adi kəsrlər','Fractions','Обыкновенные дроби'),[['M_fracadd',1],['M_fraccmp',1]],{p:[716,1350],lb:[-1,0.6]}),
  S(city('Mogao','Mogao','Могао'),W('Onluq kəsrlər','Decimals','Десятичные дроби'),[['M_dec',1]],{p:[747,1362],lb:[0.6,1]}),
  S(city('Ceyuquan','Jiayuguan','Цзяюйгуань'),W('Faiz','Percent','Проценты'),[['M_pct',1]],{p:[853,1372],lb:[0.4,-1]}),
  S(city('Lançjou','Lanzhou','Ланьчжоу'),W('Tənliklər','Equations','Уравнения'),[['M_eq1',1]],{p:[1028,1523],lb:[-1,0.3]}),
  S(city('Sian','Xi’an','Сиань'),W('Bucaqlar','Angles','Углы'),[['M_angle',1]],{p:[1188,1594],lb:[-0.6,1]}),
  S(city('Şaolin','Shaolin','Шаолинь'),W('Çin üsulu: cəmlər','Chinese method: sums','Китайский метод: суммы'),[['M_gauss',1],['M_lastdig',1]],{p:[1313,1584],lb:[0.1,1]}),
  S(city('Qüfu','Qufu','Цюйфу'),W('Məntiq məsələləri','Logic problems','Логические задачи'),[['M_pages',1],['M_digitsum',1],['M_cube',1]],{p:[1440,1540],lb:[1,0.2]}),
  S(city('Pekin','Beijing','Пекин'),W('Lütfi Zadə sınağı','Lütfi Zadə challenge','Испытание Лютфи Заде'),[['M_div39',1],['M_gcd',2],['M_fracadd',2],['M_pct',2],['M_cube',1],['M_digitsum',1],['M_lastdig',1],['M_pages',1]],{p:[1421,1367],lb:[-0.4,-1],boss:1})]});
B.push({id:'g6',ser:'m',num:'6',kind:'route',col:'#C4690C',ink:'#fff',cover:'g6tb_0.jpg',road:W('Cənub yolu','The Southern Road','Южный путь'),sub:W('RFM üçün, Hindistan, Çin və Sinqapur üsulları ilə','For RFM, with Indian, Chinese and Singapore methods','Для РФМ, с индийскими, китайскими и сингапурскими методами'),
 from:W('Taksiladan Kumbakonama','From Taxila to Kumbakonam','Из Таксилы в Кумбаконам'),
 stops:[
  S(city('Taksila','Taxila','Таксила'),W('Mənfi ədədlər','Negative numbers','Отрицательные числа'),[['M_neg',1]],{p:[544,936],lb:[-0.4,-1]}),
  S(city('Dehli','Delhi','Дели'),W('Nisbət','Ratio','Отношение'),[['M_ratio',1]],{p:[689,1121],lb:[1,-0.3]}),
  S(city('Caypur','Jaipur','Джайпур'),W('Tənasüb','Proportion','Пропорция'),[['M_prop',1]],{p:[644,1182],lb:[-1,0]}),
  S(city('Ağra','Agra','Агра'),W('Faizin dəyişməsi','Percent change','Изменение в процентах'),[['M_pctchg',1],['M_pct',2]],{p:[719,1174],lb:[1,0.4]}),
  S(city('Ucceyn','Ujjain','Удджайн'),W('Tənliklər','Equations','Уравнения'),[['M_eq2',1]],{p:[641,1317],lb:[-1,0.2]}),
  S(city('Varanasi','Varanasi','Варанаси'),W('Hind üsulu: 11-ə vurma','Indian trick: times 11','Индийский приём: умножение на 11'),[['M_vedic11',1]],{p:[883,1239],lb:[-0.2,-1]}),
  S(city('Nalanda','Nalanda','Наланда'),W('5 ilə bitən ədədin kvadratı','Squaring numbers ending in 5','Квадрат числа, оканчивающегося на 5'),[['M_sq5',1]],{p:[965,1246],lb:[0.6,-1]}),
  S(city('Kəlküttə','Kolkata','Калькутта'),W('Nikhilam üsulu','Nikhilam method','Метод Никхилам'),[['M_nik',1]],{p:[1063,1339],lb:[1,0]}),
  S(city('Konark','Konark','Конарак'),W('Çevrə və dairə','Circle','Окружность и круг'),[['M_circle',1]],{p:[988,1436],lb:[1,0.1]}),
  S(city('Hampi','Hampi','Хампи'),W('Hərəkət məsələləri','Motion problems','Задачи на движение'),[['M_motion',1]],{p:[665,1599],lb:[-1,0]}),
  S(city('Kerala','Kerala','Керала'),W('Qarışıq ədədlər','Mixed numbers','Смешанные числа'),[['M_mixed',1]],{p:[656,1779],lb:[-1,0.6]}),
  S(city('Kumbakonam','Kumbakonam','Кумбаконам'),W('RFM sınağı','RFM challenge','Испытание РФМ'),[['M_neg',1],['M_ratio',1],['M_pctchg',1],['M_eq2',1],['M_vedic11',1],['M_nik',1],['M_motion',1],['M_circle',1]],{p:[764,1756],lb:[1,0.2],boss:1})]});
B.push({id:'g7',ser:'m',num:'7',kind:'route',col:'#117C86',ink:'#fff',cover:'g7tb_0.jpg',road:W('Şərq dənizi yolu','The Eastern Sea Road','Путь Восточного моря'),sub:W('RFM üçün, Sinqapur, Yaponiya, Koreya və Vyetnam üsulları ilə','For RFM, with Singapore, Japanese, Korean and Vietnamese methods','Для РФМ, с методами Сингапура, Японии, Кореи и Вьетнама'),
 from:W('Sinqapurdan Tokioya','From Singapore to Tokyo','Из Сингапура в Токио'),
 stops:[
  S(city('Sinqapur','Singapore','Сингапур'),W('Model üsulu','Bar model','Метод модели'),[['M_bar',1]],{p:[399,1831],lb:[1,0.3]}),
  S(city('Malakka','Malacca','Малакка'),W('Yaş məsələləri','Age problems','Задачи на возраст'),[['M_age',1]],{p:[360,1808],lb:[-1,0]}),
  S(city('Hue','Hue','Хюэ'),W('Qüvvət','Powers','Степени'),[['M_pow',1]],{p:[485,1455],lb:[-1,0]}),
  S(city('Hanoy','Hanoi','Ханой'),W('Qısa vurma düsturları','Special products','Формулы сокращённого умножения'),[['M_sqid',1]],{p:[445,1341],lb:[-1,-0.4]}),
  S(city('Halonq','Ha Long','Халонг'),W('İfadələrin açılışı','Expanding brackets','Раскрытие скобок'),[['M_expand',1]],{p:[473,1344],lb:[1,0.6]}),
  S(city('Makao','Macau','Макао'),W('Ədədi orta','Mean','Среднее арифметическое'),[['M_mean',1]],{p:[624,1313],lb:[0.8,0.8]}),
  S(city('Şanxay','Shanghai','Шанхай'),W('Xətti funksiya','Linear function','Линейная функция'),[['M_lin',1]],{p:[809,1089],lb:[1,0]}),
  S(city('Seul','Seoul','Сеул'),W('Tənliklər sistemi','Systems of equations','Системы уравнений'),[['M_sys',1]],{p:[939,933],lb:[-0.2,-1]}),
  S(city('Kyonju','Gyeongju','Кёнджу'),W('Üçbucağın bucaqları','Angles of a triangle','Углы треугольника'),[['M_triang',1]],{p:[989,973],lb:[0.35,1]}),
  S(city('Osaka','Osaka','Осака'),W('Paralel düz xətlər','Parallel lines','Параллельные прямые'),[['M_par',1]],{p:[1133,1005],lb:[0.5,1]}),
  S(city('Kioto','Kyoto','Киото'),W('Faiz məsələləri','Percent problems','Задачи на проценты'),[['M_pctchg',1],['M_pct',2]],{p:[1149,992],lb:[-0.3,-1]}),
  S(city('Tokio','Tokyo','Токио'),W('RFM sınağı','RFM challenge','Испытание РФМ'),[['M_bar',1],['M_age',1],['M_pow',1],['M_sqid',1],['M_lin',1],['M_sys',1],['M_triang',1],['M_mean',1]],{p:[1235,977],lb:[1,0.2],boss:1})]});
B.push({id:'g8',ser:'m',num:'8',kind:'route',col:'#3B4A9D',ink:'#fff',cover:'g8tb_0.jpg',road:W('Qərb yolu','The Western Road','Западный путь'),sub:W('RFO üçün, Şərq və Avropa riyaziyyat məktəblərinin üsulları ilə','For RFO, with methods of Eastern and European schools','Для РФО, с методами восточных и европейских школ'),
 from:W('Bağdaddan Bakıya','From Baghdad to Baku','Из Багдада в Баку'),
 stops:[
  S(city('Bağdad','Baghdad','Багдад'),W('Kvadrat köklər','Square roots','Квадратные корни'),[['M_sqrt',1]],{p:[1119,1495],lb:[0,1]}),
  S(city('Diyarbəkir','Diyarbakır','Диярбакыр'),W('Vuruqlara ayırma','Factorisation','Разложение на множители'),[['M_fact',1]],{p:[1027,1355],lb:[0,-1]}),
  S(city('Hərran','Harran','Харран'),W('Kvadrat tənlik','Quadratic equation','Квадратное уравнение'),[['M_quad',1]],{p:[1000,1387],lb:[-1,0.3]}),
  S(city('İstanbul','Istanbul','Стамбул'),W('Viyet teoremi','Vieta’s formulas','Теорема Виета'),[['M_vieta',1]],{p:[776,1262],lb:[-1,0.1]}),
  S(city('Budapeşt','Budapest','Будапешт'),W('Bərabərsizliklər','Inequalities','Неравенства'),[['M_ineq',1]],{p:[555,1065],lb:[-0.4,1]}),
  S(city('Vyana','Vienna','Вена'),W('Modul','Absolute value','Модуль'),[['M_abs',1]],{p:[495,1044],lb:[-1,0.3]}),
  S(city('Göttingen','Göttingen','Гёттинген'),W('Pifaqor teoremi','Pythagoras','Теорема Пифагора'),[['M_pyth',1]],{p:[351,942],lb:[0,-1]}),
  S(city('Lvov','Lviv','Львов'),W('Oxşarlıq','Similarity','Подобие'),[['M_sim',1]],{p:[665,994],lb:[0.4,-1]}),
  S(city('Braşov','Brașov','Брашов'),W('Qalıqlar','Remainders','Остатки'),[['M_mod',1]],{p:[700,1122],lb:[0.7,-1]}),
  S(city('Tiflis','Tbilisi','Тбилиси'),W('Kombinatorika','Combinatorics','Комбинаторика'),[['M_count',1]],{p:[1129,1238],lb:[0.2,-1]}),
  S(city('Naxçıvan','Nakhchivan','Нахичевань'),W('Bölənlər','Divisors','Делители'),[['M_divcount',1],['M_gcd',3]],{p:[1143,1316],lb:[1,0.7]}),
  S(city('Bakı','Baku','Баку'),W('RFO sınağı','RFO challenge','Испытание РФО'),[['M_sqrt',1],['M_fact',1],['M_vieta',1],['M_ineq',1],['M_pyth',1],['M_sim',1],['M_mod',1],['M_count',2]],{p:[1241,1280],lb:[1,0.1],boss:1})]});
B.push({id:'g9',ser:'m',num:'9',kind:'route',col:'#7A2E5C',ink:'#fff',cover:'g9tb_0.jpg',road:W('Şimal yolu','The Northern Road','Северный путь'),sub:W('RFO üçün, Aralıq dənizindən Volqaya qədər riyaziyyat məktəblərinin üsulları ilə','For RFO, with methods of schools from the Mediterranean to the Volga','Для РФО, с методами школ от Средиземноморья до Волги'),
 from:W('İsgəndəriyyədən Kazana','From Alexandria to Kazan','Из Александрии в Казань'),
 stops:[
  S(city('İsgəndəriyyə','Alexandria','Александрия'),W('Çevrə və bucaqlar','Circles and angles','Окружность и углы'),[['M_circ',1]],{p:[887,1659],lb:[0,1]}),
  S(city('Rodos','Rhodes','Родос'),W('Ədədi silsilə','Arithmetic progression','Арифметическая прогрессия'),[['M_ap',1]],{p:[857,1524],lb:[1,0]}),
  S(city('Sirakuza','Syracuse','Сиракузы'),W('Həndəsi silsilə','Geometric progression','Геометрическая прогрессия'),[['M_gp',1]],{p:[624,1510],lb:[-1,0.2]}),
  S(city('Piza','Pisa','Пиза'),W('Kvadrat funksiya','Quadratic function','Квадратичная функция'),[['M_vertex',1]],{p:[537,1340],lb:[-1,0.3]}),
  S(city('Boloniya','Bologna','Болонья'),W('Tənliklər sistemi','Systems of equations','Системы уравнений'),[['M_sysnl',1]],{p:[555,1321],lb:[1,-0.1]}),
  S(city('Bazel','Basel','Базель'),W('Triqonometriya','Trigonometry','Тригонометрия'),[['M_trig',1]],{p:[488,1241],lb:[1,0]}),
  S(city('Paris','Paris','Париж'),W('Ehtimal','Probability','Вероятность'),[['M_prob',1]],{p:[392,1209],lb:[-1,0]}),
  S(city('Kembric','Cambridge','Кембридж'),W('Birləşmələr','Combinations','Сочетания'),[['M_ncr',1]],{p:[352,1121],lb:[-1,0.3]}),
  S(city('Leyden','Leiden','Лейден'),W('Bölənlərin sayı','Number of divisors','Число делителей'),[['M_divcount',1]],{p:[431,1122],lb:[1,0.5]}),
  S(city('Sankt Peterburq','Saint Petersburg','Санкт-Петербург'),W('Ferma teoremi','Fermat’s theorem','Теорема Ферма'),[['M_fermat',1]],{p:[893,925],lb:[0,-1]}),
  S(city('Moskva','Moscow','Москва'),W('Orta qiymətlər bərabərsizliyi','AM–GM inequality','Неравенство о средних'),[['M_amgm',1]],{p:[1024,1032],lb:[0,1]}),
  S(city('Kazan','Kazan','Казань'),W('RFO sınağı','RFO challenge','Испытание РФО'),[['M_circ',1],['M_ap',1],['M_vertex',1],['M_sysnl',1],['M_trig',1],['M_prob',1],['M_ncr',1],['M_fermat',1],['M_amgm',1]],{p:[1231,1030],lb:[0.5,-1],boss:1})]});

B.push({id:'g10',ser:'h',num:'10',kind:'path',col:'#08303A',ink:'#fff',cover:'g10tb_0.jpg',sub:W('Məktəb proqramı və olimpiada riyaziyyatı','School programme and olympiad mathematics','Школьная программа и олимпиадная математика'),
 stops:[
  S(W('Triqonometriya','Trigonometry','Тригонометрия'),W('Xüsusi bucaqlar','Special angles','Особые углы'),[['M_trig',1]]),
  S(W('Triqonometrik eyniliklər','Identities','Тождества'),W('sin, cos, tg','sin, cos, tan','sin, cos, tg'),[['M_trigid',1]]),
  S(W('Çoxhədlilər','Polynomials','Многочлены'),W('Bezu teoremi','Remainder theorem','Теорема Безу'),[['M_bezout',1]]),
  S(W('Viyet, dərin qat','Vieta, deeper','Виет, глубже'),W('Simmetrik ifadələr','Symmetric expressions','Симметрические выражения'),[['M_vieta2',1],['M_vieta',1]]),
  S(W('Bərabərsizliklər','Inequalities','Неравенства'),W('Orta qiymətlər','AM–GM','Неравенство о средних'),[['M_amgm',1]]),
  S(W('Evklid','Euclid','Евклид'),W('ƏBOB','GCD','НОД'),[['M_gcdbig',1]]),
  S(W('Son iki rəqəm','Last two digits','Последние две цифры'),W('Modul 100','Modulo 100','По модулю 100'),[['M_last2',1]]),
  S(W('Bölənlər','Divisors','Делители'),W('Say və cəm','Count and sum','Число и сумма'),[['M_divsum',1],['M_divcount',1]]),
  S(W('Daxiletmə və xaricetmə','Inclusion–exclusion','Включения и исключения'),W('Saymaq','Counting','Подсчёт'),[['M_incl',1]]),
  S(W('Ulduz və çubuq','Stars and bars','Шары и перегородки'),W('Tənliyin həlləri','Counting solutions','Число решений'),[['M_stars',1]]),
  S(W('Heron düsturu','Heron’s formula','Формула Герона'),W('Üçbucağın sahəsi','Triangle area','Площадь треугольника'),[['M_heron',1]]),
  S(W('Nöqtənin dərəcəsi','Power of a point','Степень точки'),W('Vətərlər','Chords','Хорды'),[['M_power',1]]),
  S(W('Rekurrent ardıcıllıq','Recurrences','Рекуррентные последовательности'),W('Fibonaççi tipli','Fibonacci type','Типа Фибоначчи'),[['M_rec',1]]),
  S(W('Zirvə sınağı','Summit challenge','Испытание вершины'),W('RFO və IMO tipli','RFO and IMO style','В стиле РФО и IMO'),[['M_trigid',1],['M_bezout',1],['M_vieta2',1],['M_last2',1],['M_incl',1],['M_stars',1],['M_heron',1],['M_power',1],['M_rec',1]],{boss:1})]});
B.push({id:'g11',ser:'h',num:'11',kind:'path',col:'#3A0F16',ink:'#fff',cover:'g11tb_0.jpg',sub:W('Məktəb proqramı və olimpiada riyaziyyatı','School programme and olympiad mathematics','Школьная программа и олимпиадная математика'),
 stops:[
  S(W('Törəmə','Derivative','Производная'),W('Qiymət nöqtədə','Value at a point','Значение в точке'),[['M_deriv',1]]),
  S(W('Toxunan','Tangent','Касательная'),W('Bucaq əmsalı','Slope','Угловой коэффициент'),[['M_tangent',1]]),
  S(W('Ekstremum','Extrema','Экстремумы'),W('Maksimum','Maximum','Максимум'),[['M_extr',1]]),
  S(W('İnteqral','Integral','Интеграл'),W('Müəyyən inteqral','Definite integral','Определённый интеграл'),[['M_integ',1]]),
  S(W('Üstlü tənliklər','Exponential equations','Показательные уравнения'),W('Qüvvətlər','Powers','Степени'),[['M_expeq',1]]),
  S(W('Loqarifm','Logarithms','Логарифмы'),W('Xassələr','Properties','Свойства'),[['M_log',1]]),
  S(W('Nyuton binomu','Binomial theorem','Бином Ньютона'),W('Əmsallar','Coefficients','Коэффициенты'),[['M_binom',1]]),
  S(W('Ehtimal','Probability','Вероятность'),W('İki kürə','Two balls','Два шара'),[['M_prob2',1]]),
  S(W('Faktorial','Factorials','Факториалы'),W('Sondakı sıfırlar','Trailing zeros','Нули в конце'),[['M_zeros',1]]),
  S(W('Çin qalıq teoremi','Chinese remainder theorem','Китайская теорема об остатках'),W('Qalıqlar sistemi','Systems of remainders','Системы остатков'),[['M_crt',1]]),
  S(W('Fırlanma cisimləri','Solids of revolution','Тела вращения'),W('Həcm','Volume','Объём'),[['M_solid',1]]),
  S(W('Zirvə sınağı','Summit challenge','Испытание вершины'),W('RFO və IMO tipli','RFO and IMO style','В стиле РФО и IMO'),[['M_deriv',1],['M_extr',1],['M_integ',1],['M_log',1],['M_binom',1],['M_prob2',1],['M_zeros',1],['M_crt',1],['M_solid',1]],{boss:1})]});

B.push({id:'dim',ser:'d',num:'Ü',kind:'path',col:'#0B5A3A',ink:'#fff',cover:null,dim:1,title:W('Ümumi Riyaziyyat','General Mathematics','Общая математика'),sub:W('Buraxılış və DİM imtahanlarına hazırlıq, A ilə E variantlı testlər','Preparation for final and DİM exams, A to E multiple choice','Подготовка к выпускным экзаменам и ГЭЦ, тесты с вариантами от A до E'),
 stops:[
  S(W('Faiz','Percent','Проценты'),W('Faiz və dəyişmə','Percent and change','Проценты и изменения'),[['M_pct',2],['M_pctchg',1]]),
  S(W('Kəsrlər','Fractions','Дроби'),W('Əməllər','Operations','Действия'),[['M_fracadd',2],['M_mixed',1]]),
  S(W('ƏBOB və ƏKOB','GCD and LCM','НОД и НОК'),W('Bölünmə','Divisibility','Делимость'),[['M_gcd',2],['M_lcm',2],['M_div39',1]]),
  S(W('Tənliklər','Equations','Уравнения'),W('Xətti və kvadrat','Linear and quadratic','Линейные и квадратные'),[['M_eq2',1],['M_quad',1]]),
  S(W('Bərabərsizliklər','Inequalities','Неравенства'),W('Həllər çoxluğu','Solution sets','Множество решений'),[['M_ineq',1],['M_abs',1]]),
  S(W('Funksiyalar','Functions','Функции'),W('Xətti və kvadrat funksiya','Linear and quadratic','Линейная и квадратичная'),[['M_lin',1],['M_vertex',1]]),
  S(W('Qüvvət və kök','Powers and roots','Степени и корни'),W('Sadələşdirmə','Simplifying','Упрощение'),[['M_pow',1],['M_sqrt',1]]),
  S(W('Silsilələr','Progressions','Прогрессии'),W('Ədədi və həndəsi','Arithmetic and geometric','Арифметическая и геометрическая'),[['M_ap',1],['M_gp',1]]),
  S(W('Loqarifm','Logarithms','Логарифмы'),W('Hesablama','Evaluation','Вычисления'),[['M_log',1],['M_expeq',1]]),
  S(W('Triqonometriya','Trigonometry','Тригонометрия'),W('Qiymətlər və eyniliklər','Values and identities','Значения и тождества'),[['M_trig',1],['M_trigid',1]]),
  S(W('Planimetriya','Plane geometry','Планиметрия'),W('Üçbucaq və çevrə','Triangles and circles','Треугольники и окружности'),[['M_pyth',1],['M_circ',1],['M_circle',1],['M_sim',1]]),
  S(W('Stereometriya','Solid geometry','Стереометрия'),W('Həcmlər','Volumes','Объёмы'),[['M_solid',1]]),
  S(W('Ehtimal və kombinatorika','Probability and counting','Вероятность и комбинаторика'),W('Seçmə və ehtimal','Choosing and chance','Выбор и вероятность'),[['M_prob',1],['M_ncr',1],['M_count',1]]),
  S(W('DİM sınağı','DİM mock exam','Пробный экзамен ГЭЦ'),W('Qapalı və kodlaşdırılan tapşırıqlar','Multiple choice and coded answers','Закрытые и кодируемые задания'),[['M_pct',2],['M_fracadd',2],['M_quad',1],['M_vertex',1],['M_ap',1],['M_log',1],['M_trig',1],['M_pyth',1],['M_solid',1],['M_prob',1],['M_ineq',1],['M_lcm',2]],{boss:1,code:1})]});

const KIDS=[
 {era:'Baku today',col:'#123A6B',stops:[['Boulevard','Colours',[['E_colour',1]]],['Old City','Numbers 1 to 10',[['E_num',1]]],['Zoo','Animals',[['E_pic',1,'animal'],['E_find',1,'animal']]],['Home','My family',[['E_pic',1,'family'],['E_find',1,'family']]],['School','School things',[['E_pic',1,'school'],['E_find',1,'school']]],['Market','Food',[['E_pic',1,'food'],['E_find',1,'food']]]]},
 {era:'Dinosaur land',col:'#1E5B3A',stops:[['Volcano','My body',[['E_pic',1,'body'],['E_find',1,'body']]],['Waterfall','Clothes',[['E_pic',1,'clothes'],['E_find',1,'clothes']]],['Big nest','My home',[['E_pic',1,'home'],['E_find',1,'home']]],['Fern forest','a or an',[['E_aan',1]]],['River','am, is, are',[['E_be',1]]],['Dino valley','Numbers 11 to 20',[['E_num',2]]]]},
 {era:'Future city',col:'#392B7A',stops:[['Sky train','Transport',[['E_pic',1,'transport'],['E_find',1,'transport']]],['Solar garden','Weather and nature',[['E_pic',1,'weather'],['E_find',1,'weather']]],['Robot street','I can',[['E_can',1],['E_pic',1,'action']]],['Glass tower','Plurals',[['E_plural',1]]],['Drone park','this, that, these, those',[['E_this',1]]],['Smart school','Where is it?',[['E_prep',1]]]]},
 {era:'Old bazaar',col:'#8B1C2C',stops:[['Carpet stall','Jobs',[['E_pic',1,'job'],['E_find',1,'job']]],['Spice market','have and has',[['E_have',1]]],['Caravanserai','What are they doing?',[['E_ing',1]]],['Silk shop','Opposites',[['E_opp',1]]],['Blue dome','Question words',[['E_qword',1]]],['City gate','Numbers to 100',[['E_num',3]]]]},
 {era:'Outer space',col:'#0E1F4D',stops:[['Launch pad','Space words',[['E_pic',1,'space'],['E_find',1,'space']]],['Moon','Past simple',[['E_past',1]]],['Mars','Bigger and smaller',[['E_comp',1]]],['Saturn’s rings','Word order',[['E_order',1]]],['Comet','Spelling',[['E_spell',1,'animal'],['E_spell',1,'food']]],['Space station','will, going to',[['E_will',1]]]]},
 {era:'Under the sea',col:'#0A5461',stops:[['Coral reef','Sea animals',[['E_pic',1,'sea'],['E_find',1,'sea']]],['Sunken ship','Irregular past',[['E_past',2]]],['Kelp forest','The biggest',[['E_comp',3]]],['Seal rock','must and should',[['E_will',1]]],['Deep blue','Odd one out',[['E_odd',1]]],['Pearl cave','Plurals and spelling',[['E_plural',2],['E_spell',1,'sea']]]]}
];
KIDS.forEach((k,i)=>{
  const stops=k.stops.map(([n,t,g])=>S(n,W(t,t,t),g));
  const all=k.stops.flatMap(s=>s[2]);
  stops.push(S('The Khan’s palace',W('The Khan’s tricky questions','The Khan’s tricky questions','The Khan’s tricky questions'),[...all,['E_odd',1]],{boss:1}));
  B.push({id:'k'+(i+1),ser:'e',num:String(i+1),kind:'path',col:k.col,ink:'#fff',cover:'kids/k'+(i+1)+'tb.jpg',eng:1,era:k.era,sub:W(k.era,k.era,k.era),stops});
});

B.push({id:'ai',ser:'a',num:'',kind:'path',col:'#127A4F',ink:'#fff',cover:null,title:W('Süni intellekt və robotika','AI and robotics','ИИ и робототехника'),sub:W('Robot yığ, ona düşünməyi öyrət','Build a robot and teach it to think','Собери робота и научи его думать'),
 stops:[
  S(W('Robot nədir?','What is a robot?','Что такое робот?'),W('Hissələr','Parts','Детали'),[['A_quiz',1,0,5]]),
  S(W('İkilik kod','Binary code','Двоичный код'),W('0 və 1','0 and 1','0 и 1'),[['A_bin',1]]),
  S(W('Elektrik dövrəsi','Circuits','Электрическая цепь'),W('Gərginlik və müqavimət','Voltage and resistance','Напряжение и сопротивление'),[['A_series',1],['A_ohm',1]]),
  S(W('Arduino əmrləri','Arduino commands','Команды Arduino'),W('Pinlər və parlaqlıq','Pins and brightness','Пины и яркость'),[['A_pwm',1],['A_quiz',1,4,5],['A_quiz',1,12,13]]),
  S(W('Alqoritm','Algorithms','Алгоритмы'),W('İstiqamətlər','Directions','Направления'),[['A_turn',1],['A_quiz',1,10,11]]),
  S(W('Robotun yolu','Robot path','Путь робота'),W('Koordinatlar','Coordinates','Координаты'),[['A_grid',1]]),
  S(W('Dövrlər','Loops','Циклы'),W('Təkrar','Repeat','Повтор'),[['A_loop',2]]),
  S(W('Məntiq','Logic','Логика'),W('AND, OR, XOR','AND, OR, XOR','AND, OR, XOR'),[['A_logic',2],['A_quiz',1,13,14]]),
  S(W('Süni intellekt necə öyrənir','How AI learns','Как учится ИИ'),W('Verilənlər və model','Data and models','Данные и модели'),[['A_quiz',1,5,9],['A_quiz',1,11,12]]),
  S(W('Öz robotun','Your own robot','Твой робот'),W('Böyük sınaq','Final challenge','Большое испытание'),[['A_bin',2],['A_ohm',1],['A_loop',2],['A_logic',2],['A_grid',2],['A_turn',2],['A_quiz',1,0,14],['A_pwm',1]],{boss:1})]});

const SERIES=[
 {id:'p',t:W('Riyaziyyat','Mathematics','Математика'),d:W('1 ilə 4-cü sinif. Güce, Qırat və Dürat ilə','Grades 1 to 4 with Güce, Qırat and Dürat','С 1 по 4 класс, вместе с Гюдже, Гыратом и Дюратом'),fc:'#FFE27A',b1:'#B8E1FA',b2:'#FFC2B4'},
 {id:'m',t:W('Riyaziyyat','Mathematics','Математика'),d:W('5 ilə 9-cu sinif. Kitabların yolları ilə: Pekin, Kumbakonam, Tokio, Bakı, Kazan','Grades 5 to 9 along the books’ roads','С 5 по 9 класс, по маршрутам книг'),fc:'#F2B3A6',b1:'#C9D0F2',b2:'#F7C99A'},
 {id:'h',t:W('Riyaziyyat','Mathematics','Математика'),d:W('10 və 11-ci sinif. Olimpiada zirvəsi','Grades 10 and 11. The olympiad summit','10 и 11 классы. Олимпиадная вершина'),fc:'#9FC3C9',b1:'#D9B7BE',b2:'#C9D8F5'},
 {id:'d',t:W('Ümumi Riyaziyyat','General Mathematics','Общая математика'),d:W('Buraxılış və DİM imtahanları, 9 ilə 11-ci sinif','Final and DİM exams, grades 9 to 11','Выпускные экзамены и ГЭЦ, с 9 по 11 класс'),fc:'#B7D98B',b1:'#EAF7C8',b2:'#C9D8F5'},
 {id:'e',t:W('Kids English','Kids English','Kids English'),d:W('Rəşid, Zərifə və Güce ilə sehrli xalatda səyahət','Travel in the magic robe with Rəşid, Zərifə and Güce','Путешествие в волшебном халате с Рашидом, Зарифой и Гюдже'),fc:'#AEBEF2',b1:'#F6C6D6',b2:'#FFE27A'},
 {id:'a',t:W('Süni intellekt','Artificial intelligence','Искусственный интеллект'),d:W('Robotika, kod və süni intellekt','Robotics, code and AI','Робототехника, код и ИИ'),fc:'#C6F26B',b1:'#C9D8F5',b2:'#F6C6D6'}
];
window.GC_CAT={BOOKS:B,SERIES,HERO_IMG};
})();
