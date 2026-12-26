export const provincialPressSources = {
  damascusProvincialPeriodicals:['مركز دراسات الشرق الحديث، جرد الدوريات العربية في القرن التاسع عشر','https://archiv.zmo.de/jaraid/HTML/tabddchr.html','مدخلا «سورية» و«دمشق» في جرد الصحف الرسمية، ويتضمنان تاريخ النشر واللغة ومواضع حفظ بعض الأعداد.'],
  rashidPashaTelegraph1866:['سنان تشاكر، ولاية محمد رشيد باشا وخط البرق إلى شمال دمشق','https://dergipark.org.tr/tr/download/article-file/2102394#page=6','ص ٢١٩–٢٢٠ في المقال. دراسة تنقل إحالات وثائقية عن قرار خط دمشق وحماة وحمص وحلب سنة ١٨٦٦.'],
  rashidPashaOfficialPress:['سنان تشاكر، الصحافة ونشر أخبار ولاية سورية','https://dergipark.org.tr/tr/download/article-file/2102394#page=17','ص ٢٣٠ من المقال. ظروف الطباعة الرسمية واستخدام التركية والعربية قبل ولاية رشيد باشا وفي سنواتها.'],
  syriaOttomanPressTdV:['موسوعة وقف الديانة التركي، الصحافة في مادة سورية','https://islamansiklopedisi.org.tr/suriye','فقرة الطباعة والصحافة، تأريخ ظهور صحيفة الولاية سنة ١٨٦٥ وصحيفة دمشق سنة ١٨٧٨.']
};

export const provincialPressStudies = [
  {id:'suriya-and-dimashq-official-gazettes',title:'صحيفتا «سورية» و«دمشق» في جرد مطبوعات الولاية',era:'ottoman',axis:'الحكم والإدارة والسياسة',summary:'تحدد الدراسة تاريخ كل صحيفة ولغتيها وطرق الرجوع إلى أعدادها من فهارس متفرقة.',places:['damascus-vilayet-press','syria-vilayet-seat-damascus','damascus'],batch:7,paragraphs:[
    ['يؤرخ جرد الدوريات «سورية» في دمشق بيوم ١٩ تشرين الثاني ١٨٦٥، ويصفها بصفتها صحيفة رسمية بالعربية والتركية العثمانية. وتضع موسوعة وقف الديانة بداية جريدة الولاية في السنة نفسها.', ['damascusProvincialPeriodicals','syriaOttomanPressTdV']],
    ['يفرد الجرد مدخلًا آخر لصحيفة «دمشق» سنة ١٨٧٨، ويذكر استئناف النشر في ٩ آب ١٨٧٩ وفق البيانات التي جمعها. ويحفظ وصف التركية والعربية أيضًا في بطاقة الصحيفة الثانية.', ['damascusProvincialPeriodicals','syriaOttomanPressTdV']],
    ['يشير الجرد إلى سلاسل محفوظة من «سورية» في مكتبات متعددة، منها أعداد تعود إلى ١٨٩٩–١٩٠٢ في مجموعة حقي طارق أوس. يعتمد الأرشيف عنوان الصحيفة وتاريخ العدد والمكتبة أو رقم الصورة قبل إحالة خبر إداري إلى الصحيفة.', ['damascusProvincialPeriodicals','rashidPashaOfficialPress']]
  ]},
  {id:'damascus-north-telegraph-order-1866',title:'قرار وصل دمشق بشبكة البرق إلى حمص وحماة وحلب سنة ١٨٦٦',era:'ottoman',axis:'النقل والخدمات والصحة',summary:'تتتبع الدراسة قرار الطريق البرقي الشمالي وصلته بتنظيم الاتصالات في سنوات ولاية رشيد باشا.',places:['damascus','syria-vilayet-seat-damascus','hama-ottoman-sanjak','homs-ottoman-qada'],batch:7,paragraphs:[
    ['يضع سنان تشاكر وصل دمشق بحمص وحماة وحلب بين أوائل أعمال الاتصالات التي طرحت بعد تولية رشيد باشا. ويحيل إلى وثيقة مجلس الوالا MVL 1062/55 المؤرخة في ٢٨ كانون الأول ١٨٦٦.', ['rashidPashaTelegraph1866']],
    ['يربط المقال مشروع البرق باستحداث إدارة ولائية تحتاج إلى تبادل المراسلات بسرعة. تسجل الدراسة المدن التي وردت في وصف الطريق، وتبقى مواقع الأسلاك والمحطات وتواريخ تشغيل كل قسم رهينة جرد خاص.', ['rashidPashaTelegraph1866']],
    ['يتيح عمود التلغراف في المرجة مقابلة هذا المسار الشمالي بمشروع لاحق اتجه من دمشق إلى مكة، كما تصفه بطاقة آرك نت. وتحفظ لكل من القرار والنصب بطاقته وزمنه وصلته بشبكة الاتصالات.', ['rashidPashaTelegraph1866','marjehTelegraphMonument']]
  ]}
];

export const provincialPressEvents = [
  {year:'١٨٦٥م',label:'أول إصدار لجريدة «سورية» الرسمية بحسب جرد الدوريات',range:[1865,1865],refs:['damascusProvincialPeriodicals','syriaOttomanPressTdV'],article:'suriya-and-dimashq-official-gazettes'},
  {year:'١٨٦٦م',label:'وثيقة قرار عن ربط دمشق وحمص وحماة وحلب بالتلغراف',range:[1866,1866],refs:['rashidPashaTelegraph1866'],article:'damascus-north-telegraph-order-1866'}
];
