const bianquis = 'https://www.persee.fr/doc/mom_0295-6950_1985_act_1_1_3770';
const hoffmann = 'https://eprints.soas.ac.uk/14571/1/Hoffmann_3412.pdf';
const migrationArchive = 'https://dtm.iom.int/syrian-arab-republic';
const population = 'السكان والهجرات والذاكرة';
const urbanism = 'الأحياء والعمران';

export const populationMobilitySources = {
  bianquisGhoutaPlanning1985:['آن ماري بيانكي، من الريف إلى المدينة في الغوطة',bianquis,'ص ٣٦٧–٣٧٩ من أعمال Politiques urbaines dans le monde arabe، نشر ١٩٨٥. وصف ١٩٦٨ وآثار تسارع التوسع.'],
  bianquisGhoutaGrowth1970s:['آن ماري بيانكي، توسع دمشق ودمر وطَبّالة في السبعينيات',bianquis+'?pageId=T1_368','ص ٣٦٨–٣٧٠، توجيه المخطط العمراني، وصف بدايات البناء وتقدير وحدات السكن التعاوني.'],
  kanaanDamascusHousing2014:['مؤيد كنعان، السكن غير المنظم في تجمع دمشق','https://www.univ-lyon3.fr/kanaan-mouayad','ملخص أطروحة نوقشت في ١٩ تشرين الثاني ٢٠١٤، مواطن البحث أسد الدين ودف الشوك والبحدلية والحسينية.'],
  clercDamascusHousing2011:['فاليري كليرك، التنمية العمرانية والأحياء غير المنظمة بدمشق','https://hal.science/halshs-00646307','مستودع HAL، مرجع فصل ٢٠١١ عن تحولات سياسة الإسكان وما بدأ تنفيذه من المشروعات.'],
  hoffmannJaramana2010:['صوفيا هوفمان، معاينة حي جرمانا في الدراسة الميدانية',hoffmann+'#page=62','ص ٦٢–٦٤ الرقمية. ملاحظات ٢٠١٠ عن مباني الشقق والأراضي الباقية والمحال التجارية بعد موجة الهجرة العراقية.'],
  hoffmannIraqiBusiness2010:['صوفيا هوفمان، النشاط التجاري المرتبط بالهجرة العراقية',hoffmann+'#page=135','ص ١٣٥ الرقمية. مقارنة مشاهد من الحياة التجارية في جرمانا والسيدة زينب.'],
  hoffmannDamascusFieldwork:['صوفيا هوفمان، منهج العمل الميداني في دمشق وريفها','https://soas-repository.worktribe.com/output/400519','بطاقة أطروحة جامعة لندن SOAS، ومرجع فصل المناهج ودراسات الأحياء.'],
  euaaDamascusMobility2026:['وكالة الاتحاد الأوروبي للجوء، النزوح والعودة في دمشق في ٢٠٢٦','https://www.euaa.europa.eu/syria-security-situation/2107-conflict-induced-displacement-and-return','الفقرة 2.10.7. مقارنة تقديرَي شباط ٢٠٢٥ ونيسان ٢٠٢٦، توثيق أوضاع بعض الأحياء حتى أيار ٢٠٢٦.'],
  euaaDamascusPopulationMarch2025:['وكالة الاتحاد الأوروبي للجوء، محافظة دمشق في آذار ٢٠٢٥','https://www.euaa.europa.eu/sites/default/files/publications/2025-07/2025_07_EUAA_COI_Report_Syria_Country_Focus.pdf#page=166','ص ١٦٦ الرقمية. تقديرا المنظمة الدولية للهجرة ومنظمة الصحة العالمية لمحافظة دمشق.'],
  euaaRuralPopulationMarch2025:['وكالة الاتحاد الأوروبي للجوء، ريف دمشق في آذار ٢٠٢٥','https://www.euaa.europa.eu/print/pdf/node/27183','تقديرا المنظمة الدولية للهجرة ومنظمة الصحة العالمية لمحافظة ريف دمشق.'],
  iomSyriaMobilityOctober2026:['المنظمة الدولية للهجرة، الجولة ٢١ لرصد الحركة السكانية في سورية',migrationArchive,'فهرس تقارير سورية، منشور ١٧ كانون الأول ٢٠٢٦. يغطي رصد الفترة ١–٣١ تشرين الأول ٢٠٢٦.'],
  unhcrSyriaReturnMethods2026:['مفوضية اللاجئين، مرصد العائدين إلى سورية في ٢٣ نيسان ٢٠٢٦','https://data.unhcr.org/en/documents/download/122528#page=1','لوحة التوزيع على المحافظات. وصف جمع التقدير من بيانات المعابر ومصادر توثيق الحركة وغيرها.'],
  unhcrSyriaReturnEvaluation2026:['مفوضية اللاجئين، تقييم الاستجابة للعودة وإعادة الإدماج','https://www.unhcr.org/sites/default/files/docs/default/2026-11/full-report-%20response-to-the-return-and-reintegration-of-refugees-and-idps-in-syria.pdf#page=27','ص ٢٧ الرقمية. يميز وجهة الحركة والعودة إلى محل الإقامة السابق، مع حديث عن دمشق وريفها.'],
  unhcrSyriaReturnsDecember2026:['مفوضية اللاجئين، التحديث الإقليمي للعودة إلى سورية في كانون الأول ٢٠٢٦','https://www.unhcr.org/docs/default/2026-12/returns-to-syria-regional-update-december-2026.pdf#page=4','ص ٤، توثيق خدمات معلومات وإحالة على المعابر وشروط الموافقة على التسجيل.'],
  iomCoriDamascus2026:['المنظمة الدولية للهجرة، مؤشر مجتمعات العودة في محافظة دمشق','https://dtm.iom.int/reports/syrian-arab-republic-cori-governorate-profile-damascus-governorate-round-5-5-april-10-may','الجولة الخامسة، الفترة من ٥ نيسان إلى ١٠ أيار ٢٠٢٦، صفحة تعريف ملف المحافظة.'],
  iomCoriRural2026:['المنظمة الدولية للهجرة، مؤشر مجتمعات العودة في ريف دمشق','https://dtm.iom.int/reports/syrian-arab-republic-cori-governorate-profile-rural-damascus-governorate-round-5-5-april-10','الجولة الخامسة، الفترة من ٥ نيسان إلى ١٠ أيار ٢٠٢٦، صفحة تعريف ملف المحافظة الريفية.'],
  iomCoriSyriaRound6:['المنظمة الدولية للهجرة، الجولة السادسة من مؤشر مجتمعات العودة',migrationArchive,'فهرس تقارير سورية، منشور ٢٣ كانون الأول ٢٠٢٦ عن فترة التقييم من ١٥ تموز إلى ١٦ آب.'],
  wupSettlements2025:['الأمم المتحدة، تعريفات التحضّر في مراجعة ٢٠٢٥','https://population.un.org/wup/glossary-demographic-terms','تعريف التجمع الحضري، المدينة وفق درجة التحضر، وإعادة التصنيف الإداري.'],
  wupLongRun2025:['الأمم المتحدة، منهج إسقاطات التحضر العالمي لسنة ٢٠٢٥','https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/undesa_pd_2025_wup2025_methodological_report.pdf#page=24','ص ٢٤ الرقمية، نموذج الشبكة العمرانية وطريقة التقدير الاستعادي لما قبل ١٩٧٥.']
};

export const populationMobilityPlaces = [
  {id:'tabbaleh-damascus',title:'طَبّالة عند طريق المطار',aliases:['طبالة','الطبالة','Tabbalé'],description:'موضع شرق دمشق تناوله مسح نمو البناء في الغوطة. تُسند قراءة حقبة السبعينيات إلى وصف الدراسة الميدانية.',refs:['bianquisGhoutaGrowth1970s']},
  {id:'qasiyun-slopes-damascus',title:'سفوح قاسيون في دراسات السكن',aliases:['قاسيون','جبل قاسيون','Qassioun'],description:'موضع دراسات تغير استعمال الأرض وامتداد بعض الأحياء السكنية، مع تمييز سطر قاسيون في التعداد عن السفوح الأوسع.',refs:['bianquisGhoutaGrowth1970s','damascusCensus2004Copy']},
  {id:'al-bahdaliyya-housing-study',title:'البحدلية في دراسة الإسكان حول دمشق',aliases:['البحدلية','Bahdalya'],description:'إحدى حالات دراسة السكن ومبادرات السكان في أطروحة مؤيد كنعان، واردة أيضًا في تعداد بلدات ريف دمشق سنة ٢٠٠٤.',refs:['kanaanDamascusHousing2014','damascusCensus2004Copy']},
  {id:'sayyida-zaynab-rural',title:'السيدة زينب في ريف دمشق',aliases:['السيدة زينب','Sayyida Zaynab'],description:'ترد البلدة ضمن تعداد ريف دمشق ٢٠٠٤، وتظهر في بحث ميداني عن التجارة والهجرة العراقية قبل ٢٠١١.',refs:['damascusCensus2004Copy','hoffmannIraqiBusiness2010']}
];

const study=(id,title,era,axis,summary,places,paragraphs)=>({id,title,era,axis,summary,places,paragraphs,batch:10});

export const populationMobilityStudies = [
  study('ecochard-population-horizon-and-ghouta-1968','سعة سكان دمشق في أفق مخطط ١٩٦٨','modern',urbanism,'يفسر البحث استعمال تقدير السكان في توجيه السكن وحماية أجزاء من الغوطة.',['damascus','ghouta','mezzeh','qasiyun-slopes-damascus'],[
    ['تورد دراسة المياه المنشورة سنة ١٩٧٧ أن مخطط إيكوشار المعد في منتصف الستينيات أخذ في الحسبان نحو مليون ونصف المليون نسمة في أفقه المستقبلي. ويؤرخ سجل آرك نت المشروع العام إلى ١٩٦٨.',['damascus1960WaterSeries','plan1968']],
    ['توضح آن ماري بيانكي توجه المشروع نحو فرعين متصلين بقدم الجبل وجزء من السفوح، مع طوق طرق مقترح يضم أقرب التجمعات وحزام حماية للأرض الزراعية خارجه. وتربط تموضع التوسع بمستوى الري وإمكان الوصول.',['bianquisGhoutaGrowth1970s','plan1968']],
    ['قدرت دراسة المياه سكان ١٩٧٦ في نطاق يقارب الحد الأعلى الذي ناقشه المخطط. يتيح وضع التقدير بجانب الأفق التخطيطي مناقشة سرعة التوسع، ويعتمد التحقق من تنفيذ مناطق السكن على الخرائط وتواريخ البناء.',['damascus1960WaterSeries','bianquisGhoutaPlanning1985']]
  ]),
  study('tabbaleh-qasiyun-housing-growth-1970s','طبالة وسفوح قاسيون في وصف التوسع السكني في السبعينيات','modern',urbanism,'يدرس البحث طرفين للمدينة ظهر فيهما بناء متسارع في المسح الجغرافي.',['tabbaleh-damascus','qasiyun-slopes-damascus','ghouta'],[
    ['تصف بيانكي انتشار البناء في طبالة شمال طريق المطار وعلى أجزاء من سفوح قاسيون خلال السبعينيات. ويساعد وضع الموضعين جنبًا إلى جنب على فهم اختلاف التضاريس بين مدخل الغوطة وسفوح المدينة.',['bianquisGhoutaGrowth1970s']],
    ['يربط المسح تسارع التوسع بتغيرات في الطلب على السكن والعمل، ومنها نمو التوظيف في العاصمة والتغيرات في الزراعة. ويسجل بناءً نُفذ خارج الإجراءات الرسمية في أجزاء من النطاق الذي درسه.',['bianquisGhoutaGrowth1970s','bianquisGhoutaPlanning1985']],
    ['يرد قاسيون أيضًا سطرًا بعنوانه في تعداد ٢٠٠٤. ويمكن الرجوع إلى خرائط الأحياء لتحديد صلته بنطاق السفوح الذي وصفه المسح، وإلى دراسة ميدانية لاحقة لمتابعة اختلاف أحوال السكن.',['damascusCensus2004Copy','kanaanDamascusHousing2014']]
  ]),
  study('barzeh-settlement-and-city-census-2004','برزة البلد ومساكن برزة بين وصف السكن وتعداد ٢٠٠٤','modern',population,'يقارن البحث وصف تغير المباني في برزة بالاسمين اللذين وردا لاحقًا في التعداد.',['barzeh-damascus','damascus-governorate-population','qasiyun-slopes-damascus'],[
    ['تورد بيانكي برزة ضمن مشهد تغيّر البناء السكني على أطراف دمشق، وتشير إلى انتقال بعض المساكن من أشكال مؤقتة إلى أبنية خرسانية. يصف المسح تحولات مرئية في مرحلة من التوسع.',['bianquisGhoutaGrowth1970s']],
    ['يسجل تعداد ٢٠٠٤ في سطر برزة البلد ٣١٬٦٣٤ شخصًا، وفي مساكن برزة ١٥٬٧٠٥، ويبلغ الجمع ٤٧٬٣٣٩ للسطرين. يقيّد الأرشيف هذا الناتج بجدول السنة ومستوى الحي.',['damascusCensus2004Copy']],
    ['يسمي التقرير الإداري المعاصر برزة وحدة من وحدات محافظة دمشق. وتحتاج المقارنة بين مساحة الدراسة الأولى ومجموع السطرين ومجال تلك الوحدة إلى حدود مؤرخة من كل مرجع.',['damascusCensus2004Copy','damascusEUAACityDistricts','bianquisGhoutaGrowth1970s']]
  ]),
  study('dummar-cooperative-dwellings-project-1980s','مشروع السكن التعاوني في دمر في دراسة ١٩٨٥','modern',urbanism,'يفرق البحث بين عدد الوحدات المتوقعة في دراسة المشروع وعدد المقيمين في الضاحية في التعداد اللاحق.',['dummar','wadi-barada','damascus'],[
    ['ذكر مسح بيانكي أن مشروع دمر التعاوني كان في مرحلة أكثر تقدمًا من المشاريع التي ناقشتها في السياق نفسه. قدّرت أن المشروع سيتيح ٥٬٢٠٠ وحدة سكنية.',['bianquisGhoutaGrowth1970s']],
    ['تستعمل الدراسة هذا العرض لفهم استيعاب الطلب السكني في غرب دمشق، وتضع تقدير الوحدات ضمن حزمة من طرق التوسع العام والتعاوني. يثبت النص عددًا مستهدفًا في المشروع كما وصفته الباحثة.',['bianquisGhoutaGrowth1970s','bianquisGhoutaPlanning1985']],
    ['يعطي تعداد ٢٠٠٤ رقمًا للمقيمين في ضاحية دمر وسطرين منفصلين للشرقية والغربية. يساعد تمييز المساكن من المقيمين في تحديد نوع السجلات المطلوبة لتأريخ إشغال المشروع.',['damascusCensus2004Copy','bianquisGhoutaGrowth1970s']]
  ]),
  study('damascus-informal-settlement-sample-kanaan','أسد الدين ودف الشوك والبحدلية في دراسة إسكان دمشق','current',urbanism,'تعرض الدراسة حدود ثلاث حالات بحثية من حيَّين وبلدة وتصلها بأسئلة انتقال الأسر.',['damascus','al-bahdaliyya-housing-study','rural-damascus-governorate-population'],[
    ['درس مؤيد كنعان حيَّي أسد الدين ودف الشوك والبحدلية لدراسة سوق الأرض والسكن خارج التنظيم. وجمع بين قراءة مشروعات عمرانية ومقابلات ميدانية ووصف مراحل إنشاء المساكن في الحالات التي درسها.',['kanaanDamascusHousing2014']],
    ['يذكر الملخص تقديرًا قريبًا من ٤٠٪ من سكان التجمع العمراني لدمشق في مناطق سكن غير نظامية سنة ٢٠٠٤. ويحدد صراحة نطاق التجمع؛ كما أن نتائج مقابلات الأسر وُصفت لعينة الأمكنة التي شملها العمل.',['kanaanDamascusHousing2014','censusUrbanUnitUN']],
    ['تناول كنعان الحسينية كموقع دراسة لإعادة الإسكان. وتوضح فاليري كليرك من جانبها كيف تغيّرت أولويات السياسة العمرانية والسكنية قُبيل ٢٠١١. يقدم المصدران إطارًا لقراءة انتقال الأسر عند توافر شهادة مأذون بها أو سجل منشور.',['kanaanDamascusHousing2014','clercDamascusHousing2011']]
  ]),
  study('jaramana-iraqi-migration-fieldwork-2010','جرمانا في معاينة الهجرة العراقية سنة ٢٠١٠','modern',population,'تصل الدراسة مشهد الأبنية والمحال في المعاينة الميدانية برقم البلدة في تعداد ٢٠٠٤.',['jaramana-rural','ghouta','rural-damascus-governorate-population'],[
    ['يرد اسم جرمانا في تعداد ٢٠٠٤ على مستوى الناحية والبلدة بالعدد نفسه، ١١٤٬٣٦٣. يعين هذا موضع الإحالة قبل التغيرات السكنية التي وصفتها صوفيا هوفمان في السنوات اللاحقة.',['damascusCensus2004Copy','hoffmannDamascusFieldwork']],
    ['في عملها الميداني مطلع ٢٠١٠ وصفت هوفمان أبنية حديثة ومساكن غير مكتملة، ومساحات مفتوحة بين بعض الأبنية، ونمو النشاط العقاري وخدمات الطعام بعد ازدياد الهجرة العراقية في ٢٠٠٦.',['hoffmannJaramana2010']],
    ['تسجل الدراسة كيف ظهرت الهجرة في استعمال الشارع وعرض المساكن. وتظل المقارنة العددية بين الجاليات والأسَر المحلية بحاجة إلى بيانات مستقلة بالوحدة الجغرافية والفئة السكانية نفسيهما.',['hoffmannJaramana2010','damascusCensus2004Copy','censusUrbanUnitUN']]
  ]),
  study('sayyida-zaynab-jaramana-migrant-businesses','أعمال المهاجرين العراقيين في السيدة زينب وجرمانا','modern','الحرف والأسواق والتجارة','تقرأ مادة ميدانية عن المهارات والعمل في بلدتين على حافة دمشق قبل ٢٠١١.',['sayyida-zaynab-rural','jaramana-rural','damascus'],[
    ['تذكر هوفمان في دراستها أن محالًا يديرها عراقيون ظهرت في السيدة زينب وجرمانا، ومنها المطاعم والمخابز. وتربط الأمثلة بالمقدرة على تأمين رأس مال أو الاستفادة من خبرة سابقة.',['hoffmannIraqiBusiness2010']],
    ['تظهر السيدة زينب في جدول ٢٠٠٤ بسطر ١٣٦٬٤٢٧ في ريف دمشق. يعطي السطر عدد المقيمين في وحدة التعداد، فيما تعرّف المقابلات بعض المهن والتجارب في السنوات التالية.',['damascusCensus2004Copy','hoffmannIraqiBusiness2010']],
    ['يتيح المسح الميداني دراسة تغير سوق العمل والمحال مع الهجرة. وسجلات العائلات المستقبلية يمكن أن تربط حرفةً أو تاريخ انتقال بمصدر مأذون، مع حفظ بيانات الدراسة التجميعية في بطاقة البلدة.',['hoffmannDamascusFieldwork','hoffmannIraqiBusiness2010']]
  ]),
  study('damascus-displacement-share-feb-2025-april-2026','حصة النزوح في محافظة دمشق بين شباط ٢٠٢٥ ونيسان ٢٠٢٦','current',population,'كيف تغيّرت النسبة المقربة مع تقارب تقدير عدد النازحين داخليًا.',['damascus-governorate-population','damascus'],[
    ['تنقل وكالة الاتحاد الأوروبي عن رصد المنظمة الدولية للهجرة نحو ٥٨٩ ألف نازح داخليًا من نحو ١٫٩٦ مليون نسمة في محافظة دمشق في شباط ٢٠٢٥. ويقابل ذلك نحو ٣٠٪ في التقريب المعلن.',['euaaDamascusMobility2026']],
    ['في نيسان ٢٠٢٦ بقي التقدير المقرب للنازحين نحو ٥٨٩ ألفًا، بينما كان مجموع المحافظة ١٬٩٠٠٬٢٥٤ في جدول التقرير. وتقرّب الحصة إلى ٣١٪ مع هذا المجموع.',['euaaDamascusMobility2026','damascusEUAACityDistricts']],
    ['تدل قراءة العدد والحصة معًا على أثر تغيير المقام. تقيد الأرقام بجولة الرصد، ولقياس الانتقال الفردي أو المسار بين الأحياء تُستخدم بيانات تراكمية متخصصة متى أمكن تحديد نطاقها وتاريخها.',['euaaDamascusMobility2026','iomSyriaMobilityOctober2026']]
  ]),
  study('damascus-and-rif-population-agency-estimates-march-2025','تقديرا الهجرة والصحة لسكان دمشق وريفها في آذار ٢٠٢٥','current',population,'يقارن البحث إسناد تقديرَي كل محافظة إلى جهتيهما في تاريخ واحد.',['damascus-governorate-population','rural-damascus-governorate-population'],[
    ['في آذار ٢٠٢٥ نقل تقرير وكالة الاتحاد الأوروبي لمحافظة دمشق ١٬٨٨١٬١٤٦ عن المنظمة الدولية للهجرة، و١٬٨١٢٬٥٨٤ عن منظمة الصحة العالمية. وسجل الأول ضمن وصف رصد المقيمين والنازحين والعائدين من الخارج.',['euaaDamascusPopulationMarch2025']],
    ['وفي ريف دمشق نشر التقرير نفسه ٥٬١٢٠٬٤٢٢ عن المنظمة الدولية للهجرة، و٣٬٣٩٥٬٤٩١ عن منظمة الصحة العالمية. يظهر مقدار التباين في المصدرين عند الانتقال إلى نطاق الريف.',['euaaRuralPopulationMarch2025']],
    ['تحفظ بطاقة الدراسة نسخة كل تقدير وتاريخها. ولمقارنة السلاسل مع تعداد ٢٠٠٤ يُراعى اختلاف طرق الرصد والتغطية وتصنيف الفئات. وتظل أرقام آذار مؤرخة بصرف النظر عن أي تحديث لاحق.',['euaaDamascusPopulationMarch2025','euaaRuralPopulationMarch2025','damascusCensus2004Governorate']]
  ]),
  study('damascus-2026-return-destination-versus-place-of-origin','وجهة العودة ومحل الإقامة السابق في تقارير ٢٠٢٦','current',population,'يفسر البحث وحدتي القياس في تقارير العودة وكيف ينعكس الفرق على قراءة بيانات دمشق وريفها.',['damascus-governorate-population','rural-damascus-governorate-population'],[
    ['يعرض مرصد مفوضية اللاجئين في ٢٣ نيسان ٢٠٢٦ تقديرات للأشخاص القادمين إلى سورية، تجمع معلومات متابعة المعابر وتقارير حركة السكان. ويظهر توزيع تقديري بحسب المحافظة المستقبلة في اللوحة.',['unhcrSyriaReturnMethods2026']],
    ['يميّز تقييم المفوضية المنشور في تشرين الثاني ٢٠٢٦ حركة العائدين داخل البلاد عن حالات الاستقرار في مكان الأصل أو الإقامة المعتادة. وتظهر دمشق وريف دمشق في سياق مناقشة ما يواجهه بعض السكان من قيود على استعادة السكن.',['unhcrSyriaReturnEvaluation2026']],
    ['يوضح التحديث الإقليمي في كانون الأول دور معلومات المعابر وإحالات الخدمات عند موافقة العائدين على التسجيل. ويستخدم الأرشيف هذه التقارير لقراءة إجماليات الحركة وشروط جمعها على مستوى المحافظة.',['unhcrSyriaReturnsDecember2026','unhcrSyriaReturnMethods2026']]
  ]),
  study('damascus-communities-of-return-index-2026','مؤشر مجتمعات العودة في دمشق وريفها سنة ٢٠٢٦','current','النقل والخدمات والصحة','يوضح البحث نطاق ملفات المحافظتين بالنسبة إلى رصد ظروف الاستقرار والخدمات.',['damascus-governorate-population','rural-damascus-governorate-population','darayya','douma'],[
    ['تنشر المنظمة الدولية للهجرة ملفين لمحافظة دمشق ومحافظة ريفها ضمن الجولة الخامسة لمؤشر مجتمعات العودة، عن الزيارات والتقييم من ٥ نيسان إلى ١٠ أيار ٢٠٢٦. الغرض المعلن هو قراءة ظروف العودة والمواضع التي تحتاج إلى متابعة.',['iomCoriDamascus2026','iomCoriRural2026']],
    ['صدر في ٢٣ كانون الأول تقرير الجولة السادسة العام، وكان نطاق الرصد من ١٥ تموز إلى ١٦ آب من السنة نفسها. ويبقى تاريخ الملاحظة منفصلًا عن تاريخ نشر التقرير.',['iomCoriSyriaRound6']],
    ['يسجل هذا الفهرس المؤشر ضمن مصادر ظروف العودة التي تشمل احتياجات السكن والخدمات. وتحفظ تقديرات عدد المقيمين والنازحين في سلسلة الرصد السكاني التي تستخدم جولات منفصلة، ومنها جولة تشرين الأول.',['iomCoriDamascus2026','iomCoriRural2026','iomSyriaMobilityOctober2026']]
  ]),
  study('damascus-urban-footprint-versus-municipal-definition-2025','حدود دمشق في المقياس الإداري ومقياس التحضّر','current','الحكم والإدارة والسياسة','يفسر البحث كيف يغيّر تعريف المدينة معنى عدد السكان في أدوات التحضر الحديثة.',['damascus-governorate-population','rural-damascus-governorate-population','ghouta'],[
    ['تعرّف الملاحظات الفنية للأمم المتحدة المدينة الإدارية وفق حدودها القانونية، وتعرض التجمع الحضري على مستوى العمران المتصل. وقد يدخل في مجال العمران المتصل سكن يقع في محافظة مختلفة.',['censusUrbanUnitUN','wupSettlements2025']],
    ['تستخدم مراجعة التحضر العالمية ٢٠٢٥ وحدات شبكية وتعريفًا يقوم على الاتصال والكثافة وإجمالي السكان. وتنبّه وثيقة المنهج إلى استعمال تقديرات استعادية في دراسات الفترات السابقة لتوافر صور الأقمار على نطاق واسع منذ ١٩٧٥.',['wupSettlements2025','wupLongRun2025']],
    ['في تجربة دمشق، تحافظ دراسة سكان المحافظة على حدودها وقت التعداد، ويقرأ نمو التجمع الكثيف ضمن حدوده ومقياسه. ويمكن أن تبرز خرائط الغوطة علاقات عمرانية مع بقاء دفتر العدد مقيدًا بسطره الإداري.',['damascusCensus2004Governorate','damascusEUAACityDistricts','censusUrbanUnitUN','wupSettlements2025']]
  ])
];

export const populationMobilityEvents = [
  {year:'٢٠١٠م',label:'معاينة ميدانية للتغير السكني والنشاط التجاري في جرمانا',range:[2010,2010],refs:['hoffmannJaramana2010'],article:'jaramana-iraqi-migration-fieldwork-2010'},
  {year:'٢٠١٤م',label:'مناقشة دراسة ميدانية عن سكن تجمع دمشق',range:[2014,2014],refs:['kanaanDamascusHousing2014'],article:'damascus-informal-settlement-sample-kanaan'},
  {year:'آذار ٢٠٢٥م',label:'صدور تقديرات مختلفة لدمشق وريف دمشق عن جهتين',range:[2025,2025],refs:['euaaDamascusPopulationMarch2025','euaaRuralPopulationMarch2025'],article:'damascus-and-rif-population-agency-estimates-march-2025'},
  {year:'نيسان–أيار ٢٠٢٦م',label:'رصد ظروف العودة في محافظتَي دمشق وريف دمشق',range:[2026,2026],refs:['iomCoriDamascus2026','iomCoriRural2026'],article:'damascus-communities-of-return-index-2026'}
];

export const mobilityComparisons = [
  {label:'تقديرات محافظة دمشق في آذار ٢٠٢٥',note:'تقديران وردا في تقرير واحد عن المحافظة.',study:'damascus-and-rif-population-agency-estimates-march-2025',unit:'محافظة',values:[[2025,1881146,'euaaDamascusPopulationMarch2025','المنظمة الدولية للهجرة'],[2025,1812584,'euaaDamascusPopulationMarch2025','منظمة الصحة العالمية']]},
  {label:'تقديرات محافظة ريف دمشق في آذار ٢٠٢٥',note:'تقديران وردا في تقرير واحد عن ريف دمشق.',study:'damascus-and-rif-population-agency-estimates-march-2025',unit:'محافظة',values:[[2025,5120422,'euaaRuralPopulationMarch2025','المنظمة الدولية للهجرة'],[2025,3395491,'euaaRuralPopulationMarch2025','منظمة الصحة العالمية']]}
];
