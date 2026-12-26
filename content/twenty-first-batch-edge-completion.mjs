const study = (id,title,era,axis,summary,places,paragraphs,extra={}) =>
  ({id,title,era,axis,summary,places,paragraphs,batch:21,...extra});

export const edgeCompletingSources = {
  ibnAsakirBarzehAbraham:['ابن عساكر، تاريخ دمشق، برزة في ترجمة إبراهيم','https://ablibrary.net/book_content/b/6296/164?lang=ar','ص ١٦٤. خبر مولد منسوب إلى برزة وتعقيب المصنّف عن كوثى.'],
  ibnAsakirDihyaResidence:['ابن عساكر، تاريخ دمشق، ترجمة دحية الكلبي','https://ablibrary.net/book_content/b/6307/201?lang=ar','ص ٢٠١، ترجمة ٢٠٧٢. ذكر المنزل في قرية المزة.'],
  shihabiMusajjafDome:['قتيبة الشهابي، قبة المسجّف','https://books.rafed.net/view/2778/page/113','معجم دمشق التاريخي، يعيّن موقع القبة في شرقي المزة.'],
  orobaaMusajjafBiographies:['عروبة، تربة ابن المسجّف في التراجم','https://www.orobaa.com/news/article/88842','ينقل عن فوات الوفيات، ويسمي زكي الدين ابن عبد الرحمن ويؤرخ وفاتهما.'],
  badranMusajjafBurial:['عبد القادر بدران، تربة المسجّف','https://turath.io/book/6710?page=351','منادمة الأطلال، ص ٣٥٢. ينقل عن الذهبي وفاة عبد الرحمن سنة ٦٣٥هـ ودفنه عند ولده بالمزة.'],
  shihabiRabwehOppositeDomes:['قتيبة الشهابي، قبتا بشّار وسيّار','https://lib.rafed.net/view.php?b_id=2778&page=101&type=c_fbook','باب القاف. الأولى على جبل المزة والثانية على طرف قاسيون المطل على الخانق.'],
  barzehDraft2021:['ذا سيريا ريبورت، مسودات التنظيم في برزة وتشرين','https://hlp.syria-report.com/hlp/new-draft-zoning-plan-in-polarised-damascus-district/','١٠ شباط ٢٠٢١. يصف برزة البلد ومشروعات الإسكان وينقل تصريح مدير التنظيم.'],
  mazzeh86Ownership2025:['ذا سيريا ريبورت، نزاع على ملكية الأرض في المزة ٨٦','https://hlp.syria-report.com/hlp/land-ownership-dispute-emerges-over-damascus-informal-mazzeh-86-settlement/','حزيران ٢٠٢٥. بيان محلي وسياق نشوء الحي واختلاف وثائق السكن.'],
  mazzehSyriaReportComparative2025:['ذا سيريا ريبورت، تحولات الملكية والتخطيط في أطراف دمشق','https://hlp.syria-report.com/hlp/ownership-planning-and-population-transformations-in-damascus-informal-settlements-and-their-impact-on-womens-rights/','القسم الخاص بالمزة ٨٦، عن أوراق السكن وظروف السفح بعد ٢٠٢٤.'],
  damascusInsurgentNeighborhood2026:['ترانزاكشنز، نشوء الأحياء الطرفية في الانتفاضة السورية','https://rgs-ibg.onlinelibrary.wiley.com/doi/10.1111/tran.70120','تستعيد الدراسة نشوء المزة ٨٦ وعش الورور في السبعينيات.'],
  mazzeh86RetainingWallThawra:['الثورة، مشروع جدار استنادي في المزة ٨٦','https://archive.thawra.sy/?p=705491','وصف مديرية الإشراف بالمحافظة لبدء الأعمال وأهدافها عند المنحدر.'],
  alwazDummarCooperatives:['هلال العوّاز، مشروع دمر وتجمّع التعاونيات','https://pubdata.leuphana.de/bitstreams/deed5924-d7c7-47cb-bdc1-476f9ca7b924/download#page=125','يؤرخ نشوء المشروع في السبعينيات والتوسعة البلدية حتى ٢٠١١.'],
  jicaDamascusZonePopulation2008:['الوكالة اليابانية للتعاون الدولي، تغير توزيع السكان حسب المنطقة','https://openjicareport.jica.go.jp/pdf/11880630_02.pdf#page=100','الجدول 6.5، ص ٦-١٢. يميّز الأعداد التاريخية حتى ٢٠٠٤ من أرقام التخطيط بين ٢٠١٠ و٢٠٢٥.'],
  dummarPlot2141Sana:['سانا، إيضاح نطاق تعديل في دمر الشرقية','https://sana.sy/governorates/2327950/','إعلان 4/53/أ والعقار ٢١٤١، وإحالة إلى قرار ٩ أيلول ٢٠٢٥.'],
  dummarPlotsAuctionSana:['سانا، إعلان مقاسم سكنية وتجارية في مشروع دمر','https://sana.sy/locals/2380551/','يذكر مكان تقديم الطلب في ديوان التجمع التعاوني السكني.'],
  shamViewSana2026:['سانا، أولى مراحل شام فيو ومواعيده المعلنة','https://sana.sy/services/2587014/','بين ضاحية قدسيا ومشروع دمر، مع بداية تسليم متوقعة سنة ٢٠٢٩.'],
  dummarSomariyehTreesSana:['سانا، أعمال الحدائق على طريق مشروع دمر','https://sana.sy/governorates/damascus/2224233/','إفادة مشرف الحدائق عن أعمال الغرس بجانب طريق السومرية ومشروع دمر.'],
  yaqutKafrsusiya:['ياقوت الحموي، معجم البلدان، كفرسوسية','https://ketabonline.com/ar/books/10735/read?page=1963&part=4','ج ٤ ص ٤٦٧، اسم القرية والنسبة وأمثلة من طبقات المحدثين.'],
  ibnAthirKafrsusi:['ابن الأثير، اللباب في تهذيب الأنساب، الكفرسوسي','https://ablibrary.net/book_content/b/7753/103','ص ١٠٣، يضبط النسبة ويذكر أبا القاسم إمام جامع دمشق.'],
  kafrSousehMunicipality1934:['التاريخ السوري المعاصر، كفرسوسة وخبر إحداث البلدية','https://syrmh.com/2025/10/11/%D9%83%D9%81%D8%B1%D8%B3%D9%88%D8%B3%D8%A9/','خبر صدور مرسوم سنة ١٩٣٤. يحتاج تعيين رقمه ونصه إلى نسخة من الوثيقة.'],
  decree66Archive:['ذا سيريا ريبورت، بطاقة المرسوم ٦٦ لعام ٢٠١٢','https://hlp.syria-report.com/hlp/decree-no-66-of-2012-on-the-establishment-of-two-development-zones-in-damascus/','عنوان المرسوم عن إحداث منطقتين تنظيميتين وتاريخه في الفهرس.'],
  decree66SnhrArabic:['الشبكة السورية لحقوق الإنسان، قراءة المرسوم ٦٦','https://snhr.org/arabic/wp-content/uploads/sites/2/2023/05/R230415A-2.pdf#page=17','ص ١٧ الرقمية، يعرض المنطقتين وإجراءات معالجة الملكية في التقرير.'],
  greenTabuMarotaJuly2026:['ذا سيريا ريبورت، التظلمات في ماروتا وباسيليا','https://hlp.syria-report.com/hlp/green-tabu/analysis-green-tabu/marota-and-basilia-reparation-and-the-limits-of-fairness/','تحليل ٢٠٢٦ لحدود التدابير المعلنة في حالات من المنطقتين.'],
  ibnBattutaQadamMosque:['ابن بطوطة، تحفة النظار، مسجد الأقدام','https://www.masaha.org/book/view/3962/page/401','ج ١ ص ٤٠١. ذكر الطريق الجنوبي والأوقاف والروايات عن الموضع.'],
  shihabiQadamVillage:['قتيبة الشهابي، معجم دمشق التاريخي، القدم','https://lib.rafed.net/view.php?b_id=2778&type=c_fbook','باب القاف. موقع القرية من الميدان وتحولها إلى حي.'],
  shihabiYalbughaQadam:['قتيبة الشهابي، معجم دمشق التاريخي، قبة يلبغا','https://lib.rafed.net/view.php?b_id=2778&page=101&type=c_fbook','ينسب القبة إلى يلبغا سنة ٧٤٧هـ ويعينها أمام زاوية العسالي.']
};

export const edgeCompletingPlaces = [
  {id:'mezzeh-musajjaf-tomb',title:'تربة ابن المسجّف شرقي المزة',aliases:['قبة المسجف','قبة الشيخ عبد الرحمن'],description:'موضع تاريخي قرب بساتين المزة وكفرسوسة يرد في التراجم ومعجم الشهابي.',refs:['shihabiMusajjafDome','badranMusajjafBurial','orobaaMusajjafBiographies']},
  {id:'barzeh-housing-and-prefab',title:'مساكن برزة ومساكن مسبق الصنع',aliases:['مساكن برزة','برزة مسبق الصنع'],description:'مشروعا إسكان في برزة يذكرهما تقرير التخطيط بعد وصف النواة القديمة.',refs:['barzehDraft2021','damascusCensus2004Copy']},
  {id:'barzeh-ush-al-warwar-and-tishreen',title:'عش الورور وتشرين في جوار برزة',aliases:['عش الورور','حي تشرين'],description:'اسما حيين في وصف توسع برزة وتقارير المسودات التنظيمية.',refs:['barzehDraft2021','barzehQabounJobarReturn2020']},
  {id:'mezzeh-86-neighborhood',title:'المزة ٨٦ في دراسات السكن والسفح',aliases:['مزة 86','حي ٨٦','Mazzeh 86'],description:'حي يرتبط بنمو سكني على السفح وبأعمال خدمية تصفها تقارير معاصرة.',refs:['mazzeh86Ownership2025','mazzeh86RetainingWallThawra']},
  {id:'dummar-cooperative-development',title:'التجمّع التعاوني السكني في مشروع دمر',aliases:['مشروع دمر','الشام الجديدة','Dummar Project'],description:'مشروع إسكان مهني وتعاوني في غرب دمشق توسع على مراحل.',refs:['alwazDummarCooperatives','bianquisGhoutaGrowth1970s','dummarPlotsAuctionSana']},
  {id:'qadam-steps-mosque',title:'مسجد الأقدام في قرية القدم',aliases:['مسجد القدم','مسجد الأقدام','القدم'],description:'موضع على طريق خروج دمشق جنوبًا، ذكره الرحالة ومعجم المواضع على مستوى القرية.',refs:['ibnBattutaQadamMosque','shihabiQadamVillage']},
  {id:'qadam-yalbugha-dome',title:'قبة يلبغا عند مدخل القدم',aliases:['قبة يلبغا','زاوية العسالي'],description:'معلم عند المدخل الجنوبي يعين الشهابي موقعه النسبي أمام زاوية العسالي.',refs:['shihabiYalbughaQadam','shihabiQadamVillage']}
];

export const edgeCompletingFamilies = [
  {id:'al-musajjaf-family-mezzeh',title:'ابن المسجّف وولده في تربة المزة',aliases:['ابن المسجف','عبد الرحمن بن أبي القاسم','زكي الدين أبو القاسم','الكناني العسقلاني'],summary:'توثّق البطاقة صلة الأبوة والدفن في المزة بحسب النقل عن الذهبي وقراءة فوات الوفيات.',places:['mezzeh-musajjaf-tomb','mezzeh'],articles:['mezzeh-al-musajjaf-mausoleum-toponym-scholar'],claims:[
    ['موثّق بطريق النقل','ينقل ابن بدران عن الذهبي وفاة عبد الرحمن سنة ٦٣٥هـ ودفنه عند ولده في المزة.',['badranMusajjafBurial']],
    ['منقول في قراءة معاصرة','يسمي التقرير زكي الدين أبا القاسم ويؤرخ وفاته في ٦١٥هـ، في سياق استعراض ترجمة الأب.',['orobaaMusajjafBiographies']],
    ['قيد التحقيق','تثبت الإحالتان بنوةً محددة. تتطلب صلات فروع أخرى وثائق تعيّنها.',['badranMusajjafBurial','shihabiMusajjafDome']]
  ]}
];

export const edgeCompletingStudies = [
  study("barzeh-ibn-asakir-two-readings-of-maqam","برزة ومقام إبراهيم في روايتين عند ابن عساكر","medieval","السكان والهجرات والذاكرة","يقارن خبر مولد منسوبًا إلى برزة بتعقيب المصنّف على ما صح عنده.",["barzeh-damascus","ghouta"],[
    ["يورد تاريخ دمشق رواية تنسب مولد إبراهيم إلى قرية برزة في جبل قاسيون، بسند يرفعه إلى ابن عباس. وتثبت الرواية ورود اسم برزة في سياق تقليد محلي عن الموضع، وهو ما تحفظه بطاقة الحي في باب الذاكرة.",["ibnAsakirBarzehAbraham"]],
    ["يعقب ابن عساكر بأن المولد كان في كوثى بحسب ما رآه صحيحًا، ويربط المقام بمرور إبراهيم وصلاته بحسب الخبر الذي أورده. تُقرأ الجملتان جنبًا إلى جنب حتى لا يضيع موقف المصنف عند الاقتباس من الرواية.",["ibnAsakirBarzehAbraham"]],
    ["يرد اسم برزة البلد في تقرير السكن الحديث على مستوى النواة، ويظهر برزة على مستوى الضاحية في أوراق القرن العشرين. يبقى تحديد موضع المقام التاريخي تابعًا لشواهد الأبنية والنقوش المؤرخة.",["barzehDraft2021","ibnAsakirBarzehAbraham"]]
  ]),
  study("mezzeh-dihya-residence-in-ibn-asakir","منزل دحية الكلبي في خبر المزة عند ابن عساكر","medieval","السكان والهجرات والذاكرة","يوثق ورود اسم قرية المزة في ترجمة دحية الكلبي ويفسر حدود شهادة الإقامة.",["mezzeh-old-locality","mezzeh"],[
    ["يقدم ابن عساكر دحية بن خليفة الكلبي في ترجمة ضمن من اسمهم دحية، ثم يصل خبره باليرموك والإقامة في دمشق. وفي سياق الخبر يعين قرية المزة موضعًا لمنزله.",["ibnAsakirDihyaResidence"]],
    ["وصف القرية يضع النواة السكنية في المجال الدمشقي بحسب صياغة المصدر. ولا ترد في الجملة حدود للعقار أو مسافة من طريق المزة الحديث، ولذلك يُفهرس الخبر تحت القرية واسم صاحب الترجمة.",["ibnAsakirDihyaResidence"]],
    ["تعطي بطاقة الاسم الحديث موضعًا مرجعيًا للمزة القديمة، وتبقى دراسة استمرار العمران وتعيين بيت بعينه رهينة شاهد جغرافي أو عقاري مستقل.",["oldMazzehGeoCoordinate","ibnAsakirDihyaResidence"]]
  ]),
  study("mezzeh-al-musajjaf-mausoleum-toponym-scholar","تربة ابن المسجّف شرقي المزة في المعجم والتراجم","medieval","السكان والهجرات والذاكرة","يربط التربة باسم الأب والابن ويحدد موقعها النسبي وفق معجم دمشق التاريخي.",["mezzeh-musajjaf-tomb","mezzeh"],[
    ["يضع قتيبة الشهابي قبة المسجّف فوق التربة في شرق المزة ويقرّب موضعها بالرجوع إلى شارع ١٧ نيسان ومستشفى الأسد الجامعي. يستخدم الأرشيف هذا الوصف على مستوى الجهة والمعلم.",["shihabiMusajjafDome","badranMusajjafBurial"]],
    ["ينقل ابن بدران عن الذهبي وفاة عبد الرحمن ابن المسجّف في ذي الحجة سنة ٦٣٥هـ ودفنه عند ولده بالمزة. وتسمي قراءة منشورة لفوات الوفيات الابن زكي الدين أبا القاسم وتؤرخ وفاته سنة ٦١٥هـ. يسند كل مصدر الجزء الذي يورده من الخبر.",["orobaaMusajjafBiographies","badranMusajjafBurial"]],
    ["تتفاوت دلالة تاريخ الوفاة وتاريخ بناء التربة، وقد يتغير وضع المبنى مع أعمال الطريق. يتطلب تأريخ مادة البناء قراءة معمارية أو نصًا يخص إنشاءه.",["orobaaMusajjafBiographies","shihabiMusajjafDome"]]
  ],{families:['al-musajjaf-family-mezzeh']}),
  study("mezzeh-rabweh-bashshar-sayyar-opposed-slopes","قبتا بشّار وسيّار على جانبي خانق الربوة","medieval","الأحياء والعمران","يستعيد وصف الضفتين ويؤرخ درجة تعيين كل قبة في معجم الشهابي.",["al-rabweh","mezzeh"],[
    ["يضع معجم الشهابي قبة بشّار على الجبل الجنوبي المشرف على خانق الربوة، ويصفها بقبالة قبة سيّار. كما يسجل اسمًا محليًا للمغارة في هذا الموضع ويدون اندثار المبنى عند إعداد المعجم.",["shihabiRabwehOppositeDomes"]],
    ["يضع المعجم قبة سيّار على الطرف الغربي لقاسيون ويذكر بقاءها وقت الوصف. أما صلتها بمرصد أقدم فتأتي في صيغة ترجيح تاريخي، تُحفظ بوصفها فرضية يمكن مقارنتها بمصادر الرصد القديمة.",["shihabiRabwehOppositeDomes"]],
    ["تساعد جهة كل قبة في قراءة الخانق ومجرى بردى ومعابر الضفتين. يعرض الأطلس الربوة مع مسارات المياه الحديثة، وتظل مواضع القبتين في حدود الوصف التاريخي.",["bianquisBranches","shihabiRabwehOppositeDomes"]]
  ]),
  study("barzeh-housing-and-prefabrication-1970s-1980s","مساكن برزة ومسبق الصنع في سبعينيات وثمانينيات القرن العشرين","modern","الأحياء والعمران","يقرأ الفرق بين اسمَي مجمعين سكنيين قريبين من برزة البلد.",["barzeh-housing-and-prefab","barzeh-damascus"],[
    ["يعرض تقرير شباط ٢٠٢١ تاريخ إنشاء مساكن برزة ومجمع مسبق الصنع في السبعينيات والثمانينيات. ويضع إنشاءهما في سياق استعمال أراضٍ كانت تُحسب على برزة.",["barzehDraft2021"]],
    ["يظهر اسم مسبق الصنع في التقرير بوصفه موضعًا له دلالة إنشائية، بينما يرد اسم مساكن برزة في التفريغ التعدادي منفصلًا عن برزة البلد. يستلزم تحديد كيفية إدراج مسبق الصنع في ٢٠٠٤ مفتاحًا جغرافيًا للجدول.",["damascusCensus2004Copy"]],
    ["يجمع الأرشيف المشروعين في بطاقة سياق الإسكان، ويبيّن التاريخ التقريبي على مستوى المرحلة. ينتظر تعيين حدود الأبنية ومواعيد إشغالها سجلات المؤسسة أو الصور المؤرخة.",["damascusCensus2004Copy","barzehDraft2021"]]
  ]),
  study("barzeh-ush-al-warwar-tishreen-local-names","عش الورور وتشرين عند طرف برزة البلد","modern","السكان والهجرات والذاكرة","يسجل ظهور الحيين في تقرير سكني ويقابلهما بأسماء الصفوف التعدادية.",["barzeh-ush-al-warwar-and-tishreen","barzeh-damascus"],[
    ["يرجع تقرير شباط ٢٠٢١ بدء نمو عش الورور وتشرين عند برزة البلد إلى السبعينيات. ويسميهما في وصف التحول من قرية إلى مجموعة أحياء متجاورة في شمال دمشق.",["barzehDraft2021"]],
    ["يظهر الاسمان في تفريغ تعداد ٢٠٠٤، حيث يرد «الحرية_عش الورور» بعدد ٢٠٬٤٥٨ و«تشرين» بعدد ٥٣٬٢٢٨. يحصي كل صف وحدة طُبعت بهذا الاسم؛ والتجاور الذي يصفه التقرير لا يكفي لإسنادهما إلى تجميع إداري واحد.",["damascusCensus2004Copy"]],
    ["يعرض الدليل الاسمين مع برزة على مستوى العلاقات بين المواضع. ويتطلب وصف حدود كل تجمع في سنة محددة لوحة رسمية أو مسحًا ميدانيًا يمكن مضاهاة حدوده.",["damascusCensus2004Copy","barzehDraft2021"]]
  ]),
  study("barzeh-draft-zoning-february-2021-stage","مسوّدتا تنظيم برزة وتشرين في تصريحات شباط ٢٠٢١","current","الحكم والإدارة والسياسة","يؤرخ التصريح عن درجة إعداد مشروعَي تنظيم في شمال دمشق.",["barzeh-damascus","barzeh-ush-al-warwar-and-tishreen"],[
    ["نقل تقرير منشور في ١٠ شباط ٢٠٢١ تصريحًا إذاعيًا سابقًا عن اقتراب إعداد مسودة لبرزة تشمل عش الورور، والعمل على مسودة أخرى لتشرين. لكل مسار صيغة زمنية في التصريح.",["barzehDraft2021"]],
    ["كانت تغطية تشرين الأول ٢٠٢٠ قد جمعت برزة مع القابون وجوبر في سياق زيارة وفحص الأبنية. توضح مقارنة الخبرين كيف ظهر في الأول موضوع تأهيل المباني وفي الثاني موضوع إعداد التصور التنظيمي.",["barzehQabounJobarReturn2020"]],
    ["يحفظ السجل عنوان كل مشروع وصفته وتاريخه، ويمكن إلحاق قرار التصديق أو لوحة منشورة عند العثور عليهما.",["barzehQabounJobarReturn2020","barzehDraft2021"]]
  ]),
  study("barzeh-550-hectares-report-versus-observation-window","مساحة برزة الوصفية وحدودها في تقرير ٢٠٢١","current","الأحياء والعمران","يوضح نطاق رقم المساحة الصحفي وطريقة مقارنته بنافذة الرصد.",["barzeh-damascus","damascus-wsf-study-window"],[
    ["يصف تقرير ٢٠٢١ مجال برزة بحوالي ٥٥٠ هكتارًا، أي ٥٫٥ كم² في التحويل الحسابي، ويذكر النواة القديمة ومشروعات الإسكان والأحياء المجاورة. ويعود زمن الوصف إلى التقرير.",["barzehDraft2021"]],
    ["تغطي نافذة برزة في الأطلس مستطيلًا هندسيًا ذا أبعاد ثابتة. تُسند كل خلية فيها إلى عام اكتشاف العمران، ولهذا يمكن أن تعبر النافذة حدودًا يستعملها واضع التقرير لتعيين المنطقة.",["damascusWsfTile36_32"]],
    ["يحفظ الأرشيف الرقم الصحفي ومساحة البصمة المصنفة بوحدتيهما وحدودهما. المقارنة الدقيقة تحتاج مضلع المنطقة في السنة المقصودة وقص الشبكة على ذلك المضلع.",["damascusWsfTile36_32","barzehDraft2021"]]
  ]),
  study("mazzeh-86-growth-1970s-housing-names","المزة ٨٦ في دراسات نشوء السكن عند السفح","modern","السكان والهجرات والذاكرة","يوثق تسمية الحي وتاريخه السكني من مصدر صحفي ودراسة أكاديمية.",["mezzeh-86-neighborhood","mezzeh"],[
    ["تضع دراسة عن تحولات أحياء دمشق أول نمو للمزة ٨٦ في السبعينيات، ضمن سكن أسر قدم بعضها من خارج المدينة. ويقدم التقرير الصحفي سياقًا لظهور الاسم المحلي مع بدايات البناء.",["mazzeh86Ownership2025"]],
    ["توسع الحي في السفح خارج مسارات الإسكان المعتادة في ضواحٍ أخرى. تُقرأ هذه الرواية على مستوى نشوء التجمع وأوضاع السكن في وقت معلوم، وتُحفظ حياة السكان المعاصرين في مصادر تخص تجاربهم.",["damascusInsurgentNeighborhood2026"]],
    ["يحمل رقم ٨٦ دلالة على اسم حي في هذه البطاقة؛ ويعطي أطلس لاندسات تغير البصمة العمرانية في نافذة المزة منذ ١٩٨٥. تسند كل مادة حقبة ونوعًا مختلفًا من الشاهد.",["damascusInsurgentNeighborhood2026","mazzeh86Ownership2025"]]
  ]),
  study("mazzeh-86-allegations-and-housing-documents-2025","المزة ٨٦ في تقرير وثائق السكن والملكية سنة ٢٠٢٥","current","السكان والهجرات والذاكرة","يؤرخ تداول بيان محلي ويقيده بوصفه ادعاءً منسوبًا في تقرير صحفي.",["mezzeh-86-neighborhood","mezzeh-old-locality"],[
    ["يتتبع تقرير حزيران ٢٠٢٥ تداول بيان محلي يتناول ملكية الأرض في المزة ٨٦. يعطي التقرير مصدر الكلام كما عُرّف وقت النشر، ولا يوثق الأرشيف دعاوى عقارية تخص أفرادًا من خلال البيان.",["mazzeh86Ownership2025"]],
    ["يتناول تقرير مقارن تفاوت الوثائق لدى السكان، ويشرح أن وضع بعض الأسر لا يتضح من شكل البناء أو عمره. وتبقى شهادة ملكية منزل أو أرض مسألة تتطلب سجلًا يخص ذلك العقار.",["mazzehSyriaReportComparative2025"]],
    ["تسجل الدراسة انعكاس غياب الوثائق في نقاش السكن خلال تلك السنة، مع فصل قراءة الوضع العمراني من حالة الملكية الفردية.",["mazzehSyriaReportComparative2025","mazzeh86Ownership2025"]]
  ]),
  study("mazzeh-86-retaining-wall-public-works-announcement","أعمال الجدار الاستنادي في المزة ٨٦ كما وصفتها الصحافة","current","الحكم والإدارة والسياسة","يوثق شروع البلدية في عمل إنشائي محلي وفق خبر منسوب إليها.",["mezzeh-86-neighborhood","mezzeh"],[
    ["نشرت صحيفة الثورة إفادة من مديرية الإشراف بالمحافظة عن تنفيذ جدار استنادي في منطقة مزة ٨٦. وتصف الإفادة الغرض من المشروع وعلاقته بالانحدار والطريق والمرافق القريبة.",["mazzeh86RetainingWallThawra"]],
    ["يدون تقرير السكن الصعوبات المرتبطة بالانزلاقات وبعض إجراءات الإخلاء السابقة كما وصفها. الإفادتان تصلحان لتأريخ ظهور المشكلة والعمل المعلن لمعالجتها في مستوى الحي.",["mazzehSyriaReportComparative2025"]],
    ["عندما تتاح متابعة مؤرخة يضاف إليها سجل انتهاء الأشغال أو دخول المرفق في الخدمة. ويظل نجاح المعالجة في كل موقع منوطًا ببيانات هندسية مستقلة.",["mazzehSyriaReportComparative2025","mazzeh86RetainingWallThawra"]]
  ]),
  study("dummar-new-damascus-syndicate-project-and-extension","تجمّع النقابات في مشروع دمر وامتداد الشام الجديدة","modern","الأحياء والعمران","يعيد بناء تسلسل المشروع من المبادرة التعاونية إلى التوسعة البلدية.",["dummar-cooperative-development","dummar"],[
    ["يرجع العوّاز فكرة مشروع دمر إلى اتحاد للنقابات المهنية في السبعينيات، ويصف المشروع في إطار كتاب عن سياسات البناء. وينقل عن مطبوع لمجمع التعاونيات السكنية بعنوان الشام الجديدة.",["alwazDummarCooperatives"]],
    ["تضع بيانكي دمر في سياق مشروعات إسكان وتوسع في الغرب، وتسجل ٥٢٠٠ وحدة هدفًا للمشروع الذي وصفته. يأتي الرقم مع مرحلة المشروع المبكرة في مصدره الزمني.",["bianquisGhoutaGrowth1970s"]],
    ["يذكر العوّاز أن التوسع البلدي استفاد من البنية الخدمية ووصل إلى نحو ١١ ألف وحدة بحسب حسابه حتى أواخر ٢٠١١. يربط السجل الرقمين بمرحلتيهما، مع إبقاء مقدار الزيادة الفعلية في حدود ما تسمح به وحدات القياس.",["bianquisGhoutaGrowth1970s","alwazDummarCooperatives"]]
  ]),
  study("dummar-two-suburbs-1968-three-census-names","دمر بين خمسة أسطر في تعداد ٢٠٠٤ وإجمالي منطقة الدراسة","modern","السكان والهجرات والذاكرة","يقابل مجموع ثلاثة أسطر ومجموع خمسة بأساس ٢٠٠٤ في جدول تخطيط دمشق.",["dummar","dummar-cooperative-development"],[
    ["يخصص دليل مصور ١٩٦٨ رقم ٥ لدمر الشرقية ورقم ٦ للغربية. يظهر الاسمان في لوحة الضواحي، ومن ثم فإحالتهما مرتبطة بطبقة المخطط في ذلك التاريخ.",["alwazSuburbs1968Plan"]],
    ["يسجل تعداد ٢٠٠٤ لدمر الشرقية ١٩٬٧٣٩ نسمة، وللغربية ٣٠٬٠٣١، وللضاحية ١٨٬٧٣٩. مجموع الأسطر ٦٨٬٥٠٩. يرد بعدها العرين وعدده ١٤٬٢٨٥ والورود وعدده ١٤٬١٦٧؛ ويبلغ مجموع الأسطر الخمسة ٩٦٬٩٦١.",["damascusCensus2004Copy"]],
    ["يطابق المجموع الموسّع قيمة دمر لسنة ٢٠٠٤ في جدول 6.5 من دراسة الوكالة اليابانية. ويضع الجدول الأعوام من ٢٠١٠ إلى ٢٠٢٥ ضمن السكان المخطط لهم، لذا يُستخدم هنا عمود ٢٠٠٤ عند مقارنة قيمة الأساس. تؤرخ خريطة مستقلة إن وجدت حدود هذا التجميع.",["jicaDamascusZonePopulation2008","damascusCensus2004Copy"]]
  ]),
  study("dummar-east-plot-2141-zoning-amendment","دمر الشرقية وإعلان تعديل العقار ٢١٤١","current","الحكم والإدارة والسياسة","يسجل تعديلًا جزئيًا عيّنت المحافظة نطاقه على مستوى عقار.",["dummar","damascus-planning-suburbs-1968"],[
    ["نقلت سانا إيضاح مدير التنظيم أن إعلان المخطط 4/53/أ يتعلق بعقار ٢١٤١ في دمر الشرقية. يبين الخبر رقم القرار وتاريخ ٩ أيلول ٢٠٢٥ كما وردا في الإعلان.",["dummarPlot2141Sana"]],
    ["ذكر الإيضاح أن التعديل يخص تطبيق عامل الاستثمار على العقار المعين ضمن نظام البناء ذي الصلة. يثبت سجل الأرشيف مستوى الإجراء على مساحة العقار المذكور في الخبر.",["alwazSuburbs1968Plan"]],
    ["يَرِد اسم دمر الشرقية سابقًا على مستوى ضاحية في لوحة ١٩٦٨. توثق المقارنة تنقل الاسم بين أنواع الوثائق، مع بقاء كل وثيقة عند وحدة مساحتها الخاصة.",["alwazSuburbs1968Plan","dummarPlot2141Sana"]]
  ]),
  study("dummar-cooperative-office-2026-plot-auction-announcement","ديوان التجمع التعاوني في إعلان مقاسم مشروع دمر","current","الحكم والإدارة والسياسة","يربط استمرار اسم الجهة التعاونية بإعلان مقاسم سكنية وتجارية جديد.",["dummar-cooperative-development","dummar"],[
    ["أورد خبر سانا إعلان محافظة دمشق عن طرح مقاسم سكنية وتجارية في مشروع دمر. ويعين ديوان التجمع التعاوني السكني مكانًا لتقديم الطلبات في المدة المذكورة.",["dummarPlotsAuctionSana"]],
    ["وجود الديوان في إعلان حديث يقدم شاهدًا على استمرار الاسم المؤسسي بعد مراحل المشروع التي وصفها العوّاز. ولا تتضمن قراءة الإعلان هنا طلبات الأفراد أو نتائج اختيار الفائزين.",["alwazDummarCooperatives"]],
    ["يسجل الأرشيف مرحلة الإعلان، وتضاف نتائج الاستخدام أو تشييد الأبنية عند ورودها في تقارير أو قرارات متابعة.",["alwazDummarCooperatives","dummarPlotsAuctionSana"]]
  ]),
  study("dummar-qudsaya-sham-view-announced-stage-2026","بين دمر وضاحية قدسيا في إعلان شام فيو","current","الأحياء والعمران","يسجل نطاق الإعلان السكني عند اتصال دمشق بريفها ومواعيده المنشورة.",["dummar","qudsaya-suburban-rail-proposal"],[
    ["يضع تقرير سانا مشروع شام فيو بين ضاحية قدسيا ومشروع دمر في ريف دمشق. هذه الصيغة تصف العلاقة بين اسمين حضريين متجاورين على مستوى موقع المشروع.",["shamViewSana2026"]],
    ["يعلن خبر ٢٢ أيلول ٢٠٢٦ أول مرحلة للاكتتاب، وتشمل ألفي وحدة وفق التقرير، مع توقع بدء التسليم في ٢٠٢٩. تقيد الدراسة السنة بتاريخ النشر وبوصفها موعدًا معلنًا، وتترك توثيق التسليم لما يثبت لاحقًا.",["damarJicaLandUse1998"]],
    ["تبين خريطة استعمال الأرض في ١٩٩٨ نقاشًا مختلف الزمن عن فرص التوسع في دمر. وتتيح المقارنة فهم استمرار التوسع على المحور غرب المدينة دون إلحاق المشروع الحديث بمخطط سابق.",["damarJicaLandUse1998","shamViewSana2026"]]
  ]),
  study("dummar-tree-work-sumariyeh-municipal-corridor","من السومرية إلى مشروع دمر في سجل التشجير البلدي","current","الأحياء والعمران","يحفظ مسارًا عامًا للأعمال البلدية عند اتصال الطريق بمشروع دمر.",["dummar","damascus"],[
    ["تذكر محافظة دمشق عبر سانا أعمال زراعة أشجار بجانب الطريق الممتد من السومرية إلى مشروع دمر ضمن أعمال مديرية الحدائق. يوثق المصدر عملًا على محور مسمى من الجهة المنفذة.",["dummarSomariyehTreesSana"]],
    ["تقدم دراسة النقل السابقة خريطة مراجع لطرق المدينة واتجاهات نموها. ويعطي الخبر البلدي اليوم شاهدًا على استعمال جانب الطريق لأغراض خدمية وبيئية في تاريخ محدد.",["damarJicaTransport1999Planning"]],
    ["يتعامل الدليل مع السومرية ودمر كطرفين في الخبر، ويحتاج رسم نطاق الغرس أو رصد بقائه إلى مسح خاص أو تقارير متابعة من مديرية الحدائق.",["damarJicaTransport1999Planning","dummarSomariyehTreesSana"]]
  ]),
  study("kafr-souseh-kafrsusiya-and-nisba-in-geographies","كفرسوسية وكفرسوسة في ياقوت وكتب الأنساب","medieval","السكان والهجرات والذاكرة","يضبط صيغ الاسم والنسبة مع الاحتفاظ باختلاف النسخ في قراءة الخبر.",["kafr-souseh","ghouta"],[
    ["يستعمل ياقوت في معجم البلدان صيغة كفرسوسية ويذكرها ضمن قرى دمشق. ويتضمن المدخل أخبار محدثين ارتبطت أسماؤهم بالنسبة إلى القرية.",["yaqutKafrsusiya"]],
    ["يضبط ابن الأثير في اللباب نسبة الكفرسوسي ويعين كفرسوسة بوصفها قرية بغوطة دمشق. تفيد المقابلة في فهرسة الصيغتين وفي العثور على ترجمة حين يُكتب الاسم بمفرداته المختلفة.",["ibnAthirKafrsusi"]],
    ["تثبت النسبة صلة بالشخص المعين في النص، ويحتاج ربط أشخاص عدة بعائلة معاصرة إلى شواهد متصلة. تحفظ بطاقة الموضع الصيغ القديمة في البحث باسم كفرسوسة الحديث.",["ibnAthirKafrsusi","yaqutKafrsusiya"]]
  ]),
  study("kafr-souseh-abu-al-qasim-reported-imam","أبو القاسم الكفرسوسي وصلته بجامع دمشق في اللباب","medieval","السكان والهجرات والذاكرة","يسجل ترجمة صاحب نسبة إلى القرية ووظيفة العين في نص الأنساب.",["kafr-souseh","ummayad-mosque"],[
    ["يسمي اللباب أبا القاسم الكفرسوسي في مدخل النسبة، ويعرفه بإمامة جامع دمشق. يربط الخبر بين قرية من الغوطة ومؤسسة دينية داخل المدينة في ترجمة شخص محدد.",["ibnAthirKafrsusi"]],
    ["يحفظ المدخل رواية أخرى في قراءة اسمه ضمن ترجمته. لهذا يسجل الأرشيف الكنية والنسبة بوصفهما مفتاحي البحث، وتحتاج صيغة الاسم الراجحة إلى مقابلة مصادر الترجمة ونسخها.",["yaqutKafrsusiya"]],
    ["يعطي معجم ياقوت تراجم أخرى تحمل النسبة نفسها. تظل كل ترجمة مستقلة حتى تسندها إحالة تؤكد تطابق الشخص أو القرابة التي يذكرها نص آخر.",["yaqutKafrsusiya","ibnAthirKafrsusi"]]
  ]),
  study("kafr-souseh-municipality-1934-reported-and-plan-1968","بلدية كفرسوسة المنقولة لعام ١٩٣٤ واسمها في مخطط ١٩٦٨","modern","الأحياء والعمران","يضع خبر إحداث البلدية المنقول بجانب تسمية الضاحية في الخريطة.",["kafr-souseh","damascus-planning-suburbs-1968"],[
    ["يشير التاريخ السوري المعاصر إلى صدور مرسوم بإحداث بلدية كفرسوسة عام ١٩٣٤. يقيد الأرشيف السنة بوصفها خبرًا منقولًا، فالنص الأصلي للمرسوم لم يُرفق في تلك المادة.",["kafrSousehMunicipality1934"]],
    ["تظهر كفرسوسة في الشكل 3-2 من مصور ١٩٦٨ بالرقم ٧، فتُقرأ آنذاك كإحدى الضواحي في تقسيم الوثيقة التخطيطية. وتعين علامة الخريطة موضع الاسم عند مستوى اللوحة.",["alwazSuburbs1968Plan"]],
    ["يميز السجل بين الإشارة البلدية والموضع في المخطط. وعند توفر المرسوم أو خلاصة منشورة في الجريدة الرسمية يمكن التحقق من تاريخ نفاذه وحدود بلديته.",["alwazSuburbs1968Plan","kafrSousehMunicipality1934"]]
  ]),
  study("decree-66-two-development-zones-west-and-south","المنطقتان التنظيميتان غرب دمشق وجنوبها في المرسوم ٦٦","current","الحكم والإدارة والسياسة","يقيد تأسيس المنطقتين وفق وصف الوثيقة ويبيّن انتشار أكثر من اسم للمجال نفسه.",["basateen-al-razi-redevelopment-area","kafr-souseh"],[
    ["يحفظ فهرس الوثائق المرسوم التشريعي ٦٦ لسنة ٢٠١٢ بعنوان إحداث منطقتين تنظيميتين في محافظة دمشق. ويتناول المرجع الحقوقي سياق التنظيم وتحويل الملكية في نطاق الإجراء.",["decree66Archive","basateenMarotaStatementSana"]],
    ["تذكر متابعة المحافظة سنة ٢٠٢٦ منطقتي ماروتا وباسيليا في بيان عن إجراءات تطبيق المرسوم. وإبقاء اسمي المشروعين مع وثيقة التأسيس يساعد في العثور على الإحالات إلى الأرض قبل تغير اسمها.",["decree66SnhrArabic","basateenMarotaStatementSana"]],
    ["يستند تعيين أي قطعة في أي من المنطقتين إلى الخريطة المرفقة ووثائقها. يحفظ هذا السجل عنوان المرسوم وتاريخ نشر الإعلان ولا يعين حقوق الأشخاص أو تفاصيل القطع.",["decree66SnhrArabic","decree66Archive"]]
  ]),
  study("basateen-razi-municipal-response-and-residents-assessment","ماروتا وباسيليا في قراءة متابعة التظلمات لعام ٢٠٢٦","current","السكان والهجرات والذاكرة","يقابل بيان الجهة المنفذة بقراءة مستقلة لنتائج إجراءات جبر الضرر.",["basateen-al-razi-redevelopment-area","damascus"],[
    ["عرض مؤتمر المحافظة آليات للتظلمات وتعويضات مرتبطة بتطبيق المرسوم ٦٦. ترد الإجراءات في كلام المسؤولين، وتوثق الدراسة وصف الجهة المعلنة في وقت المؤتمر.",["basateenMarotaStatementSana"]],
    ["تتابع قراءة تحليلية نشرها ذا سيريا ريبورت آثار الإجراءات في ماروتا وباسيليا. تعالج القراءة الحدود التي تظل قائمة عند مقارنة التعويض المعلن وحالات متأثرة، بما يسند سؤال المتابعة بعد الإعلان.",["greenTabuMarotaJuly2026"]],
    ["يحفظ السجل رابط التقريرين بحسب صفتهما وتاريخهما. يضاف فحص ما نُفذ من الإجراءات عندما تسنده قرارات أو سجلات بدقة تتيح مقارنة الحالتين.",["greenTabuMarotaJuly2026","basateenMarotaStatementSana"]]
  ]),
  study("qadam-ibn-battuta-mosque-two-miles-south","مسجد الأقدام على الطريق الجنوبي في رحلة ابن بطوطة","medieval","السكان والهجرات والذاكرة","يقرأ موضع المسجد في الرحلة مع درجة نسبة الأثر إلى صاحبه.",["qadam-steps-mosque","damascus"],[
    ["وضع ابن بطوطة مسجد الأقدام على طريق يؤدي من دمشق جنوبًا إلى الحجاز وبيت المقدس ومصر. وذكر مسافة ميلين بحسب تقديره، كما وصف تعظيم الناس للمكان ووجود الأوقاف.",["ibnBattutaQadamMosque"]],
    ["تورد الرحلة روايات نسبت آثار الأقدام إلى موسى وربطت الموقع بذاكرة دينية. تعطي الصيغ التي استخدمها الرحالة قرينة على نسبة الخبر إلى التقليد الشفوي في زمن الرحلة.",["shihabiQadamVillage"]],
    ["يصف معجم دمشق التاريخي القدم في أصلها قرية تلي الميدان ثم امتد إليها العمران. ترتبط بطاقة المسجد بموضع القرية في سجل منفصل عن المحطة المعروفة بالاسم نفسه.",["shihabiQadamVillage","ibnBattutaQadamMosque"]]
  ]),
  study("qadam-village-from-pilgrimage-road-to-1968-suburb","قرية القدم بين الميدان ومخطط الضواحي","modern","الأحياء والعمران","يقارن وصف علاقة القدم بالميدان في المعجم ورقمها في لوحة الضواحي.",["qadam-steps-mosque","qadam-railway-station"],[
    ["يصف الشهابي القدم بأنها قرية جنوب دمشق يليها الميدان الفوقاني، ويذكر أثر امتداد عمران المدينة إليها. ويستمر اسم القرية في معالم تتصل بطريق الخروج جنوبًا.",["shihabiQadamVillage","ibnBattutaQadamMosque"]],
    ["يعين مخطط ١٩٦٨ القدم بالرقم ٨ في لوحة الضواحي. ويمكن فهم هذا التسجيل إلى جانب ذكر القرية ومسجدها في الرحلات، باعتبار أن الاسم يظهر عبر أنواع مختلفة من الوثائق.",["alwazSuburbs1968Plan","ibnBattutaQadamMosque"]],
    ["يُحفظ للمحطة تاريخها ووظيفتها على بطاقة مستقلة، ومن المناسب في التنقل داخل الأطلس إبقاء روابط متبادلة بين القرية والمقام والمرفق السككي.",["alwazSuburbs1968Plan","shihabiQadamVillage"]]
  ]),
  study("qadam-yalbugha-1346-dome-and-asali-landmark","قبة يلبغا وزاوية العسالي في وصف مدخل القدم","medieval","السكان والهجرات والذاكرة","يتتبع قبة مملوكية في معجم المواضع ويقيد فرضية الموقع الأحدث.",["qadam-yalbugha-dome","qadam-steps-mosque"],[
    ["يعزو قتيبة الشهابي بناء قبة باسم يلبغا في قرية القدم إلى سنة ٧٤٧هـ، ويضعها أمام زاوية العسالي عند مدخل دمشق الجنوبي. يسجل الأطلس المكان بوصفه موضعًا تاريخيًا نسبيًا.",["shihabiYalbughaQadam"]],
    ["ذكر المعجم احتمال قيام قبة من العهد العثماني في موضع البناء السابق. يحفظ الأرشيف هذا الاحتمال كإحالة بحثية إلى علاقة موضعين، ويحتاج تأكيده إلى رفع معماري أو شاهد مادي.",["shihabiQadamVillage"]],
    ["يرتبط موضع القبة بتاريخ الدخول إلى المدينة من جهة القدم، ويمكن قراءته مع علاقة القرية بالميدان في المعجم نفسه. وتظل الخريطة الحديثة في مستوى العلامة المرجعية للحي.",["shihabiQadamVillage","shihabiYalbughaQadam"]]
  ])
];

export const edgeCompletingEvidence = [
  ["memory","barzeh-ibn-asakir-two-readings-of-maqam","برزة · ج ٢، ص ١٦٤","يقارن خبر مولد منسوبًا إلى برزة بتعقيب المصنّف على ما صح عنده.","barzeh-damascus",["ibnAsakirBarzehAbraham","barzehDraft2021"]],
  ["memory","mezzeh-dihya-residence-in-ibn-asakir","ترجمة 2072 · ص ٢٠١","يوثق ورود اسم قرية المزة في ترجمة دحية الكلبي ويفسر حدود شهادة الإقامة.","mezzeh-old-locality",["ibnAsakirDihyaResidence","oldMazzehGeoCoordinate"]],
  ["memory","mezzeh-al-musajjaf-mausoleum-toponym-scholar","٦١٥ و٦٣٥هـ","يربط التربة باسم الأب والابن ويحدد موقعها النسبي وفق معجم دمشق التاريخي.","mezzeh-musajjaf-tomb",["shihabiMusajjafDome","orobaaMusajjafBiographies","badranMusajjafBurial"]],
  ["observation","mezzeh-rabweh-bashshar-sayyar-opposed-slopes","خانق الربوة · مادتا القبتين","يستعيد وصف الضفتين ويؤرخ درجة تعيين كل قبة في معجم الشهابي.","al-rabweh",["shihabiRabwehOppositeDomes","bianquisBranches"]],
  ["plan","barzeh-housing-and-prefabrication-1970s-1980s","١٩٧٠–١٩٨٩ · مساكن ومسبق الصنع","يقرأ الفرق بين اسمَي مجمعين سكنيين قريبين من برزة البلد.","barzeh-housing-and-prefab",["barzehDraft2021","damascusCensus2004Copy"]],
  ["memory","barzeh-ush-al-warwar-tishreen-local-names","السبعينيات · اسما حيين","يسجل ظهور الحيين في تقرير سكني ويقابلهما بأسماء الصفوف التعدادية.","barzeh-ush-al-warwar-and-tishreen",["barzehDraft2021","damascusCensus2004Copy"]],
  ["decision","barzeh-draft-zoning-february-2021-stage","٢ و١٠ شباط ٢٠٢١","يؤرخ التصريح عن درجة إعداد مشروعَي تنظيم في شمال دمشق.","barzeh-damascus",["barzehDraft2021","barzehQabounJobarReturn2020"]],
  ["observation","barzeh-550-hectares-report-versus-observation-window","٥٥٠ هكتارًا · ٢٠٢١","يوضح نطاق رقم المساحة الصحفي وطريقة مقارنته بنافذة الرصد.","barzeh-damascus",["barzehDraft2021","damascusWsfTile36_32"]],
  ["memory","mazzeh-86-growth-1970s-housing-names","السبعينيات · المزة ٨٦","يوثق تسمية الحي وتاريخه السكني من مصدر صحفي ودراسة أكاديمية.","mezzeh-86-neighborhood",["mazzeh86Ownership2025","damascusInsurgentNeighborhood2026"]],
  ["memory","mazzeh-86-allegations-and-housing-documents-2025","حزيران ٢٠٢٥ · روايات الملكية","يؤرخ تداول بيان محلي ويقيده بوصفه ادعاءً منسوبًا في تقرير صحفي.","mezzeh-86-neighborhood",["mazzeh86Ownership2025","mazzehSyriaReportComparative2025"]],
  ["decision","mazzeh-86-retaining-wall-public-works-announcement","المزة ٨٦ · عمل خدمي ميداني","يوثق شروع البلدية في عمل إنشائي محلي وفق خبر منسوب إليها.","mezzeh-86-neighborhood",["mazzeh86RetainingWallThawra","mazzehSyriaReportComparative2025"]],
  ["plan","dummar-new-damascus-syndicate-project-and-extension","مشروع دمر · ص ١٢٥ الرقمية","يعيد بناء تسلسل المشروع من المبادرة التعاونية إلى التوسعة البلدية.","dummar-cooperative-development",["alwazDummarCooperatives","bianquisGhoutaGrowth1970s"]],
  ["census","dummar-two-suburbs-1968-three-census-names","٢٠٠٤ · ٦٨٬٥٠٩ و٩٦٬٩٦١","يقابل مجموع ثلاثة أسطر ومجموع خمسة بأساس ٢٠٠٤ في جدول تخطيط دمشق.","dummar",["alwazSuburbs1968Plan","damascusCensus2004Copy","jicaDamascusZonePopulation2008"]],
  ["decision","dummar-east-plot-2141-zoning-amendment","٢١٤١ · 4/53/أ · قرار ٥٦٤","يسجل تعديلًا جزئيًا عيّنت المحافظة نطاقه على مستوى عقار.","dummar",["dummarPlot2141Sana","alwazSuburbs1968Plan"]],
  ["decision","dummar-cooperative-office-2026-plot-auction-announcement","إعلان كانون الثاني ٢٠٢٦","يربط استمرار اسم الجهة التعاونية بإعلان مقاسم سكنية وتجارية جديد.","dummar-cooperative-development",["dummarPlotsAuctionSana","alwazDummarCooperatives"]],
  ["plan","dummar-qudsaya-sham-view-announced-stage-2026","٢٢ أيلول ٢٠٢٦ · ٢٠٢٩","يسجل نطاق الإعلان السكني عند اتصال دمشق بريفها ومواعيده المنشورة.","dummar",["shamViewSana2026","damarJicaLandUse1998"]],
  ["observation","dummar-tree-work-sumariyeh-municipal-corridor","المحور الغربي · أعمال الحدائق","يحفظ مسارًا عامًا للأعمال البلدية عند اتصال الطريق بمشروع دمر.","dummar",["dummarSomariyehTreesSana","damarJicaTransport1999Planning"]],
  ["memory","kafr-souseh-kafrsusiya-and-nisba-in-geographies","معجم البلدان ج ٤ ص ٤٦٧","يضبط صيغ الاسم والنسبة مع الاحتفاظ باختلاف النسخ في قراءة الخبر.","kafr-souseh",["yaqutKafrsusiya","ibnAthirKafrsusi"]],
  ["memory","kafr-souseh-abu-al-qasim-reported-imam","اللباب · باب الكاف والفاء","يسجل ترجمة صاحب نسبة إلى القرية ووظيفة العين في نص الأنساب.","kafr-souseh",["ibnAthirKafrsusi","yaqutKafrsusiya"]],
  ["plan","kafr-souseh-municipality-1934-reported-and-plan-1968","١٩٣٤ · الضاحية ٧ في ١٩٦٨","يضع خبر إحداث البلدية المنقول بجانب تسمية الضاحية في الخريطة.","kafr-souseh",["kafrSousehMunicipality1934","alwazSuburbs1968Plan"]],
  ["decision","decree-66-two-development-zones-west-and-south","المرسوم ٦٦ · أيلول ٢٠١٢","يقيد تأسيس المنطقتين وفق وصف الوثيقة ويبيّن انتشار أكثر من اسم للمجال نفسه.","basateen-al-razi-redevelopment-area",["decree66Archive","decree66SnhrArabic","basateenMarotaStatementSana"]],
  ["memory","basateen-razi-municipal-response-and-residents-assessment","٢٠٢٦ · المؤتمر وتحليل المتابعة","يقابل بيان الجهة المنفذة بقراءة مستقلة لنتائج إجراءات جبر الضرر.","basateen-al-razi-redevelopment-area",["basateenMarotaStatementSana","greenTabuMarotaJuly2026"]],
  ["memory","qadam-ibn-battuta-mosque-two-miles-south","الرحلة · ج ١ ص ٤٠١","يقرأ موضع المسجد في الرحلة مع درجة نسبة الأثر إلى صاحبه.","qadam-steps-mosque",["ibnBattutaQadamMosque","shihabiQadamVillage"]],
  ["plan","qadam-village-from-pilgrimage-road-to-1968-suburb","الضاحية رقم ٨ · ١٩٦٨","يقارن وصف علاقة القدم بالميدان في المعجم ورقمها في لوحة الضواحي.","qadam-steps-mosque",["shihabiQadamVillage","alwazSuburbs1968Plan","ibnBattutaQadamMosque"]],
  ["memory","qadam-yalbugha-1346-dome-and-asali-landmark","٧٤٧هـ / ١٣٤٦م","يتتبع قبة مملوكية في معجم المواضع ويقيد فرضية الموقع الأحدث.","qadam-yalbugha-dome",["shihabiYalbughaQadam","shihabiQadamVillage"]]
];

export const edgeCompletingEvents = [
  {year:"٦٣٥هـ",label:"وفاة عبد الرحمن ابن المسجّف ودفنه عند ولده بالمزة وفق النقل",range:[1237,1238],refs:["badranMusajjafBurial","orobaaMusajjafBiographies"],article:"mezzeh-al-musajjaf-mausoleum-toponym-scholar"},
  {year:"٧٤٧هـ",label:"إنشاء قبة يلبغا عند القدم بحسب معجم الشهابي",range:[1346,1347],refs:["shihabiYalbughaQadam"],article:"qadam-yalbugha-1346-dome-and-asali-landmark"},
  {year:"١٩٣٤م",label:"إحداث بلدية كفرسوسة وفق التاريخ السوري المعاصر",range:[1934,1934],refs:["kafrSousehMunicipality1934"],article:"kafr-souseh-municipality-1934-reported-and-plan-1968"},
  {year:"أيلول ٢٠١٢",label:"إحداث منطقتين تنظيميتين في دمشق بالمرسوم ٦٦",range:[2012,2012],refs:["decree66Archive","decree66SnhrArabic"],article:"decree-66-two-development-zones-west-and-south"},
  {year:"شباط ٢٠٢١",label:"تقرير عن مسودتي تنظيم برزة وتشرين",range:[2021,2021],refs:["barzehDraft2021"],article:"barzeh-draft-zoning-february-2021-stage"}
];
