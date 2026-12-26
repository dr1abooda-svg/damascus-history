const municipalInventory = 'https://archivesdiplomatiques.diplomatie.gouv.fr/media/58aa814b-0756-4e76-b5a3-4c5b36670e35.pdf';
const locSecond = 'https://commons.wikimedia.org/wiki/File:Damascus_(Esh-Sham)._View_of_Damascus_from_Es-Salahiyeh_LOC_matpc.07042.jpg';
const tyrwhittCredit = 'https://commons.wikimedia.org/wiki/File:Damascus_from_the_Salahiyeh_(Salihiyyah)_Sunset_over_the_City._(1907)_-_TIMEA.jpg';

const planning = 'الأحياء والعمران';
const memory = 'السكان والهجرات والذاكرة';

export const hillsideViewSources = {
  salihiyyaSecondMatsonPlate:['مجموعة ماتسون، لوح الصالحية الثاني LC-DIG-matpc-07042',locSecond,'صورة من مكتبة الكونغرس مصنّفة ضمن الملك العام في بطاقة ويكيميديا. عنوانها المنقول هو مشهد دمشق من الصالحية، ١٨٩٨–١٩١٤.'],
  salihiyyaTyrwhittPlate1907:['والتر تيرويت، غروب على دمشق من الصالحية سنة ١٩٠٧',tyrwhittCredit,'لوحة مائية مطبوعة في كتاب ديفيد صموئيل مارغوليوث، نسخة TIMEA، المعرّف 10209. نُشرت النسخة الرقمية بترخيص CC BY-SA 2.5.'],
  salihiyyaWeulersseUrbanDevelopment:['جاك فولرس، دراسة تطور عمران دمشق سنة ١٩٣٦','https://www.persee.fr/doc/bagf_0004-5322_1936_num_13_93_6972','Bulletin de l’Association de géographes français، ع ٩٣، ص ٥–٩. بحث جاك فولرس مع إحالة مؤلفه إلى أعمال جان سوفاجيه.'],
  damascusSalhiyePropertyInventory:['الأرشيف الدبلوماسي الفرنسي، ملفات دمشق–الجسر ودمشق–الصالحية',municipalInventory+'#page=10','188PO/C، ملفات ١٢–١٣، جرد مساكن ومشروعات توسّع والفرق بين التسميتين في الفهرس.'],
  damascusMunicipal1942Inventory:['الأرشيف الدبلوماسي الفرنسي، بلدية دمشق ومخططات أعمالها',municipalInventory+'#page=19','188PO/C، الملحق ص ١٩. جرد دراسات وأشغال ١٩٤١–١٩٤٢، وصور بلدية وتاريخها، وقطعة في الدائرة العقارية المسماة شركسية.'],
  damascusOldMapOnomastics:['آرك نت، موجز معالم دمشق التاريخية وأسماء مواضعها','https://www.archnet.org/publications/12574','مراجعة معجم الإيبش والشهابي، تصنيف معاني الأسماء وحدود الكتاب من جهة تعيين المواضع.']
};

export const hillsideViewPlaces = [
  {id:'salihiyya-historic-view',title:'منظر دمشق من الصالحية في السجل المصوّر',aliases:['منظر من الصالحية','Es-Salahiyeh','Damascus from Salahiyeh'],description:'بطاقة لمجال منظر مصوّر من الصالحية في لوحَي ماتسون ولوحة تيرويت. موضع حامل الكاميرا الدقيق قيد التعيين.',refs:['salihPhoto','salihiyyaSecondMatsonPlate','salihiyyaTyrwhittPlate1907']},
  {id:'salihiyya-tcherkassiye-grid',title:'الشركسية في خرائط الصالحية',aliases:['الشركسية','Tcharkassiye','Tcherkassié'],description:'تسمية تظهر بمحاذاة المهاجرين على ورقتَي ١٩٣٩ و١٩٤٢ وترد في فهرس عقارات الانتداب.',refs:['damascusPlan1939','damascusPlan1942','damascusMunicipal1942Inventory']},
  {id:'arnous-damascus',title:'عرنوس بين الصالحية والشهداء',aliases:['عرنوس','ساحة عرنوس','Aarnouss'],description:'تسمية قطاع بين السفح ومركز دمشق تظهر على الورقتين ١٩٣٩ و١٩٤٢، وتفيد في متابعة شبكة الطرق والعمران.',refs:['damascusPlan1939','damascusPlan1942']},
  {id:'salihiyya-jisr-mandate-map',title:'قطاع الجسر في خرائط الصالحية',aliases:['الجسر','Jisr','Djessir'],description:'تَرِدُ أسماء قطاع الجسر في الخريطة وفي ملفات الإقامة الفرنسية. وتتطلب مطابقة حدود القطاع بالعقار المسمّى خطة تفصيلية.',refs:['damascusPlan1942','damascusSalhiyePropertyInventory']}
];

export const hillsideViewPlates = [
  {file:'salihiyya-matson-07041.jpg',copy:'اللوح المؤطّر بالعنوان',id:'LC-DIG-matpc-07041',width:7180,height:5788,ref:'salihPhoto',alt:'لوح ماتسون ٠٧٠٤١. أبنية الصالحية أمام حزام البساتين ومن وراءها دمشق، مع شريط عنوان أسفل اللوح.'},
  {file:'salihiyya-matson-07042.jpg',copy:'اللوح الثاني',id:'LC-DIG-matpc-07042',width:7204,height:5812,ref:'salihiyyaSecondMatsonPlate',alt:'لوح ماتسون ٠٧٠٤٢. منظر البساتين ومآذن الصالحية والشخص عند مقدمة السفح، وتظهر تفاصيل أسفل اللوح.'},
  {file:'salihiyya-tyrwhitt-1907.jpg',copy:'لوحة الغروب، ١٩٠٧',id:'TIMEA 10209',width:1024,height:723,ref:'salihiyyaTyrwhittPlate1907',alt:'لوحة مائية لتيرويت مصوّرة من الصالحية، فيها مئذنتان أمام البساتين وكتلة دمشق بعيدة.',artist:'والتر تيرويت، نسخة TIMEA',license:'https://creativecommons.org/licenses/by-sa/2.5/'}
];

// Coordinates are measured on both digitized plates after normalizing them to 900 × 726.
export const hillsideViewControls = [
  ['المئذنة اليسرى',179,348,181,337],
  ['المئذنة الوسطى',316,353,317,343],
  ['المئذنة اليمنى',711,339,710,330],
  ['حافة المنخفض الصخري',286,555,287,543],
  ['منعطف الطريق',710,449,708,440],
  ['موضع الشخص في المقدّمة',549,654,547,641],
  ['حافة البساتين قرب السطوح',485,381,485,371]
];
export const hillsideRegistration = {width:900,height:726,transform:'translate(-0.552374%,1.084794%) matrix(1.00664,-0.0038736,0.004765,1.01045,0,0)',maxResidual:0.8};

const study=(id,title,era,axis,summary,places,paragraphs)=>({id,title,era,axis,summary,places,paragraphs,batch:11});

export const hillsideViewStudies = [
  study('salihiyya-matson-plates-reading-the-versions','لوحا ماتسون للصالحية ومطابقة تفاصيل المشهد','modern',memory,'تُقارن سبع علامات ظاهرة في اللوحين لتحديد علاقتهما ومراجعة صلاحيتهما لتأريخ تغير العمران.',['salihiyya-historic-view','salihiyya','damascus'],[
    ['يحفظ الفهرس لوحًا بعنوان منظر دمشق من الصالحية برقم LC-DIG-matpc-07041. وتحمل النسخة الثانية الرقم LC-DIG-matpc-07042، وتكرر المشهد العام مع اختلاف الهامش والموضع الرأسي نسبيًا.',['salihPhoto','salihiyyaSecondMatsonPlate']],
    ['جرت مطابقة سبع رقع في النسختين، منها ثلاث مآذن ومنعطف طريق وحافة منخفض. بعد توحيد مساحة العرض إلى ٩٠٠ × ٧٢٦ بكسل أمكن تقريب المواضع بتحويل مستوٍ، وبلغ أكبر فارق متبقٍ أقل من بكسل واحد عند نقاط المضاهاة.',['salihPhoto','salihiyyaSecondMatsonPlate']],
    ['يظهر الشخص والمنخفض وحافة البساتين في كلا اللوحين بالمواضع نفسها تقريبًا. ترجيح وحدة المشهد يسند مقارنة الطبعتين البصريتين؛ أما تعيين تاريخ الالتقاط الدقيق أو ترتيب صناعة النسختين فيحتاج إلى شاهد من دفتر المصوّر.',['salihPhoto','salihiyyaSecondMatsonPlate']]
  ]),
  study('salihiyya-matson-caption-register-and-plate-845','شريط العنوان ورقم اللوح ٨٤٥ في صورة الصالحية','modern',memory,'يفرق البحث بين رقم اللوح وتاريخ الفهرس وبين التعليق المطبوع فوقه.',['salihiyya-historic-view','salihiyya'],[
    ['تورد بطاقة مكتبة الكونغرس عنوان الصورة من فهرس القسم الفوتوغرافي للمستعمرة الأميركية في القدس المنشور عام ١٩١٤. ومجال التاريخ في البطاقة بين ١٨٩٨ و١٩١٤، والمادة الأصلية لوح زجاج جاف.',['salihPhoto']],
    ['يظهر رقم ٨٤٥ وشريط عنوان متعدد اللغات في أسفل النسخة الأولى، وتحتفظ النسخة الثانية بتفاصيل إضافية حول المقدمة عند الموضع نفسه. ترتبط نسخة العرض المقروءة بسجل مادة مصوّرة له رقم خاص في دليل الحفظ.',['salihPhoto','salihiyyaSecondMatsonPlate']],
    ['يقارن الأرشيف رقم الصورة في شريط العنوان برقم إعادة الإنتاج الرقمي ويصلهما بالبطاقة. ويفيد تاريخ نشر الفهرس في ضبط الحد الزمني المعروف، فيما يبقى يوم الالتقاط مفتوحًا.',['salihPhoto','salihiyyaSecondMatsonPlate']]
  ]),
  study('salihiyya-canopy-and-city-edge-in-matson','حافة البساتين بين الصالحية ودمشق في مشهد ماتسون','modern','المياه والغوطة والبيئة','يقرأ البحث الحزام النباتي ومقدمة السفح في اللوح ويقارنهما بوظيفة الخريطة.',['salihiyya-historic-view','salihiyya','ghouta','nahr-yazid'],[
    ['تظهر في اللوحين كتلة أبنية متقاربة في المقدمة، ثم شريط نباتي واسع يسبق كتلة المدينة في عمق المشهد. اختلاف سهولة قراءة الأشجار بين النسختين من الفروق التي يمكن اختبارها بالمقارنة.',['salihPhoto','salihiyyaSecondMatsonPlate']],
    ['تُميز ورقة ١٩٣٩ طرقًا ومجاري وحدائق بين امتداد السفح والمدينة، وتظهر زيادة التفصيل في شبكة القطع على ورقة ١٩٤٢. تساعد الخريطتان في وصف نمط اتصال العمران بالبساتين في تاريخين معروفين.',['damascusPlan1939','damascusPlan1942']],
    ['يمكن تسمية نطاق البساتين بصريًا وربطه بتاريخ مياه يزيد وتورا. ويتطلب تعيين قطعة بعينها أو تحديد مساحة الغطاء تقدير موقع الكاميرا وقراءة إسقاط الخريطة وتغطيتها.',['salihPhoto','bianquisBranches','damascusPlan1942']]
  ]),
  study('salihiyya-tyrwhitt-1907-painted-city-and-orchards','لوحة تيرويت للصالحية في كتاب سنة ١٩٠٧','modern',memory,'تقارن الدراسة المشهد المرسوم واللوح الفوتوغرافي في فهم علاقة الصالحية بالمدينة والبساتين.',['salihiyya-historic-view','salihiyya','ghouta'],[
    ['نشرت لوحة والتر تيرويت في كتاب مارغوليوث عن القاهرة والقدس ودمشق سنة ١٩٠٧، وتعرضها مجموعة TIMEA برقم 10209. تظهر فيها المآذن ومقدم السفح فوق سطوح الأبنية، وحزام بساتين يقود إلى المدينة في الخلفية.',['salihiyyaTyrwhittPlate1907']],
    ['يمثل تيرويت لون المساء وامتداد الأشجار، ويضع الرسام المئذنتين في موضع واضح. تعطي مجموعة ماتسون زاوية ودرجة إضاءة مختلفتين؛ ما يتيح مقابلة ترتيب مكونات المشهد من دون اشتراط وجود تطابق منظوري.',['salihiyyaTyrwhittPlate1907','salihPhoto']],
    ['يؤرخ الكتاب نشر اللوحة، ويدل تكوينها على ترتيب العناصر في عين الرسام. أما المقارنة الدقيقة لموضع مبنى فتحتاج لقطة واضحة أو بطاقة عقار تُطابق كتلة المبنى وتاريخها.',['salihiyyaTyrwhittPlate1907','damascusPlan1939']]
  ]),
  study('qasiyun-contours-and-housing-on-mandate-maps','خطوط الارتفاع وحدود السكن على سفح قاسيون','modern',planning,'يوثق البحث حدود القراءة بين الجبل وكتل السكن في ورقتين بمقياس واحد.',['qasiyun-slopes-damascus','salihiyya','muhajirin-tram-district'],[
    ['تتجمع خطوط الارتفاع في ورقة ١٩٣٩ عند قاسيون، وتظهر كتل البناء بلون منفصل أسفلها. وتقابلها في ورقة ١٩٤٢ معالم للانحدار قرب الطرق والمساكن، وتُقرأ معها الأرقام المطبوعة عند بعض الخطوط.',['damascusPlan1939','damascusPlan1942']],
    ['تظهر نهايات شوارع المهاجرين على طرف كتلة السكن وتحيط بها مساحات أقل ازدحامًا في الرسم. وتختلف الورقتان في حدود التغطية ودرجة إظهار قطع العقار عند الطرف الأعلى.',['damascusPlan1942','damascusPlan1939']],
    ['ترتبط هذه القراءة بمواد مخطط ١٩٦٨ عن اتجاه التوسع ناحية قدم الجبل وحماية بعض المساحات الزراعية. ويحتاج حساب مقدار الصعود على السفح إلى إسقاط موثق ونقاط مطابقة بين المصادر.',['damascusPlan1942','plan1968','bianquisGhoutaGrowth1970s']]
  ]),
  study('tcherkassiye-and-muhajirin-map-labels','الشركسية والمهاجرون في تسميات ورقتي ١٩٣٩ و١٩٤٢','modern',planning,'تُقارن مواضع تسميات الحيين مع سجل دائرة عقارية يكرر أحد الاسمين.',['salihiyya-tcherkassiye-grid','muhajirin-tram-district','salihiyya'],[
    ['تظهر المهاجرون والشركسية على محور واحد حول السفح في ورقة ١٩٣٩. وتبرز الورقة نمطًا أكثر انتظامًا لبعض البلوكات عند الجهة الغربية، بينما تقل استقامة بعض الممرات داخل كتلة الشركسية في الرسم.',['damascusPlan1939']],
    ['ترسم ورقة ١٩٤٢ الاسمين ضمن المجال الشمالي الغربي للمدينة وتزيد تفصيل الطرق والأبنية. ويكتب اسم الشركسية أيضًا في فهرس الأرشيف عند تعيين دائرة عقارية لملف قطعة محددة.',['damascusPlan1942','damascusMunicipal1942Inventory']],
    ['تجمع البطاقة الاسم الخرائطي والاسم العقاري والموقع المحلي للمدرسة الجهاركسية. ويبقى التحقق من معنى النسبة في كل سياق مرتبطًا بتاريخ تسمية المكان واستعماله وتعيين العقار.',['damascusMunicipal1942Inventory','jaharkasiyyaSurvey','damascusOldMapOnomastics']]
  ]),
  study('arnous-and-jisr-mandate-map-neighbors','عرنوس والجسر في الطريق من دمشق إلى الصالحية','modern',planning,'يتتبع البحث قطاعين بين المدينة والسفح كما وردا في الخريطة والفهرس.',['arnous-damascus','salihiyya-jisr-mandate-map','salihiyya','damascus'],[
    ['تظهر عرنوس في ورقة ١٩٣٩ على الطريق من جهة الشهداء إلى شمالها الغربي، بجوار أبنية ومرافق تسبق العمران الصاعد إلى السفح. وتسمّي ورقة ١٩٤٢ قطاع الجسر إلى الشمال الشرقي من كتابة اسم عرنوس.',['damascusPlan1939','damascusPlan1942']],
    ['يسجل فهرس الأرشيف الفرنسي ملفات لمسكن في دمشق–الجسر ومسكن آخر في دمشق–الصالحية. يعطي الفهرس موضع البحث الإداري، وتبين الخريطة كيف يتجاور نطاقا التسميتين قرب طرق وأبنية متعددة.',['damascusSalhiyePropertyInventory','damascusPlan1942']],
    ['تُسند العلامات في العارض إلى الكتابات الظاهرة على كل ورقة. ويحتاج تعيين كل عنوان عقاري في جادة محددة إلى رسم حدود مبناه أو مقارنته بسجل قطعة من الفترة نفسها.',['damascusPlan1942','damascusSalhiyePropertyInventory']]
  ]),
  study('damascus-municipal-plan-property-register-1934-1942','مشروعات مدينة دمشق وقيود العقار في فهرس نانت','modern','الحكم والإدارة والسياسة','يقرأ البحث مسارات وصول مختلفة إلى ملف المشروع وصورة البلدية وقيد الملكية.',['damascus','salihiyya','salihiyya-tcherkassiye-grid','salihiyya-jisr-mandate-map'],[
    ['تضم مجموعة 188PO/C في صندوق دمشق سجلًا لدراسات التخطيط والتجميل والتوسع سنة ١٩٣٤. وفي الملفات التالية يرد اسم الصالحية والجسر عند وصف ملفات سكنية وإدارية في فترتي الانتداب وما بعده.',['damascusSalhiyePropertyInventory']],
    ['يشير ملحق المجموعة إلى ملف أشغال عمرانية لمدينة دمشق من أيلول ١٩٤١ إلى نهاية ١٩٤٢ وفيه خرائط، وإلى حصيلة أعمال البلدية بين ١٩٢٠ و١٩٤٠ ترافقها صور. كما يحدد قيد قطعة عقارية في دائرة الشركسية.',['damascusMunicipal1942Inventory']],
    ['يوفر الفهرس طريقًا إلى زمن الملف ورقم حفظه، في حين تسجل أوراق ١٩٣٩ و١٩٤٢ صورة عمرانية عامة للمناطق المذكورة. ويُستكمل تحديد القطع وتواريخ التنفيذ بقراءة المستندات التي تنص على ذلك.',['damascusMunicipal1942Inventory','damascusPlan1939','damascusPlan1942']]
  ]),
  study('weulersse-damascus-suburbs-urban-periods-1936','الصالحية والامتداد العمراني في قراءة فولرس سنة ١٩٣٦','modern',planning,'يحدد البحث وظيفة دراسة التطور العام في فهم مواضع الصور والخرائط خارج السور.',['salihiyya','damascus','old-city','qasiyun-slopes-damascus'],[
    ['درس جاك فولرس شكل دمشق في مقال منشور سنة ١٩٣٦، وذكر أنه أفاد من أعمال جان سوفاجيه في قراءته عن نشأة النواة وتطورها. ووضع توزيع الأسواق والسكن وطرق الاتصال في سياق التغير العمراني الطويل.',['salihiyyaWeulersseUrbanDevelopment']],
    ['يقدم الفهرس البلدي دراسات وأشغالًا معاصرة نسبيًا للنص، فيما تظهر على ورقتي ١٩٣٩ و١٩٤٢ صفوف مبانٍ وساحات خارج المنطقة المسورة. تسمح المقارنة بتعيين الفترة والحي بدقة أكبر من قراءة شكل المدينة وحدها.',['damascusSalhiyePropertyInventory','damascusPlan1939','damascusPlan1942']],
    ['عند المقارنة بمشهد الصالحية من مطلع القرن العشرين تُقرأ الصورة بصفتها منظورًا والخريطتان بصفتها رسمًا أفقيًا. ويراجع الباحث كل دعوى تغير وفق نوع الشاهد وما يظهر فيه.',['salihiyyaWeulersseUrbanDevelopment','salihPhoto','damascusPlan1942']]
  ])
];

export const hillsideViewEvents = [
  {year:'١٨٩٨–١٩١٤م',label:'تأريخ لوحة ماتسون لمنظر دمشق من الصالحية',range:[1898,1914],refs:['salihPhoto','salihiyyaSecondMatsonPlate'],article:'salihiyya-matson-plates-reading-the-versions'},
  {year:'١٩٠٧م',label:'نشر لوحة والتر تيرويت لمنظر دمشق من الصالحية',range:[1907,1907],refs:['salihiyyaTyrwhittPlate1907'],article:'salihiyya-tyrwhitt-1907-painted-city-and-orchards'},
  {year:'١٩٣٤م',label:'ملف دراسة تخطيط وتوسيع دمشق في الأرشيف الدبلوماسي',range:[1934,1934],refs:['damascusSalhiyePropertyInventory'],article:'damascus-municipal-plan-property-register-1934-1942'}
];
