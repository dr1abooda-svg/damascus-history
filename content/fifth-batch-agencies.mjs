const weberCatalog='https://refubium.fu-berlin.de/bitstream/handle/fub188/13795/12_13-WeberDamascus-Katalog4-GesuBisHotel.pdf?isAllowed=y&sequence=13';

export const agencySources = {
  weberAshshaAgency:['شتيفان فيبر، وكالة العشّا في باب البريد',weberCatalog+'#page=37','المدخل ٢٢٤، ص ٥٨٥–٥٨٦، الرسم ٧٥٧. تأريخ مرجّح للعمارة وتداول ملكية الوكالة ووصل محال الطابق العلوي.'],
  weberKahhalaAgency:['شتيفان فيبر، وكالة الكحّالة',weberCatalog+'#page=38','المدخل ٢٢٥، ص ٥٨٦، الرسم ٧٥٨ يعيّن موضع الوكالة ويبيّن شكل المخطط.'],
  weberMardamAgency:['شتيفان فيبر، وكالة مردم بك',weberCatalog+'#page=38','المدخل ٢٢٦، ص ٥٨٦–٥٨٧. السجل MSD S924/W132 لسنة ١٣٠٩هـ، وصور سنة ١٩١٨.'],
  weberMuradiAgency:['شتيفان فيبر، وكالة المرادي في العصرونية',weberCatalog+'#page=39','المدخل ٢٢٧، ص ٥٨٧. قيود شراء ١٣٠٥هـ و١٣١٠هـ، وإحالة إلى بيع خان العصرونية سنة ١١٤٥هـ.'],
  weberQudsiAgency:['شتيفان فيبر، وكالة القدسي عند الحميدية',weberCatalog+'#page=40','المدخلان ٢٢٨ و٢٢٩، ص ٥٨٨. السجل MSD S950/W205 لسنة ١٣١٠هـ، والشكل ٧٦١، وصور ١٩١٨.'],
  weberQudsiMarket:['شتيفان فيبر، سوق القدسي',weberCatalog+'#page=34','المدخل ٢١٨، ص ٥٨٢، الرسم ٧٥٢. توصيف المجمع التجاري وتواريخ نشأته المرجّحة.'],
  weberZindAgency:['شتيفان فيبر، وكالة زند الحديد',weberCatalog+'#page=41','المدخل ٢٣٠، ص ٥٨٩، الرسم ٧٦٢. وصف المدخل قرب العصرونية والحميدية وتوزيع الطوابق.'],
  weberGoldMarket:['شتيفان فيبر، سوق الصاغة القديم بجنوب الجامع',weberCatalog+'#page=35','المدخل ٢١٩، ص ٥٨٣، الرسم ٧٥٣. إحالة إلى قيد الملكية وإعادة البناء بعد حريق ١٨٩٣ والصورة الجوية.'],
  asruniyehMarketMap:['تقرير سورية إلى مركز التراث العالمي، مخطط أسواق العصرونية','https://whc.unesco.org/document/141066#page=4','رسم لأسماء الأسواق والأبنية شرقي القلعة يميز العصرونية الجديدة والقديمة والأسواق التابعة.']
};

export const agencyPlaces = [
  {id:'wakalat-al-ashsha',title:'وكالة العشّا عند باب البريد',aliases:['قيصرية العشا','وكالة العشا','Wakalat al-Ashsha'],description:'وكالة تجارية قرب باب البريد في مسح فيبر، يرتبط وصفها بإعادة تنظيم التجارة مطلع القرن العشرين.',refs:['weberAshshaAgency']},
  {id:'wakalat-al-kahhala',title:'وكالة الكحّالة',aliases:['وكالة الكحالة','Wakalat al-Kahhala'],description:'دار تجارة عند سوق الحرير والقيشاني، يحفظ فهرس فيبر مخططها ذا الأذرع المتقاطعة.',refs:['weberKahhalaAgency']},
  {id:'wakalat-mardam-bek',title:'وكالة مردم بك في الحميدية',aliases:['دار تجارة مردم بك','Wakalat Mardam Bek'],description:'مبنى تجاري يرد في موضع دكان أقدم في الفهرس العمراني لسوق الحميدية.',refs:['weberMardamAgency','weberQudsiAgency']},
  {id:'wakalat-al-muradi',title:'وكالة المرادي في العصرونية',aliases:['وكالة آل المرادي','Wakalat al-Muradi'],description:'عقار تجاري من البازلت سجّل فيبر مراحل شرائه وإعادة بنائه قرب نهاية القرن التاسع عشر.',refs:['weberMuradiAgency','asruniyehMarketMap']},
  {id:'khan-al-asruniyeh-historic',title:'خان العصرونية في قيد ١٧٣٢',aliases:['خان العصرونية','خان العصرونية القديم'],description:'خان ورد في بيع مؤرخ مع دكاكينه. يعرض فيبر احتمال مجاورته أو سلفيته لوكالة المرادي في موضعها.',refs:['weberMuradiAgency']},
  {id:'wakalat-al-qudsi-hamidiyya',title:'وكالة القدسي في الحميدية',aliases:['دار تجارة القدسي','وكالة آل القدسي','Wakalat al-Qudsi'],description:'وكالة متصلة بالحميدية وزقاق الفخر الرازي، يربط المسح تحولها بدار أقدم في الموضع نفسه.',refs:['weberQudsiAgency','weberMardamAgency']},
  {id:'suq-al-qudsi',title:'سوق القدسي',aliases:['سوق رفيق القدسي','Suq al-Qudsi'],description:'مجمع محلات ومكاتب مستقل في فهرس فيبر عن مدخلَي وكالتي القدسي.',refs:['weberQudsiMarket','weberQudsiAgency']},
  {id:'wakalat-zind-al-hadid',title:'وكالة زند الحديد',aliases:['وكالة زندالحديد','Wakalat Zind al-Hadid'],description:'دار تجارة قرب تقاطع العصرونية والحميدية، يؤرّخها المسح المعماري إلى نحو ١٩١٥م.',refs:['weberZindAgency','asruniyehMarketMap']},
  {id:'old-goldsmiths-market',title:'موضع سوق الصاغة القديم بجنوب الجامع',aliases:['سوق الصاغة القديم','Suq al-Sagha','سوق الصاغة بجنوب الجامع'],description:'موضع رصده فهرس فيبر في صورة جوية ووصف لبقايا السوق قرب القباقبية والقوافين.',refs:['weberGoldMarket','damascusMarketsEncyclopedia']}
];

export const agencyFamilies = [
  {id:'ashsha-bab-al-barid-agency',title:'آل العشّا في وكالة باب البريد',aliases:['العشا','العشّا','Al-Ashsha'],summary:'ملف لحضور آل العشّا في وكالة تجارية تظهر في فهرس دمشق لأوائل القرن العشرين.',places:['wakalat-al-ashsha','bab-al-barid'],articles:['ashsha-agency-bab-barid-shop-plan'],claims:[
    ['موثّق في سجل معماري','ينسب فيبر إنشاء الوكالة إلى باني من آل العشّا ويحتفظ بصورة ومخطط لبعض مستوياتها.', ['weberAshshaAgency']],
    ['قيد التحقيق','يُطلب قيد العقار لتعيين اسم الباني الشخصي وحصص الملاك اللاحقين وتواريخ انتقالها.', ['weberAshshaAgency','records']]
  ]},
  {id:'kahhala-silk-market-agency',title:'آل الكحّالة في وكالة سوق الحرير',aliases:['الكحالة','الكحّالة','Al-Kahhala'],summary:'تتبع بطاقة الأسرة وكالة الكحّالة وذكر بعض أفراد الأسرة في شراء لاحق بوكالة العشّا.',places:['wakalat-al-kahhala','wakalat-al-ashsha','khan-al-harir'],articles:['kahhala-agency-cross-plan'],claims:[
    ['موثّق في سجل معماري','ترد وكالة تجارية منسوبة إلى الكحّالة، يؤرّخها مسح فيبر إلى نحو ١٩١٥م.', ['weberKahhalaAgency']],
    ['موثّق بطريق النقل','يسمي فهرس وكالة العشّا الكحّالة ضمن أسر شارك أفراد منها في شراء لاحق. تُطلب معاملات البيع لتعيين كل مشترٍ.', ['weberAshshaAgency']]
  ]},
  {id:'mardam-bek-hamidiyya-shops',title:'آل مردم بك في تجارة الحميدية',aliases:['مردم بك','آل مردم','عبد القادر بن عثمان مردم بك','Mardam Bek'],summary:'ملف لوكالة الأسرة ودكان أسبق منها في الحميدية كما وثقهما فهرس فيبر وإحالته القضائية.',places:['wakalat-mardam-bek','suq-hamidiyya'],articles:['mardam-bek-hamidiyya-shop-to-agency'],claims:[
    ['موثّق بطريق النقل من قيد','يحيل فيبر إلى سجل مؤرخ بسنة ١٣٠٩هـ لدكان عبد القادر بن عثمان مردم بك.', ['weberMardamAgency']],
    ['موثّق في دراسة عمرانية','يؤرخ الفهرس الوكالة في موضع الدكان بعد حريق ١٩١٢ ويذكر ظهورها في تصوير سنة ١٩١٨.', ['weberMardamAgency']]
  ]},
  {id:'muradi-asruniyeh-agency',title:'بيت عبد الحسن بن صالح المرادي في العصرونية',aliases:['المرادي','آل المرادي','عبد الحسن المرادي','Al-Muradi'],summary:'يصل هذا الملف معاملتَي شراء معنيّتين بعبد الحسن بن صالح المرادي بوكالة العصرونية.',places:['wakalat-al-muradi','al-asruniyeh'],articles:['muradi-agency-staged-acquisition'],claims:[
    ['موثّق بطريق النقل من قيد','يذكر فيبر عبد الحسن بن صالح المرادي في عمليتي شراء لعقار الوكالة سنتي ١٨٨٨ و١٨٩٣ بحسب مقابلاته الميلادية.', ['weberMuradiAgency']],
    ['قيد التحقيق','تحتاج الصلة بفروع المرادي الأخرى أو بمحل السكن إلى مصدر يعيّن العلاقة، فيما تتصل القيود الحالية بعقار تجاري.', ['weberMuradiAgency','records']]
  ]},
  {id:'qudsi-hamidiyya-commercial-estates',title:'آل القدسي في عقارات الحميدية التجارية',aliases:['القدسي','آل القدسي','رفيق القدسي','Al-Qudsi'],summary:'يربط السجل بين دوْر ومحلات للقدسي في الحميدية وبين وكالة وسوق يميّزهما مصدر معماري واحد.',places:['wakalat-al-qudsi-hamidiyya','suq-al-qudsi','suq-hamidiyya'],articles:['qudsi-house-to-trade-agency','qudsi-market-offices-and-workshops'],claims:[
    ['موثّق بطريق النقل من قيد','يرد في مسح وكالة القدسي الكبرى وصف دار للأسرة مؤرّخ بسنة ١٣١٠هـ عند الحميدية.', ['weberQudsiAgency']],
    ['مرجّح في دراسة عمرانية','يربط فيبر سوق القدسي برفيق القدسي، ويطرح توقيتين محتملين لنشأة مجمع السوق.', ['weberQudsiMarket']]
  ]},
  {id:'zind-al-hadid-market-agency',title:'زند الحديد ووكالة العصرونية',aliases:['زند الحديد','زندالحديد','Zind al-Hadid'],summary:'بطاقة عقارية تبدأ من اسم صاحب الوكالة في فهرس فيبر وتستبقي ما يتصل بتعيين شخصه وعائلته للتحقيق.',places:['wakalat-zind-al-hadid','al-asruniyeh','suq-hamidiyya'],articles:['zind-al-hadid-agency-circulation'],claims:[
    ['موثّق في مسح معماري','تسمّي البطاقة زند الحديد في إنشاء مبنى قرب مفترق العصرونية والحميدية نحو ١٩١٥م.', ['weberZindAgency']],
    ['قيد التحقيق','تحتاج قراءة الاسم الكامل أو أسماء أقاربه وتحديد المهنة إلى قيد أو وثيقة إضافية.', ['weberZindAgency','records']]
  ]}
];

const study=(id,title,era,axis,summary,places,paragraphs,extra={})=>
  ({id,title,era,axis,summary,places,paragraphs,batch:5,...extra});

export const agencyStudies = [
  study('ashsha-agency-bab-barid-shop-plan','محال وكالة العشّا عند باب البريد','modern','العائلات والأعلام','تقابل مراحل إنشاء الوكالة ونقل ملكيتها مع تخطيط المتاجر في طابقها العلوي.',['wakalat-al-ashsha','bab-al-barid','suq-hamidiyya'],[
    ['يرجح فيبر، استنادًا إلى العمارة والصور، تأريخ وكالة العشّا بين نحو ١٩١٠ و١٩١٦. ويربطها باحتمال إعادة تنظيم ناحية باب البريد بعد حريق ١٩١٢.', ['weberAshshaAgency','hamidiyyaFireOttoman']],
    ['يسجّل وصف المبنى أبوابًا وسطية تصل بين محال في الطابق العلوي. ويوضح الرسم كيف توزعت مناطق الوصول والعرض وراء واجهات الممر القريب.', ['weberAshshaAgency']],
    ['ينسب السجل الباني إلى العشّا ويذكر شراءً لاحقًا شارك فيه أفراد من الكحّالة والكزبري والخطيب. ويحتاج توزيع الحصص وتواريخ انتقالها إلى عقود الشراء التي عينت أصحابها.', ['weberAshshaAgency','records']]
  ],{families:['ashsha-bab-al-barid-agency']}),
  study('kahhala-agency-cross-plan','مخطط وكالة الكحّالة بين القيشاني وسوق الحرير','modern','الآثار والعمارة','توضح المقارنة تخطيط وكالة الكحّالة على عقار أقدم وعلاقته بأمثلة العمارة التجارية المجاورة.',['wakalat-al-kahhala','khan-al-harir','wakalat-al-ashsha'],[
    ['يفهرس فيبر وكالة الكحّالة مبنى تجاريًا أقيم نحو ١٩١٥ على منشأة سابقة. ويُظهر الرسم جوار القيشاني وسوق الحرير وخان الحرير.', ['weberKahhalaAgency']],
    ['يقارن فيبر مخططها المتقاطع بمخطط وكالة العشّا. وتتيح المقارنة بين دارَي التجارة استكشاف توزيع إمكانات الوصول داخل عقارات السوق المكتظة.', ['weberKahhalaAgency','weberAshshaAgency']],
    ['يسجل الدليل وكالة الكحّالة عقارًا قائمًا في موضع يختلف عن وكالة العشّا، التي يذكر مشاركة أفراد من الأسرة في شرائها لاحقًا. وتُراجع حدود كل مبنى قبل نسبة أي متجر منهما.', ['weberKahhalaAgency','weberAshshaAgency']]
  ],{families:['kahhala-silk-market-agency']}),
  study('mardam-bek-hamidiyya-shop-to-agency','دكان عبد القادر مردم بك ووكالة الحميدية اللاحقة','modern','العائلات والأعلام','تفصل الدراسة زمن الدكان المثبت في القيد عن زمن دار التجارة التي قامت في موضعه.',['wakalat-mardam-bek','suq-hamidiyya','wakalat-al-qudsi-hamidiyya'],[
    ['يحيل فيبر إلى قيد مؤرخ بسنة ١٣٠٩هـ لدكان عبد القادر بن عثمان مردم بك. ويمثّل هذا القيد شاهدًا على النشاط التجاري في الموضع قبل حريق الحميدية سنة ١٩١٢.', ['weberMardamAgency','hamidiyyaFireOttoman']],
    ['يربط الفهرس دار تجارة مردم بك بإعادة البناء بعد الحريق ويرصدها في تصوير سنة ١٩١٨. ويصف صالتين للبيع في الطابق الأرضي مع مكاتب يسهل الوصول إليها من الخلف.', ['weberMardamAgency']],
    ['يوثق وصف العمارة اتصال الوكالة بالعقار الذي يسجله فيبر لآل القدسي. ويُحفظ هذا الاتصال بصفته علاقة عمرانية، وتُراجع العقود قبل استنتاج شراكة في التجارة.', ['weberMardamAgency','weberQudsiAgency']]
  ],{families:['mardam-bek-hamidiyya-shops'],featured:true}),
  study('muradi-agency-staged-acquisition','شراء وكالة المرادي في العصرونية على مرحلتين','ottoman','العائلات والأعلام','يسمي سجل العقار المشتري في مرحلتين تسبق إعادة البناء الذي يصفه فيبر.',['wakalat-al-muradi','al-asruniyeh','khan-al-asruniyeh-historic'],[
    ['يورد فيبر قيدين مؤرخين بسنتي ١٣٠٥هـ و١٣١٠هـ، وينسب شراء العقار على مراحل إلى عبد الحسن بن صالح المرادي. ويلي ذلك في وصفه إنشاء دار التجارة المعروفة باسم الوكالة.', ['weberMuradiAgency']],
    ['ترسم بطاقة الوكالة مبنى يطل على العصرونية وتصف بناءه بالبازلت. وتشبه بعض وحداته في طريقة توزعها القيصريات المعروفة بأماكن تجمع التجارة والإقامة.', ['weberMuradiAgency','asruniyehMarketMap']],
    ['يبقى تأريخ عمل كل جزء بعد الشراء منفصلًا عن تاريخ انتقال الملك. ولتحديد الجزء الذي اشتراه المرادي في كل توقيت يُراجع نص القيد ورسم حدود العقار.', ['weberMuradiAgency','records']]
  ],{families:['muradi-asruniyeh-agency']}),
  study('asruniyeh-khan-1732-sale-shahbandar-sabbagh','بيع خان العصرونية ودكاكينه سنة ١٧٣٢','ottoman','الحرف والأسواق والتجارة','يقدم القيد اسمَي طرفين وعدد الدكاكين في صفقة خان عثماني، مع ترجيح منفصل لموضعه.',['khan-al-asruniyeh-historic','wakalat-al-muradi','al-asruniyeh'],[
    ['ينقل مسح فيبر قيد بيع خان العصرونية مع ٣٩ دكانًا من صالح بن عبد الله الشهبندر إلى خضر بن عثمان الصباغ. يحيل المسح إلى السجل MSD S67/W997 من سنة ١١٤٥هـ.', ['weberMuradiAgency']],
    ['تدل الصفقة كما نُقلت على اتصال الخان بعدد من العقارات التجارية في تصرف واحد. ويبيّن الرجوع إلى أصل الحجة ما إذا كانت الحدود تفصل الدكاكين المحيطة عن وحدات داخل الخان.', ['weberMuradiAgency','records']],
    ['يقترح فيبر أن موضع الخان ربما سبق وكالة المرادي. ويتيح فهرس العصرونية متعدد التسميات اختيار الخرائط والمداخل اللازمة لمراجعة هذا التطابق.', ['weberMuradiAgency','asruniyehMarketMap']]
  ]),
  study('qudsi-house-to-trade-agency','دار القدسي عند الحميدية وتحولها إلى وكالة','modern','الأحياء والعمران','يربط مخطط الوكالة بوصف دار الأسرة ذات المدخلين، وبالمرحلة التي اتسع فيها استعمالها التجاري.',['wakalat-al-qudsi-hamidiyya','wakalat-mardam-bek','suq-hamidiyya'],[
    ['يفهرس فيبر دارًا لآل القدسي سنة ١٣١٠هـ لها مدخل من السوق ومدخل من زقاق الفخر الرازي، مع دكاكين تواجه الحميدية. ويعين في الموضع ذاته دار تجارة ظهرت في صور ١٩١٨.', ['weberQudsiAgency']],
    ['يعرض الفهرس تحول المبنى في الفترة التي أعقبت حريق ١٩١٢. ويسجل قاعات للبيع في الأسفل، ويورد بالمقابلة خبر استخدام صالة الطابق الأعلى مصرفًا ثم مطبعة في فترة الانتداب.', ['weberQudsiAgency','hamidiyyaFireOttoman']],
    ['يذكر فيبر محل بكداش من أمثلة وحدات الوكالة. يفيد هذا التعيين في فصل صلة أصحاب المحل بالبيع عن صلة آل القدسي بملكية العقار كما وجدها وصف المبنى.', ['weberQudsiAgency','weberMardamAgency']]
  ],{families:['qudsi-hamidiyya-commercial-estates']}),
  study('qudsi-market-offices-and-workshops','سوق القدسي ومكاتبه المرتفعة فوق ممر السوق','modern','الآثار والعمارة','تدرس بطاقة السوق المكاتب الممتدة فوق الممر وتقارن تاريخ المجمع بتاريخ العقارات المجاورة.',['suq-al-qudsi','suq-hamidiyya','wakalat-al-qudsi-hamidiyya'],[
    ['يفرد فيبر مجمع سوق القدسي ببطاقة رقم ٢١٨. ويصف محال واسعة متشابهة تتصل بها مكاتب علوية يمتد جزء منها فوق الشارع التجاري.', ['weberQudsiMarket']],
    ['ينسب الفهرس المجمع على سبيل الترجيح إلى رفيق القدسي، ويطرح تاريخًا حول ١٨٩٥ مرتبطًا بالمصرف العثماني أو تاريخًا أقرب إلى أعمال ما بعد حريق ١٩١٢.', ['weberQudsiMarket','hamidiyyaFireOttoman']],
    ['يُفصل السوق عن الوكالة الكبرى في الفهرس العمراني. وتتيح أرقام القطع والرسوم الواردة في البطاقات مقارنة مواضع الدكاكين المتصلة بكل عقار.', ['weberQudsiMarket','weberQudsiAgency']]
  ],{families:['qudsi-hamidiyya-commercial-estates']}),
  study('zind-al-hadid-agency-circulation','الممر العلوي في وكالة زند الحديد','modern','الآثار والعمارة','يقرأ المخطط كيف وصلت الحركة إلى طابقَي الوكالة عند مفترق سوقَين.',['wakalat-zind-al-hadid','al-asruniyeh','suq-hamidiyya'],[
    ['يؤرخ فيبر وكالة زند الحديد إلى نحو ١٩١٥م، ويضعها في موضع يتصل بالحميدية والعصرونية. ويبيّن المسح وجود محال واسعة في الطابق الأرضي.', ['weberZindAgency','asruniyehMarketMap']],
    ['يرسم المدخل ٢٣٠ إمكان الوصول إلى المستوى العلوي بممر طولي يقارنه فيبر بالصوفا في المخطط الداخلي. وتصلح المقارنة لقراءة الحركة بين الوحدات العلوية.', ['weberZindAgency']],
    ['يُحفظ اسم المنشئ في سجل الوكالة بالصيغة الواردة في المصدر. أما عمله التجاري وصلاته بالمتاجر التي شغلت الطوابق فيُطلب لها قيد إيجار أو وصف مؤرخ لأصحابها.', ['weberZindAgency','records']]
  ],{families:['zind-al-hadid-market-agency']}),
  study('old-goldsmiths-market-rebuilt-after-1893','سوق الصاغة القديم في أثر حريق ١٨٩٣ وصورة ١٩٣٣','modern','الآثار والعمارة','تُراجع مراحل سوق الصاغة بجنوب الجامع من بقايا العمارة وصورة جوية وتواريخ الحرائق.',['old-goldsmiths-market','ummayad-mosque','old-city'],[
    ['يربط فيبر إعادة تشييد سوق الصاغة بعد حريق ١٨٩٣ بأجزاء رآها من الأساسات والواجهات. وتسمح القواعد الحجرية التي وصفها بالبحث عن طراز بناء السوق في هذه المرحلة.', ['weberGoldMarket']],
    ['تثبت الصورة الجوية المؤرخة سنة ١٩٣٣ في الشكل ٧٥٣ موضع السوق الذي يعالجه الفهرس. ويورد الوصف حريقًا آخر سنة ١٩٥٩، فيمكن تقييد الصورة بمرحلة بين الحريقين.', ['weberGoldMarket']],
    ['تعدد موسوعة الآثار أسواق الذهب والحرف المحيطة بالجامع. ويُفهرس السوق الذي حدده فيبر وفق موقعه وصورته، وتحتاج صلته بمواضع الصاغة اللاحقة إلى توثيق انتقال المحال.', ['weberGoldMarket','damascusMarketsEncyclopedia']]
  ])
];

export const agencyEvents = [
  {year:'١١٤٥هـ / ١٧٣٢م',label:'بيع خان العصرونية مع دكاكينه في قيد المحكمة',range:[1732,1733],refs:['weberMuradiAgency'],article:'asruniyeh-khan-1732-sale-shahbandar-sabbagh'},
  {year:'١٩٣٣م',label:'صورة جوية لسوق الصاغة القديم جنوب الجامع',range:[1933,1933],refs:['weberGoldMarket'],article:'old-goldsmiths-market-rebuilt-after-1893'}
];
