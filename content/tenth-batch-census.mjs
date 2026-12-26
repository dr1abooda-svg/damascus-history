const census = 'https://pop-stat.mashke.org/syria-census-2004.htm';
const khoury = 'https://api.pageplace.de/preview/DT0400.9781400858392_A23704755/preview-9781400858392_A23704755.pdf';
const population = 'السكان والهجرات والذاكرة';
const urbanism = 'الأحياء والعمران';
const administration = 'الحكم والإدارة والسياسة';

export const censusSources = {
  damascusMandateCensusKhoury:['فيليب خوري، سكان المدن السورية في عهد الانتداب',khoury+'#page=34','Syria and the French Mandate، ص ١١–١٢، الجدولان I-1 وI-2. أرقام المدن والمحافظات ومراجع ويدمر وفوكنو ومجموعة إحصاءات سورية ولبنان.'],
  damascusQuartersKhouryArticle:['فيليب خوري، أحياء دمشق خلال الانتداب الفرنسي','https://doi.org/10.1017/S0020743800028543','International Journal of Middle East Studies، المجلد ١٦، ع ٤، ١٩٨٤، ص ٥٠٧–٥٤٠. يذكر في افتتاح المقال تقديري ١٩٢٢ و١٩٤٣.'],
  damascusEarlyMandateCensus:['حوليات الجغرافيا، تعداد سورية ولبنان ١٩٢١–١٩٢٢','https://www.persee.fr/doc/geo_0003-4010_1924_num_33_181_9758?pageId=T1_74','ص ٧٤ في عدد سنة ١٩٢٤. منهج جمع الرقم العام والملحقات الإقليمية واستثناء بعض الفئات من الإجمالي الأول.'],
  damascusMandateHandbook1942:['الدليل الإحصائي لدول الشرق الأوسط، مناطق سورية ومدنها','https://fada.birzeit.edu/bitstream/20.500.11889/4897/1/statisticalhandb00jewi.pdf#page=111','الجدول ٣ للمناطق في ١٩٣٢ و١٩٣٨ و١٩٤٢، ثم جدول المدن. نسخة منشورة في مستودع جامعة بيرزيت.'],
  damascus1960WaterSeries:['آن ماري بيانكي، المياه في دمشق وغوطتها','https://www.persee.fr/doc/geoca_0035-113x_1977_num_52_1_7148?pageId=T1_37','ص ٣٧، ١٩٧٧. رقم تعداد ١٩٦٠ الذي استخدمته الدراسة، وتقدير ١٩٧٦، وسعة أفق المخطط.'],
  damascusUNUrbanization1995:['الأمم المتحدة، دمشق في تقرير تحديات التحضر','https://digitallibrary.un.org/record/208314/files/TheChallengeOfUrbanization.pdf#page=83','الملف الرقمي ص ٨٣. مدينة دمشق في تعداد ١٩٦٠، التجمع الحضري في ١٩٥٠–١٩٩٥ وكثافة المحافظة.'],
  damascusPopulationJICAPlanning:['الوكالة اليابانية للتعاون الدولي، دراسة التخطيط والنقل لدمشق الكبرى','https://openjicareport.jica.go.jp/pdf/11511896_01.pdf#page=42','ص ٤٢ الرقمية. وصف تطور سكان العاصمة، بيانات البلدية وتقديرات النمو في مواد التخطيط.'],
  damascusHousingJICA1997:['الوكالة اليابانية للتعاون الدولي، سكان دمشق وأسرها في مسح الإسكان','https://openjicareport.jica.go.jp/pdf/11406246_04.pdf#page=59','ص ٥٩ الرقمية. تعداد ١٩٩٤ كما نقله تقرير البلدية والمتوسط لكل مسكن ولكل أسرة، ومقابلات حزيران ١٩٩٧.'],
  damascusRuralCensusJICA:['الوكالة اليابانية للتعاون الدولي، أعداد سكان ريف دمشق في ثلاثة تعدادات','https://openjicareport.jica.go.jp/pdf/11879095_02.pdf#page=175','الجدول 7.2.3 من دراسة الصرف الصحي. تعدادات ١٩٨١ و١٩٩٤ و٢٠٠٤ ومعدلات النمو المشتقة.'],
  damascusEnergyForecastJICA:['الوكالة اليابانية للتعاون الدولي، أعداد دمشق وريف دمشق في نموذج الطاقة','https://openjicareport.jica.go.jp/pdf/11529161_02.pdf#page=61','الجدول 4.2-5، ص IV-24. سلسلة للنموذج بألف نسمة وتوقعات إلى ٢٠١٠.'],
  damascusCensus2004Copy:['تعداد سورية ٢٠٠٤، تفريغ جدول المركز والأحياء والبلدات',census,'تاريخ العد ٢٢ أيلول ٢٠٠٤، نسخة إلكترونية مجمعة. يميز ترتيب الجدول بين المحافظة والمركز والبلدة والحي.'],
  damascusCensus2004Governorate:['وكالة الاتحاد الأوروبي للجوء، خلاصة تعداد محافظة دمشق ٢٠٠٤','https://www.ecoi.net/en/file/local/2050272/2021_04_EASO_COI%20Report_Syria_Socio_economic_situation_Damascus_city.pdf#page=11','ص ١١ الرقمية من تقرير نيسان ٢٠٢١، إحالة إلى المكتب المركزي للإحصاء، الإجمالي وتوزيعه حسب الجنس.'],
  damascusEUAACityDistricts:['وكالة الاتحاد الأوروبي للجوء، وحدات دمشق الإدارية في تقرير تموز ٢٠٢٦','https://www.euaa.europa.eu/print/pdf/node/31955','الفقرة 2.10.1، الوحدات الست عشرة وتقدير المنظمة الدولية للهجرة في نيسان ٢٠٢٦.'],
  damascusEUAARuralDistricts:['وكالة الاتحاد الأوروبي للجوء، مناطق ريف دمشق في تقرير تموز ٢٠٢٦','https://www.euaa.europa.eu/syria-security-situation/2111-administrative-division-and-population-estimates','الفقرة 2.11.1، المناطق التسع والنواحي، مع تقديرات منسوبة إلى جهاتها وتواريخها.'],
  censusUrbanUnitUN:['الأمم المتحدة، الملاحظات الفنية لسكان المدن والتجمعات','https://unstats.un.org/unsd/demographic/sconcerns/densurb/densurbanNotes.htm','التعريفات الخاصة بالمدينة ذات الحدود القانونية والتجمع المبني وتحذيرات المقارنة.']
};

export const censusPlacesIndex = [
  {id:'damascus-governorate-population',title:'محافظة دمشق في السجلات السكانية',aliases:['محافظة دمشق','مركز دمشق','Damascus City Governorate'],description:'بطاقة للنطاق الإداري في التعدادات الحديثة وتقارير الرصد السكانية. يظهر إجمالي المحافظة منفصلًا عن وحداتها الداخلية وعن ريف دمشق.',refs:['damascusCensus2004Governorate','damascusEUAACityDistricts']},
  {id:'rural-damascus-governorate-population',title:'محافظة ريف دمشق في السجلات السكانية',aliases:['ريف دمشق','محافظة ريف دمشق','Rif Dimashq'],description:'نطاق إحصائي يضم مناطق من الغوطة ووادي بردى والقلمون وغيرها. ترد حدوده المعاصرة وأرقام تعداده في مراجع مستقلة عن محافظة العاصمة.',refs:['damascusRuralCensusJICA','damascusEUAARuralDistricts']},
  {id:'barzeh-damascus',title:'برزة في دمشق',aliases:['برزة','برزة البلد','مساكن برزة','Barzeh'],description:'موضع داخل محافظة دمشق. يورد تعداد ٢٠٠٤ برزة البلد ومساكن برزة ضمن أسطر الأحياء ويورد التقرير الإداري الأحدث برزة على مستوى تقسيم المدينة.',refs:['damascusCensus2004Copy','damascusEUAACityDistricts','barzehGeoCoordinate','alwazSuburbs1968Plan']},
  {id:'jobar-damascus',title:'جوبر في دمشق',aliases:['جوبر','جوبر الغربي','جوبر الشرقي','Jowbar'],description:'موضع في القسم الشرقي من دمشق يسجله تعداد ٢٠٠٤ في سطرين، وله صلات تاريخية بالبلدات المجاورة في الغوطة.',refs:['damascusCensus2004Copy','damascusEUAACityDistricts']},
  {id:'arbin-zamalka-rural',title:'عربين وزملكا في جدول ريف دمشق',aliases:['عربين','زملكا','Arbin','Zamalka'],description:'يرد اسما البلدتين في ناحية عربين في تفريغ تعداد ٢٠٠٤. موضع الدراسة هنا وحدة إحصاء تضم البلدتين بحسب ترتيب الجدول.',refs:['damascusCensus2004Copy']},
  {id:'jaramana-rural',title:'جرمانا في ريف دمشق',aliases:['جرمانا','Jaramana'],description:'مدينة على حافة التجمع العمراني للعاصمة، ويرد اسمها أيضًا بصفة الناحية في تعداد ٢٠٠٤.',refs:['damascusCensus2004Copy','damascusEUAARuralDistricts','jaramanaReturnCoordinate']},
  {id:'douma-modern-census-district',title:'منطقة دوما في تعداد ٢٠٠٤',aliases:['منطقة دوما','مركز دوما','Douma census district'],description:'تشمل بطاقة البحث ثلاثة مستويات في الجدول المؤرخ، المنطقة والمركز ومدينة دوما. لكل مستوى رقم مستقل.',refs:['damascusCensus2004Copy','damascusEUAARuralDistricts']}
];

const study=(id,title,axis,summary,places,paragraphs)=>({id,title,era:'modern',axis,summary,places,paragraphs,batch:10});

export const censusStudies = [
  study('damascus-count-at-start-of-mandate-1922','رقم سكان مدينة دمشق في مطلع الانتداب','السكان والهجرات والذاكرة','يقارن البحث تقدير ١٩٢٢ للمدينة بإطار تعداد سورية ولبنان ١٩٢١–١٩٢٢.',['damascus','damascus-governorate-population'],[
    ['يفتتح فيليب خوري دراسته عن أحياء دمشق بتقدير للمدينة سنة ١٩٢٢. يضع في الهامش العدد ١٦٩٬٣٦٧ ويقرّبه في سياق وصف نمو المدينة قبل أواخر الانتداب.',['damascusQuartersKhouryArticle']],
    ['يشير تقرير إحصائي منشور سنة ١٩٢٤ إلى عدّ سورية ولبنان في ١٩٢١–١٩٢٢ ويعرض إجماليًا استبعد بعض الفئات في عرض الجدول الأول، ثم أضاف تقديرات للبدو وبعض المهاجرين الحديثين في شرحه الإجمالي. كانت «دولة دمشق» إحدى وحدات ذلك العرض الإقليمي.',['damascusEarlyMandateCensus']],
    ['يُفهرس تقدير خوري تحت مدينة دمشق، ويُفهرس تقرير ١٩٢٤ تحت التقسيم الإقليمي الذي حمل اسمها. وتعود المقارنة مع سالنامة ١٣١٦هـ إلى السطر المعنون «نفس الشام»، مع ذكر اختلاف نظم العد والفترات.',['damascusQuartersKhouryArticle','damascusEarlyMandateCensus','annual1316Population']]
  ]),
  study('damascus-mandate-town-population-1932-1943','دمشق في جدول المدن السورية ١٩٣٢–١٩٤٣',population,'يعرض فهرس خوري ثلاث قراءات لسكان المدينة مع إحالات إلى الإحصاءات التي نقل عنها.',['damascus','old-city'],[
    ['يورد الجدول I-1 في كتاب خوري ٢١٦٬٠٠٠ لمدينة دمشق سنة ١٩٣٢، و٢٣٨٬٤٨٠ لسنة ١٩٣٦، و٢٨٦٬٣١٠ لسنة ١٩٤٣. ويسند الجدول إلى عمل روبرت ويدمر وإميل فوكنو ومجموعة الإحصاءات السورية واللبنانية.',['damascusMandateCensusKhoury']],
    ['ينشر المقال الخاص بأحياء دمشق التقريب إلى ٢٨٦ ألفًا في ١٩٤٣ مستخدمًا الرقم في وصف التغير خلال الانتداب. يثبت الأرشيف دقة كل نقل بحسب موضعه في النص والجدول.',['damascusQuartersKhouryArticle','damascusMandateCensusKhoury']],
    ['تغطي خريطة ١٩٤٢ جانبًا من الامتداد العمراني قرب هذا التاريخ. الخريطة تساعد في قراءة الأحياء والطرق، فيما يجيء العدد من الجدول الديموغرافي وفق وحدته.',['damascusPlan1942','damascusMandateCensusKhoury']]
  ]),
  study('damascus-district-and-city-1942-1943-tables','دمشق المدينة ودمشق المحافظة في جدولَي ١٩٤٢ و١٩٤٣',administration,'يقارن البحث نطاق المنطقة في دليل بيرزيت بأعمدة الحضر والريف في جدول خوري.',['damascus','damascus-governorate-population','ghouta'],[
    ['يورد الدليل الإحصائي لدول الشرق الأوسط ٦٠٧٬٩٠٠ لسكان منطقة دمشق سنة ١٩٤٢ ضمن جدول المساحة والكثافة والسكان. ويشير هامشه إلى تقديرات في تلك السنة وتصويبها بعد عدّ كانون الأول.',['damascusMandateHandbook1942']],
    ['في جدول خوري لسنة ١٩٤٣ يبلغ مجموع محافظة دمشق ٦٠٣٬٨٨٩. تحسب المدينة في عمود منفرد، ٢٨٦٬٣١٠، وتظهر ضمن إجمالي الحضر البالغ ٣١٤٬٨٥٤، فيما بلغ مجموع الريف ٢٨٩٬٠٣٥.',['damascusMandateCensusKhoury']],
    ['تقارب إجماليَي ١٩٤٢ و١٩٤٣ يدعو إلى فحص الحدود وقواعد احتساب السكان قبل حساب تغير سنوي. ويحافظ سجل الأرشيف على تاريخ كل رقم ونطاقه واسم الجدول الذي أثبته.',['damascusMandateHandbook1942','damascusMandateCensusKhoury','censusUrbanUnitUN']]
  ]),
  study('damascus-census-1960-two-reported-totals','قراءتان لرقم سكان دمشق في تعداد ١٩٦٠',population,'توضح الدراسة موضع اختلاف بين رقم تقرير التحضر ورقم دراسة المياه، وتحفظ نصيب كل قراءة من الدقة.',['damascus','damascus-governorate-population','ghouta'],[
    ['تذكر دراسة المياه في دمشق والغوطة المنشورة سنة ١٩٧٧ رقم ٥٣٠ ألف نسمة للمدينة في تعداد ١٩٦٠. وتضع إلى جانبه تقديرًا بين مليون وربع المليون ومليون ونصف المليون لسنة ١٩٧٦.',['damascus1960WaterSeries']],
    ['يذكر تقرير تحديات التحضّر للأمم المتحدة ٥٥٢ ألفًا لمدينة دمشق في تعداد ١٩٦٠، ويستخدم التجمع الحضري لتتبع مسار مختلف من ١٩٥٠ إلى ١٩٩٥. وتعرض دراسة التخطيط أرقامًا تدور بين ٥٥٠ و٥٧٠ ألفًا خلال ١٩٦٠–١٩٦٢.',['damascusUNUrbanization1995','damascusPopulationJICAPlanning']],
    ['تُعرض القراءتان بوصفهما رقمين نقلهما مصدران. ويلزم الرجوع إلى طبعة التعداد الأصلية وجداول الملحق لتعيين مقدار ما يرجع إلى التقريب أو تعريف الحد العمراني.',['damascus1960WaterSeries','damascusUNUrbanization1995','censusUrbanUnitUN']]
  ]),
  study('damascus-density-versus-agglomeration-1960-1995','الكثافة في محافظة دمشق ونمو تجمعها الحضري',urbanism,'يفصل التقرير الأممي بين سكان التجمع وكثافة المحافظة في إطارين مختلفين.',['damascus','damascus-governorate-population','rural-damascus-governorate-population'],[
    ['في تقرير الأمم المتحدة يبدأ منحنى التجمع الحضري عند نحو ٣٦٧ ألفًا سنة ١٩٥٠، ويقارب ٢٫١ مليون سنة ١٩٩٥. ويناقش التقرير تباطؤ معدل النمو السنوي في أول التسعينيات قياسًا بالفترة الأقدم.',['damascusUNUrbanization1995']],
    ['يسجل النص أيضًا كثافة محافظة دمشق من ٥٬٢٤٧ شخصًا لكل كيلومتر مربع سنة ١٩٦٠ إلى ١٠٬٥٩٣ سنة ١٩٨١. يقيس هذا المؤشر عدد السكان على مساحة إدارية محددة، فيما يسجل رقم التجمع سكان المجال المتصل بحسب تعريف المصدر.',['damascusUNUrbanization1995','censusUrbanUnitUN']],
    ['تسمح مقارنة المسارين بطرح سؤال أثر انتقال السكن إلى الأطراف على الكثافة. ويتطلب قياس هذا الأثر في سنة معينة جدول محافظة وحدودًا مطابقة له وتبريرًا لتعريف التجمع في السنة نفسها.',['damascusUNUrbanization1995','censusUrbanUnitUN']]
  ]),
  study('damascus-housing-household-unit-1994-1997','المسكن والأسرة في تعداد ١٩٩٤ ومسح ١٩٩٧',population,'يفرق التقرير بين متوسط الأسرة ومتوسط الإشغال وبين عينة مقابلات ومجموع سكان المدينة.',['damascus','damascus-governorate-population'],[
    ['ينقل تقرير تعاون ياباني عن بلدية دمشق اعتماد نحو ١٫٣٨ مليون نسمة في ١٩٩٤. ويضع في عرضه لمؤشرات تلك السنة نحو ستة أشخاص للمسكن وخمسة أشخاص وعُشرًا للأسرة.',['damascusHousingJICA1997']],
    ['في مقابلات حزيران ١٩٩٧ لعينة الدراسة بلغ متوسط الأسرة ٨٫١ أفراد. تختص هذه النتيجة بمن شملهم المسح؛ وتُحفظ وحدات القياس وتاريخها عند مقارنتها بأرقام البلدية.',['damascusHousingJICA1997']],
    ['تحتاج قراءة الفرق إلى تعريف المسكن والأسرة المعتمدين في السؤال الإحصائي ومدى مشاركة أكثر من أسرة للمسكن. وتتعامل دراسة تقدير الطلب على الطاقة مع حجم الأسرة كمدخل آخر لهدف تخطيطي محدد.',['damascusHousingJICA1997','damascusEnergyForecastJICA']]
  ]),
  study('rural-damascus-governorate-census-1981-2004','تعداد ريف دمشق في ١٩٨١ و١٩٩٤ و٢٠٠٤',population,'تحفظ الدراسة الرقم العام لكل تعداد ومصدره وحدود استعماله في المقارنة.',['rural-damascus-governorate-population','darayya','douma'],[
    ['ينقل جدول دراسة الصرف الصحي عن التعدادات ٩١٨٬٥٥١ مقيمًا في ريف دمشق سنة ١٩٨١، و١٬٦٤٦٬٧٤٤ سنة ١٩٩٤، و٢٬٢٧٣٬٠٧٤ سنة ٢٠٠٤. اعتمد الفريق التعداد لضبط أساس الإسقاط في مشروعه.',['damascusRuralCensusJICA']],
    ['سجّل واضعو التقرير معدل زيادة سنويًا بلغ ٤٫٥٩٪ في الفترة الأولى و٣٫٢٨٪ في الثانية. وشرحوا إمكان الاختلاف بين مكان القيد ومكان الإقامة الفعلية عند استعمال السجلات الإدارية.',['damascusRuralCensusJICA']],
    ['أرقام الفترات تخص محافظة ريف دمشق. وتوفر تفصيلات ٢٠٠٤ مواضع أصغر في الغوطة وداريا ودوما وغيرها، بما يسمح بإسناد سؤال القرية أو البلدة إلى سطرها الخاص.',['damascusRuralCensusJICA','damascusCensus2004Copy']]
  ]),
  study('damascus-governorate-centre-yarmouk-census-2004','محافظة دمشق ودمشق واليرموك في جدول ٢٠٠٤',administration,'تعاد قراءة السطرين اللذين يكونان مجموع المركز وفق تقسيم التعداد المنقول.',['damascus-governorate-population','damascus','yarmouk'],[
    ['تعطي النسخة الإلكترونية للتعداد ١٬٥٥٢٬١٦١ لمحافظة دمشق ولمركزها في رأس التدرج. وفي المستوى التالي تظهر دمشق بـ١٬٤١٤٬٩١٣ واليرموك بـ١٣٧٬٢٤٨. مجموع السطرين يطابق عدد المركز.',['damascusCensus2004Copy']],
    ['يؤكد التقرير الأوروبي الناقل عن المكتب المركزي للإحصاء مجموع المحافظة ويورد ٧٩٦٬٢١٢ من الذكور و٧٥٥٬٩٤٩ من الإناث. وترد هذه الأرقام على مستوى المحافظة في إحالة التقرير.',['damascusCensus2004Governorate']],
    ['يمكن أن يحمل مقياس أحدث قسمة مختلفة داخليًا. يعرض تقرير تموز ٢٠٢٦ اليرموك ضمن ست عشرة وحدة داخل المحافظة، ويقيّد تقديره السكاني بتاريخ رصد المنظمة الدولية للهجرة.',['damascusEUAACityDistricts','damascusCensus2004Copy']]
  ]),
  study('damascus-old-city-census-2004-resident-neighborhoods','أحياء دمشق القديمة في تعداد ٢٠٠٤',urbanism,'تستخدم الدراسة سطور الجورة والقيمرية وباب توما والحريقة لتفسير وحدة عد الحي.',['old-city','bab-tuma','qaymariyya','al-hariqa','suq-hamidiyya'],[
    ['يسجل تفريغ التعداد ٥٬٧٤٦ لباب توما و٤٬٠٣٤ للقيمرية و٢٬٥٨٣ للجورة. الأسماء هنا تتبع الحي كما ورد في جدول ٢٢ أيلول ٢٠٠٤، ولها في الأطلس بطاقات للأبواب والأسواق والطرق التاريخية عند الصلة.',['damascusCensus2004Copy']],
    ['يظهر في الجدول نفسه ٢٦٦ للحريقة و٢٠٨ للحميدية. وتوثق دراسة السوق امتداد الحركة التجارية في الحميدية في مراحل أسبق. يفيد اجتماع الشواهد في تمييز سكان الحي عن الزوار والمتسوقين والعاملين.',['damascusCensus2004Copy','damascusPlan1939']],
    ['لإجمال سكان المدينة القديمة يلزم جمع كل صف تابع لحدود الوحدة الإحصائية المعتمدة في تلك السنة. تعرف هذه المادة أمثلة من وسط المدينة وتصلها بمعالمها التاريخية قبل تحديد قائمة كاملة للأحياء.',['damascusCensus2004Copy','censusUrbanUnitUN']]
  ]),
  study('damascus-jobar-and-arbin-2004-boundary','جوبر وعربين وزملكا على طرفَي الحد الإحصائي في ٢٠٠٤',urbanism,'يعطي الجدول عينات من امتداد عمراني متجاور تتبعه سطور حضرية وريفية منفصلة.',['jobar-damascus','arbin-zamalka-rural','ghouta','jobar-school-1316','arbin-school-1316'],[
    ['في جدول دمشق يقع جوبر الغربي في سطر يبلغ ١٧٬٧٩٩، وجوبر الشرقي في سطر يبلغ ٤٢٬٤٣٠. يعطي الجمع ٦٠٬٢٢٩ في هذين السطرين وفق ترتيب التعداد.',['damascusCensus2004Copy']],
    ['في ريف دمشق تظهر ناحية عربين بـ٨٩٬٥٩٥ نسمة، وتتوزع بين عربين ٤٤٬٩٣٤ وزملكا ٤٤٬٦٦١. تتساوى حصيلة سطرَي البلدتين مع مجموع الناحية.',['damascusCensus2004Copy']],
    ['تظهر مدرستا عربين وجوبر في سالنامة ١٣١٦هـ ضمن قراءة تاريخ مدارس الغوطة. ويحفظ الأرشيف صلة الأسماء بين الزمنين مع تحديد وحدة العد المعاصرة؛ وتحتاج الدراسة العمرانية إلى حدود كل سطر عند حساب كثافات الأحياء.',['annual1316DoumaSchools','damascusCensus2004Copy','damascusEUAACityDistricts']]
  ]),
  study('dummar-localities-census-2004-and-cooperative-area','دمر الشرقية والغربية والضاحية في تعداد ٢٠٠٤',urbanism,'يوثق البحث ثلاثة أسطر تحت أسماء متجاورة ويربطها بنمو السكن غرب دمشق.',['dummar','damascus','wadi-barada'],[
    ['يورد التفريغ ١٩٬٧٣٩ لدمر الشرقية و٣٠٬٠٣١ لدمر الغربية و١٨٬٧٣٩ لضاحية دمر. يبلغ مجموع هذه الأسطر المحددة ٦٨٬٥٠٩ شخصًا.',['damascusCensus2004Copy']],
    ['توجد بجوارها أسطر إضافية كالعرين والورود. ويعطي التقرير الإداري الأحدث اسم دمر لوحدة تنظيم أوسع. تحتاج حدود أي جمع أوسع إلى خريطة المناطق المعتمدة في سنة التعداد.',['damascusCensus2004Copy','damascusEUAACityDistricts']],
    ['تظهر دمر كذلك في السالنامة على صلة بالقطار، فيما توثق خرائط المدينة علاقات النهر والسكك بالمداخل الغربية. تسمح سجلات العمران باستكمال وصف الضاحية الذي يقدمه الجدول دون تحديد أصل السكان من عنوان الحي.',['annual1317RailBeirut','damascusCensus2004Copy','damascusPlan1942']]
  ]),
  study('qudsaya-town-subdistrict-census-2004','قدسيا البلدة والناحية في تعداد ٢٠٠٤',population,'يفسر البحث تكرار الاسم في مستوى الناحية والبلدة عند المدخل الغربي لدمشق.',['qudsaya-suburban-rail-proposal','dummar','wadi-barada','rural-damascus-governorate-population'],[
    ['يحفظ الجدول رقم ٦٤٬٤١٢ تحت عنوان ناحية قدسيا، ورقم ٣٣٬٥٧١ لبلدة قدسيا في السطر التابع. وتظهر الضاحية السكنية الجديدة في سطر مستقل يسجل ٩٬٥٠٠.',['damascusCensus2004Copy']],
    ['تجاور قدسيا في التدرج الإحصائي الهامة وجديدة الوادي وبسيمة وأشرفية الوادي وجمرايا. وتطابق حصيلة سطور تلك المواضع مع قدسيا والضاحية رقم الناحية.',['damascusCensus2004Copy']],
    ['ترد قدسيا والهامة أيضًا في تصورات حديثة لسكك الضواحي. يوضع الاسم في الأطلس بحسب وثيقة كل دراسة، وتُترك استنتاجات تغير سكان الناحية المرتبطة بهذا المحور رهينة بيانات متجانسة الحدود.',['damascusCensus2004Copy','sanaQadamMalla2025','sanaHejazSeminar2026']]
  ]),
  study('darayya-town-centre-district-census-2004','داريا في ثلاثة مستويات من تعداد ٢٠٠٤',administration,'يربط الجدول بين رقم المدينة ورقم مركز المنطقة وإجمالي المنطقة.',['darayya','darayya-vilayet-distance','rural-damascus-governorate-population'],[
    ['يبلغ رقم منطقة داريا في الجدول ٢٦٠٬٩٦١. وعند فتح تفصيلها يظهر مركز داريا بعدد ١٣١٬٥٠١. تُقرأ هذه الأرقام من مستويين متتابعين يأتي تحتهما سطر المدينة.',['damascusCensus2004Copy']],
    ['يسجل سطر مدينة داريا ٧٨٬٧٦٣، ويسجل سطر معضمية الشام ٥٢٬٧٣٨. مجموع عددَي البلدتين يساوي إجمالي المركز، فيما تضم المنطقة وحدات إضافية في تفصيلها.',['damascusCensus2004Copy']],
    ['تسمي سالنامة ١٣١٧هـ داريا في جدول المسافات من دمشق. وتفيد العودة إلى الحقول المختلفة في تعرف صلتها بالمدينة، مع تثبيت أن رقم السكان في هذه المقارنة من تعداد ٢٠٠٤.',['annual1317QatanaVillages','annual1317RailHauran','damascusCensus2004Copy','damascusEUAARuralDistricts']]
  ]),
  study('douma-town-census-2004-and-mandate-tables','مدينة دوما وتعداد ٢٠٠٤ في امتداد السجل الإحصائي',population,'تقارن المادة سطور دوما الحديثة بتسميتها مدينةً في جداول الانتداب.',['douma','douma-modern-census-district','ghouta'],[
    ['ترد دوما في جدول خوري للمدن بنحو اثني عشر ألفًا في ١٩٣٢، و١١٬٨٣٠ في ١٩٣٦، و١٧٬٨٦٣ في ١٩٤٣. وتبقى المقارنة بين هذه السنوات مرتبطة بمصادر الأرقام التي جمعها المؤلف.',['damascusMandateCensusKhoury']],
    ['في تعداد ٢٠٠٤ يصل رقم مدينة دوما إلى ١١٠٬٨٩٣. ويسجل مركز دوما ١٨١٬٩٣٤ ومنطقة دوما ٤٣٣٬٧١٩. وتظهر البلدات التابعة، ومنها عدرا والريحان، ضمن التفصيل ذي العلاقة.',['damascusCensus2004Copy']],
    ['يساعد تحديد المدينة كوحدة مشتركة في تنظيم الشواهد التاريخية، وتحتاج مقارنة معدلات النمو بين التاريخين إلى خريطة أو تفسير للحدود المستعملة. يمكن الرجوع إلى أرشيف دوما لمتابعة أسماء القرى وشواهدها.',['damascusMandateCensusKhoury','damascusCensus2004Copy','atlas']]
  ])
];

export const censusEvents = [
  {year:'١٩٢٢م',label:'تقدير معاصر للانتداب لمدينة دمشق، أورده فيليب خوري',range:[1922,1922],refs:['damascusQuartersKhouryArticle'],article:'damascus-count-at-start-of-mandate-1922'},
  {year:'١٩٤٣م',label:'تدوين سكان مدينة دمشق والحضر والريف في جداول عهد الانتداب',range:[1943,1943],refs:['damascusMandateCensusKhoury'],article:'damascus-district-and-city-1942-1943-tables'},
  {year:'١٩٦٠م',label:'تعداد دمشق في دراسة المياه وتقرير التحضر',range:[1960,1960],refs:['damascus1960WaterSeries','damascusUNUrbanization1995'],article:'damascus-census-1960-two-reported-totals'},
  {year:'٢٢ أيلول ٢٠٠٤م',label:'تعداد دمشق واليرموك وتفصيل الأحياء',range:[2004,2004],refs:['damascusCensus2004Copy','damascusCensus2004Governorate'],article:'damascus-governorate-centre-yarmouk-census-2004'}
];

export const censusComparisons = [
  {label:'مدينة دمشق في الانتداب',note:'مجموعة نقل واحدة لسطر المدينة.',study:'damascus-mandate-town-population-1932-1943',unit:'مدينة',values:[[1932,216000,'damascusMandateCensusKhoury'],[1936,238480,'damascusMandateCensusKhoury'],[1943,286310,'damascusMandateCensusKhoury']]},
  {label:'مدينة دمشق سنة ١٩٦٠',note:'قراءتان منشورتان للتعداد نفسه.',study:'damascus-census-1960-two-reported-totals',unit:'مدينة بحسب وصف المصدر',values:[[1960,530000,'damascus1960WaterSeries'],[1960,552000,'damascusUNUrbanization1995']]},
  {label:'محافظة ريف دمشق',note:'تعدادات أعاد نشرها تقرير الصرف الصحي.',study:'rural-damascus-governorate-census-1981-2004',unit:'محافظة',values:[[1981,918551,'damascusRuralCensusJICA'],[1994,1646744,'damascusRuralCensusJICA'],[2004,2273074,'damascusRuralCensusJICA']]},
  {label:'دمشق واليرموك سنة ٢٠٠٤',note:'تفصيل السطرين ومجموعهما ضمن جدول مركز دمشق.',study:'damascus-governorate-centre-yarmouk-census-2004',unit:'مركز ووحدات تابعة',values:[[2004,1552161,'damascusCensus2004Copy','مركز دمشق'],[2004,1414913,'damascusCensus2004Copy','دمشق ضمن المركز'],[2004,137248,'damascusCensus2004Copy','اليرموك ضمن المركز']]},
  {label:'مستويات دوما سنة ٢٠٠٤',note:'أرقام مدينة دوما ومركزها ومنطقتها كما سُجلت في التعداد.',study:'douma-town-census-2004-and-mandate-tables',unit:'مدينة ومركز ومنطقة',values:[[2004,110893,'damascusCensus2004Copy','مدينة دوما'],[2004,181934,'damascusCensus2004Copy','مركز دوما'],[2004,433719,'damascusCensus2004Copy','منطقة دوما']]}
];
