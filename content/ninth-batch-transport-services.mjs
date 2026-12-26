const tramFile='https://www.entreprises-coloniales.fr/proche-orient/Tramways%2Belectricite-Damas.pdf';

export const transportServiceSources = {
  damascusTramLines1907:['رولان دوسار ديسار، خطوط ترام دمشق في وثائق الشركات البلجيكية','https://www.levantineheritage.com/pdf/Empire-ottoman-Dussart-Desart.pdf#page=57','صورة ٥٧ من عرض تاريخي، تواريخ فتح خطَّي الصالحية والميدان ثم المهاجرين والشيخ محيي الدين.'],
  damascusTramPowerFile:['مجموعة نصوص شركة الترام والكهرباء، معمل التكية ومولدات دمشق',tramFile+'#page=2','ص ٢. يصف انتقال الطاقة من معمل التكية وأرقام الإنارة والتشغيل.'],
  damascusTramWorkshopContract:['مجموعة نصوص شركة الترام والكهرباء، عقد تزويد ورش الحجاز',tramFile+'#page=3','ص ٣. تلخص عقد حزيران ١٩٠٩ مع سكة الحجاز وأمده والعائد السنوي المدون.'],
  damascusMunicipalityElectricity:['المكتبة الوطنية الإسرائيلية، بلدية دمشق ضد شركة الكهرباء','https://blog.nli.org.il/ar/municipality-of-damascus/','مقالة عربية تدور حول سجل امتياز ومراسلات، وتشرح خلاف البلدية مع الشركة حول المدفوعات ومواعيد الإنارة.'],
  midanStreetSurveys:['إيف روجون ولوك فيلان، الميدان بوصفه امتدادًا عمرانيًا تاريخيًا','https://www.umifre.fr/c/1971','فهرس الدراسة وملخّصها. يقارن وضع ١٩٣٠ بتحولات التسعينيات ومخططات الشوارع وصلاتها بالغوطة.'],
  midanSuburbsRouteChapter:['المعهد الفرنسي للشرق الأدنى، تنظيم الطرق والأبنية في الميدان','https://www.umifre.fr/c/1635','فهرس الفصل السابع من ضواحي دمشق، يميز قراءة الميدان سنة ١٩٣٠ وطريق الحج والبيكات والأسواق.'],
  midanCaravanProvisions:['تشيغدم كافسجي أوغلو، المحور التجاري بين دمشق والميدان','https://s3.amazonaws.com/media.archnet.org/system/publications/contents/4860/original/DPC1573.pdf?1384786983=#page=25','ص ٩٤، الهامش ٣٦. يربط محور شمال دمشق وجنوبها بخدمة القافلة وتموينها في الميدان.'],
  damascusPilgrimLodging1699:['كوليت إستابليه وجان بول باسكوال، إقامة الحجاج في دمشق مطلع القرن الثامن عشر','https://www.persee.fr/doc/remmm_0997-1327_1995_num_77_1_1727','ص ٢٧٥–٢٨٦ من مجلة دراسات عوالم الإسلام والمتوسط. يتتبع موسم القدوم والإقامة وتشكيل القافلة.'],
  damascusPilgrimArrival1709:['إستابليه وباسكوال، أوقات وصول الحجاج وعودتهم','https://www.persee.fr/doc/remmm_0997-1327_1995_num_77_1_1727?pageId=T1_276','ص ٢٧٦. يقرأ تواريخ وصول جماعات من الحجاج ويذكر مدد الانتظار والقدوم بعد خروج القافلة في بعض المواسم.']
};

export const transportServicePlaces = [
  {id:'bab-al-musalla-midan',title:'باب المصلّى عند الميدان',aliases:['باب المصلى','Bab al-Mousalla','Bāb al-Muṣallā'],description:'عتبة عمرانية يعتمدها مسح الميدان في تعيين مجال الأحياء جنوب المدينة المسورة واتصالها بطريق القافلة.',refs:['midanStreetSurveys','midanSuburbsRouteChapter']},
  {id:'muhajirin-tram-district',title:'حي المهاجرين في دمشق',aliases:['المهاجرون','حي المهاجرين','خط المهاجرين','Mouhajirin'],description:'حي غربي الصالحية تؤرخ دراساته مراحل مساكن المهاجرين والماء والتوسع بالترام.',refs:['kadahMuhajirinSettlement','moubayedMuhajirinPalaces','damascusTramLines1907','tramArchive']}
];

const study=(id,title,era,axis,summary,places,paragraphs)=>
  ({id,title,era,axis,summary,places,paragraphs,batch:9});

export const transportServiceStudies = [
  study('damascus-tram-salihiyya-and-midan-february-1907','افتتاح ترام الصالحية والميدان في شباط ١٩٠٧','modern','النقل والخدمات والصحة','تقارن الدراسة افتتاح خطين ثم امتداد الخدمة إلى المهاجرين والشيخ محيي الدين.',['salihiyya','al-midan','muhajirin-tram-district','sahat-al-marjeh'],[
    ['يؤرخ عرض دوسار ديسار فتح خط الصالحية في ١٢ شباط ١٩٠٧، وخط الميدان في ١٤ شباط من السنة نفسها. يعطي العرض تاريخًا منفصلًا لكل خط.', ['damascusTramLines1907']],
    ['يذكر العرض إضافة خط المهاجرين سنة ١٩١٣ وخط الشيخ محيي الدين في السنة التالية. ويتوافق ذلك مع صورة اتساع شبكة النقل بعد بدء شركة الترام والإنارة عملها.', ['damascusTramLines1907','tramArchive']],
    ['يربط دليل الأطلس كل اسم بموضع الحي والدراسة. وتحتاج مواضع التوقف وترتيبها في كل افتتاح إلى نشرة تشغيل أو خريطة تفصيلية من الفترة المناسبة.', ['damascusTramLines1907','tramArchive']]
  ]),
  study('takiyah-hydropower-and-seasonal-tram-supply','معمل التكية ومولدات دمشق في تشغيل الترام والإنارة','modern','النقل والخدمات والصحة','توضح ملفات الشركة كيف تتصل شبكة المدينة بطاقة بردى وكيف عالجت تغير الإمداد في مواسمه.',['al-takiyah-wadi','barada','damascus'],[
    ['تذكر خلاصة ملف الشركة أن القسم الأكبر من الإمداد جاء من معمل كهرمائي في التكية عبر خط يصل إلى المدينة. وتقابل ذلك بوجود تجهيز لتوليد الكهرباء داخل دمشق.', ['damascusTramPowerFile','tramArchive']],
    ['يربط عرض دوسار ديسار اعتماد مولدات إضافية بتغير طاقة المياه موسميًا، ويذكر توريد مولد سنة ١٩٠٨ وأجهزة أخرى في ١٩١١. ويصف المقال الأرشيفي استخدام المازوت لمساندة التوربينات عند تراجع جريان بردى.', ['damascusTramLines1907','damascusMunicipalityElectricity']],
    ['تفيد المقارنة بين الملفين في قراءة الفرق بين قدرة التوليد المركبة واستمرار الإمداد خلال السنة. وتُراجع أقسام النهر ومواضع المحطات في مصادرها قبل تحويل الوصف العام إلى خريطة منشآت دقيقة.', ['damascusTramPowerFile','damascusMunicipalityElectricity','tramArchive']]
  ]),
  study('damascus-hejaz-workshops-electricity-contract-1909','عقد كهرباء ورش سكة الحجاز في حزيران ١٩٠٩','modern','النقل والخدمات والصحة','توضح وثيقة الشركة امتداد نشاط شبكة الكهرباء إلى أعمال صيانة السكة.',['damascus','qadam-railway-station','hejaz-link'],[
    ['يورد ملف شركة الترام والكهرباء بدء نفاذ عقد تزويد ورش سكة الحجاز بالكهرباء في حزيران ١٩٠٩. ويقول العرض إن أجل الاتفاق خمسة عشر عامًا.', ['damascusTramWorkshopContract']],
    ['تسمي الخلاصة أعمال الورش في دمشق جهةً تستفيد من الإمداد، وتدوّن بدلًا سنويًا قدره ٣٢ ألف فرنك. يسجل الأرشيف هذا الرقم بوصفه بندًا منقولًا، وتحتاج المدفوعات الفعلية إلى كشوف الحساب.', ['damascusTramWorkshopContract','tramArchive']],
    ['تساعد ذاكرة ورش القدم على فهم حضور المرفق في تاريخ العمالة. ويظل موقع نقطة ربط العقد بالشبكة وتعريف الورش المذكورة فيه على وجه التفصيل رهن أصل العقد أو مخطط التوصيل.', ['damascusTramWorkshopContract','qadamRailwayLabor']]
  ]),
  study('damascus-municipality-electric-street-lighting-dispute','مواعيد الإنارة في خلاف بلدية دمشق وشركة الكهرباء','modern','الحكم والإدارة والسياسة','يفصل الملف بين الافتتاح المعلن للخدمة وبين تنظيم ساعات الإنارة وحساباتها وحوادث الطريق.',['damascus-ottoman-municipality','damascus','sahat-al-marjeh'],[
    ['تذكر خلاصة الشركة تدشين الإنارة العامة في ١٤ آب ١٩٠٧ وهدف تزويد الشوارع بألف مصباح. ويعرض مقال مبني على مواد أرشيفية بروز المشكلات منذ المراحل الأولى للخدمة.', ['damascusTramPowerFile','damascusMunicipalityElectricity']],
    ['يصف المقال خلاف البلدية مع الشركة حول تسوية المدفوعات والبرنامج اليومي للإنارة، ويورد شكاوى متعلقة بتوسيع الشوارع وحوادث السير والأعطال. يبين ذلك كيف اجتمعت قضايا الطريق والإنارة في إدارة مرفق واحد.', ['damascusMunicipalityElectricity']],
    ['يفرّق سجل الأرشيف بين عدد المصابيح المخطط له في الشوارع وعدد مصابيح الاستعمال المنزلي في جدول الشركة. وتعتمد قراءة نتائج الشكاوى على قراراتها ووثائق المحاسبة عند توافرها.', ['damascusTramPowerFile','damascusMunicipalityElectricity','tramArchive']]
  ]),
  study('bab-al-musalla-to-midan-street-survey','باب المصلى وطريق القافلة في مسح شوارع الميدان','modern','الأحياء والعمران','تقارن الدراسة مجال الحي جنوب باب المصلى بمحور السفر والأسواق وخطط تنظيم الميدان.',['bab-al-musalla-midan','al-midan','damascus'],[
    ['يحدد روجون وفيلان مجال بحثهما في الأحياء الواقعة جنوب باب المصلى. ويعتمدان الرسوم والمقاطع لقراءة تنظيم الميدان سنة ١٩٣٠ وصلته بعمران دمشق والغوطة.', ['midanStreetSurveys']],
    ['يفرد فصل ضواحي دمشق دراسةً للطريق الواصل إلى الجنوب، ويضع بيكات الميدان وأسواقه وعلاقته بقطع الأرض ضمن قراءة مستقلة. وتربط دراسة معمارية أخرى تزوّد الحجاج بالمؤن والجمال بالميدان.', ['midanSuburbsRouteChapter','midanCaravanProvisions']],
    ['يقابل المسح بين هذا البناء العمراني وبين تحولاته حول زمن مخططي ١٩٣٧ و١٩٦٨. ويفصل الأرشيف تاريخ رصد الشارع عن استمرارية طريق القافلة التقليدي حتى يعين لكل طبقة مصدرها.', ['midanStreetSurveys','midanSuburbsRouteChapter','hajjRoad']]
  ]),
  study('damascus-pilgrim-lodging-waiting-and-muzayrib','انتظار الحجاج في دمشق قبل تجمّع القافلة في المزيريب','ottoman','النقل والخدمات والصحة','يقرأ البحث فترات الإقامة بوصفها جزءًا من خدمات الطريق بين مدينة دمشق ونقطة التجمع في حوران.',['damascus','al-midan','muzayrib-rail-endpoint'],[
    ['يضع إستابليه وباسكوال قدم الحجاج إلى دمشق في أوقات مختلفة من الموسم. وينقلان عن ابن كنان خبر قدوم جماعات من الروم في مواكب تفصل بين وصولها أيام أحيانًا.', ['damascusPilgrimLodging1699','damascusPilgrimArrival1709']],
    ['يذكر البحث أن تجمع القافلة الكبرى جرى في المزيريب بعد مرحلة الإقامة والاستعداد. وفي روايات مثل موسم ١٧١١ أدت مواعيد القدوم المتأخرة إلى انتظار بعض المسافرين مدة أطول في دمشق.', ['damascusPilgrimLodging1699','damascusPilgrimArrival1709']],
    ['يُسجل المزيريب هنا نقطة تجمّع للقافلة كما تذكرها الرواية؛ ويظهر لاحقًا باسم محطة في جدول حوران. توضح الإحالتان استمرار اسم المكان وتغير نوع خدمة السفر بين الشاهدين.', ['damascusPilgrimLodging1699','annual1317RailHauran']]
  ])
];

export const transportServiceEvents = [
  {year:'١٢ و١٤ شباط ١٩٠٧م',label:'فتح خطّي ترام الصالحية والميدان بحسب عرض توثيق الشركة',range:[1907,1907],refs:['damascusTramLines1907'],article:'damascus-tram-salihiyya-and-midan-february-1907'},
  {year:'١٩٠٩م',label:'بدء نفاذ عقد تزويد ورش سكة الحجاز بالكهرباء في حزيران',range:[1909,1909],refs:['damascusTramWorkshopContract'],article:'damascus-hejaz-workshops-electricity-contract-1909'}
];
