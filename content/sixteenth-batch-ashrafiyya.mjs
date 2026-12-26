const hirschler = 'https://www.edit.fis.uni-hamburg.de/ws/files/15728114/Hirschler_Medieval_Damascus_2016.pdf';
const reading = 'التعليم والأديان والأوقاف';
const memory = 'السكان والهجرات والذاكرة';
const trade = 'الحرف والأسواق والتجارة';
const people = 'العائلات والأعلام';
const study = (id,title,era,axis,summary,places,paragraphs,extra={}) =>
  ({id,title,era,axis,summary,places,paragraphs,batch:16,...extra});

export const ashrafiyyaBookSources = {
  ashBooksKallasaPlan:['كونراد هيرشلر، موقع تربة الأشرفية في الكلّاسة',hirschler+'#page=31','ص ٢٠–٢٢ المطبوعة، الخريطة ١٫٢. تعيّن التربة بالحرف E، وتبيّن جوارها مع ضريح صلاح الدين والجامع الأموي.'],
  ashBooksReciters:['كونراد هيرشلر، وظيفة الإقراء في تربة الأشرفية',hirschler+'#page=34','ص ٢٢–٢٣، ومنها جدول ١٫١ في شيوخ إقراء القرآن بالتربة.'],
  ashBooksRoyalOrigins:['كونراد هيرشلر، أصول الخزانة الملكية ومصير كتبها',hirschler+'#page=42','ص ٣٠–٣٢. فرضية الخزانة الأصلية في القلعة، وانتقال كتب إلى دار الحديث والتربة، وحدود الحكم على طبيعة الوقف.'],
  ashBooksQadiCollection:['كونراد هيرشلر، مجموعة القاضي الفاضل والأشرف أحمد في الأشرفية',hirschler+'#page=44','ص ٣٣–٣٤. يتتبع الكتب العائلية والوقف في مقصورة القاضي الفاضل ودمجها في التربة.'],
  ashBooksJawaliqi:['كونراد هيرشلر، كتب الجواليقي بخطه في مجموعة الأشرف أحمد',hirschler+'#page=46','ص ٣٥–٣٦. يقارن وصف الناسخ في الفهرس بكتب ابن خلكان وصلات الأشرف أحمد بالجواليقي.'],
  ashBooksCatalogueFatih:['كونراد هيرشلر، صور فهرس الأشرفية Fatih 5433',hirschler+'#page=159','لوحات أوراق فهرس الأشرفية في النصف الثاني من الكتاب. النسخة الوحيدة المعروفة محفوظة ضمن مجموعة الفاتح في السليمانية.'],
  ashBooksCatalogueDate:['كونراد هيرشلر، تأريخ فهرس الأنصاري السليماني',hirschler+'#page=54','ص ٤٣–٤٤. يستدل بتاريخ حياة المفهرس وحدود أحدث المؤلفات على ترجيح سبعينيات القرن السابع الهجري.'],
  ashBooksCatalogueForm:['كونراد هيرشلر، هيئة السفينة وتصحيحات ناسخ فهرس الأشرفية',hirschler+'#page=73','ص ٦٢–٦٤. يصف اتجاه السطور وعددها واستعمال التعقيبة ومقابلة 246أ و253أ.'],
  ashBooksThreeTiers:['كونراد هيرشلر، مستويات ترتيب كتب الأشرفية',hirschler+'#page=76','ص ٦٥–٦٦. يقرأ علاقة الحرف الأول من العنوان بالموضوع وقياس النسخة.'],
  ashBooksThematicGroups:['كونراد هيرشلر، موضوعات فهرس الأشرفية الخمسة عشر',hirschler+'#page=83','ص ٧٢–٧٣، جدول ٢٫١. يعرض الموضوعات وتفاوت العدد في كل قسم، ويفحص فرضية الرفوف.'],
  ashBooksMajami:['كونراد هيرشلر، المجاميع تحت حرف الميم',hirschler+'#page=80','ص ٦٩ وما قبلها. يبحث سبب تقديم صيغة المجموع على عنوان أول نص فيه في قسم من الفهرس.'],
  ashBooksIncomplete:['كونراد هيرشلر، ذيل النسخ الناقصة في فهرس الأشرفية',hirschler+'#page=90','ص ٧٨–٧٩. يناقش موقع الذيل في الأوراق 266ب–270أ والإحالات القليلة عليه.'],
  ashBooksSpaceEstimate:['كونراد هيرشلر، تحويل عدد إدخالات الفهرس إلى تقدير للمجلدات',hirschler+'#page=101','ص ٨٩–٩٠. يميز بين المجلدات المقدرة ووحدات الحجم المعتاد في فرضية إعادة بناء الرفوف.'],
  ashBooksKallasaTrading:['كونراد هيرشلر، تداول الكتب في جوار تربة الأشرفية',hirschler+'#page=106','ص ٩٥. يتناول قيد الشراء بالكلّاسة، ومزاد الكتب أمام التربة، وقراءة كتاب بالأموي.'],
  ashBooksIdentifiers:['كونراد هيرشلر، مراجع قيود الشراء والسماع في مخطوطي الكلّاسة والأموي',hirschler+'#page=112','ص ١٠١، حواشي الفصل الثاني ١١٠–١١٤. تعيّن قيد الشراء والمقابلين المؤرخين في Laleli 3664.'],
  ashBooksIdentification:['كونراد هيرشلر، درجات مطابقة إدخالات الأشرفية بمخطوطات السليمانية',hirschler+'#page=58','ص ٤٧–٤٩. أمثلة التأريخ الصريح والربط القوي بالأعمال النادرة، ومخطوطات استبعدت من المطابقة.'],
  ashBooksIdentificationNotes:['كونراد هيرشلر، أرقام مخطوطات المطابقة في السليمانية',hirschler+'#page=70','ص ٥٩، حواشي الفصل الأول ١٠٣–١٠٨. منها Süleymaniye 1008 وFatih 5300/4 وFatih 4024.'],
  ashBooksDatabase:['جامعة سواس، قاعدة فهرس مكتبة الأشرفية','https://soas-repository.worktribe.com/output/347828','بطاقة مشروع فهرس للبحث في إدخالات الأشرفية، وتعيّن تربة الملك الأشرف موضع المكتبة الأيوبية في دمشق.'],
  ashBooksJumaniEdition:['مطبعة جامعة كامبريدج، فصل تحقيق فهرس الأشرفية','https://www.cambridge.org/core/books/abs/medieval-damascus-plurality-and-diversity-in-an-arabic-library/ashrafiya-catalogue-edition/54E4C0234A1EF0D2AD8D4A6FE2050AFC','بطاقة الفصل الخامس من التحقيق، وتفصله عن فصل ترجمة الإدخالات والتعرف على عناوينها.']
};

export const ashrafiyyaBookPlaces = [
  {id:'ashrafiyya-mausoleum-library-kallasa',title:'خزانة تربة الأشرفية في الكلّاسة',aliases:['مكتبة الأشرفية','تربة الأشرف موسى','مكتبة التربة الأشرفية','Ashrafiya Mausoleum Library'],description:'خزانة في تربة الملك الأشرف قرب ضريح صلاح الدين شمال الجامع الأموي. يمثّل موضعها في خريطة هيرشلر الحرف E.',refs:['ashBooksKallasaPlan','ashBooksDatabase']},
  {id:'qadi-fadil-oratory-library-kallasa',title:'مقصورة القاضي الفاضل وخزانة الأشرف أحمد',aliases:['مقصورة القاضي الفاضل','خزانة الأشرف أحمد','كتب ابن القاضي الفاضل','مصلى الكلاسة'],description:'موضع سابق على إنشاء التربة، تناقش الدراسة كيفية إدخال مصلاه وخزانته في عمارتها ومجموعتها.',refs:['ashBooksQadiCollection','ashBooksKallasaPlan']},
  {id:'kallasa-book-purchase-and-auction',title:'سوق الكتاب في الكلّاسة وجوار الأشرفية',aliases:['الكلّاسة','الكلاسة','مزاد الكتب','شراء كتاب بالكلّاسة'],description:'نطاق تاريخي شمال الجامع الأموي. يرد في قيد شراء وفي رواية بيع كتب على مقربة من التربة.',refs:['ashBooksKallasaTrading','ashBooksIdentifiers']},
  {id:'istanbul-suleymaniye-ashrafiyya-books',title:'مخطوطات الأشرفية في مكتبة السليمانية بإسطنبول',aliases:['السليمانية إسطنبول','فاتح 5433','Fatih 5433','Laleli 3664','Süleymaniye 1008'],description:'مؤسسة الحفظ الحالية للفهرس وأمثلة من الكتب التي قورنت به. البطاقات تفصل موضع النسخ أو القراءة التاريخية عن الحفظ.',refs:['ashBooksCatalogueFatih','ashBooksIdentification','ashBooksIdentifiers']}
];

export const ashrafiyyaBookFamilies = [
  {id:'ashraf-ahmad-qadi-fadil-books',title:'الأشرف أحمد ابن القاضي الفاضل وكتب العائلة',aliases:['الأشرف أحمد','أحمد بن القاضي الفاضل','القاضي الفاضل','al-Ashraf Aḥmad'],summary:'ملف صلة بين الأب والابن، يربط إرث مجموعة كتب بمقصورة الكلّاسة وتربة الأشرفية.',places:['qadi-fadil-oratory-library-kallasa','ashrafiyya-mausoleum-library-kallasa'],articles:['ashraf-ahmad-qadi-fadil-books-from-cairo'],claims:[
    ['صلة عائلية موثقة في المصادر التي جمعها البحث','يذكر هيرشلر الأشرف أحمد ابنًا للقاضي الفاضل ووارثًا لقسم من الكتب التي بقيت في ملك أبيه.',['ashBooksQadiCollection']],
    ['انتقال مجموعة مع ترجيح حدودها','ترد أخبار وقف كتب للأشرف أحمد في مقصورة أبيه، وتقترح الدراسة انضمام قسم منها إلى خزانة التربة عند توسعتها.',['ashBooksQadiCollection','ashBooksKallasaPlan']]
  ]}
];

export const ashrafiyyaBookStudies = [
  study('ashrafiyya-library-kallasa-mausoleum-and-reading','تربة الأشرفية وخزانة الكتب في الكلّاسة','medieval',reading,'تربط الدراسة موضع الخزانة بعمارة التربة ووظيفة الإقراء بجوار الجامع الأموي.',['ashrafiyya-mausoleum-library-kallasa','ummayad-mosque','old-city'],[
    ['تعيّن الخريطة ١٫٢ في دراسة هيرشلر تربة الملك الأشرف في الجزء الشمالي من الكلّاسة قرب ضريح صلاح الدين. ويضعها وصف الخزانة على عنوان الفهرس الذي صُنّف لكتب التربة.',['ashBooksKallasaPlan','ashBooksDatabase']],
    ['يفرد التحقيق جدولًا لشيوخ إقراء القرآن في التربة، ويورد أبا شامة وشيخًا من آل السلمي ضمنه. يضيف ذلك طبقة تعليم وقراءة إلى وصف التربة بوصفها مبنى للدفن.',['ashBooksReciters']],
    ['تثبت هذه الشواهد موضع مكتبة التربة. وتظل دار الحديث الأشرفية الجوّانية في العصرونية مؤسسة تُقرأ وظائفها وتجديداتها في سجلها المستقل.',['ashBooksKallasaPlan','ashrafiyyaJuwwaniyya']]
  ]),
  study('ashraf-royal-books-citadel-and-mausoleum','كتب الملك الأشرف بين القلعة والتربة','medieval',reading,'يتتبع البحث فرضية خروج الكتب من خزانة القلعة إلى دار الحديث وتربة الأشرف.',['ashrafiyya-mausoleum-library-kallasa','damascus-citadel','old-city'],[
    ['يربط هيرشلر بعض عناوين التربة بكتب تقرأ فيها إهداءات للأشرف ولحكّام دمشق السابقين. ويستعمل هذه القرينة لإعادة بناء مسار مجموعة كانت مرتبطة ببلاط القلعة قبل توزعها.',['ashBooksRoyalOrigins']],
    ['يقترح البحث أن قسمًا وصل إلى دار حديث الأشرف وقسمًا آخر إلى تربته في الكلّاسة. وتظهر التربة في الفهرس موضعًا للخزانة، فيما تبقى الصيغة القانونية التي نقلت إليها الكتب موضع تحقيق.',['ashBooksRoyalOrigins','ashBooksCatalogueDate']],
    ['يسجل الأطلس موقع القلعة والتربة بطبيعتيهما. وتُعد صلة مخطوط مفرد بالمجموعة الملكية أقوى إذا اقترنت بذكر الصانع والجهة التي أعدّه لها.',['ashBooksRoyalOrigins','ashBooksIdentification']]
  ]),
  study('ashraf-ahmad-qadi-fadil-books-from-cairo','كتب القاضي الفاضل والأشرف أحمد من القاهرة إلى الكلّاسة','medieval',people,'يفصل البحث ما وصفت المصادر بأنه وقف بالقاهرة عما ورثه الأشرف أحمد ودخل مسار الخزانة الدمشقية.',['qadi-fadil-oratory-library-kallasa','ashrafiyya-mausoleum-library-kallasa','old-city'],[
    ['جمع القاضي الفاضل كتبًا في مصر، ووقف مجموعة للمدرسة الفاضلية، وورث ابنه الأشرف أحمد قسمًا مما بقي في الملك الخاص. يجمع البحث أخبار العائلة بالقرائن الواردة في الفهرس.',['ashBooksQadiCollection']],
    ['تذكر الروايات مصادرة قسم من كتب الأشرف أحمد بالقاهرة، وإرجاع قسم إليه، ووقف جزء من كتبه في مقصورة أبيه بالكلّاسة. ويفسر هيرشلر دمج خزانة المقصورة عند إلحاق المصلى بتربة الملك الأشرف.',['ashBooksQadiCollection','ashBooksKallasaPlan']],
    ['تتعلق الرواية بانتقال مجموعة عبر مراحل مختلفة. وتعيين مخطوط بعينه انتقل من القصر الفاطمي إلى التربة يحتاج إلى قيد ملك أو وقف يبين هذه الحلقة.',['ashBooksQadiCollection','ashBooksIdentification']]
  ],{families:['ashraf-ahmad-qadi-fadil-books']}),
  study('ashrafiyya-jawaliqi-autographs-and-collectors','كتب الجواليقي بخطه بين الأشرف أحمد وابن خلكان','medieval',reading,'يقرأ البحث وصف يد الناسخ في الفهرس إلى جانب قرائن اقتناء الكتب المرغوبة في دمشق.',['qadi-fadil-oratory-library-kallasa','ashrafiyya-mausoleum-library-kallasa','damascus'],[
    ['يلفت هيرشلر إلى تعدد الكتب التي صرّح الفهرس بأنها بخط الجواليقي. تحوّل عبارة «بخط» ذكر الاسم من مجرد نسبة تأليف إلى قرينة عن نسخة في الخزانة.',['ashBooksJawaliqi']],
    ['يعرض البحث مثال ابن خلكان الذي احتفظ في مكتبته بعشرة أعمال بخط الجواليقي. ويشير إلى أخذ الأشرف أحمد العلم عن الجواليقي في بغداد عند تفسير حضور هذه النسخ في المكتبة.',['ashBooksJawaliqi']],
    ['يثبت الفهرس صفة الخط كما قرأها محرره لكل إدخال. ويبقى طريق اقتناء كل نسخة وتعيين مالكها السابق محتاجًا إلى تملك أو شراء يتصل بالورقة ذاتها.',['ashBooksJawaliqi','ashBooksQadiCollection']]
  ]),
  study('ashrafiyya-catalogue-fatih-5433-dating','فهرس الأشرفية Fatih 5433 وتأريخه إلى سبعينيات القرن السابع','medieval',reading,'يضع البحث تاريخ إنشاء المكتبة وتاريخ كتابة الفهرس ورقم حفظه في ثلاث خانات مستقلة.',['ashrafiyya-mausoleum-library-kallasa','istanbul-suleymaniye-ashrafiyya-books'],[
    ['يصور التحقيق أوراق الفهرس ضمن الحفظ Fatih 5433 في السليمانية. وترد في أوائل أوراقه الإشارة إلى خزانة تربة الملك الأشرف، بما يثبت محل الكتب التي عدّها الفهرس.',['ashBooksCatalogueFatih','ashBooksCatalogueForm']],
    ['يرجح هيرشلر أن الأنصاري وضع الفهرس في سبعينيات القرن السابع الهجري، بعد تأسيس التربة بثلاثة أو أربعة عقود. يستند الترجيح إلى فترة عمله والقرائن المستخرجة من تواريخ المؤلفين والعناوين.',['ashBooksCatalogueDate']],
    ['يدل مدى التأريخ على مرحلة وصف المجموعة. يسجل الأرشيف تاريخ افتتاح التربة في سياقها العمراني ويحفظ رقم المخطوط الحالي للرجوع إلى صورة الفهرس.',['ashBooksKallasaPlan','ashBooksCatalogueFatih','ashBooksCatalogueDate']]
  ]),
  study('ashrafiyya-catalogue-safina-folio-246a-253a','شكل السفينة وتصحيح ناسخ الأشرفية في الورقتين 246أ و253أ','medieval',reading,'تقارن الدراسة موضعين من الفهرس يضمّان مادة متقاربة وتصحيحًا يضيء طريقة تحريره.',['ashrafiyya-mausoleum-library-kallasa','istanbul-suleymaniye-ashrafiyya-books'],[
    ['يأتي المخطوط في هيئة سفينة، ويلاحظ هيرشلر تفاوت عدد أسطر الصفحة واستعمال التعقيبة في أوراق متفرقة. تتفق هذه السمات مع استعمال الدفتر أداة جرد وعمل.',['ashBooksCatalogueForm','ashBooksCatalogueFatih']],
    ['تقابل الدراسة بين 246أ، حيث شُطبت مادة دُوّنت في الصفحة الأولى، و253أ حيث أعيد إدراج القسم. وتبين الفروق في فصل السطور وطولها أن الناسخ أعاد ترتيب الصفحة عند نسخ القائمة.',['ashBooksCatalogueForm']],
    ['يمكن مراجعة التصحيح في لوحتي الورقتين وفق الأرقام التي يوردها التحقيق، مع الاحتفاظ بمصدر الصورة وموضع حفظ الأصل في السليمانية.',['ashBooksCatalogueForm','ashBooksCatalogueFatih']]
  ]),
  study('ashrafiyya-title-size-and-fifteen-subjects','الحرف والحجم والموضوع في ترتيب فهرس الأشرفية','medieval',reading,'يتتبع البحث طريقة الوصول إلى عنوان بحسب حروفه وقياسه والقسم الذي أدرج فيه.',['ashrafiyya-mausoleum-library-kallasa','istanbul-suleymaniye-ashrafiyya-books'],[
    ['يصف المحقق ثلاثة مستويات لتنظيم الفهرس هي الحرف الأول من العنوان والقياس والموضوع. ويظهر التمييز بين كتب صغيرة وأخرى معتادة المقاس في الحروف التي تضم عناوين كثيرة.',['ashBooksThreeTiers','ashBooksThematicGroups']],
    ['يعرض جدول التحقيق خمسة عشر قسمًا موضوعيًا. وأعداد الكتب المسجلة متفاوتة من قسم إلى آخر، بينما يورد الفهرس عددًا محدودًا من الإشارات المكانية الصريحة إلى رف.',['ashBooksThematicGroups']],
    ['يحفظ دليل القراءة رقم القسم بصفته أداة لتصنيف الموضوع. ويتطلب تحويل هذا الرقم إلى موضع خزانة أو رف شاهدًا مكانيًا زائدًا على ترتيب العناوين.',['ashBooksThematicGroups','ashBooksThreeTiers']]
  ]),
  study('ashrafiyya-majami-alphabetical-mim','المجاميع تحت الميم في فهرس الأشرفية','medieval',reading,'يدرس البحث تنظيم المجلد الذي يحتوي عدة نصوص عندما يصعب رده إلى عنوان أو موضوع واحد.',['ashrafiyya-mausoleum-library-kallasa','istanbul-suleymaniye-ashrafiyya-books'],[
    ['يجمع المفهرس عددًا من المجلدات المركبة تحت الميم باسم المجاميع. وفي هذا القسم يقدّم صفة المجموع على ترتيب كل واحد من النصوص بحسب عنوانه.',['ashBooksMajami']],
    ['يحوي أكبر مجموع في القسم ستة عشر نصًا في قراءة الدراسة. ويضع الفهرس هذه المجاميع في بعض أقسام التصنيف دون أن يجتمع كل ما يضمه المجلد على موضوع واحد.',['ashBooksMajami','ashBooksThematicGroups']],
    ['يحفظ سجل المطابقة رقم المجلد ورقم النص داخله كلًا في موضعه. وهذا يتيح وصل إدخال واحد بأكثر من نص عند العثور على مجموع حفظ مواد متفرقة.',['ashBooksMajami','ashBooksIdentification']]
  ]),
  study('ashrafiyya-incomplete-books-seven-day-prayers','ذيل الناقص من كتب الأشرفية والنسخة الرابعة من الأدعية','medieval',reading,'يعرض البحث كيف تكشف صفة النقص عن تكرار نسخ الكتاب في أكثر من قسم من الفهرس.',['ashrafiyya-mausoleum-library-kallasa','istanbul-suleymaniye-ashrafiyya-books'],[
    ['يجمع ذيل الفهرس نسخًا ناقصة في الأوراق 266ب–270أ. يميز الأنصاري فيها بين الأحجام والموضوعات، بينما تبقى الحروف أقل تأثيرًا في طريقة ترتيب هذا الذيل.',['ashBooksIncomplete']],
    ['في مثال أوراد الأيام السبعة يصف إحدى النسخ بأنها الرابعة وينبّه إلى نقص آخرها، بعد ورود نسخ أخرى في أقسام الفهرس. تسند العبارة عدد النسخ وحالة النسخة المخصوصة.',['ashBooksIncomplete']],
    ['تساعد قرينة النقص في التفريق بين النسخ ذات العنوان الواحد. وتحتاج مطابقة نسخة محفوظة اليوم إلى فحص الخاتمة أو رقم الجزء وحالة الورق.',['ashBooksIncomplete','ashBooksIdentification']]
  ]),
  study('ashrafiyya-counting-titles-books-and-volume-estimates','من عناوين الفهرس إلى تقدير مجلدات الأشرفية','medieval',reading,'يبين البحث كيف غيّر تعدد المجلدات والمجاميع تقدير عدد الكتب ومساحة الرفوف.',['ashrafiyya-mausoleum-library-kallasa','istanbul-suleymaniye-ashrafiyya-books'],[
    ['تختلف وحدة الإدخال في فهرس الأشرفية عن وحدة المجلد: فقد يشتمل مجلد على نصوص عدة، وقد يتوزع عمل واحد على أكثر من مجلد. ويراعي التحقيق هذه الفروق قبل تقدير عدد ما شغل الرفوف.',['ashBooksSpaceEstimate','ashBooksMajami']],
    ['يقترح هيرشلر تقديرًا يقارب ٢٧٠٠ مجلد على أساس نموذج حسابي، ويستعمل حجم الكتب الصغيرة عند تحويل العدد إلى وحدات مكافئة لمقاس مألوف. تختلف وظيفة الرقمين في إعادة بناء الرفوف.',['ashBooksSpaceEstimate']],
    ['يسجل الأرشيف قيمة ٢٧٠٠ بوصفها تقديرًا بحثيًا. ويتيح أصل الفهرس فحص عدد نسخ عنوان مخصوص بالرجوع إلى ما فصّله المفهرس.',['ashBooksSpaceEstimate','ashBooksCatalogueFatih']]
  ]),
  study('kallasa-purchase-besir-aga-194-1','قيد شراء في الكلّاسة في المخطوط Beşir Ağa 194/1','medieval',trade,'يقرأ البحث اسم الحي في قيد الشراء ويحفظ للمجلد تاريخ إنتاجه ورقم حفظه.',['kallasa-book-purchase-and-auction','istanbul-suleymaniye-ashrafiyya-books','old-city'],[
    ['ينقل هيرشلر خبر شراء مخطوط في الكلّاسة، ويعين مصدر المثال في السليمانية ضمن مجموعة بشير آغا Eyüp بالرقم 194/1. يعطي القيد شاهدًا على عملية شراء في جوار الجامع.',['ashBooksKallasaTrading','ashBooksIdentifiers']],
    ['يورد البحث سنة ٦١٩هـ للمخطوط المنتج ويذكر شراءه في الحي. يقيّد الأرشيف هذا التاريخ في وصف المخطوط، ويحتفظ باسم الكلّاسة في بيان معاملة الشراء.',['ashBooksKallasaTrading','ashBooksIdentifiers']],
    ['تساعد الحاشية في الرجوع إلى الأوراق 1أ–28ب من الجزء المشار إليه. ويبقى العنوان الذي شمله الشراء وهوية المشتري محل فحص مباشر للقيد قبل نسبته إلى شخص معيّن.',['ashBooksIdentifiers']]
  ]),
  study('kallasa-ashrafiyya-book-auction-699','بيع كتب بالمزاد قبالة التربة الأشرفية سنة ٦٩٩هـ','medieval',trade,'يقرأ البحث الكلّاسة موضعًا لتداول الكتب قرب المؤسسة التي تحفظها وتتيح قراءتها.',['kallasa-book-purchase-and-auction','ashrafiyya-mausoleum-library-kallasa','old-city'],[
    ['ينقل هيرشلر عن ذيل اليونيني خبر بيع كتب عالم متوفّى بالمزاد أمام تربة الأشرف خلال اضطراب دمشق سنة ٦٩٩هـ. تتعلق الرواية بقرار ورثة في ظروف ضيق مالي.',['ashBooksKallasaTrading','ashBooksIdentifiers']],
    ['تظهر في الجوار نفسه قرينة شراء في مخطوط آخر. يدل تلاقي الشاهدين مكانيًا على أهمية الحي في التداول، مع اختلاف طبيعة الوثيقتين والأطراف التي تتناولهما.',['ashBooksKallasaTrading','ashBooksIdentifiers']],
    ['يؤرخ الأرشيف المزاد في دليل التداول، ويترك إثبات انتقال كتب بعينها منه إلى خزانة التربة لقيد بيع أو امتلاك تالٍ.',['ashBooksKallasaTrading']]
  ]),
  study('mudarat-al-nas-laleli-3664-umayyad-hearings','مداراة الناس في Laleli 3664 بين الأشرفية والجامع الأموي','medieval',reading,'تربط الدراسة قيدَي السماع بموضع القراءة، وتحفظ رقم المجموعة التي تضم النسخة اليوم.',['ashrafiyya-mausoleum-library-kallasa','ummayad-mosque','istanbul-suleymaniye-ashrafiyya-books'],[
    ['يتابع هيرشلر نسخة «مداراة الناس» لابن أبي الدنيا ضمن Laleli 3664 في السليمانية، الأوراق 110أ–121ب. ويذكر صلتها بكتب الأشرفية وقراءتها في الجامع الأموي.',['ashBooksKallasaTrading','ashBooksIdentifiers']],
    ['يعيّن التحقيق موضعَي سماع في 121أ لسنة ٦٣٤هـ و120ب لسنة ٦٦٧هـ. يدل كل تاريخ على حدث في حياة المخطوط، ويفيد قيد المكان في تتبع القراءة خارج جدران الخزانة.',['ashBooksIdentifiers','ashBooksKallasaTrading']],
    ['تسجل المكتبة السليمانية موضع الحفظ الحالي. ويظهر الجامع الأموي في الدليل بصفته موضع القراءة، وتظهر الأشرفية بصفة الخزانة التي ارتبطت بها النسخة.',['ashBooksIdentifiers','ashBooksKallasaTrading']]
  ]),
  study('qaylawi-suleymaniye-1008-royal-copy-609','نسخة الحسن القيلوي لخزانة الأشرف في Süleymaniye 1008','medieval',reading,'يدرس البحث قوة التصريح بخدمة الخزانة الملكية في مطابقة النسخة بإدخال الأشرفية رقم ٦٩٨.',['ashrafiyya-mausoleum-library-kallasa','damascus-citadel','istanbul-suleymaniye-ashrafiyya-books'],[
    ['يقرأ هيرشلر في الورقة 1أ من Süleymaniye 1008 أن الحسن القيلوي صنع النسخة لخزانة الملك الأشرف سنة ٦٠٩هـ. ويحيل إلى الإدخال ٦٩٨ في ترجمة فهرس الأشرفية.',['ashBooksIdentification','ashBooksIdentificationNotes']],
    ['يصرّح القيد بالخزانة الملكية. ويرجح التحقيق انتقال الكتاب المذكور في هذا القيد مع الكتب الملكية إلى التربة وفق التطابق بين العنوان ووصف النسخة.',['ashBooksIdentification','ashBooksRoyalOrigins']],
    ['يحفظ الأرشيف نص الإحالة إلى رقم القيد وموضع الحفظ. وتبقى خطوة الانتقال إلى التربة مفهومة من إعادة بناء مجموعة الكتب الملكية ومقارنة الفهرس بالنسخة.',['ashBooksIdentification','ashBooksIdentificationNotes']]
  ]),
  study('fatih-5300-4-ashrafiyya-word-puzzles-and-five-entries','عمل في الألغاز في Fatih 5300/4 وشواهد ضمّ الرسائل','medieval',reading,'يوضح البحث كيف يستعمل عنوان نادر وإهداء متطابق ومجموعة نصوص لمقارنة قيد فهرسي بنسخة موجودة.',['ashrafiyya-mausoleum-library-kallasa','istanbul-suleymaniye-ashrafiyya-books'],[
    ['يقابل التحقيق عملًا نادرًا في ألغاز الألفاظ أُعد للأشرف بإدخال رقم ١١١٥. ويعين المخطوط Fatih 5300/4 في الأوراق 89أ–118ب.',['ashBooksIdentification','ashBooksIdentificationNotes']],
    ['ترتفع درجة المطابقة في قراءة هيرشلر لأن المجلد نفسه يضم نصوصًا تطابق خمسة إدخالات على الأقل من فهرس الأشرفية. وتتضافر صيغة العنوان والإهداء ومجموعة الفاتح في تحديد النسخة.',['ashBooksIdentification']],
    ['يرجح التحقيق أن النصوص دخلت في مجموع بعد تداول أجزائها منفردة. ويبقى مكان التجليد، في دمشق أو إسطنبول، غير معيّن في الأدلة التي ناقشتها الدراسة.',['ashBooksIdentification','ashBooksMajami']]
  ]),
  study('ashrafiyya-manuscripts-143-identifications-and-rejected-matches','مطابقة ١٤٣ مخطوطًا من الأشرفية وحدودها','medieval',memory,'يقارن البحث بين النسخة القابلة للتعرف ومخطوط قديم يحمل عنوانًا واسع التداول.',['ashrafiyya-mausoleum-library-kallasa','istanbul-suleymaniye-ashrafiyya-books'],[
    ['أمكن لهيرشلر تعيين ١٤٣ مخطوطًا في السليمانية بقرائن متفاوتة تربطها بخزانة الأشرفية. ويعامل العدد على أنه حد أدنى لتعيين الأعمال في حدود الفهرس والنسخ المتاحة له.',['ashBooksIdentification']],
    ['يعرض التحقيق نسخة مؤرخة ومتداولة في دمشق من عنوان واسع النسخ، ويعلّق مطابقتها لأن القرائن يمكن أن تنطبق على نسخ أخرى. ويورد أيضًا Fatih 4024 مثالًا لعنوان أخفته تسمية عامة في الفهرس الحديث.',['ashBooksIdentification','ashBooksIdentificationNotes']],
    ['يُسجل عنوان الدراسة ورقم الحفظ كما وردا عند تعيين نسخة. وتبقى أرقام الاكتشافات البحثية مختلفة في معناها عن عدد ما شُحن تاريخيًا من دمشق أو عدد كتب الخزانة الأصلية.',['ashBooksIdentification','ashBooksCatalogueDate']]
  ])
];
