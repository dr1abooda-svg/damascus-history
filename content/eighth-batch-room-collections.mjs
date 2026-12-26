export const roomCollectionSources = {
  dresdenRoomOpening:['وزارة الثقافة في ساكسونيا، افتتاح القاعة الدمشقية في درسدن','https://www.kt.smwk.sachsen.de/festakt-zur-eroeffnung-des-damaskuszimmers.html','بيان ٧ أيلول ٢٠٢٢. تواريخ صناعة الألواح واقتنائها وهبتها، وموضوعات معرض القصر الياباني.'],
  dresdenRoomConservation:['مؤسسة إرنست فون سيمنس الفنية، صون قاعة درسدن الدمشقية','https://www.ernst-von-siemens-kunststiftung.de/objekt/das-dresdner-damaskuszimmer-eine-komplexe-wand-und-deckenvert%C3%A4felung-aus-dem-19-jahrhundert.html','بيان المشروع حول طبقات الغراء والورنيش التي أضيفت عند التفكيك، وقراءة ما أمكن حفظه من الألوان.'],
  dresdenRoomParts:['متحف الإثنولوجيا في درسدن، دليل مبسّط للقاعة الدمشقية','https://japanisches-palais.skd.museum/fileadmin/userfiles/Museum_fuer_Voelkerkunde_Dresden/Bilder/Ausstellungen/2022/Dialog_unter_Gaesten_-_Das_Damaskuszimmer_im_Dresden_laedt_ein_/Flyer_DZ_leichte_Sprache_web.pdf#page=2','ص ٢، يصف ١١٣ قطعة، ورحلة أوستهاوس، وفتح الصناديق عام ١٩٩٧، وعرض الضيافة.'],
  shangriDamascusWalls:['متحف بلا حدود ومؤسسة دوريس ديوك، جدران وسقف القاعة الدمشقية في هونولولو','https://islamicart.museumwnf.org/database_item.php?id=object%3BEPM%3Bus%3BMus22%3B40%3Ben','تؤرخ البطاقة الألواح العثمانية في ١٧٥٠–١٨٠٠م، والإضافات في ١٩٥٣–١٩٥٤م.'],
  shangriSyrianRoom:['متحف بلا حدود ومؤسسة دوريس ديوك، ألواح القاعة السورية في هونولولو','https://islamicart.museumwnf.org/database_item.php?id=object%3BEPM%3Bus%3BMus22%3B38%3Ben','تأريخ ١٢٧١هـ ونسبة بعض القطع إلى دار منسوبة للقوتلي بصيغة الرواية، ومواد أكملها حرفيون في هاواي.']
};

export const roomCollectionPlaces = [
  {id:'dresden-damascus-room',title:'القاعة الدمشقية في القصر الياباني بدرسدن',aliases:['قاعة دمشق في درسدن','Damaskuszimmer','Japanese Palace Damascus Room'],description:'ألواح استقبال من دار دمشقية صنعت حوالَي ١٨١٠–١٨١١م. تبيّن سجلات المتحف مراحل الاقتناء والهبة والترميم والعرض.',refs:['dresdenRoomOpening','dresdenRoomParts','dresdenRoomConservation']},
  {id:'shangri-la-damascus-room',title:'القاعة الدمشقية في شانغري لا',aliases:['قاعة دمشق في هونولولو','Damascus Room Shangri La'],description:'عرض متحفي للجدران والسقف من عناصر دمشقية تعود إلى القرن الثامن عشر مع إضافات من خمسينيات القرن العشرين.',refs:['shangriDamascusWalls','metRoomSales']},
  {id:'shangri-la-syrian-room',title:'القاعة السورية في شانغري لا',aliases:['القاعة السورية في هونولولو','Syrian Room Shangri La','قاعة القوتلي المنسوبة في هاواي'],description:'عرض مستقل يضم أجزاء مؤرخة في ١٢٧١هـ وأجزاء صنعت في هاواي. ترد النسبة إلى بيت للقوتلي بصيغة الرواية في سجل المتحف.',refs:['shangriSyrianRoom']}
];

const study=(id,title,era,axis,summary,places,paragraphs,extra={})=>
  ({id,title,era,axis,summary,places,paragraphs,batch:8,...extra});

export const roomCollectionStudies = [
  study('dresden-room-damascus-hagen-1930','ألواح قاعة درسدن من دمشق إلى هاغن ثم درسدن','modern','السكان والهجرات والذاكرة','يتتبع السجل تاريخ صنع القاعة وشرائها ونقلها في صناديق، ثم هبتها إلى المتحف.',['dresden-damascus-room','old-city','damascus'],[
    ['يؤرخ البيان ألواح القاعة إلى نحو ١٨١٠–١٨١١م ويذكر أنها غطت قاعة استقبال في بيت دمشقي قرابة تسعة عقود. ويضع دليل المتحف رحلة كارل إرنست أوستهاوس إلى دمشق في ١٨٩٨، ويربط سجل المشروع البيع والنقل بسنة ١٨٩٩.', ['dresdenRoomOpening','dresdenRoomParts','dresdenRoomConservation']],
    ['اقتنى أوستهاوس الألواح لمتحفه في هاغن. بقيت الأجزاء مخزنة وفق الدليل، الذي يذكر عددها بوصفها ١١٣ قطعة، ثم وهبها الورثة في ١٩٣٠ لمتحف الإثنولوجيا في درسدن.', ['dresdenRoomParts','dresdenRoomOpening']],
    ['يسجل الأرشيف دمشق موضعًا للصنع والاستعمال وهاغن ودرسدن مرحلتين من الحفظ. ويظل اسم البيت الأصلي وعنوانه داخل المدينة قيد التحقيق في القراءة المتاحة للجمهور.', ['dresdenRoomOpening','dresdenRoomConservation']]
  ]),
  study('dresden-ajami-adhesive-and-varnish-conservation','غراء التغليف وورنيش النقل في ترميم قاعة درسدن','modern','الآثار والعمارة','يميّز ملف الصون بين أسطح الزخرفة المبكرة والطبقات التي أضيفت في زمن تفكيك القاعة.',['dresden-damascus-room','damascus'],[
    ['يذكر دليل المتحف أن الأجزاء بقيت في الصناديق عقودًا، وأن فتحها أعاد إلى البحث أسطحًا عليها آثار تغليف واتساخ ولواصق. بدأ العمل المنظم على مجموعة الألواح في ١٩٩٧ بحسب الدليل.', ['dresdenRoomParts']],
    ['تشرح مؤسسة المشروع أن طبقات من الغراء والورنيش أضيفت وقت التفكيك والنقل، وأن معالجتها أمكنت إظهار ألوان وزخارف كانت محجوبة. تُقرأ صور ما بعد الصون بحسب حالة الألواح عند إعادة العرض.', ['dresdenRoomConservation']],
    ['يذكر التقرير ورق المعدن والزخرفة النافرة والطلاء ضمن عناصر السطح الأصلية. وتظهر أهمية معرفة الطبقة المقصودة بالتنظيف عند مقارنة قاعة درسدن بدراسة طبقات القاعة الدمشقية في نيويورك.', ['dresdenRoomConservation','metRoomLayers']]
  ]),
  study('dresden-damascus-room-hosting-exhibition-2022','الضيافة الدمشقية في افتتاح قاعة درسدن سنة ٢٠٢٢','current','الفنون والحياة اليومية','يقرأ ملف المعرض كيف وُضعت قاعة البيت ضمن عرض عام يصحبها فيه دليل عن الصحن والضيافة.',['dresden-damascus-room','damascus'],[
    ['أعلن بيان ٧ أيلول ٢٠٢٢ عرض القاعة مرممة في القصر الياباني بدرسدن بعد نحو خمس وعشرين سنة من أعمال الصون. ويحدد البيان الجهة التي تعرضها داخل مجموعة متاحف درسدن.', ['dresdenRoomOpening']],
    ['يربط الدليل بين القاعة والصحن والنبات والنافورة في تنظيم الدار الدمشقية. ويفرد العرض مواد عن الضيافة في دمشق في القرن التاسع عشر ضمن محور أوسع لتجارب الاستقبال في البيوت والأماكن العامة.', ['dresdenRoomParts','dresdenRoomOpening']],
    ['يحفظ الأرشيف اسم المعرض وتاريخه بوصفهما سياق الاطلاع على القاعة اليوم. ويقارن القارئ إعادة تركيب الألواح بوظيفتها في الدار مستعينًا بسجل انتقالها وصور الحفظ.', ['dresdenRoomOpening','dresdenRoomConservation']]
  ]),
  study('shangri-la-damascus-room-panels-1953-54','الطبقتان الزمنيتان في جدران وسقف قاعة شانغري لا الدمشقية','modern','الآثار والعمارة','تحدد بطاقة الحفظ مدى تأريخ خشب العجمي الدمشقي وتاريخ ألواح أضيفت عند إعادة تركيب العرض.',['shangri-la-damascus-room','met-damascus-room','damascus'],[
    ['تضع بطاقة جدران وسقف القاعة الدمشقية الألواح العثمانية بين ١٧٥٠ و١٨٠٠م. وتفرد لبعض الأجزاء تاريخ ١٩٥٣–١٩٥٤م، وهو ما يجعل تاريخ القسم المضاف قابلًا للفهرسة مع مواد الغرفة التاريخية.', ['shangriDamascusWalls']],
    ['يصف الفهرس أربع واجهات داخلية وسقفًا مزخرفين بالعجمي وورق المعدن والطلاء الشفاف. ويقرأ هذا العرض بصفته إعادة ترتيب في مقر اقتناء حديث، فتُسند تفاصيل كل جزء إلى رقم حفظه أو دراسة الاقتناء.', ['shangriDamascusWalls']],
    ['تذكر دراسة المتروبوليتان وجود قطع من مجموعة أخرى انتقلت إلى شانغري لا. تُقرأ صلتها من خلال وصف القطعة والعقد الذي يسمّيها، ويُبحث رقمها قبل إلحاقها بأي من قاعتي العرض المتجاورتين في فهارس المؤسسة.', ['metRoomSales','shangriDamascusWalls','shangriSyrianRoom']]
  ]),
  study('shangri-syrian-room-quwatli-attribution','القاعة السورية المؤرخة في ١٢٧١هـ ورواية نسبتها إلى القوتلي','modern','العائلات والأعلام','تتبع الدراسة الفرق بين تأريخ الخشب، ونقل نسبة الملكية، وإكمال أجزاء العرض في هاواي.',['shangri-la-syrian-room','bayt-quwatli','damascus'],[
    ['تؤرخ بطاقة القاعة السورية في هونولولو الألواح إلى ١٢٧١هـ/١٨٥٤–١٨٥٥م، وتذكر أن دوريس ديوك اقتنت عددًا من العناصر في أواخر السبعينيات. تحفظ الدراسة هذين التاريخين في حقلي الصنع والاقتناء.', ['shangriSyrianRoom']],
    ['تنقل البطاقة قولًا إن بعض المكونات جاءت من دار للقوتلي. وتذكر أن حرفيين في هاواي أنجزوا عناصر جديدة أُدمجت مع الخشب التاريخي عند تركيب العرض.', ['shangriSyrianRoom']],
    ['يؤرخ ملف البيت المعروف باسم القوتلي في دمشق بناءه إلى ١٨٦٨. تبقى صلة ألواح هونولولو بهذا العقار أو ببيت آخر منسوب إلى الاسم موضوع تحقيق يعتمد على تسلسل الملكية وتفاصيل نقل كل مجموعة.', ['shangriSyrianRoom','nizamWorks']]
  ],{families:['quwatli-household']})
];

export const roomCollectionEvents = [
  {year:'١٨١٠–١٨١١م',label:'تأريخ صنع ألواح القاعة المعروضة في درسدن',range:[1810,1811],refs:['dresdenRoomOpening','dresdenRoomConservation'],article:'dresden-room-damascus-hagen-1930'},
  {year:'١٩٣٠م',label:'هبة ألواح قاعة دمشق إلى متحف الإثنولوجيا في درسدن',range:[1930,1930],refs:['dresdenRoomParts','dresdenRoomOpening'],article:'dresden-room-damascus-hagen-1930'},
  {year:'أيلول ٢٠٢٢م',label:'افتتاح عرض القاعة الدمشقية في القصر الياباني',range:[2022,2022],refs:['dresdenRoomOpening'],article:'dresden-damascus-room-hosting-exhibition-2022'}
];
