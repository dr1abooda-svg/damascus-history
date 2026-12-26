const trainAlbum='https://gallica.bnf.fr/ark:/12148/btv1b8442890z';
const railReport1898='https://upload.wikimedia.org/wikipedia/commons/3/38/Engineering_News-Record_and_American_Railway_Journal_1898-04-07-_Vol_39_Iss_14_%28IA_sim_enr_1898-04-07_39_14%29.pdf#page=14';
const trainGazetteer='https://tile.loc.gov/storage-services/service/gdc/gdclccn/a2/20/00/91/8/a22000918/a22000918.pdf';

export const westernRailSources = {
  beirutDamascusRoad1863:['أرشيف جامعة أكسفورد، دراسة التحول في الريف السوري وطريق العربات','https://ora.ox.ac.uk/objects/uuid%3Ae165731b-0805-428e-91a4-f1df7180e312/files/dth83kz64d#page=191','يصف بدء رصف الطريق عام ١٨٥٩ واكتماله في ١٨٦٣، وأثره في حركة التجارة بين الداخل والساحل.'],
  shihabiDamascusCoachStation:['قتيبة الشهابي، محطة العجلات في معجم دمشق التاريخي','https://ablibrary.net/book_content/b/10025/161','ج ٢، ص ١٦١. يميز محطة عربات الخيل قرب جسر فيكتوريا عن محطات السكة.'],
  bonfilsRailAlbum:['أدريان بونفيس، ألبوم أعمال خط بيروت ودمشق في غاليكا',trainAlbum,'مجموعة صور لأعمال شركة باتينيول. تُقرأ عناوين اللوحات مع صورة كل موقع.'],
  bonfilsLastRailGallica:['غاليكا، وضع آخر قضيب في دمشق في ٢٥ حزيران ١٨٩٥',trainAlbum+'/f42.item','لوحة مصوّرة من ألبوم خط بيروت ودمشق. التاريخ مكتوب في هامش الصورة.'],
  bonfilsLastRailCommons:['ويكيميديا كومنز، نسخة في الملك العام من لوحة آخر قضيب في دمشق','https://commons.wikimedia.org/wiki/Special:Redirect/page/23308080','نسخة رقمية من أصل غاليكا؛ بطاقة بونفيس وتاريخ الصورة وبيان الملك العام.'],
  bonfilsBaradaTunnel:['ويكيميديا كومنز، نفق سوق وادي بردى في ألبوم بونفيس','https://commons.wikimedia.org/wiki/Special:Redirect/page/23307748','نسخة في الملك العام من لوحة غاليكا، يحمل هامشها عنوان نفق سوق وادي بردى.'],
  bonfilsStudioRailCommission:['دراسة استديو بونفيس، توثيق بناء سكة بيروت ودمشق','https://journals.openedition.org/bcrfj/pdf/7008#page=9','ص ٩، تشير إلى عمل أدريان بونفيس في توثيق إنشاء السكة لشركة باتينيول ضمن نشاط الاستديو.'],
  railwayAbt1898:['إنجنيرنغ نيوز، السكة المسننة والقاطرة على خط بيروت ودمشق سنة ١٨٩٨',railReport1898,'عدد ٧ نيسان ١٨٩٨. وصف الانحدار ورسم القاطرة والسكة المسنّنة وتأريخ أعمال الخط.'],
  arabWorldRailExhibit:['معهد العالم العربي، دليل صور مرفأ بيروت وخط دمشق','https://www.imarabe.org/sites/default/files/2025-06/photographing-lebanon-s-heritage-visitor-s-guide.pdf#page=15','ص ١٥ من الملف، الوصول إلى المرفأ ونقل صلة رياق وإطلاق خدمة الخط في ٣ آب ١٨٩٥.'],
  alternativeRailAugust1895:['أرامكو وورلد، تأريخ خط بيروت ودمشق وتقنياته','https://www.aramcoworld.com/en/articles/2021/rust-and-dreams-on-the-beirut-damascus-railroad','تضع المقالة التدشين في ٤ آب ١٨٩٥ وتعرض ذاكرة العاملين وتقنية السكة المسننة.'],
  rayakGaugeAndJunction:['يارا رزق، محطة رياق في التراث الحديدي اللبناني','https://www.researchgate.net/publication/364658103_The_Lebanese_railway_heritage_the_case_of_the_Rayak_station','مداخل القطاع العام والشكلان ١ و٥. يناقش اختلاف عرض السكتين وتوزيع المسارات في محطة الاتصال.'],
  beirutRailFinanceHistory:['الأرشيف التاريخي لبنك بي إن بي باريبا، تمويل سكة بيروت ودمشق','https://histoire.bnpparibas/financer-le-chemin-de-fer-de-beyrouth-damas/','يذكر امتداد الخط إلى دمشق عبر رياق بطول ١٤٧ كم وتمويل الشركة وتغير اتصالاتها. مصدر تاريخي تحليلي.'],
  railwayGazetteerNetworks:['الدليل البريطاني لسورية وفلسطين، جدول السكك الإقليمية',trainGazetteer+'#page=85','ص ٦٩ المطبوعة. يفرق بين خط بيروت–المزيريب وخط رياق–حلب وخط دمشق–معان وطريقة جمع أطوالها.'],
  railwayConsularInventory:['الأرشيف الدبلوماسي الفرنسي، فهرس قنصلية بيروت وسجلات شركة السكك','https://archivesdiplomatiques.diplomatie.gouv.fr/media/ca652a03-7029-4a37-8ecd-adc8a411ab68.pdf#page=25','صفحة فهرس ملفات بيروت وخط بيروت–دمشق–حماة. يُستخدم لتعيين وجود مجموعة وثائق لا لاقتباس العقود.'],
  trainPicnicFolklore:['الهيئة العامة السورية للكتاب، سيران القطار في مجلة التراث الشعبي','https://syrbook.gov.sy/wp-content/uploads/2024/11/%D9%85%D8%AC%D9%84%D8%A9-%D8%A7%D9%84%D8%AA%D8%B1%D8%A7%D8%AB-%D8%A7%D9%84%D8%B4%D8%B9%D8%A8%D9%8A-%D8%A7%D9%84%D8%B9%D8%AF%D8%AF-33-1-converted.pdf#page=36','العدد ٣٣ لسنة ٢٠٢٤، صورة ٣٦. يستعيد مسار نزهات القطار ومتاع العائلات وشراء طعام الطريق.'],
  trainPicnicInterview:['صالح العويتي، رحلة القطار البخاري في صحيفة الثورة السورية','https://thawra.sy/local/%D8%B1%D8%AD%D9%84%D8%A9-%D8%A7%D9%84%D9%82%D8%B7%D8%A7%D8%B1-%D8%A7%D9%84%D8%A8%D8%AE%D8%A7%D8%B1%D9%8A/','نقل عن الباحث عدنان كبرا وذكريات محلية عن المصايف ومسار الربوة ودمر والهامة والقرى.']
};

export const westernRailPlaces = [
  {id:'damascus-wheel-coach-terminal',title:'محطة العجلات عند جسر فيكتوريا',aliases:['محطة الديليجانس','محطة العربات','جسر فيكتوريا','Damascus coach terminal'],description:'موضع محطة عربات الخيل على طريق بيروت في معجم دمشق التاريخي، بتعيين وصفي قرب الجسر.',refs:['shihabiDamascusCoachStation','beirutDamascusRoad1863']},
  {id:'beirut-damascus-road-corridor',title:'طريق العربات بين بيروت ودمشق',aliases:['طريق الشوسة','طريق العجلات','Route de Beyrouth à Damas'],description:'ممر إقليمي للطريق المعبد في القرن التاسع عشر سبق إنشاء خط السكة. يعرض هنا بوصفه مسارًا نصيًا.',refs:['beirutDamascusRoad1863','shihabiDamascusCoachStation','railwayAbt1898']},
  {id:'rayak-railway-junction',title:'محطة رياق واتصال السكك',aliases:['رياق','Riyaq','Rayak Railway Station'],description:'محطة في البقاع وصل عندها خط بيروت ودمشق بمجموعة سكك نحو حمص وحماة وحلب وفق دليل الخطوط ودراسة المحطة.',refs:['rayakGaugeAndJunction','railwayGazetteerNetworks']},
  {id:'suq-wadi-barada-rail-tunnel',title:'نفق سكة سوق وادي بردى',aliases:['نفق سوق بردى','Tunnel de Souk-Ouadi-Barada'],description:'نفق تاريخي مسمّى في صورة من ألبوم بونفيس. تُعرض هويته المصوّرة في الدليل، ويظل ضبط بوابته في الخريطة قيد التحقيق.',refs:['bonfilsBaradaTunnel','annual1317RailBeirut']},
  {id:'sarghaya-rail-picnic-terminus',title:'سرغايا في ذاكرة قطار النزهة',aliases:['سرغايا','Sarghaya','سيربان القطار'],description:'طرف الرحلة في الروايات المنشورة عن نزهات القطار باتجاه الزبداني ومصايف وادي بردى.',refs:['trainPicnicFolklore','trainPicnicInterview']}
];

export const westernRailPhotos = [
  {file:'rail-last-rail-damascus-1895.jpg',width:572,height:459,alt:'عمّال يتجمعون على سكة بمحاذاة أشجار في صورة مؤرّخة في ٢٥ حزيران ١٨٩٥',caption:'وضع آخر قضيب في دمشق، ٢٥ حزيران ١٨٩٥ بحسب شرح اللوحة.',ref:'bonfilsLastRailCommons',study:'damascus-last-rail-bonfils-june-1895'},
  {file:'rail-wadi-barada-tunnel-1895.jpg',width:567,height:444,alt:'فتحة نفق حجري عند أسفل منحدر صخري يقترب منه مسار السكة',caption:'نفق سوق وادي بردى في ألبوم أعمال سكة بيروت ودمشق.',ref:'bonfilsBaradaTunnel',study:'bonfils-suq-wadi-barada-tunnel-album'}
];

const study=(id,title,era,axis,summary,places,paragraphs)=>
  ({id,title,era,axis,summary,places,paragraphs,batch:9});

export const westernRailStudies = [
  study('beirut-damascus-surfaced-road-1859-1863','رصف طريق العربات بين بيروت ودمشق','ottoman','النقل والخدمات والصحة','تعود الدراسة إلى تاريخ الأعمال في الطريق المعبد قبل تشغيل القطار وإلى أثره في تبدل حركة السلع.',['beirut-damascus-road-corridor','damascus','beirut-damascus-rail-terminus'],[
    ['تضع دراسة الريف السوري بدء أعمال رصف الطريق سنة ١٨٥٩ واكتمالها في ١٨٦٣. وتربط العمل بشركة الطريق العثمانية التي كان مقر إدارتها في باريس.', ['beirutDamascusRoad1863']],
    ['يصف البحث اتصال طرق النقل بتزايد التبادل بين الداخل السوري والأسواق الساحلية. ويضع خبر الطريق في سياق تغيير مسارات الواردات والصادرات قبل ظهور سكة بيروت ودمشق.', ['beirutDamascusRoad1863','beirutRailFinanceHistory']],
    ['تعود بعض الروايات الهندسية إلى تأسيس الشركة عام ١٨٥٨، بينما يسجل البحث بدء أعمال الرصف في العام التالي. يقابل الأرشيف تاريخ الشركة بتاريخ تنفيذ الطريق وموقع محطة العربات الدمشقية قرب جسر فيكتوريا.', ['railwayAbt1898','beirutDamascusRoad1863','shihabiDamascusCoachStation']]
  ]),
  study('victoria-bridge-damascus-coach-terminal','محطة العجلات قرب جسر فيكتوريا','ottoman','الأحياء والعمران','تتعقب الدراسة موضع وصول عربات الخيل إلى المدينة وتغير ملكية موقعها في معجم الشهابي.',['damascus-wheel-coach-terminal','beirut-damascus-road-corridor','hejaz-central-station'],[
    ['يضع الشهابي محطة العجلات قرب جسر فيكتوريا ويستدل عليها بمعالم أحدث أنشئت في الموضع. ويسمي وسيلة نقل الركاب بعربات الخيل «الديليجانس»، ويصلها بطريق بيروت المعبد.', ['shihabiDamascusCoachStation','beirutDamascusRoad1863']],
    ['يذكر المعجم انتقال أرض المحطة وممتلكاتها إلى الحكومة العثمانية ثم ارتباطها بالخط الحديدي الحجازي. تُسجل هذه القراءة شاهدًا لاحقًا على تغير وظيفة المكان وممتلكاته.', ['shihabiDamascusCoachStation']],
    ['تحدد بطاقة محطة الحجاز المبنى الحديث في القنوات، بينما يرشد وصف محطة العجلات إلى موضع آخر قرب الجسر. ويساعد إبقاء الإحالتين على قراءة المصطلح العام «المحطة» حين يرد في مصادر مختلفة.', ['shihabiDamascusCoachStation','hejazStationArchitecture','hejazOsmCoordinate']]
  ]),
  study('damascus-last-rail-bonfils-june-1895','صورة وضع آخر قضيب في دمشق في حزيران ١٨٩٥','ottoman','السكان والهجرات والذاكرة','يقرأ الأرشيف التاريخ المطبوع على صورة جماعة العمل ويقارنه بالسجلات اللاحقة لافتتاح حركة القطارات.',['damascus','beirut-damascus-rail-terminus','beirut-damascus-road-corridor'],[
    ['تظهر لوحة أدريان بونفيس جماعة عند السكّة في فضاء مفتوح، ويذكر شرحها وضع آخر قضيب في دمشق في ٢٥ حزيران ١٨٩٥. وتحتفظ البطاقة بالتاريخ كما طبع في هامش الصورة.', ['bonfilsLastRailGallica','bonfilsLastRailCommons']],
    ['ترد الصورة في ألبوم لتوثيق أعمال شركة باتينيول على الخط. تفيد في تعيين مناسبة إتمام وضع القضيب التي أراد الألبوم حفظها، وتبقى أسماء الحاضرين والموضع الدقيق على الخريطة بحاجة إلى سجل منفصل.', ['bonfilsRailAlbum','bonfilsStudioRailCommission','bonfilsLastRailGallica']],
    ['يضع دليل معهد العالم العربي افتتاح السكة في آب من العام نفسه. تحفظ المقارنة الفرق الزمني بين الأشغال الظاهرة في حزيران وخبر تدشين خدمة الخط الذي يرد في مصادر أخرى.', ['arabWorldRailExhibit','bonfilsLastRailGallica']]
  ]),
  study('beirut-damascus-rail-august-1895-dates','الثالث والرابع من آب في أخبار تدشين قطار بيروت ودمشق','ottoman','النقل والخدمات والصحة','تقارن الدراسة تاريخَي التدشين في المراجع المنشورة وتصل كل تاريخ بنصه.',['damascus','beirut-damascus-rail-terminus','rayak-railway-junction'],[
    ['يؤرخ دليل معرض معهد العالم العربي افتتاح سكة بيروت ودمشق في ٣ آب ١٨٩٥، ويصلها برياق وبالمرفأ. وتوافقه دراسة محطة رياق على اليوم عند وصف خروج أول قطار من بيروت.', ['arabWorldRailExhibit','rayakGaugeAndJunction']],
    ['تنسب مقالة تاريخية في أرامكو وورلد التدشين إلى ٤ آب ١٨٩٥. يسجل الأرشيف اليومين مع الألفاظ التي استعملها كل مرجع، وتبقى المقابلة مع إعلان الرحلات أو برنامج الاحتفال مفتوحة.', ['alternativeRailAugust1895','arabWorldRailExhibit']],
    ['يوجه جدول سنة ١٣١٧هـ القارئ إلى الخدمة المستقرة المقررة في زمن الطبعة، وفيه كتابة وجهات المحطات والمواعيد بعد عدة سنوات من أخبار التدشين.', ['annual1317RailBeirut','arabWorldRailExhibit']]
  ]),
  study('beirut-damascus-abt-rack-rail-1898','السكة المسنّنة على منحدرات خط بيروت ودمشق','ottoman','النقل والخدمات والصحة','يستند وصف مساعدة القاطرة على الصعود إلى رسم هندسي معاصر ومقارنة لاحقة مع تضاريس الطريق.',['beirut-damascus-rail-terminus','rayak-railway-junction','damascus'],[
    ['يعرض تقرير هندسي سنة ١٨٩٨ مقطعًا طوليًا لقاطرة تستعمل نظام آبت. ويصف انحدارات تصل إلى ٧٪ في صعود جبل لبنان من جهة بيروت، بما يوضح موضع الحاجة إلى هذا النوع من الجر.', ['railwayAbt1898']],
    ['تصف المادة اللاحقة قضيبًا مسنّنًا في وسط السكة تشتبك به أسنان جزء من القاطرة. وتوضح أن التقنية استُخدمت في جهات من الخط اشتد ميلها.', ['alternativeRailAugust1895','railwayAbt1898']],
    ['تحتفظ دراسة المحطات بمسافة الخط وأماكن تبديل السكك ومواصفاتها مستقلة عن أسماء المحطات في جدول الولاية. يبين الرسم وظيفة الجر، وتفيد أوصاف المحطات والطرق في وضعه على الخريطة التاريخية.', ['railwayAbt1898','rayakGaugeAndJunction','annual1317RailBeirut']]
  ]),
  study('bonfils-suq-wadi-barada-tunnel-album','نفق سوق وادي بردى في ألبوم أشغال السكة','ottoman','الآثار والعمارة','تُقرأ فتحة النفق في الصورة المؤرخة مع اسم السوق في جدول الرحلات.',['suq-wadi-barada-rail-tunnel','suq-wadi-barada','wadi-barada'],[
    ['يظهر في لوحة بونفيس مدخل نفق عند جدار صخري عالٍ، ومسار ينعطف نحوه. ويعيّن الهامش المطبوع المكان باسم نفق سوق وادي بردى في أعمال خط بيروت ودمشق.', ['bonfilsBaradaTunnel','bonfilsRailAlbum']],
    ['يرد سوق وادي بردى أيضًا في جدول الرحلات من دمشق إلى بيروت لسنة ١٣١٧هـ. يسند الجدول إدراج السوق ضمن توقفات الخط، بينما يثبت عنوان الصورة اسم منشأة من أعماله في الوادي.', ['bonfilsBaradaTunnel','annual1317RailBeirut']],
    ['تظل علامة النفق التفصيلية بحاجة إلى مطابقة الصورة بمخطط لأعمال الحفر أو بقياس موضعي. ويفيد ترتيب السوق بين محطات الوادي في قراءة الصلة بين مجرى بردى وخط الركاب.', ['annual1317RailBeirut','bonfilsBaradaTunnel']]
  ]),
  study('rayak-break-of-gauge-beirut-damascus-trains','رياق ونقطة التقاء السكة الضيقة بسكة حماة وحلب','ottoman','النقل والخدمات والصحة','تراجع الدراسة تفاوت عروض السكك في رياق وما يظهر منه في مخطط المحطة وجدول الشبكة.',['rayak-railway-junction','beirut-damascus-rail-terminus','damascus'],[
    ['تتعقب دراسة يارا رزق وضع محطة رياق عند اتصال الطريق من بيروت إلى دمشق بطريق يتجه شمالًا إلى حمص وحماة وحلب. ويُظهر مخطط المحطة توزيع جهات المسارات ومرافقها.', ['rayakGaugeAndJunction','railwayGazetteerNetworks']],
    ['تذكر الدراسة أن خط بيروت ودمشق كان بعرض ١٠٥٠ ملم، وأن الخط المتجه شمالًا يعتمد العرض القياسي. يبيّن اختلاف العرض سبب فصل حركة القطارات على الممرين وإمكان تبديل الرحلة في رياق.', ['rayakGaugeAndJunction']],
    ['يفهرس دليل سورية وفلسطين أطوال الخطوط في صفوف مستقلة، ويسجل دليل المعرض ظهور الورش والمرافق الصناعية في رياق. تتكامل المسافة المنشورة مع وظيفة المحطة في الوصل بين الخطوط.', ['railwayGazetteerNetworks','arabWorldRailExhibit']]
  ]),
  study('beirut-damascus-147-km-and-muzayrib-table','١٤٧ كم إلى دمشق و٢٤٩ كم إلى المزيريب في سجلات السكك','modern','النقل والخدمات والصحة','تضع الدراسة الأرقام المنشورة بجانب طرفَي القياس في كل سجل لتوضيح سبب تفاوت إجمالي المسافة.',['beirut-damascus-rail-terminus','damascus-hauran-rail-midan','muzayrib-rail-endpoint','rayak-railway-junction'],[
    ['يضع عرض الأرشيف التاريخي للبنك طول خط بيروت عبر رياق إلى دمشق في حدود ١٤٧ كيلومترًا. يحفظ الأرشيف الرقم مع طرفيه الواردين في الشاهد.', ['beirutRailFinanceHistory']],
    ['يسجل دليل سورية وفلسطين مسار بيروت–رياق–دمشق–المزيريب بطول ٢٤٩ كيلومترًا. ويذكر طريقًا آخر من رياق إلى حلب بطول ٣٣١ كيلومترًا ضمن شبكة الشركة نفسها.', ['railwayGazetteerNetworks']],
    ['يمكن مراجعة جزأي المسار المتجه إلى المزيريب في جدولَي الولاية لسنة ١٣١٧هـ، حيث أفرد سجلًا للميدان–المزيريب وآخر لبيروت–دمشق. تفصل المقارنة إجماليات الشبكة عن قياس قطاع بعينه.', ['annual1317RailBeirut','annual1317RailHauran','railwayGazetteerNetworks']]
  ]),
  study('damascus-maan-459-km-hejaz-handbook','دمشق ودرعا ومعان في جدول السكك المنشور بعد الحرب','modern','النقل والخدمات والصحة','تقرأ الدراسة تأريخ ١٩٠٤ للقطاع الممتد إلى معان إلى جانب تأريخ القطاع الأول في تقرير معاصر.',['damascus','hejaz-link','qadam-railway-station','muzayrib-rail-endpoint'],[
    ['يذكر الدليل البريطاني ضمن سكة الحجاز قطاع دمشق–درعا–معان بطول ٤٥٩ كم، ويؤرخ اكتماله في عرضه إلى سنة ١٩٠٤. وينشره في عناوين مستقلة عن خط المزيريب التابع لشركة أخرى.', ['railwayGazetteerNetworks']],
    ['يصف زيمرمان مرحلة من الأشغال أقرب إلى زمن الافتتاح، ويذكر بدء العمل على قسم دمشق–درعا. تكشف المقابلة كيف تختلف النهاية التي يُقاس إليها الخط في كل مصدر وفي أي مرحلة يوصف.', ['zimmermann1904','railwayGazetteerNetworks']],
    ['يذكر الدليل شبكات ملحقة إلى الغرب ويفصل الجزء من معان إلى المدينة المنورة عند جمع إجمالي الأطوال. يُحفظ ذلك في دليل الخطوط شاهدًا على نطاق إحصاء المسافات المنشورة آنذاك.', ['railwayGazetteerNetworks','hejazNomination']]
  ]),
  study('damascus-sarghaya-picnic-train-memory','قطار النزهة من الحجاز إلى سرغايا في ذاكرة دمشق','modern','السكان والهجرات والذاكرة','تقابل الدراسة روايتين منشورتين عن عادة السيران ومواضع النزول ومحطات المصايف.',['hejaz-central-station','al-rabweh','dummar','wadi-barada','al-zabadani','sarghaya-rail-picnic-terminus'],[
    ['تصف مادة التراث الشعبي ركوب القطار من محطة الحجاز بعد شراء الطعام الخفيف من الرصيف، وتذكر البرامكة وكيوان والربوة في الجزء الأول من الرحلة قبل التوجه نحو مصايف الوادي.', ['trainPicnicFolklore']],
    ['يربط تقرير الثورة، الناقل عن الباحث عدنان كبرا، دمر والهامة وقرى وادي بردى بالزبداني وسرغايا. وتذكر الروايتان خروج أسر وجماعات تحمل حاجات اليوم إلى النزهة.', ['trainPicnicInterview','trainPicnicFolklore']],
    ['تحفظ الأسماء والتفاصيل بوصفها ذاكرة منشورة عن استخدام المسار، وتقابل مع الجدول العثماني عندما يُبحث تتابع محطات الخط الأصلي. ويظل تعيين مواعيد الرحلات الترفيهية في كل عقد محتاجًا إلى نشرات التسيير الخاصة به.', ['trainPicnicFolklore','trainPicnicInterview','annual1317RailBeirut']]
  ])
];

export const westernRailEvents = [
  {year:'١٨٦٣م',label:'اكتمال رصف طريق العربات بين بيروت ودمشق في الدراسة',range:[1863,1863],refs:['beirutDamascusRoad1863'],article:'beirut-damascus-surfaced-road-1859-1863'},
  {year:'٢٥ حزيران ١٨٩٥م',label:'تأريخ صورة وضع آخر قضيب في دمشق في ألبوم بونفيس',range:[1895,1895],refs:['bonfilsLastRailGallica','bonfilsLastRailCommons'],article:'damascus-last-rail-bonfils-june-1895'},
  {year:'٣ أو ٤ آب ١٨٩٥م',label:'افتتاح خط بيروت ودمشق بحسب مرجعَين يختلفان في اليوم',range:[1895,1895],refs:['arabWorldRailExhibit','alternativeRailAugust1895'],article:'beirut-damascus-rail-august-1895-dates'},
  {year:'١٨٩٨م',label:'نشر وصف القاطرة والسكة المسنّنة لخط بيروت ودمشق',range:[1898,1898],refs:['railwayAbt1898'],article:'beirut-damascus-abt-rack-rail-1898'}
];
