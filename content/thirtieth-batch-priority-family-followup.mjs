const city='damascus';
const midan='al-midan';
const medical='damascus-arab-medical-institute-ghuraba-1919';
const baytar='muhammad-bahja-al-baytar-midan';
const asem='asem-muhammad-bahja-al-baytar';
const said='rida-said-damascus-medical-institute';
const marcel='marcel-and-rida-said-ituni';
const rafiq='rafiq-rida-said-ituni';
const wafic='wafic-rida-said-education-damascus-oxford';
const family='العائلات والأعلام';

export const familyFollowupSources={
  asemBaytarAcademyLife:['مجمع اللغة العربية بدمشق، عاصم البيطار في أعلام المجمع','https://arabacademy-sy.org/uploads/academy_publication/books/a3lamalmajma3.pdf#page=322','ص ٣٢١–٣٢٢. يصرح باسم الأب ويسجل التعليم في الميدان وإجازتي عام ١٩٥٢ والعمل في دمشق وخارجها.'],
  asemBaytarOwnAccount:['عاصم البيطار، السيرة الذاتية في كتاب المجمع عن حياته','https://arabacademy-sy.org/uploads/academy_publication/books/asemalbitar.pdf#page=17','مطلع السيرة الذاتية، مع رواية سمعها من أبيه عن أصل الأسرة وتعليم البيت في دمشق.'],
  baytarTwoAsrarEditions:['مجمع اللغة العربية بدمشق، عاصم البيطار وطبعة أسرار العربية','https://arabacademy-sy.org/uploads/academy_publication/books/asemalbitar.pdf#page=53','ص ٥٣–٥٤. يعرض طبعة ٢٠٠٤ وينسب التحقيق إلى محمد بهجة وعاصم، ويصف الفهارس الجديدة.'],
  bahjaBaytarGrandfather1910s:['أدهم الجندي، ترجمة محمد بهجة البيطار في أعلام الأدب والفن','https://dlib.nyu.edu/files/books/columbia_aco001057/columbia_aco001057_lo.pdf#page=143','الترجمة تسمي عبد الرزاق البيطار جد محمد بهجة من جهة الأم، وتذكر تلقيه العلم عنه.'],
  ridaSaidPublicEducationCabinet1924:['مجموعة تاريخية في مكتبة جامعة نيويورك، جدول حكومة كانون الأول ١٩٢٤','https://mc.dlib.nyu.edu/files/books/columbia_aco004142/columbia_aco004142_hi.pdf#page=176','جدول حكومة دولة سورية في ١٠ كانون الأول ١٩٢٤. يسمّي رضا سعيد وزيرًا للمعارف.'],
  ridaSaidUniversityDiplomaDebate1925:['بحوث مؤتمر بيروت، دراسة تنظيم الجامعة السورية','https://cloud.uobasrah.edu.iq/uploads/2022/12/23/2461_مؤتمر_بيروت_الاول_الجزء_الاول.pdf#page=453','صورة النص المنشور في ص ٤٥٣ من الملف. يذكر حكومة كانون الأول ١٩٢٤ واحتفال الجامعة في ٩ نيسان ١٩٢٥.'],
  fijehWaterOwnersFirstBoardRida:['سجل مطبوع لمشروع عين الفيجة، نقابة ملاكي المياه','https://mc.dlib.nyu.edu/files/books/aub_aco003589/aub_aco003589_hi.pdf#page=52','ص ٤٥–٤٦ المطبوعة. يورد الأسماء ويصرح بحلول رضا سعيد محل شكري القوتلي بعد سفره.'],
  fijehWaterEstablishmentArabica:['الموسوعة العربية للباحثين، مؤسسة مياه عين الفيجة','https://arabica.dohainstitute.org/pages/ain-alfijeh-water-establishment.aspx','مدخل عن الامتياز وتكوين مجلس إدارة المشروع عام ١٩٢٤.'],
  ridaSaidParisMedicalTraining:['التاريخ السوري المعاصر، ترجمة رضا سعيد','https://syrmh.com/2019/05/04/رضا-سعيد/','قسم التكوين الطبي. يذكر أوتيل ديو ومدة الإيفاد ١٩٠٨–١٩٠٩ وعودة رضا إلى دمشق في ١٩١١.'],
  waficSaidOxfordSchoolHistory:['جامعة أكسفورد، تاريخ كلية سعيد لإدارة الأعمال','https://www.sbs.ox.ac.uk/about-us/school/our-history','التسلسل المؤسسي من بدء الدراسة في ١٩٩٦ إلى الانتقال سنة ٢٠٠١ والافتتاح الرسمي سنة ٢٠٠٢.']
};

const study=(id,title,summary,places,families,paragraphs)=>({id,title,era:'modern',axis:family,summary,places,families,paragraphs,batch:30});
export const familyFollowupStudies=[
  study('asem-bahja-al-baytar-midan-school-and-family-testimony','عاصم بن محمد بهجة البيطار من بيت الميدان إلى التدريس',
    'يقابل شهادة عاصم بتعريف المجمع للأب والابن، ويصل مسارهما بالتعليم في الميدان.',[midan,city],[baytar,asem],[
      ['يذكر عاصم في سيرته أنه ولد في دمشق سنة ١٩٢٧، ويسمي والده محمد بهجة البيطار. ويؤكد سجل المجمع الاسم ويورد المدرسة الابتدائية في حي الميدان.',['asemBaytarOwnAccount','asemBaytarAcademyLife']],
      ['يذكر سجل المجمع شهادتي عاصم الثانويتين في ١٩٤٤ و١٩٤٧، ثم إجازتي الآداب والتربية سنة ١٩٥٢. وعُيّن مدرسًا للعربية في ثانوية الكواكبي بالميدان، ثم عمل في قطر وعاد إلى مدارس دمشق.',['asemBaytarAcademyLife']],
      ['ينسب عاصم إلى أبيه رواية أقدم عن قدوم أحد أجدادهم من البليدة إلى دمشق. وسجّل الأرشيف الرواية منسوبةً إلى ناقلها، فيما يستند تعيين الأب والابن إلى تصريح مباشر وإلى السجل المؤسسي.',['asemBaytarOwnAccount','asemBaytarAcademyLife']]
    ]),
  study('baytar-father-and-son-asrar-al-arabiyya-editions-1957-2004','محمد بهجة وعاصم البيطار في طبعتَي أسرار العربية',
    'يقارن بيانات تحقيق الابن والأب في طبعتين، ويضبط دور عاصم في إعداد الفهارس.',[city],[baytar,asem],[
      ['يسجل دليل المجمع ضمن مطبوعات محمد بهجة البيطار تحقيقه «أسرار العربية» لابن الأنباري سنة ١٩٥٧. يثبت ذلك قيد عمل الأب في منشورات المجمع.',['baytarDamascusAcademyCentenary']],
      ['يحيل كتاب المجمع عن عاصم إلى طبعة دار البشائر في دمشق عام ٢٠٠٤ بتحقيق محمد بهجة وعاصم. ويصف إعداد عاصم اثني عشر فهرسًا ومعالجته النسخ التي فحصها.',['baytarTwoAsrarEditions']],
      ['توضح بيانات الطبعتين انتقال العمل العلمي داخل البيت. وتُقيّد مساهمة كل منهما ببطاقة الطبعة التي تسميه، مع حفظ التعريف الأسري في شواهده الخاصة.',['baytarTwoAsrarEditions','baytarDamascusAcademyCentenary','asemBaytarOwnAccount']]
    ]),
  study('abd-al-razzaq-al-baytar-grandson-and-hilya-edition-1961-1963','عبد الرزاق البيطار وسبطه محمد بهجة في طبعة حلية البشر',
    'يوثق صلة عبد الرزاق بسبطه محمد بهجة ويحدد أجزاء الكتاب وسنوات نشرها.',[midan,city],[baytar],[
      ['تسمي ترجمة أدهم الجندي عبد الرزاق البيطار جدّ محمد بهجة لأمه، وتذكر دراسته عليه. ويعيد عاصم تعيين الصلة عندما ينقل عن أبيه خبر جدّيه من جهتي الأم والأب.',['bahjaBaytarGrandfather1910s','asemBaytarOwnAccount']],
      ['يقيد سجل المجمع بدء طباعة «حلية البشر في تاريخ القرن الثالث عشر» بالجزء الأول عام ١٩٦١. ويؤرخ الجزأين الثاني والثالث إلى ١٩٦٣، مع تعيين محمد بهجة في التحقيق.',['baytarDamascusAcademyCentenary']],
      ['يوثق سجل الأسرة هنا جَدًّا لأم محمد بهجة وأثرًا حققه الحفيد. ويقرأ تاريخ النشر على مستوى الجزء، مع تمييز عمل المؤلف عن عمل محقق الطبعة.',['bahjaBaytarGrandfather1910s','baytarDamascusAcademyCentenary']]
    ]),
  study('rida-said-education-ministry-cabinet-december-1924','رضا سعيد في وزارة المعارف بين جدول حكومة ١٩٢٤ وأخبار ١٩٢٥',
    'يفحص سنة تولي الوزارة من جدول التشكيل، ويقارنها بسنة الظهور في أخبار الجامعة.',[city,medical],[said],[
      ['يسمي جدول حكومة دولة سورية المشكلة في ١٠ كانون الأول ١٩٢٤ الدكتور رضا سعيد وزيرًا للمعارف. وتورد دراسة تنظيم الجامعة التاريخ نفسه عند وصف إعادة تشكيل حكومة صبحي بركات.',['ridaSaidPublicEducationCabinet1924','ridaSaidUniversityDiplomaDebate1925']],
      ['تصف الدراسة احتفال الجامعة في ٩ نيسان ١٩٢٥، وتذكر حديث رضا بصفته وزيرًا للمعارف ورئيسًا للجامعة عن الاعتراف بشهادة المعهد الطبي في البلدان المجاورة.',['ridaSaidUniversityDiplomaDebate1925']],
      ['تورد مادة الإيتوني سنة ١٩٢٥ لتعيينه، في حين يسند جدول التشكيل المنصب إلى كانون الأول ١٩٢٤. يحفظ الأرشيف تأريخ الحكومة وخبر ممارسة المهمة والمادة المخالفة مع مراجعها.',['ridaSaidPublicEducationCabinet1924','ridaSaidUniversityDiplomaDebate1925','saidItuniAwqaf']]
    ]),
  study('rida-said-water-owners-fijeh-board-1924','رضا سعيد في سجل نقابة ملاكي مياه عين الفيجة',
    'يقرأ خبر تولي المقعد بعد سفر شكري القوتلي ضمن تاريخ تأسيس مشروع مياه دمشق.',['ayn-al-fijeh',city],[said],[
      ['يعرض سجل المشروع جدولًا لنقابة ملاكي المياه بعد دعوة المشتركين للانتخاب حتى ٢٤ أيار ١٩٢٤. يظهر اسم رضا سعيد بين الأعضاء إلى جانب أسماء من أسر دمشقية متعددة.',['fijehWaterOwnersFirstBoardRida']],
      ['يصرح النص التالي للجدول بأن رضا حلّ محل شكري القوتلي بعد سفر القوتلي خارج دمشق. لذلك يفيد ترتيب الجدول مع التعقيب في قراءة مرحلتين من شغل المقعد.',['fijehWaterOwnersFirstBoardRida']],
      ['تسرد موسوعة المؤسسة أسماء مجلس إدارة المشروع في السياق العام وتذكر الرجلين. ويرجع الأرشيف إلى التعقيب المطبوع لتعيين طريقة انتقال المقعد، وإلى المادة الموسوعية لفهم تنظيم مشروع الفيجة.',['fijehWaterOwnersFirstBoardRida','fijehWaterEstablishmentArabica']]
    ]),
  study('rida-said-paris-hotel-dieu-and-damascus-return-1911','رضا سعيد بين أوتيل ديو والعودة إلى طب العيون في دمشق',
    'يقابل مراحل الدراسة في باريس والعودة إلى المشفى العسكري مع ما تسنده المصادر المؤرخة.',[city,medical],[said],[
      ['يضع عرض رياض طبارة مرحلة التخصص العملي في قسم أمراض العين في أوتيل ديو بباريس بدءًا من ١٩٠٩. وتضع ترجمة التاريخ السوري المعاصر الإيفاد في نطاق ١٩٠٨–١٩٠٩.',['saidQabbaniFamilyReview','ridaSaidParisMedicalTraining']],
      ['تذكر الترجمة نيل رتبة «مونيتور» في الطب العيني سنة ١٩١١ ثم العودة إلى دمشق والعمل في المستشفى العسكري المركزي. ويوافق عرضٌ صحفي آخر على سنة العودة ومجال التخصص.',['ridaSaidParisMedicalTraining','saidMarriageBobesReading']],
      ['يسجل المسار سفرًا للتخصص وعودة للعمل في دمشق قبل إدارة المعهد الطبي العربي. وتُعزى صيغة الرتبة وتاريخ الإيفاد إلى الترجمة إلى أن تُتاح شهادة الإيفاد أو وثيقة المشفى.',['ridaSaidParisMedicalTraining','ridaSaidArabEncyclopedia']]
    ]),
  study('rafiq-rida-said-ituni-chemical-engineering-family-record','رفيق بن رضا سعيد بين رواية الأسرة والعمل في الأصبغة',
    'يجمع شاهدي التعريف برفيق، مع ضبط حدود المعلومات المنشورة عن دراسته وعمله.',[city],[said,marcel,rafiq],[
      ['تسمي مراجعة رياض طبارة رفيقًا من ولدي رضا سعيد ومارسيل. وتذكر مادة الإيتوني في موسوعة الصواف رفيقًا باسم رفيق بن رضا سعيد بين أولاد رضا.',['saidQabbaniFamilyReview','saidItuniFamilyDirectory']],
      ['تنسب مادة الأسرة إلى رفيق دراسة الهندسة الكيميائية في ميونخ وفرانكفورت والعمل في شركات الأصبغة. كما تذكر له صلة إدارية بالشركة المتحدة للتبادل الاقتصادي.',['saidItuniAwqaf','saidItuniFamilyDirectory']],
      ['حُفظت معلومات العمل والدراسة منسوبة إلى موسوعة الأسرة، ويظل تاريخ التخرج ودور كل شركة بحاجة إلى سجل دراسي أو تجاري مطبوع. تسمية الأم مستندة إلى مراجعة سيرة رضا.',['saidQabbaniFamilyReview','saidItuniFamilyDirectory']]
    ]),
  study('wafic-said-oxford-business-school-damascus-education-links','وفيق سعيد في سجل تأسيس كلية سعيد بأكسفورد',
    'يقابل شهادة وفيق عن والده بالتواريخ التي تنشرها المؤسسة الأكاديمية.',[city,medical],[said,wafic],[
      ['يذكر وفيق سعيد أثر مسيرة والده رضا في التعليم الجامعي بدمشق. وتثبت هذه الإفادة، المنشورة بصيغة المتكلم، تعيين الأب في سياق اهتمام الابن بالتعليم.',['saidFoundationWaficFather']],
      ['تؤرخ كلية سعيد لإدارة الأعمال بداية عملها وأول دفعة ماجستير لإدارة الأعمال في أكسفورد إلى ١٩٩٦، وتربط تأسيسها بدعم وفيق سعيد. وتضع انتقالها إلى مبناها في بارك إند ستريت سنة ٢٠٠١، وافتتاحه الرسمي في ٢٩ نيسان ٢٠٠٢.',['waficSaidOxfordSchoolHistory']],
      ['يضع الأرشيف سجل أكسفورد ضمن أعمال وفيق في الخارج، مع إحالة إلى مؤسسة كريم رضا سعيد وبرنامجها للمنح. يتميّز كل تاريخ باسم الجهة وحدثه الموثق لديها.',['waficSaidOxfordSchoolHistory','saidFoundation1982History']]
    ])
];

export const familyFollowupProfiles=[
  {id:asem,title:'عاصم بن محمد بهجة البيطار في الميدان ومجمع اللغة العربية',
    aliases:['عاصم البيطار','عاصم بهجة البيطار','عاصم بن محمد بهجة البيطار','آل البيطار','Asem al-Baytar'],
    summary:'ملف يربط سيرة عاصم الذاتية بسجل تعليمه وعمله ومشاركته والده في تحقيق النصوص.',
    places:[midan,city],articles:familyFollowupStudies.filter(a=>a.families.includes(asem)).map(a=>a.id),claims:[
      ['أبوّة مصرّح بها في السيرة والسجل','يسمي عاصم والده محمد بهجة البيطار، ويؤيد سجل المجمع اسم الأب والولد ويذكر تعليمهما في دمشق.',['asemBaytarOwnAccount','asemBaytarAcademyLife']],
      ['صلة علمية مثبتة في بيانات الطبعة','تحيل دراسة المجمع إلى طبعة ٢٠٠٤ من أسرار العربية بتحقيق الأب والابن.',['baytarTwoAsrarEditions']]
    ]},
  {id:rafiq,title:'رفيق بن رضا سعيد الإيتوني في سيرة الأسرة',
    aliases:['رفيق سعيد','رفيق رضا سعيد','رفيق سعيد الإيتوني','رفيق سعيد الأيتوني','Rafiq Rida Said'],
    summary:'ملف لرفيق كما يسميه عرض سيرة رضا ومادة الصواف، مع خبر عمله في الصناعات الكيميائية.',
    places:[city],articles:['rafiq-rida-said-ituni-chemical-engineering-family-record'],claims:[
      ['مسمّى في عرض سيرة وموسوعة أسرة','يذكر العرض رفيقًا ابن رضا ومارسيل، وتورد مادة الصواف اسم الأب صراحة.',['saidQabbaniFamilyReview','saidItuniFamilyDirectory']],
      ['مسار عمل منقول عن موسوعة الأسرة','تنسب إليه مادة الإيتوني دراسة الهندسة الكيميائية والعمل في الأصبغة.',['saidItuniAwqaf','saidItuniFamilyDirectory']]
    ]},
  {id:wafic,title:'وفيق بن رضا سعيد في سجلات التعليم والمؤسسات',
    aliases:['وفيق سعيد','وفيق بن رضا سعيد','وفيق سعيد الإيتوني','Wafic Saïd','Wafic Said'],
    summary:'ملف يجمع تصريح وفيق عن والده رضا مع تأريخ كلية سعيد في أكسفورد.',
    places:[city,medical],articles:['wafic-said-oxford-business-school-damascus-education-links'],claims:[
      ['بنوة مصرّح بها في شهادة منشورة','يصف وفيق رضا سعيد بأنه والده ويعرض أثر تجربته في اختياره دعم التعليم.',['saidFoundationWaficFather']],
      ['دور موثّق في سجل مؤسسي','تربط جامعة أكسفورد دعم وفيق ببدء عمل كلية سعيد لإدارة الأعمال وتطور مبناها.',['waficSaidOxfordSchoolHistory']]
    ]}
];

export const familyFollowupRelations=[
  [baytar,asem,'أبوّة يصرح بها عاصم في سيرته ويؤيدها سجل مجمع اللغة العربية.',['asemBaytarOwnAccount','asemBaytarAcademyLife']],
  [said,rafiq,'يسمي الصواف رفيقًا ابن رضا، وتعين مراجعة كتاب صباح قباني مارسيل أمًّا له.',['saidItuniFamilyDirectory','saidQabbaniFamilyReview']],
  [marcel,rafiq,'يعين عرض رياض طبارة مارسيل أمًّا لرفيق وعدنان.',['saidQabbaniFamilyReview']],
  [said,wafic,'بنوة مصرّح بها في حديث وفيق عن أثر والده رضا سعيد.',['saidFoundationWaficFather']]
];
