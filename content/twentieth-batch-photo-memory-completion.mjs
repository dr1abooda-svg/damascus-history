const memory = 'السكان والهجرات والذاكرة';
const family = 'العائلات والأعلام';
const city = 'damascus';
const y = 'yarmouk';
const u = 'syrian-university-womens-congress-venue';
const f = 'al-franj-synagogue-damascus';
const amin = 'al-amin-neighborhood-lahham-memory';
const salma = 'jamil-salma-mardam-bey-family-papers';
const sami = 'sami-mardam-bey-family-photo';
const rayyes = 'najib-riyad-al-rayyes-damascus';
const lahham = 'duraid-lahham-damascus-family-memory';
const hamra = 'yusuf-henry-hamra-damascus';
const sal = 'abu-salma-yarmouk-family-record-photo';
const syr = 'https://www.syrianhistory.com/en/photos/';
const nyt = 'https://findingaids.library.nyu.edu/akkasah/';
const sm = 'https://syrianmemory.org/testimonials/';
const study = (id,title,era,axis,summary,places,paragraphs,extra={}) =>
  ({id,title,era,axis,summary,places,paragraphs,batch:20,...extra});

export const photoClosingSources = {
  damascusWomenCongress3536:['التاريخ السوري، الصورة 3536 المنسوبة إلى المؤتمر النسائي في دمشق','https://www.syrianhistory.com/ar/photos/3536','تعليق عربي يذكر ١٩ تموز ١٩٣٠، ويرتب أسماءً وصفات في الصفين.'],
  damascusCongressJuly1930AlJamia:['التاريخ السوري المعاصر، نقل خبر الجامعة العربية عن المؤتمر النسائي من القدس','https://syrmh.com/2019/02/27/المؤتمر-النسائي-الشرقي-الأول/','يحيل إلى العدد ٤٠١ في ١٠ تموز ١٩٣٠، ويضع افتتاح المؤتمر في دار الجامعة في ٤ تموز.'],
  damascusCongressJuly1930AlShaab:['مرصد نساء سورية، مقتطفات جريدة الشعب عن جلسات مؤتمر ١٩٣٠','https://nesasysy.wordpress.com/2010/06/11/1930-2/','يُظهر خبر العدد 867 الإعلان في ٣ تموز، ثم يورد خبر جلسة الخميس وسائر الجلسات في مدرج الجامعة.'],
  jamilAndSalmaPhoto1936:['التاريخ السوري، صورة جميل مردم بك وابنته سلمى في الثلاثينيات',syr+'1936','الرقم 1936 رقم البطاقة، ويعين التعليق العقد ويذكر عمل سلمى على أوراق والدها.'],
  salmaMardamBibliography:['الببليوغرافيا الوطنية البريطانية المفتوحة، سلمى مردم بك','https://obnb.uk/a00688543-salma-mardam-bey','يفهرس كتابها عن استقلال سورية بطبعة ١٩٩٤ وISBN 0863721753.'],
  jamilMardamEncyclopedia:['الموسوعة العربية للمركز العربي، جميل مردم بك','https://arabica.dohainstitute.org/pages/jamil-mardam-bik.aspx','يصف ترجمة رجل الدولة ويورد كتاب سلمى ضمن مصادر تاريخ الاستقلال.'],
  salamMardamGroup4495:['التاريخ السوري، صورة صائب سلام مع وجهاء دمشق في ١٩٤٦','https://www.syrianhistory.com/ar/photos/4495','يفهرس صفًا فيه تميمة وطلعت ورأفت وسامي مردم بك وأشخاصًا من عائلات أخرى.'],
  tamimaSalamBeirut4894:['التاريخ السوري، تميمة مردم بك وصائب سلام وأبناؤهما في بيروت',syr+'4894','صورة مستقلة تعين مدينة أخرى وصفة الزوجية والأبناء في عنوانها.'],
  tamimaTammamSalamKAS:['مؤسسة كونراد أديناور، فقرة النشأة في سيرة تمّام سلام','https://www.kas.de/documents/252038/253252/CV_Tammam_Salam_2017.pdf/cf9d3d9b-c105-b5ff-e49d-c09561ab166e#page=1','تسمّي تميمة مردم بك أمّه وتعين منشأها في دمشق.'],
  najibRayyesDamascus3509:['التاريخ السوري، صورة أسرة نجيب الريس في دمشق ١٩٤٥',syr+'3509','يعين التعليق الأسماء الأربعة ويصف دور نجيب في جريدة القبس.'],
  riyadRayyesDamascusFoundation:['مؤسسة تاريخ دمشق، سيرة رياض نجيب الريس','https://www.damascus-foundation.org/about-us/board-of-elders?lang=en','يعرض مسار رياض في الصحافة والنشر ويؤرخ تأسيس دار النشر في ١٩٨٦.'],
  riyadRayyesRicardoInterview:['ريكاردو كرم، مقابلة رياض الريس','https://www.youtube.com/watch?v=RHMWmsfa5ro','تعريف المقابلة ينسب بداية رياض في القبس إلى عهد رئاسة والده نجيب تحريرها.'],
  lahhamFamilyDamascus3596:['التاريخ السوري، صورة أسرة دريد لحام في دمشق سنة ١٩٦٥',syr+'3596','عنوان وتعليق يذكران أفراد الأسرة وعلاقة هالة البيطار بدريد لحام.'],
  lahhamAlAminPersonalAccount:['البيان، حديث دريد لحام ونص من مذكراته عن حي الأمين','https://www.albayan.ae/culture/2002-01-20-1.1285162','ينقل حديث الطفولة والعمل في بيت الأسرة، ويذكر المحسنية في حي الأمين.'],
  lahhamDohaEncyclopedia:['الموسوعة العربية للمركز العربي، دريد لحّام','https://arabica.dohainstitute.org/Pages/duraid-lahham.aspx','ترجمة مهنية تضع مراحل العمل المسرحي والتلفزيوني في سياقها.'],
  damascusFamilyPark9224:['التاريخ السوري، أسرة في حديقة عامة بدمشق في الستينيات',syr+'9224','يحدد العنوان دمشق ونوع المكان وعقد التصوير. لا يعيّن اسم الحديقة أو الأسرة.'],
  hamraDamascusReturn2025:['أسوشيتد برس، زيارة يوسف وهنري حمرا لدمشق في شباط ٢٠٢٥','https://apnews.com/article/5f385317616da67cb1bc1d63f23a50e3','تقرير ٢٠ شباط، يصف العودة الأولى للأسرة بعد الهجرة ويذكر زيارة كنيس الفرنج ومعبد جوبر.'],
  hamraHeritageOrganizationAP:['أسوشيتد برس، تسجيل جمعية لصون التراث اليهودي السوري','https://apnews.com/article/77fd975e4a5039c67bcd5d9b9c87e1c6','يتابع إعلانات العمل المؤسسي وينقل أوصاف زيارات هنري حمرا، ويضع هجرة الأسرة في سياق رفع القيود سنة ١٩٩٢.'],
  abuSalmaFamilyRecord1970:['ميديابارت، صورة سجل عائلة أبو سلمى من اليرموك سنة ١٩٧٠','https://www.mediapart.fr/en/journal/international/260324/two-palestinian-families-france-forever-uprooted-forever-exiled','تعليق الصورة في تقرير آذار ٢٠٢٤ يميز بين لقطة السجل وصورة عرضها في المهجر.'],
  ramiAlSayyedChildrenUNRWA:['الأونروا، معرض أطفال اليرموك، صور رامي السيّد','https://www.unrwa.org/newsroom/photos/children-yarmouk','بطاقة ٢٥ آذار ٢٠١٤ تنسب الصور إلى رامي السيّد وتصف عرض سبع عشرة لقطة.'],
  orientreise1898AkkasahCatalogue:['أرشيف عكّاسة، ألبوم Orientreise 1898، معرّف AD.MC.062',nyt+'ad_mc_062/all/','110 طبعات جيلاتين فضية في ألبوم الرحلة مع فهرسين بخط اليد. هوية منشئ الألبوم غير معيّنة.'],
  orientreiseDamascusAlbumPage:['أرشيف عكّاسة، صفحة المسجد والأفق الدمشقي من ألبوم ١٨٩٨',nyt+'ad_mc_062/images/612jmjk6/','يعيّن الفهرس صورتين على الصفحة نفسها، فناء الجامع الأموي ومنظرًا مرتفعًا لدمشق.'],
  fischerSummerAlbum042:['أرشيف عكّاسة، ألبوم رحلة بول فيشر صيف ١٩٦٦، AD.MC.042',nyt+'ad_mc_042/all/','يفهرس ألبوم ١٣٠ طبعة، ويضع القسم الأكبر في آب ١٩٦٦ مع مشاهد من بلاد عدّة.'],
  fischerHamidiyahAlbumPage:['أرشيف عكّاسة، صفحة مشاهد الحميدية في ألبوم فيشر، mw6m9b04','https://hdl.handle.net/2333.1/mw6m9b04','صفحة مفهرسة في آب ١٩٦٦. يذكر العنوان الحميدية وبائع زجاج وبائع فاكهة ومركبة مصنفة ترامًا.'],
  fischerDamascusPhotos1966:['أرشيف عكّاسة، بطاقات رؤوس صفحات ألبوم بول فيشر',nyt+'ad_mc_042/images/','صفحات دمشق تضم صور أشخاص جرى تصويرهم في الأسواق، وتذكر بطاقة الحميدية مركبة مصنفة ترامًا.'],
  akkassahTwelveAlbums2023:['جامعة نيويورك أبوظبي، رقمنة اثني عشر ألبومًا، ٢٠٢٣','https://nyuad.nyu.edu/en/news/latest-news/arts-and-culture/2023/july/akkasah-12-albums.html','يعرض المشروع تاريخ نشر المجموعة ومثال رقمنة صور بالتعاون مع ملاكها الذين يحتفظون بالأصول.'],
  damascusHistoryFoundationArchiveProject:['مؤسسة تاريخ دمشق، مشروع توثيق مقتنيات الأسر والدوائر العامة','https://www.damascus-foundation.org/documentationproject?lang=en','تصرح المؤسسة بنطاق المشروع منذ ١٨٦٠ وتعرض مسودة التعاون المؤسسي بوصفها خطوة قيد الإعداد عند نشر الصفحة.'],
  damascusHistoryFoundationOralHistory:['مؤسسة تاريخ دمشق، التاريخ الشفوي السوري وحفظ المقابلات','https://www.damascus-foundation.org/archives/2862?lang=en','مقال منشور عن طرائق توثيق الشهادات، ويذكر تجربة مركز الدراسات العربية والشرق أوسطية في بيروت.'],
  dawlatySohaCollection:['دولتي، تعريف أرشيف التاريخ الشفوي السوري SOHA','https://dawlaty.org/soha/','يوصف نطاق الجمع بين سورية ولبنان والأردن، والفترة ٢٠١٦–٢٠١٨ للشهادات المتاحة، وشروط بعض الرواة.'],
  syrianMemoryDamascus45:['الذاكرة السورية، سيرة في دمشق، SMI/OH/45-1',sm+'visual/654df2943c2e6900013c00e0','بطاقة مقابلة صورت في إسطنبول في ٢٥ حزيران ٢٠٢٢، في وصف أوضاع المهاجرين ودمشق قبل ٢٠١١.']
};

export const photoClosingPlaces = [
  {id:u,title:'دار الجامعة السورية في أخبار مؤتمر ١٩٣٠',aliases:['مدرج الجامعة السورية','المؤتمر النسائي الشرقي','Oriental Women’s Congress'],description:'تضع صحيفتان افتتاح المؤتمر في دار الجامعة أو مدرجها. يميّز القيد موضع الجلسات من موضع الصورة الجماعية غير المعين.',refs:['damascusCongressJuly1930AlJamia','damascusCongressJuly1930AlShaab']},
  {id:f,title:'كنيس الفرنج في حارة اليهود',aliases:['معبد الفرنج','al-Franj synagogue','Franj Synagogue'],description:'كنيس يذكر تقرير العودة زيارة عائلة حمرا له في دمشق القديمة عام ٢٠٢٥. تعرض البطاقة موضعه حسب تسمية التقرير وعلاقته بالحي.',refs:['hamraDamascusReturn2025']},
  {id:amin,title:'حي الأمين في ذكريات أسرة دريد لحام',aliases:['حي الأمين','المحسنية','Al-Amin quarter'],description:'حي من دمشق القديمة يرد في ذكريات الأسرة عند الحديث عن عمل الأبوين ومدرسة المحسنية. تعيين السكن على مستوى الحي.',refs:['lahhamAlAminPersonalAccount','lahhamDohaEncyclopedia']}
];

export const photoClosingFamilies = [
  {id:salma,title:'جميل وسلمى مردم بك في الصورة وحفظ الأوراق',aliases:['جميل مردم بك','سلمى مردم بك','Salma Mardam Bey','Jamil Mardam Bey'],summary:'صلة الأب والابنة في الفهرس المصور، ودور سلمى في نشر دراسة الاستقلال.',places:[city],articles:['salma-jamil-mardam-photo-1936-and-1994-book','damascus-douma-parliament-representation-decrees-1947'],claims:[
    ['مصرّح به في عنوان الصورة','يُعيّن الفهرس سلمى ابنة لجميل ويؤرخ الصورة في الثلاثينيات.',['jamilAndSalmaPhoto1936']],
    ['موثّق ببليوغرافيًا','يسجل فهرس الكتاب سلمى مؤلفة لكتاب عن استقلال سورية نُشر في ١٩٩٤.',['salmaMardamBibliography','jamilMardamEncyclopedia']]
  ]},
  {id:sami,title:'بيت سامي مردم بك وصلات تميمة وطلعت في صور دمشق وبيروت',aliases:['سامي مردم بك','تميمة مردم بك','طلعت مردم بك','رأفت مردم بك','Tamima Mardam Bey'],summary:'ملف لأسماء وصلات مصرح بها في بطاقات الصور، يميّز درجة التعيين في كل تعليق.',places:[city,u],articles:['mardam-and-salam-family-1946-damascus-and-beirut-portraits'],claims:[
    ['قرابة منصوص عليها في التعليق','ترد طلعت ورأفت بصيغة كريمتَي سامي باشا في وصف صورة ١٩٤٦. تحفظ البطاقة تميمة باسمها وصلتها بصائب سلام.',['salamMardamGroup4495']],
    ['موثّق بمصدرين','تسمي صورة بيروت تميمة زوجة صائب وأم الأبناء في اللقطة، وتضع سيرة تمّام أمّه تميمة من دمشق.',['tamimaSalamBeirut4894','tamimaTammamSalamKAS']]
  ]},
  {id:rayyes,title:'نجيب ورياض الريس في صورة دمشق وذاكرة القبس',aliases:['نجيب الريس','رياض نجيب الريس','نجيب الرئيس','Najib al-Rayyes','Riad el-Rayyes'],summary:'أبوة وشاهد صورة أسرية في دمشق ومسار ناشر في سيرة ومقابلة.',places:[city],articles:['najib-riyad-al-rayyes-damascus-1945-family-photo-and-press'],claims:[
    ['تعيين بالصورة المنشورة','يسمي تعليق ١٩٤٥ نجيبًا ورياضًا وعامرًا ورسمية في صورة واحدة.',['najibRayyesDamascus3509']],
    ['أبوة مصرّح بها في التعريف بالمقابلة','يصف التعريف عمل رياض في القبس التي تولى والده نجيب رئاسة تحريرها.',['riyadRayyesRicardoInterview','riyadRayyesDamascusFoundation']]
  ]},
  {id:lahham,title:'بيت دريد لحام بين حي الأمين وصورة الأسرة سنة ١٩٦٥',aliases:['دريد لحام','دريد اللحام','هالة البيطار','Duraid Lahham'],summary:'ملف لسياق النشأة العائلية في حي الأمين وصورة لاحقة في دمشق.',places:[amin,city],articles:['duraid-lahham-family-1965-and-al-amin-recollections'],claims:[
    ['رواية مباشرة منشورة','يصف دريد مهنة والدته في الخياطة والعمل في دكان والده في حي الأمين ودراسته في المحسنية.',['lahhamAlAminPersonalAccount']],
    ['صلات كما سمّاها الفهرس','تعين بطاقة ١٩٦٥ زوجته هالة البيطار ومشهدًا عائليًا في دمشق.',['lahhamFamilyDamascus3596']]
  ]},
  {id:hamra,title:'يوسف وهنري حمرا في ذاكرة الهجرة والعودة إلى دمشق',aliases:['يوسف حمرا','هنري حمرا','Yusuf Hamra','Henry Hamra'],summary:'ملف للأب والابن ولذكريات المدرسة والحي والعودة الموثقة عام ٢٠٢٥.',places:[f,'jobar-damascus'],articles:['hamra-damascus-family-return-al-franj-jobar-2025'],claims:[
    ['بنوة مصرّح بها في التقرير','يسمي الخبر يوسف حمرا وهنري ابنه، ويذكر انتقال الأسرة إلى نيويورك ضمن موجة الهجرة في التسعينيات.',['hamraDamascusReturn2025']],
    ['زيارة موثّقة بالنشر المعاصر','يسجل التقرير زيارة الكنيس الذي عمل فيه يوسف وزيارة معبد جوبر في شباط ٢٠٢٥.',['hamraDamascusReturn2025','hamraHeritageOrganizationAP']]
  ]},
  {id:sal,title:'أبو سلمى وصورة سجل الأسرة في اليرموك',aliases:['أبو سلمى','خليل أبو سلمى','Abu Salma'],summary:'قيد محدود بصورة منشورة منسوبة إلى سجل عائلي مع شهادة عن حفظها في المهجر.',places:[y],articles:['abu-salma-yarmouk-family-record-photo-1970'],claims:[
    ['تأريخ منقول في التعليق','يسمي التقرير خليل أبو سلمى بوصفه عارض الصورة ويؤرخ اللقطة المضمَّنة بسنة ١٩٧٠ في اليرموك.',['abuSalmaFamilyRecord1970']],
    ['سلسلة حفظ تذكرها الرواية المنشورة','ترتبط الصورة بسجل الأسرة وفق التعليق، وأُعيد عرضها أمام مصور صحفي في سياق رواية الهجرة.',['abuSalmaFamilyRecord1970']]
  ]}
];

export const photoClosingStudies = [
  study('damascus-womens-congress-1930-photo-and-press-dates','المؤتمر النسائي في دمشق بين تعليق الصورة وأخبار الجلسات','modern',memory,'يضبط اسم المكان من الصحافة ويميز تاريخ افتتاح المؤتمر من تاريخ الصورة المنسوب.',[u,city],[
    ['تؤرخ بطاقة 3536 صورة المؤتمر في ١٩ تموز ١٩٣٠. ويعين التعليق أمينة الحريري وأسماء الخوري وأسماء كريمة خليل باشا العظم وغيرهن. وتسمى بعض المشاركات بصفة الزوجية أو الوفد في الفهرس؛ تُحفظ هذه الصيغ باسم المصدر.',['damascusWomenCongress3536']],
    ['يورد نقل صحيفة الجامعة العربية في عدد ١٠ تموز خبر افتتاح في دار الجامعة السورية في ٤ تموز. ويضم نقل جريدة الشعب إعلان العدد 867 في ٣ تموز وخبر جلسة افتتاحية يوم الخميس في مدرج الجامعة. تضع النصوص النشاط في أوائل الشهر، مع احتفاظ الأرشيف بتواريخ كل نقل كما وردت.',['damascusCongressJuly1930AlJamia','damascusCongressJuly1930AlShaab']],
    ['تسمي الصحافة الرئيسة نور حمادة ومندوبات مثل قديسة أشرف وأفرا تيودوروبولس. تساعد تلك الأخبار في تأكيد صفة بعض المشاركات وفي تعيين ساحة الحدث. ويبقى تاريخ التقاط الصورة الجماعية ومكان الوقوف مرهونين بأصل التعليق أو نسخة صحفية تُظهر اللقطة نفسها.',['damascusWomenCongress3536','damascusCongressJuly1930AlShaab']]
  ]),
  study('salma-jamil-mardam-photo-1936-and-1994-book','سلمى وجميل مردم بك من صورة الثلاثينيات إلى نشر أوراق الاستقلال','modern',family,'يفصل رقم بطاقة الصورة عن زمنها ويربط النسبة العائلية بكتاب سلمى المنشور.',[city],[
    ['يصف فهرس الصورة 1936 جميل مردم بك إلى جانب سلمى ابنته. يُعطى الزمن في العنوان على مستوى ثلاثينيات القرن العشرين. لذلك يحفظ الأرشيف 1936 معرّف البطاقة، ويُبقي تاريخ الالتقاط ضمن نطاق العقد في غياب يوم أو سنة صريحة.',['jamilAndSalmaPhoto1936']],
    ['يذكر التعليق عمل سلمى على مذكرات والدها. ويعطي الفهرس البريطاني اسم Salma Mardam Bey مؤلفة كتاب عن استقلال سورية طبع عام ١٩٩٤. ويستشهد به مدخل جميل مردم بك في الموسوعة العربية، مما يثبت مسار تداول مادة الأسرة في التأريخ السياسي.',['jamilAndSalmaPhoto1936','salmaMardamBibliography','jamilMardamEncyclopedia']],
    ['توثق ترجمة جميل صلته بدمشق والعمل السياسي السوري. وتحفظ بطاقة العائلة صلته بسلمى وعملها المستقل، وتترك حرفية صياغة مذكرات الأب وتمييزها من تعليق المؤلفة رهين الرجوع إلى مقدمة الكتاب والأوراق التي تصفها.',['jamilMardamEncyclopedia','salmaMardamBibliography']]
  ],{families:[salma]}),
  study('mardam-and-salam-family-1946-damascus-and-beirut-portraits','تميمة وطلعت ورأفت مردم بك بين صورتَي دمشق وبيروت','modern',family,'يقارن أسماء أصحاب الصورة الجماعية بالروابط العائلية التي تصرح بها شواهد مستقلة.',[city],[
    ['يضع التعليق العربي للصورة 4495 اجتماع صائب سلام بوجهاء دمشق في ١٩٤٦. ويعين تميمة مردم بك بجانبه ويذكر طلعت بنت سامي وزوجة نجيب الأرمنازي، ورأفت بنت سامي وزوجة فوزي الغصين. يسجل الفهرس هذه الصلات بمقادير التصريح، وتبقى بقية الفروع مفتوحة للتحقيق.',['salamMardamGroup4495']],
    ['تعين بطاقة 4894 بيروت لصورة مختلفة لتميمة مع صائب وأبنائهما. ويذكر ملف تمّام سلام في مؤسسة كونراد أديناور أن والدته تميمة من دمشق. تفيد المقابلة في ربط مدينتين بمشاهد وعلاقات مسماة، دون استعمال اسم الأسرة دليلاً على أصل بقية المشاركين.',['tamimaSalamBeirut4894','tamimaTammamSalamKAS']],
    ['تتصل صورة دمشق بحضور أسر مختلفة في مكان واحد. ويحفظ الأرشيف اسم المدينة وتاريخ السنة من الفهرس، ويضيف وصفًا لهوية النساء حين تُذكر بأسمائهن. وتبقى مواعيد الزيارات ونوع المناسبة ومبنى الاجتماع في حاجة إلى وثيقة تخصها.',['salamMardamGroup4495','tamimaSalamBeirut4894']]
  ],{families:[sami]}),
  study('najib-riyad-al-rayyes-damascus-1945-family-photo-and-press','صورة نجيب ورياض الريس في دمشق وذاكرة العمل في القبس','modern',family,'يربط صورة ١٩٤٥ بتعريف الأب والابن في مقابلة عن الصحافة والنشر.',[city],[
    ['يفهرس موقع التاريخ السوري صورة أسرة نجيب الريس في دمشق عام ١٩٤٥ برقم 3509. ويسمي عامرًا ورسمية ورياضًا ونجيبًا بحسب مواقعهم في الصورة. يظهر في العنوان عمل نجيب في القبس بوصفه تعريفًا لصاحب الصورة.',['najibRayyesDamascus3509']],
    ['يربط التعريف بمقابلة رياض بدايته في الصحافة بجريدة القبس التي ترأس تحريرها والده نجيب. وتسجل مؤسسة تاريخ دمشق مراحل عمل رياض وتأسيس دار نشره في ١٩٨٦. تسمح تلك الشواهد بقراءة امتداد المهنة بين جيلين بأسمائهما المصرّح بها.',['riyadRayyesRicardoInterview','riyadRayyesDamascusFoundation']],
    ['يحفظ الملف الفرع المرتبط بالجريدة لورود دلالة بنوة صريحة في وصف المقابلة. يظل عنوان مكان الصورة داخل دمشق غير معين في قيدها، وتظل صلة هذا الفرع بغيره ممن حملوا الاسم، مثل الأسر التي تظهر في وقفيات الغوطة، في حاجة إلى شاهد نسبي مستقل.',['najibRayyesDamascus3509','riyadRayyesRicardoInterview']]
  ],{families:[rayyes]}),
  study('duraid-lahham-family-1965-and-al-amin-recollections','دريد لحّام بين صورة ١٩٦٥ وذكريات حي الأمين','modern',family,'يضع صورة الأسرة إلى جانب رواية المهن والمدرسة في طفولة صاحبها.',[city,amin],[
    ['يؤرخ فهرس صورة الأسرة رقم 3596 المشهد في دمشق عام ١٩٦٥، ويعين هالة البيطار زوجة دريد لحام. ويميز التعليق صفة الأسرة عن شهرة صاحب الصورة الفنية. ويُستعمل اسم المدينة في البطاقة على مستوى التعيين الذي يقدمه العنوان.',['lahhamFamilyDamascus3596']],
    ['ينقل حوار البيان من نص مذكراته ذكر الأم التي عملت بالخياطة والأب الذي كان له دكان في حي الأمين، ويسمي مدرسة المحسنية. ترتبط هذه المشاهد بطبقة زمنية أقدم من التصوير العائلي، فتفهرس على أنها رواية طفولة منشورة.',['lahhamAlAminPersonalAccount']],
    ['تضع الترجمة المهنية بدايات لحام الفنية ضمن التلفزيون والمسرح؛ ويضيف وصف الحي والبيت دليلًا على الحياة العائلية السابقة. يربط سجل الأطلس المدرسة والحي كما سمّاهما لحام، ويترك عنوان دار الأسرة وصورتها اللاحقة على قدر تحديد مصدر كل منهما.',['lahhamDohaEncyclopedia','lahhamAlAminPersonalAccount','lahhamFamilyDamascus3596']]
  ],{families:[lahham]}),
  study('damascus-family-public-park-photo-9224-1960s','صورة نزهة أسرية في حديقة من دمشق في الستينيات','modern',memory,'يفهرس حضور الأسرة في الفضاء العام ويحدد حدود التعيين في بطاقة الرحلة أو النزهة.',[city],[
    ['يصف الفهرس الصورة 9224 بأنها لأسرة في حديقة عامة بدمشق خلال الستينيات. يثبت الوصف وظيفة المشهد في قراءة استعمال الحدائق الفوتوغرافي. ويُحتفظ بالعقد كاملًا عند حفظ التأريخ بسبب غياب سنة معينة في العنوان.',['damascusFamilyPark9224']],
    ['تحتفظ المجموعة بصورة عائلة دريد لحام في دمشق سنة ١٩٦٥، في فهرس مستقل عن النزهة. تعطينا البطاقة الثانية أسماء بعض الأشخاص وزمنًا أضيق. وتوضح المقابلة كيف تتغير الحقول التي يمكن تعيينها بين صورة أسرة معروفة وأخرى يذكرها الناشر بصفة عامة.',['damascusFamilyPark9224','lahhamFamilyDamascus3596']],
    ['يُترك اسم الحديقة مفتوحًا في الأطلس. ويمكن اختبار المطابقة لاحقًا إذا ظهرت لوحة في لقطة أخرى أو وصف من الألبوم الأصلي أو معلم معماري يمكن مقارنته. وتحتفظ البطاقة بصفة الحديقة العامة كما سجلها الفهرس.',['damascusFamilyPark9224']]
  ]),
  study('hamra-damascus-family-return-al-franj-jobar-2025','يوسف وهنري حمرا بين كنيس الفرنج وجوبر في زيارة ٢٠٢٥','current',family,'يقرأ العودة العائلية المنشورة عبر موضعين للذاكرة في دمشق والغوطة.',[f,'haret-al-yahud-damascus','jobar-damascus'],[
    ['نقلت أسوشيتد برس يوم ٢٠ شباط ٢٠٢٥ عودة يوسف حمرا وابنه هنري إلى دمشق في زيارة بعد الهجرة إلى الولايات المتحدة. ويروي التقرير لقاء يوسف بجيران تذكروا عمله في المدرسة. يتصل وصف اللقاء بذاكرة الحي كما استعادها الأشخاص الذين نقل التقرير حديثهم.',['hamraDamascusReturn2025']],
    ['سمى التقرير كنيس الفرنج في دمشق القديمة، وذكر أن يوسف خدم فيه وأن الأب والابن زاراه في تلك الرحلة. ووثق زيارة موازية لجوبر. يُحفظ الموضعان مستقلين، وتفسَّر حالة المعبد الدمشقي في شباط ٢٠٢٥ وفق الوصف في وقته.',['hamraDamascusReturn2025']],
    ['يضع خبر لاحق مساعي تسجيل جمعية للصون في سياق زيارات هنري ونقاش الحفاظ على المواقع. لذلك يحفظ التسلسل صفة الزيارة العائلية ثم العمل المؤسسي المعلن. ويُرجع في تاريخ إتمام أي ترميم إلى مصدر يعيّن الموقع ومرحلة العمل.',['hamraDamascusReturn2025','hamraHeritageOrganizationAP']]
  ],{families:[hamra]}),
  study('abu-salma-yarmouk-family-record-photo-1970','صورة سجل أسرة أبو سلمى من اليرموك سنة ١٩٧٠','modern',memory,'يفصل بين تصوير الأسرة في دمشق وتصوير عرض الأثر العائلي في المهجر.',[y],[
    ['ينسب تعليق ميديابارت إلى اليرموك سنة ١٩٧٠ لقطة التقطت لتدرج في سجل الأسرة. ويظهر خليل أبو سلمى في تقرير سنة ٢٠٢٤ وهو يعرض الصورة. بهذا نحصل على تاريخين وموضعين: تاريخ الأثر المحفوظ وسياق عرضه اللاحق في الرواية الصحفية.',['abuSalmaFamilyRecord1970']],
    ['يعطي التقرير للصورة الأصلية غرضًا وثائقيًا في سجل الأسرة، ويضع حيازتها في قصة انتقال الأسرة عبر مراحل لجوء مختلفة. تحفظ البطاقة صفتها المصرَّح بها وتسند تاريخها إلى التعليق، ويُترك نوع السجل ورقمه لمرجع رسمي إذا أمكن الرجوع إليه.',['abuSalmaFamilyRecord1970']],
    ['تصف دراسة ميدفيغي اعتماد صور وأغراض محمولة في حفظ ذاكرة اليرموك. تقرأ صورة أبو سلمى مثالًا منشورًا محدد التاريخ في هذا السياق، وتربطها بالحي على المستوى الذي يعينه التعليق. يُحفظ اسم رب شاهد الصورة وتُحجب أسماء القاصرين وتفاصيل سكنهم.',['abuSalmaFamilyRecord1970','midvighiYarmoukMemoryMaps']]
  ],{families:[sal]}),
  study('rami-al-sayyed-children-of-yarmouk-online-exhibition-2014','رامي السيّد ومعرض صور أطفال اليرموك المنشور سنة ٢٠١٤','current',memory,'يفهرس المعرض المنشور بوصفه عملًا مصورًا من اليرموك ويضبط تاريخ تقديمه وعدد لقطاته.',[y],[
    ['نشرت الأونروا بطاقة معرض أطفال اليرموك يوم ٢٥ آذار ٢٠١٤ وسمّت رامي السيّد مصورًا. وذكرت أن سبع عشرة لقطة عُرضت عبر منصات رقمية. هذه الحصيلة تخص العرض المحدد ولا تقدم تعدادًا لجميع ما التقطه المصور.',['ramiAlSayyedChildrenUNRWA']],
    ['تشرح البطاقة أن المعرض يوثق حياة الأطفال في ظرف نقص الخدمات خلال الحصار. ويسجل البحث سياق النشر من البطاقة المؤرخة، ومن ثم يربط المواد بموضوع الأسرة والخدمات في اليرموك. وتبقى خصوصية الأطفال محفوظة عند وصف المعروض في الأرشيف.',['ramiAlSayyedChildrenUNRWA','yarmoukOverview']],
    ['يحفظ المعرض موضعه على مستوى اليرموك. ويظهر في فهرس الأونروا عمل مستقل لنيراز سعيد فاز في مسابقة عام ٢٠١٤. تقيّد كل سلسلة باسم صاحبها وسياق عرضها حتى يمكن تتبع أكثر من زاوية في ذاكرة الحي.',['ramiAlSayyedChildrenUNRWA','nirazSaiedThreeKings']]
  ]),
  study('orientreise-1898-akkasah-damascus-album-mosque-and-skyline','دمشق في صفحة من ألبوم أورينت رايزه لسنة ١٨٩٨','ottoman',memory,'يربط فناء الجامع والأفق الدمشقي بترتيبهما في ألبوم الرحلة وتعليقاته.',[city,'ummayad-mosque'],[
    ['تفهرس جامعة نيويورك أبوظبي AD.MC.062 ألبوم رحلة جرت في شباط وآذار ١٨٩٨. يحفظ القيد مئة وعشر طبعات جيلاتين فضية على أربع وعشرين ورقة وفهرسين مخطوطين بالألمانية. ويَذكر الفهرس أن هوية منشئ الألبوم غير معيّنة.',['orientreise1898AkkasahCatalogue']],
    ['تضم إحدى الصفحات صورة رجل في فناء الجامع الأموي فوق منظر مرتفع للمدينة. تسجل بطاقة عكّاسة موضع كل صورة في الصفحة. يفيد ترتيب الصفحة في معرفة السياق الذي عرض فيه الألبوم المشهد الشخصي والمعماري جنبًا إلى جنب.',['orientreiseDamascusAlbumPage']],
    ['تعطي الرحلة إطارًا زمنيًا على مستوى الشهرين، مع تنقل بين عدة مدن. يحفظ السجل تعيين دمشق من صفحة الأثر نفسها، ويفصل أسماء الأشخاص التي قد تتضح لاحقًا من أسماء الأماكن الثابتة في الفهرس. ويرجع في استخدام الصورة إلى شروط الجهة التي تحفظها.',['orientreise1898AkkasahCatalogue','orientreiseDamascusAlbumPage','akkassahTwelveAlbums2023']]
  ]),
  study('fischer-akkasah-1966-damascus-market-and-portrait-album','صور المارة والأسواق في ألبوم بول فيشر عن دمشق سنة ١٩٦٦','modern',memory,'يستخرج من فهرس الصفحات مهن بعض الظاهرين ويضبط ربط الصور بالمعالم والتواريخ.',[city,'suq-hamidiyya','bab-kisan'],[
    ['يؤرخ أرشيف عكّاسة القسم الأكبر من ألبوم بول فيشر في آب ١٩٦٦ ويعطيه المعرّف AD.MC.042. يضم مئة وثلاثين طبعة من رحلة في أكثر من بلد. تفهرس صفحات دمشق بضوء موضوعاتها الخاصة، ومن بينها بائع فاكهة وصور أفراد وباعة في الأسواق.',['fischerSummerAlbum042','fischerDamascusPhotos1966']],
    ['تسمي بطاقة صفحة من الألبوم سوق الحميدية وتصف مركبة فيها بأنها ترام. يوفر ذلك شاهدًا مصورًا تحت تاريخ الألبوم الواقع بين روايتي بدء السحب سنة ١٩٦٢ وإلغاء القصاع سنة ١٩٦٧. يظل أصل تأريخ السالب وتعيين موضع المركبة وخطها بحاجة إلى شاهد يكمل فهرسة الصفحة.',['fischerHamidiyahAlbumPage','tramWithdrawalSequence','tramQassaaLastLine1967']],
    ['تربط بطاقة أخرى باب كيسان بمنظر شارع ولقطة شخص فيه. تحفظ الدراسة وصف الألبوم وتتجنب تعيين الأسر أو العناوين من الملامح. وقد ظهرت مواد من الألبوم في مشروع رقمنة اثني عشر ألبومًا؛ وترجع نسبة كل صورة وحقوقها إلى فهرسها.',['fischerSummerAlbum042','fischerDamascusPhotos1966','akkassahTwelveAlbums2023']]
  ]),
  study('damascus-history-foundation-archives-home-survey-and-oral-record','وثائق الدور والشهادات في مشروع مؤسسة تاريخ دمشق','current',memory,'يفصل برنامج المسح وجمع الوثائق عن الإتاحة الفعلية وعن إحالات التاريخ الشفوي.',[city],[
    ['تصف مؤسسة تاريخ دمشق مشروعًا يبدأ بمسح دوائر حكومية ودور خاصة بحثًا عن صور ومخطوطات ورسائل وصحف وأوراق غير منشورة. وتذكر ١٨٦٠ نقطة بداية زمنية لنطاق المسح الذي تعرضه. يبين بيان المشروع أنواع المواد التي تتقاطع فيها ذاكرة الأسرة والسجل العام.',['damascusHistoryFoundationArchiveProject']],
    ['تعرض الصفحة التعاون مع المديرية العامة للآثار والمتاحف بصيغة مذكرة قيد الإعداد وقت كتابة البيان. وتستهدف الفهرسة والحفظ وتيسير الرجوع إليها. تُقرأ هذه البنود بصفتها نطاقًا للعمل المعلن، ويُثبت الوصول إلى أصل معين عند توفر بطاقة حفظ أو رابط مستقل له.',['damascusHistoryFoundationArchiveProject']],
    ['يقارن مقال للمؤسسة عن التاريخ الشفوي بين التسجيلات والمقابلات المكتوبة ويشير إلى تجربة مركز الدراسات العربية والشرق أوسطية. ويعطي إعلان عكّاسة مثالًا منشورًا على إتاحة رقمنة ما يحتفظ أصحابه بأصله. يجمع دليل دمشق المراجع وفق جهة الحفظ ونوع إتاحة الشاهد ومكانه.',['damascusHistoryFoundationOralHistory','akkassahTwelveAlbums2023']]
  ]),
  study('dawlaty-soha-and-syrian-memory-record-date-consent','تاريخ التسجيل ودرجة الإتاحة في فهارس الشهادات السورية','current',memory,'يقارن سياق جمع الشهادات في دولتي بالبيانات التي تعين شهادة منشورة عن دمشق.',[city],[
    ['تعرّف دولتي أرشيف التاريخ الشفوي السوري بوصفه مشروع جمع شهادات عن آثار أحداث ٢٠١١ وما بعدها. وتذكر أن الشهادات المتاحة جُمعت من ٢٠١٦ إلى ٢٠١٨، وأن بعض المواد مشمولة بشروط يضعها الرواة. تعين هذه المعلومات سياق إنتاج السجل واختلاف حالات الإتاحة داخله.',['dawlatySohaCollection']],
    ['تحفظ الذاكرة السورية قيد SMI/OH/45-1 لشهادة عن أوضاع في دمشق والمهاجرين قبل ٢٠١١. وتحدد بطاقة المقطع تاريخ المقابلة في ٢٥ حزيران ٢٠٢٢ في إسطنبول. يميز الفهرس زمن الرواية عن زمن وقائعها، ويتيح المقارنة مع قيد فرجين عن طفولة أقدم مسجلة في دمشق في ٢٠٢١.',['syrianMemoryDamascus45','verjinKhcherOral2021']],
    ['تُسجل درجة الإثبات على مستوى القول ووصف المقابلة. يفيد رقم المقطع في تعيين مادة منشورة، ويُستعمل وصف البرنامج في شرح شروط الوصول فقط. ولا يُنقل نص أو تسجيل غير متاح للعرض استنادًا إلى وجود قيد له.',['dawlatySohaCollection','syrianMemoryDamascus45']]
  ])
];

export const photoClosingRows = [
  ['document','damascus-womens-congress-1930-photo-and-press-dates','3536 · تموز ١٩٣٠','تؤرخ أخبار الافتتاح في أوائل تموز، بينما يذكر تعليق الصورة ١٩ تموز.','syrian-university-womens-congress-venue',['damascusWomenCongress3536','damascusCongressJuly1930AlJamia','damascusCongressJuly1930AlShaab']],
  ['family','salma-jamil-mardam-photo-1936-and-1994-book','بطاقة 1936 · عقد الثلاثينيات','الفهرس يصرح بالبنوة، وكتاب سلمى موثق في طبعة ١٩٩٤.','damascus',['jamilAndSalmaPhoto1936','salmaMardamBibliography']],
  ['family','mardam-and-salam-family-1946-damascus-and-beirut-portraits','4495 و4894 · دمشق وبيروت','يسمّي التعليق العلاقات في صورة ١٩٤٦، ويؤكد شاهد آخر صلة تميمة بدمشق.','damascus',['salamMardamGroup4495','tamimaSalamBeirut4894','tamimaTammamSalamKAS']],
  ['family','najib-riyad-al-rayyes-damascus-1945-family-photo-and-press','3509 · دمشق ١٩٤٥','تعليق الصورة ومقابلة صحفية عن الأب والابن وجريدة القبس.','damascus',['najibRayyesDamascus3509','riyadRayyesRicardoInterview']],
  ['family','duraid-lahham-family-1965-and-al-amin-recollections','3596 · ١٩٦٥','صورة مؤرخة في الفهرس، ورواية منشورة عن عمل العائلة ومدرسة المحسنية.','al-amin-neighborhood-lahham-memory',['lahhamFamilyDamascus3596','lahhamAlAminPersonalAccount']],
  ['family','damascus-family-public-park-photo-9224-1960s','9224 · الستينيات','العنوان يعين مدينة وعقدًا ونوع مكان عام، واسم الحديقة غير متعين فيه.','damascus',['damascusFamilyPark9224']],
  ['family','hamra-damascus-family-return-al-franj-jobar-2025','تقرير ٢٠ شباط ٢٠٢٥','تقرير زيارة أسرة حمرا يذكر كنيس الفرنج وجوبر، ويصف لقاء جيران سابقين.','al-franj-synagogue-damascus',['hamraDamascusReturn2025']],
  ['family','abu-salma-yarmouk-family-record-photo-1970','١٩٧٠ · صورة سجل عائلي','تعليق صحفي يفصل التقاط الصورة في اليرموك عن إعادة عرضها سنة ٢٠٢٤.','yarmouk',['abuSalmaFamilyRecord1970']],
  ['artist','rami-al-sayyed-children-of-yarmouk-online-exhibition-2014','٢٥ آذار ٢٠١٤','معرض مؤرّخ في بطاقة الأونروا يضم سبع عشرة لقطة لرامي السيّد.','yarmouk',['ramiAlSayyedChildrenUNRWA']],
  ['catalogue','orientreise-1898-akkasah-damascus-album-mosque-and-skyline','AD.MC.062 · ١٨٩٨','قيد صفحة فيها منظران مؤرخان، وهوية منشئ الألبوم غير معيّنة.','ummayad-mosque',['orientreise1898AkkasahCatalogue','orientreiseDamascusAlbumPage']],
  ['catalogue','fischer-akkasah-1966-damascus-market-and-portrait-album','AD.MC.042 · mw6m9b04 · آب ١٩٦٦','يعين الفهرس المصوّر ومواضع صفحات دمشق ويذكر مركبة ترام في بطاقة الحميدية.','suq-hamidiyya',['fischerSummerAlbum042','fischerHamidiyahAlbumPage']],
  ['catalogue','damascus-history-foundation-archives-home-survey-and-oral-record','نطاق المشروع منذ ١٨٦٠','برنامج معلن لمسح دور ودوائر، وتعاون قيد الإعداد في صيغة الإعلان.','damascus',['damascusHistoryFoundationArchiveProject','damascusHistoryFoundationOralHistory']],
  ['oral','dawlaty-soha-and-syrian-memory-record-date-consent','SOHA · SMI/OH/45-1','فترة جمع وشروط إتاحة على مستوى مجموعة، وتاريخ مقابلة مستقل في قيد الذاكرة السورية.','damascus',['dawlatySohaCollection','syrianMemoryDamascus45']]
];

export const photoClosingEvents = [
  {year:'تموز ١٩٣٠م',label:'المؤتمر النسائي الشرقي في الجامعة السورية في الأخبار المنقولة',range:[1930,1930],refs:['damascusCongressJuly1930AlJamia','damascusCongressJuly1930AlShaab'],article:'damascus-womens-congress-1930-photo-and-press-dates'},
  {year:'١٩٤٥م',label:'صورة أسرة نجيب الريس في دمشق وفق بطاقة الفهرس',range:[1945,1945],refs:['najibRayyesDamascus3509'],article:'najib-riyad-al-rayyes-damascus-1945-family-photo-and-press'},
  {year:'آب ١٩٦٦م',label:'صفحات دمشق في ألبوم رحلة بول فيشر',range:[1966,1966],refs:['fischerSummerAlbum042','fischerDamascusPhotos1966'],article:'fischer-akkasah-1966-damascus-market-and-portrait-album'},
  {year:'١٩٧٠م',label:'صورة سجل عائلة أبو سلمى في اليرموك بحسب التعليق',range:[1970,1970],refs:['abuSalmaFamilyRecord1970'],article:'abu-salma-yarmouk-family-record-photo-1970'},
  {year:'١٩٩٤م',label:'صدور كتاب سلمى مردم بك عن استقلال سورية',range:[1994,1994],refs:['salmaMardamBibliography'],article:'salma-jamil-mardam-photo-1936-and-1994-book'},
  {year:'شباط ٢٠٢٥م',label:'زيارة أسرة حمرا لكنيس الفرنج وجوبر وفق التقرير المعاصر',range:[2025,2025],refs:['hamraDamascusReturn2025'],article:'hamra-damascus-family-return-al-franj-jobar-2025'}
];
