const family = 'العائلات والأعلام';
const manuscript = 'التعليم والأديان والأوقاف';
const study = (id,title,era,axis,summary,places,paragraphs,extra={})=>({id,title,era,axis,summary,places,paragraphs,batch:12,...extra});

export const biographicalNameSources = {
  fatimaMulderInscription:['ستيفني مولدر، اختلاف قراءة نسبة فاطمة على شاهد باب الصغير','https://doi.org/10.1163/19585705-12341274','ص ٢٨–٢٩ والحاشية ٣٠ من المقالة المنشورة في Studia Islamica عام ٢٠١٣. تورد قراءة السبكي وتناقش السبطي في قراءة معاذ وأوري.'],
  buriniBiography:['الموسوعة العربية، الحسن بن محمد البوريني','https://arab-ency.com.sy/details/4405','المجلد الخامس، ص ٥٢٢. يميّز صفّورية موطن المولد والأم، وبورين نسبة الأب، ودمشق مكان تعلّمه ووفاته.'],
  buriniDamascusEdition:['الحسن البوريني، تراجم الأعيان من أبناء الزمان، نسخة الجزء الأول','https://sites.dlib.nyu.edu/viewer/books/columbia_aco003114/7','مطبوعات المجمع العلمي العربي بدمشق. تظهر على واجهة النسخة نسبة التأليف للبوريني واسم التحقيق، مع تقييدها بمعرّف مجموعة كولومبيا.'],
  buriniManuscriptBibliography:['صلاح الدين المنجّد، مدخل البوريني في معجم المؤرخين الدمشقيين','https://ablibrary.net/book_content/b/13941/312?lang=ar','ص ٣١٢ بحسب ترقيم صفحة المكتبة، مدخل ١٥٥. يذكر ترجمة المحبي ونسخة تشستربيتي رقم ٣٢١٩ وتاريخها ١١٠٥هـ.'],
  najmGhazziThreeMuhammads:['الموسوعة العربية، محمد بن محمد نجم الدين الغزّي','https://www.arab-ency.com.sy/overview/161518','المجلد الثالث عشر، ص ٨٧٨. يسمي نجم الدين وأباه بدر الدين وجدّه رضي الدين في سلسلة يتكرر فيها محمد.'],
  najmGhazziBiographyEdition:['نجم الدين الغزّي، ترجمة المحقق في مقدمة إتقان ما يحسن','https://files.turath.io/pdf/emysn/emysn.pdf#page=5','ص ٥ من النص. تورد صيغة الاسم ومولد المؤلف وتعليم أبيه ودوره في إفتاء الشافعية بدمشق.'],
  kamalGhazziCatalogue:['مكتبة الدكتور عبد الوهاب أبو سليمان، بطاقة النعت الأكمل','https://drabusulaimanlibrary.com/cgi-bin/koha/opac-detail.pl?biblionumber=11425','مدخل ١١٤٢٥. يعين محمد كمال الدين بن محمد شريف بن محمد الغزي، ١١٧٣–١٢١٤هـ، ويذكر المحققين والزيادات.'],
  muhibbiFatherBibliography:['دراسة التراجم في مجلة المعارف للبحوث والدراسات التاريخية','https://asjp.cerist.dz/en/downArticle/111/3/1/35133#page=56','ببليوغرافيا الدراسة، تميّز فضل الله المحبي وذيله على البوريني عن نجم الدين وكمال الدين الغزّي.'],
  aminMuhibbiRegister:['الأطلس الترجمي للحنفية، محمد أمين بن فضل الله المحبي','https://www.hanafiatlas.com/scholars/al-muhibbi.html','مدخل المؤلف، يضع اسم الأب في عنوان الترجمة، ويعرض شواهد ببليوغرافية عن نقل تراجمه.'],
  muhibbiUncleUstuwani:['فهرسة رسائل مراد النقشبندي، ترجمة محمد أبي الصفا الأسطواني عند المحبي','https://bibliography.mk.iq/files/c278e9fdad8295f3.pdf#page=246','ص ٢٤٦، الحاشية ٣. ينقل وصف المحبي لأبي الصفا الأسطواني بأنه خاله، ويورد سلسلة أبيه وجدّه.'],
  muhibbiMaternalGrandfather:['كمال الدين الغزّي، النعت الأكمل، ترجمة أبي الصفا الأسطواني','https://khzanah.com/books/147073?pageIndex=19','يفهرس أبو الصفا بن محمود بن أبي الصفا وينقل وصف محمد أمين المحبي له بجدّه لأمّه.'],
  abidinFatherTextBibliography:['زهير غزّال، ترتيب رد المحتار ومجموعة رسائل محمد أمين ابن عابدين','https://www.zouhairghazzal.com/research/grammars_of_adjudication2007.pdf#page=713','الملحقان الأول والثاني، ص ٦٩٨ وما يليها. يميز رد المحتار ومجموعة الرسائل وتكملة محمد علاء الدين ابن عابدين.'],
  abidinBibliographicContrast:['يوسف إليان سركيس، محمد علاء الدين ابن عابدين في معجم المطبوعات','https://ablibrary.net/book_content/b/3934/161?lang=ar','ص ١٥٥، مدخل ابن عابدين علاء الدين. يسمي الأب محمد أمين ويورد تاريخ إتمام التكملة وطبعاتها.'],
  abidinSonBulaq1299:['المجموعات العربية بجامعة نيويورك، قرة عيون الأخيار، الجزء الثاني','https://sites.dlib.nyu.edu/viewer/books/columbia_aco001535/1','بطاقة كولومبيا للجزء الثاني من طبعة بولاق. تعيّن المؤلف محمد بن محمد أمين ابن عابدين في سجل منفصل عن الأب.'],
  abidinDamascusEncyclopedia:['الموسوعة العربية، مدخل ابن عابدين وصلة القنوات وباب الصغير','https://arab-ency.com.sy/details/7617','متن الترجمة عن عالم القنوات ووقف الكتب، يعرض عنوان المدخل والأسماء والتواريخ التي تُقابل بفهرسي المطبوعات والتكملة.'],
  husniZawiyaEndowment:['موسوعة الآثار في سورية، زاوية بني الحصني','https://arab-ency.com.sy/archeology/details/166846','تحدد العقار ٧٢٢ من الشاغور البراني، وتسمي أبا بكر بن محمد بن عبد المؤمن تقي الدين في صفة الواقف.'],
  adibHusniDamascusBiography:['موسوعة الآثار في سورية، محمد أديب تقي الدين الحصني','https://arab-ency.com.sy/archeology/details/170497','ترجمة المؤرخ، من عمل أبيه محمد في الجامع الأموي إلى عمل أديب في دمشق ودوما، ومراحل تأليف منتخبات التواريخ.'],
  qasimIbnAsakirKahhala:['عمر رضا كحّالة، معجم المؤلفين، القاسم بن علي بن الحسن ابن عساكر','https://mc.dlib.nyu.edu/files/books/columbia_aco003092/columbia_aco003092_lo.pdf#page=112','مدخل القاسم بن عساكر. يذكر سماعه وإسماعه بالأموي والنورية وعمله في ذيل تاريخ أبيه.'],
  ibnAsakirManuscriptEntry964:['المجموعات العربية على الإنترنت، مدخل ٩٦٤ من فهرس مخطوطات تاريخ دمشق','https://mc.dlib.nyu.edu/files/books/princeton_aco004904/princeton_aco004904_lo.pdf#page=87','ص ٨١ من الكتاب، صفحة ٨٧ من الملف. يسمي علي بن الحسن مؤلفًا، وقطعة نسخها البرزالي سنة ٦١٤هـ، مع أمثلة على حدود التراجم في الأجزاء.'],
  birzaliFamilyChronicle:['الموسوعة العربية، علم الدين القاسم البرزالي وتاريخ أسرته','https://arab-ency.com.sy/details/4263','مدخل علم الدين. يميز رجل الأسرة زكي الدين محمد بن يوسف ناسخ تاريخ دمشق عن علم الدين مؤلف المقتفي.'],
  abdMuhsinUstuwaniMarmara:['محمد براء حنبلي، ترجمة عبد المحسن الأسطواني في دراسة سجل القصر العدلي','https://katalog.marmara.edu.tr/veriler/yordambt/cokluortam/4F/5efc8ff7f03ad.pdf#page=53','أطروحة ماجستير بجامعة مرمرة. تعرض ترجمة الابن اسم أبيه عبد القادر وجدّه عبد الله. تتكرر صيغة عبد المحسن في الفهرس والصفحة التالية، وترد صيغة عبد الحسن في عنوان فصل الترجمة.'],
  abdMuhsinUstuwaniDictionary:['معجم البابطين، عبد المحسن بن عبد القادر الأسطواني','https://ketabonline.com/ar/books/11822/read?page=4430&part=1','مدخل يثبت صيغة عبد المحسن بن عبد القادر بن عبد الله، ويورد انتسابه إلى القضاء ومصنفاته المنظومة.']
};

export const biographicalNamePlaces = [
  {id:'fatima-inscribed-cenotaph-bab-saghir',title:'الشاهد المؤرخ لفاطمة بنت أحمد في باب الصغير',aliases:['السبطي','السبكي','فاطمة بنت أحمد','ضريح فاطمة باب الصغير'],description:'شاهد مؤرخ في رجب ٤٣٩هـ. يختلف نشر النقش في قراءة النسبة، وترد عليه في الزيارات تسمية أخرى للمقام.',refs:['saghirFatima','fatimaMulderInscription']},
  {id:'hisni-zawiya-shaghur-barrani',title:'زاوية بني الحصني في الشاغور البرّاني',aliases:['زاوية الحصني','زاوية بني الحصني','زاوية العقار ٧٢٢'],description:'زاوية في زقاق متفرع من جادة المزاز خارج باب الصغير. يفرد مسح الآثار لها العقار ٧٢٢ وينسب وقفها إلى تقي الدين أبي بكر الحصني.',refs:['husniZawiyaEndowment']},
  {id:'faradis-burini-burial-statement',title:'مقبرة الفراديس في ترجمة الحسن البوريني',aliases:['مقبرة الفراديس','قبر البوريني'],description:'تعيين لموضع الدفن العام الذي تسميه الموسوعة. يظل تعيين قبر فردي في المكان مرتبطًا بشاهد آخر.',refs:['buriniBiography']},
  {id:'nuriyya-hadith-teaching-ibn-asakir',title:'دار الحديث النورية في ترجمة القاسم ابن عساكر',aliases:['دار الحديث النورية','دار الحديث ابن عساكر'],description:'مكان إسماع يورده معجم المؤلفين إلى جانب الجامع الأموي، وتختلف وظيفته عن جهة حفظ مخطوطات تاريخ دمشق.',refs:['qasimIbnAsakirKahhala','ibnAsakirManuscriptEntry964']}
];

export const biographicalNameFamilies = [
  {id:'badr-najm-al-ghazzi-damascus',title:'بيت بدر الدين ونجم الدين الغزّي',aliases:['آل الغزّي','الغزي','بدر الدين الغزي','نجم الدين الغزي','رضي الدين الغزي','أبو المكارم'],summary:'فرع تحدده التراجم بثلاثة أجيال تكرر فيها اسم محمد، مع اختلاف اللقب لكل شخص.',places:['damascus','ummayad-mosque'],articles:['three-muhammads-radi-badr-najm-ghazzi','najm-and-kamal-ghazzi-separate-works'],claims:[
    ['موثّق في ترجمتين منشورتين','تجعل ترجمتا نجم الدين بدر الدين أباه ورضي الدين جدّه، وتحفظان الألقاب مع تكرر محمد في سلسلة الآباء.',['najmGhazziThreeMuhammads','najmGhazziBiographyEdition']],
    ['قيد التحقيق','يُفرد كمال الدين باسم أبيه ومؤلفاته وزمنه. يحتاج وصل فرعه بهذا التسلسل إلى سلسلة مسماة من التراجم.',['kamalGhazziCatalogue','najmGhazziThreeMuhammads']]
  ]},
  {id:'amin-and-fadlallah-al-muhibbi',title:'بيت فضل الله ومحمد أمين المحبّي',aliases:['آل المحبي','الأمين المحبي','فضل الله المحبي','محب الدين المحبي','أبو الصفا الأسطواني'],summary:'يتتبع الملف اسم محمد أمين بن فضل الله وصلته بأقرباء يذكرهم في التراجم من جهة الأم.',places:['damascus','old-city'],articles:['muhibbi-maternal-abusafa-ustuwani-names'],claims:[
    ['موثّق في مدخل ترجمي','يسمي المدخل محمد أمين ابن فضل الله المحبي؛ وتورد ببليوغرافيا التراجم فضل الله صاحب ذيل على تاريخ البوريني.',['aminMuhibbiRegister','muhibbiFatherBibliography']],
    ['موثّق بالنقل عن ترجمة المحبي','يسمي محمد بن أبي الصفا الأسطواني خالًا له، ويصف أبا الصفا بن محمود بن أبي الصفا بجدّه لأمه في نقل مستقل يعيّن الرجل.',['muhibbiUncleUstuwani','muhibbiMaternalGrandfather']]
  ]},
  {id:'amin-and-alaa-ibn-abidin',title:'بيت محمد أمين وعلاء الدين ابن عابدين',aliases:['ابن عابدين','ابن عبدين','محمد أمين بن عمر','علاء الدين بن محمد أمين','آل عابدين'],summary:'صلة أب وابنه تثبتها فهارس المطبوعات ومقابلة نسبة الردّ والتكملة، مع بيان اختلاف الاسم في مدخل حديث.',places:['qanawat','maqbarat-bab-saghir','damascus'],articles:['ibn-abidin-father-son-radd-takmila'],claims:[
    ['موثّق في طبعة وفهرس','يفصل سجل مكتبات نيويورك الثاني بين مؤلف قرة عيون الأخيار واسمه محمد بن محمد أمين، وتذكر ترجمة سركيس أنه أكمل حاشية أبيه محمد أمين.',['abidinSonBulaq1299','abidinBibliographicContrast']],
    ['اختلاف في مدخل حديث','يجمع مدخل الموسوعة العربية اسم علاء الدين في عنوانه مع عناصر من سيرة الأب. تُقيد هوية كل مؤلف من فهرس كتابه وترجمة مستقلة.',['abidinDamascusEncyclopedia','abidinFatherTextBibliography','abidinBibliographicContrast']]
  ]},
  {id:'adib-al-husni-umayyad-household',title:'بيت محمد وأديب تقي الدين الحصني',aliases:['أديب الحصني','محمد أديب تقي الدين الحصني','محمد بن عبد القادر الحصني','آل تقي الدين الحصني'],summary:'يوثق الملف تعاقب أب وابنه في إمامة الحنفية في الأموي، وصلات أديب بإدارة دمشق ودوما.',places:['ummayad-mosque','douma','maqbarat-bab-saghir'],articles:['two-taqi-al-din-al-husni-damascus'],claims:[
    ['موثّق في ترجمة منشورة','تسمي الموسوعة محمد بن عبد القادر والد أديب، وتذكر إمامته للحنفية وتولي أديب ذلك العمل بعد وفاته سنة ١٣١١هـ.',['adibHusniDamascusBiography']],
    ['قيد التحقيق','يَرِد تقي الدين في اسم أديب وفي لقب واقف زاوية مملوكية. يحتاج وصل السلسلتين إلى أدلة عائلية مؤرخة بين القرنين.',['adibHusniDamascusBiography','husniZawiyaEndowment']]
  ]},
  {id:'ali-and-qasim-ibn-asakir-house',title:'بيت علي والقاسم ابن عساكر',aliases:['ابن عساكر','القاسم بن عساكر','علي بن الحسن ابن عساكر','أبو محمد القاسم','أبو القاسم علي'],summary:'تربط البطاقة الأب صاحب تاريخ دمشق بابنه القاسم، وتفصل بين التأليف والرواية والذيل في الفهارس.',places:['ummayad-mosque','nuriyya-hadith-teaching-ibn-asakir','maqbarat-bab-saghir'],articles:['ali-qasim-ibn-asakir-authorship-hearing'],claims:[
    ['موثّق في فهرس مخطوط وترجمة','يحفظ الفهرس نسبة تاريخ دمشق إلى علي بن الحسن، وتورد ترجمة القاسم اسم أبيه واستمراره في الإسماع في الأموي والنورية.',['ibnAsakirManuscriptEntry964','qasimIbnAsakirKahhala']],
    ['موثّق في ترجمة منشورة','يذكر المعجم ذيلًا ألّفه القاسم على تاريخ أبيه ولم يكمله. يُفهرس الذيل بصفة تصنيف مستقل.',['qasimIbnAsakirKahhala']]
  ]},
  {id:'zakiy-and-alam-al-din-birzali',title:'بيت زكي الدين وعلم الدين البرزالي',aliases:['البرزالي','علم الدين القاسم البرزالي','زكي الدين محمد البرزالي','محمد بن يوسف البرزالي'],summary:'يضم الملف ناسخًا لتاريخ ابن عساكر ومؤرخًا من ذريته، وتعيّن بطاقة كل واحد من اسمه وزمنه ومصنفه.',places:['damascus','nuriyya-hadith-teaching-ibn-asakir'],articles:['birzali-scribe-614-and-alam-aldin-historian'],claims:[
    ['موثّق في ترجمة منشورة','تورد الموسوعة زكي الدين محمد بن يوسف بن أبي يدّاس من أصول علم الدين القاسم بن محمد بن يوسف البرزالي، وتصف عمل كل منهما.',['birzaliFamilyChronicle']],
    ['مسند إلى فهرس مخطوط','يفهرس المدخل ٩٦٤ قطعة من تاريخ دمشق نُسب خطها إلى البرزالي سنة ٦١٤هـ، وهو تاريخ يسبق مولد علم الدين في ٦٦٥هـ.',['ibnAsakirManuscriptEntry964','birzaliFamilyChronicle']]
  ]}
];

export const biographicalNameStudies = [
  study('fatima-sibti-subki-competing-epitaph-readings','السبطي والسبكي في قراءتَي شاهد فاطمة بباب الصغير','medieval',family,'تجمع الدراسة قراءتين للنسبة على شاهد واحد، وتثبت زمن النقش بمعزل عن تشابه ألقاب الأسر.', ['fatima-inscribed-cenotaph-bab-saghir','maqbarat-bab-saghir'],[
    ['يعرض متحف بلا حدود قراءة فاطمة بنت أحمد السبطي على الغطاء الحجري، ويؤرخ الوفاة برجب ٤٣٩هـ. وتسجل مولدر قراءة السبكي في متن مقالها، وتذكر في الحاشية ٣٠ أن معاذ وأوري أوردا السبطي مع إبقاء القراءة مفتوحة.',['saghirFatima','fatimaMulderInscription']],
    ['تفصل مولدر بين زمن هذه الكتابة وزمن ظهور آل السبكي من القضاة والعلماء في شواهد دمشق اللاحقة. وتعرض الفرضية العائلية بوصفها احتمالًا يتجاوز ما يمكن القطع به من حرف النسبة على الشاهد.',['fatimaMulderInscription','damascusEpitaphCorpus']],
    ['يُفهرس المدخل بصيغتي النسبة، مع المصدر لكل قراءة. ويبقى ذكر بيوت السبكي في الشعلان شاهدًا متأخرًا مستقلًا عن شاهد القرن الخامس الهجري في باب الصغير.',['fatimaMulderInscription','saghirFatima','chattySibkiBuildings']]
  ]),
  study('burini-saffuri-and-burini-damascus-nisbas','الصفّوري والبوريني والدمشقي في ترجمة مؤرخ واحد','ottoman',family,'يعيّن البحث سبب تعدد النسب عند الحسن بن محمد ويقابله باسم المؤلف على واجهة كتابه.', ['damascus','umariyya-madrasa','faradis-burini-burial-statement'],[
    ['تسمّي الموسوعة الحسن بن محمد الصفّوري المعروف بالبوريني. وتفرق بين صفّورية قرب طبرية، موضع ولادته وانتساب أمه، وبورين قرب نابلس، التي تربط بها نسبة أبيه.',['buriniBiography']],
    ['تذكر الترجمة تعلمه في العمرية بالصالحية ووفاته في دمشق ودفنه في مقبرة الفراديس. ويذكر معجم المنجّد اسم الحسن بن محمد البوريني الدمشقي عند فهرسة آثاره.',['buriniBiography','buriniManuscriptBibliography']],
    ['تثبت واجهة «تراجم الأعيان» اسم الحسن بن محمد البوريني. ويجمع سجل المؤلف الأسماء الثلاثة مع سياق كل واحدة، فلا يتحول اختلاف النِّسبة بين واجهة كتاب وترجمة إلى بطاقة ثانية للمؤلف.',['buriniDamascusEdition','buriniBiography','buriniManuscriptBibliography']]
  ]),
  study('three-muhammads-radi-badr-najm-ghazzi','رضي الدين وبدر الدين ونجم الدين في بيت الغزّي','ottoman',family,'تحدد الترجمتان ثلاثة أجيال باسم محمد، وتعيّن وظيفة كل صاحب لقب من سياق ترجمته.', ['damascus','ummayad-mosque'],[
    ['تذكر الموسوعة نجم الدين أبا المكارم وتكرر الاسم محمد في أول السلسلة. وفي تفسيرها للأنساب يصبح بدر الدين أباه ورضي الدين جده، ويضبط ذكر الألقاب أشخاص السلسلة.',['najmGhazziThreeMuhammads']],
    ['تفصّل مقدمة طبعة «إتقان ما يحسن» دور بدر الدين في مشيخة القرّاء وإمامة المقصورة وإفتاء الشافعية. وتذكر ترجمة نجم الدين أثر هذا البيت العلمي في تعليمه من جهة صلته بأبيه.',['najmGhazziBiographyEdition','najmGhazziThreeMuhammads']],
    ['تثبت الإحالة المضافة لكل وصلة أبوة صريحة، وتُسجّل وظائف كل عَلَم إلى جانب اسمه. يساعد ذلك على قراءة اسم محمد الغزي في كتاب أو حجة من غير إسقاط لقب الجد أو الأب على الابن.',['najmGhazziThreeMuhammads','najmGhazziBiographyEdition']]
  ],{families:['badr-najm-al-ghazzi-damascus']}),
  study('najm-and-kamal-ghazzi-separate-works','الكواكب السائرة والنعت الأكمل لمؤلفين باسم الغزّي','ottoman',manuscript,'تُقابل الدراسة اسمي نجم الدين وكمال الدين لتصحيح إسناد المصنفات عند اشتراكهما في الاسم والنسبة.', ['damascus','zahiriyya-library'],[
    ['تثبت ترجمة نجم الدين الغزّي اسمه كاملًا وتذكر صلته بابن بدر الدين. ومن مصنفاته «الكواكب السائرة» وتورد الدراسات بعده «لطف السمر» ضمن تراجم أعيان عصره.',['najmGhazziThreeMuhammads','najmGhazziBiographyEdition','muhibbiFatherBibliography']],
    ['يقيد فهرس المكتبة مؤلف «النعت الأكمل» باسم محمد كمال الدين بن محمد شريف الغزي، بمدى حياة ١١٧٣–١٢١٤هـ. ويفصل وصف الطبعة مؤلفها الأصلي عن المحققين والزيادات اللاحقة.',['kamalGhazziCatalogue']],
    ['يتفق الرجلان في صيغة محمد الغزي، ويفصل بينهما اسم الأب واللقب وزمن العمل واسم الكتاب. تُفهرس الصيغ المختصرة مع قرائنها، ولا تُنشأ منهما وصلة انتساب عبر القرنَين باسم العائلة وحده.',['najmGhazziThreeMuhammads','kamalGhazziCatalogue']]
  ],{families:['badr-najm-al-ghazzi-damascus']}),
  study('muhibbi-maternal-abusafa-ustuwani-names','المحبّي وخاله وجدّه لأمّه من الأسطوانيين','ottoman',family,'تثبت عبارة القرابة في مصدرين أيَّ أبي الصفا أراد المحبي حين سمّى خاله وجدّه.', ['damascus','old-city'],[
    ['يظهر محمد أمين بن فضل الله المحبي في سجل مستقل عن والده فضل الله الذي تصفه ببليوغرافيا منشورة بصاحب ذيل على تراجم البوريني. وفي أخبار المحبي ترد قرابة من جهة الأم إلى الأسطوانيين.',['aminMuhibbiRegister','muhibbiFatherBibliography','muhibbiUncleUstuwani']],
    ['ينقل فهرس رسائل مراد النقشبندي ترجمة محمد بن أبي الصفا بن محمود الأسطواني ويصفه المحبي فيها بخاله. وينقل «النعت الأكمل» عن المحبي في أبي الصفا بن محمود، والد محمد، أنه جدّه لأمه.',['muhibbiUncleUstuwani','muhibbiMaternalGrandfather']],
    ['تضع المقارنة صلتين في الفهرس، خؤولة محمد بن أبي الصفا، وجدودة أبي الصفا بن محمود من جهة الأم. لكل منهما مصدر يذكر القرب بعد الاسم، ويظل تعيين حملَة الكنية الآخرين متوقفًا على شواهدهم.',['muhibbiUncleUstuwani','muhibbiMaternalGrandfather']]
  ],{families:['amin-and-fadlallah-al-muhibbi']}),
  study('ibn-abidin-father-son-radd-takmila','محمد أمين وعلاء الدين ابن عابدين بين الردّ والتكملة','ottoman',manuscript,'يفصل البحث اسم الأب مؤلف رد المحتار عن اسم ابنه الذي أكمل العمل، مع ضبط بطاقة كل طبعة.', ['qanawat','maqbarat-bab-saghir','damascus'],[
    ['يعرض غزّال ملحقًا لترتيب «رد المحتار» وملحقًا لرسائل محمد أمين ابن عابدين. ويذكر أن محمد علاء الدين أكمل المواد الباقية من الرد. يعين هذا المصدر دور كل واحد في المصنف الممتد بينهما.',['abidinFatherTextBibliography']],
    ['تُسمي ترجمة سركيس علاء الدين محمد بن محمد أمين وتؤرخ إتمام «قرة عيون الأخيار» إلى ١٢٩٠هـ، وتذكر طبعة بولاق ١٢٩٩هـ. وتطابق بطاقة الجزء الثاني بجامعة نيويورك اسم الابن في خانة المؤلف. وتصرح حاشية جدول القضاة بصلته بأبيه صاحب الردّ.',['abidinBibliographicContrast','abidinSonBulaq1299','damascusJudgesTableBirqawi']],
    ['يرد في الموسوعة عنوان علاء الدين مع تاريخ وعناصر من سيرة أبيه في القنوات. عند المطابقة يعطي الأرشيف أولوية لفهرس النسخة والاسم الكامل، ويسجل اختلاف المدخل الحديث حتى يسهل تعقّبه.',['abidinFatherTextBibliography','abidinSonBulaq1299','abidinDamascusEncyclopedia']]
  ],{families:['amin-and-alaa-ibn-abidin']}),
  study('two-taqi-al-din-al-husni-damascus','تقي الدين الحصني بين زاوية الشاغور وأديب صاحب المنتخبات','modern',family,'تميز الدراسة واقف الزاوية في العصر المملوكي من المؤرخ أديب في القرنين التاسع عشر والعشرين.', ['hisni-zawiya-shaghur-barrani','ummayad-mosque','douma','maqbarat-bab-saghir'],[
    ['يعيّن مسح الآثار زاوية بني الحصني على العقار ٧٢٢ بالشاغور البراني. ويسمي واقفها تقي الدين أبا بكر بن محمد بن عبد المؤمن الحصني الشافعي؛ وهو شاهد تاريخي منفصل عن لقب الزاوية المتأخر.',['husniZawiyaEndowment']],
    ['تسمي الموسوعة المؤرخ المتوفى سنة ١٩٤٠ محمد أديب بن محمد بن عبد القادر آل تقي الدين الحصني. وتذكر إمامته في الأموي بعد وفاة والده وعمله بنقابة الأشراف في دوما وتأليفه «منتخبات التواريخ».',['adibHusniDamascusBiography']],
    ['تسمح صيغتا الاسم وزمن كل منشأة أو عمل بفصل صاحب الوقف عن المؤرخ. وتفيد رواية أصل الأسرة في توجيه البحث إلى قرية الحصن مع توثيق كل حلقة نسب من أصولها.',['husniZawiyaEndowment','adibHusniDamascusBiography']]
  ],{families:['adib-al-husni-umayyad-household']}),
  study('ali-qasim-ibn-asakir-authorship-hearing','علي والقاسم ابن عساكر بين التأليف والسماع','medieval',manuscript,'تميز الدراسة مؤلف تاريخ دمشق وابنه راويه، وما يثبت لكل منهما في الجزء المخطوط أو الترجمة.', ['ummayad-mosque','nuriyya-hadith-teaching-ibn-asakir','maqbarat-bab-saghir'],[
    ['يورد مدخل ٩٦٤ «تاريخ مدينة دمشق» باسم أبي القاسم علي بن الحسن بن هبة الله ابن عساكر. ويحدد ترتيب تراجم في نسخ متفرقة؛ لذلك يفيد رقم المدخل في تعيين أصل الجزء مع حدوده.',['ibnAsakirManuscriptEntry964']],
    ['يسمي معجم المؤلفين الابن أبا محمد القاسم بن علي بن الحسن ابن عساكر. ويذكر أنه خلف أباه في إسماع الحديث بالجامع الأموي ودار الحديث النورية، وأن له ذيلًا غير مكتمل على تاريخ أبيه.',['qasimIbnAsakirKahhala']],
    ['يُعطى كلٌّ من الأب والابن حقل اسم مستقلًا مع كنيته. فإذا ورد القاسم في سماع أو في تصنيف الذيل، يُحدَّد الدور وفق الوثيقة وتبقى نسبة أصل التأليف إلى أبيه.',['qasimIbnAsakirKahhala','ibnAsakirManuscriptEntry964','birzaliFamilyChronicle']],
    ['في العصر العثماني، يعيّن فهرس كامبريدج رقم الحفظ Add. 2927 للجلدين الأول والثاني. وينقل صلاح الدين المنجّد من خاتمة الجلد الثاني الاسم الكامل للناسخ علي بن بكري الحلاق الدمشقي وسنة النسخ ١١٨٣ هـ. وترد صيغة اسمه أيضًا في وصف حاشية بالأزهر ومصحف بالظاهرية.',['hallaqAliBakriBrowneAdd2927','hallaqAliBakriCambridge1183','hallaqAliBakriAzhar1176','hallaqAliBakriZahiriyya272']]
  ],{families:['ali-and-qasim-ibn-asakir-house','ali-bakri-hallaq-damascus-scribe']}),
  study('birzali-scribe-614-and-alam-aldin-historian','البرزالي ناسخ سنة ٦١٤هـ والبرزالي صاحب المقتفي','medieval',manuscript,'يبيّن الفصل بين زكي الدين وعلم الدين كيف يُفهرس الناسخ والمؤلف داخل العائلة نفسها.', ['damascus','nuriyya-hadith-teaching-ibn-asakir'],[
    ['تفهرس بطاقة مخطوط لتاريخ دمشق قطعة مكتوبة بخط البرزالي في ٦١٤هـ. وتذكر ترجمة علم الدين أن زكي الدين محمد بن يوسف البرزالي، من أجداده، سمع العمل على القاسم ابن عساكر ونسخه بخطه.',['ibnAsakirManuscriptEntry964','birzaliFamilyChronicle']],
    ['تفصل الموسوعة عن ذلك علم الدين القاسم بن محمد بن يوسف البرزالي، المولود سنة ٦٦٥هـ، صاحب «المقتفي لتاريخ أبي شامة». يتعين عمله بمصنَّفه وإسناده، وقد وُلد بعد كتابة القطعة الواردة في الفهرس.',['birzaliFamilyChronicle','ibnAsakirManuscriptEntry964']],
    ['يوضع تاريخ ٦١٤هـ في خانة النسخ التاريخي لجزء من «تاريخ دمشق»، وتُقارن نسبة هذا الجزء بالتراجم التي تحدد ناسخه. حفظ هذه الصفة يمنع نقل تأليف «المقتفي» إلى أحد أجداد المؤرخ.',['birzaliFamilyChronicle','ibnAsakirManuscriptEntry964']]
  ],{families:['zakiy-and-alam-al-din-birzali']}),
  study('abd-muhsin-ustuwani-and-abd-qadir-book-owner','عبد المحسن الأسطواني وأبوه عبد القادر في شاهدين','modern',family,'تقابل الدراسة نسب الابن في ترجمة العدلية باسم الأب الكامل المقروء على كتب قبل ١٨٥٣.', ['damascus','salihiyya','rifaiya-damascus-library','leipzig-university-library-rifaiya'],[
    ['يذكر معجم البابطين عبد المحسن بن عبد القادر بن عبد الله الأسطواني. وفي أطروحة سجل القصر العدلي يتكرر «عبد المحسن» في الفهرس وفي المتن، بينما جاء مطلع الترجمة بصيغة «عبد الحسن». يتفق سياق الترجمة مع المعجم في اسمَي الأب والجد والوظيفة القضائية.',['abdMuhsinUstuwaniMarmara','abdMuhsinUstuwaniDictionary']],
    ['أحصى ليبرنتس قيود تملك باسم عبد القادر بن عبد الله الأسطواني في كتب الرفاعية. تؤرَّخ ستة منها إلى ١٨٤٧–١٨٥١ حسب الدراسة، وهي مدة متسقة مع حياة والد عبد المحسن وفق ترجمته.',['rifaiyaLiebrenz','abdMuhsinUstuwaniMarmara']],
    ['تثبت الترجمة اسم الأب والجد للابن، وتدل قيود التملك على اسم صاحب الكتب. تُعرض مطابقته بالأب بوصفها مرجّحة لتوافق الاسم والموضع والزمن، ويحتاج حسمها إلى قيد يفصل بين المتشابهين في الاسم إن وردوا.',['abdMuhsinUstuwaniMarmara','abdMuhsinUstuwaniDictionary','rifaiyaLiebrenz']]
  ],{families:['abd-al-qadir-al-ustuwani-book-owners']}),
  study('ustuwani-zada-and-later-judges-separated','الأسطواني زاده وأسماء الأسطوانيين في جداول القضاة','ottoman',family,'يميز البحث اسم نائب القاضي في قيد سنة ١٨٠٩ من أسماء وردت في جداول الفترة اللاحقة.', ['damascus','bab-al-qalaa-butcher-market','taht-al-qutat-barbers-waqf','bab-court-nuriyya-damascus'],[
    ['يسمي قيدا بيع الكدك في باب القلعة وتحت القطط نائب القاضي إبراهيم أفندي أسطواني زاده. ومع اختلاف المتجر والمعاملة يجمعهما رقم سجل واحد وتاريخان في ١٢٢٤هـ.',['qalaButcherCourt266','atiyyaBarberEstate266']],
    ['يورد جدول غزّال عن قضاة القرن التاسع عشر أسماء متعددة مثل محمد أمين ومحمد راغب وسعيد الأسطواني. ويشير المؤلف إلى تمثيل عدد من أفراد البيت في الوظائف، ويذكر أن محمد راغب ظهر في محاكم متعددة.',['damascusJudgesTableUstuwani','damascusJudgesCircuits']],
    ['تُسجّل صيغة زاده كما ترد في الدعوى، ويستقل كل اسم في الجدول بوظيفته وزمنها. تساعد الصيغ المهنية في المطابقة، ويحتاج إثبات صلة جيل إبراهيم بالأسماء اللاحقة إلى تراجم أو حجج تسمي الأب أو الوارث.',['qalaButcherCourt266','damascusJudgesTableUstuwani']]
  ])
];

export const nameEvidenceEvents = [
  {year:'٦١٤هـ',range:[1217,1218],article:'birzali-scribe-614-and-alam-aldin-historian',label:'قطعة من تاريخ دمشق بخط البرزالي وفق فهرس المخطوطات',refs:['ibnAsakirManuscriptEntry964']},
  {year:'شوال ٩٩١هـ',range:[1583,1583],article:'fatima-bint-al-ajami-1583-loan',label:'قيد فاطمة بنت العجمي في سجل دمشق الأول',refs:['fatimaAjamiD1323']},
  {year:'١١ رمضان ٩٩٢هـ',range:[1584,1584],article:'fatima-shaddad-1584-siblings-agency',label:'قيد وكالة فاطمة الشدّاد عن إخوتها',refs:['fatimaShaddadD1742']},
  {year:'١٨ جمادى الأولى ١٢٢٤هـ',range:[1809,1809],article:'atiyya-sisters-guardian-kadak-1809',label:'بيع حق الورثة في دكان الحلاقة تحت القطط',refs:['atiyyaBarberEstate266']},
  {year:'١٢٩٠هـ',range:[1873,1874],article:'ibn-abidin-father-son-radd-takmila',label:'إتمام التكملة على يد علاء الدين ابن عابدين بحسب سركيس',refs:['abidinBibliographicContrast']},
  {year:'١٢٩٤هـ',range:[1877,1878],article:'makki-three-judges-and-salihiyya-register-691',label:'عمل محمد راغب المكي في محكمة الصالحية وفق قيد ٦٩١',refs:['damascusJudgesCircuits']},
  {year:'١٩٩٩م',range:[1999,1999],article:'damascus-court-number-building-and-date',label:'نشر دليل سجلات المحاكم العثمانية المحفوظة في دمشق',refs:['damascusCourtCatalogRecord','damascusCourtCatalogIremam']}
];
