const city='damascus';
const art='الفنون والحياة اليومية';
const family='العائلات والأعلام';
const dhulGhina='dhul-ghina-midan-family';
const ayman='ayman-ahmad-and-muhammad-ali-dhul-ghina';
const said='rida-said-damascus-medical-institute';
const aytoni='muhammad-aytoni-damascus-theater-actor';
const conference='rida-said-university-conference-center';
const qabbani='sabah-nizar-tawfiq-qabbani-damascus';
const kurdAli='muhammad-kurd-ali-muqtabas-damascus';
const issa='yusuf-and-khalid-al-issa-alif-ba';
const amin='amin-said-alif-ba-editor';
const faris='faris-al-khoury-damascus-un-records';
const radio='damascus-radio-baghdad-street';
const tv='damascus-television-qasioun-1960';
const shamaa='sami-al-shamaa-damascus-radio-and-clubs';
const taghlibi='nashat-al-taghlibi-damascus-press-and-radio';
const exhibition='damascus-exhibition-city-book-fair';
const opera='damascus-opera-house';
const firdous='firdous-cinema-damascus';
const cinemaDamascus='cinema-damascus-barada-bank';
const hamra='hamra-theater-damascus';
const qabbaniStage='abu-khalil-qabbani-theater-damascus';
const flowerTheater='zaharat-damascus-theater-1910';
const abuRummaneh='abu-rummaneh-cultural-centre-damascus';
const qasioun='qasioun-wahda-damascus-club';
const marj='marj-al-akhdar-qasioun-ground';
const ghoutaClub='al-ghouta-sports-club-damascus';
const fayhaa='fayhaa-stadium-damascus';
const barada='barada-sports-club-damascus';
const syrmh=(date,slug)=>new URL(date+'/'+slug+'/','https://syrmh.com/').href;
const sana=path=>'https://sana.sy/'+path;

export const cultureCompletionSources={
  hamraNostalgiaProgramme2026:['سانا، موعد نوستالجيا في مفكرة ٢ تشرين الأول',sana('culture-and-arts/2595400/'),'مفكرة الفعاليات التي تسمي العرض على مسرح الحمراء الجمعة ٢ تشرين الأول ٢٠٢٦.'],
  hamraNostalgiaCast2026:['بوسطة، عرض نوستالجيا وأسماء المشاركين في الحمراء','https://www.bostah.com/2026/10/01/%D9%86%D9%88%D8%B3%D8%AA%D8%A7%D9%84%D8%AC%D9%8A%D8%A7-%D8%B0%D8%A7%D9%83%D8%B1%D8%A9-%D8%A7%D9%84%D9%81%D9%86-%D8%A7%D9%84%D8%B3%D9%88%D8%B1%D9%8A-%D9%8A%D8%B9%D9%8A%D8%AF-%D8%B4%D8%A7%D8%B1%D8%A7%D8%AA-%D8%A7%D9%84%D9%85%D8%B3%D9%84%D8%B3%D9%84%D8%A7%D8%AA-%D8%A5%D9%84%D9%89-%D9%85%D8%B3%D8%B1%D8%AD-%D8%A7%D9%84%D8%AD%D9%85%D8%B1%D8%A7%D8%A1-%D8%A8%D8%AF%D9%85%D8%B4%D9%82','تغطية عرض ١ تشرين الأول ٢٠٢٦، وتسمية محمد أيتوني في عداد الممثلين.'],
  damascusMuhammadAytoniFilmography:['السينما.كوم، بطاقة الأعمال الفنية لمحمد أيتوني','https://elcinema.com/person/2126867/filmography','فهرس أدوار منشورة باسم محمد أيتوني وصيغته باللاتينية.'],
  aymanDhulGhinaLiteraryInterview:['مجلة الأدب الإسلامي، حوار أيمن بن أحمد ذو الغنى', 'https://www.alukah.net/culture/8/166790/','حوار منشور في ٢٧ كانون الأول ٢٠٢٣ يذكر الأب أحمد ذو الغنى ويصف أثره في القراءة والنشر.'],
  aymanDhulGhinaEditorialInventory:['الألوكة، صفحة لقاءات أيمن بن أحمد ذو الغنى','https://www.alukah.net/web/zoulghina/11732','فهرس أعمال ودراسات حوارية يظهر الاسم كاملاً وتواريخ المواد المنشورة.'],
  ridaSaidConferenceHealthFeb2025:['سانا، ورشة نظم المعلومات الصحية في مركز رضا سعيد',sana('governorates/damascus/2187048/'),'يعيّن التقرير مركز المؤتمرات مقرًا لورشة في ٢ شباط ٢٠٢٥.'],
  ridaSaidConferenceUniversitiesMay2025:['سانا، ندوة جامعتي دمشق وغازي عينتاب في مركز رضا سعيد',sana('governorates/damascus/2226005/'),'يحدد المركز مكانًا لندوة علمية في ٢٩ أيار ٢٠٢٥.'],
  tawfiqQabbaniFamilyBio:['التاريخ السوري المعاصر، توفيق قباني وأبناؤه',syrmh('2024/04/30','توفيق-قباني'),'ملف يتيح قراءة صلة الأب بالأبناء في ترجمة مستقلة.'],
  nizarQabbaniFamilyBiography:['التاريخ السوري المعاصر، نزار قباني',syrmh('2019/04/30','نزار-قباني'),'ترجمة للشاعر تتناول صلة ولادته ونشأته بالمدينة.'],
  kurdAliBrothersEnvelope1921:['التاريخ السوري المعاصر، غلاف رسالة محمد كرد علي إلى محمود',syrmh('2023/01/02','غلاف-رسالة-من-محمد-كردعلي-إلى-أخيه-محمو'),'بطاقة غلاف بريدي سنة ١٩٢١، تسمي الأخوين وجهة المراسلة في القاهرة.'],
  alifBaDamascusPaperChronology:['التاريخ السوري المعاصر، مراحل صحيفة ألف باء',syrmh('2018/11/01','صحيفة-ألف-باء-سوريا'),'يورد أسماء المؤسسين ومسار إدارة الصحيفة وتعاقب يوسف العيسى وخالد العيسى.'],
  yusufAlIssaPressBiography:['التاريخ السوري المعاصر، الصحفي يوسف العيسى',syrmh('2024/11/07','يوسف-العيسى'),'ترجمة تتناول مرحلة العمل الصحفي في دمشق وموقع ألف باء في سيرته.'],
  locDamascusBaathBibliographicRecord:['مكتبة الكونغرس، الفهرس الببليوغرافي لصحيفة البعث', 'https://www.loc.gov/item/2001225995/','السجل يميّز بين اسم الصحيفة ومكان النشر ونطاق الأعداد المحفوظ في المجموعة.'],
  damascusBookFairDigitalDiscussion2026:['سانا، النشر الورقي والرقمي في معرض دمشق للكتاب',sana('culture-and-arts/2400522/'),'تغطية ١٢ شباط ٢٠٢٦ لنقاشات دارت حول وسائط النشر في المعرض.'],
  damascusBookFairMediaCoverage2026:['سانا، مشاركة وسائل الإعلام في معرض دمشق للكتاب',sana('locals/2393908/'),'خبر ٦ شباط ٢٠٢٦ يصف الحضور الإعلامي في مدينة المعارض.'],
  northPublishersDamascusBookFair2026:['سانا، حضور دور نشر ومكتبات شمال سورية في معرض دمشق',sana('culture-and-arts/2394215/'),'شهادات ناشرين عن المشاركة في دورة شباط ٢٠٢٦.'],
  samiShamaaBroadcastBiography:['التاريخ السوري المعاصر، سامي الشمعة',syrmh('2019/02/15','سامي-الشمعة'),'ترجمة تتيح ربط إدارة الإذاعة بخبر الشمعة في ذاكرة المحطة.'],
  nashatTaghlibiPressBiography:['التاريخ السوري المعاصر، نشأت التغلبي في الصحافة والإذاعة',syrmh('2019/02/15','نشأت-التغلبي'),'ترجمة تذكر القبس وإذاعة دمشق وموضع شارع بغداد وتربطها بمراحل مهنية متعاقبة.'],
  damascusTelevisionProgrammingIndex:['التاريخ السوري المعاصر، فهرس برامج التلفزيون السوري',syrmh('2019/08/29','المسلسلات-السورية'),'فهرس عناوين وفئات لقراءة الإنتاج التلفزيوني واختيار مواد مستقلة للتوثيق.'],
  damascusOperaDocumentaryApril2026:['سانا، عرض خفايا الحراك في دمشق بدار الأوبرا في نيسان',sana('culture-and-arts/2459835/'),'خبر عرض في ٢٥ نيسان ٢٠٢٦ وتحديث على الصفحة في ٢٩ منه.'],
  damascusOperaDocumentaryNovember2026:['سانا، عرض خفايا الحراك في موسم التحرير',sana('culture-and-arts/2648781/'),'خبر ٢٩ تشرين الثاني ٢٠٢٦ يعيّن مسرح الدراما في دار الأوبرا مقرًا للعرض.'],
  damascusOperaGagnon2010:['ويكيميديا كومنز، دار الأوبرا في تصوير برنار غانيون','https://commons.wikimedia.org/wiki/File:Damascus_Opera_House.jpg','صورة خارجية مؤرخة ٨ نيسان ٢٠١٠، منشورة وفق CC BY-SA 3.0.'],
  damascusOperaCoordinate:['ماب كارتا، دار الأوبرا في دمشق','https://mapcarta.com/N1246877086','موضع مبنى دار الأوبرا في المرجع الخرائطي المعاصر.'],
  damascusIndependentCinemaMemory2026:['حكاية ما انحكت، ذاكرة السينما في دمشق','https://syriauntold.com/2026/05/28/%D9%83%D8%A3%D9%86-%D8%A7%D9%84%D9%85%D9%85%D8%AB%D9%84-%D9%8A%D8%AD%D9%83%D9%8A-%D9%85%D8%B9%D9%83-%D8%A7%D9%84%D8%B3%D9%8A%D9%86%D9%85%D8%A7-%D9%81%D9%8A-%D8%AF%D9%85%D8%B4%D9%82-%D9%88%D8%B0/','مقال ميداني من أيار ٢٠٢٦ يستعين بذاكرة مشاهدي دور السينما وقراءاتهم لتغيرها.'],
  damascusCinemaMay1949Festivity:['التاريخ السوري المعاصر، احتفال أيار ١٩٤٩ في دار سينما دمشق',syrmh('2022/03/21','الاحتفال-في-سورية-عام-1949م-بعيد-جلوس-المل'),'نقل صحفي يسمي دار سينما دمشق وفارس الخوري ضمن حضور مهرجان أيار ١٩٤٩.'],
  zaharatDamascusBustani1910:['المقتبس، محاضرة سليمان البستاني في مسرح زهرة دمشق',syrmh('2023/08/30','محاضرة-سليمان-البستاني-في-دمشق-حول-مجل'),'مادة عن المحاضرة التي سمّى مصدرها المسرح وموضوع مجلس المبعوثان سنة ١٩١٠.'],
  qabbaniTheaterRehabilitationNovember2026:['سانا، عودة مسرح القباني بعد أعمال الترميم',sana('video/2629961/'),'خبر مرئي منشور عن إنجاز الترميم والتأهيل وإعادة فتح المسرح للجمهور.'],
  qabbaniTheaterRehabilitationEnab:['عنب بلدي، خبر استئناف عمل مسرح القباني في دمشق','https://www.enabbaladi.net/832713/%D9%85%D8%B3%D8%B1%D8%AD-%D8%A7%D9%84%D9%82%D8%A8%D8%A7%D9%86%D9%8A-%D8%A8%D8%AF%D9%85%D8%B4%D9%82-%D9%8A%D8%B3%D8%AA%D8%A3%D9%86%D9%81-%D9%86%D8%B4%D8%A7%D8%B7%D9%87-%D8%A7%D8%B3%D8%AA%D8%B9/?amp=1','تغطية موازية عن استئناف النشاط وخشبة العرض.'],
  qabbaniTheaterCoordinate:['ماب كارتا، موضع مسرح القباني في دمشق','https://mapcarta.com/N10015410837','موضع المبنى بحسب مرجع الخريطة الحديثة.'],
  hamraNostalgiaPerformance2026:['سانا، عرض نوستالجيا في مسرح الحمراء',sana('culture-and-arts/2595254/'),'تغطية لعرض عام ٢٠٢٦ تسمّي المسرح والعمل المقدم.'],
  abuRummanehCulturalBookShow2026:['سانا، معرض كتب في المركز الثقافي بأبو رمانة',sana('culture-and-arts/2531824/'),'تغطية لمعرض محلي تذكر المركز وعدد العناوين التقريبي.'],
  qasiounAmmanFootball1940:['الجزيرة، مباراة بين فريقي دمشق وعمان في نيسان ١٩٤٠',syrmh('2022/08/31','صحيفة-1940-مباراة-رياضية-بين-دمشق-وعمان'),'عدد ٢٣ نيسان ١٩٤٠ يؤرخ زيارة فريق الشباب ومباراته على ملعب قاسيون في المرج الأخضر.'],
  damascusGhoutaHomenetmen1953:['التاريخ السوري المعاصر، صورة نادي الغوطة والهومنتمن',syrmh('2019/05/27','نادي-الغوطة-الدمشقي-ونادي-الهومنتمن-ا'),'بطاقة تعيّن النادي الدمشقي والهومنتمن اللبناني وسنة ١٩٥٣.'],
  fayhaaWomenBasketballJune20:['سانا، مباراة الوحدة وبردى الأولى في نهائي دوري السيدات',sana('governorates/damascus/2234400/'),'نتيجة لقاء ٢٠ حزيران ٢٠٢٥ في صالة الفيحاء، ٧٩–٦٤.'],
  fayhaaWomenBasketballJune29:['سانا، تتويج الوحدة بدوري سلة السيدات في صالة الفيحاء',sana('sport/2238050/'),'نتيجة لقاء ٢٩ حزيران ٢٠٢٥ في الصالة ذاتها، ٨٤–٣٩.'],
  baradaWomenBasketballDecember2025:['سانا، افتتاح دوري سلة السيدات في كانون الأول ٢٠٢٥',sana('sport/2353327/'),'خبر ١٤ كانون الأول، يسمّي فرق المجموعة الجنوبية ويورد نتيجتين للجولة الأولى.'],
  wahdaYouthClubsMerger1972:['التاريخ السوري المعاصر، أشبال الوحدة بعد قرار دمج الأندية',syrmh('2026/01/04','فريق-أشبال-نادي-الوحدة-بعد-قرار-دمج-الأ'),'بطاقة صورة تؤرخ الفريق سنة ١٩٧٢ بعد قرار الدمج بحسب تعليق المصدر.']
};

const records=[
  ['ayman-ahmad-dhul-ghina-damascus-oral-to-editorial-record','أيمن بن أحمد ذو الغنى من مكتبة الأسرة إلى تحرير التراجم','current',family,'press','٢٧ كانون الأول ٢٠٢٣ · حوار وفهرس مؤلف',
    'تعيّن الدراسة صلة أيمن بأبيه أحمد وتقابل شهادته بمواد التراجم التي نشرها.',[city],[ayman,dhulGhina],[
      ['في حوار مجلة الأدب الإسلامي يعرّف أيمن ذو الغنى والده باسم أحمد، ويصف عمله في تدريس الفيزياء وإعداد المقررات، ويربط أثره في البيت بحفظ الشعر والنثر والمطالعة. هذا شاهد من الابن على الاسم والأنشطة التي عاصرها.',['aymanDhulGhinaLiteraryInterview']],
      ['يظهر في دليل أعمال أيمن الاسم بصيغة أيمن بن أحمد ذو الغنى. ويتيح الدليل تتبع مقابلاته وتاريخ نشرها، ومنها مواد عن أعلام اللغة والتاريخ، فتجتمع رواية الممارسة وفهرسها العام.',['aymanDhulGhinaEditorialInventory','aymanDhulGhinaLiteraryInterview']],
      ['ينسب أيمن في ترجمة أخرى محمد علي ذو الغنى إلى جده، ويورد شواهد من أرشيف الأسرة. وتُقرأ صلة أبيه في الحوار وصلة جده في الترجمة وفق كل شاهد، مع وصل الملفين في موسوعة الميدان.',['dhulGhinaAliFamilyBio','aymanDhulGhinaLiteraryInterview']]
    ]],
  ['rida-said-namesake-conference-centre-damascus-2025','مركز رضا سعيد للمؤتمرات واستعمال الاسم في برامج جامعة دمشق','current',family,'stage','٢ شباط و٢٩ أيار ٢٠٢٥ · ورشة وندوة في مركز المؤتمرات',
    'تعين الدراستان استعمال مركز المؤتمرات المسمى برضا سعيد في مناسبتين جامعيتين.',[conference,city],[said],[
      ['يسمي خبر ٢ شباط ٢٠٢٥ مركز رضا سعيد للمؤتمرات في دمشق مكانًا لورشة عن نظم المعلومات الصحية. ويبين الخبر عنوان النشاط والجهة الطبية المتعاونة.',['ridaSaidConferenceHealthFeb2025']],
      ['تعيّن تغطية ٢٩ أيار المركز نفسه مقرًا لندوة بين جامعتي دمشق وغازي عينتاب الإسلامية للعلوم والتكنولوجيا. وتدخل المناسبتان في سجل المؤسسة بتاريخ كل برنامج.',['ridaSaidConferenceUniversitiesMay2025']],
      ['تروي مراجعة كتاب صباح قباني وجود مدرج جامعي عرف باسم رضا سعيد ومركز مجاور يحمل الاسم. يربط الأرشيف كل اسم بالاستعمال الذي يسنده مصدره، ويربطهما بملف سعيد الإيتوني.',['qabbaniReadsRidaReview2011','ridaSaidConferenceUniversitiesMay2025']]
    ]],
  ['sabah-nizar-tawfiq-qabbani-family-broadcast-and-literature','صباح ونزار ابنا توفيق قباني بين الإعلام والأدب','modern',family,'broadcast','١٩٦٠ · تراجم أسرة وفهرس المؤسسة الإعلامية',
    'تتعقب التراجم صلة الأب والأخوين وتميّز دور صباح في التأسيس الإعلامي عن عمل نزار الأدبي.',[tv,city],[qabbani],[
      ['تعرف الترجمة صباح قباني بأنه ابن توفيق قباني وشقيق نزار. وتتيح ترجمة توفيق وترجمة نزار قراءة موقع الأب والأخوين في السيرة الدمشقية من مدخل كل شخصية.',['sabahQabbaniTelevisionBiography','tawfiqQabbaniFamilyBio','nizarQabbaniFamilyBiography']],
      ['ترد في ترجمة صباح أعماله في الثقافة والإعلام، ويظهر نشاطه في سياق إنشاء التلفزيون السوري. وتصف مواد المؤسسة بداية البث من قاسيون في تموز ١٩٦٠.',['sabahQabbaniTelevisionBiography','damascusTelevisionQasiounHistory']],
      ['تتيح مراجعة كتاب صباح عن رضا سعيد شاهدًا على امتداد أعماله إلى كتابة السير وتوثيق الجامعة. ويصل سجل الأسرة بين الأدب والإعلام بحسب المسار الذي تثبته ترجمة كل فرد.',['qabbaniReadsRidaReview2011','nizarQabbaniFamilyBiography']]
    ]],
  ['muhammad-and-mahmud-kurd-ali-cairo-envelope-1921','محمد كرد علي وأخوه محمود في غلاف بريد إلى القاهرة سنة ١٩٢١','modern',family,'press','١٩٢١ · بطاقة غلاف بريدي',
    'تفيد بطاقة الغلاف بتعيين اسمَي الأخوين ووجهة وثيقة من مراسلات صاحب المقتبس.',[city],[kurdAli],[
      ['يقدم الأرشيف الرقمي غلافًا مؤرخًا بسنة ١٩٢١، ويعنونه رسالة من محمد كرد علي إلى أخيه محمود في القاهرة. ويصبح اسم محمود في فهرس الأسرة مرتبطًا بهذا الشاهد المؤرخ.',['kurdAliBrothersEnvelope1921']],
      ['يحمل الغلاف مادة فهرسية مختلفة عن مضمون الرسالة، إذ يعين طرفي المراسلة والوجهة كما وصفتها البطاقة. يستفيد الأرشيف من هذه الحقول لربط الاسم بنوع الوثيقة.',['kurdAliBrothersEnvelope1921']],
      ['كانت القاهرة ودمشق مدينتي نشر للمقتبس في سجل الطبعة الرقمية، وتظهر القاهرة مرة أخرى في بطاقة بريد لاحقة. تُحفظ إحالة البريد منفصلة عن تواريخ إصدار الصحيفة والمجلة.',['kurdAliBrothersEnvelope1921','muqtabasMonthlyTEIEdition']]
    ]],
  ['yusuf-khalid-al-issa-editorial-succession-damascus-alif-ba','يوسف وخالد العيسى في تعاقب إصدار ألف باء بدمشق','modern',family,'press','١٩٤٨ وما بعده · سجل صحيفة وترجمة محرر',
    'يعين سجل الصحيفة صفة الأب والابن ويربط تبدل الناشر بمراحل تغير العنوان.',[city],[issa],[
      ['تضع ترجمة يوسف العيسى عمله في الصحافة الدمشقية في سياق تطور صحيفة ألف باء. ويسمي مدخل الصحيفة يوسف وعيسى العيسى وأمين سعيد ضمن أصحاب الإصدار الأول.',['yusufAlIssaPressBiography','alifBaDamascusPaperChronology']],
      ['يذكر سجل الصحيفة أن يوسف واصل إصدارها حتى وفاته في ١٩٤٨، وأن نجله خالد تولى إصدارها بعده. تتيح صيغة القرابة في المصدر ربط الاسمين في ملف أسري مؤرخ.',['alifBaDamascusPaperChronology']],
      ['يعرض السجل كذلك تقلبات في عناوين الإصدار وظهور اسم الأنباء قبل العودة إلى النشر المستقل. لذلك ترد الأعداد الصحفية التي نستعملها بحسب عنوان العدد وتاريخه.',['alifBaDamascusPaperChronology','damascusFilmAdAlifBa1954']]
    ]],
  ['amin-said-as-named-in-damascus-alif-ba-founders','أمين سعيد في أسماء مؤسسي ألف باء الدمشقية','modern',family,'press','سجل إصدار ألف باء · أمين سعيد ويوسف وعيسى العيسى',
    'يضبط الملف الاسم في سياقه المهني ويصل صلة العمل بين الصحفيين بسجل واحد.',[city],[amin,issa],[
      ['يسمي مدخل ألف باء أمين سعيد بين مؤسسي الإصدار الدمشقي إلى جانب يوسف وعيسى العيسى. ويورد لاحقًا استقلال يوسف بالإصدار بعد أشهر من المرحلة الأولى.',['alifBaDamascusPaperChronology']],
      ['تتبع ترجمة يوسف العيسى امتداد الصحيفة في حياته، ويعين مدخلها مرحلة تولي خالد بعده. تبقى مساهمة أمين في هذا السجل مرتبطة بالاسم الذي أثبتته مادة التأسيس.',['alifBaDamascusPaperChronology','yusufAlIssaPressBiography']],
      ['يوفر الأرشيف بطاقة اسمية لأمين سعيد ضمن تاريخ الصحافة، ويميزها في البحث بعبارة ألف باء. وتتطلب أي إضافة لفرعه ونسبه الشخصي مصادر تصرّح بأسماء أقاربه.',['alifBaDamascusPaperChronology']]
    ]],
  ['al-baath-damascus-library-of-congress-serial-holdings','صحيفة البعث الدمشقية في سجل الدوريات بمكتبة الكونغرس','modern',art,'press','2001225995 · سجل مكتبة الكونغرس',
    'يقرأ المدخل عنوان الفهرس ومكان النشر وإحالة مجموعة الأعداد المحفوظة.',[city],[],[
      ['تعرض مكتبة الكونغرس بطاقة دورية للبعث، وتورد الاسم العربي منقولًا إلى الحروف اللاتينية، وتصفها بصحيفة سياسية يومية. يحتفظ الأرشيف برقم البطاقة الببليوغرافية كما في السجل.',['locDamascusBaathBibliographicRecord']],
      ['يساعد القيد في استعادة عنوان الصحيفة ومدينة الإصدار ضمن مجموعات الصحافة الأجنبية. وترد بيانات الاقتناء والحفظ بحسب المكتبة المالكة للمجموعة.',['locDamascusBaathBibliographicRecord']],
      ['يُعرض السجل كدليل وصول إلى المادة، ويظل تحليل مقال أو إعلان مؤرخ متوقفًا على الرجوع إلى العدد الذي طبع فيه. ومن هذا الباب يُقرأ إلى جانب الدراسات المستخرجة من أعداد ألف باء.',['locDamascusBaathBibliographicRecord','alifBaDamascusPaperChronology']]
    ]],
  ['damascus-book-fair-paper-digital-publishing-discussion-2026','الورق والنشر الرقمي في نقاشات معرض دمشق للكتاب','current',art,'press','١٢ شباط ٢٠٢٦ · تغطية نقاش حول وسائط النشر',
    'تعين تغطية المعرض تاريخ المناقشة وتفصل أقوال المشاركين عن برنامج الدورة.',[exhibition,city],[],[
      ['يصف تقرير ١٢ شباط ٢٠٢٦ من معرض دمشق الدولي للكتاب نقاشًا حول مستقبل الكتاب بين الطباعة والمنصات الرقمية. تربط المادة النقاش بموقع المعرض في مدينة المعارض وبأيام الدورة.',['damascusBookFairDigitalDiscussion2026','damascusBookFair2026Venue']],
      ['تتضمن التغطية آراء في دور الورق وإتاحة المحتوى عبر الشاشة، وتضعها في سياق صناعة النشر. يسجل الأرشيف الآراء باعتبارها عناصر نقاش في مناسبة محددة.',['damascusBookFairDigitalDiscussion2026']],
      ['تكمل البطاقة خبر الافتتاح العام وشاهد عرض المخطوطات في جناح المكتبة الوطنية بإحالة إلى نقاش حول كيفية الوصول المعاصر إلى الكتاب.',['damascusBookFairDigitalDiscussion2026','nationalLibraryBookFair2026']]
    ]],

  ['damascus-book-fair-radio-and-press-coverage-opening-day-2026','إذاعة دمشق والصحافة في يوم استقبال زوار معرض الكتاب','current',art,'broadcast','٦ شباط ٢٠٢٦ · تقرير تغطية اليوم الأول',
    'يفهرس المدخل دور جهات إعلامية عيّنها تقرير اليوم الأول المخصص لزوار المعرض.',[exhibition,city],[],[
      ['رصد تقرير ٦ شباط ٢٠٢٦ تغطية الإذاعة والتلفزيون والصحافة السورية في أول يوم لاستقبال جمهور المعرض. يورد الخبر اسم إذاعة دمشق وتلفزيون سوريا ومؤسسة الوحدة.',['damascusBookFairMediaCoverage2026','damascusBookFair2026Venue']],
      ['ذكر ممثل إذاعة دمشق في التقرير أن فريق التغطية يقارب ٢٥ شخصًا في اليوم، بينما تناولت إفادة مؤسسة الوحدة حضور الصحف والمجلات الورقية. وتُقرأ هذه التفاصيل باعتبارها تصريحات عن عمل الجهتين.',['damascusBookFairMediaCoverage2026']],
      ['يصل السجل هذا النشاط بتغطية المعرض كما فهرستها المؤسسات، وبالإحالة إلى أخبار افتتاح الدورة ومواعيدها. وتختلف وظيفة تغطية الحدث عن تقديم مادة ثقافية في الجناح.',['damascusBookFairMediaCoverage2026','damascusBookFairOfficialOpening2026']]
    ]],
  ['northern-syrian-publishers-at-damascus-book-fair-2026','دور نشر الشمال السوري في معرض دمشق الدولي للكتاب','current',art,'press','٧ شباط ٢٠٢٦ · شهادات عارضين في مدينة المعارض',
    'يصل السجل بين المعرض الدمشقي والجهات الناشرة التي سمّاها تقرير عن مشاركة الشمال.',[exhibition,city],[],[
      ['يقدم تقرير ٧ شباط شهادات من جهات نشر كانت تعمل في الشمال السوري وعرضت كتبها في دمشق. ويسمي جهات مثل مكتبة الأمة ودار آفاق ودار نقش.',['northPublishersDamascusBookFair2026']],
      ['يصف المشاركون لقاء المؤلفين ومسائل الشحن والحقوق ضمن تجربتهم، ويذكر بعضهم علاقات مع ناشرين عرب. تتصل هذه الشواهد بعمل الناشرين قبل المشاركة وبعدها في وصفهم لها.',['northPublishersDamascusBookFair2026']],
      ['يحدد الخبر مدينة المعارض موضعًا للمشاركة في العاصمة. ويظل كل اسم معرّفًا بجهة النشر التي ذكرها المصدر، فتُقرأ الصلة على مستوى المؤسسات التي سُئلت.',['northPublishersDamascusBookFair2026','damascusBookFair2026Venue']]
    ]],
  ['sami-al-shamaa-radio-club-and-damascus-press','سامي الشمعة بين النادي والصحافة وإدارة الإذاعة','modern',family,'broadcast','١٩٢٩–١٩٤٦ · سجل نادي وترجمة وذاكرة إذاعية',
    'تعيّن ترجمة الشمعة اسمه الكامل وتتيح مقابلة نشاطه الرياضي بمساره في الصحافة والبث.',[radio,qasioun,city],[shamaa],[
      ['تورد الترجمة اسم محمود سامي بن عمر فخر الدين الشمعة وتضم إليه صلته بالصحافة الدمشقية. وتذكر في سياق الرياضة تأسيسه نادي معاوية.',['samiShamaaBroadcastBiography']],
      ['ويضع سجل قاسيون اسم سامي الشمعة أمينًا للسر في اختيار لجنة ١٩٢٩، ويشير إلى ارتباط لاحق بنادي بردى. تحفظ البطاقة هذا المرور بوصفه معطى في سجل الأندية.',['qasiounWahdaRegistrations','samiShamaaBroadcastBiography']],
      ['ترتبط الترجمة أيضًا بقيامه على عمل الإذاعة المبكرة في دمشق. وتتيح روايته المنشورة عن المحطة قراءة ما يحكيه عن المرحلة إلى جانب تواريخ الصحف والمهمات الإعلامية في الترجمة.',['samiShamaaBroadcastBiography','damascusRadioSamiShamaaMemoir']]
    ]],
  ['nashat-al-taghlibi-qabas-and-damascus-radio-management','نشأت التغلبي من القبس إلى إدارة إذاعة دمشق','modern',family,'broadcast','١٩٣٦ و١٩٤٩ · ترجمة محرر ومدير إذاعي',
    'يفهرس الملف الأدوار المهنية المتتابعة في صحيفة القبس ومقر الإذاعة.',[radio,city],[taghlibi],[
      ['تضع ترجمة نشأت التغلبي انتقاله إلى القبس في ١٩٣٦ وتذكر أعماله في التحرير ثم الإدارة وسكرتارية التحرير. وتربط الترجمة الاسم بالصحافة قبل تكليفه الإذاعي.',['nashatTaghlibiPressBiography']],
      ['تذكر الترجمة أنه عمل معاونًا لسامي الشمعة في إذاعة دمشق. وتؤرخ تكليفًا آخر له بمديرية الإذاعة سنة ١٩٤٩ حين كان المقر في شارع بغداد وفق هذه الرواية.',['nashatTaghlibiPressBiography']],
      ['تقدم البطاقة شاهدًا إضافيًا إلى مسألة تواريخ انتقال الإذاعة من شارع بغداد إلى شارع النصر. وتقابلها صورة المبنى ومدخل المؤسسة لأن الشواهد تعين مواعيد مختلفة.',['nashatTaghlibiPressBiography','baghdadStreetRadioEarlyPhoto','damascusRadioInstitutionTimeline']]
    ]],
  ['damascus-television-programme-index-and-launch-records','فهرس برامج التلفزيون السوري بعد سجل الافتتاح','modern',art,'broadcast','١٩٦٠ وبدايات البث · فهرس برامج وبطاقة افتتاح',
    'يفصل المدخل حفظ أسماء البرامج عن ضبط تاريخ الحلقة أو أول عرض لها.',[tv,city],[],[
      ['يجمع فهرس التلفزيون السوري مداخل لفئات من البرامج المسجلة. وتفيد قائمة الأسماء في استعادة عنوان البرنامج وتحويل البحث إلى بدل الحلقة أو صفحة الفهرس التي تخصه.',['damascusTelevisionProgrammingIndex']],
      ['وتسمّي بطاقة سامي جانو افتتاح التلفزيون في ٢٣ تموز ١٩٦٠. يجمع الدليل الشاهدين لربط تأريخ بدء البث بفهرسة ما حفظ من الإنتاج البرامجي.',['janoTelevisionLaunch1960Card','damascusTelevisionProgrammingIndex']],
      ['تُفهرس المادة باسم المؤسسة مع الإحالة إلى وصف قاسيون في تاريخ البث. وتتطلب معرفة تاريخ حلقة بعينها برنامج إرسال مؤرخًا أو ختم القيد في بطاقة التسجيل.',['damascusTelevisionQasiounHistory','damascusTelevisionProgrammingIndex']]
    ]],
  ['damascus-opera-documentary-two-screening-records-2026','عرضان لفيلم «خفايا الحراك» في سجل دار الأوبرا سنة ٢٠٢٦','current',art,'screen','٢٥ نيسان و٢٩ تشرين الثاني ٢٠٢٦ · خبران عن العرض',
    'يقابل السجل بين عرض نيسان وعرض موسم التحرير على مستوى المكان والموعد.',[opera,city],[],[
      ['يؤرخ خبر نشر مساء ٢٥ نيسان ٢٠٢٦ عرض فيلم «خفايا الحراك في دمشق» على خشبة دار الأوبرا. وتحمل صفحة التغطية تاريخ تحديث لاحقًا في ٢٩ نيسان.',['damascusOperaDocumentaryApril2026']],
      ['يورد خبر ٢٩ تشرين الثاني عرض الفيلم الوثائقي في مسرح الدراما بدار الأوبرا، في إطار برنامج موسم التحرير. يحفظ المدخل اسم القاعة والبرنامج بحسب الخبر الثاني.',['damascusOperaDocumentaryNovember2026']],
      ['تربط بطاقة الأطلس الخبرين بدار الأوبرا على قدر التعيين الذي يتيحه كل سجل، وتُفرد كلا التاريخين. وتعطي العلامة الحديثة موضع المجمع الثقافي نفسه. تعرض المكتبة صورة خارجية من ٢٠١٠ للمبنى المطل على ساحة الأمويين.',['damascusOperaDocumentaryApril2026','damascusOperaDocumentaryNovember2026','damascusOperaCoordinate','damascusOperaGagnon2010']]
    ]],
  ['damascus-cinema-audience-memory-2026-firdous-and-old-halls','ذاكرة جمهور السينما في دمشق في مادة صحفية سنة ٢٠٢٦','current',art,'screen','٢٨ أيار ٢٠٢٦ · تقرير يستعيد ذاكرة دور العرض',
    'تُقرأ ذكريات جمهور الصالات مع الفهارس التاريخية للتمييز بين تجربة المشاهد واسم المكان.',[firdous,city],[],[
      ['تقدم مادة حكاية ما انحكت في أيار ٢٠٢٦ ذاكرة بعض جمهور الصالات الدمشقية. وتتناول ما يرويه المشاركون عن تجربة الذهاب إلى السينما وإحساسهم بتغيرها.',['damascusIndependentCinemaMemory2026']],
      ['تساعد ذاكرة الجمهور في تسجيل علاقة الناس بالصالة، وتساعد صورة الفردوس في تثبيت اسم الشارع في فترة سابقة. يحتفظ الدليل مع ذلك بتاريخ النشر وطبيعة الشاهد في كل مدخل.',['damascusIndependentCinemaMemory2026','firdousDamascusStreetPhoto1953']],
      ['يتيح السجل البحث عن صالات تسميها الفهارس القديمة وعن الصالات التي عادت في أخبار التأهيل. ويمكن تقويم اختلاف الحالة بين مكانين من خلال مراجعة تقارير مستقلة عن كل منهما.',['damascusIndependentCinemaMemory2026','alKindiInstitutionPlan2025']]
    ]],
  ['damascus-cinema-festivity-may-1949-and-faris-khoury','دار سينما دمشق في احتفال أيار ١٩٤٩ وحضور فارس الخوري','modern',family,'screen','أيار ١٩٤٩ · رواية صحفية عن مهرجان في دار العرض',
    'تسجل الدراسة استعمال الدار للمهرجان وتعيّن حضور فارس الخوري بصيغة المصدر.',[cinemaDamascus,city],[faris],[
      ['يعرض الخبر المنشور وصف احتفال في أيار ١٩٤٩ في دار سينما دمشق. ويعطي المهرجان شاهدًا على استعمال الصالة في تجمع رسمي وثقافي إلى جانب وظيفتها المعتادة في عرض الأفلام.',['damascusCinemaMay1949Festivity']],
      ['يسمي الخبر فارس الخوري بين من تابعوا الفعاليات. يُدرج الاسم في ملفه بوصفه حاضرًا في هذه الرواية الصحفية، مع إبقاء دوره العام في الوثائق الأممية ضمن سجله المستقل.',['damascusCinemaMay1949Festivity','unCouncilPresidencyFaris1947']],
      ['يَرِد اسم الدار مرة أخرى في إعلان عرض سينمائي من ١٩٥٤، وتعينها الذاكرة قرب جسر فيكتوريا. تُقرأ المواد معًا لتتبع أسماء الدار واستعمال القاعة العام.',['damascusCinemaMay1949Festivity','damascusFilmAdAlifBa1954','damascusCinemaBaradaMemory']]
    ]],
  ['zaharat-damascus-theater-suleiman-bustani-lecture-1910','مسرح زهرة دمشق في محاضرة سليمان البستاني سنة ١٩١٠','ottoman',art,'stage','٣٠ و٣١ آب ١٩١٠ · محاضرة وعدد لسان الحال',
    'يحدد الشاهد المسرح وتاريخ المحاضرة ويعطي تاريخ نشر خطابها في الصحيفة.',[flowerTheater,city],[],[
      ['يؤرخ الملف محاضرة سليمان البستاني في مسرح زهرة دمشق في ٣٠ آب ١٩١٠. ويسمي موضوعها مجلس المبعوثان العثماني ويذكر دعوة فرع جمعية الاتحاد والترقي في دمشق إليها.',['zaharatDamascusBustani1910']],
      ['يحيل محرر المادة إلى نشر الخطاب في لسان الحال يوم ٣١ آب مع تصرف في نصه. ويتيح هذا الإسناد فهرسة يوم المناسبة ووقت انتقال مادتها إلى الصحافة منفصلين.',['zaharatDamascusBustani1910']],
      ['يضاف المسرح إلى دليل الاستعمالات العامة بصفته مقر محاضرة كما في المصدر. يظل اسم المبنى التاريخي هو نقطة التعيين إلى أن يتوفر وصف دقيق لمكانه في المدينة.',['zaharatDamascusBustani1910']]
    ]],

  ['damascus-qabbani-theater-reopening-november-2026','عودة عروض مسرح القباني بعد الترميم في تشرين الثاني ٢٠٢٦','current',art,'stage','٨ تشرين الثاني ٢٠٢٦ · خبر استعادة النشاط',
    'تضع الدراسة إعادة الافتتاح بعد خبر يوم المسرح في آذار وتعيّن العرض الذي دشن العودة.',[qabbaniStage,city],[],[
      ['تؤرخ تغطية عنب بلدي افتتاح المسرح بعد تأهيله في مساء ٨ تشرين الثاني ٢٠٢٦. وتذكر عرض «طباخ روحه» ضمن برنامج عودة النشاط الفني.',['qabbaniTheaterRehabilitationEnab']],
      ['يعرض خبر سانا عن عودة القاعة وصفًا لأعمال التأهيل. وكانت الوكالة قد وثقت في آذار من السنة نفسها نشاطًا على الخشبة، مع إشارة إدارة المسرح يومها إلى حاجته لأعمال ترميم.',['qabbaniTheaterRehabilitationNovember2026','qabbaniTheaterInternationalDay2026']],
      ['يصل دليل المدينة إلى المسرح باسم المبنى في المرجع الجغرافي، ويُفرد في سجل الشواهد تاريخًا لاحتفال آذار وتاريخًا لإعادة الافتتاح في تشرين الثاني.',['qabbaniTheaterRehabilitationEnab','qabbaniTheaterCoordinate']]
    ]],
  ['muhammad-aytoni-hamra-nostalgia-performance-october-2026','محمد أيتوني في عروض «نوستالجيا» على خشبة الحمراء','current',family,'stage','١ و٢ تشرين الأول ٢٠٢٦ · بيان عرض ومفكرة برامج',
    'يعيّن شاهد العرض اسم الممثل محمد أيتوني، ويبيّن فرق الليلة المغطاة والموعد في المفكرة.',[hamra,city],[aytoni],[
      ['تؤرخ بوسطة عرض «نوستالجيا» على مسرح الحمراء في ١ تشرين الأول ٢٠٢٦ وتذكر محمد أيتوني في قائمة المشاركين. وتسجل مفكرة سانا العرض في البرنامج المنشور لليوم التالي.',['hamraNostalgiaCast2026','hamraNostalgiaProgramme2026']],
      ['تصف الوكالة العرض بوصفه استعادة لذاكرة الفن السوري، وتتيح مادتها المقارنة بين الموضع الذي يحمل برنامجًا عامًا والمشاركة المنسوبة إلى فنان بالاسم.',['hamraNostalgiaPerformance2026','hamraNostalgiaCast2026']],
      ['يظهر محمد أيتوني في فهرس الأعمال الفنية بالاسم نفسه وبصيغة لاتينية. يستخدم الأرشيف مادة العرض وفهرس الأعمال لربط الصيغ باسم الممثل، ويتطلب وصل بطاقة النسب بأسرة بعينها سندًا عائليًا مستقلًا.',['hamraNostalgiaCast2026','damascusMuhammadAytoniFilmography']]
    ]],
  ['abu-rummaneh-cultural-centre-damascus-book-show-july-2026','معرض الكتاب في ثقافي أبو رمانة في تموز ٢٠٢٦','current',art,'stage','١٩ تموز ٢٠٢٦ · مركز ثقافي وناشر',
    'يؤرخ الخبر عرض الكتب في المركز ويضعه في سياق فعالياته لدى إدارة الناشر.',[abuRummaneh,city],[],[
      ['ذكرت سانا في ١٩ تموز ٢٠٢٦ أن مديرية الثقافة نظمت مع دار سفير معرضًا للكتاب في المركز الثقافي العربي بأبو رمانة بدمشق. وترد في الخبر إشارة إلى عرض نحو ٨٠٠ عنوان.',['abuRummanehCulturalBookShow2026']],
      ['استعاد صاحب الدار في التصريح بداية تنظيم معارض للكتاب عام ١٩٩٧ من المركز نفسه. وتُحفظ السنة باعتبارها تأريخًا يورده الناشر عن بداية نشاطه.',['abuRummanehCulturalBookShow2026']],
      ['يسجل برنامج المدينة هذا المعرض في مركز الحي، إلى جانب معرض شباط الدولي في مدينة المعارض. تبيّن البطاقتان اختلاف حجم النشاط ومكانه بحسب خبر كل منهما.',['abuRummanehCulturalBookShow2026','damascusBookFair2026Venue']]
    ]],
  ['qasioun-amman-youth-football-al-marj-al-akhdar-1940','قاسيون وشباب عمّان على ملعب المرج الأخضر في سجل ١٩٤٠','modern',art,'sports','٢٠ و٢٣ نيسان ١٩٤٠ · الجزيرة في عمان',
    'يفهرس البحث ملعب المباراة وتاريخ عدد الجزيرة، ويسجل اختلاف السنة في إعادة النشر.',[marj,qasioun],[],[
      ['يحيل ملف التاريخ السوري المعاصر إلى عدد صحيفة الجزيرة في عمان الصادر في ٢٣ نيسان ١٩٤٠. وتورد الرواية المنشورة أن المباراة أقيمت يوم ٢٠ نيسان على ملعب نادي قاسيون في المرج الأخضر.',['qasiounAmmanFootball1940']],
      ['يظهر في مقدمة إعادة النشر رقم ١٩٤٩ للمباراة، بينما يضع العنوان وإحالة الصحيفة والوسم يوم ٢٠ نيسان ١٩٤٠. تُعطى الأولوية لتأريخ العدد المعاصر مع حفظ النص المختلف في البطاقة.',['qasiounAmmanFootball1940']],
      ['تذكر المادة زيارة فريق الشباب الأردني ولقاءه قاسيون الدمشقي. ويُحفظ اسم أرض المباراة كما ورد، مع فصلها عن ملعب بردى الذي يظهر في صورة فريق قاسيون سنة ١٩٣٥.',['qasiounAmmanFootball1940','qasiounBaradaGroundPhoto1935']]
    ]],
  ['al-ghouta-damascus-and-homenetmen-lebanon-photo-1953','نادي الغوطة الدمشقي والهومنتمن اللبناني في بطاقة ١٩٥٣','modern',art,'sports','١٩٥٣ · بطاقة صورة لقاء أندية',
    'يسجل فهرس الصورة اسمَي الناديين ويتيح مقارنة اللقاء بفهرس الصور الرياضية الدمشقية.',[ghoutaClub,city],[],[
      ['تعنون بطاقة الصورة لقاءً لنادي الغوطة الدمشقي ونادي الهومنتمن اللبناني بسنة ١٩٥٣. وتتيح هذه التسمية تعيين الناديين بطرفي الشاهد حتى يتوفر خبر مباريات يثبت موقع القاعة وتاريخ اليوم.',['damascusGhoutaHomenetmen1953']],
      ['يحمل فهرس آخر اسم الهومنتمن في لقاء لآنسات النادي مع آنسات الفتيان الدمشقي في ١٩٥٦. يتيح وجود شاهدين فصل الفريقين الدمشقيين وزمن اللقاءين.',['damascusGhoutaHomenetmen1953','fityanHomenetmenWomen1956']],
      ['تحدد بطاقة الأطلس نادي الغوطة بصفته الدمشقية في الفهرس. ويحفظ الاسم بما يميزه عن إقليم الغوطة في الفهرس الجغرافي.',['damascusGhoutaHomenetmen1953']]
    ]],
  ['fayhaa-women-basketball-finals-wahda-barada-june-2025','الوحدة وبردى في نهائي سلة السيدات بصالة الفيحاء','current',art,'sports','٢٠ و٢٩ حزيران ٢٠٢٥ · نتيجتان في صالة الفيحاء',
    'تجمع البطاقة نتيجتي سلسلة النهائي واسم الصالة في التغطية المؤرخة لكل لقاء.',[fayhaa,barada,city],[],[
      ['أوردت سانا أن الوحدة فاز على بردى ٧٩–٦٤ في اللقاء الأول من سلسلة النهائي يوم ٢٠ حزيران ٢٠٢٥. ويعين التقرير صالة الفيحاء بدمشق مكانًا للمباراة.',['fayhaaWomenBasketballJune20']],
      ['ويذكر خبر ٢٩ حزيران فوز الوحدة بنتيجة ٨٤–٣٩ وتتويجه بلقب البطولة، مع تسمية صالة الفيحاء نفسها. يسجل الفهرس النتيجتين من الخبرين المنفصلين.',['fayhaaWomenBasketballJune29']],
      ['تشترك المواد الرياضية عن الصالة والملعب الذي يستضيف كرة القدم باسم مجمع الفيحاء. تُسجّل الصالة في وصف المباراة الداخلية، وتعطي العلامة الحديثة مركز المجمع الرياضي.',['fayhaaWomenBasketballJune20','fayhaaSportsCoordinate']]
    ]],
  ['barada-and-al-thawra-women-basketball-season-opening-december-2025','بردى والثورة في افتتاح دوري سلة السيدات في كانون الأول ٢٠٢٥','current',art,'sports','١٤ كانون الأول ٢٠٢٥ · خبرا نتيجتين للمجموعة الجنوبية',
    'يتابع المدخل ظهور بردى في جولة افتتاحية ورقمَي المباراتين في التقرير.',[barada,city],[],[
      ['تذكر تغطية افتتاح دوري السيدات في ١٤ كانون الأول ٢٠٢٥ فوز بردى على الأشرفية ٨٥–٢٩، وتضع المباراة في المجموعة الجنوبية.',['baradaWomenBasketballDecember2025']],
      ['وتضع الوكالة فوز الثورة على سلمية ٩١–٣١ في الجولة نفسها، بينما يختص كل رقم بمباراة منفصلة. تقيد البطاقة هذا الخبر في سجل نشاط الأندية ونتائج الجولة.',['baradaWomenBasketballDecember2025']],
      ['يقرأ الملف مع دراستي نهائي حزيران، ليبين تكرار حضور بردى في أخبار السلة للسيدات على امتداد السنة. وتبقى تواريخ الدوريين في كل مدخل بحسب الخبر الذي وصفه.',['baradaWomenBasketballDecember2025','fayhaaWomenBasketballJune20','fayhaaWomenBasketballJune29']]
    ]],
  ['damascus-al-wahda-youth-team-1972-clubs-merger-photo','أشبال نادي الوحدة في صورة ما بعد دمج الأندية سنة ١٩٧٢','modern',art,'sports','١٩٧٢ · صورة أشبال نادي الوحدة',
    'تقابل الدراسة اسم الفريق في بطاقة ١٩٧٢ بمواد نادي قاسيون والفتيان في الأرشيف.',[qasioun,'al-fityan-sports-club-damascus'],[],[
      ['يؤرخ فهرس التاريخ السوري المعاصر صورة أشبال الوحدة بسنة ١٩٧٢ ويضعها في الفترة التي أعقبت قرار دمج الأندية مباشرة. وتعطي بطاقة الصورة أسماء من الفريق.',['wahdaYouthClubsMerger1972']],
      ['يرتبط خبر الدمج في الدليل بتاريخ مجموعات رياضية ترد قبل الصورة، منها قاسيون والفتيان. تتيح المقارنة تتبع الأسماء بحسب النادي الذي تحمله البطاقة في وقتها.',['qasiounWahdaRegistrations','damascusFityanClubHistory','wahdaYouthClubsMerger1972']],
      ['يحدد فهرس الصورة اسم الفريق في سنة بعينها. ويظل نص القرار الإداري الكامل وتسلسل أسماء فرق كل فئة في الفترات القريبة بحاجة إلى الوثائق التي تصف ذلك مباشرة.',['wahdaYouthClubsMerger1972']]
    ]]
];

export const cultureCompletionStudies=records.map(([id,title,era,axis,,,summary,places,families,paragraphs])=>({
  id,title,era,axis,summary,places,families,paragraphs,batch:28
}));
export const cultureCompletionEvidence=records.map(([id,,,,kind,locator,summary,places,,paragraphs])=>({
  id,kind,locator,summary,place:places[0],refs:[...new Set(paragraphs.flatMap(([,refs])=>refs))]
}));

const place=(id,title,aliases,description,refs)=>({id,title,aliases,description,refs});
export const cultureCompletionPlaces=[
  place(conference,'مركز رضا سعيد للمؤتمرات في جامعة دمشق',['مركز رضا سعيد','Rida Said Conference Center'],'تعيّنه تقارير الجامعة موضعًا لورش وندوات مؤرخة في دمشق. وترتبط البطاقة بذاكرة مدرج رضا سعيد كما وصفها مراجع كتابه.',['ridaSaidConferenceHealthFeb2025','ridaSaidConferenceUniversitiesMay2025','qabbaniReadsRidaReview2011']),
  place(opera,'دار الأوبرا في دمشق',['دار الأوبرا','دار الأسد للثقافة والفنون','مسرح الدراما','Damascus Opera House'],'مجمّع ثقافي حديث تسميه تغطية عروض وثائقية. تعيّن العلامة مبنى دار الأوبرا.',['damascusOperaDocumentaryApril2026','damascusOperaDocumentaryNovember2026','damascusOperaCoordinate']),
  place(flowerTheater,'مسرح زهرة دمشق في صحيفة لسان الحال',['زهرة دمشق','مسرح زهرة دمشق'],'اسم المسرح الذي تنسب إليه صحيفة لسان الحال محاضرة مجلس المبعوثان في ١٩١٠.',['zaharatDamascusBustani1910']),
  place(abuRummaneh,'المركز الثقافي العربي بأبو رمانة',['ثقافي أبو رمانة','مركز أبو رمانة الثقافي'],'مركز يرد في تقرير معرض للكتاب أقيم في تموز ٢٠٢٦، وتذكر التغطية دوره في شهادة منشورة للناشر.',['abuRummanehCulturalBookShow2026']),
  place(marj,'ملعب قاسيون في المرج الأخضر في خبر الجزيرة',['المرج الأخضر','ملعب نادي قاسيون','Marj al-Akhdar'],'موضع تسميه صحيفة الجزيرة في وصف زيارة نادي الشباب الأردني ومباراته مع قاسيون في ١٩٤٠.',['qasiounAmmanFootball1940']),
  place(ghoutaClub,'نادي الغوطة في وثائق الرياضة الدمشقية',['نادي الغوطة','Al Ghouta Club'],'مدخل لنادٍ دمشقي في بطاقة صورة مع الهومنتمن اللبناني في ١٩٥٣.',['damascusGhoutaHomenetmen1953'])
];

export const cultureCompletionFamilies=[
  {id:ayman,title:'أيمن بن أحمد ذو الغنى في التراجم والنشر',
    aliases:['أيمن ذو الغنى','أيمن بن أحمد ذو الغنى','أحمد ذو الغنى','محمد علي ذو الغنى','Ayman Ahmad Dhul Ghina'],
    summary:'ملف عن عمل أيمن في تحرير مواد السير وإفادته عن أبيه أحمد وعن جده محمد علي.',
    places:[city],articles:['ayman-ahmad-dhul-ghina-damascus-oral-to-editorial-record','ahmad-dhul-ghina-science-classroom-and-textbooks','ayman-dhul-ghina-arnawut-damascus-amman-editorial-network'],
    claims:[
      ['مصرّح بها في مقابلة منشورة','يذكر أيمن والده أحمد ذو الغنى في حوار عن التنشئة والعلوم المدرسية.',['aymanDhulGhinaLiteraryInterview']],
      ['مصرّح بها في رواية عائلية','يعرّف أيمن محمد علي ذو الغنى بأنه من أجداده في ترجمة تستند إلى أرشيف الأسرة.',['dhulGhinaAliFamilyBio']]
    ]},
  {id:qabbani,title:'بيت توفيق وصباح ونزار قباني في دمشق',
    aliases:['توفيق قباني','صباح قباني','نزار قباني','آل القباني','Sabah Qabbani','Nizar Qabbani'],
    summary:'ملف عن أبوّة توفيق لصباح ونزار ومسارَي الإعلام والأدب في التراجم.',
    places:[tv,city],articles:['sabah-nizar-tawfiq-qabbani-family-broadcast-and-literature','sabah-qabbani-rida-said-book-and-damascus-auditorium'],
    claims:[
      ['مصرّح بها في التراجم','يُعرَّف صباح ابنًا لتوفيق وشقيقًا لنزار، وتُقرأ الترجمات معًا لتعيين الأسرة.',['sabahQabbaniTelevisionBiography','tawfiqQabbaniFamilyBio','nizarQabbaniFamilyBiography']],
      ['موثّق في ترجمة عمل إعلامي','تسند الترجمة إلى صباح دورًا في تأسيس التلفزيون، ويؤرخ سجل المؤسسة إطلاق البث في دمشق.',['sabahQabbaniTelevisionBiography','damascusTelevisionQasiounHistory']]
    ]},
  {id:issa,title:'يوسف وخالد العيسى في إصدار ألف باء الدمشقية',
    aliases:['آل العيسى','يوسف العيسى','خالد العيسى','عيسى العيسى','Al-Issa Damascus','Yusuf al-Issa'],
    summary:'يوثّق تعاقب يوسف وخالد على الصحيفة بحسب سجلها وترجمة يوسف.',
    places:[city],articles:['yusuf-khalid-al-issa-editorial-succession-damascus-alif-ba','amin-said-as-named-in-damascus-alif-ba-founders'],
    claims:[
      ['مصرّح بها في تاريخ الدورية','يسمي السجل خالدًا نجل يوسف العيسى، ويذكر توليه الإصدار بعد وفاة أبيه سنة ١٩٤٨.',['alifBaDamascusPaperChronology']],
      ['موثّقة في سجل التحرير','يُذكر يوسف وعيسى العيسى وأمين سعيد ضمن مؤسسي الصحيفة في المدخل المنشور.',['alifBaDamascusPaperChronology','yusufAlIssaPressBiography']]
    ]},
  {id:amin,title:'أمين سعيد في سجل صحافة ألف باء',
    aliases:['أمين سعيد','Amin Said','أمين سعيد ألف باء'],
    summary:'بطاقة اسمية لدور أمين سعيد في بدايات ألف باء وفق سجل الصحيفة.',
    places:[city],articles:['amin-said-as-named-in-damascus-alif-ba-founders'],
    claims:[
      ['مصرّح بها في سجل الصحيفة','يُذكر ضمن أسماء المؤسسين. تضاف صلاته المهنية بملف ألف باء وتبقى صلات النسب رهن سند مستقل.',['alifBaDamascusPaperChronology']]
    ]},
  {id:shamaa,title:'محمود سامي بن عمر فخر الدين الشمعة والإذاعة',
    aliases:['سامي الشمعة','آل الشمعة','محمود سامي الشمعة','Sami al-Shamaa'],
    summary:'تعيين اسمي لسامي الشمعة الذي تذكره ملفات الصحافة والرياضة والإذاعة الدمشقية.',
    places:[radio,qasioun,city],articles:['sami-al-shamaa-radio-club-and-damascus-press'],
    claims:[
      ['مصرّح بها في الترجمة','تذكر الترجمة اسم والده عمر فخر الدين وتذكر عمله في القبس وإدارة الإذاعة المبكرة.',['samiShamaaBroadcastBiography']],
      ['شاهد على مهمة إدارية','يسميه سجل قاسيون أمين سر في لجنة ١٩٢٩.',['qasiounWahdaRegistrations']]
    ]},
  {id:taghlibi,title:'نشأت التغلبي في صحافة القبس والإذاعة السورية',
    aliases:['نشأت التغلبي','آل التغلبي','Nashat al-Taghlibi'],
    summary:'بطاقة تجمع أدوار نشأت التغلبي المهنية بين الصحيفة والإذاعة في دمشق.',
    places:[radio,city],articles:['nashat-al-taghlibi-qabas-and-damascus-radio-management'],
    claims:[
      ['مصرّح بها في ترجمة منشورة','تُؤرّخ الترجمة انتقاله إلى القبس في ١٩٣٦ وتكليفه مديرًا للإذاعة سنة ١٩٤٩.',['nashatTaghlibiPressBiography']]
    ]},
  {id:aytoni,title:'محمد أيتوني في سجل الممثلين ومسرح الحمراء',
    aliases:['محمد أيتوني','محمد ايتوني','Muhammad Aytoni','Mohamad Etouni'],
    summary:'تعيين اسمي لممثل يرد في تغطية عرض الحمراء وفي فهرس أعمال فنية.',
    places:[hamra,city],articles:['muhammad-aytoni-hamra-nostalgia-performance-october-2026'],
    claims:[
      ['موثّق بتغطية العرض','تسمّي بوسطة محمد أيتوني بين المشاركين في العرض المؤرخ في ١ تشرين الأول ٢٠٢٦.',['hamraNostalgiaCast2026']],
      ['تعيين الاسم من فهرس الأعمال','يحفظ فهرس الأعمال اسم محمد أيتوني لأدوار التمثيل. يحتاج تعيين فرعه العائلي إلى شهادة نسب منفصلة.',['damascusMuhammadAytoniFilmography']]
    ]}
];

export const cultureCompletionFamilyRelations=[
  [ayman,dhulGhina,'يسمي أيمن أباه أحمد في المقابلة ويورد محمد علي في شهادة عن جده وميراثه العائلي.',['dhulGhinaAliFamilyBio','aymanDhulGhinaLiteraryInterview']]
];
export const cultureCompletionAtlasGroups=[
  ['المؤسسات الثقافية ومسارح دمشق',[conference,opera,flowerTheater,abuRummaneh]],
  ['ملاعب وأندية في سجلات الصحافة',[marj,ghoutaClub]]
];
export const cultureCompletionCoordinates={
  [opera]:[36.27843,33.51238]
};

const events=[
  ['zaharat-damascus-theater-suleiman-bustani-lecture-1910','٣٠ آب ١٩١٠',1910,'محاضرة سليمان البستاني في مسرح زهرة دمشق'],
  ['muhammad-and-mahmud-kurd-ali-cairo-envelope-1921','١٩٢١',1921,'غلاف رسالة محمد كرد علي إلى أخيه محمود'],
  ['nashat-al-taghlibi-qabas-and-damascus-radio-management','١٩٣٦',1936,'انتقال نشأت التغلبي إلى القبس وفق ترجمته'],
  ['qasioun-amman-youth-football-al-marj-al-akhdar-1940','٢٠ نيسان ١٩٤٠',1940,'مباراة قاسيون وشباب عمّان في المرج الأخضر بحسب العدد الصحفي'],
  ['yusuf-khalid-al-issa-editorial-succession-damascus-alif-ba','١٩٤٨',1948,'تولّي خالد العيسى إصدار ألف باء بعد والده وفق السجل'],
  ['damascus-cinema-festivity-may-1949-and-faris-khoury','أيار ١٩٤٩',1949,'احتفال في دار سينما دمشق يرد فيه اسم فارس الخوري'],
  ['al-ghouta-damascus-and-homenetmen-lebanon-photo-1953','١٩٥٣',1953,'ذكر الغوطة والهومنتمن في بطاقة رياضية'],
  ['damascus-al-wahda-youth-team-1972-clubs-merger-photo','١٩٧٢',1972,'صورة أشبال الوحدة بعد قرار الدمج وفق الفهرس'],
  ['ayman-ahmad-dhul-ghina-damascus-oral-to-editorial-record','٢٧ كانون الأول ٢٠٢٣',2023,'نشر حوار أيمن بن أحمد ذو الغنى عن عمله الأدبي وأسرته'],
  ['rida-said-namesake-conference-centre-damascus-2025','٢ شباط ٢٠٢٥',2025,'ورشة نظم المعلومات في مركز رضا سعيد للمؤتمرات'],
  ['fayhaa-women-basketball-finals-wahda-barada-june-2025','٢٠ و٢٩ حزيران ٢٠٢٥',2025,'مباراتا الوحدة وبردى في سلسلة نهائي السلة للسيدات'],
  ['barada-and-al-thawra-women-basketball-season-opening-december-2025','١٤ كانون الأول ٢٠٢٥',2025,'افتتاح دوري سلة السيدات وفق خبر النتائج'],
  ['damascus-book-fair-radio-and-press-coverage-opening-day-2026','٦ شباط ٢٠٢٦',2026,'مشاركة إذاعة دمشق وجهات إعلامية في تغطية معرض الكتاب'],
  ['northern-syrian-publishers-at-damascus-book-fair-2026','٧ شباط ٢٠٢٦',2026,'نشر إفادات عارضين من شمال سورية في معرض دمشق'],
  ['damascus-book-fair-paper-digital-publishing-discussion-2026','١٢ شباط ٢٠٢٦',2026,'نشر تقرير نقاش الطباعة والنشر الرقمي في معرض الكتاب'],
  ['damascus-opera-documentary-two-screening-records-2026','٢٥ نيسان ٢٠٢٦',2026,'عرض وثائقي في دار الأوبرا وفق خبر نيسان'],
  ['abu-rummaneh-cultural-centre-damascus-book-show-july-2026','١٩ تموز ٢٠٢٦',2026,'معرض كتاب ثقافي أبو رمانة في تقرير سانا'],
  ['muhammad-aytoni-hamra-nostalgia-performance-october-2026','١ تشرين الأول ٢٠٢٦',2026,'عرض نوستالجيا في مسرح الحمراء وفق تقرير بوسطة'],
  ['damascus-qabbani-theater-reopening-november-2026','٨ تشرين الثاني ٢٠٢٦',2026,'استئناف نشاط مسرح القباني وفق خبر الافتتاح'],
  ['damascus-opera-documentary-two-screening-records-2026','٢٩ تشرين الثاني ٢٠٢٦',2026,'عرض خفايا الحراك في مسرح الدراما ضمن موسم التحرير']
];
export const cultureCompletionEvents=events.map(([article,year,firstYear,label])=>({
  article,year,range:[firstYear,firstYear],label,
  refs:cultureCompletionEvidence.find(evidence=>evidence.id===article).refs.slice(0,2)
}));


export const cultureCompletionPhotos=[
  {article:'damascus-opera-documentary-two-screening-records-2026',place:opera,file:'opera-damascus-bernard-gagnon-2010.jpg',
    width:1318,height:912,label:'دار الأوبرا وساحة الأمويين في ٨ نيسان ٢٠١٠',
    alt:'مبنى دار الأوبرا الفاتح خلف نصب سيف دمشق عند ساحة الأمويين',
    artist:'Bernard Gagnon',ref:'damascusOperaGagnon2010',license:'CC BY-SA 3.0',
    licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'}
];
