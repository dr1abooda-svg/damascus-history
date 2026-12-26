const trade = 'الحرف والأسواق والتجارة';
const life = 'الفنون والحياة اليومية';
const people = 'العائلات والأعلام';
const study = (id,title,era,axis,summary,places,paragraphs,extra={}) =>
  ({id,title,era,axis,summary,places,paragraphs,batch:15,...extra});

export const metalworkSources = {
  metalKhutlukhIncense:['فهرس كريستيز، مبخرة محمد بن ختلخ الموصلي من دمشق','https://www.christies.com/lot/lot-a-silver-and-copper-inlaid-brass-incense-5125269/','رقم العرض ٥١٢٥٢٦٩. ينقل توقيع الصانع ومكان الصناعة ويعرض طريقة التطعيم والتأريخ المقترح.'],
  metalKhutlukhBritishMuseum:['المتحف البريطاني، آلة محمد بن ختلخ الموصلي المؤرخة سنة ٦٣٩هـ','https://islamicworld.britishmuseum.org/collection/RRM10451','يعرض كتابة اسم الصانع والتاريخ على الآلة، ويناقش ترجيح موضع الصناعة ويحيل إلى مبخرة قطر MW.584.2009.'],
  metalKhutlukhRaby:['جوليان رابي، النسبة الموصلية وتأريخ مصنوعات دمشق','https://repository.si.edu/server/api/core/bitstreams/f4feefed-a422-4c69-816a-d686a3120608/content#page=50','يقارن بين الآلة المؤرخة والمبخرة ذات المكان المنصوص عليه. يذكر ما بقي مجهولًا في تحديد تاريخ الاستقرار بدمشق.'],
  metalNasirEwerLouvre:['متحف اللوفر، إبريق الناصر صلاح الدين يوسف OA 7428','https://collections.louvre.fr/ark:/53355/cl010329708','تسجل خانة القراءة اسم حسين بن محمد في نقش العنق ودمشق و٦٥٧هـ، وترد في الاستهلال نسبة القطعة إلى علي بن حسين.'],
  metalNasirEwerWashington:['جامعة واشنطن، قراءة إبريق الناصر يوسف في اللوفر','https://depts.washington.edu/silkroad/museums/ml/syria.html','يعرض الإبريق بصفته مصنوعًا في دمشق باسم حسين بن محمد الموصلي ومخصصًا للناصر يوسف.'],
  metalDamascusHammering:['جامعة فكتوريا، نحّاسو دمشق في قاموس الصناعات الشامية','https://craftsofsyria.uvic.ca/damascus-copper-beaters/','وصف ضرب صفائح المعدن لتشكيل الأواني وأصناف السلع وسوق المهنة في أواخر العهد العثماني.'],
  metalDamascusCasting:['جامعة فكتوريا، السبّاكون في دمشق','https://craftsofsyria.uvic.ca/damascus-copper-founders/','تعريف الصبّ عند السكّاب وقراءة مصدر القاسمي للمهنة وصلتها بتشكيل الأواني.'],
  metalDamascusTinStark:['جامعة فكتوريا، تلميع النحاس في رسالة فريا ستارك','https://craftsofsyria.uvic.ca/tinsmith/','ينقل عن رسالة ١٧ نيسان ١٩٢٨ وصف صقل وعاء ذي حجم كبير.'],
  metalZardaSyrianTimes:['سيريان تايمز، أيمن زردة يعمل في سوق مدحت باشا','https://syriatimes.sy/engraving-on-copper-still-provides-unique-damascene-masterpieces-showcased-at-arab-and-european-homes/','مقابلة في مكان العمل عن التعلّم من الأب وأدوات الرسم والنقش وتحول استعمال القطعة.'],
  metalZardaAzm2026:['سانا، عروض الحرف في قصر العظم في تموز ٢٠٢٦','https://sana.sy/en/culture-and-arts/2328549/','يوثق عرض أيمن زردة للنقش، وعروض الحرفيين لعمل القمرية والنسيج ونفخ الزجاج.'],
  metalZardaPress:['نورث برس، شهادة أيمن زردة عن نقش النحاس في دمشق','https://npasyria.com/en/38602/','مقابلة مع الصانع عن عمله في السوق وطرائق وصف المهنة في الصحافة.'],
  metalNseiriKataf:['رانيا قطاف، موريس نسيري وورشة سيون نسيري في دمشق','https://minor-kontor.de/wp-content/uploads/2020/12/Narrative_WP_Rania-Kataf.pdf#page=53','في عمل سردي منشور، يتحدث موريس عن ورشة والده في حوش الحكيم والتطعيم، وتظهر قطعة للأب في قصر العظم.'],
  metalNseiriBrooklyn:['تقرير معرض موريس نسيري في بروكلين','https://www.chabad.org/news/article_cdo/aid/3125435/jewish/Brooklyn-Exhibits-Jewish-Syrian-Metal-Works-The-Lost-Art-of-Damascus.htm','خبر ٢٠١٥ يذكر صلة الأب والابن بورشة سوق الأمويين ويحدد ١٩٦٥ لتسلّم موريس إدارة العمل.']
};

export const metalworkPlaces = [
  {id:'damascus-medieval-signed-metalwork',title:'دمشق في توقيعات النحاس المطعّم في القرن الثالث عشر',aliases:['صناعة النحاس الأيوبي','محمد بن ختلخ','حسين بن محمد الموصلي','OA 7428','MW.584.2009'],description:'موضع على مستوى المدينة يضم سجل القطع التي ذُكرت دمشق في نقوشها، مع توثيق مواضع الحفظ الحالية مستقلّة عن مكان الصناعة.',refs:['metalKhutlukhBritishMuseum','metalNasirEwerLouvre']},
  {id:'damascus-copper-beaters-market',title:'سوق النحاسين في وصف قاموس الصناعات الشامية',aliases:['سوق النحاسين','النحّاس','أواني النحاس','ضرب النحاس'],description:'يسمّي القاموس سوقًا للنحّاسين ضمن عرضه للحرفة في أواخر العهد العثماني. يتطلب تعيين موقعه مقارنة بوثائق السوق والعقار.',refs:['metalDamascusHammering','metalDamascusCasting']},
  {id:'zarda-copper-workshop-midhat',title:'ورشة أيمن زردة في سوق مدحت باشا',aliases:['أيمن زردة','زردة النحاس','Ayman Zarda','النقش على النحاس'],description:'تصف المقابلة المنشورة مكان عمل أيمن زردة في السوق وأدواته، وتوثق سانا عرضه الحرفة لاحقًا في قصر العظم.',refs:['metalZardaSyrianTimes','metalZardaAzm2026']},
  {id:'nseiri-khawsh-al-hakim-workshop',title:'ورشة سيون نسيري في حوش الحكيم',aliases:['حوش الحكيم','Khosh al-Hakim','سيون نسيري','أبو إبراهيم','Nseiri'],description:'يسمي موريس نسيري حوش الحكيم في الحي اليهودي في شهادته عن ورشة الأب والتطعيم بالفضة.',refs:['metalNseiriKataf']},
  {id:'nseiri-umayyad-bazaar-workshop',title:'ورشة نسيري في سوق الأمويين على الشارع المستقيم',aliases:['بازار الأمويين','Umayyad Bazar','موريس نسيري','Maurice Nseiri'],description:'يربط معرض بروكلين وذكريات موريس نسيري الورشة بسوق الأمويين، وتعين صورة رانيا قطاف واجهات السوق في الشارع المستقيم.',refs:['metalNseiriKataf','metalNseiriBrooklyn']}
];

export const metalworkFamilies = [
  {id:'khutlukh-mawsili-signed-objects',title:'محمد بن ختلخ الموصلي في توقيعَي الآلة والمبخرة',aliases:['محمد بن ختلخ','محمد بن قتلغ الموصلي','الموصلي','Muhammad ibn Khutlukh','Kutlukh'],summary:'ملف اسمي يحفظ صيغ القراءة واسم الأب كما يظهر في توقيع الآلة المؤرخة والمبخرة المنسوبة إلى دمشق.',places:['damascus-medieval-signed-metalwork','damascus'],articles:['khutlukh-incense-burner-damascus-signature','khutlukh-dated-instrument-attribution'],claims:[
    ['اسم وأبوّة من نقش منشور','يقرأ المتحف البريطاني في نقش الآلة المؤرخة سنة ٦٣٩هـ اسم محمد بن ختلخ الموصلي. وترد صيغ لاتينية مختلفة للاسم الأبوي في فهارس القطع.',['metalKhutlukhBritishMuseum']],
    ['صنعة دمشقية بنص المبخرة','يسند نقش المبخرة الصنع إلى دمشق ويذكر اسم الحرفي. تبقى نسبة صنع آلته إلى دمشق مرجحة في بطاقة المتحف.',['metalKhutlukhIncense','metalKhutlukhBritishMuseum','metalKhutlukhRaby']]
  ]},
  {id:'zarda-copper-engraving-household',title:'أيمن زردة وتعلّم النقش على النحاس من والده',aliases:['أيمن زردة','آل زردة','Ayman Zarda','نحاس مدحت باشا'],summary:'ملف حرفي عن نقل مهارة النقش من الأب وعمل الابن في سوق مدحت باشا، كما وصفته المقابلات المنشورة.',places:['zarda-copper-workshop-midhat','suq-midhat','azm-palace-damascus'],articles:['zarda-midhat-copper-workshop-and-azm-display'],claims:[
    ['تعليم عائلي في شهادة منشورة','ذكر أيمن زردة تعلّمه الحرفة من والده، ووصف أدوات العمل في متجر سوق مدحت باشا. اسم الأب قيد التحقق من شهادة مسمّاة.',['metalZardaSyrianTimes']],
    ['عرض حرفي مؤرخ','يظهر أيمن زردة في تقرير سانا عن عرض نقش النحاس في تموز ٢٠٢٦ في قصر العظم.',['metalZardaAzm2026']]
  ]},
  {id:'nseiri-damascus-copper-household',title:'سيون وموريس نسيري في ورش النحاس الدمشقية',aliases:['سيون نسيري','موريس نسيري','آل نسيري','أبو إبراهيم نسيري','Sion Nseiri','Maurice Nseiri'],summary:'ملف يربط اسم الأب والابن في شهادتين منشورتين عن التدريب وإدارة عمل النحاس المطعّم.',places:['nseiri-khawsh-al-hakim-workshop','nseiri-umayyad-bazaar-workshop','azm-palace-damascus'],articles:['nseiri-khawsh-al-hakim-copper-and-inlay'],claims:[
    ['قرابة مصرّح بها في شهادة موريس','يسمّي موريس أباه سيون نسيري وكنيته أبو إبراهيم، ويروي ملاحظته للعمل في ورشته في حوش الحكيم.',['metalNseiriKataf']],
    ['إدارة الورشة في تقرير معرض','يؤرخ تقرير معرض بروكلين تسلّم موريس عمل ورشة والده في سوق الأمويين في ١٩٦٥. ويُسند التعيين الزمني إلى التقرير.',['metalNseiriBrooklyn']]
  ]}
];

export const metalworkStudies = [
  study('khutlukh-incense-burner-damascus-signature','مبخرة ابن ختلخ، توقيع الصانع ومكان الصناعة بدمشق','medieval',trade,'تقرأ الدراسة صيغة الصنع في سجل المبخرة وتفرّق بين النسبة الموصلية ومكان العمل الذي يعيّنه النقش.',['damascus-medieval-signed-metalwork','damascus'],[
    ['ينشر فهرس المبخرة اسم محمد بن ختلخ الموصلي وعبارة تفيد صنعها في دمشق. وتؤكد بطاقة المتحف البريطاني قراءة الموضع عند الإحالة إلى المبخرة المحفوظة في قطر.',['metalKhutlukhIncense','metalKhutlukhBritishMuseum']],
    ['يصف سجل العرض الإناء بسبيكة نحاسية وتطعيم بالفضة والنحاس، ويرجح صنعه في ثلاثينيات القرن الثالث عشر الميلادي. ويعرض جوليان رابي موضع الصناعة الثابت وتاريخ الصنع الذي يبقى تقديريًا.',['metalKhutlukhIncense','metalKhutlukhRaby']],
    ['النسبة الموصلية جزء من صيغة اسم الحرفي. تُسند دمشق إلى نص الصناعة على المبخرة، بينما تحتاج تفاصيل انتقال محمد بن ختلخ أو عائلته إلى وثائق إضافية.',['metalKhutlukhBritishMuseum','metalKhutlukhRaby']]
  ],{families:['khutlukh-mawsili-signed-objects']}),
  study('khutlukh-dated-instrument-attribution','آلة ابن ختلخ سنة ٦٣٩هـ وترجيح مكان صنعها','medieval',life,'يقارن البحث التوقيع المؤرخ على الآلة بتصريح المبخرة بمكان الصناعة.',['damascus-medieval-signed-metalwork','damascus'],[
    ['تحمل آلة المتحف البريطاني كتابة لاسم محمد بن ختلخ وسنة ٦٣٩هـ. ويرد ذكر دمشق بالترجيح في بطاقة المتحف، مع وصف التطعيم بالذهب والفضة.',['metalKhutlukhBritishMuseum']],
    ['تقدم المبخرة الموقعة شاهدًا مستقلًا على عمل صاحب الاسم في دمشق. وتتيح المقارنة استعمال كل أثر في المسألة التي يثبتها، من التاريخ المثبت على الآلة إلى تصريح المكان على المبخرة.',['metalKhutlukhBritishMuseum','metalKhutlukhIncense','metalKhutlukhRaby']],
    ['تعرض بطاقة المتحف كذلك اختلاف قراءة اسم المالك على الآلة. يُقيد الاسم بحسب القراءة المتحفية، ويستفيد تاريخ الحرفة من الفصل بين توقيع المالك وتوقيع الصانع.',['metalKhutlukhBritishMuseum']]
  ],{families:['khutlukh-mawsili-signed-objects']}),
  study('nasir-yusuf-ewer-louvre-maker-record-and-signature','إبريق الناصر يوسف، اسم النقّاش في النص وبطاقة اللوفر','medieval',trade,'يقارن البحث قراءة النقش على عنق الإبريق بخانة الصانع في الفهرس، ويوثق دمشق وسنة ٦٥٧هـ.',['damascus-medieval-signed-metalwork','damascus'],[
    ['يفرد اللوفر للإبريق رقم OA 7428. وفي قراءة نقش العنق يسمي حسين بن محمد الموصلي نقاشًا بدمشق سنة ٦٥٧هـ، في حين يخصّ نقش آخر الناصر صلاح الدين يوسف بالإهداء.',['metalNasirEwerLouvre']],
    ['تظهر في استهلال بطاقة العرض نسبة القطعة إلى علي بن حسين بن محمد. ويوافق عرض جامعة واشنطن الاسم الذي تقرؤه بطاقة اللوفر في نص التوقيع، أي حسين بن محمد.',['metalNasirEwerLouvre','metalNasirEwerWashington']],
    ['يسجل الأرشيف الاختلاف ويعتمد قراءة النقش عند تسمية النقّاش. يدل نقش الإهداء على صاحب الاسم السلطاني، أما تعيين طريق انتقال الإبريق بعد صنعه فيحتاج إلى تاريخ حيازة.',['metalNasirEwerLouvre','metalNasirEwerWashington']]
  ]),
  study('damascus-copper-beaters-and-founders-qamus','ضرب الصفائح وصبّ الأواني في قاموس الصناعات الشامية','ottoman',trade,'يستخرج البحث دورَي النحاس والسكّاب من دليل المهن، ويتتبع إسناد العمل إلى اسم الحرفة.',['damascus-copper-beaters-market','damascus','al-maqsallat'],[
    ['يعرّف قاموس الصناعات في قراءة دليل جامعة فكتوريا عمل النحّاس بتشكيل صفائح المعدن بالضرب. وتشمل منتجاته أواني للطهو والغسل وأغراضًا أخرى يحتاجها البيت.',['metalDamascusHammering']],
    ['تصف بطاقة السكّاب إعداد الأواني بالصب، وتذكر مادتها في سياق صناعة أواني السبائك النحاسية. يقدم الصب والضرب شاهدين على مرحلتين أو مهنتين بحسب نوع القطعة.',['metalDamascusCasting','metalDamascusHammering']],
    ['يسمي القاموس سوقًا للنحاسين في أواخر العهد العثماني. ويمكن مقارنته في الأطلس بذكر النحاسين في المقسلاط التاريخي مع الاحتفاظ بتاريخ ومصدر كل تسمية قبل مطابقة السوقين.',['metalDamascusHammering']]
  ]),
  study('damascus-tinsmith-polishing-stark-1928','تلميع أواني النحاس في مشاهدة فريا ستارك سنة ١٩٢٨','modern',life,'يدرس البحث وصف معالجة وعاء كبير وما يثبته الشاهد عن صيانة المعدن في المدينة.',['damascus','damascus-copper-beaters-market'],[
    ['ينقل دليل الحرف رسالة لفريا ستارك مؤرخة في ١٧ نيسان ١٩٢٨، تصف حرفيًا يصقل باطن وعاء نحاسي كبير بمساعدة حصى مبلل وحركة متكررة داخل الوعاء.',['metalDamascusTinStark']],
    ['تظهر في المشاهدة خدمة الصقل بعد استعمال الوعاء أو أثناء تجهيزه. ويمكن مقارنة العمل بخدمات تشكيل الأواني الجديدة التي سجلها دليل المهن تحت النحاس والسكّاب.',['metalDamascusTinStark','metalDamascusHammering','metalDamascusCasting']],
    ['تُسند كيفية العمل إلى مشهد وصفته الرحّالة في رسالة مؤرخة. وتحتاج دراسة توزع هذه الخدمة داخل المدينة إلى أسماء المحال أو رسم لإشغال السوق وقتها.',['metalDamascusTinStark']]
  ]),
  study('zarda-midhat-copper-workshop-and-azm-display','أيمن زردة بين نقش مدحت باشا وعرض قصر العظم','current',people,'تربط الدراسة شهادة الصانع في السوق بعرض حي للحرفة في قصر العظم.',['zarda-copper-workshop-midhat','suq-midhat','azm-palace-damascus'],[
    ['تصف مقابلة أيمن زردة عمله في سوق مدحت باشا، وتذكر المطرقة وأقلام النقش وقاعدة الخشب والفرجار. ويربط الصانع المهارة بما أخذه من والده.',['metalZardaSyrianTimes','metalZardaPress']],
    ['يتحدث زردة في المقابلة عن تغير استعمال القطع، مع ازدياد حضورها في الزينة والهدايا لدى الزبائن. يشرح ذلك جانبًا من تغير الطلب كما يراه العامل في السوق.',['metalZardaSyrianTimes']],
    ['تصف سانا مشاركته في عرض الحرف في قصر العظم في تموز ٢٠٢٦. تثبت هذه الشهادة صلة معلنة بين ورشة الصانع وعرض الحرفة للجمهور في موقع آخر.',['metalZardaSyrianTimes','metalZardaAzm2026']]
  ],{families:['zarda-copper-engraving-household']}),
  study('nseiri-khawsh-al-hakim-copper-and-inlay','ورشة سيون نسيري في حوش الحكيم وتوزيع عمل التطعيم','modern',people,'تربط الدراسة ذكرى موريس العائلية بأدوار إعداد الصفائح وتنزيل الفضة في الورشة.',['nseiri-khawsh-al-hakim-workshop','nseiri-umayyad-bazaar-workshop','azm-palace-damascus'],[
    ['يروي موريس نسيري في شهادة نشرتها رانيا قطاف مشاهدته عمل أبيه سيون في حوش الحكيم في الحي اليهودي. ويتذكر مشاركة صانعات في تنزيل الفضة على صفائح النحاس المعدة في الورشة.',['metalNseiriKataf']],
    ['تتضمن الشهادة صورة لطبق ينسب إلى الأب في متحف الحرف في قصر العظم. ويربط تقرير معرض لاحق موريس بحرفة أبيه وتسلم إدارة العمل في سوق الأمويين سنة ١٩٦٥.',['metalNseiriKataf','metalNseiriBrooklyn']],
    ['يعرّف الملف الأب والابن وعلاقتيهما بالورشتين بحسب الشاهد. ويظل وصف مساهمة الصانعات مرتبطًا بشهادة حوش الحكيم إلى أن يظهر سجل بأسمائهن وأدوارهن.',['metalNseiriKataf','metalNseiriBrooklyn']]
  ],{families:['nseiri-damascus-copper-household']}),
  study('nseiri-damascus-fair-copper-demonstration-proposal','النحاس الدمشقي في ذاكرة معرض دمشق الدولي عند موريس نسيري','modern',trade,'يتتبع البحث رواية عرض المنتجات واقتراح عرض مراحل الحرفة وأدواتها في المعرض.',['nseiri-umayyad-bazaar-workshop','damascus'],[
    ['تسجل شهادة موريس نسيري التي نشرتها رانيا قطاف حضور ورشته في معرض دمشق الدولي. يصف في الرواية اهتمام الزوار برؤية ما جهزته الورشة للعرض.',['metalNseiriKataf']],
    ['يذكر موريس اقتراحه إعداد قطعة تعرض مراحل صنع النحاس وتطعيمه بالفضة مع أدوات كل خطوة. يأتي ذلك في سياق حديثه مع منظّم الجناح عن التجربة التالية.',['metalNseiriKataf']],
    ['يعامل الأرشيف اقتراح القطعة المبيّنة للمراحل بوصفه مقترحًا مذكورًا في الشهادة. ويساعد تمييزه عن ذكر المشاركة في المعرض في توجيه البحث عن فهرس المعرض أو صورة العرض.',['metalNseiriKataf','metalNseiriBrooklyn']]
  ])
];
