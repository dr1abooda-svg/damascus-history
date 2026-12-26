import { streetCompletionSources, streetCompletionRecords, streetCompletionPlaces, streetCompletionCoordinates, streetCompletionAtlasGroups, streetCompletionAliases } from './twenty-ninth-batch-services-completion.mjs';

const city='damascus';
const marjeh='sahat-al-marjeh';
const family='العائلات والأعلام';
const service='النقل والخدمات والصحة';
const urban='الأحياء والعمران';
const southTerminal='damascus-south-terminal-thirtieth-street';
const freedomBridge='damascus-freedom-bridge-transit';
const thawraAxis='damascus-thawra-fayhaa-bridge-axis';
const sana=path=>'https://sana.sy/'+path;

const seven='sabaa-bahrat-square-damascus';
const azmaSquare='yusuf-al-azma-governorate-square-damascus';
const azmaHousehold='yusuf-and-layla-al-azma-damascus';
const nasr='nasr-street-damascus';
const baghdad='baghdad-street-city-axis';
const umayyad='umayyad-square-damascus-2024';
const ring='southern-ring-road-damascus';
const expo='damascus-exhibition-city-book-fair';
const airportRoad='damascus-airport-new-fairgrounds-road';
const makaser='douma-makaser-road';
const harastaMain='harasta-main-road-for-services';
const baramkeh='baramkeh-airport-bus-hub';
const sbeneh='sbeneh-water-purification-station';
const sur=(date,slug)=>new URL(date+'/'+slug+'/','https://syrmh.com/').href;

export const streetServiceSources={
  ...streetCompletionSources,
  historicSevenBasinsMonument:['التاريخ السوري المعاصر، نصب ديكاربانتيري في ساحة السبع بحرات',sur('2018/02/03','دمشق-النصب-التذكاري-للكابتن-ديكاربان'),'بطاقة صورة تاريخية من أواخر العشرينيات وتسمية الساحة باسم النصب في تلك المرحلة.'],
  damascusStreetNamesThawra:['صحيفة الثورة، وطن في مدينة وأسماء الشوارع','https://archive.thawra.sy/?p=479132','مقال عن التسميات يتناول ساحة التجريدة المغربية وامتداد تسمية شارع بغداد.'],
  sevenBasinsSquareCoordinate:['ماب كارتا، ساحة السبع بحرات في بيانات OpenStreetMap','https://mapcarta.com/W219102506','مرجع تقريبي للنقطة الوسطى في الساحة الحديثة.'],
  azmaSquareNamesEnab2018:['عنب بلدي، ساحة المحافظة وساحة يوسف العظمة في خبر واحد','https://www.enabbaladi.net/253690/','خبر أيلول ٢٠١٨ يربط الصيغتين بالمكان نفسه عند روايته تغيير حالة الساحة.'],
  azmaSquareBednarzPhoto1995:['ويكيميديا كومنز، ساحة يوسف العظمة في تصوير فالديمار بدنارتس','https://commons.wikimedia.org/wiki/File:Yusuf_al-Azma_Square,_Damascus_1995_01.jpg','أرّخ المصور اللقطة في ١٩٩٥ ورخصها CC BY-SA 4.0. عرضت هنا نسخة ويكيميديا بمقاس أصغر.'],
  azmaSquareCoordinate:['ماب كارتا، ساحة يوسف العظمة في دمشق','https://mapcarta.com/27630824','يعين موضع ساحة المحافظة المعروفة باسم ساحة يوسف العظمة في دليل الخرائط.'],
  yusufAzmaMemorialNarrative:['سعد القاسم، تمثال يوسف العظمة ومسار تمثالين',sur('2021/01/23','سعد-القاسم-تمثال-يوسف-العظمة'),'يميز التمثال الأول ومساره إلى دمشق عن التمثال المعروض لاحقًا في الساحة.'],
  yusufAzmaLaylaDecree1947:['الجريدة الرسمية، مرسوم ١٠٧٣ للسيدة ليلى بنت يوسف العظمة',sur('2019/11/08','مرسوم-تخصيص-مبلغ-مقطوع-للسيدة-ليلى-بنت'),'نص مرسوم ١٩ تشرين الأول ١٩٤٧ يحيل إلى قرار مجلس الوزراء في ١٨ منه ويصرح بالبنوة.'],
  umayyadSquarePhoto1962:['التاريخ السوري المعاصر، بطاقتا صورة لساحة الأمويين وأرض المعرض',sur('2017/09/14','ساحة-الأمويين-بدمشق-1962'),'يذكر النص اتجاهين مختلفين للصورتين، ويعين ١٩٦٢ لإحداهما.'],
  umayyadSquarePhoto1993:['أرشيف عمر البحرة، صورة لساحة الأمويين في ١٩٩٣',sur('2021/02/08','دمشق-ساحة-الأمويين-عام-1993'),'بطاقة صورة تعيّن اسم الساحة والسنة والمجموعة.'],
  nasrStreetEasternView1918:['التاريخ السوري المعاصر، شارع النصر من الشرق إلى الغرب',sur('2018/11/18','شارع-النصر-من-الشرق-إلى-الغرب-بين-عامي-1918'),'يؤرخ الصورة بين ١٩١٨ و١٩٢٠ ويعيّن جهة سوق الخجا وجهة الحجاز.'],
  baghdadStreetAerial1932:['عماد الأرمشي، صورة جوية لشارع بغداد ومعهد اللاييك',sur('2017/10/03','دمشق-صورة-جوية-نادرة-لشارع-بغداد-ومعهد'),'وصف صورة منسوبة إلى سنة ١٩٣٢ يميّز معهد اللاييك والمدرسة الرسمية للإناث.'],
  freedomBridgeEarlierNamePublic:['وكالة الصحافة السورية، جسر الحرية في وصف المواصلات','https://syrianpressagency.org/123432356543234323-2/','تقرير يتناول الازدحام ويذكر جسر الرئيس بوصفه تسمية سابقة للموضع.'],
  bookFairDamascusMunicipalShuttles2026:['سانا، إعلان تسيير حافلات لمعرض دمشق الدولي للكتاب',sana('locals/2392296/'),'إعلان بلدي يذكر خطوطًا مجانية في أيام المعرض.'],
  southernRingLightingNov2025:['سانا، تأهيل إنارة المتحلق الجنوبي',sana('governorates/2337467/'),'٢٦ تشرين الثاني ٢٠٢٥. يذكر نطاق السومرية والقزاز والعمل المقرر حتى جسر الكباس.'],
  southernRingLightingOct2026:['سانا، تركيب أعمدة على المتحلق الجنوبي',sana('video/2618644/'),'تقرير يذكر أكثر من مئة عمود ويعرض نطاق الأعمال في تشرين الأول ٢٠٢٦.'],
  cityLightingOct2025Total:['سانا، عدد أجهزة الإنارة الموفرة للطاقة في دمشق',sana('locals/2318337/'),'٣٠ تشرين الأول ٢٠٢٥. يورد تصريحًا يقسّم إجماليًا يقارب الألف بحسب مصدر التغذية.'],
  citySolarLightingSep2025:['سانا، تركيب إنارة شمسية في مناطق من دمشق',sana('governorates/2288327/'),'١٧ أيلول ٢٠٢٥. يسمي محاور منها الربوة والبرامكة والزاهرة وشارع فارس الخوري.'],
  abbasiyyinCommerceCommunityLighting:['سانا، مبادرات إنارة العباسيين وشرقي التجارة',sana('governorates/damascus/2222177/'),'٢٢ أيار ٢٠٢٥. تقرير يذكر مبادرات محلية للإنارة، ومساندة الجهات الفنية.'],
  airportRoadFairgroundLighting2025:['سانا، تأهيل إنارة طريق المطار والمعارض الجديدة',sana('governorates/damascus/2257109/'),'٣٠ تموز ٢٠٢٥. يعرض مشروعين وينسب الأعداد والتغطية إلى تصريح من الشركة المنفذة.'],
  doumaMakaserRoadRehabilitation2026:['سانا، بدء تأهيل طريق المكاسر في دوما',sana('locals/2576207/'),'يذكر خبر أيلول ٢٠٢٦ طول العمل في طريق المكاسر والبلدة التي يخدمها.'],
  harastaMainRoadSurvey2026:['سانا، المسح الطبوغرافي للطريق الرئيسي في حرستا',sana('video/2520326/'),'٦ تموز ٢٠٢٦. يميز التقرير مسح الجزء الأول والجزء الذي يليه.'],
  harastaMainRoadRehabilitation2026:['سانا، بدء تأهيل الطريق العام في حرستا',sana('locals/2605190/'),'١٢ تشرين الأول ٢٠٢٦. يحدد العمل على ٢٢٠٠ متر بحسب الإعلان البلدي.'],
  damascusTaxiCounting2026:['سانا، بدء الإحصاء باستخدام اللصاقة التعريفية لسيارات الأجرة',sana('locals/2471987/'),'١٠ أيار ٢٠٢٦. يسمي المراكز الأربعة التي اعتمدتها المحافظة للمرحلة الأولى.'],
  baramkehAirportBusAnnouncement2026:['سانا، خط حافلات البرامكة ومطار دمشق الدولي',sana('locals/2602722/'),'١٠ تشرين الأول ٢٠٢٦. إعلان تشغيل الخدمة في اليوم التالي من كراجات البرامكة.'],
  damascusGhoutaRoutesDec2025:['سانا، تشغيل خطوط جديدة تربط دمشق بالريف',sana('locals/2343086/'),'٣ كانون الأول ٢٠٢٥. يسمي الخطوط المعتمدة في الريف الشرقي والغربي.'],
  sbenehWaterCommission2026:['سانا، محطة مياه السبينة بعد وضعها في الخدمة',sana('governorates/reef-dimashak/2445072/'),'٧ نيسان ٢٠٢٦. دراسة أثر مؤسسي من تقرير عن معاينة المحطة وتشغيلها.'],
  damascusLightingSeptember2026Progress:['سانا، متابعة تأهيل شبكة الإنارة في أيلول ٢٠٢٦',sana('governorates/damascus/2570097/'),'٢ أيلول ٢٠٢٦. تقرير عن أعمال وإنجازات ومدى اكتمالها كما في تصريح الإدارة.'],
  damascusSuburbanRailDesignWorkshop2026:['سانا، ورشة مناقشة دراسة قطار الضواحي',sana('governorates/damascus/2643713/'),'٢٤ تشرين الثاني ٢٠٢٦. تعرض الدراسة ضمن نقاش مؤسسي في دمشق.'],
  marjehNameMunicipalDenial2025:['سانا، توضيح محافظة دمشق بشأن اسم ساحة المرجة',sana('locals/2304423/'),'١١ تشرين الأول ٢٠٢٥. تنقل الوكالة نفي صدور قرار بتغيير اسم الساحة.'],
  marjehHistoricalSquarePhotoCard:['التاريخ السوري المعاصر، صورة ساحة المرجة بين ١٩١٠ و١٩١٥',
    new URL('2018/05/03/دمشق-ساحة-المرجة-الميدان-الكبير-بدمش/','https://syrmh.com/').href,
    'ينقل الفهرس تسمية الميدان الكبير في بطاقة صورة للساحة، ويؤرخها بنطاق سنوات.'],
  damascusThawraAxisWorks2025:['سانا، بدء تأهيل محور شارع الثورة وجسر الفيحاء',sana('locals/2320372/'),'٢ تشرين الثاني ٢٠٢٥. يميز التقرير محور الأشغال عن نطاق عمل الإنارة ويذكر النفقين.'],
  damascusElectricBusLineAnnouncement2026:['سانا، إعلان تنظيم ثلاثة خطوط لتشغيل حافلات كهربائية',sana('locals/2425353/'),'١٣ آذار ٢٠٢٦. يسمي الخطوط الثلاثة ويستعيد إعلان المزايدة في ٤ منه.'],
  damascusSouthTerminalTransferNotice2026:['سانا، إعلان نقل مركز انطلاق درعا والسويداء',sana('locals/2508630/'),'٢٣ حزيران ٢٠٢٦. يؤرخ الموعد المعلن للنقل إلى شارع الثلاثين في ١ تموز.'],
  damascusSouthTerminalFollowup2026:['سانا، متابعة نقل خطي درعا والسويداء إلى كراج الجنوب',sana('locals/2516539/'),'١ تموز ٢٠٢٦. توضح المادة اسم المركز الجديد والسياق الذي استند إليه قرار النقل.'],
  damascusFreedomBridgeLightingStart2025:['سانا، بدء تركيب إنارة جسر الحرية ومجسم السيف الدمشقي',sana('locals/2215227/'),'٥ أيار ٢٠٢٥. يفصل التقرير موقع الجسر عن موضع المجسم ويذكر صفة الجسر كمركز تبادل نقل.']
};

const records=[
  ...streetCompletionRecords,
  ['damascus-marjeh-square-historic-label-and-2025-denial','اسم ساحة المرجة بين بطاقة الصورة التاريخية وتوضيح البلدية في ٢٠٢٥','current',urban,'name','١١ تشرين الأول ٢٠٢٥ · تصريح محافظة وبطاقة صورة',
    'يفرّق السجل بين أسماء المرجة في الشواهد التاريخية وبين ما أوضحته المحافظة عن تداول اسم جديد.',[marjeh,city],[],[
      ['يظهر الميدان الكبير في فهرس صورة لساحة المرجة من مطلع القرن العشرين، وترد تسمية ساحة الشهداء في مداخل تاريخ المدينة. تحفظ بطاقة الأطلس كل صيغة بجوار سندها.',['marjehHistoricalSquarePhotoCard','marjehPlan1918']],
      ['نشرت سانا في ١١ تشرين الأول ٢٠٢٥ توضيح المحافظة الذي ينفي صدور قرار بتغيير اسم ساحة المرجة. ويتناول التصريح الجهة والطريق الرسميين لتعديل تسمية شارع أو ساحة.',['marjehNameMunicipalDenial2025']],
      ['تسمّي تغطية تأهيل ٢٠٢٦ الموضع نفسه ساحة المرجة. يتيح الأرشيف البحث بأسمائها التاريخية المثبتة ويقيّد التوضيح بصفته خبرًا إداريًا مؤرخًا.',['marjehNameMunicipalDenial2025','marjehRehabilitationSana2026']]
    ]],
  ['damascus-thawra-fayhaa-road-axis-lighting-and-public-works-2025','تأهيل محور الثورة–الفيحاء ونطاق إنارته في تشرين الثاني ٢٠٢٥','current',service,'works','٢ تشرين الثاني ٢٠٢٥ · وصف محور الأشغال',
    'تُعيّن الدراسة النطاق الذي يسميه خبر الأشغال وتفصله عن امتداد نطاق الإنارة في التصريح.',[thawraAxis,city,'umayyad-square-damascus-2024'],[],[
      ['يؤرخ خبر المحافظة بدء مشروع تأهيل محور يمتد من جسر الثورة إلى جسر الفيحاء في ٢ تشرين الثاني ٢٠٢٥. ويفرد في وصف الأشغال أعمالًا على الأرصفة والمنصفات والطريق.',['damascusThawraAxisWorks2025']],
      ['يذكر مسؤول الإنارة العمل من ساحة الأمويين مرورًا بشارع الثورة نحو جسر الفيحاء، ويشير إلى إنارة النفقين. تُقرأ بداية هذا الوصف في ساحة الأمويين بحسب نطاق العمل الذي يصفه المتحدث.',['damascusThawraAxisWorks2025','umayyadSquareDamascusCoordinate']],
      ['تحتفظ بطاقة المحور بأسماء نقطتي نهاية المشروع كما في خبر البلدية. وتعرض الإحالة إلى شارع الثورة الأسبق أثر المحور في النسيج عبر الدراسات المنشورة عن ساروجة.',['damascusThawraAxisWorks2025','sarujaSurvey']]
    ]],
  ['damascus-electric-bus-proposal-three-lines-march-2026','الخطوط الثلاثة في إعلان الحافلات الكهربائية في دمشق','current',service,'transport','٤ و١٣ آذار ٢٠٢٦ · إعلان مزايدة وتدبير تنظيمي',
    'تحفظ الدراسة أسماء طرفي كل خط وتفرق بين إعلان الطرح والإخلاء المقترح للخدمة.',[city,'muhajirin-tram-district',freedomBridge],[],[
      ['سمّت محافظة دمشق في إعلان ١٣ آذار ٢٠٢٦ خطوط مهاجرين–صناعة، والسومرية–كراجات، وباب توما–جسر الحرية. ووصفت تدبير إخلاء الخطوط تمهيدًا لخدمة مقترحة بالحافلات الكهربائية.',['damascusElectricBusLineAnnouncement2026']],
      ['ينقل الخبر أن الشركة كانت أعلنت المزايدة في ٤ آذار. ويعطي أعدادًا موزعة على الخطوط الثلاثة بحسب الإعلان، وتبقى الأرقام مقيدة بصفة التجهيز المطلوب وقتها.',['damascusElectricBusLineAnnouncement2026']],
      ['يُسجّل الأطلس طرفَي الخط كما سماهما الإعلان، على مستوى المواضع العامة. ويتطلب رسم مسارات السير أو تأريخ التشغيل الفعلي خبر بدء خدمة أو مخططًا رسميًا للمسار.',['damascusElectricBusLineAnnouncement2026']]
    ]],
  ['damascus-south-bus-terminal-thirtieth-street-transfer-2026','نقل انطلاق درعا والسويداء من باب مصلى إلى شارع الثلاثين','current',service,'transport','٢٣ حزيران و١ تموز ٢٠٢٦ · إعلان ومتابعة',
    'يربط السجل بين إعلان نقل الخطين والتغطية التي سمت كراج الجنوب الجديد.',[southTerminal,city],[],[
      ['أعلنت المحافظة في ٢٣ حزيران ٢٠٢٦ نقل مركز انطلاق خطي درعا والسويداء من باب مصلى إلى شارع الثلاثين بعد تأهيل المركز الجديد. وحددت أول تموز موعدًا للتغيير.',['damascusSouthTerminalTransferNotice2026']],
      ['يصف خبر ١ تموز مركز الوصول باسم كراج الجنوب الجديد. ويورد عن مدير نقل الركاب مقصد تخفيف الازدحام، مع ذكر موضع الانطلاق السابق وموعد التغيير المعلن.',['damascusSouthTerminalFollowup2026']],
      ['تجمع بطاقة الأطلس الاسم الخدمي للمركز واسم الشارع، وتضع باب مصلى بوصفه المركز السابق زمن الإعلان. تُحفظ تسمية الوجهتين كما وردت في خبرَي النقل.',['damascusSouthTerminalTransferNotice2026','damascusSouthTerminalFollowup2026']]
    ]],
  ['damascus-freedom-bridge-and-sword-lighting-may-2025','إنارة جسر الحرية ومجسم السيف الدمشقي في إعلان أيار ٢٠٢٥','current',service,'lighting','٥ أيار ٢٠٢٥ · تصريح مديرية الصيانة',
    'يفصل التقرير بين موقعين في خبر تركيب الإنارة ويصف وظيفة الجسر لباصات المدينة.',[freedomBridge,'umayyad-square-damascus-2024'],[],[
      ['أعلنت المحافظة في ٥ أيار ٢٠٢٥ بدء تركيب أجهزة إنارة تحت جسر الحرية وحول مجسم السيف الدمشقي. تورد المادة الموقعين في خبر واحد وبصفتين مكانيتين مستقلتين.',['damascusFreedomBridgeLightingStart2025']],
      ['يصف مدير الصيانة الجسر في تصريح الخبر بمركز تبادل لخطوط نقل المدينة. ثم يظهر اسمه في إعلان آذار ٢٠٢٦ طرفًا لخط من باب توما، فيتصل استعماله الخدمي بمرجعين مؤرخين.',['damascusFreedomBridgeLightingStart2025','damascusElectricBusLineAnnouncement2026']],
      ['تحتفظ البطاقة بتاريخ بدء أعمال الإنارة كما نشر، بينما يحتاج تعيين وقت إنجازها إلى خبر لاحق. ويربط الأطلس مجسم السيف بساحة الأمويين في مستوى المعلم.',['damascusFreedomBridgeLightingStart2025','umayyadSquareDamascusCoordinate','freedomBridgeEarlierNamePublic']]
    ]],

  ['sabaa-bahrat-decarpentrie-moroccan-expedition-square-names','ساحة السبع بحرات بين اسم النصب واسم التجريدة المغربية','modern',urban,'name','أواخر عشرينيات القرن العشرين · صورة وقراءة لأسماء الشوارع',
    'تتبع الدراسة تسميتين مؤرختين إلى جانب اسم السبع بحرات المتداول، وتربطها بموضع واحد.',[seven,city],[],[
      ['تعطي بطاقة صورة من أواخر العشرينيات اسم ديكاربانتيري لنصب كان في وسط الساحة، وتذكر أن الساحة حملت اسمه في تلك المرحلة. والبطاقة تؤرخ الهيئة المادية للنصب على قدر ما يبينه الوصف.',['historicSevenBasinsMonument']],
      ['تورد صحيفة الثورة اسم ساحة التجريدة المغربية باعتباره تسمية رسمية في زمن مقالها، وتربط الاسم بتقدير القوات المغربية التي شاركت في حرب تشرين سنة ١٩٧٣. ويستخدم المقال أيضًا اسم السبع بحرات.',['damascusStreetNamesThawra']],
      ['يضع الأطلس الصيغ الثلاث حول بطاقة واحدة للموضع، مع إسناد كل اسم إلى شاهد مرحلته. وتعين الخريطة نقطة الساحة المعاصرة كما في بيانات OpenStreetMap.',['historicSevenBasinsMonument','damascusStreetNamesThawra','sevenBasinsSquareCoordinate']]
    ]],
  ['yusuf-al-azma-square-1995-photo-and-governorate-name','ساحة يوسف العظمة وساحة المحافظة في صورة ١٩٩٥ وفهرس المدينة','modern',urban,'name','١٩٩٥ و٢٠١٨ · صورة تاريخية وخبر عن الساحة',
    'يجمع الاسمَين في مدخل واحد بالرجوع إلى تسمية الصورة وخبر صحفي صرّح بتلازمهما.',[azmaSquare,city],[azmaHousehold],[
      ['يؤرخ وصف فالديمار بدنارتس صورة الساحة في ١٩٩٥ ويسميها باسم يوسف العظمة. وتوثق اللقطة تشكل الفضاء العام في ذلك الزمن، وفيها منصة تمثال وواجهة المبنى المقابل.',['azmaSquareBednarzPhoto1995']],
      ['يسمي خبر عُرض في أيلول ٢٠١٨ الموضع باسم ساحة المحافظة ويذكر أنه معروف باسم ساحة يوسف العظمة. ويمثل اجتماع الاسمين في الخبر شاهدًا للتطابق في الاستعمال الدمشقي.',['azmaSquareNamesEnab2018']],
      ['تذكر رواية تمثال يوسف العظمة مسار تمثال أقدم وصل من البرازيل. ويحفظ سجل الصورة اللقطة في تاريخها، وترد قصة التمثال الأسبق بإحالة مستقلة حتى يُفصل بينهما عند قراءة الساحة.',['azmaSquareBednarzPhoto1995','yusufAzmaMemorialNarrative','azmaSquareCoordinate']]
    ]],
  ['yusuf-and-layla-al-azma-public-memory-and-decree-1947','يوسف العظمة وابنته ليلى بين اسم الساحة ومرسوم ١٩٤٧','modern',family,'name','١٩ تشرين الأول ١٩٤٧ · المرسوم ١٠٧٣',
    'يثبت المرسوم اسم ليلى بنت يوسف العظمة، ويقابل السجل ذكرَ الأسرة بذاكرة الساحة العامة.',[azmaSquare,city],[azmaHousehold],[
      ['ينقل فهرس الوثائق مرسومًا أصدره شكري القوتلي في ١٩ تشرين الأول ١٩٤٧ وخُصص بموجبه مبلغ للسيدة ليلى بنت يوسف العظمة. ويورد المرسوم رقم ١٠٧٣ وإحالة إلى قرار مجلس الوزراء في اليوم السابق.',['yusufAzmaLaylaDecree1947']],
      ['تثبت الوثيقة علاقة الأب والابنة بصيغة الاسم الكاملة. وتصف رواية أخرى وصول تمثال ليوسف من البرازيل في النصف الأول من ١٩٣٨ بحسب المرجع الذي تحيل إليه.',['yusufAzmaLaylaDecree1947','yusufAzmaMemorialNarrative']],
      ['يجمع الملف العائلي المرسوم وتاريخ ذكرى الأب في المدينة. وتظل وثيقة ليلى مستقلة عن دليل الساحة المسمّاة باسم يوسف، حتى تظهر كل صلة في طبقة التوثيق المناسبة.',['yusufAzmaLaylaDecree1947','azmaSquareNamesEnab2018']]
    ]],
  ['umayyad-square-exhibition-ground-photographs-1962-1993','ساحة الأمويين وأرض المعرض بين صورتَي ١٩٦٢ و١٩٩٣','modern',urban,'name','١٩٦٢ و١٩٩٣ · صورتان في فهرس دمشق',
    'تقابل الدراسة صورًا مؤرخة للساحة مع الوصف الذي يعيّن أرض المعرض واتجاه التصوير.',[umayyad,city],[],[
      ['تعطي بطاقة أقدم صورتين لساحة الأمويين وجوار أرض معرض دمشق الدولي، وتذكر اتجاهًا من الجنوب إلى الشمال للصورة الأولى واتجاهًا مغايرًا للثانية المؤرخة سنة ١٩٦٢.',['umayyadSquarePhoto1962']],
      ['يحتفظ أرشيف عمر البحرة بصورة معرّفة بالساحة نفسها سنة ١٩٩٣. تسمح البطاقتان بمقارنة ما تسمّيه كل واحدة من معالم المشهد، ويحتاج تعيين زاويتيهما على الخريطة إلى مقارنة الأصول.',['umayyadSquarePhoto1993','umayyadSquarePhoto1962']],
      ['يثبت المرجع الحديث موضع الساحة في الأطلس، ويظهر فيها مجسم السيف في شواهد متنوعة. ويرتبط اسم المعرض القديم في مشهد الستينيات بمكانه التاريخي، إلى جانب بطاقة مدينة المعارض الجديدة.',['umayyadSquareDamascusCoordinate','umayyadSquarePhoto1962','airportRoadFairgroundLighting2025']]
    ]],
  ['nasr-avenue-visual-sightline-khaja-to-hejaz-1918-1920','شارع النصر من سوق الخجا إلى محطة الحجاز في بطاقة ١٩١٨–١٩٢٠','modern',urban,'name','١٩١٨–١٩٢٠ · بطاقة منظر لشارع النصر',
    'تحفظ بطاقة الصورة طرفَي اتجاه الالتقاط وتبيّن أثر سوق الخجا في المشهد المبكر.',[nasr,'suq-al-khaja','hejaz-central-station'],[],[
      ['تحدد بطاقة المنظر مشهد شارع النصر بين ١٩١٨ و١٩٢٠ من جهة سوق الخجا والحميدية باتجاه محطة الحجاز. ويظهر سقف السوق في وصف مقدمة الصورة.',['nasrStreetEasternView1918']],
      ['تعين خريطة ١٩٤٢ الجادة بصيغة Avenue de la Victoire. يضع الأرشيف التسمية الخرائطية مع بطاقة المشهد الأقدم لتقوية إحالة البحث بين صيغ الاسم.',['damascusPlan1942','nasrStreetEasternView1918']],
      ['تنسب بطاقة الصورة إزالة سوق الخجا إلى ١٩٨٢، في حين تضع مادة التراث الشعبي توسيع المدخل في ١٩٨٣. وتبقى سنة الإزالة الدقيقة مرتبطة بمقارنة أعمال المخطط والصور.',['nasrStreetEasternView1918','hamidiyyaWestFolkSurvey']]
    ]],
  ['baghdad-street-damascus-extension-and-1932-aerial-evidence','اسم شارع بغداد بين الامتداد المروي والصورة الجوية لعام ١٩٣٢','modern',urban,'name','١٩٢٥ و١٩٣٢ · مقال تسميات وصورة جوية',
    'تجمع الدراسة وصف امتداد الاسم شرق السبع بحرات مع معالم تحليل الصورة الجوية.',[baghdad,seven,azmaSquare],[],[
      ['تنقل صحيفة الثورة أن اسم شارع بغداد كان يستعمل بين ساحة المحافظة والسبع بحرات، ثم امتد شرقيها سنة ١٩٢٥ بحسب عرض الصحيفة. تحفظ تلك السنة بوصفها تأريخًا ورد في مقال عن التسميات.',['damascusStreetNamesThawra']],
      ['تُظهر قراءة صورة جوية تُنسب إلى ١٩٣٢ معهد اللاييك والمدرسة الرسمية للإناث في سياق تنظيم المنطقة. ويرد فيها طريق الكريكات وطريق بستان بندق من أسماء الطرق التي يسميها المؤلف.',['baghdadStreetAerial1932']],
      ['يعتمد دليل الشارع التسمية المتداولة في امتدادها الوصفي ويحتفظ بأسماء المرافق في مواضعها التي تعيّنها الشواهد. تُستعمل الصورة مؤشّرًا بصريًا على التنظيم في زمنها.',['damascusStreetNamesThawra','baghdadStreetAerial1932']]
    ]],
  ['damascus-book-fair-free-public-shuttles-2026','حافلات معرض دمشق للكتاب وأيام الخدمة التي يحددها البرنامج','current',service,'transport','شباط ٢٠٢٦ · إعلان حافلات وبرنامج المعرض',
    'يؤرخ الإعلان خدمة نقل مرتبطة بمناسبة مؤقتة في مدينة المعارض.',[expo,city],[],[
      ['أعلنت المحافظة تسيير باصات لنقل جمهور معرض دمشق الدولي للكتاب، ووصفت الخدمة بأنها مجانية خلال أيامه. يميز الأرشيف خدمة المعرض بموعدها ووجهتها التي وردت في الإعلان.',['bookFairDamascusMunicipalShuttles2026']],
      ['حدد البرنامج مدينة المعارض مكانًا للدورة الاستثنائية، وذكر أيام استقبال الجمهور من ٦ إلى ١٦ شباط ٢٠٢٦. يوضح اقتران المصدرين اختلاف بدء فعاليات المعرض عن ضبط نظام حركة الباصات.',['damascusBookFair2026Venue','bookFairDamascusMunicipalShuttles2026']],
      ['يفهرس الأطلس مدينة المعارض مقصدًا للخطوط بحسب الإعلان. وهو قيد مؤرخ للفعالية وليس جدول سفر دائمًا، وتُرجع تفاصيل التوقيت اليومي إلى الخبر في تاريخ نشره.',['bookFairDamascusMunicipalShuttles2026']]
    ]],
  ['southern-ring-road-lighting-sumariya-qazzaz-november-2025','إنارة المتحلق الجنوبي من السومرية إلى القزاز في إعلان ٢٠٢٥','current',service,'lighting','٢٦ تشرين الثاني ٢٠٢٥ · خبر تأهيل شبكة الإنارة',
    'يستخرج الملف نطاق المرحلة الموصوفة ونطاق التمديد الذي تلاه في الخطة المعلنة.',[ring,city],[],[
      ['نشرت سانا في ٢٦ تشرين الثاني ٢٠٢٥ وصف أعمال الإنارة في المتحلق الجنوبي. وحدد التصريح المقاطع التي كان يجري العمل عليها بين السومرية والقزاز، بينما جاء جسر الكباس ضمن ما سيستكمل.',['southernRingLightingNov2025']],
      ['ورد في التصريح تركيب أكثر من ٥١٠ أجهزة في نطاق المرحلة التي تناولها، وجاءت صيانة البنية الكهربائية في سياق هذا المشروع. يحتفظ الأرشيف بالأرقام بحسب العمل الذي يتناوله التصريح.',['southernRingLightingNov2025']],
      ['تُمثّل بطاقة الأطلس الطريق في مستوى المحور العام من خلال أسماء طرفيه في المصدر. ويميز سجل الشارع هذه المرحلة من إعلان أعمال للأعمدة ظهر في تشرين الأول ٢٠٢٦.',['southernRingLightingNov2025','southernRingLightingOct2026']]
    ]],
  ['damascus-led-street-lighting-source-split-october-2025','أجهزة الإنارة الموفرة في دمشق بحسب مصدر التغذية في تشرين الأول ٢٠٢٥','current',service,'lighting','٣٠ تشرين الأول ٢٠٢٥ · تصريح مديرية الإنارة',
    'يفصل السجل العدد التقريبي للأجهزة عن تقسيمها بحسب وسيلة التغذية كما وصفها التقرير.',[city],[],[
      ['تورد المادة الصحفية في ٣٠ تشرين الأول ٢٠٢٥ تركيب نحو ألف جهاز موفر للطاقة، بحسب المسؤول الذي يشرَح برنامج الإنارة. وتصف ما يقرب من ٧٠٠ جهاز تغذى بالوسائل البديلة التي يسميها التقرير.',['cityLightingOct2025Total']],
      ['يذكر التصريح نحو ٣٠٠ جهاز أخرى على خطوط معفاة من التقنين. يمكن قراءة مجموع الأجزاء مع الرقم الإجمالي باعتباره تقريبًا ينتمي إلى الخبر نفسه.',['cityLightingOct2025Total']],
      ['يُفهرس الرقم على مستوى المدينة، في حين تقدم مواد سابقة ولاحقة شواهد لمواضع تنفيذ بعينها. ولا تُجمع نتائج التقارير المتداخلة في حصيلة واحدة بغير بيان توزيع الأجهزة.',['cityLightingOct2025Total','citySolarLightingSep2025']]
    ]],
  ['damascus-solar-lamps-rabweh-baramkeh-and-zahira-september-2025','الربوة والبرامكة والزاهرة في سجل الإنارة الشمسية في أيلول ٢٠٢٥','current',service,'lighting','١٧ أيلول ٢٠٢٥ · تقرير عن توزيع أجهزة',
    'يسمي التقرير محاور من برنامج الإنارة الشمسية ويبين العدد الكلي المبلغ عنه وقت النشر.',[city,baramkeh],[],[
      ['تصف الوكالة تركيب أجهزة إنارة تعمل بالطاقة الشمسية في مواقع تشمل طريق الربوة والبرامكة والزاهرة الجديدة ومحاور أخرى. ويُذكر في التصريح أكثر من ٣٠٠ جهاز موزعة على جملة المواقع.',['citySolarLightingSep2025']],
      ['يُستعمل اسم كل شارع في الدليل كما ورد في التغطية. أما الرقم فيخص مجموع المواقع التي وصفها المتحدث، ويظل توزيع الأجهزة على الشوارع مسألة تحتاج إلى قوائم تفصيلية.',['citySolarLightingSep2025']],
      ['يفيد التقرير في تتبع أنواع الإنارة المعاصرة التي ترد في أخبار الخدمات. ويأتي تصريح تشرين الأول برقم أوسع للأجهزة وفق أكثر من نمط تغذية، فتُعرض البيانات ضمن تواريخها.',['citySolarLightingSep2025','cityLightingOct2025Total']]
    ]],
  ['abbasiyyin-sharqi-tijara-community-lighting-may-2025','إنارة العباسيين وشرقي التجارة في تقرير المبادرات المجتمعية','current',service,'lighting','٢٢ أيار ٢٠٢٥ · خبر مبادرات محلية',
    'يفهرس الملف مواضع الأحياء ويعين نوع الحضور المجتمعي كما وصفه التقرير.',[city,'abbasiyyin-stadium-damascus'],[],[
      ['تتناول التغطية في ٢٢ أيار ٢٠٢٥ أعمال إنارة ربطت بالعباسيين وشرقي التجارة. وتعرض مشاركة السكان في المبادرات ضمن تعاون عام مع الجهات التي تتولى الصيانة.',['abbasiyyinCommerceCommunityLighting']],
      ['يرد اسم العباسيين هنا علامة حي؛ وتظهر في الأطلس أيضًا منشأة ملعب العباسيين بوصفها موضعًا أضيق. يساعد تقارب التسميتين القارئ على العثور على الملفين، مع حفظ اختلاف الدقة.',['abbasiyyinCommerceCommunityLighting','abbasiyyinSportsCoordinate']],
      ['يعرض السجل الخبر بوصفه وصفًا لمبادرات في جزء من المدينة. ويتيح ذلك مقابلة هذه الصيغة بأخبار خطط المحافظة الموسعة دون تعميم الخبر على كل الشوارع.',['abbasiyyinCommerceCommunityLighting','cityLightingOct2025Total']]
    ]],

  ['damascus-airport-road-and-fairground-lighting-projects-july-2025','إنارة طريق المطار ومدينة المعارض في مشروعين صيف ٢٠٢٥','current',service,'lighting','٣٠ تموز ٢٠٢٥ · تصريح شركة الأعمال الكهربائية',
    'يقارن الملف مشروع الإنارة الشمسية على طريق المطار بأعمال الاستبدال في محيط المعارض.',[airportRoad,expo,city],[],[
      ['يؤرخ الخبر في ٣٠ تموز ٢٠٢٥ أعمالًا تنفذها الشركة السورية للشبكات على طريق المطار ومدينة المعارض. ويورد تصريحًا عن تركيب نحو ١٢٠٠ جهاز شمسي ضمن المشروع المرتبط بطريق المطار وتفرعاته.',['airportRoadFairgroundLighting2025']],
      ['يفرد المتحدث مشروعًا ثانيًا لأجهزة الليد وصيانة إنارة في مدينة المعارض، ويذكر استبدال حوالي ٢٠٠ جهاز. تبقى كل قيمة ضمن نطاق المشروع الذي وردت فيه.',['airportRoadFairgroundLighting2025']],
      ['يربط الأطلس الخبر بطريق المطار ومدينة المعارض بوصفهما موضعين متصلين في التغطية. ويرد معرض دمشق في الخبر ضمن أسباب أعمال التأهيل في ذلك الصيف.',['airportRoadFairgroundLighting2025']]
    ]],
  ['douma-makaser-road-rehabilitation-start-2026','طريق المكاسر في دوما عند بدء تأهيله سنة ٢٠٢٦','current',service,'works','أيلول ٢٠٢٦ · خبر بدء أعمال لمسافة ٢٫٨ كم',
    'يسجل الخبر طول القطاع المقصود وصفة العمل في وقت الإعلان البلدي.',[makaser,'douma'],[],[
      ['يحمل خبر التأهيل اسم طريق المكاسر في دوما، ويحدد طول العمل المعلن بنحو ٢٫٨ كيلومتر. ويؤرخ وصف الخبر بدء الأعمال في المقطع المحدد.',['doumaMakaserRoadRehabilitation2026']],
      ['تصل البطاقة الطريق بدوما على مستوى المدينة. ويمكن مقارنة المشروع بشبكة الطرق التي تخدم البلدة، مع اشتراط مخطط معلن عند رسم طرفَي القطاع بدقة.',['doumaMakaserRoadRehabilitation2026']],
      ['يميز سجل الريف خبر الطريق المحلي من إعلانات خطوط نقل دوما إلى دمشق والبلدات القريبة. وتظل حالة تنفيذ كل عمل في حدِّ الوصف المؤرخ في مصدره.',['doumaMakaserRoadRehabilitation2026','damascusGhoutaRoutesDec2025']]
    ]],
  ['harasta-main-road-survey-and-rehabilitation-july-october-2026','الطريق العام في حرستا بين مسح تموز وأشغال تشرين الأول ٢٠٢٦','current',service,'works','٦ تموز و١٢ تشرين الأول ٢٠٢٦ · مسح وأعمال طريق',
    'يفصل السجل بين أعمال الرفع الطبوغرافي ومشروع التأهيل المعلن لاحقًا.',[harastaMain,'harasta'],[],[
      ['يصف تقرير ٦ تموز رفع نقاط في جزء من الطريق الرئيسي بمدينة حرستا، مع ذكر قطاع آخر للمتابعة. يسجل المصدر عمل المسح بصفته تحضيرًا للمشاريع الخدمية.',['harastaMainRoadSurvey2026']],
      ['وفي ١٢ تشرين الأول نشرت سانا بدء تأهيل الطريق العام بطول ٢٢٠٠ متر وعرض يقارب ٢٣ مترًا، بحسب إعلان مشروع الحملة المحلية آنذاك.',['harastaMainRoadRehabilitation2026']],
      ['يجمع الأطلس الخبرين تحت الاسم الذي أطلقه كل منهما على الطريق في حرستا. وتحفظ البطاقتان الفرق بين زمن القياس وبداية العمل الميداني.',['harastaMainRoadSurvey2026','harastaMainRoadRehabilitation2026']]
    ]],
  ['damascus-taxi-counting-sticker-and-service-centres-may-2026','حصر سيارات الأجرة ومراكز الخدمة في دمشق في أيار ٢٠٢٦','current',service,'transport','١٠ أيار ٢٠٢٦ · إعلان مراكز حصر مركبات الأجرة',
    'يضع التقرير أسماء مراكز المرحلة الأولى في سياق إجراء بلدي مؤرخ.',[city,southTerminal],[],[
      ['تؤرخ المادة في ١٠ أيار ٢٠٢٦ بدء مرحلة لتنظيم وإحصاء سيارات الأجرة في دمشق اعتمادًا على لصاقة تعريفية. وأشار الخبر إلى إتاحة اللصاقة مجانًا للمركبات ضمن تلك المرحلة.',['damascusTaxiCounting2026']],
      ['يسمي الإعلان كراج العباسيين والسومرية والشارع الثلاثين وجسر الوزان مراكز للمراجعة. وتثبت تلك القائمة استعمالات إدارية محددة لهذه الأماكن في تاريخ الخبر.',['damascusTaxiCounting2026']],
      ['يسمي خبر آخر شارع الثلاثين لاحقًا مقرًا لنقل خطي درعا والسويداء. ويربط الأطلس الموضع بالعملين، مع فصل كل وظيفة خدمية بحسب مادتها.',['damascusTaxiCounting2026','damascusSouthTerminalTransferNotice2026']]
    ]],
  ['baramkeh-damascus-airport-bus-announcement-october-2026','خط البرامكة إلى المطار بين إعلان التشغيل وموعده في تشرين الأول','current',service,'transport','١٠ و١١ تشرين الأول ٢٠٢٦ · إعلان هيئة الطيران والنقل',
    'يحفظ السجل تاريخ الإعلان وتاريخ البدء المعلن واسمَي طرفَي الخدمة.',[baramkeh,airportRoad,city],[],[
      ['في ١٠ تشرين الأول ٢٠٢٦ نشرت سانا إعلان خط باصات من البرامكة إلى مطار دمشق الدولي وبالعكس. ويورد التقرير كراجات البرامكة بصفة مرفق الانطلاق في المدينة.',['baramkehAirportBusAnnouncement2026']],
      ['خصص الإعلان ١١ تشرين الأول تاريخًا لبدء التسيير كما كان مقررًا وقت نشره، وأرفق بالمادة جدولًا للخدمة. هذه معلومات برنامج مؤرخ يمكن مقابلتها بإفادة تشغيل لاحقة.',['baramkehAirportBusAnnouncement2026']],
      ['يفهرس دليل الطرق طرفَي الخط بحسب التسمية المنشورة. وتُقرأ بطاقة طريق المطار لأعمال الإنارة في ملف آخر، مع حفظ صلة المرفق بمحاور الحركة التي تسميها المصادر.',['baramkehAirportBusAnnouncement2026','airportRoadFairgroundLighting2025']]
    ]],
  ['damascus-douma-hamouriya-rural-bus-routes-december-2025','خطوط دمشق ودوما وحمورية في خبر تشغيل كانون الأول ٢٠٢٥','current',service,'transport','٣ كانون الأول ٢٠٢٥ · تشغيل خطوط نقل ريفية',
    'يحدد خبر التشغيل سلسلة البلدات التي تسميها مديرية النقل ويربطها بدليل الغوطة.',[city,'douma','harasta'],[],[
      ['يؤرخ خبر ٣ كانون الأول ٢٠٢٥ بدء عدد من الخطوط الجديدة في ريف دمشق. ويسمي خط دمشق ودوما وحمورية، وخط كفربطنا وحمورية ودوما، وخط دوما وحرستا وضاحية الشام.',['damascusGhoutaRoutesDec2025']],
      ['تتضمن التغطية أيضًا خطًا يصل دمشق بدروشا ودير خبية. تظهر هذه الصيغة في التقرير عند بيان نطاق الربط بين ريفي المحافظة الشرقي والغربي والعاصمة.',['damascusGhoutaRoutesDec2025']],
      ['يحفظ السجل ترتيب أسماء البلدات كما أوردها مدير النقل، ويعطي نقاط الربط بحسب المواضع الموثقة. ويبقى تعيين الشوارع الداخلية معتمدًا على مخطط تفصيلي للخدمة.',['damascusGhoutaRoutesDec2025']]
    ]],
  ['sbeneh-water-purification-station-service-report-april-2026','محطة تنقية مياه السبينة بعد وضعها في الخدمة في نيسان ٢٠٢٦','current',service,'utility','٧ نيسان ٢٠٢٦ · تقرير معاينة وتشغيل محطة مياه',
    'تربط الدراسة محطة السبينة ببلدتها وتعرض وصف التشغيل كما نشرته الجهة المشرفة.',[sbeneh,city],[],[
      ['تعين تغطية زيارة ٧ نيسان ٢٠٢٦ محطة تنقية مياه السبينة بريف دمشق، وتصف المعاينة بعد وضع المحطة في الخدمة عقب التأهيل. وورد اسم الشركة العامة للمياه ومنظمة الإغاثة المشاركة ضمن التقرير.',['sbenehWaterCommission2026']],
      ['يورد التقرير قدرة تشغيل مذكورة بعشرة أمتار مكعبة في الساعة وتقديرًا لعدد السكان الذين تشملهم الخدمة. تسجل الأرقام من وصف الجهة المعنية وتقرأ في نطاق المحطة.',['sbenehWaterCommission2026']],
      ['تتصل السبينة بالمرفق على مستوى البلدة في أطلس الخدمات. وتُقرأ بيانات امتداد شبكة التوزيع على الخريطة عند نشر وثائق تعين نطاقاتها.',['sbenehWaterCommission2026']]
    ]],
  ['damascus-public-lighting-progress-september-2026-followup','متابعة أعمال الإنارة العامة في دمشق في أيلول ٢٠٢٦','current',service,'lighting','٢ أيلول ٢٠٢٦ · تقرير متابعة للإنارة العامة',
    'يضم المدخل تصريح أيلول إلى التسلسل الذي بدأ بإعلانات عام ٢٠٢٥.',[city],[],[
      ['وصفت تغطية نشرة ٢ أيلول ٢٠٢٦ استمرار تأهيل شبكة الإنارة العامة في دمشق وتركيب أجهزة موفرة للطاقة. يضع التقرير ما تصفه الإدارة ضمن العمل الجاري في تاريخ النشر.',['damascusLightingSeptember2026Progress']],
      ['قبل ذلك كان تصريح تشرين الأول ٢٠٢٥ قد أورد أعداد أجهزة وفق نوع التغذية. يحفظ الأرشيف التقريرين بتاريخيهما، لتظل الأرقام والإفادات مرتبطة بكل متابعة مستقلة.',['damascusLightingSeptember2026Progress','cityLightingOct2025Total']],
      ['تفيد دراسة المحاور في وصل التقرير العام بدراسات تحدد الطريق الجنوبي ومحور الثورة والفيحاء. ويمكن الانتقال من موضوع الإنارة في السجل إلى بطاقات تلك المواضع.',['damascusLightingSeptember2026Progress','damascusThawraAxisWorks2025','southernRingLightingNov2025']]
    ]],
  ['damascus-suburban-rail-workshop-november-2026','قطار ضواحي دمشق في ورشة دراسة تشرين الثاني ٢٠٢٦','current',service,'transport','٢٤ تشرين الثاني ٢٠٢٦ · دراسة معروضة في ورشة',
    'يحفظ الأرشيف تاريخ مناقشة المشروع وصفته بوصفه دراسة قبل التنفيذ.',[city,'hejaz-central-station'],[],[
      ['أفرد الخبر في ٢٤ تشرين الثاني ٢٠٢٦ ورشة رعتها وزارة النقل لمناقشة دراسة تطوير قطار الضواحي في دمشق ومحيطها. ويورد أسماء الجهات المشاركة بصفتها المعنية بالنقل والمحليات.',['damascusSuburbanRailDesignWorkshop2026']],
      ['تؤرخ بطاقة السجل مرحلة عرض الدراسة. ويُفهرس نطاق المشروع على مستوى شبكة المدينة وضواحيها، مع اشتراط طرح مخططات تفصيلية عند رسم محطاته ومرحلة التنفيذ.',['damascusSuburbanRailDesignWorkshop2026']],
      ['يتيح أطلس دمشق قراءة هذه الدراسة في سياق تبدل استعمال النقل الحديدي. وتحضر بطاقة الحجاز كمدخل تاريخي لشبكة المدينة، ويُسند تعيين المشروع المحدث إلى وثائق الدراسة.',['damascusSuburbanRailDesignWorkshop2026','hejazStationArchitecture']]
    ]]
];


export const streetServiceKinds=[
  ['name','أسماء الساحات والشوارع'],['lighting','الإنارة العامة'],['works','أشغال الطرق'],
  ['transport','النقل العام'],['utility','مرافق الخدمة']
];

export const streetServiceStages=[
  ['name-record','تسمية أو شاهد تاريخي'],['proposal','إعلان أو دراسة'],['works','أعمال جارية أو معلنة'],
  ['operation','تشغيل أو حالة موثّقة']
];

const scheduledStudies=new Set([
  'damascus-electric-bus-proposal-three-lines-march-2026',
  'damascus-book-fair-free-public-shuttles-2026',
  'baramkeh-damascus-airport-bus-announcement-october-2026',
  'damascus-suburban-rail-workshop-november-2026'
]);
const operationStudies=new Set([
  'damascus-south-bus-terminal-thirtieth-street-transfer-2026',
  'damascus-taxi-counting-sticker-and-service-centres-may-2026',
  'damascus-douma-hamouriya-rural-bus-routes-december-2025',
  'sbeneh-water-purification-station-service-report-april-2026'
]);

export const streetServiceStudies=records.map(([id,title,era,axis,,,summary,places,families,paragraphs])=>({
  id,title,era,axis,summary,places,families,paragraphs,batch:29
}));

export const streetServiceEvidence=records.map(([id,,,,kind,locator,summary,places,,paragraphs,stage])=>({
  id,kind,stage:stage ?? (kind==='name'?'name-record':scheduledStudies.has(id)?'proposal':operationStudies.has(id)?'operation':'works'),
  locator,summary,place:places[0],refs:[...new Set(paragraphs.flatMap(([,refs])=>refs))]
}));

const place=(id,title,aliases,description,refs)=>({id,title,aliases,description,refs});
export const streetServicePlaces=[
  ...streetCompletionPlaces,
  place(southTerminal,'مركز الانطلاق في شارع الثلاثين بدمشق',['شارع الثلاثين','كراج الجنوب الجديد','مركز انطلاق درعا والسويداء'],'مركز جديد يعيّنه الخبر لمحطات انطلاق الخطين بعد نقلهما من باب مصلى.',['damascusSouthTerminalTransferNotice2026','damascusSouthTerminalFollowup2026']),
  place(freedomBridge,'جسر الحرية في دمشق',['جسر الحرية','جسر الرئيس','Freedom Bridge'],'يرد باسم جسر الحرية في أخبار الإنارة والنقل، وتسمّي تغطية صحفية جسر الرئيس تسمية سابقة له.',['damascusFreedomBridgeLightingStart2025','freedomBridgeEarlierNamePublic','damascusElectricBusLineAnnouncement2026']),
  place(thawraAxis,'محور شارع الثورة وجسر الفيحاء',['جسر الثورة','شارع الثورة','جسر الفيحاء','نفق الثورة','نفق الفيحاء'],'المحور الذي عيّنه خبر أعمال صيانة الطرق والإنارة في تشرين الثاني ٢٠٢٥.',['damascusThawraAxisWorks2025']),
  place(seven,'ساحة السبع بحرات في دمشق',['ساحة التجريدة المغربية','ساحة ديكاربانتيري','Seven Fountains Square','Sabaa Bahrat'],'تظهر أسماء الساحة في وصف النصب القديم ومقال عن التسميات الدمشقية. تعيّن العلامة موضعها في مرجع حديث.',['historicSevenBasinsMonument','damascusStreetNamesThawra','sevenBasinsSquareCoordinate']),
  place(azmaSquare,'ساحة يوسف العظمة في دمشق',['ساحة المحافظة','يوسف العظمة','Yusuf al-Azma Square','Al-Muhafaza Square'],'صفتها التغطية بساحة المحافظة المعروفة باسم يوسف العظمة. وتقابل صورتها المؤرخة في ١٩٩٥ موضع العلامة الحديثة عند الساحة.',['azmaSquareNamesEnab2018','azmaSquareBednarzPhoto1995','azmaSquareCoordinate']),
  place(baghdad,'شارع بغداد في خريطة تسميات دمشق',['شارع بغداد','الأزبكية','شارع بستان بندق','Baghdad Street'],'محور يعرفه مقال في تسميات الشوارع شرق السبع بحرات. وتعين قراءة الصورة الجوية معالم تعليمية بمنطقته.',['damascusStreetNamesThawra','baghdadStreetAerial1932']),
  place(ring,'المتحلق الجنوبي في سجل الإنارة',['المتحلق الجنوبي','السومرية','القزاز','جسر الكباس','Southern Ring Road'],'محور يرد في خبر مراحل التأهيل والتغذية الكهربائية. تسمي المادة تتابع القطاعات بحسب نطاق كل عمل.',['southernRingLightingNov2025','southernRingLightingOct2026']),
  place(airportRoad,'طريق مطار دمشق الدولي ومدينة المعارض الجديدة',['طريق المطار','طريق المعارض','مطار دمشق الدولي','Damascus Airport Road'],'محور عام يرد في خبرين عن الإنارة والنقل من البرامكة.',['airportRoadFairgroundLighting2025','baramkehAirportBusAnnouncement2026']),
  place(makaser,'طريق المكاسر في دوما',['المكاسر دوما','طريق المكاسر','Al-Makaser Road'],'قطاع يعينه تقرير أعمال في دوما بطول ٢٫٨ كم من دون إحداثيات لطرفيه.',['doumaMakaserRoadRehabilitation2026']),
  place(harastaMain,'الطريق العام في حرستا',['الطريق الرئيسي في حرستا','طريق حرستا العام'],'يظهر في خبر الرفع الطبوغرافي في تموز وخبر بداية التأهيل في تشرين الأول ٢٠٢٦.',['harastaMainRoadSurvey2026','harastaMainRoadRehabilitation2026']),
  place(baramkeh,'كراجات البرامكة في إعلان خط المطار',['البرامكة','كراج البرامكة','Baramkeh Airport Bus'],'موضع الانطلاق كما ورد في خبر الحافلات المعلن في تشرين الأول ٢٠٢٦.',['baramkehAirportBusAnnouncement2026']),
  place(sbeneh,'محطة تنقية مياه السبينة في ريف دمشق',['السبينة','محطة السبينة','Sbeneh water station'],'منشأة في بلدة السبينة يعينها تقرير عن معاينتها بعد وضعها في الخدمة.',['sbenehWaterCommission2026'])
];

export const streetServiceFamilies=[
  {id:azmaHousehold,title:'يوسف العظمة وابنته ليلى في وثائق دمشق',
    aliases:['يوسف العظمة','ليلى بنت يوسف العظمة','آل العظمة','Yusuf al-Azma','Layla al-Azma'],
    summary:'يقابل الملف مرسومًا يصرح ببنوّة ليلى ليوسف مع الشواهد التي تحمل اسمه في ذاكرة الساحة الدمشقية.',
    places:[azmaSquare,city],articles:['yusuf-al-azma-square-1995-photo-and-governorate-name','yusuf-and-layla-al-azma-public-memory-and-decree-1947'],
    claims:[
      ['بنوة مصرّح بها في مرسوم','يخصص مرسوم ١٠٧٣ في ١٩ تشرين الأول ١٩٤٧ مبلغًا للسيدة ليلى بنت يوسف العظمة ويسمي الأب صراحة.',['yusufAzmaLaylaDecree1947']],
      ['اسم موثق في شاهد مكاني','تسمي صورة ١٩٩٥ وخبر ساحة المحافظة الموضع باسم يوسف العظمة، وتعرض رواية القاسم مراحل نقل تمثال وتعيين موضع آخر.',['azmaSquareBednarzPhoto1995','azmaSquareNamesEnab2018','yusufAzmaMemorialNarrative']]
    ]}
];

export const streetServiceAtlasGroups=[
  ['الساحات ومحاور الأسماء الموثقة',[marjeh,seven,azmaSquare,umayyad,baghdad,nasr]],
  ['المحاور البلدية ومراكز النقل',[thawraAxis,freedomBridge,ring,airportRoad,baramkeh,southTerminal,expo]],
  ['مواضع الربط وخدمات الريف',[makaser,harastaMain,sbeneh,'douma','harasta']],
  ...streetCompletionAtlasGroups
];

export const streetServiceCoordinates={
  ...streetCompletionCoordinates,
  [seven]:[36.29607,33.52058],
  [azmaSquare]:[36.29523,33.51627]
};

export const streetServiceAliases=[
  ...streetCompletionAliases,
  [marjeh,['ساحة المرجة','ساحة الشهداء','الميدان الكبير','Place du Saray'],['marjehHistoricalSquarePhotoCard','marjehPlan1918','marjehNameMunicipalDenial2025']],
  [seven,['ساحة السبع بحرات','ساحة التجريدة المغربية','ساحة ديكاربانتيري'],['historicSevenBasinsMonument','damascusStreetNamesThawra']],
  [azmaSquare,['ساحة يوسف العظمة','ساحة المحافظة'],['azmaSquareNamesEnab2018','azmaSquareBednarzPhoto1995']],
  [nasr,['شارع النصر','شارع جمال باشا','Avenue de la Victoire'],['cemalBoulevardUrbanWorks','damascusPlan1942','nasrStreetEasternView1918']],
  [freedomBridge,['جسر الحرية','جسر الرئيس'],['damascusFreedomBridgeLightingStart2025','freedomBridgeEarlierNamePublic']],
  [southTerminal,['مركز شارع الثلاثين','كراج الجنوب الجديد'],['damascusSouthTerminalTransferNotice2026','damascusSouthTerminalFollowup2026']]
];

export const streetServiceRoutes=[
  {label:'حافلات دوما–القصير عدرا',date:'بطاقة صورة من سنة ١٩٥٥',
    segments:[['دوما','القصير عدرا']],ref:'doumaQusayrAdraBus1955Photo',article:'douma-qusayr-adra-bus-photo-1955'},
  {label:'الخطوط الجديدة في ريف دمشق',date:'تقرير بدء التشغيل في ٣ كانون الأول ٢٠٢٥',
    segments:[['دمشق','دوما','حمورية'],['كفربطنا','حمورية','دوما'],['دوما','حرستا','ضاحية الشام'],['دمشق','دروشا','دير خبية']],
    ref:'damascusGhoutaRoutesDec2025',article:'damascus-douma-hamouriya-rural-bus-routes-december-2025'},
  {label:'خطوط إعلان الحافلات الكهربائية',date:'إعلان ١٣ آذار ٢٠٢٦',
    segments:[['المهاجرين','الصناعة'],['السومرية','الكراجات'],['باب توما','جسر الحرية']],
    ref:'damascusElectricBusLineAnnouncement2026',article:'damascus-electric-bus-proposal-three-lines-march-2026'}
];

export const streetServicePhotos=[
  {article:'yusuf-al-azma-square-1995-photo-and-governorate-name',place:azmaSquare,
    file:'azma-square-valdemar-bednarz-1995.jpg',width:960,height:1424,
    label:'ساحة يوسف العظمة سنة ١٩٩٥',alt:'مشاة وسيارات في ساحة دمشق، وتمثال عند طرفها أمام مبنى تظهر عليه صورة كبيرة',
    artist:'Valdemar Bednarz',ref:'azmaSquareBednarzPhoto1995',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
];

const events=[
  ...streetCompletionRecords.map(([, , , , , , , , , , , event])=>event),
  ['nasr-avenue-visual-sightline-khaja-to-hejaz-1918-1920','١٩١٨–١٩٢٠',[1918,1920],'بطاقة منظر لشارع النصر من سوق الخجا نحو الحجاز'],
  ['sabaa-bahrat-decarpentrie-moroccan-expedition-square-names','أواخر عشرينيات القرن العشرين',[1927,1929],'نصب ديكاربانتيري في بطاقة صورة السبع بحرات'],
  ['baghdad-street-damascus-extension-and-1932-aerial-evidence','١٩٣٢',[1932,1932],'صورة جوية لشارع بغداد ومعهد اللاييك وفق بطاقة الفهرس'],
  ['yusuf-and-layla-al-azma-public-memory-and-decree-1947','١٩ تشرين الأول ١٩٤٧',[1947,1947],'صدور مرسوم يحمل اسم ليلى بنت يوسف العظمة'],
  ['umayyad-square-exhibition-ground-photographs-1962-1993','١٩٦٢',[1962,1962],'صورة ساحة الأمويين وأرض المعرض كما يؤرخها وصف البطاقة'],
  ['yusuf-al-azma-square-1995-photo-and-governorate-name','١٩٩٥',[1995,1995],'صورة مؤرخة لساحة يوسف العظمة'],
  ['damascus-freedom-bridge-and-sword-lighting-may-2025','٥ أيار ٢٠٢٥',[2025,2025],'إعلان بدء إنارة تحت جسر الحرية وحول مجسم السيف'],
  ['abbasiyyin-sharqi-tijara-community-lighting-may-2025','٢٢ أيار ٢٠٢٥',[2025,2025],'خبر إنارة شوارع العباسيين وشرقي التجارة'],
  ['damascus-airport-road-and-fairground-lighting-projects-july-2025','٣٠ تموز ٢٠٢٥',[2025,2025],'نشر وصف مشروعي الإنارة على طريق المطار وعقدة المعارض'],
  ['damascus-solar-lamps-rabweh-baramkeh-and-zahira-september-2025','١٧ أيلول ٢٠٢٥',[2025,2025],'نشر تقرير عن تركيب أجهزة الإنارة الشمسية في دمشق'],
  ['damascus-marjeh-square-historic-label-and-2025-denial','١١ تشرين الأول ٢٠٢٥',[2025,2025],'نشر التوضيح البلدي بشأن ساحة المرجة'],
  ['damascus-led-street-lighting-source-split-october-2025','٣٠ تشرين الأول ٢٠٢٥',[2025,2025],'تصريح عن عدد أجهزة الإنارة الموفرة وتوزيع مصادر التغذية'],
  ['damascus-thawra-fayhaa-road-axis-lighting-and-public-works-2025','٢ تشرين الثاني ٢٠٢٥',[2025,2025],'نشر خبر بدء تأهيل محور الثورة–الفيحاء'],
  ['southern-ring-road-lighting-sumariya-qazzaz-november-2025','٢٦ تشرين الثاني ٢٠٢٥',[2025,2025],'نشر تقرير تأهيل إنارة المتحلق الجنوبي'],
  ['damascus-douma-hamouriya-rural-bus-routes-december-2025','٣ كانون الأول ٢٠٢٥',[2025,2025],'خبر بدء خطوط نقل جديدة بين دمشق وبلدات في الريف'],
  ['damascus-book-fair-free-public-shuttles-2026','٤ شباط ٢٠٢٦',[2026,2026],'إعلان حافلات مجانية إلى معرض دمشق للكتاب'],
  ['damascus-electric-bus-proposal-three-lines-march-2026','١٣ آذار ٢٠٢٦',[2026,2026],'إعلان ترتيبات لخطوط الحافلات الكهربائية في دمشق'],
  ['sbeneh-water-purification-station-service-report-april-2026','٧ نيسان ٢٠٢٦',[2026,2026],'نشر وصف محطة مياه السبينة بعد تشغيلها'],
  ['damascus-taxi-counting-sticker-and-service-centres-may-2026','١٠ أيار ٢٠٢٦',[2026,2026],'إعلان بدء إحصاء سيارات الأجرة ونقاط المراجعة'],
  ['damascus-south-bus-terminal-thirtieth-street-transfer-2026','١ تموز ٢٠٢٦',[2026,2026],'خبر نقل خطوط درعا والسويداء إلى كراج الجنوب'],
  ['harasta-main-road-survey-and-rehabilitation-july-october-2026','٦ تموز ٢٠٢٦',[2026,2026],'نشر تقرير المسح الطبوغرافي في حرستا'],
  ['damascus-public-lighting-progress-september-2026-followup','٢ أيلول ٢٠٢٦',[2026,2026],'نشر متابعة تأهيل الإنارة في دمشق'],
  ['baramkeh-damascus-airport-bus-announcement-october-2026','١٠ تشرين الأول ٢٠٢٦',[2026,2026],'إعلان خط حافلات يربط البرامكة بمطار دمشق'],
  ['harasta-main-road-survey-and-rehabilitation-july-october-2026','١٢ تشرين الأول ٢٠٢٦',[2026,2026],'خبر بدء تأهيل الطريق العام في حرستا'],
  ['damascus-suburban-rail-workshop-november-2026','٢٤ تشرين الثاني ٢٠٢٦',[2026,2026],'ورشة لمناقشة دراسة تطوير قطار الضواحي']
];

export const streetServiceEvents=events.map(([article,year,range,label])=>({
  article,year,range,label,refs:streetServiceEvidence.find(row=>row.id===article).refs.slice(0,2)
}));
