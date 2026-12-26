const weber = 'https://refubium.fu-berlin.de/bitstream/handle/fub188/13795/12_13-WeberDamascus-Katalog4-GesuBisHotel.pdf?isAllowed=y&sequence=13';
const mission = 'https://whc.unesco.org/document/100687';
const commons = 'https://commons.wikimedia.org/wiki/File:';
const city = 'damascus';
const marjeh = 'sahat-al-marjeh';
const museum = 'damascus-national-museum';
const yali = 'yalbugha-mamluk-site';
const portal = 'yalbugha-east-portal-museum';
const currentYali = 'yalbugha-mosque-reopened-2014';
const complex = 'yalbugha-commercial-complex';
const tankiz = 'tankiz-mosque-al-nasr';
const victoria = 'victoria-first-hotel-amerika';
const grand = 'victoria-grand-hayek-parcel';
const third = 'victoria-hotel-263-west';
const bridge = 'victoria-bridge-barada';
const faisal = 'king-faisal-street-heritage-corridor';

export const vanishedLandmarkSources = {
  archnetYalbugha3726:['آرك نت، جامع يلبغا المملوكي في المرجة','https://www.archnet.org/sites/3726','بطاقة 3726، وصف الحرم والصحن والبوابات، وتأريخ الفهرس للجامع والهدم ونقل الباب إلى المتحف.'],
  ibnKathirYalbugha747:['ابن كثير، البداية والنهاية، أعمال جامع يلبغا تحت القلعة','https://download.almohsinlibrary.com/HIST/HIST286.pdf#page=192','خبر ذي الحجة سنة ٧٤٧هـ، بناء الجامع وتحضير موضعه تحت القلعة، وفق الترقيم الرقمي.'],
  yalbughaNuaimiUnderCitadel:['النعيمي، الدارس في تاريخ المدارس، جامع يلبغا','https://ablibrary.net/book_content/b/9878/326?lang=en','ذكر موضع الجامع عند بردى تحت القلعة، ونقول عن نشأة المعلم في القرن الثامن الهجري.'],
  yalbughaDatingReadings:['وُلد في دمشق، تأريخ جامع يلبغا بين سوفاجيه وهرتسفلد والريحاوي','https://bornindamascus.blogspot.com/2026/10/blog-post_25.html','قراءة مقابلة منشورة في ٢٠٢٦، عن خشب المنبر والوجهين ٦٦٢ و٧٦٢هـ وخبر الإنشاء ٧٤٧–٧٤٨هـ.'],
  yalbughaDamascusJawamiStudy:['عماد الأرمشي، جامع يلبغا','https://www.naseemalsham.com/uploads/Component/word%20new/Arabic/Mosques/2014/Jame3_Yalbogha/Jame3_Yalbogha.pdf#page=12','تعقيب على زوال الجامع ونقل زخارفه ومواد المكتبة، ووصف مشروع إعادة البناء وقت إعداد المسودة.'],
  yalbughaDemolition1974:['كَم سوريا، بطاقة جامع يلبغا','https://comesyria.com/ar/amakin/jami-yalbugha','يؤرخ هدم الجامع المملوكي في ١٩٧٤ وافتتاح الجامع المبني لاحقًا في ٢٠١٤.'],
  yalbughaAwqafOpening2014:['أوقاف دمشق، الافتتاح الرسمي لجامع سيف الدين يلبغا','https://awqaf-damas.com/?category_id=34&id=2597&lang=ar&page=show_det','٢٧ تشرين الأول ٢٠١٤. خبر انتهاء أعمال الجامع وإزاحة ستار لوحة الافتتاح.'],
  yalbughaComplexEnab2018:['عنب بلدي، مجمع يلبغا والاستثمار سنة ٢٠١٨','https://www.enabbaladi.net/242401/','يربط تاريخ المجمع بمشروعه الإنشائي وعروض الاستثمار، ويميز المجمع من المسجد الذي افتتح في ٢٠١٤.'],
  yalbughaComplexSana2026:['سانا، إعادة تأهيل مجمع يلبغا الوقفي','https://sana.sy/locals/2633533/','١٢ تشرين الثاني ٢٠٢٦. يعرض التصور المعلن لاستكمال المجمع، ومنها المكتبة وتغيير بعض مرافقه ومداخله.'],
  yalbugha2005Commons:['ويكيميديا كومنز، جامع يلبغا الحديث أثناء الإنشاء',commons+'Mosque_Under_Construction_(48689234).jpg','تصوير upyernoz، ٢٨ أيلول ٢٠٠٥، CC BY 2.0. واجهة قبل الإكساء.'],
  yalbugha2015Commons:['ويكيميديا كومنز، واجهة جامع سيف الدين يلبغا في ٢٠١٥',commons+'2015-05-08_جامع_سيف_الدين_يلبغا.jpg','تصوير عمر الحافظ، ٨ أيار ٢٠١٥، CC BY-SA 3.0. الواجهة المكتملة مع هيكل المجمع في الخلف.'],
  yalbughaModernCoordinate:['GeoNames، علامة جامع يلبغا الحديث','https://mapcarta.com/29206914','تعيين المبنى المعاصر قرب ٣٣٫٥١٣٢٨ شمالًا و٣٦٫٢٩٨٢١ شرقًا.'],
  dmasMuseumTransferBuildings:['المتحف الافتراضي للآثار السورية، متحف دمشق الوطني','https://virtual-museum-syria.org/damascus/?lang=ar','تاريخ نقل المتحف من العادلية وافتتاح القسم الأول سنة ١٩٣٦. يذكر نقل وإعادة تركيب أبنية أثرية لأغراض الحفظ.'],
  archnetTankiz1849:['آرك نت، جامع تنكز في شارع جمال باشا','https://www.archnet.org/sites/1849','بطاقة 1849، تأريخ الإنشاء، ووصف المئذنة والأعمدة والمحراب وعلاقة الصحن بمجرى بانياس.'],
  tankizAwqafPhases:['أوقاف دمشق، جامع تنكز في شارع النصر','https://www.awqaf-damas.com/?category_id=137&id=2641&lang=ar&page=show_det','العقار ١٠٣٦. تعيين جهة الجامع والمرجة، وتأريخ ٧١٧–٧١٨هـ وعودة الاستعمال الجامع بعد ١٩٣٧.'],
  tankizShihabiReuse:['قتيبة الشهابي، معجم دمشق التاريخي، جامع تنكز','https://lib.rafed.net/view.php?b_id=2777&page=19&type=c_fbook','خبر استعمال الثكنة والمدرسة الحربية ثم المحال والجامع، بحسب وصف المعجم.'],
  tankizMarjehPhoto1945:['ذاكرة التاريخ السوري، ساحة المرجة بعد ١٩٤٥','https://syrmh.com/2018/12/26/17098/','عنوان الفهرس يذكر ١٩٤٥ ويشرح النص أن اللقطة من مطلع الخمسينيات ويعين مئذنة تنكز وجوار دار البلدية.'],
  tankiz2008Commons:['ويكيميديا كومنز، واجهة جامع تنكز سنة ٢٠٠٨',commons+'Damascus_Tiniz_Mosque_5034.jpg','تصوير ديك أوسمان Dosseman، ٢٣ أيلول ٢٠٠٨، CC BY-SA 4.0. يظهر تكوين الواجهة من شارع النصر.'],
  tankizModernCoordinate:['ويكي بيانات، جامع تنكز','https://www.wikidata.org/wiki/Q12204319','علامة للمبنى الحديث، عند ٣٣٫٥١١٩٤ شمالًا و٣٦٫٢٩٧٥٠ شرقًا تقريبًا.'],
  archnetVictoria18125:['آرك نت، فندق فيكتوريا الأول','https://www.archnet.org/sites/18125','بطاقة 18125، نحو ١٨٨٢، حريق في عشرينيات القرن العشرين، ثم فندق عمر الخيام في الموضع.'],
  weberVictoria262:['شتيفان فيبر، فيكتوريا الأول والفندق الأمريكي، المدخل 262',weber+'#page=54','ص ٦٠١–٦٠٢، عقار VIII/3-412. يرجح ١٨٨٠–١٨٨٣، ويؤرخ تشييد عمر الخيام في ١٩٢٧.'],
  weberGrandVictoria232:['شتيفان فيبر، فيكتوريا الكبير، المدخل 232',weber+'#page=42','ص ٥٨٩، عقار VIII/3-947. تأسيس نحو ١٨٩٨–١٨٩٩، اسم قصر الرشيد، إزالة في ١٩٥٢ وبناية الحايك ١٩٥٣–١٩٥٥.'],
  weberVictoria263:['شتيفان فيبر، فندق فيكتوريا الثالث، المدخل 263',weber+'#page=55','ص ٦٠٢، نحو IV/6-1435. جهة غرب الفندق الكبير، احتمال مطابقته بالمدخل 235.'],
  weberTradeSchool235:['شتيفان فيبر، فندق لجنة مدرسة الصنائع، المدخل 235',weber+'#page=43','ص ٥٩٠، إحالة إلى المقتبس في ٢١ نيسان ١٩١١، يقابل فيكتوريا الكبير، وصلته بالفندق 263 محتملة.'],
  victoriaBridgeOldCommons:['ويكيميديا كومنز، صورة قديمة منسوبة إلى جسر فيكتوريا',commons+'VictoriaBridgeHotelDamascus.jpg','مصور غير معيّن، تنسب البطاقة اللقطة إلى سبعينيات القرن التاسع عشر وتصنفها في الملك العام. تأريخ الواجهة والجهة قيد المقارنة.'],
  victoriaHotel1928Guide:['جامعة بيرزيت، دليل رحلات سنة ١٩٢٨ يذكر فنادق دمشق','https://fada.birzeit.edu/bitstream/20.500.11889/8798/1/DS49.P2%201928.pdf#page=39','ص ٣٩ من النسخة الرقمية، تظهر تسمية Hôtel Victoria إلى جانب دمشق بالاس وغراند أوتيل دوريان.'],
  sanjakdarFireSuriyatna:['سوريتنا، حريق السنجقدار سنة ١٩٢٨ في الصحف','https://cdn.syrianprints.org/uploads/issue/pdf/404/souriatna_issue_60_11-11-2012.pdf#page=19','ص ١٩ الرقمية، استعادة حريق الحي من الصحافة، وفيها إحالة إلى المصور عدد ١٩٤، ٢٩ حزيران ١٩٢٨.'],
  unescoFaisalProposal2008:['اليونسكو وإيكوموس، دراسة مشروع شارع الملك فيصل',mission+'#page=25','البند 3.2.2، ص ٢٣ مطبوعة. عرض مشروع التوسع وخلفيته وموقعه خارج حدود التسجيل على السور.'],
  unescoFaisalCancellation2008:['اليونسكو وإيكوموس، إبلاغ البعثة بإلغاء مشروع شارع الملك فيصل',mission+'#page=26','ص ٢٤ مطبوعة. تميّز البعثة إلغاء المشروع من مكوّن ترميم الأسوار الذي كان مطروحًا للاستمرار.'],
  unescoFaisalBuffer2008:['اليونسكو وإيكوموس، تعريف المنطقة العازلة وتوصيات البعثة',mission+'#page=30','ص ٢٨ مطبوعة، يعيد التقرير تسجيل الإلغاء، ويرصد إعداد تحديد المنطقة العازلة.'],
  marjehRehabilitationSana2026:['سانا، تأهيل ساحة المرجة في تشرين الأول ٢٠٢٦','https://sana.sy/locals/2605638/','١٣ تشرين الأول ٢٠٢٦. أعمال أعلنتها المحافظة للمجاري والنوافير والأرصفة والإنارة ومحيط الساحة.']
};

export const vanishedLandmarkPlaces = [
  {id:yali,title:'جامع يلبغا المملوكي في المرجة',aliases:['الجامع السيفي','جامع يلبغا الناصري','Mosquée Yelborha'],description:'الجامع القديم على ضفة بردى. تحيل بطاقة الموضع إلى صورته في المصادر ووصفه وموضعه على خريطة ١٩٤٢.',refs:['archnetYalbugha3726','yalbughaNuaimiUnderCitadel','damascusPlan1942']},
  {id:portal,title:'باب صحن جامع يلبغا في المتحف الوطني',aliases:['بوابة يلبغا','بوابة جامع يلبغا الشرقية','باب يلبغا المنقول'],description:'الباب الشرقي الذي يسجل آرك نت عرضه في حديقة المتحف. تعيينه الجغرافي في الأرشيف على مستوى جهة الحفظ.',refs:['archnetYalbugha3726','dmasMuseumTransferBuildings']},
  {id:currentYali,title:'جامع يلبغا الحديث في المرجة',aliases:['جامع سيف الدين يلبغا','جامع يلبغا ٢٠١٤','Yalbugha Mosque'],description:'بناء افتتح سنة ٢٠١٤ في موضع الجامع، وتدل علامته الحديثة على المبنى الظاهر اليوم.',refs:['yalbughaAwqafOpening2014','yalbugha2015Commons','yalbughaModernCoordinate']},
  {id:complex,title:'مجمع يلبغا إلى جوار الجامع الحديث',aliases:['مجمع يلبغا','مجمع الباسل','Yalbugha complex'],description:'مشروع وقفي وتجاري تتعدد حالاته في المصادر منذ السبعينيات. تُقرأ كل دراسة عند تاريخ إعلانها وصورها.',refs:['yalbughaComplexEnab2018','yalbughaComplexSana2026']},
  {id:tankiz,title:'جامع تنكز في شارع النصر',aliases:['تنكز الناصري','جامع تنكز','Tiniz Mosque','Tankiz Mosque'],description:'مجمع مملوكي عرفت أجزاء منه تحولات وظيفية وإنشائية. العلامة للموقع الحديث.',refs:['archnetTankiz1849','tankizAwqafPhases','tankiz2008Commons','tankizModernCoordinate']},
  {id:victoria,title:'فندق فيكتوريا الأول وفندق أمريكا',aliases:['فيكتوريا الأول','أوتيل أمريكا','عمر الخيام','Victoria Hotel 262'],description:'المدخل 262 في جرد فيبر، في الموقع الذي يشغله بناء عمر الخيام المؤرخ في ١٩٢٧ وفق المصدر.',refs:['archnetVictoria18125','weberVictoria262']},
  {id:grand,title:'فندق فيكتوريا الكبير وقصر الرشيد في موضع بناية الحايك',aliases:['فيكتوريا الكبير','قصر الرشيد','Grandhotel Victoria','بناية الحايك'],description:'المدخل 232 في جرد فيبر. يحدد تعاقب الفندق وبناية الحايك على الموضع.',refs:['weberGrandVictoria232','tramVictoriaPhoto4913']},
  {id:third,title:'فندق فيكتوريا في الموضع الغربي عند فيبر',aliases:['فيكتوريا الثالث','فندق فيكتوريا 263'],description:'المدخل 263. يعيّن الجهة ويظل التطابق مع فندق لجنة الصنائع احتمالًا.',refs:['weberVictoria263','weberTradeSchool235']},
  {id:bridge,title:'جسر فيكتوريا على بردى في الصور والخرائط',aliases:['جسر فكتوريا','Pont Victoria','Victoria Bridge'],description:'معبر في مركز دمشق وردت تسميته في تصوير قديم وصور نقل من القرن العشرين. تُقرأ طبقات الجسر في زمن كل شاهد.',refs:['victoriaBridgeOldCommons','tramVictoriaPhoto4913','damascusPlan1942']},
  {id:faisal,title:'شارع الملك فيصل وحافة السور الشمالية في تقارير اليونسكو',aliases:['شارع الملك فيصل','مشروع شارع فيصل','King Faisal Street'],description:'محور على طرف المدينة المسوّرة، وصفته البعثة في سياق مقترح أُلغي وفق تقرير ٢٠٠٨.',refs:['unescoFaisalProposal2008','unescoFaisalCancellation2008','unescoFaisalBuffer2008']}
];

export const vanishedLandmarkCoordinates = {
  [currentYali]:[36.29821,33.51328],
  [tankiz]:[36.29750,33.51194]
};

export const vanishedLandmarkPhotos = [
  {id:'yalbugha-frame-2005',place:currentYali,file:'landmark-yalbugha-construction-2005.jpg',width:1024,height:1536,label:'جامع يلبغا الحديث أثناء البناء، ٢٠٠٥',alt:'هيكل جامع يلبغا أثناء الإنشاء، مع مئذنة وقبة خرسانيتين وكتلة المجمع خلفه',ref:'yalbugha2005Commons',artist:'upyernoz',license:'CC BY 2.0',licenseUrl:'https://creativecommons.org/licenses/by/2.0/',article:'yalbugha-construction-picture-september-2005'},
  {id:'yalbugha-front-2015',place:currentYali,file:'landmark-yalbugha-front-2015.jpg',width:960,height:960,label:'واجهة جامع يلبغا الحديث، ٢٠١٥',alt:'واجهة جامع يلبغا الحجرية وقبته بعد الإكساء مع مبنى المجمع الخرساني في الخلف',ref:'yalbugha2015Commons',artist:'عمر الحافظ',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/',article:'yalbugha-new-mosque-opening-2014-and-front-2015'},
  {id:'victoria-bridge-archival-view',place:bridge,file:'landmark-victoria-bridge-archive.jpg',width:486,height:453,label:'صورة أرشيفية منسوبة إلى جسر فيكتوريا',alt:'صورة قديمة بالأبيض والأسود لأشخاص على جسر أمام مجرى بردى، مع أشجار وأبنية في الخلف',ref:'victoriaBridgeOldCommons',artist:'مصور غير معيّن، رفعها هاني سيمو إلى فليكر',license:'الملك العام بحسب بطاقة الملف',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',article:'victoria-bridge-old-photograph-and-name-limit'},
  {id:'tankiz-view-2008',place:tankiz,file:'landmark-tankiz-front-2008.jpg',width:1280,height:1097,label:'واجهة جامع تنكز على شارع النصر، ٢٠٠٨',alt:'واجهة جامع تنكز من شارع النصر وفي أسفلها محال تجارية وتظهر مئذنتان',ref:'tankiz2008Commons',artist:'ديك أوسمان',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',article:'tankiz-street-level-shops-and-2008-facade'}
];

export const vanishedLandmarkKinds = [
  ['standing','بقاء أو إصلاح'],
  ['replaced','هدم أو بناء بديل'],
  ['moved','نقل عنصر'],
  ['use','تغيّر الاسم أو الوظيفة'],
  ['mapped','تعيين في خريطة أو صورة'],
  ['damage','أضرار موثقة'],
  ['proposal','مشروع أو إعلان']
];

export const vanishedLandmarkStatuses = [
  ['documented','مثبت في الشاهد'],
  ['disputed','روايات أو تواريخ مختلفة'],
  ['bounded','تعيين محدود']
];

const buildings = 'الآثار والعمارة';
const urban = 'الأحياء والعمران';
const memory = 'السكان والهجرات والذاكرة';
const diplomacy = 'الحكم والإدارة والسياسة';
const trade = 'الحرف والأسواق والتجارة';
const water = 'المياه والغوطة والبيئة';
const article = (id,title,era,axis,summary,places,paragraphs) =>
  ({id,title,era,axis,summary,places,paragraphs,batch:23});

export const vanishedLandmarkStudies = [
  article("yalbugha-747-under-citadel-chronicle-of-construction","بناء جامع يلبغا تحت القلعة في خبر ذي الحجة ٧٤٧هـ","medieval",buildings,"يثبت ورود خبر العمل في الجامع تحت القلعة، ويقيد دلالته بتاريخ الحدث.",["yalbugha-mamluk-site","sahat-al-marjeh"],[
    ["يسجل ابن كثير في حوادث ذي الحجة ٧٤٧هـ عمل نائب الشام في الجامع تحت القلعة، وإزالة أبنية من الموضع قبيل البناء. يفيد ذكر العمل في تحديد مرحلة من الإنشاء داخل سنة معروفة.",["ibnKathirYalbugha747","yalbughaNuaimiUnderCitadel"]],
    ["يسمي النعيمي الجامع عند بردى تحت قلعة دمشق، فتظهر في الوثيقتين علاقة بالقلعة والنهر يمكن قراءتها مع خرائط لاحقة. تثبت العبارة المعاصرة للمشروع وقوع أعمال في المكان.",["ibnKathirYalbugha747","yalbughaNuaimiUnderCitadel"]],
    ["يربط الأرشيف ذلك ببطاقة الجامع المملوكي وبالرواية التي نسبت إليه اسم يلبغا. وتحتاج مراحل انتهاء العمل أول مرة أو التجديد بعده إلى تحديد من أخبار مستقلة.",["ibnKathirYalbugha747","yalbughaNuaimiUnderCitadel"]]
  ]),
  article("yalbugha-foundation-662-747-and-minbar-reading","بين ٦٦٢ و٧٤٧هـ في تأريخ جامع يلبغا","medieval",buildings,"يوازن تأريخ فهرس الموقع وخبر الإنشاء وقراءتين للكتابة على الخشب.",["yalbugha-mamluk-site","sahat-al-marjeh"],[
    ["تعطي بطاقة آرك نت سنة ٦٦٢هـ للجامع. وتعرض قراءة منشورة في ٢٠٢٦ أصل هذا الوجه في اعتماد سوفاجيه على نص مرتبط بالمنبر، وتنقل أن هرتسفلد رأى احتمال قراءة مئات مختلفة في الكتابة.",["archnetYalbugha3726","ibnKathirYalbugha747"]],
    ["يسجل ابن كثير عملًا واسعًا في موضع الجامع سنة ٧٤٧هـ، ويورد تخصص الأخبار في مرحلة الإنشاء. وتعطي المقابلة بين الخبر والكتابة احتمال اختلاف تاريخ تدخل معماري عن تاريخ الخشب أو قراءته.",["archnetYalbugha3726","ibnKathirYalbugha747","yalbughaDatingReadings"]],
    ["يدوّن سجل المعالم هذه السنوات مع مرجع كل واحدة. ويظل توحيدها في تسلسل واحد مرهونًا بصورة موثوقة للكتابة، والتحقق من الأصل الذي قرأه كل باحث.",["ibnKathirYalbugha747","yalbughaDatingReadings"]]
  ]),
  article("yalbugha-old-courtyard-three-portals-and-prayer-hall","تخطيط جامع يلبغا القديم بين الصحن والقبلية","medieval",buildings,"يحدد علاقة الصحن بثلاث بوابات وبالقبلية في وصف المبنى التاريخي.",["yalbugha-mamluk-site","yalbugha-east-portal-museum"],[
    ["يصف آرك نت حرمًا مستطيلاً يفتح على صحن شمالي. وترد ثلاثة مداخل ذات مقرنصات على الجوانب الشرقي والشمالي والغربي، مع غرف مرتبطة بالصحن.",["archnetYalbugha3726","damascusPlan1942"]],
    ["يعين الوصف للمئذنة جهة من جدار الصحن، ويذكر فتحات عديدة تمرر إلى القبلية. تفيد هذه العلاقة في قراءة وظيفة الباب الشرقي وموقعه داخل المجموعة القديمة.",["archnetYalbugha3726","damascusPlan1942"]],
    ["تسمي خريطة ١٩٤٢ الجامع وتظهر كتلته في المدينة. ويقدم الوصف المعماري تفصيلًا داخليًا يتجاوز ما تسمح به خريطة بمقياس ١:١٠٬٠٠٠.",["archnetYalbugha3726","damascusPlan1942"]]
  ]),
  article("yalbugha-east-portal-national-museum-transfer","الباب الشرقي لجامع يلبغا من الصحن إلى المتحف","modern",buildings,"يتتبع عنصرًا نُقل من الجامع المملوكي ويحدّد جهة حفظه.",["yalbugha-east-portal-museum","damascus-national-museum"],[
    ["تسمي بطاقة آرك نت المدخل الشرقي للصحن عنصرًا محفوظًا من الجامع القديم، وتضع عرضه في حديقة المتحف الوطني. هذه إحالة إلى عنصر معماري قائم على حدة بعد تفكيك المبنى.",["archnetYalbugha3726","dmasMuseumTransferBuildings"]],
    ["تصف البطاقة تناوب الحجر البازلتي والحجري الفاتح وعقد المقرنصات وزخرفة أعلى المدخل. يمكن لهذه التفاصيل أن تعين التحقق من الهوية في صورة واضحة للباب المحفوظ.",["archnetYalbugha3726","dmasMuseumTransferBuildings","yalbughaDamascusJawamiStudy"]],
    ["يعرف المتحف أيضًا إعادة تركيب أبنية أو عناصر من مواقع أثرية أخرى. وتعرض بطاقة الأطلس المتحف بوصفه جهة الحفظ، مع بقاء تعيين الموضع الدقيق للباب داخل الحديقة منوطًا بدليل عرض مفصل.",["dmasMuseumTransferBuildings","yalbughaDamascusJawamiStudy"]]
  ]),
  article("yalbugha-two-removal-dates-1974-and-1975","هدم جامع يلبغا القديم بين روايتي ١٩٧٤ و١٩٧٥","modern",urban,"يسجل اختلاف سنة الهدم المنشورة مع الفصل الزمني عن افتتاح المبنى اللاحق.",["yalbugha-mamluk-site","yalbugha-mosque-reopened-2014"],[
    ["تضع بطاقة آرك نت إزالة المبنى المملوكي في ١٩٧٥، بينما تؤرخها بطاقة معلم أخرى في ١٩٧٤. يتفق الشاهدان على حدوث زوال للمبنى القديم وقيام بناء لاحق يحمل الاسم.",["archnetYalbugha3726","yalbughaDemolition1974"]],
    ["قد تتعلق التواريخ المختلفة ببدء التفكيك أو نهايته أو بإجراء تنظيمي، لكن المواد المتاحة هنا تقصر الإثبات على اختلاف التأريخ. لذلك ترد السنتان مع الإحالة دون دمجهما في يوم مفترض.",["archnetYalbugha3726","yalbughaDemolition1974","yalbughaAwqafOpening2014"]],
    ["يثبت خبر الأوقاف افتتاح المبنى الحديث في تشرين الأول ٢٠١٤. يحدد ذلك نهاية مرحلة مختلفة عن واقعة الهدم، ويمكن إدراج مخطط أعمال أصلي إذا ظهر لتفصيل تلك المرحلة.",["yalbughaDemolition1974","yalbughaAwqafOpening2014"]]
  ]),
  article("yalbugha-name-on-1942-map-yelborha","اسم يلبغا في موضعه على خريطة ١٩٤٢","modern",urban,"يحدد الاسم المطبوع في خريطة الانتداب وعلاقته بالساحة والنهر.",["yalbugha-mamluk-site","sahat-al-marjeh"],[
    ["تظهر تسميـة Yelborha في ورقة أيار ١٩٤٢ مع علامة مسجد فوق موضع المرجة. ويظهر بردى باللون الأزرق جنوب الموضع نحو ساحة المرجة المبينة باسمها.",["damascusPlan1942","archnetYalbugha3726"]],
    ["تسمح الخريطة بمقابلة وصف آرك نت للموضع قرب الساحة وغربي القلعة. وتفصل علامة الورقة عن علامة الجامع الجديد في المرجع المعاصر.",["damascusPlan1942","archnetYalbugha3726"]],
    ["يقع موضع العلامة على تعريف المعلم في الطبعة التاريخية، ويُنسب المقياس إلى أصلها. ولتحديد كل متر من حدود العقار يحتاج الأرشيف إلى مخطط مساحي أوسع مقياسًا.",["damascusPlan1942","archnetYalbugha3726"]]
  ]),
  article("yalbugha-construction-picture-september-2005","هيكل جامع يلبغا الحديث في لقطة أيلول ٢٠٠٥","current",buildings,"يوثق منظر المئذنة والقبة وإطارات البناء قبل الإكساء.",["yalbugha-mosque-reopened-2014","yalbugha-commercial-complex"],[
    ["تظهر صورة أيلول ٢٠٠٥ القبة والهيكل العمودي قبل إكساء الجامع. تظهر إلى جواره طبقات خرسانية من كتلة أخرى أكبر، مما يساعد على تمييز مبنى الصلاة من جواره الإنشائي.",["yalbugha2005Commons","yalbugha2015Commons"]],
    ["في صورة ٢٠١٥ تظهر الواجهة مكسوة وتنتهي المئذنة بتفاصيل إضافية، مع استمرار ظهور الهيكل الطابقي خلف البناء. تقارن البطاقة ما تسجله كل صورة عند تاريخها.",["yalbugha2005Commons","yalbugha2015Commons"]],
    ["يعرض الأرشيف الصورتين مع بيانات المصور والترخيص. يختلف موضع التصوير وإطاره، ولذلك تقارن الدراسة السمات الظاهرة دون استخدام الصورة لقياس فروق هندسية دقيقة.",["yalbugha2005Commons","yalbugha2015Commons"]]
  ]),
  article("yalbugha-new-mosque-opening-2014-and-front-2015","لوحة افتتاح جامع يلبغا في ٢٠١٤ وصورته في ٢٠١٥","current",buildings,"يربط خبر الأوقاف بعد انتهاء الإكساء بصورة مبكرة للبناء المكتمل.",["yalbugha-mosque-reopened-2014","sahat-al-marjeh"],[
    ["تؤرخ مديرية الأوقاف الافتتاح في المرجة بيوم ٢٧ تشرين الأول ٢٠١٤. ويذكر الخبر أن الاحتفال أعقب أعمال إعادة البناء والإكساء ويسجل إزاحة الستار عن لوحة تؤرخ المناسبة.",["yalbughaAwqafOpening2014","yalbugha2015Commons"]],
    ["تظهر لقطة عمر الحافظ في أيار ٢٠١٥ الواجهة الحجرية والقبة والمئذنة أمام المجمع. تقدم الصورة شاهدًا بصريًا مؤرخًا يتلو إعلان الافتتاح بنحو نصف سنة.",["yalbughaAwqafOpening2014","yalbugha2015Commons"]],
    ["يوثق الخبر افتتاح مبنى الجامع في هذا التاريخ، بينما تظهر للمجمع المجاور مسارات أخرى من العمل والتجهيز. تظل بطاقة كل مبنى مرتبطة بشواهدها التي تصرح بمرحلة العمل.",["yalbughaAwqafOpening2014","yalbugha2015Commons"]]
  ]),
  article("yalbugha-complex-2018-2026-use-announcements","مجمّع يلبغا بين ملف ٢٠١٨ وتصوّر إعادة التأهيل في ٢٠٢٦","current",urban,"يميز مقترحات إعادة التوظيف من حالة العمل في الجامع المجاور.",["yalbugha-commercial-complex","yalbugha-mosque-reopened-2014"],[
    ["تتناول تغطية ٢٠١٨ إعادة طرح مجمع يلبغا للاستعمال باسم يختلف عن بعض مسمياته السابقة. ويعالج التقرير المجمع التجاري ضمن ملف مستقل عن الجامع الذي افتتح في ٢٠١٤.",["yalbughaComplexEnab2018","yalbughaComplexSana2026"]],
    ["نشرت سانا في تشرين الثاني ٢٠٢٦ تصورًا عن استكمال المجمع وإعادة استعمال بعض المساحات وتحسين الوصول وإضافة مكتبة وقفية كبيرة. ترد هذه البنود في سياق العرض المعلن والمسابقة المعمارية المقترحة.",["yalbughaComplexEnab2018","yalbughaComplexSana2026","yalbughaAwqafOpening2014"]],
    ["يضع سجل المدينة نص الإعلان بجانب حالة المبنى الظاهرة في صور سابقة. وسيحتاج تحديث حالة كل مرفق إلى خبر إنجاز يصفه أو صورة تعيّن عمله بعد التنفيذ.",["yalbughaComplexSana2026","yalbughaAwqafOpening2014"]]
  ]),
  article("tankiz-foundation-717-and-building-completion-718","إنشاء جامع تنكز سنة ٧١٧هـ واكتمال البناء في ٧١٨هـ","medieval",buildings,"يقابل بدء المنشأة بتاريخ إكمالها ويفصلها عن دار التنكزية في البزورية.",["tankiz-mosque-al-nasr","tankiziyya-damascus"],[
    ["تؤرخ بطاقة آرك نت الجامع وتربته بسنة ٧١٧هـ. وتوضح مديرية أوقاف دمشق أن العمل بدأ في ٧١٧هـ واكتمل في ٧١٨هـ، مع ذكر منشآت مرتبطة بالجامع.",["archnetTankiz1849","tankizAwqafPhases"]],
    ["تُعرّف الأوقاف الجامع في العقار ١٠٣٦ في نطاق البحصة والسنجقدار، وتصف واجهته الجنوبية المطلة على شارع النصر. يفيد ذكر العقار في فصل المبنى من أعيان أخرى لها النسبة نفسها.",["archnetTankiz1849","tankizAwqafPhases","tankiziyyaSurvey"]],
    ["ترتبط دار القرآن والحديث التنكزية في البزورية بواقف يحمل الاسم نفسه. وتظهر كتابة مستقلة على دار البزورية ذات تاريخ آخر، لذا تحفظ الموسوعة لكل معلم عنوانه ودليله.",["tankizAwqafPhases","tankiziyyaSurvey"]]
  ]),
  article("tankiz-courtyard-minaret-and-reused-columns","صحن جامع تنكز ومئذنته والأعمدة المعاد استعمالها","medieval",buildings,"يعرض حدود وصف الأعمدة والصحن ومورد الماء دون تعميم البقاء على كل جزء.",["tankiz-mosque-al-nasr","nahr-banias"],[
    ["تمثل الأعمدة والتيجان التي يصفها آرك نت عناصر يربط بعضها بالمبنى السابق. وتحفظ الدراسة نسبة هذا التعيين إلى وصف الفهرس، وتربطها بتعدد أطوار المنشأة على الموضع.",["archnetTankiz1849","tankizAwqafPhases"]],
    ["يضع الوصف صحنًا شمال المصلى ومئذنة تتصل بجداره الشمالي، كما يذكر مرور بانياس تحت الصحن. يعطي ذلك صلة بين هندسة الحرم ومسار ماء كان يخترق وسط دمشق.",["archnetTankiz1849","tankizAwqafPhases"]],
    ["تعين بطاقة الأوقاف جهة المئذنة على المرجة وجهة الواجهة على شارع النصر. وتحتاج مقارنة وصف الأعمدة بحالتها الراهنة إلى مسح يحدد بقاء كل عنصر أو تغيّر موضعه.",["archnetTankiz1849","tankizAwqafPhases"]]
  ]),
  article("tankiz-military-school-to-mosque-1830s-1937","جامع تنكز من استعمال المدرسة الحربية إلى الصلاة ثانية","modern",buildings,"يفصل تغيير الاستعمال في زمن إبراهيم باشا من إخلاء المبنى في الانتداب.",["tankiz-mosque-al-nasr","sahat-al-marjeh"],[
    ["تضع بطاقة آرك نت تحويل المجمع إلى ثكنة ومدرسة حربية في عهد إبراهيم باشا بسنة ١٨٣٢. ينقل الشهابي تاريخ ١٨٣١ في خبره عن الثكنة. تحفظ الدراسة الرقمين بحسب نوع الإجراء الذي يذكره كل مرجع.",["archnetTankiz1849","tankizAwqafPhases"]],
    ["يصف خبر مديرية الأوقاف استمرار الاستعمال العسكري في عهد الانتداب إلى سنة ١٩٣٧، حين أخلي المبنى وعاد جامعًا بحسب روايته.",["archnetTankiz1849","tankizAwqafPhases","tankizShihabiReuse"]],
    ["عودة وظيفة الصلاة مرحلة يمكن تأريخها منفصلة عن فترات الترميم وتبديل الواجهة. يفيد المشهد اللاحق في تمييز ما يظهر منذ المؤسسة العسكرية مما تشكل بعد عودة الاستعمال الجامع.",["tankizAwqafPhases","tankizShihabiReuse"]]
  ]),
  article("tankiz-minaret-seen-after-1945-marjeh-photo","مئذنة تنكز في مشهد المرجة بعد أحداث ١٩٤٥","modern",memory,"يضبط فرق التاريخ بين عنوان البطاقة وزمن المشهد الذي تعيّنه.",["tankiz-mosque-al-nasr","sahat-al-marjeh"],[
    ["تحمل بطاقة الصورة عنوان المرجة ١٩٤٥، ويشرح النص أنها ملتقطة من الشرق إلى الغرب في مطلع الخمسينيات بعد الأضرار التي وقعت سنة ١٩٤٥. اختلاف الصيغتين يتعلق بالحدث وزمن تصوير أثره.",["tankizMarjehPhoto1945","archnetTankiz1849"]],
    ["يتعرف شارح الصورة إلى مئذنة تنكز في الخلفية بعد تضرر سقف الحرم. ويلائم هذا التعيين وصف آرك نت للمئذنة والتربة والبوابات بوصفها عناصر يتعين فحص بقائها كل على حدة.",["tankizMarjehPhoto1945","archnetTankiz1849"]],
    ["يحتفظ سجل الصور بالشرح وتقديره الزمني كما وردا. ومن شأن صورة مؤرخة في يوم الحدث أو وثيقة كشف المبنى أن تضيّق زمن حدوث التغييرات التي يصفها التعليق.",["tankizMarjehPhoto1945","archnetTankiz1849"]]
  ]),
  article("tankiz-street-level-shops-and-2008-facade","محال شارع النصر أسفل واجهة تنكز في وصف وصورة","current",buildings,"يقارن وصف بناء المحال مع ما يظهر في واجهة ٢٠٠٨.",["tankiz-mosque-al-nasr","damascus"],[
    ["يذكر الشهابي بناء صف من المحال ضمن مرحلة إعادة استعمال موضع جامع تنكز. تأتي الرواية في سياق إخلاء المدرسة الحربية وعودة الوظيفة الدينية وفق تسلسله.",["tankizShihabiReuse","tankiz2008Commons"]],
    ["تظهر صورة ديك أوسمان في ٢٣ أيلول ٢٠٠٨ واجهة شارع النصر ومحال مفتوحة في منسوب الطريق تحت النوافذ. تفيد اللقطة في إثبات اجتماع الاستعمال الديني والتجاري عند ذلك التاريخ.",["tankizShihabiReuse","tankiz2008Commons","tankizAwqafPhases"]],
    ["يعتمد تعيين عمر كل محل وأجزاء واجهة الجامع وتواريخ استبدالها على أعمال مساحية خاصة بالمبنى. وتجمع بطاقة الأطلس الشاهد المعجمي والصورة من دون نسبة كل تفصيل ظاهر إلى طور واحد.",["tankiz2008Commons","tankizAwqafPhases"]]
  ]),
  article("victoria-first-hotel-1880-1883-evidence-window","فندق فيكتوريا الأول بين ١٨٨٠ و١٨٨٣ في جرد فيبر","modern",trade,"يحدد نطاق إنشاء الفندق الأول ويقابله بتأريخ آرك نت التقريبي.",["victoria-first-hotel-amerika","victoria-bridge-barada"],[
    ["يضع فيبر إنشاء فندق فيكتوريا الأول بين عامي ١٨٨٠ و١٨٨٣، ويربطه ببيترو باوليتشيفيتش. يقابل ورود الفندق في رواية مؤرخة سنة ١٨٨٣ بخلو خريطة دليل ١٨٨٠ من اسمه.",["weberVictoria262","archnetVictoria18125"]],
    ["تعطي بطاقة آرك نت نحو ١٨٨٢ تاريخًا تقريبيًا. يقع هذا التقدير داخل الفترة التي اقترحها فيبر، ويستفيد المعجم من إحالة كل منهما لتقييد زمن ظهوره.",["weberVictoria262","archnetVictoria18125"]],
    ["يدل رقم العقار في جرد فيبر على موضع هذه المرحلة داخل مجموعة فنادق قريبة. ويساعد معرّف الفندق على تمييزه من الفندق الكبير الذي حمل الاسم بعده.",["weberVictoria262","archnetVictoria18125"]]
  ]),
  article("victoria-first-hotel-to-amerika-readings","اسم فندق أمريكا في سجل فيكتوريا الأول","modern",trade,"يوثق تغير اسم الفندق الأول واستعماله في عهد فيصل قبل زواله.",["victoria-first-hotel-amerika","sahat-al-marjeh"],[
    ["يذكر فيبر أنه بعد إنشاء فيكتوريا الكبير حمل الفندق الأول اسم فندق أمريكا. ويقرأ في مراجعة أوصاف تلك المرحلة أن المبنى كان موضع لقاء لبعض موظفي الحكومة في عهد الملك فيصل.",["weberVictoria262","archnetVictoria18125"]],
    ["يورد المصدر اسم وديع الشماس مرتبطًا بملكية الفندق الذي عرف بأمريكا، ويسجل احتراقه في أوائل العشرينيات. وتتفق بطاقة آرك نت في وصف احتراق فيكتوريا الأول في عقد العشرينيات من دون تعيين سنة.",["weberVictoria262","archnetVictoria18125"]],
    ["يعرض السجل التحول في الاسم على الموضع نفسه. وتحتاج قراءة تاريخ مباشرة الفندق تحت الاسم الجديد وتعيين وقائع الحريق إلى وثائق يومية من زمنه.",["weberVictoria262","archnetVictoria18125"]]
  ]),
  article("omar-khayyam-hotel-1927-on-first-victoria-site","فندق عمر الخيام في موضع فيكتوريا الأول منذ ١٩٢٧","modern",urban,"يربط البناء اللاحق بعقار فيكتوريا الأول وينسب العمارة إلى مهندسها عند فيبر.",["victoria-first-hotel-amerika","victoria-bridge-barada"],[
    ["يذكر جرد فيبر تشييد بناء جديد في ١٩٢٧ على موضع فيكتوريا الأول، بعد احتراق الفندق الذي كان يعرف بأمريكا. وترد لعمر الخيام في الجرد تسميات فندقية أخرى.",["weberVictoria262","archnetVictoria18125"]],
    ["يربط الجرد البناء بسامي باشا مردم بك ويعين فريد طراد مهندسًا له. وتصف بطاقة آرك نت الفندق الجديد بالاسم نفسه في موقع المنشأة المحترقة.",["weberVictoria262","archnetVictoria18125"]],
    ["يقيد الأرشيف ١٩٢٧ سنةً للبناء اللاحق بالموقع، ولا يستعملها كتاريخ انقطاع جميع وظائف الضيافة في الجوار. يظل توثيق الإدارة الفندقية في سنة لاحقة محتاجًا إلى سجل يخصها.",["weberVictoria262","archnetVictoria18125"]]
  ]),
  article("grand-victoria-232-1898-photo-before-completion","تأريخ فيكتوريا الكبير بصور خريف ١٨٩٨ عند فيبر","modern",trade,"يتتبع تأريخ الفندق الكبير بظهور قوس الاستقبال في إحدى الصور.",["victoria-grand-hayek-parcel","victoria-bridge-barada"],[
    ["يستعمل فيبر لقطةً تظهر بناء الفندق الكبير قبل اكتماله مع قوس استقبال القيصر الألماني في خريف ١٨٩٨. ويذكر أن مبنى السراي الذي يؤرخه بعام ١٩٠٠ لا يظهر في المشهد.",["weberGrandVictoria232","weberVictoria262"]],
    ["يرجح الباحث افتتاح الفندق الكبير نحو ١٨٩٩، ويذكر احتمال نشوئه توسعةً إلى منشأة فندقية أقدم منسوبة إلى البصراوي، بحسب تسميات الدليل والبطاقة البريدية.",["weberGrandVictoria232","weberVictoria262"]],
    ["تربط بطاقة المعلم الصورة بالمبنى رقم ٢٣٢ في الجرد. وتظل اسمية الفندق الأول وإحالته رقم ٢٦٢ مستقلة عندما يُقرأ الطريق والجسر في الصورة.",["weberGrandVictoria232","weberVictoria262"]]
  ]),
  article("grand-victoria-hayek-1952-1955-replacement","من فيكتوريا الكبير وقصر الرشيد إلى بناية الحايك","modern",urban,"يثبت تعاقب هدم الفندق والبناء اللاحق ويقابله بصورة للترام في الجوار.",["victoria-grand-hayek-parcel","victoria-bridge-barada"],[
    ["يذكر الجرد اسم قصر الرشيد للفندق الكبير في مرحلة لاحقة. ووفق وصفه أزيلت أجزاء علوية في الأربعينيات، ثم انتهى هدمه في ١٩٥٢.",["weberGrandVictoria232","tramVictoriaPhoto4913"]],
    ["يؤرخ فيبر بناء الحايك في الموقع بين ١٩٥٣ و١٩٥٥، ويشير إلى بقاء أجزاء من صف المحال الممتد شرقًا خارج جسم الفندق. يحدد ذلك ما بقي من الجوار وقِطعته دون نسبة باقي المحال للمبنى بأكمله.",["weberGrandVictoria232","tramVictoriaPhoto4913"]],
    ["تسمّي بطاقة ٤٩١٣ بناية الحايك قرب جسر فيكتوريا في صورة للترام سنة ١٩٥٥. تقابل الصورة تاريخ ظهور المبنى اللاحق، وتعطي للسجل شاهدًا مستقلاً من زمنه.",["weberGrandVictoria232","tramVictoriaPhoto4913"]]
  ]),
  article("victoria-hotel-263-school-of-arts-hypothesis","موضع فندق فيكتوريا الثالث واحتمال صلته بمدرسة الصنائع","modern",trade,"يضبط موضعًا غربيًا واحتمال مطابقته لفندق لجنة الصنائع.",["victoria-hotel-263-west","victoria-grand-hayek-parcel"],[
    ["يستقل مدخل ٢٦٣ في جرد فيبر بفندق تظهر تسميته في صورة تاريخية نقلها الشهابي. يعيّن فيبر وجوده غرب فيكتوريا الكبير، ويصنّف المبنى ضمن ما زال.",["weberVictoria263","weberTradeSchool235"]],
    ["يسجل مدخل ٢٣٥ فندقًا للجنة مدرسة الصنائع في خبر المقتبس المؤرخ في ٢١ نيسان ١٩١١، ويضعه قبالة فيكتوريا الكبير. يورد فيبر إمكانية تطابق المنشأتين دون حسم.",["weberVictoria263","weberTradeSchool235"]],
    ["يحفظ الأطلس الموضع عند نطاق الجوار. ويحتاج تعيين المطابقة بين الرقمين إلى مقابلة البطاقة المصورة بمخطط القطع أو قراءة أوراق اللجنة.",["weberVictoria263","weberTradeSchool235"]]
  ]),
  article("victoria-and-orient-labels-on-1939-marjeh-map","فندقا فيكتوريا ودوريان في كتابة خريطة آذار ١٩٣٩","modern",urban,"يتتبع موضع كتابة الفندقين شمال بردى قرب المرجة.",["victoria-grand-hayek-parcel","sahat-al-marjeh"],[
    ["تظهر كتابة Hôtels Victoria et d’Orient شمال بردى وغربي المرجة في ورقة ١٩٣٩، قرب مواضع الطباعة التي تعين السراي وقصر العدل. سجلت علامة الأطلس موضع الكتابة كما تظهر على الورقة.",["damascusPlan1939","victoriaHotel1928Guide"]],
    ["يسمي دليل الرحلات المرقمن نسخةً من Hôtel Victoria وGrand Hôtel d’Orient ضمن فنادق دمشق سنة ١٩٢٨. يعطي ذلك شاهدًا آخر على تداول الاسمين في أدلة السفر، باختلاف ترتيب الأسماء فيهما.",["damascusPlan1939","victoriaHotel1928Guide","weberGrandVictoria232"]],
    ["تظل تسمية الفندق المطبوع قابلة للتدقيق على مستوى كل عقار بسجل فيبر، لأن اسم فيكتوريا كان يُطلق على أكثر من مبنى. يربط الدليل الموضع المطبوع بعنوان الدراسة التي تعالج هذا الالتباس.",["victoriaHotel1928Guide","weberGrandVictoria232"]]
  ]),
  article("victoria-bridge-old-photograph-and-name-limit","الصورة المتداولة لجسر فيكتوريا وما يثبته منظور بردى","modern",memory,"يفصل قراءة السمات الظاهرة من تأريخ اللقطة وهوية مبنى الفندق.",["victoria-bridge-barada","sahat-al-marjeh"],[
    ["تظهر في الصورة المتداولة جموع على جسر ومجرى مفتوح بين ضفتين. وتنسب بطاقة ويكيميديا اللقطة إلى جسر فيكتوريا وإلى سبعينيات القرن التاسع عشر دون تعيين المصور.",["victoriaBridgeOldCommons","weberVictoria262"]],
    ["تختلف دلالة تاريخ اللقطة عن تأريخ فندق فيكتوريا الأول الذي رجحه فيبر بين ١٨٨٠ و١٨٨٣. تحتاج نسبة مبنى ظاهر في الصورة إلى الفندق بعينه إلى مقابلة شواهد مستقلة؛ فالاسم يمكن استعماله في البطاقة للتعريف بالموضع المتعارف عليه.",["victoriaBridgeOldCommons","weberVictoria262","tramVictoriaPhoto4913"]],
    ["تُسجل صورة بناية الحايك سنة ١٩٥٥ لمرحلة أخرى قرب الجسر، وفيها قرينة على استمرار الاسم في وصف الجوار. ويظل فحص تغير جسم المعبر نفسه محتاجًا إلى وصف هندسي أو صور مؤرخة من الجهة نفسها.",["weberVictoria262","tramVictoriaPhoto4913"]]
  ]),
  article("king-faisal-street-2007-project-heritage-boundary","مشروع شارع الملك فيصل في إشعار كانون الثاني ٢٠٠٧","current",urban,"يسجل نطاق المشروع عند الحافة الشمالية وعلاقته بحد التسجيل العالمي.",["king-faisal-street-heritage-corridor","old-city"],[
    ["يذكر تقرير البعثة أن محافظة دمشق أبلغت مركز التراث العالمي في كانون الثاني ٢٠٠٧ بمشروع كبير يلامس الحد الشمالي للسور، ويتضمّن إزالة أجزاء من النسيج العمراني في محيط الشارع.",["unescoFaisalProposal2008","unescoFaisalBuffer2008"]],
    ["يصف التقرير هذا النسيج بوصفه متصلًا بالمدينة القديمة، بينما يضع جزء المشروع المعني خارج خط السور الذي يعيّن حدود التسجيل آنذاك. يقيّد الدليل حدود المناقشة بتاريخ التقرير.",["unescoFaisalProposal2008","unescoFaisalBuffer2008"]],
    ["تميز الدراسة بين الخطة المقترحة وتوثيق الزوال الفعلي لمعلم. تظهر الآثار المتوقعة للمشروع في تقييم البعثة، وتظل واقعة إزالة عقار بعينه بحاجة إلى سند يخصّه.",["unescoFaisalProposal2008","unescoFaisalBuffer2008"]]
  ]),
  article("king-faisal-street-2008-cancellation-and-wall-restoration","إلغاء مشروع شارع الملك فيصل وترميم السور في تقرير ٢٠٠٨","current",urban,"يحفظ ما بلغ البعثة عن إلغاء المشروع وما استثني في تصريح المحافظة.",["king-faisal-street-heritage-corridor","damascus-citadel"],[
    ["ذكر التقرير أن مشروع المسابقة السابق أوقف بينما كانت صيغة أخرى توصف بأنها قيد الإعداد عند زيارات سبقت بعثة نيسان. يحفظ الأرشيف كل وصف متعلق بالمرحلة التي صدر فيها.",["unescoFaisalProposal2008","unescoFaisalCancellation2008"]],
    ["أبلغ ممثل المحافظة البعثة المشتركة بإلغاء مشروع إعادة التطوير، مع استثناء الجزء المتعلق بترميم الأسوار من الإلغاء كما نقل التقرير.",["unescoFaisalProposal2008","unescoFaisalCancellation2008","unescoFaisalBuffer2008"]],
    ["يوثق التقرير صفة الإلغاء عند الزيارة. ويتطلب إثبات تاريخ أعمال ترميم السور اللاحقة الرجوع إلى سجل المشروع الخاص بها، على نحو مستقل عن المراسلات بشأن إلغاء التوسعة.",["unescoFaisalCancellation2008","unescoFaisalBuffer2008"]]
  ]),
  article("king-faisal-street-and-buffer-zone-2008-draft","شارع الملك فيصل والبحث عن نطاق حماية خارج السور","current",urban,"يبيّن حدود ما تثبته مسودة النطاق العازل وموقع الشارع في تقرير ٢٠٠٨.",["king-faisal-street-heritage-corridor","souk-sarouja-damascus"],[
    ["تتناول بعثة ٢٠٠٨ علاقة مشروع شارع الملك فيصل بين المدينة المسوّرة وأحيائها التاريخية الشمالية. وتربط ملاصقة الطريق للنسيج بمخاطر انفصال الكتل المحيطة عن المدينة القديمة.",["unescoFaisalProposal2008","unescoFaisalBuffer2008"]],
    ["أورد التقرير أن تحديد النطاق العازل كان آنذاك قيد الإعداد وأن مسودة أرفقت بتقرير كانون الثاني. يحفظ الأرشيف وصفها مرحلةً من العمل عند تاريخ البعثة.",["unescoFaisalProposal2008","unescoFaisalBuffer2008"]],
    ["يعرض دليل المواضع الشارع وعلاقته بالنسيج الشمالي بوصفهما نطاقًا وصفيًا. وتحدد أي مساحة دقيقة بالنص والخريطة المصدّق عليهما في سنة التسجيل المعنية.",["unescoFaisalProposal2008","unescoFaisalBuffer2008"]]
  ])
];

export const vanishedLandmarkEvidence = [
  ["standing","documented","yalbugha-747-under-citadel-chronicle-of-construction","ذو الحجة ٧٤٧هـ","يثبت ورود خبر العمل في الجامع تحت القلعة، ويقيد دلالته بتاريخ الحدث.","yalbugha-mamluk-site",["ibnKathirYalbugha747","yalbughaNuaimiUnderCitadel"]],
  ["standing","disputed","yalbugha-foundation-662-747-and-minbar-reading","٦٦٢، ٧٤٧–٧٤٨، ٧٦٢هـ","يوازن تأريخ فهرس الموقع وخبر الإنشاء وقراءتين للكتابة على الخشب.","yalbugha-mamluk-site",["archnetYalbugha3726","ibnKathirYalbugha747","yalbughaDatingReadings"]],
  ["standing","documented","yalbugha-old-courtyard-three-portals-and-prayer-hall","توصيف بطاقة 3726","يحدد علاقة الصحن بثلاث بوابات وبالقبلية في وصف المبنى التاريخي.","yalbugha-mamluk-site",["archnetYalbugha3726","damascusPlan1942"]],
  ["moved","documented","yalbugha-east-portal-national-museum-transfer","الصحن الشرقي · حديقة المتحف","يتتبع عنصرًا نُقل من الجامع المملوكي ويحدّد جهة حفظه.","yalbugha-east-portal-museum",["archnetYalbugha3726","dmasMuseumTransferBuildings","yalbughaDamascusJawamiStudy"]],
  ["replaced","disputed","yalbugha-two-removal-dates-1974-and-1975","١٩٧٤ و١٩٧٥","يسجل اختلاف سنة الهدم المنشورة مع الفصل الزمني عن افتتاح المبنى اللاحق.","yalbugha-mamluk-site",["archnetYalbugha3726","yalbughaDemolition1974","yalbughaAwqafOpening2014"]],
  ["mapped","documented","yalbugha-name-on-1942-map-yelborha","أيار ١٩٤٢ · ١:١٠٬٠٠٠","يحدد الاسم المطبوع في خريطة الانتداب وعلاقته بالساحة والنهر.","yalbugha-mamluk-site",["damascusPlan1942","archnetYalbugha3726"]],
  ["mapped","documented","yalbugha-construction-picture-september-2005","٢٨ أيلول ٢٠٠٥ · صورة upyernoz","يوثق منظر المئذنة والقبة وإطارات البناء قبل الإكساء.","yalbugha-mosque-reopened-2014",["yalbugha2005Commons","yalbugha2015Commons"]],
  ["replaced","documented","yalbugha-new-mosque-opening-2014-and-front-2015","٢٧ تشرين الأول ٢٠١٤ · ٨ أيار ٢٠١٥","يربط خبر الأوقاف بعد انتهاء الإكساء بصورة مبكرة للبناء المكتمل.","yalbugha-mosque-reopened-2014",["yalbughaAwqafOpening2014","yalbugha2015Commons"]],
  ["proposal","documented","yalbugha-complex-2018-2026-use-announcements","٢٠١٨ · ١٢ تشرين الثاني ٢٠٢٦","يميز مقترحات إعادة التوظيف من حالة العمل في الجامع المجاور.","yalbugha-commercial-complex",["yalbughaComplexEnab2018","yalbughaComplexSana2026","yalbughaAwqafOpening2014"]],
  ["standing","documented","tankiz-foundation-717-and-building-completion-718","٧١٧–٧١٨هـ · عقار ١٠٣٦","يقابل بدء المنشأة بتاريخ إكمالها ويفصلها عن دار التنكزية في البزورية.","tankiz-mosque-al-nasr",["archnetTankiz1849","tankizAwqafPhases","tankiziyyaSurvey"]],
  ["standing","documented","tankiz-courtyard-minaret-and-reused-columns","بطاقة 1849 · وصف معماري","يعرض حدود وصف الأعمدة والصحن ومورد الماء دون تعميم البقاء على كل جزء.","tankiz-mosque-al-nasr",["archnetTankiz1849","tankizAwqafPhases"]],
  ["use","disputed","tankiz-military-school-to-mosque-1830s-1937","١٨٣١–١٨٣٢ · ١٩٣٧","يفصل تغيير الاستعمال في زمن إبراهيم باشا من إخلاء المبنى في الانتداب.","tankiz-mosque-al-nasr",["archnetTankiz1849","tankizAwqafPhases","tankizShihabiReuse"]],
  ["mapped","bounded","tankiz-minaret-seen-after-1945-marjeh-photo","عنوان ١٩٤٥ · شرح اللقطة أوائل الخمسينيات","يضبط فرق التاريخ بين عنوان البطاقة وزمن المشهد الذي تعيّنه.","tankiz-mosque-al-nasr",["tankizMarjehPhoto1945","archnetTankiz1849"]],
  ["use","documented","tankiz-street-level-shops-and-2008-facade","٢٣ أيلول ٢٠٠٨ · صورة ديك أوسمان","يقارن وصف بناء المحال مع ما يظهر في واجهة ٢٠٠٨.","tankiz-mosque-al-nasr",["tankizShihabiReuse","tankiz2008Commons","tankizAwqafPhases"]],
  ["standing","documented","victoria-first-hotel-1880-1883-evidence-window","فيبر 262 · VIII/3-412","يحدد نطاق إنشاء الفندق الأول ويقابله بتأريخ آرك نت التقريبي.","victoria-first-hotel-amerika",["weberVictoria262","archnetVictoria18125"]],
  ["use","documented","victoria-first-hotel-to-amerika-readings","فيبر 262 · القرن العشرون المبكر","يوثق تغير اسم الفندق الأول واستعماله في عهد فيصل قبل زواله.","victoria-first-hotel-amerika",["weberVictoria262","archnetVictoria18125"]],
  ["replaced","documented","omar-khayyam-hotel-1927-on-first-victoria-site","١٩٢٧ · فيبر 262","يربط البناء اللاحق بعقار فيكتوريا الأول وينسب العمارة إلى مهندسها عند فيبر.","victoria-first-hotel-amerika",["weberVictoria262","archnetVictoria18125"]],
  ["mapped","documented","grand-victoria-232-1898-photo-before-completion","فيبر 232 · VIII/3-947","يتتبع تأريخ الفندق الكبير بظهور قوس الاستقبال في إحدى الصور.","victoria-grand-hayek-parcel",["weberGrandVictoria232","weberVictoria262"]],
  ["replaced","documented","grand-victoria-hayek-1952-1955-replacement","١٩٥٢ · ١٩٥٣–١٩٥٥","يثبت تعاقب هدم الفندق والبناء اللاحق ويقابله بصورة للترام في الجوار.","victoria-grand-hayek-parcel",["weberGrandVictoria232","tramVictoriaPhoto4913"]],
  ["mapped","bounded","victoria-hotel-263-school-of-arts-hypothesis","263 و235 · المقتبس ٢١ نيسان ١٩١١","يضبط موضعًا غربيًا واحتمال مطابقته لفندق لجنة الصنائع.","victoria-hotel-263-west",["weberVictoria263","weberTradeSchool235"]],
  ["mapped","documented","victoria-and-orient-labels-on-1939-marjeh-map","آذار ١٩٣٩ · Hôtels Victoria et d’Orient","يتتبع موضع كتابة الفندقين شمال بردى قرب المرجة.","victoria-grand-hayek-parcel",["damascusPlan1939","victoriaHotel1928Guide","weberGrandVictoria232"]],
  ["mapped","bounded","victoria-bridge-old-photograph-and-name-limit","بطاقة كومنز · قبل القرن العشرين على الأرجح","يفصل قراءة السمات الظاهرة من تأريخ اللقطة وهوية مبنى الفندق.","victoria-bridge-barada",["victoriaBridgeOldCommons","weberVictoria262","tramVictoriaPhoto4913"]],
  ["proposal","documented","king-faisal-street-2007-project-heritage-boundary","كانون الثاني ٢٠٠٧ · تقرير البعثة ص ٢٣","يسجل نطاق المشروع عند الحافة الشمالية وعلاقته بحد التسجيل العالمي.","king-faisal-street-heritage-corridor",["unescoFaisalProposal2008","unescoFaisalBuffer2008"]],
  ["proposal","documented","king-faisal-street-2008-cancellation-and-wall-restoration","٢٣–٢٩ نيسان ٢٠٠٨ · البند 3.2.2","يحفظ ما بلغ البعثة عن إلغاء المشروع وما استثني في تصريح المحافظة.","king-faisal-street-heritage-corridor",["unescoFaisalProposal2008","unescoFaisalCancellation2008","unescoFaisalBuffer2008"]],
  ["proposal","bounded","king-faisal-street-and-buffer-zone-2008-draft","٢٠٠٨ · خريطة النطاق العازل في النقاش","يبيّن حدود ما تثبته مسودة النطاق العازل وموقع الشارع في تقرير ٢٠٠٨.","king-faisal-street-heritage-corridor",["unescoFaisalProposal2008","unescoFaisalBuffer2008"]]
];

export const vanishedLandmarkEvents = [
  {year:"٧١٧–٧١٨هـ",label:"بدء إنشاء جامع تنكز واكتماله بحسب أوقاف دمشق",range:[1317,1318],refs:["tankizAwqafPhases","archnetTankiz1849"],article:"tankiz-foundation-717-and-building-completion-718"},
  {year:"ذو الحجة ٧٤٧هـ",label:"أعمال بناء جامع يلبغا تحت القلعة في خبر ابن كثير",range:[1347,1347],refs:["ibnKathirYalbugha747"],article:"yalbugha-747-under-citadel-chronicle-of-construction"},
  {year:"١٩٢٧م",label:"تشييد فندق عمر الخيام في موضع فيكتوريا الأول وفق جرد فيبر",range:[1927,1927],refs:["weberVictoria262","archnetVictoria18125"],article:"omar-khayyam-hotel-1927-on-first-victoria-site"},
  {year:"١٩٥٢م",label:"إزالة فندق فيكتوريا الكبير نهائيًا بحسب جرد فيبر",range:[1952,1952],refs:["weberGrandVictoria232"],article:"grand-victoria-hayek-1952-1955-replacement"},
  {year:"١٩٧٤–١٩٧٥م",label:"هدم جامع يلبغا المملوكي في تأريخين منشورين",range:[1974,1975],refs:["archnetYalbugha3726","yalbughaDemolition1974"],article:"yalbugha-two-removal-dates-1974-and-1975"},
  {year:"نيسان ٢٠٠٨",label:"إبلاغ بعثة اليونسكو وإيكوموس بإلغاء مشروع شارع الملك فيصل",range:[2008,2008],refs:["unescoFaisalCancellation2008"],article:"king-faisal-street-2008-cancellation-and-wall-restoration"},
  {year:"٢٧ تشرين الأول ٢٠١٤",label:"افتتاح جامع سيف الدين يلبغا الحديث في المرجة",range:[2014,2014],refs:["yalbughaAwqafOpening2014"],article:"yalbugha-new-mosque-opening-2014-and-front-2015"}
];
