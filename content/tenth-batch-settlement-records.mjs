const planning = 'الأحياء والعمران';
const population = 'السكان والهجرات والذاكرة';
const education = 'التعليم والأديان والأوقاف';
const services = 'النقل والخدمات والصحة';

export const settlementRecordSources = {
  unrwaJaramanaCamp2024:['الأونروا، ملف مخيم جرمانا','https://www.unrwa.org/where-we-work/our-locations/syria/jaramana-camp','نُشر في ٢١ كانون الثاني ٢٠٢٦. السكن قرب طريق المطار، انتقال أسر في ١٩٩٤، وأرقام الإقامة والتسجيل حتى ٢٠٢٤.'],
  unrwaSbeinehCamp2024:['الأونروا، ملف مخيم السبينة','https://www.unrwa.org/where-we-work/syria/sbeineh-camp','نُشر في ١٥ كانون الثاني ٢٠٢٦. العلاقة ببلدة السبينة، النزوح في ٢٠١٣، والعودة في أيلول ٢٠١٧، والتسجيل في نيسان ٢٠٢٤.'],
  unrwaKhanEshiehCamp2024:['الأونروا، ملف مخيم خان الشيح','https://www.unrwa.org/ar/where-we-work/our-locations/swrya/mkhym-khan-alshyh','ملف منشور في ٢٠٢٦ يصف الخان واللجوء بعد ١٩٤٨، وصعوبات الوصول ٢٠١٣–٢٠١٦، وبيانات التسجيل في نيسان ٢٠٢٤.'],
  unrwaKhanDunounCamp2024:['الأونروا، ملف مخيم خان دنون','https://www.unrwa.org/ar/where-we-work/our-locations/syria/khan-dunoun-camp','وصف اللجوء إلى الخان بعد ١٩٤٨ وتغير السكان. بيانات التسجيل لاجئي فلسطين في نيسان ٢٠٢٤.'],
  unrwaKhanDunounFounding:['الأونروا، بطاقة تأسيس مخيم خان دنون','https://www.unrwa.org/sites/default/files/2409_19_khan_dunoun_camp_profile.pdf#page=1','ص ١، تاريخ إنشاء المخيم ١٩٥٠–١٩٥١، وأعداد التسجيل في نيسان ٢٠٢٤.'],
  unrwaQabrEssitCamp2024:['الأونروا، ملف مخيم قبر الست','https://www.unrwa.org/where-we-work/syria/qabr-essit-camp','وصف صلة المخيم ببلدة السيدة زينب، أعداد السكان قبل النزاع، وتسجيل نيسان ٢٠٢٤.'],
  unrwaQabrEssitServices2014:['الأونروا، تاريخ استئناف الخدمات في مخيم قبر الست','https://www.unrwa.org/newsroom/press-releases/unrwa-statement-deadly-attack-sayyida-zeinab-11-june-killing-five-palestine','بيان في حزيران ٢٠١٦، فقرة الخلفية: تأريخ إنشاء المخيم واستئناف الخدمات في تشرين الثاني ٢٠١٤.'],
  unrwaHusseiniyehReturnInterview:['الأونروا، قراءة ميدانية لعودة العائلات إلى الحسينية','https://www.unrwa.org/newsroom/features/new-beginning-palestine-refugees-husseiniyeh-syria-%E2%80%9Chaving-start-over-not-easy%E2%80%9D','خبر ميداني منشور عن عودة نحو ٦٬٠٠٠ أسرة في آب ٢٠١٥ وإعادة الحياة إلى البلدة.'],
  unrwaOperations2015Husseiniyeh:['الأونروا، مراجعة العمليات في سورية سنة ٢٠١٥','https://www.unrwa.org/sites/default/files/content/resources/syria_unrwa_operations_achievementsin_2015.pdf.pdf#page=1','ص ١، ملخص سنوي يورد نحو ٧٬٢٠٠ أسرة عائدة إلى الحسينية.'],
  unrwaSchoolsHusseiniyeh2015:['الأونروا، استئناف التعليم في الحسينية','https://www.unrwa.org/newsroom/videos/unrwa-schools-open-syria','خلفية منشورة عن انتقال عائلات من الحسينية إلى جرمانا ثم استئناف التعليم بعد العودة.'],
  unrwaDamascusTrainingHistoric:['الأونروا، تاريخ مركز تدريب دمشق','https://www.unrwa.org/news-reports/features/valuable-vocations-and-real-opportunities','تأريخ إنشاء المركز إلى ١٩٦١ وعرض توسع التدريب الفني والمهني في تقرير تاريخي.'],
  unrwaDamascusTraining2026:['الأونروا، تدريب مهني وتقني في مركز دمشق سنة ٢٠٢٦','https://www.unrwa.org/news-reports/features/mohammeds-journey-displacement-future-innovation-through-unrwa','مادة منشورة عن طالب بالغ من اليرموك تتضمن وصف البرامج الحالية ومددها.'],
  unrwaKhanEshiehAlBiriya2026:['الأونروا، اتفاق إعادة بناء مدرسة بيريا في خان الشيح','https://www.unrwa.org/ar/news-reports/albyanat-alshfyt/alsndwq-alkwyty-lltnmyt-alaqtsadyt-alrbyt-syqdm-dma-bqymt-25-mlywn','بيان سنة ٢٠٢٦. توقيع اتفاق مشروع مدرسة، ووصف الغرف والمرافق المزمعة.'],
  syriaMics2006Survey:['يونيسف، بطاقة المسح العنقودي لسورية سنة ٢٠٠٦','https://micsnada.unicef.org/index.php/catalog/117','بيانات تصميم العينة القطرية، الفترة الميدانية من نيسان إلى حزيران وأعداد الأسر.'],
  syriaMics2026Mezzeh:['سانا، المسح العنقودي الوطني متعدد المؤشرات لسنة ٢٠٢٦','https://sana.sy/locals/2662882/','بيان في ١٢ كانون الأول ٢٠٢٦ عن تدريب الباحثين في المزة وبدء الجمع الميداني وبنود إطار العينة.']
};

export const settlementRecordPlaces = [
  {id:'jaramana-camp-rif-damascus',title:'مخيم جرمانا في ريف دمشق',aliases:['مخيم جرمانا','Jaramana Camp'],description:'تجمع تسميه الأونروا بجوار جرمانا. تفصل دراساته بين عدد المسجلين في المخيم وعدد سكان البلدة في التعداد العام.',refs:['unrwaJaramanaCamp2024','damascusCensus2004Copy']},
  {id:'husseiniyeh-rif-damascus',title:'تجمع الحسينية في ريف دمشق',aliases:['الحسينية','الحسينية تجمع اللاجئين','Husseiniyeh'],description:'بلدة تناولتها تقارير إعادة الإسكان والانتقال من جرمانا والعودة سنة ٢٠١٥، وتختلف فيها وحدات تقدير العائدين.',refs:['unrwaJaramanaCamp2024','unrwaHusseiniyehReturnInterview','kanaanDamascusHousing2014']},
  {id:'sbeineh-camp-rif-damascus',title:'مخيم السبينة في ريف دمشق',aliases:['مخيم السبينة','Sbeineh Camp'],description:'مخيم قرب بلدة السبينة، تؤرخ بطاقة الأونروا انتقال السكان وبدء العودة وتدل على مصادر التسجيل.',refs:['unrwaSbeinehCamp2024','damascusCensus2004Copy']},
  {id:'khan-eshieh-camp-rif-damascus',title:'مخيم خان الشيح في ريف دمشق',aliases:['خان الشيح','مخيم خان الشيح','Khan Eshieh'],description:'تجمع سكني بجوار بقايا الخان التاريخي على طريق جنوب غربي دمشق، مع بيانات منشورة عن بدايات اللجوء والخدمات والتعليم.',refs:['unrwaKhanEshiehCamp2024','unrwaKhanEshiehAlBiriya2026']},
  {id:'khan-dunoun-camp-rif-damascus',title:'مخيم خان دنون في ريف دمشق',aliases:['خان دنون','مخيم خان دنون','Khan Dunoun'],description:'تجمع جنوب دمشق نشأ بجوار موقع خان القوافل. تميز دراسته اللجوء الأول من تاريخ تأسيس المخيم وخدماته.',refs:['unrwaKhanDunounCamp2024','unrwaKhanDunounFounding']},
  {id:'qabr-essit-camp-rif-damascus',title:'مخيم قبر الست قرب السيدة زينب',aliases:['قبر الست','مخيم قبر الست','Qabr Essit','Qaber Essit'],description:'تجمع قريب من بلدة السيدة زينب وفق ملف الأونروا. يبقى رقم تسجيل الوكالة في وحدة المخيم مقابل رقم البلدة في التعداد.',refs:['unrwaQabrEssitCamp2024','damascusCensus2004Copy']},
  {id:'damascus-vocational-training-centre',title:'مركز تدريب دمشق التابع للأونروا',aliases:['مركز تدريب دمشق','Damascus Training Centre','DTC'],description:'مركز تعليم تقني ومهني بدأ عمله سنة ١٩٦١. تصل بطاقته إلى دراسات تغير البرامج وشهادات التعليم المنشورة.',refs:['unrwaDamascusTrainingHistoric','unrwaDamascusTraining2026']},
  {id:'al-biriya-school-khan-eshieh',title:'مدرسة بيريا في مخيم خان الشيح',aliases:['مدرسة بيريا','Al Biriya School'],description:'مدرسة في خان الشيح وردت في إعلان إعادة البناء عام ٢٠٢٦. يخص البيان اتفاق المشروع ومواصفاته المزمعة.',refs:['unrwaKhanEshiehAlBiriya2026']}
];

const study=(id,title,era,axis,summary,places,paragraphs)=>({id,title,era,axis,summary,places,paragraphs,batch:10});

export const settlementRecordStudies = [
  study('jaramana-road-project-household-relocation-1994','انتقال أسر من مخيم جرمانا إلى الحسينية عام ١٩٩٤','modern',planning,'تتابع البطاقة أثر مشروع طريق في مباني المدرسة والمركز والسكن ووجهات الانتقال.',['jaramana-camp-rif-damascus','husseiniyeh-rif-damascus','jaramana-rural'],[
    ['يتناول ملف الأونروا إنشاء طريق مر في جرمانا سنة ١٩٩٤. ويذكر إزالة مدرسة تابعة للوكالة وجزء من مركز مجتمعي وفقد مساكن في نطاق المشروع.',['unrwaJaramanaCamp2024']],
    ['حسب الملف نقلت أسر إلى سكن حكومي جديد في الحسينية، بينما سكنت أخرى في تجمعات قريبة. وتتناول دراسة كنعان الحسينية بكونها حالة بحثية لفهم إعادة الإسكان على حافة تجمع دمشق.',['unrwaJaramanaCamp2024','kanaanDamascusHousing2014']],
    ['تكمل رواية تعليمية نشرتها الوكالة بعد ذلك قصة انتقال في الاتجاه العكسي أثناء النزوح في العقد التالي. وتوثق الدراستان مسارين في زمنين، ويمكن مراجعة سجلات الإسكان بقدر ما تتاح من بيانات تجميعية.',['unrwaJaramanaCamp2024','unrwaSchoolsHusseiniyeh2015']]
  ]),
  study('jaramana-camp-registered-and-resident-numbers','جرمانا البلدة والمخيم وأعداد المسجلين','current',population,'يضع البحث أربعة أعداد مختلفة النطاق والتاريخ إلى جانب تعريف كل واحد منها.',['jaramana-camp-rif-damascus','jaramana-rural','yarmouk'],[
    ['يقيد تعداد ٢٠٠٤ لجرمانا رقم ١١٤٬٣٦٣ في جدول ريف دمشق. ويعالج ملف الأونروا مخيم جرمانا بوصفه نطاق خدمة مختلفًا في مجال البلدة الأوسع.',['damascusCensus2004Copy','unrwaJaramanaCamp2024']],
    ['يورد ملف المخيم أكثر من ثمانية عشر ألف لاجئ فلسطيني قبل ٢٠١١، ونحو تسعة وأربعين ألفًا للمخيم ومحيطه في فترة النزاع، ويربط الزيادة بنزوح أشخاص من أماكن أخرى منها اليرموك.',['unrwaJaramanaCamp2024']],
    ['كان نحو ثلاثة عشر ألف شخص مسجلين في المخيم لدى الوكالة في نيسان ٢٠٢٤. يختص هذا السطر بصفة التسجيل، بينما قد تعبر أرقام الفترات الأخرى عن الإقامة الفعلية أو عن المخيم ومحيطه معًا.',['unrwaJaramanaCamp2024']]
  ]),
  study('sbeineh-town-camp-and-return-2017','السبينة البلدة والمخيم والعودة سنة ٢٠١٧','current',population,'يقرأ البحث وحدات العدد في البلدة والمخيم ويؤرخ بدء العودة بعد النزوح.',['sbeineh-camp-rif-damascus','rural-damascus-governorate-population'],[
    ['تضع الأونروا المخيم بجوار بلدة السبينة جنوب دمشق. ويسجل تفريغ التعداد في ٢٠٠٤ بلدة السبينة بعدد ٦٢٬٥٠٩. يخص هذا الرقم السطر الإداري للبلدة.',['unrwaSbeinehCamp2024','damascusCensus2004Copy']],
    ['يذكر ملف المخيم أن عدد سكانه قبل موجة النزوح قرابة ٢٢٬٦٠٠، وأنهم نزحوا منه في ٢٠١٣، وأن العودة إلى البيوت بدأت في أيلول ٢٠١٧. ويربط الملف حياة السكان قبل النزوح بالعمل في المعامل والمزارع المحيطة.',['unrwaSbeinehCamp2024']],
    ['يضع ملف الأونروا التسجيل في نيسان ٢٠٢٤ عند نحو ستة عشر ألفًا. يعين الأرشيف تاريخين لما ورد عن حركة السكان في المخيم ويترك رقم التعداد مربوطًا بنطاق البلدة.',['unrwaSbeinehCamp2024','damascusCensus2004Copy']]
  ]),
  study('khan-eshieh-caravan-shelter-to-camp','من الخان إلى المخيم في خان الشيح','modern',population,'تتبع الدراسة استعمال موضع من طريق القوافل للإيواء ونشوء تجمع سكني في محيطه.',['khan-eshieh-camp-rif-damascus','sahnaya-vilayet-distance','rural-damascus-governorate-population'],[
    ['تربط بطاقة الأونروا اسم المخيم بآثار خان كان يستعمل لمبيت القوافل على الطريق جنوب غربي دمشق. وتذكر إيواء الخان وافدين فلسطينيين منذ ١٩٤٨.',['unrwaKhanEshiehCamp2024']],
    ['تصنف المادة المنشورة تاريخ الإيواء الأول ضمن تاريخ المخيم ثم تتناول تطور الخدمات. وفي وصف مرحلة ٢٠١٣–٢٠١٦ ورد أن صعوبة الوصول دفعت سكانًا إلى طلب الخدمة من مراكز في صحنايا وخان دنون.',['unrwaKhanEshiehCamp2024']],
    ['يوثق الملف تسجيل نحو ستة عشر ألف لاجئ فلسطيني في نيسان ٢٠٢٤. ويُسند رقم التسجيل إلى المخيم وحده، بينما تُبحث قرى الطرق إلى خان الشيح ومراكز القوافل في خرائطها ووثائقها.',['unrwaKhanEshiehCamp2024','annual1317QatanaVillages']]
  ]),
  study('khan-dunoun-1948-shelter-and-1950-51-camp','خان دنون من موقع إيواء إلى تأسيس المخيم','modern',population,'يفصل البحث بين اللجوء إلى آثار الخان بعد ١٩٤٨ وتاريخ إنشاء المخيم وفق ملف الوكالة.',['khan-dunoun-camp-rif-damascus','rural-damascus-governorate-population'],[
    ['تصف الأونروا بقايا خان دنون جنوب دمشق في إطار طريق للقوافل. وأصبح الموضع بعد ١٩٤٨ مكان إيواء للاجئين فلسطينيين من قرى في الشمال.',['unrwaKhanDunounCamp2024']],
    ['تؤرخ بطاقة المخيم تأسيسه إلى ١٩٥٠–١٩٥١، وتذكر بطاقة الوكالة اللاحقة أن عدد اللاجئين المقيمين بلغ حوالي عشرة آلاف بحلول ٢٠١١. وتذكر وصول أسر نازحة من مناطق أخرى أثناء النزاع.',['unrwaKhanDunounFounding','unrwaKhanDunounCamp2024']],
    ['يسجل الملف نحو ١٣٬٨٠٥ مسجلين في نيسان ٢٠٢٤. تفيد كتابة صفة التسجيل في دلالة الرقم عند مقابلة وثيقة التأسيس بتاريخ المباني الأقدم وتقديرات السكان المقيمين.',['unrwaKhanDunounFounding','unrwaKhanDunounCamp2024']]
  ]),
  study('qabr-essit-camp-sayyida-zaynab-two-scopes','قبر الست والسيدة زينب في سجلات السكان والخدمات','current',population,'يحدد البحث نطاق المخيم المجاور للبلدة ومراحل الإقامة واستئناف الخدمات.',['qabr-essit-camp-rif-damascus','sayyida-zaynab-rural','husseiniyeh-rif-damascus'],[
    ['تضع الأونروا مخيم قبر الست بجوار السيدة زينب، وتورد في بيانها تأسيسه سنة ١٩٤٨. ويظهر اسم السيدة زينب بوصفه بلدة في تعداد ريف دمشق سنة ٢٠٠٤.',['unrwaQabrEssitCamp2024','unrwaQabrEssitServices2014','damascusCensus2004Copy']],
    ['يورد ملف المخيم ٢٣٬٧٠٠ من لاجئي فلسطين قبل النزاع. وتوثّق خلفية البيان الرسمي توقف بعض الخدمات ثم استئناف نطاق عمل الوكالة في تشرين الثاني ٢٠١٤، مع تغير السكان وتوافد أشخاص من مواضع أخرى.',['unrwaQabrEssitCamp2024','unrwaQabrEssitServices2014']],
    ['تورد البطاقة نحو ١٦٬٦٠٠ من المسجلين في نيسان ٢٠٢٤. وتُفهم المقارنة عبر تحديد الإقامة أو التسجيل في كل تاريخ وإبقاء نطاق البلدة منفصلًا عن المخيم.',['unrwaQabrEssitCamp2024','damascusCensus2004Copy']]
  ]),
  study('husseiniyeh-return-and-school-access-2015','العودة إلى الحسينية واستئناف التعليم سنة ٢٠١٥','current',population,'يقارن البحث تقديرًا ميدانيًا لعودة الأسر بحصيلة تقرير سنوي ويصل العودة بفتح التعليم.',['husseiniyeh-rif-damascus','jaramana-camp-rif-damascus','qabr-essit-camp-rif-damascus'],[
    ['ترجع مادة من الوكالة عودة نحو ستة آلاف أسرة فلسطينية إلى الحسينية إلى آب ٢٠١٥ بعد انقطاع طويل. ويعطي ملخصها السنوي رقمًا يقارب سبعة آلاف ومئتي أسرة عائدة، بحسب نطاق عدّ التقرير وتوقيته.',['unrwaHusseiniyehReturnInterview','unrwaOperations2015Husseiniyeh']],
    ['يصف الخبر صعوبات إعادة السكن والخدمات، وتذكر مادة تعليمية انتقال أسرة من الحسينية إلى مخيم جرمانا أثناء النزوح ثم الالتحاق بالتعليم مجددًا. تُقرأ الشهادة في حدود الأسرة التي وثقت الوكالة مسارها.',['unrwaHusseiniyehReturnInterview','unrwaSchoolsHusseiniyeh2015']],
    ['تُحفظ حصيلة العودة بوحدة الأسرة في كلا المصدرين. ويلزم للوصول إلى تقدير سكان البلدة في تاريخ معين بيان بعدد المقيمين ومجال التغطية، يختلف عن عدّ حركات العودة في فترة معلومة.',['unrwaOperations2015Husseiniyeh','unrwaHusseiniyehReturnInterview','censusUrbanUnitUN']]
  ]),
  study('damascus-training-centre-palestinian-youth-1961-2026','مركز تدريب دمشق ومسارات التعليم المهني من ١٩٦١ إلى ٢٠٢٦','modern',education,'يتتبع البحث مؤسسة تربط أحياء ومواضع نزوح في دمشق ببرامج تدريب متغيرة.',['damascus-vocational-training-centre','yarmouk','damascus'],[
    ['ترجع الأونروا تأسيس مركز تدريب دمشق إلى سنة ١٩٦١. ويذكر وصفها التاريخي أن المركز استقبل نحو مئتي طالب في سنواته الأولى، مع زيادة نطاق خدمات التعليم الفني بمرور الزمن.',['unrwaDamascusTrainingHistoric']],
    ['في مادة منشورة سنة ٢٠٢٦ تعرض الوكالة قصة طالب بالغ من اليرموك وتذكر برامج فنية ومهنية بمدد مختلفة. تربط الشهادة بين انتقال شاب من الحي إلى مركز التعليم وتطور نوع التخصصات داخله.',['unrwaDamascusTraining2026']],
    ['تسمح المقارنة بين المصدرين بتأريخ المؤسسة وتغير البرامج. وتحتاج مقارنة المقبولين أو الخريجين في كل مرحلة إلى إحصاء دراسي يعرف الفترة والتخصص، إلى جانب خبر السجل المؤسسي.',['unrwaDamascusTrainingHistoric','unrwaDamascusTraining2026']]
  ]),
  study('mics-2006-and-damascus-mezzeh-fieldwork-2026','من مسح ٢٠٠٦ إلى تدريب فرق مسح الأسر في المزة سنة ٢٠٢٦','current',population,'يقارن البحث بين سجل عينة مكتملة وإعلان بدء دورة جديدة لجمع مؤشرات الأسر.',['mezzeh','damascus','damascus-governorate-population'],[
    ['تعطي بطاقة يونيسف للمسح السوري سنة ٢٠٠٦ بيانات ميدانية من نيسان إلى حزيران، وتكتب ٢٠٬٠٢٢ أسرة في العينة و١٩٬٠١٩ أسرة تمت مقابلتها. الرقمان يغطيان العينة الوطنية بحسب وصف السجل.',['syriaMics2006Survey']],
    ['يذكر إعلان كانون الأول ٢٠٢٦ أن الباحثين تدربوا في مركز بالمزة بين ٢١ و٢٦ تشرين الثاني. وبدأ جمع البيانات في ١ كانون الأول مع نافذة عمل ميداني معلنة حتى ٣٠ منه. يهتم المسح بمؤشرات الأطفال والنساء والأسر.',['syriaMics2026Mezzeh']],
    ['يحتفظ الأرشيف بعدد المقابلات المنشور لسنة ٢٠٠٦ وبخبر بدء الميدان في سنة ٢٠٢٦. وتضاف مؤشرات دمشق عند صدور نتائج تحدد الجهة الجغرافية والعينة التي تعطي الرقم ومقدار تغطيتها.',['syriaMics2006Survey','syriaMics2026Mezzeh']]
  ]),
  study('khan-eshieh-biriya-school-rebuild-agreement-2026','مدرسة بيريا في ملف إعادة الخدمات في خان الشيح','current',services,'يوثق البحث تاريخ اتفاق المشروع ويربطه بما يقوله ملف المخيم عن مباني التعليم السابقة.',['al-biriya-school-khan-eshieh','khan-eshieh-camp-rif-damascus'],[
    ['تفرق بطاقة خان الشيح بين مبانٍ مدرسية تضررت ومبانٍ أُعيد تأهيلها في ٢٠١٧ و٢٠١٨. ويوضح ترتيب الأحداث أن توثيق عودة التعليم يجري مدرسةً مدرسةً مع تاريخ العمل فيها.',['unrwaKhanEshiehCamp2024']],
    ['في ٢٠٢٦ نشرت الأونروا خبر توقيع اتفاق إعادة بناء مدرسة بيريا في المخيم. وذكر البيان أربع عشرة غرفة صفية ضمن التصور، إلى جانب مرافق الصرف والمياه وتجهيزات تعليمية متخصصة.',['unrwaKhanEshiehAlBiriya2026']],
    ['يؤرخ الأرشيف هذه المرحلة إلى توقيع الاتفاق. ويُراجع الافتتاح وعدد المستفيدين عند نشر محضر استلام أو تقرير تسجيل ودوام، لرد كل تغير خدمي إلى تاريخه ومجاله.',['unrwaKhanEshiehCamp2024','unrwaKhanEshiehAlBiriya2026']]
  ])
];

export const settlementRecordEvents = [
  {year:'١٩٥٠–١٩٥١م',label:'تأسيس مخيم خان دنون بحسب ملف الأونروا',range:[1950,1951],refs:['unrwaKhanDunounFounding'],article:'khan-dunoun-1948-shelter-and-1950-51-camp'},
  {year:'١٩٦١م',label:'تأسيس مركز تدريب دمشق',range:[1961,1961],refs:['unrwaDamascusTrainingHistoric'],article:'damascus-training-centre-palestinian-youth-1961-2026'},
  {year:'١٩٩٤م',label:'انتقال أسر من مخيم جرمانا في سياق مشروع الطريق',range:[1994,1994],refs:['unrwaJaramanaCamp2024'],article:'jaramana-road-project-household-relocation-1994'},
  {year:'٢٠١٥م',label:'عودة أسر واستئناف خدمات في الحسينية',range:[2015,2015],refs:['unrwaHusseiniyehReturnInterview','unrwaOperations2015Husseiniyeh'],article:'husseiniyeh-return-and-school-access-2015'},
  {year:'أيلول ٢٠١٧م',label:'بدء عودة لاجئين إلى مخيم السبينة',range:[2017,2017],refs:['unrwaSbeinehCamp2024'],article:'sbeineh-town-camp-and-return-2017'},
  {year:'كانون الأول ٢٠٢٦م',label:'بدء أعمال المسح العنقودي بعد تدريب الباحثين في المزة',range:[2026,2026],refs:['syriaMics2026Mezzeh'],article:'mics-2006-and-damascus-mezzeh-fieldwork-2026'}
];

export const settlementRegister = [
  {place:'jaramana-camp-rif-damascus',number:13000,study:'jaramana-camp-registered-and-resident-numbers',ref:'unrwaJaramanaCamp2024'},
  {place:'sbeineh-camp-rif-damascus',number:16000,study:'sbeineh-town-camp-and-return-2017',ref:'unrwaSbeinehCamp2024'},
  {place:'khan-eshieh-camp-rif-damascus',number:16000,study:'khan-eshieh-caravan-shelter-to-camp',ref:'unrwaKhanEshiehCamp2024'},
  {place:'khan-dunoun-camp-rif-damascus',number:13805,study:'khan-dunoun-1948-shelter-and-1950-51-camp',ref:'unrwaKhanDunounCamp2024'},
  {place:'qabr-essit-camp-rif-damascus',number:16600,study:'qabr-essit-camp-sayyida-zaynab-two-scopes',ref:'unrwaQabrEssitCamp2024'}
];
