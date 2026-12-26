const chattyShaalan = 'https://ojs.st-andrews.ac.uk/index.php/syria/article/download/895/745/2089';
const chattyMigration = 'https://ndl.ethernet.edu.et/bitstream/123456789/50891/1/6.pdf.pdf';
const moubayed = 'https://www.durham.ac.uk/media/durham-university/departments-/school-of-government-amp-int-affairs/DMEP114---The-Two-al-Muhajirin-Palaces-of-Damascus.pdf';

const population = 'السكان والهجرات والذاكرة';
const family = 'العائلات والأعلام';
const planning = 'الأحياء والعمران';

export const neighborhoodMigrationSources = {
  kadahMuhajirinSettlement:['هيثم قداح، تطوّر حي المهاجرين','https://www.damascus-foundation.org/archives/2868?lang=en','مؤسسة تاريخ دمشق. مخطط تفسيري لموضع مساكن الروملي وكريت وعرض لمراحل الخزان والسكن والترام.'],
  moubayedMuhajirinPalaces:['سامي مبيّض، قصرا المهاجرين في دمشق',moubayed+'#page=7','ورقة جامعة دورهام ١١٤. تسمية الحي، تأريخ قدوم مهاجري كريت ومسار اقتناء أرض قصر ناظم باشا.'],
  moubayedPalaceCityUses:['سامي مبيّض، الوظائف المتعاقبة لقصر المهاجرين',moubayed+'#page=8','ص ٨ الرقمية. تغيّر الإقامة والاستعمال عند انتقال الحكم من إدارة عثمانية إلى عربية.'],
  chattyCircassianGhouta1878:['دون شاتي، هجرة الشراكسة واستقرارهم في الغوطة',chattyMigration+'#page=119','ص ١٠٣ المطبوعة وما بعدها. تحيل إلى تقارير قنصلية بريطانية من ١٨٧٨ وتفرق بين جهات الوصول.'],
  chattyMarjSultanOral2006:['دون شاتي، شهادة ميدانية في مرج السلطان',chattyMigration+'#page=124','قسم استيطان منطقة دمشق، ص ١٠٨–١٠٩ المطبوعة. رواية عادل عن مؤسسي القرية والمساكن، مقابلة ٧ نيسان ٢٠٠٦.'],
  ruknAlDinEncyclopedia:['موسوعة الآثار في سورية، حي الأكراد وركن الدين','https://www.arab-ency.com.sy/archeology/details/166213','وصف نهر يزيد والبساتين، ومعالم الركنية وجامع سعيد باشا شمدين.'],
  awqafSaidPashaShamdin:['مديرية أوقاف دمشق، بطاقة جامع سعيد باشا شمدين','https://www.awqaf-damas.com/?category_id=154&id=339&lang=ar&page=show_det','دليل جوامع ركن الدين، موضع الجامع في أسد الدين.'],
  awqafRukniyyaSaha:['مديرية أوقاف دمشق، الركنية البرّانية في ساحة شمدين','https://awqaf-damas.com/PrintArticle.php?id=3501','مراحل تشييد المدرسة وموضعها عند الساحة ونهر يزيد.'],
  abdQadirDamascusArabic:['هاني المبارك، عبد القادر الجزائري في الموسوعة العربية','https://www.arab-ency.com.sy/details/5123','المجلد السابع، ص ٥٨٧. الإقامة في بورصة، الانتقال عبر بيروت إلى دمشق، والزمن الذي يورده المؤلف.'],
  abdQadirOttomanItinerary:['جامعة كيبيك في مونتريال، مسار عبد القادر الجزائري في الدولة العثمانية','https://archipel.uqam.ca/11632/','سجل الرسالة الجامعية وملخصها، مع رابط للنص الكامل.'],
  algerianDamascusOttomanPetitions:['Salma Hargal، الهجرة الجزائرية ووضع المهاجر في الوثائق العثمانية','https://www.cambridge.org/core/journals/itinerario/article/algerian-migration-and-the-formation-of-the-muhacir-status-in-the-ottoman-empire-18301908/D679363A4EE69625DFCBF9AF2CABDC94','Itinerario، ٥٠، ٢٠٢٦، ص ٣٣٤–٣٤٧. تعيين علي بالقنيطرة ووساطته سنة ١٨٩٥ وإحالاتها العثمانية.'],
  algerianEmigrationDocumentation:['كامل كاتب، إدارة الهجرة الجزائرية ١٨٣٠–١٩١٤','https://www.persee.fr/doc/pop_0032-4663_1997_num_52_2_6448','Population، ٥٢، ص ٣٩٩–٤٢٨. دراسة دفاتر الهجرة وربط الإجراءات الإدارية بتاريخ انتقال الأسر.'],
  outreyDamascusPapers:['الأرشيف الدبلوماسي الفرنسي، أوراق مكسيم أوتري','https://archivesdiplomatiques.diplomatie.gouv.fr/ark:/14366/3bq9wzk0nscp','جرد أوراق عمله في دمشق ١٨٥٤–١٨٦١، وملفات فيها مراسلات عن الأمير عبد القادر وأحداث ١٨٦٠.'],
  jafarHasaniBiography:['الموسوعة العربية، جعفر الحسني','https://arab-ency.com.sy/details/15804','صيغة الاسم التي تسمّي طاهرًا وأحمد وعبد القادر، ومسار التعليم بدمشق وبيروت.'],
  jafarNationalMuseumBiography:['موسوعة الآثار في سورية، جعفر الحسني وإدارة المتحف','https://mail.arab-ency.com.sy/archeology/details/166836','تذكر مولده في حوش بلاس والتعليم والنفي والعودة، وتفصل دور المتحف في ١٩٢٠ و١٩٢٨.'],
  chattyShaalanProject:['دون شاتي، بحث نشأة حي الشعلان','https://ojs.st-andrews.ac.uk/index.php/syria/article/view/895','Syria Studies ٦ (٢)، ٢٠١٤. أعمال معهد الشرق الأدنى الفرنسي ودراسات العقار والروايات المنشورة.'],
  chattyShaalanHouse:['دون شاتي، دار الشعلان والبساتين في مطلع القرن العشرين',chattyShaalan+'#page=9','ص ٣٢–٣٧ المطبوعة، شراء الدار في إفادة نواف، وإقامة الأسرة ومضافة الحي.'],
  chattyShanawaniHousing:['دون شاتي، دُور الشنواني وتقسيم العقارات في الشعلان',chattyShaalan+'#page=12','ص ٣٧–٤١ المطبوعة، مسجد العائلة وتقسيم القطع وتبدل الإيجار في روايات ميدانية.'],
  chattySibkiBuildings:['دون شاتي، بيوت السبكي شمال الشعلان',chattyShaalan+'#page=14','ص ٤٢ المطبوعة، دار متعددة الطوابق والتأجير وأسماء الشوارع في مقابلة ٢٠٠٩.']
};

export const neighborhoodMigrationPlaces = [
  {id:'muhajirin-water-tank-historic',title:'خزان المياه التاريخي في المهاجرين',aliases:['خزان المهاجرين','خزان مياه المهاجرين'],description:'منشأة شاركت في التوسع السكني وفق دراسة هيثم قداح. يثبت وصفها العام وصلها بنهر يزيد في دراسة الحي.',refs:['kadahMuhajirinSettlement','damascusTramLines1907']},
  {id:'nazim-pasha-muhajirin-villa',title:'دار ناظم باشا في المهاجرين',aliases:['قصر ناظم باشا','دار ناظم باشا','Nazım Paşa Villa'],description:'منزل من أوائل القرن العشرين غربي قطاع المهاجرين في الرسم التفسيري المنشور، مع تاريخ استعمال متعدد.',refs:['moubayedMuhajirinPalaces','kadahMuhajirinSettlement']},
  {id:'marj-al-sultan-ghouta',title:'مرج السلطان في الغوطة',aliases:['مرج السلطان','Marj al-Sultan'],description:'قرية تظهر في وثائق استيطان الغوطة ورواية ميدانية منشورة عن قدوم الشراكسة ومساكن القرية الأولى.',refs:['chattyCircassianGhouta1878','chattyMarjSultanOral2006']},
  {id:'rukn-al-din-damascus',title:'ركن الدين في دمشق',aliases:['ركن الدين','حي الأكراد','Rukn al-Din'],description:'حي في سفح قاسيون يرتبط في وصف الآثار بالركنية وساحة شمدين والبساتين المجاورة لنهر يزيد.',refs:['ruknAlDinEncyclopedia','awqafRukniyyaSaha']},
  {id:'said-shamdin-mosque',title:'جامع سعيد باشا شمدين',aliases:['جامع شمدين','جامع سعيد باشا','مسجد شمدين'],description:'جامع في أسد الدين شرقي ركن الدين، تؤرخه موسوعة الآثار إلى ١٣٠٩هـ وتحدده أوقاف دمشق في دليل المساجد.',refs:['ruknAlDinEncyclopedia','awqafSaidPashaShamdin']},
  {id:'abd-al-qadir-al-naqib-lane',title:'زقاق النقيب في العمارة',aliases:['زقاق النقيب','دار الأمير عبد القادر في العمارة'],description:'موضع تذكره ترجمة الأمير عبد القادر في سياق الإقامة وإيواء أسر سنة ١٨٦٠.',refs:['abdQadirDamascusArabic','outreyDamascusPapers']},
  {id:'qunaytira-ottoman-district',title:'القنيطرة في أوراق الاستيطان العثماني',aliases:['القنيطرة','قضاء القنيطرة','Qunaytira'],description:'تدخل في دراسة انتقال بعض الجماعات إلى جنوب سورية وارتباط الإدارة المحلية بمراسلات دمشق والآستانة.',refs:['algerianDamascusOttomanPetitions','chattyCircassianGhouta1878']},
  {id:'hawsh-balas-damascus',title:'حوش بلاس قرب دمشق',aliases:['حوش بلاس','Hawsh Balas'],description:'موضع مولد جعفر الحسني في ترجمة موسوعة الآثار، ويرتبط تاريخه المحلي بسؤال إقامة أسر على طرف دمشق.',refs:['jafarNationalMuseumBiography']},
  {id:'damascus-national-museum',title:'المتحف الوطني بدمشق',aliases:['متحف دمشق الوطني','المتحف العربي','National Museum of Damascus'],description:'تحفظ الدراسة مراحل المؤسسة بين المتحف العربي والمتحف الوطني في عهد جعفر الحسني.',refs:['jafarNationalMuseumBiography','jafarHasaniBiography','damascusNationalMuseumCoordinate','dmasMuseumTransferBuildings']},
  {id:'shaalan-district',title:'حي الشعلان في دمشق',aliases:['الشعلان','حي الشهداء','Shaalan'],description:'حي تقارنه دراسة دون شاتي بمراحله الزراعية والسكنية وشهادات المقيمين المرتبطة بالعقارات والأسر.',refs:['chattyShaalanProject','chattyShaalanHouse']},
  {id:'shaalan-house-damascus',title:'دار آل الشعلان في دمشق',aliases:['دار الشعلان','بيت نوري الشعلان','Beit Shaalan'],description:'دار في بساتين طرف دمشق تُذكر في دراسة المقابلات عند تتبع تغير الحي والإقامة والمضافة.',refs:['chattyShaalanHouse','chattyShaalanProject']},
  {id:'shanawani-mosque-shaalan',title:'جامع الشنواني في حي الشعلان',aliases:['جامع الشنواني','مسجد الشنواني','Shanawani mosque'],description:'جامع يرد في البحث الإثنوغرافي ضمن مراحل تقسيم القطع قرب شارع ترام الصالحية وزقاق الأرمن.',refs:['chattyShanawaniHousing']},
  {id:'sibki-housing-shaalan',title:'بيوت السبكي شمال الشعلان',aliases:['بيوت آل السبكي','بساتين السبكي','Sibki houses'],description:'قطاع سكني ظهر في دراسة الشعلان من خلال وصف البيوت ورواية ترقيم الشوارع. تصل بطاقة المكان إلى نص الشهادة وأوصاف العقار التاريخي.',refs:['chattySibkiBuildings','chattyShaalanProject']}
];

export const neighborhoodMigrationFamilies = [
  {id:'shamdin-rukn-al-din-family',title:'بيت شمدين في ركن الدين',aliases:['آل شمدين','سعيد باشا شمدين','شمس الدين','Shamdin'],summary:'يتتبع الملف اسم شمدين في معلمين من ركن الدين، مع توثيق سعيد باشا في دليل الآثار.',places:['rukn-al-din-damascus','said-shamdin-mosque','rukniyya-madrasa'],articles:['said-pasha-shamdin-mosque-and-name'],claims:[
    ['موثّق في دليل الآثار','تسمّي موسوعة الآثار سعيد باشا شمدين وتؤرخ بناء جامعه إلى ١٣٠٩هـ، وتحدد أوقاف دمشق عنوانه في أسد الدين.', ['ruknAlDinEncyclopedia','awqafSaidPashaShamdin']],
    ['قيد التحقيق','تقترن تسمية شمدين بالساحة والجامع، وتحتاج صلات الأشخاص الذين حملوا الاسم وتاريخ إقامتهم إلى وثيقة أسرية أو وقفية تخص كل واحد.', ['awqafRukniyyaSaha','ruknAlDinEncyclopedia']]
  ]},
  {id:'abd-al-qadir-al-hasani-damascus-family',title:'بيت الأمير عبد القادر الحسني الجزائري في دمشق',aliases:['الأمير عبد القادر الجزائري','علي بن عبد القادر','جعفر الحسني','آل الحسني','Abd al-Qadir al-Jazairi'],summary:'يجمع الملف مسار الأمير إلى دمشق وشواهد مستقلة عن بعض أفراد بيته وأعمالهم العامة عبر أجيال.',places:['abd-al-qadir-al-naqib-lane','qunaytira-ottoman-district','hawsh-balas-damascus','damascus-national-museum'],articles:['abd-al-qadir-bursa-beirut-damascus-dates','abd-al-qadir-al-naqib-refuge-1860','amir-ali-abd-al-qadir-land-petition-1895','jafar-al-hasani-hawsh-balas-and-museum','abdelkader-household-in-damascus-rijks-photo-sheet-13'],claims:[
    ['منسوب في تعليق أصلي','تصف لوحة ألبوم دمشق المشهد الأول بأنه في قصر أبناء عبد القادر، وتعين المرأة في مقدمته بوصفها أمهم وأرملة الأمير، باسم صفة القرابة.', ['rijksDamascusFamilyPlate13']],
    ['موثّق في مصادر منشورة','تتفق مصادر إقامة الأمير على مسار بورصة ثم دمشق، وتختلف في سنة الوصول إلى دمشق بين ١٨٥٥ وسياق الوصول عبر بيروت في ١٨٥٦.', ['abdQadirDamascusArabic','abdQadirOttomanItinerary','algerianDamascusOttomanPetitions']],
    ['موثّق في قراءة وثائق عثمانية','يظهر الأمير علي بن عبد القادر في بحث عن مخاطبة أخويه محمد ومحيي الدين في طلب يخص مهاجرين، ثم في تعيينه قائمقامًا بالقنيطرة.', ['algerianDamascusOttomanPetitions']],
    ['موثّق في ترجمة منشورة','تسمي الموسوعة العربية جعفر بن طاهر بن أحمد بن الأمير عبد القادر، وتتبع موسوعة الآثار مسار تعليمه وإدارة المتحف.', ['jafarHasaniBiography','jafarNationalMuseumBiography']]
  ]},
  {id:'nuri-shaalan-damascus-household',title:'بيت نوري الشعلان في دمشق',aliases:['آل الشعلان','نوري الشعلان','نواف الشعلان','الرولة','Nuri Shaalan'],summary:'يربط الملف دار الشعلان وتبدل السكن في الحي برواية عائلية منشورة ومشروع دراسة عمرانية.',places:['shaalan-house-damascus','shaalan-district'],articles:['nuri-shaalan-house-purchase-and-residence'],claims:[
    ['رواية عائلية منشورة','ذكر نواف في مقابلة ٢٠٠٩ أن جدّه نوري اشترى الدار حين كانت تحيط بها البساتين، وربط ذلك بقدوم فيصل إلى دمشق.', ['chattyShaalanHouse']],
    ['مؤيد ببحث ميداني','يربط مشروع دراسة الشعلان انتقال الأسرة إلى الدار ونشأة المضافة بتحول طرف زراعي من دمشق إلى حي سكني.', ['chattyShaalanProject','chattyShaalanHouse']]
  ]},
  {id:'shanawani-shaalan-family',title:'آل الشنواني في الشعلان',aliases:['الشنواني','آل الشنواني','Shanawani'],summary:'تجمع البطاقة روايات عقارات الشنواني وجامعهم وتحول جزء من البساتين إلى مساكن للإيجار.',places:['shaalan-district','shanawani-mosque-shaalan'],articles:['shanawani-mosque-and-apartment-plots'],claims:[
    ['رواية مباشرة منشورة','توثق مقابلة منشورة مع أحد أفراد الأسرة تعاقب مستأجرين في بعض المباني السكنية.', ['chattyShanawaniHousing']],
    ['مرجّح في دراسة عمرانية','تضع شاتي تمويل بناء الجامع عبر بيع بعض القطع في مدة تقارب ١٩٢٢–١٩٢٤. تاريخ كل عقد والقطعة المقصودة يحتاجان إلى سجل الملكية أو الوقف.', ['chattyShanawaniHousing','chattyShaalanProject']]
  ]},
  {id:'sibki-shaalan-housing-family',title:'آل السبكي في بيوت الشعلان',aliases:['آل السبكي','السبكي','Sibki','Subki'],summary:'يحفظ الملف رواية منشورة عن دور الأسرة في الدور المؤجرة وتسميات بعض الشوارع شمال الشعلان.',places:['shaalan-district','sibki-housing-shaalan'],articles:['sibki-houses-rentals-and-street-numbers'],claims:[
    ['رواية محلية منشورة','يربط شاهد استُمع إليه في كانون الثاني ٢٠٠٩ آل السبكي بأسماء الشوارع المرقمة وبناء مساكن مؤجرة.', ['chattySibkiBuildings']],
    ['قيد التحقيق','يحفظ الملف نسبة البناء وقرابة الأشخاص في حدود الأسماء والوقائع الواردة في دراسة الشعلان. يحتاج تعيين علاقة هذه الأسرة بفروع أخرى تحمل الاسم إلى سند خاص.', ['chattySibkiBuildings','chattyShaalanProject']]
  ]}
];

const study=(id,title,era,axis,summary,places,paragraphs,extra={})=>({id,title,era,axis,summary,places,paragraphs,batch:10,...extra});
const qadir = {families:['abd-al-qadir-al-hasani-damascus-family']};

export const neighborhoodMigrationStudies = [
  study('muhajirin-rumelia-and-crete-settlement-dates','الروملي وكريت في بدايات حي المهاجرين','ottoman',population,'تجمع الدراسة بين مرحلة مساكن الروملي وروايتين تؤرخان قدوم مهاجرين من كريت.',['muhajirin-tram-district','salihiyya','qasiyun-slopes-damascus'],[
    ['يضع هيثم قداح أول مساكن مرتبطة بمهاجري الروملي في ١٨٩٥–١٨٩٦. ويرسم موقعها غربي الصالحية قرب نطاق يضع فيه مساكن مهاجري كريت في مرحلة تالية.',['kadahMuhajirinSettlement']],
    ['يؤرخ قداح الموجة الكريتية إلى ١٩٠٠، فيما يورد سامي مبيّض قدوم مجموعة من كريت في أيلول ١٨٩٨. ويُحفظ التاريخان بصيغتيهما، إذ يحتاج تعيين المجموعة التي قصدها كل مصدر إلى سجل أو قائمة معاصرة.',['kadahMuhajirinSettlement','moubayedMuhajirinPalaces']],
    ['يرتبط وصف الحي في مؤلفات لاحقة بتوسع عمرانه والخدمات. وتفيد مقارنة الخريطة بالأخبار في تمييز زمن استقبال المهاجرين وظهور كتلة مساكن وتبلور اسم الحي في المصادر.',['kadahMuhajirinSettlement','damascusPlan1939','damascusTramLines1907']]
  ]),
  study('muhajirin-yazid-water-tank-and-housing','نهر يزيد والخزان في توسع حي المهاجرين','modern','المياه والغوطة والبيئة','يقرأ البحث أثر نقل الماء إلى المساكن الأولى والقطع السكنية اللاحقة.',['muhajirin-water-tank-historic','muhajirin-tram-district','nahr-yazid'],[
    ['وفق رسم قداح وشرحه، كانت مساكن المهاجرين الأولى أعلى من نهر يزيد، وكان السكان يحملون الماء من القناة، التي قدّر فرق مستواها عن المساكن بنحو ثلاثين مترًا.',['kadahMuhajirinSettlement']],
    ['يضع المصدر مرحلة تجهيز الماء والخزان بين ١٩٠٣ و١٩٠٨، ويربط تسارع تقسيم قطع السكن بالمرحلة التالية لسنة ١٩٠٥. وتربط وثائق الترام المهاجرين بشبكة المدينة في توسع الخدمة في العقد التالي.',['kadahMuhajirinSettlement','damascusTramLines1907']],
    ['تظهر قناة يزيد في أوصاف المياه على سفوح قاسيون، وتوفر هذه الأوصاف مرجعًا مستقلًا لموضع القناة. ويظل حجم الخزان ومجال الاستفادة من مياهه خاضعين لما يثبته مخطط الأشغال أو جدول التوزيع.',['damascusCanals1903','bianquisBranches','kadahMuhajirinSettlement']]
  ]),
  study('nazim-pasha-house-and-western-muhajirin-settlement','دار ناظم باشا وتحوّل السكن غرب المهاجرين','modern',planning,'يتتبع البحث موضع دار الوالي ومسار استعمالها إلى جانب مساكن الحي الأقدم.',['nazim-pasha-muhajirin-villa','muhajirin-tram-district','salihiyya'],[
    ['يضع قداح دار ناظم باشا عند الجزء الغربي من رسم الحي، ويُظهر في الرسم مواضع السكن الأول. ويسرد سامي مبيّض اختيار الوالي موقع الدار وسياق اقتناء العقار.',['kadahMuhajirinSettlement','moubayedMuhajirinPalaces']],
    ['ينسب مبيّض بناء الدار إلى خورشيد وهبي المصري، ويضعها في سياق أعمال ناظم باشا في المهاجرين حول سنة ١٩٠٥. وتُقرأ هذه التفاصيل بجانب توسع القطع السكنية الذي أعقب تيسير إيصال الماء إلى الحي.',['moubayedMuhajirinPalaces','kadahMuhajirinSettlement']],
    ['يستعرض مبيّض لاحقًا انتقال الاستعمال بعد ختام العهد العثماني. وتحفظ بطاقة الموضع زمن الارتباط بالوالي في مرحلة الإنشاء، ثم سياق استعمال المبنى في الفترة التي تلت ذلك.',['moubayedMuhajirinPalaces','moubayedPalaceCityUses']]
  ]),
  study('circassian-arrivals-via-beirut-to-ghouta-1878','وصول مجموعات شركسية إلى الغوطة عبر بيروت سنة ١٨٧٨','ottoman',population,'تعيّن الدراسة بالاستناد إلى تقارير الوصول الفرق بين حصيلة رحلة إقليمية وأعداد كل قرية.',['damascus','ghouta','marj-al-sultan-ghouta'],[
    ['تجمع دون شاتي تقارير قنصلية تشير إلى وصول قرابة ألف شركسي إلى بيروت بين شباط وآب ١٨٧٨. وورد توجيه القادمين إلى دمشق ومحيطها لإقامة قرى في الغوطة.',['chattyCircassianGhouta1878']],
    ['تقارن الدراسة هذه المجموعة بجهات وصول أخرى على الساحل، وتشير إلى رحلات أعقبت انتقال أسر من أجزاء من البلقان. لذلك يُحفظ عدد بيروت مرتبطًا بالمدة التي ورد فيها وبالجهة المذكورة.',['chattyCircassianGhouta1878']],
    ['رواية تأسيس مرج السلطان تصف أسرًا سلكت أيضًا طريق البر. وإسناد كل طريق إلى روايته يساعد على قراءة انتقال جماعات مختلفة نحو الغوطة دون دمج عدد الأفراد بعدد البيوت التي تظهر في شهادة القرية.',['chattyMarjSultanOral2006','chattyCircassianGhouta1878']]
  ]),
  study('marj-al-sultan-1878-settlers-and-2006-testimony','مرج السلطان في شهادة عن أسر التأسيس وبيوتها','ottoman',population,'تقارن الدراسة ملامح رواية شفوية مسجلة سنة ٢٠٠٦ بوثائق وصول الشراكسة إلى منطقة دمشق.',['marj-al-sultan-ghouta','ghouta','damascus'],[
    ['في مقابلة ٧ نيسان ٢٠٠٦ التي نشرتها شاتي، يروي عادل أن خمسًا وعشرين أسرة بلغت مرج السلطان سنة ١٨٧٨. ويذكر أن عددًا من أسر التأسيس سلك الطريق البري من مدن شمال الشام ووسطه إلى محيط دمشق.',['chattyMarjSultanOral2006']],
    ['تصف الشهادة البيوت المبكرة من اللبن والخشب، وتذكر تحول موضع البناء الأول وبناء مسجد في السنة التالية وفق الرواية العائلية. تقيّد هذه المعلومات بتاريخ المقابلة وترجع في توثيق كل عقار إلى ما يتاح من خرائط وقيود.',['chattyMarjSultanOral2006']],
    ['تقدم التقارير القنصلية التي أحالت إليها شاتي شاهدًا على مجموعات وصلت من طريق البحر في الفترة نفسها. وتمكّن المقارنة من تثبيت السياق الإقليمي ورواية الاستقرار المحلي كلًّا في نطاقه.',['chattyCircassianGhouta1878','chattyMarjSultanOral2006']]
  ]),
  study('rukn-al-din-orchards-and-settlement-names','البساتين وأسماء السكن في ركن الدين','medieval',planning,'تقرأ الدراسة مواضع متجاورة قرب الركنية وتربط أسماءها بتغير حدود العمران على السفح.',['rukn-al-din-damascus','rukniyya-madrasa','nahr-yazid','qasiyun-slopes-damascus'],[
    ['تصف موسوعة الآثار مجال بستان بصارو بين المدرسة الركنية وجسر النحّاس، وتضع بستان الميطور إلى الشرق وبستان بهيص جنوبيه. وتشير مواضع أخرى في الوصف إلى مجال الميسات الحالي.',['ruknAlDinEncyclopedia']],
    ['تحدد بطاقة الأوقاف الركنية على ضفة نهر يزيد في ساحة شمدين وتفرّق بين بداية بناء المدرسة وإتمامه. وتضعها الموسوعة ضمن حي عُرف باسم حي الأكراد وارتبط لاحقًا باسم ركن الدين.',['awqafRukniyyaSaha','ruknAlDinEncyclopedia']],
    ['تشهد أسماء البساتين والمعالم على شبكة السقاية والعمران. ويرد ركن الدين كوحدة معاصرة في التقرير الإداري؛ وتُقرأ حدوده الحديثة مع الخريطة المختصة عند استخدام أرقامها في دراسة الحي التاريخي.',['ruknAlDinEncyclopedia','bianquisBranches','damascusEUAACityDistricts']]
  ]),
  study('said-pasha-shamdin-mosque-and-name','سعيد باشا شمدين بين الجامع واسم الساحة','ottoman',family,'تحفظ الدراسة اسم صاحب الجامع وأثره المكاني الموثق، وتفصل ذلك عن إثبات فروع الأسرة.',['said-shamdin-mosque','rukn-al-din-damascus','rukniyya-madrasa'],[
    ['تسمي موسوعة الآثار سعيد باشا شمدين من أعيان دمشق في عهد عبد الحميد الثاني، وتؤرخ الجامع المرتبط به بسنة ١٣٠٩هـ. ويسجل دليل الأوقاف الجامع في حي أسد الدين من ركن الدين.',['ruknAlDinEncyclopedia','awqafSaidPashaShamdin']],
    ['تظهر ساحة شمدين في وصف مستقل للمدرسة الركنية عند قناة يزيد. تشير الإحالتان إلى اسم محفوظ في معلمين مرتبطين بالحي، أحدهما الجامع والآخر الساحة التي تُوصف من خلالها مدرسة أقدم.',['awqafRukniyyaSaha','awqafSaidPashaShamdin']],
    ['يمكن الربط بين صيغتي شمدين وشمس الدين في حدود تفسير مدخل الموسوعة. وتحتاج صلات أهل البيت ووظيفة كل فرد وسنة الانتقال إلى قيد يعيّن الشخص والواقعة بالاسم.',['ruknAlDinEncyclopedia','awqafSaidPashaShamdin']]
  ],{families:['shamdin-rukn-al-din-family']}),
  study('abd-al-qadir-bursa-beirut-damascus-dates','من بورصة إلى دمشق في روايات إقامة الأمير عبد القادر','ottoman',population,'تقارن المادة تاريخ الإذن بالانتقال وتاريخ الوصول كما وردا في مصادر مختلفة.',['damascus','abd-al-qadir-al-naqib-lane','old-city'],[
    ['تضع الموسوعة العربية إقامة الأمير عبد القادر في بورصة بعد إطلاق سراحه من فرنسا، وتؤرخ سماح السلطان له بالانتقال إثر زلازل سنة ١٨٥٥. ثم تذكر وصوله مع رفاقه إلى بيروت في تشرين الثاني ١٨٥٦ ومنها إلى دمشق.',['abdQadirDamascusArabic']],
    ['تضع الدراسة الحديثة عن وضع المهاجرين الجزائريين الاستقرار في دمشق سنة ١٨٥٥. ويفيد بحث جامعة كيبيك في مونتريال في تتبع دور الإجراءات العثمانية خلال مسار إقامته.',['algerianDamascusOttomanPetitions','abdQadirOttomanItinerary']],
    ['يحفظ ملف الأسرة اختلاف التاريخين. ويسجل لاحقًا اجتماعاته العلمية في دار العمارة ومواضع من المدينة، مع ترك تسوية الاختلاف إلى رسالة مؤرخة أو سجل مرور أو استقبال يمكن قراءته.',['abdQadirDamascusArabic','abdQadirOttomanItinerary']]
  ],qadir),
  study('abd-al-qadir-al-naqib-refuge-1860','زقاق النقيب في روايات الإيواء بدمشق سنة ١٨٦٠','ottoman',population,'توثق الدراسة استعمال البيوت للإيواء في زقاق النقيب وتحدد مسار التحقيق في الروايات.',['abd-al-qadir-al-naqib-lane','old-city','damascus-citadel'],[
    ['تذكر ترجمة عبد القادر الجزائري فتح داره وبيوت أقاربه وبعض جيرانه في زقاق النقيب لإيواء مسيحيين أثناء أحداث ١٨٦٠. ويربط الخبر زقاقًا بعينه بشبكة إقامة مؤقتة من البيوت.',['abdQadirDamascusArabic']],
    ['يعرف فهرس أوراق القنصل مكسيم أوتري أخبارًا عن تلك الأحداث في دمشق وموضوعات تتصل بالأمير. ويؤرخ الفهرس فترة عمله في دمشق ويتيح مسارًا لمراجعة الرسائل عند إتاحتها.',['outreyDamascusPapers']],
    ['تتضمن دراسة الهجرة الجزائرية رسالة إدارية من نيسان ١٨٦١ تعرّف فئة من الجزائريين الذين عادوا بعد الأحداث. وتُثبت وقائع الإيواء بمصادرها الخاصة، فيما يختص رقم الرسالة اللاحقة بمن شملتهم إجراءات العودة.',['algerianEmigrationDocumentation','abdQadirDamascusArabic']]
  ],qadir),
  study('amir-ali-abd-al-qadir-land-petition-1895','رسالة الأمير علي بن عبد القادر عن أرض المهاجرين سنة ١٨٩٥','ottoman','الحكم والإدارة والسياسة','تحفظ رسالة عائلية–إدارية صلة بيت في دمشق بطلب تخصيص أرض ومرحلة ولاية القنيطرة.',['abd-al-qadir-al-naqib-lane','damascus','qunaytira-ottoman-district'],[
    ['تقرأ سلمى حرقال مراسلة من تموز ١٨٩٥ أخبر فيها الأمير علي أخويه محمدًا ومحيي الدين بمشكلة جماعة من المهاجرين الجزائريين. وكان الوالي السابق رؤوف باشا قد وعد الجماعة بالأرض بحسب خلاصة الرسالة.',['algerianDamascusOttomanPetitions']],
    ['ترجم الأخوان الرسالة إلى التركية العثمانية وقدّماها إلى ديوان السلطان، فبدأ بحث رسمي. وتؤرخ الدراسة تعيين الأمير علي قائمقامًا للقنيطرة في ١٨٩٦ وتصف إقامته في دمشق.',['algerianDamascusOttomanPetitions']],
    ['يفيد تتابع المراسلة والترجمة وفتح البحث في توثيق مراحل طلب الأرض ووساطة القريبين. ويظل إتمام نقل الملكية بحاجة إلى قيد تخصيص أو تسجيل مستقل عن الشكوى.',['algerianDamascusOttomanPetitions','algerianEmigrationDocumentation']]
  ],qadir),
  study('jafar-al-hasani-hawsh-balas-and-museum','جعفر الحسني من حوش بلاس إلى المتحف الوطني','modern',family,'تقارن الدراسة صيغ الاسم وتربط تعليم جعفر وعودة أسرته بمراحل العمل المتحفي.',['hawsh-balas-damascus','damascus-national-museum','damascus'],[
    ['تضع موسوعة الآثار ولادة جعفر في حوش بلاس سنة ١٨٩٥، وتذكر تعليمه الابتدائي في دمشق والثانوي في بيروت. وتسميه الموسوعة العربية جعفر بن طاهر بن أحمد بن الأمير عبد القادر.',['jafarNationalMuseumBiography','jafarHasaniBiography']],
    ['تذكر سيرة الآثار انتقال العائلة إلى بورصة في الحرب العالمية الأولى وعودة جعفر إلى دمشق، وتربط تعيينه أمينًا للمتحف العربي بسنة ١٩٢٠. ثم تضع دراسته في مدرسة اللوفر بين إيفاده سنة ١٩٢١ وحصوله على الشهادة سنة ١٩٢٤.',['jafarNationalMuseumBiography','jafarHasaniBiography']],
    ['تؤرخ السيرة تولّيه إدارة المتحف الوطني سنة ١٩٢٨، وتذكر إعداد دليل لمقتنياته سنة ١٩٣٠. ويُحفظ الاسم الكامل في ملف الأسرة، مع الإشارة إلى اختصار سلسلة الاسم في ترجمة الآثار.',['jafarNationalMuseumBiography','jafarHasaniBiography']]
  ],qadir),
  study('nuri-shaalan-house-purchase-and-residence','دار نوري الشعلان بين البساتين والمضافة','modern',family,'يتتبع البحث تاريخ الانتقال إلى الدار وأدوارها الاجتماعية من خلال مقابلة عائلية ومشروع بحثي.',['shaalan-house-damascus','shaalan-district','damascus'],[
    ['يروي نواف في مقابلة سنة ٢٠٠٩، وفق نشر دون شاتي، أن جدّه نوري اشترى دارًا وسط البساتين في زمن قدوم فيصل إلى دمشق. وتربط الدراسة العقار ببيع من ياسين الهاشمي وتورد إقامة أفراد البيت فيه في ١٩٢٠.',['chattyShaalanHouse','chattyShaalanProject']],
    ['يفرق وصف شاتي بين حركة الأمير بين دار دمشق وعدرا والبادية وبين إقامة أسرته في الدار. وتذكر المضافة بوصفها مكان لقاء لأهالي الحي والتجار، فتظهر وظائف للبيت تتجاوز إقامة مالكه فيه.',['chattyShaalanHouse']],
    ['اعتمد مشروع الشعلان على خرائط عقارية وشهادات ميدانية. ويسجل الأرشيف توقيت الشراء كما ورد في الرواية، ويمكن تعيين يوم البيع ومساحة ما انتقل من البساتين إذا توفر سجل العقار.',['chattyShaalanProject','chattyShaalanHouse']]
  ],{families:['nuri-shaalan-damascus-household']}),
  study('shanawani-mosque-and-apartment-plots','جامع الشنواني وعقارات السكن حول الشعلان','modern',family,'تربط روايات الحي بين بيع قطع لبناء الجامع وظهور مبانٍ سكنية مؤجرة.',['shanawani-mosque-shaalan','shaalan-district','salihiyya'],[
    ['تضع دون شاتي بيع قطع من أرض الشنواني وتمويل جامع الأسرة في مدة تقارب ١٩٢٢–١٩٢٤. وتصف امتداد ممرات ضيقة من خط ترام الصالحية نحو الجامع وظهور تسمية زقاق الأرمن في هذا السياق.',['chattyShanawaniHousing','chattyShaalanProject']],
    ['يعرض البحث مباني الشقق التي أقيمت في أجزاء من القطاع، ويورد عن أحد أفراد الأسرة خبر تعاقب مستأجرين في المباني في عهد الانتداب وبعده. تُحفظ الإفادة بوصفها رواية مباشرة عن السكن.',['chattyShanawaniHousing']],
    ['تقدم رواية الجامع وتسمية الممر قرائن على التحول العمراني. وتحتاج قراءة الحدود الكاملة للأرض وتعيين نص الوقف إلى معاملة أو رقم قطعة من طبعة المسح المقابلة.',['chattyShaalanProject','chattyShanawaniHousing','damascusPlan1939']]
  ],{families:['shanawani-shaalan-family']}),
  study('sibki-houses-rentals-and-street-numbers','بيوت السبكي وأسماء الشوارع المرقمة في الشعلان','modern',family,'توثق الدراسة منازل شمال الشعلان وذاكرة تجزئة البناء والإيجار في فترة الانتداب.',['sibki-housing-shaalan','shaalan-district','salihiyya'],[
    ['تصف دراسة شاتي منزلًا كبيرًا لآل السبكي شيدوه نحو سنة ١٩٠٠ بمحاذاة الطريق الذي مر عليه ترام الصالحية. وتتبع انتقال استعماله في زمن الانتداب وتذكر منزلًا آخر استأجرته جهة رسمية.',['chattySibkiBuildings','damascusTramLines1907']],
    ['يربط شاهد استُمع إليه في ٢٠٠٩ تسمية مجموعة شوارع مرقمة باسم الأسرة بمراحل فتح الطريق والبناء ثم تأجير البيوت. ويظهر في الدراسة اندماج قطاع السبكي والشعلان بحلول أواخر الثلاثينيات في الوصف المحلي.',['chattySibkiBuildings']],
    ['يحفظ دليل العائلات اسم الفرع الذي تناولته الدراسة ومكان النشاط. ويمكن مقابلة تسميات الشوارع المروية بفهرس القطع أو بخريطة مؤرخة عند التحقق من رقم كل منزل وتغير شاغليه.',['chattySibkiBuildings','chattyShaalanProject','damascusPlan1939']]
  ],{families:['sibki-shaalan-housing-family']})
];

export const neighborhoodMigrationEvents = [
  {year:'١٨٦٠م',label:'ذكر استخدام دور في زقاق النقيب لإيواء أسر',range:[1860,1860],refs:['abdQadirDamascusArabic','outreyDamascusPapers'],article:'abd-al-qadir-al-naqib-refuge-1860'},
  {year:'١٨٧٨م',label:'وصول مجموعات شركسية إلى الغوطة في التقارير والروايات',range:[1878,1878],refs:['chattyCircassianGhouta1878','chattyMarjSultanOral2006'],article:'circassian-arrivals-via-beirut-to-ghouta-1878'},
  {year:'١٨٩٥–١٩٠٠م',label:'مساكن الروملي وكريت في تواريخ نشأة المهاجرين',range:[1895,1900],refs:['kadahMuhajirinSettlement','moubayedMuhajirinPalaces'],article:'muhajirin-rumelia-and-crete-settlement-dates'},
  {year:'١٨٩٥م',label:'مراسلة الأمير علي في شأن أرض مهاجرين جزائريين',range:[1895,1895],refs:['algerianDamascusOttomanPetitions'],article:'amir-ali-abd-al-qadir-land-petition-1895'},
  {year:'١٩٢٠م',label:'استقرار أسرة نوري الشعلان في الدار في قراءة شاتي',range:[1920,1920],refs:['chattyShaalanHouse'],article:'nuri-shaalan-house-purchase-and-residence'},
  {year:'١٩٢٨م',label:'تولي جعفر الحسني إدارة المتحف الوطني',range:[1928,1928],refs:['jafarNationalMuseumBiography'],article:'jafar-al-hasani-hawsh-balas-and-museum'}
];
