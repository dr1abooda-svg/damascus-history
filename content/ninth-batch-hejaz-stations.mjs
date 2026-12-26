const cemalBook='https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/20/42/61/32/2020426132/2020426132.pdf';
const qadamAp='https://apnews.com/article/c495e9062e380b76deba446aae925920';
const shihabiStations='https://ablibrary.net/book_content/b/10025/161';

export const hejazStationSources = {
  hejazStationArchitecture:['المركز العربي للعمارة، بطاقة محطة الحجاز','https://arab-architecture.org/db/building/hijaz-railway-station','يسمي فرناندو دي أراندا ويؤرخ أعمال البناء في ١٩١٢–١٩١٧. يصف الواجهة والمداخل والساعة.'],
  arandaArchitectRegister:['المركز العربي للعمارة، سجل أعمال فرناندو دي أراندا','https://arab-architecture.org/db/architect/fernando-de-aranda','بطاقة تكوين المعماري وأصل دراسته، وقائمة مبنى العابد ومحطة الحجاز وأعمال لاحقة.'],
  hejazShihabiDates:['قتيبة الشهابي، محطتا القدم والحجاز في معجم دمشق التاريخي',shihabiStations,'ج ٢، ص ١٦١، مدخل المحطة. يورد تسمية القنوات وتضارب تاريخ المحطة بين ١٩٠٨ و١٩١٣.'],
  hejazOsmCoordinate:['مرجع OpenStreetMap، موقع مبنى محطة الحجاز','https://www.openstreetmap.org/way/28843859','معرّف 28843859. تُعرض نقطة داخل مبنى المحطة التاريخية على المرجع الحديث.'],
  qadamOsmCoordinate:['مرجع OpenStreetMap، نقطة محطة القدم','https://www.openstreetmap.org/node/5757069671','معرّف 5757069671. النقطة تعيّن المحطة تاريخيًا في حي القدم على المرجع الحديث.'],
  cemalBoulevardUrbanWorks:['هانس تيونيسن، أعمال شارع جمال باشا واتصاله بدرب المرج',cemalBook+'#page=255','ص ٢٥٤، يقرأ إعادة تنظيم درب المرج والطرق قرب القلعة، وصورة شارع النصر بعد الحرب.'],
  cemalBoulevardEngineer:['هانس تيونيسن، بدء أشغال شارع جمال باشا ومن تولى هندسته',cemalBook+'#page=257','ص ٢٥٦، يرجّح ١٩١٥ للبدء وينقل عن مذكرات جمال باشا تعيين ويلبوشيفيتش.'],
  cemalJabiStreetPhoto:['هانس تيونيسن، صورة شارع يؤدي إلى محطة الحجاز ودراسة محيطه',cemalBook+'#page=259','ص ٢٥٨، الشكل ٩٫٢٨ وتخطيط نقل بعض المكاتب من المرجة.'],
  cemalRailRouteQadam:['هانس تيونيسن، اتصال مشروع الشارع بالحج ومحطتَي القدم والحجاز',cemalBook+'#page=261','ص ٢٦٠–٢٦١، يميز محور القدم قبل اكتمال المحطة المركزية، ويعرض أمرَي الاستملاك في أيلول ١٩١٨.'],
  qadamRailwayLabor:['أسوشيتد برس، شهادة مازن ملّا عن العمل في محطة القدم',qadamAp,'١٨ كانون الثاني ٢٠٢٥. يروي السائق اشتغال والده وأعمامه وجده في السكك.'],
  qadamRailwayCondition:['أسوشيتد برس، حال ورش محطة القدم والمتحف بعد الحرب',qadamAp,'١٨ كانون الثاني ٢٠٢٥. معاينة صحفية ونقل عن العاملين، مع ذكر إعادة تشغيل محدودة في ٢٠١٨.'],
  hejazCivicReuse:['سانا، محطة الحجاز من تاريخ السكك إلى الاستعمال الثقافي','https://sana.sy/en/culture-and-arts/2300522/','تقرير عن عمارة المحطة وفعاليات ثقافية واستعمالها الحديث. يورد رواية صحفية عن تاريخ بدايات المشروع.']
};

export const hejazStationPlaces = [
  {id:'hejaz-central-station',title:'محطة الحجاز في القنوات',aliases:['محطة الحجاز','محطة القنوات','محطة قطار القنوات','بستان الأعجام','Damascus Hejaz Station'],description:'مبنى محطة الحجاز قرب المرجة، عند طرف شارع النصر. توثق البطاقة مراحل بنائه واستعماله وتميّزه عن محطة القدم.',refs:['hejazStationArchitecture','hejazShihabiDates','hejazOsmCoordinate']},
  {id:'qadam-railway-station',title:'محطة القدم',aliases:['محطة القَدَم','محطة القطار في القدم','Qadam Station','Kadam'],description:'محطة تاريخية جنوب دمشق. تتصل بطريق الحج وبذاكرة ورش القطارات وعمالها.',refs:['hejazShihabiDates','cemalRailRouteQadam','qadamRailwayLabor','qadamOsmCoordinate']},
  {id:'nasr-street-damascus',title:'شارع النصر في دمشق',aliases:['شارع جمال باشا','جادّة جمال باشا','Avenue de la Victoire','Cemal Pasha Boulevard'],description:'محور شقّ خلال الحرب العالمية الأولى. يقارن الأرشيف أعمال الطريق عند القلعة والمرجة بوصوله إلى محطة الحجاز.',refs:['cemalBoulevardUrbanWorks','cemalBoulevardEngineer','cemalRailRouteQadam']},
  {id:'saadallah-aljabiri-street',title:'شارع سعد الله الجابري قرب محطة الحجاز',aliases:['شارع سعد الله الجابري','Sa’d Allah Jabi Street'],description:'يرد ممره قرب محطة الحجاز في دراسة المحور العثماني وصورة أشغال الطريق.',refs:['cemalJabiStreetPhoto','hejazShihabiDates']}
];

export const hejazStationCoordinates = {
  'hejaz-central-station':[36.29495,33.51123],
  'qadam-railway-station':[36.29072,33.47608]
};

export const hejazStationFamilies = [
  {id:'al-malla-railway-household',title:'أسرة ملّا في شهادة عمال سكك القدم',aliases:['آل ملّا','الملا','مازن ملا','مازن ملّا','Mazen Malla'],summary:'تحفظ البطاقة رواية عامل قطار عن ثلاثة أجيال من أسرته اتصلت بمحطة القدم وورشها.',places:['qadam-railway-station','damascus'],articles:['malla-railway-apprenticeship-qadam','malla-qadam-foundry-and-lathe-testimony'],claims:[
    ['رواية مباشرة منشورة','يسمي التقرير مازن ملّا سائق قطار، ويروي في مقابلته أن والده وأعمامه وجده اشتغلوا في أعمال السكك.', ['qadamRailwayLabor']],
    ['رواية مباشرة منشورة','تسجل مقابلته مع سانا عمل جدّه ووالده وتصف معامل الصب والخراطة وتصنيع قطع الغيار في القدم.', ['sanaQadamMalla2025']],
    ['قيد التحقيق','تظل وظائف أفراد الجيلين السابقين وتواريخ عملهم بحاجة إلى سجلات ورش أو شهادات إضافية تعيّن كل وظيفة.', ['qadamRailwayLabor']]
  ]}
];

const study=(id,title,era,axis,summary,places,paragraphs,extra={})=>
  ({id,title,era,axis,summary,places,paragraphs,batch:9,...extra});

export const hejazStationStudies = [
  study('hejaz-central-station-project-opening-date-records','تواريخ إنشاء محطة الحجاز في بطاقات دمشق','modern','النقل والخدمات والصحة','تقارن الدراسة تاريخ مبنى القنوات بتواريخ افتتاح أجزاء الخط إلى الحجاز.',['hejaz-central-station','qadam-railway-station','hejaz-link'],[
    ['يفهرس المركز العربي للعمارة مبنى محطة الحجاز بتأريخ ١٩١٢–١٩١٧، ويعطي سجل المعماري المدى نفسه. ويؤرخ هانس تيونيسن اكتمال المبنى سنة ١٩١٧ ضمن سياق تنظيم شارع جمال باشا.', ['hejazStationArchitecture','arandaArchitectRegister','cemalRailRouteQadam']],
    ['يحفظ قتيبة الشهابي اختلافًا في الأخبار التي تربط المحطة بسنوات بين ١٩٠٨ و١٩١٣. كما يورد اسم «محطة القنوات» نسبة إلى موقعها. وتظهر تواريخ متباينة لبدايات المشروع وخدمة السكة في المصادر الصحفية.', ['hejazShihabiDates','hejazCivicReuse']],
    ['يقابل الأرشيف سجلات المبنى بتقرير زيمرمان القريب من افتتاح قطاع دمشق ودرعا سنة ١٩٠٣. يصل ذلك كل تاريخ بمناسبته، ويترك تاريخ بدء استعمال المبنى المركزي للركاب إلى سند تخصه وثيقة التشغيل.', ['zimmermann1904','hejazStationArchitecture','cemalRailRouteQadam']]
  ]),
  study('hejaz-terminal-facade-clock-and-passenger-hall','الساعة والقاعة وواجهة محطة الحجاز','modern','الآثار والعمارة','يربط الوصف بين الواجهة الثلاثية وقاعة الركاب ومقارنات العمارة الإقليمية.',['hejaz-central-station','nasr-street-damascus'],[
    ['يقرأ المركز العربي للعمارة واجهة مبنى المحطة بوصفها ثلاثة أقسام متناظرة يتقدمها مدخل أوسط إلى القاعة. يربط المدخل ظهور المبنى على الشارع بحركة الركاب فيه.', ['hejazStationArchitecture']],
    ['يصف الفهرس فتحات معقودة وزخارف حجرية تحيل إلى عمائر سورية أقدم، ويسجّل الساعة الكبيرة في التكوين. ويضيف تقرير سانا تفاصيل النوافذ الملونة وزخارف الجص داخل القاعة.', ['hejazStationArchitecture','hejazCivicReuse']],
    ['تساعد البطاقة المعمارية على مقارنة مبنى خدمة حديثة بالممر ومحطة القدم، التي ارتبطت بورش السكك والعمل اليومي. يقرأ كل موضع بحسب الوظائف التي تسندها بطاقته وصورته.', ['hejazStationArchitecture','qadamRailwayLabor']]
  ]),
  study('aranda-hejaz-and-abed-building-commission-records','فرناندو دي أراندا بين محطة الحجاز ومبنى العابد','modern','العائلات والأعلام','تقارن الدراسة نسبة مشروعَي السكة والمرجة إلى المعماري بما تثبته مصادر كل مبنى.',['hejaz-central-station','sahat-al-marjeh','syrian-general-congress-damascus'],[
    ['يسجل المركز العربي للعمارة ميلاد أراندا في مدريد ودراسته في إسطنبول وعمله في دمشق. ويضم سجله محطة الحجاز ومبنى العابد ضمن مشروعاته المنشورة.', ['arandaArchitectRegister']],
    ['يعطي الفهرس ١٩٠٦ لمبنى العابد ومدى ١٩١٢–١٩١٧ لمحطة الحجاز. يفيد تأريخ العملين في تتبع مهنة المصمم والتحول في نوع الطلب من عمارة على الساحة إلى محطة ركاب.', ['arandaArchitectRegister','hejazStationArchitecture']],
    ['يمكن وصل موضع العابد بوثائق المؤتمر السوري اللاحقة مع فصل تاريخ المشروع المعماري عن تاريخ استضافة الاجتماع. ويظل تعيين توزيع مسؤوليات الرسم والتنفيذ محتاجًا إلى ملفات العقود والمخططات الموقّعة.', ['arandaArchitectRegister','kingCraneCongressCable']]
  ]),
  study('nasr-street-cemal-boulevard-urban-cut','من درب المرج إلى شارع النصر','modern','الأحياء والعمران','يتتبع المسح تجديد الممر بين القلعة وحي المحطة، وأثر توسيع الطريق على المباني المجاورة.',['nasr-street-damascus','sahat-al-marjeh','damascus-citadel','darwishiyya'],[
    ['يربط هانس تيونيسن فتح جادة جمال باشا بأجزاء من درب المرج القديم المؤدي في اتجاه التكية السليمانية، ويذكر تغييرات في محيط السراي القديم ومحور سنجقدار والدرويشية عند جهة القلعة.', ['cemalBoulevardUrbanWorks']],
    ['يسجل البحث إزالة أجزاء من مبانٍ ومحال ودور، ويذكر بقاء منشآت عثمانية من بينها التكية المولوية. يفيد هذا الوصف في تمييز ما أُدخل في المحور الجديد عما بقي من الاستعمالات السابقة.', ['cemalBoulevardUrbanWorks']],
    ['تظهر بطاقة بريدية بعد الحرب شارع النصر بالاسم اللاحق. وتقابل الدراسة اسم الطريق في وصف الأشغال الأول بموضعه في الصورة اللاحقة، مع إبقاء عرض أي قطعة من المسار مرهونًا بخريطة أو رفع مؤرخ.', ['cemalBoulevardUrbanWorks','cemalJabiStreetPhoto']]
  ]),
  study('nasr-street-1915-works-and-engineering-attribution','بداية شارع جمال باشا ونسبة هندسته في المذكرات','modern','الحكم والإدارة والسياسة','يقرأ البحث ترجيح بدء الأشغال سنة ١٩١٥ والشهادة المنقولة عن المعماريين والمهندسين.',['nasr-street-damascus','hejaz-central-station'],[
    ['يرجح تيونيسن أن العمل في الشارع بدأ في ١٩١٥، قبل قدوم المستشار ماكسيميليان تسورخر في أوائل ١٩١٦. ويضع تاريخ بدء العمل في فقرة تختلف عن تواريخ منشآت الشارع اللاحقة.', ['cemalBoulevardEngineer']],
    ['ينقل الباحث عن مذكرات جمال باشا نسبة وضع الشارع إلى المهندس ويلبوشيفيتش. ويسجل احتمال إسهام تسورخر في تصاميم أبنية مزمعة على جانبيه، مع بقاء دوره في تخطيط الشارع نفسه موضع سؤال.', ['cemalBoulevardEngineer']],
    ['تقترن الرواية الهندسية بصور لأشغال الطرق المجاورة ووثائق استملاك متأخرة. ينتفع الباحث بتسجيل نوع كل شاهد عند تعيين المسؤولية والتاريخ والجزء الذي انتهى بناؤه.', ['cemalBoulevardEngineer','cemalJabiStreetPhoto','cemalRailRouteQadam']]
  ]),
  study('saadallah-jabiri-street-works-photograph','صورة شق الطريق قرب محطة الحجاز في ملف شارع الجابري','modern','السكان والهجرات والذاكرة','تضع الدراسة صورة الأشغال إلى جانب اقتراح نقل الدوائر من المرجة إلى المحور الجديد.',['saadallah-aljabiri-street','hejaz-central-station','sahat-al-marjeh'],[
    ['يفهرس الشكل ٩٫٢٨ في دراسة تيونيسن صورة بطاقة بريدية لشق الشارع خلال الحرب العالمية الأولى. يربط العنوان المشهد بالطريق الذي حمل اسم سعد الله الجابري في زمن لاحق.', ['cemalJabiStreetPhoto']],
    ['يذكر النص المجاور للصورة مقترحًا لنقل دوائر ومنها البلدية، وبعضها كان يعمل في محيط المرجة. يرسم ذلك وظيفة إدارية محتملة للمداخل الجديدة إلى محطة الحجاز.', ['cemalJabiStreetPhoto','hejazStationArchitecture']],
    ['تسجل الصورة حالة عمرانية أثناء العمل، ويسجل النص مشروعًا إداريًا. تبقى حركة الدوائر بين المباني في كل سنة بحاجة إلى سجل نقل أو إلى عنوان منشور في دليل إداري معاصر.', ['cemalJabiStreetPhoto','cemalRailRouteQadam']]
  ]),
  study('qadam-hajj-procession-and-central-station-plan','محطة القدم في طريق الحج وتصور نقله إلى الحجاز','modern','النقل والخدمات والصحة','يفصل البحث بين مسار الوصول إلى القدم قبل اكتمال المبنى المركزي وبين المقترحات اللاحقة لمسار احتفالي جديد.',['qadam-railway-station','al-midan','hejaz-central-station','nasr-street-damascus'],[
    ['يضع تيونيسن محور خروج موكب الحج قبل اكتمال محطة الحجاز في اتجاه القدم جنوب دمشق. ويذكر الشهابي محطة القدم موضعًا مسمى في الحي الذي يحمل اسمها.', ['cemalRailRouteQadam','hejazShihabiDates']],
    ['يربط تيونيسن بين الشارع الجديد وتصوّر انتقال بعض المواكب إلى محطة الحجاز بعد الحرب. يستند الترجيح إلى تنظيم محيط المحطة ومشروعات خدمة وعمارة دينية مرتبطة بحركة الحجاج.', ['cemalRailRouteQadam','cemalBoulevardUrbanWorks']],
    ['يذكر البحث أمرَي استملاك مؤرخين في ٢١ أيلول ١٩١٨ ضمن استمرار العمل. تحفظ الدراسة الفرق بين الشارع الذي نُفذت أقسام منه والوصلات الاحتفالية المقترحة، وبين رحلة القطار التي غيّرت موضع بدء المسير.', ['cemalRailRouteQadam','hajjRoad']]
  ]),
  study('malla-railway-apprenticeship-qadam','ثلاثة أجيال حول سكك القدم في شهادة مازن ملّا','current','العائلات والأعلام','يحفظ الملف رواية سائق عن انتقال العمل في السكك بين أسرته ومحطة القدم.',['qadam-railway-station','damascus'],[
    ['يقدم تقرير أسوشيتد برس المنشور في كانون الثاني ٢٠٢٥ مازن ملّا في مقابلة عند محطة القدم. يروي أنه نشأ في محيط المحطة وأن والده وأعمامه وجدّه عملوا فيها.', ['qadamRailwayLabor']],
    ['يربط ملّا سيرته المهنية بقيادة القطارات وبساعات يعملها بعيدًا عن أسرته. تُسجل هذه المعلومات بوصفها شهادة مباشرة عن خبرة عامل، وتبقى أسماء فروع الأسرة وحدود أدوار كل فرد رهن شواهد أخرى.', ['qadamRailwayLabor']],
    ['يذكر التقرير استمرار عمل الورش في القدم بعد تغير وظائف المبنى المركزي لمحطة الحجاز. يضع ذلك رواية الأسرة إلى جانب تاريخ أعمال الصيانة والقيادة التي أمكن توثيقها.', ['qadamRailwayLabor','qadamRailwayCondition']]
  ],{families:['al-malla-railway-household']}),
  study('qadam-railway-workshops-and-rolling-stock-2025','ورش القدم وعرباتها في معاينة سنة ٢٠٢٥','current','السكان والهجرات والذاكرة','تسجل الدراسة مواد الورش ورواية نقل العربات القديمة إلى المتحف وحالة الموقع في تاريخ المعاينة.',['qadam-railway-station','damascus'],[
    ['يصف تقرير أسوشيتد برس قدم محطة القدم بوصفها مقرًا لورش السكك، ويدرج الحجر العثماني والآجر المستورد من مرسيليا في وصف المبنى. ويذكر انتقال عربات خشبية قديمة إلى قسم متحفي عند تحديث العربات.', ['qadamRailwayCondition']],
    ['ينقل التقرير عن عاملين ذكريات تضرر الورش، ويذكر فتحًا محدودًا سنة ٢٠١٨ مرتبطًا بمعرض دمشق الدولي. يبين هذا الوصف أن التشغيل المعلن في تلك المناسبة كان محدد الغرض والزمن.', ['qadamRailwayCondition']],
    ['تعرض المعاينة الصحفية حال بعض العربات والورش في كانون الثاني ٢٠٢٥ وآمال العاملين بعودة الخدمة. يثبت الأرشيف تاريخ المعاينة، ويحيل إلى بيانات تشغيل لاحقة عند توثيق أي خدمة منتظمة.', ['qadamRailwayCondition','qadamRailwayLabor']]
  ])
];

export const hejazStationEvents = [
  {year:'نحو ١٩١٥م',label:'بدء أشغال شارع جمال باشا في ترجيح تيونيسن',range:[1915,1915],refs:['cemalBoulevardEngineer'],article:'nasr-street-1915-works-and-engineering-attribution'},
  {year:'١٩١٧م',label:'اكتمال مبنى محطة الحجاز في سجل الدراسة المعمارية',range:[1917,1917],refs:['hejazStationArchitecture','cemalRailRouteQadam'],article:'hejaz-central-station-project-opening-date-records'},
  {year:'١٩١٨م',label:'أمران بالاستملاك على جانبي شارع جمال باشا في أيلول',range:[1918,1918],refs:['cemalRailRouteQadam'],article:'qadam-hajj-procession-and-central-station-plan'},
  {year:'٢٠٢٥م',label:'معاينة ورش محطة القدم وتسجيل شهادة عامل قطار',range:[2025,2025],refs:['qadamRailwayCondition','qadamRailwayLabor'],article:'qadam-railway-workshops-and-rolling-stock-2025'}
];
