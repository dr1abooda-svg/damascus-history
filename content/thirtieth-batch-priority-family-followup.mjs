const city='damascus';
const midan='al-midan';
const medical='damascus-arab-medical-institute-ghuraba-1919';
const baytar='muhammad-bahja-al-baytar-midan';
const bahaBaytar='muhammad-baha-al-din-abd-al-ghani-al-baytar';
const asem='asem-muhammad-bahja-al-baytar';
const asemFamily='asem-baytar-siblings-and-daughter';
const said='rida-said-damascus-medical-institute';
const marcel='marcel-and-rida-said-ituni';
const rafiq='rafiq-rida-said-ituni';
const aliya='aliya-rafiq-said-and-ahmad-kamal';
const wafic='wafic-rida-said-education-damascus-oxford';
const conference='rida-said-university-conference-center';
const universityHall='rida-said-university-hall-cultural-use';
const family='العائلات والأعلام';

export const familyFollowupSources={
  asemBaytarAcademyLife:['مجمع اللغة العربية بدمشق، عاصم البيطار في أعلام المجمع','https://arabacademy-sy.org/uploads/academy_publication/books/a3lamalmajma3.pdf#page=322','ص ٣٢١–٣٢٢. يصرح باسم الأب ويسجل التعليم في الميدان وإجازتي عام ١٩٥٢ والعمل في دمشق وخارجها.'],
  asemBaytarOwnAccount:['عاصم البيطار، السيرة الذاتية في كتاب المجمع عن حياته','https://arabacademy-sy.org/uploads/academy_publication/books/asemalbitar.pdf#page=17','مطلع السيرة الذاتية، مع رواية سمعها من أبيه عن أصل الأسرة وتعليم البيت في دمشق.'],
  asemBaytarNadaFamilySpeech:['ندى عاصم البيطار، كلمة الأسرة في تأبين عاصم، ص ١٦٦–١٦٩','https://arabacademy-sy.org/uploads/academy_publication/books/asemalbitar.pdf#page=166','تعرّف ندى عاصمًا والدًا لها ومحمد بهجة جدًّا لها. وتصف بيت والديها، وتذكر أن أباها خلّف ابنًا طبيبًا وخمس بنات. تورد ذكر أمها دون اسم في ص ١٦٦.'],
  asemBaytarMemorialProgramme2005:['مجمع اللغة العربية بدمشق، حفل تأبين عاصم البيطار، ص ١٤٠','https://arabacademy-sy.org/uploads/academy_publication/books/asemalbitar.pdf#page=140','يؤرخ المجمع الحفل مساء الأربعاء ٢١ أيلول ٢٠٠٥، ويُدرج ندى عاصم البيطار بين المتحدثين ويصفها بأنها نجلة الفقيد.'],
  asemBaytarShawishLetterAndSiblings:['زهير الشاويش، مات أخي عاصم البيطار، ضمن لقاءات ملتقى أهل الحديث، ج ٦ ص ٥٤','https://khzanah.com/books/4382?pageIndex=6','ينقل زهير من رسالة وصلته من محمد بهجة البيطار وفيها تسمية عاصم ابنه. ويذكر في الرثاء أن يسارًا أكبر الإخوة المذكورين وعبد العزيز أصغرهم، وأنهما توفيا قبل عاصم.'],
  yasarBaytarAthariFamilyMemoir:['يسار محمد بهجة الأثري، الأثري وأعلام عصره، مجلة رؤى','https://www.rawamag.com/الأثري-وأعلام-عصره/','يميّز كاتب المقال والده محمد بهجة الأثري عن صديقه محمد بهجة البيطار، ويصرّح بأن يسار البيطار ابن محمد بهجة البيطار. ويروي بصيغة الاحتمال أنه سُمّي على اسمه.'],
  asemBaytarAhmadSchoolMemoir:['عاصم بن محمد بهجة البيطار، من الذكريات المشرقة مع خدن الشباب الأستاذ أحمد ذو الغنى','https://www.alukah.net/culture/0/60515/','يستهل المؤلف روايته بسنة ١٩٤٣، ويعرّف أحمد زميلًا في صفّه بثانوية جودة الهاشمي، ويذكر إعارته كتاب الكيمياء. ويضيف أيمن في الحاشية أن والده أحمد وعاصمًا كانا جارين وزميلين في الدراسة والتدريس.'],
  baytarTwoAsrarEditions:['مجمع اللغة العربية بدمشق، عاصم البيطار وطبعة أسرار العربية','https://arabacademy-sy.org/uploads/academy_publication/books/asemalbitar.pdf#page=53','ص ٥٣–٥٤. يعرض طبعة ٢٠٠٤ وينسب التحقيق إلى محمد بهجة وعاصم، ويصف الفهارس الجديدة.'],
  bahjaBaytarGrandfather1910s:['أدهم الجندي، ترجمة محمد بهجة البيطار في أعلام الأدب والفن','https://dlib.nyu.edu/files/books/columbia_aco001057/columbia_aco001057_lo.pdf#page=143','الترجمة تسمي عبد الرزاق البيطار جد محمد بهجة من جهة الأم، وتذكر تلقيه العلم عنه.'],
  ridaSaidPublicEducationCabinet1924:['مجموعة تاريخية في مكتبة جامعة نيويورك، جدول حكومة كانون الأول ١٩٢٤','https://mc.dlib.nyu.edu/files/books/columbia_aco004142/columbia_aco004142_hi.pdf#page=176','جدول حكومة دولة سورية في ١٠ كانون الأول ١٩٢٤. يسمّي رضا سعيد وزيرًا للمعارف.'],
  ridaSaidUniversityDiplomaDebate1925:['بحوث مؤتمر بيروت، دراسة تنظيم الجامعة السورية','https://cloud.uobasrah.edu.iq/uploads/2022/12/23/2461_مؤتمر_بيروت_الاول_الجزء_الاول.pdf#page=453','صورة النص المنشور في ص ٤٥٣ من الملف. يذكر حكومة كانون الأول ١٩٢٤ واحتفال الجامعة في ٩ نيسان ١٩٢٥.'],
  fijehWaterOwnersFirstBoardRida:['سجل مطبوع لمشروع عين الفيجة، نقابة ملاكي المياه','https://mc.dlib.nyu.edu/files/books/aub_aco003589/aub_aco003589_hi.pdf#page=52','ص ٤٥–٤٦ المطبوعة. يورد الأسماء ويصرح بحلول رضا سعيد محل شكري القوتلي بعد سفره.'],
  fijehWaterEstablishmentArabica:['الموسوعة العربية للباحثين، مؤسسة مياه عين الفيجة','https://arabica.dohainstitute.org/pages/ain-alfijeh-water-establishment.aspx','مدخل عن الامتياز وتكوين مجلس إدارة المشروع عام ١٩٢٤.'],
  ridaSaidParisMedicalTraining:['التاريخ السوري المعاصر، ترجمة رضا سعيد','https://syrmh.com/2019/05/04/رضا-سعيد/','قسم التكوين الطبي. يذكر أوتيل ديو ومدة الإيفاد ١٩٠٨–١٩٠٩ وعودة رضا إلى دمشق في ١٩١١.'],
  ridaSaidOttomanMedicalRoster174:['رضا تحسين، مرآة مكتب طبيّة، الكتاب الثاني، ص ١٧٤','https://archive.org/download/mirtimektebiibby02tasnuoft/mirtimektebiibby02tasnuoft.pdf#page=105','في مطبوع تفهرسه مكتبة جامعة تورنتو بسنة ١٩١٢، يظهر رضا سعيد أفندي برتبة قول أغاسي طبيب عيون في المستشفى المركزي بدمشق، مع ذكر إتمام تحصيله في باريس.'],
  ridaSaidOttomanMedicalCohort179:['رضا تحسين، مرآة مكتب طبيّة، الكتاب الثاني، ص ١٧٩','https://archive.org/download/mirtimektebiibby02tasnuoft/mirtimektebiibby02tasnuoft.pdf#page=100','يبدأ في الصفحة تعداد أطباء دفعة ١٣١٩ ويذكر من زملائها توفيق سالم أفندي. تتتابع الدفعة نحو الصفحات ذات الأرقام الأصغر في المطبوعة.'],
  ridaSaidOttomanCohortTevfik:['جامعة إسطنبول، ترجمة توفيق سالم في تاريخ كلية الطب','https://nek.istanbul.edu.tr/ekos/KITAP/ekt0000152.pdf#page=1563','تؤرخ تخرج توفيق سالم، الوارد اسمه في دفعة ١٣١٩، إلى سنة ١٩٠٣. يفيد التطابق في تعيين التقويم الرومي.'],
  ridaSaidOttomanEarlierNamesake220:['رضا تحسين، مرآة مكتب طبيّة شاهانه، قيد رضا أفندي، ص ٢٢٠','https://archive.org/download/mirtimektebitibb00tasiuoft/mirtimektebitibb00tasiuoft.pdf#page=9','يورد مطبوع ١٣٢٢ اسم رضا أفندي في دفعة ١٣١٧ بوصفه طبيب أمراض جلدية في دمشق. لا يورد القيد لقب سعيد.'],
  ridaSaidMemorialResearch1945:['عبد الله السليمان، دور الأدباء والشعراء والمثقفين السوريين، ص ٢٤٠','https://iicss.iq/files/investigations/3sek2xwaj6.pdf#page=6','ينقل خبر كلمة الدكتور أسعد الحكيم في تأبين رضا سعيد سنة ١٩٤٥، ويحيل إلى ص ٣٢١ من كتاب عدنان تكريتي جامعة دمشق وتعريب العلوم.'],
  waficSaidDamascusDoctorate2005:['موقع وفيق رضا سعيد، خبر الدكتوراه الفخرية وافتتاح مركز المؤتمرات',
    'https://waficsaid.com/wafic-said-receives-honorary-doctorate-from-the-university-of-damascus/',
    'ينسب ترميم مبنى المستشفى الوطني القديم إلى وفيق إحياءً لذكرى أبيه رضا. ويؤرخ افتتاح مركز المؤتمرات في المبنى إلى أيلول ٢٠٠٣ وتسليم الدكتوراه الفخرية إلى نيسان ٢٠٠٥.'],
  waficSaidMadrajInauguration2011:['موقع وفيق رضا سعيد، كلمة افتتاح مبنى رئاسة الجامعة ومدرجها',
    'https://waficsaid.com/wafic-sa%D1%97d-speaks-at-the-inauguration-ceremony-for-the-al-madraj-building-damascus-university/',
    'يؤرخ حفل إعادة افتتاح مبنى الرئاسة والمدرج إلى ٢٧ شباط ٢٠١١. يذكر إشادة رئيس الوزراء بتمويل وفيق للترميم، وينقل من كلمة وفيق في الحفل.'],
  damascusUniversityGuideConference2010:['دليل جامعة دمشق ٢٠١٠–٢٠١١، ص ٣، مبنى المستشفى الوطني ومركز المؤتمرات',
    'https://www.yumpu.com/en/document/view/35168078/-2011-2010',
    'يعيّن الدليل مركز رضا سعيد للمؤتمرات في مبنى المستشفى الوطني السابق في البرامكة، في سياق سرد تاريخ المدرسة الطبية.'],
  waficSaidCaravanseraiBiography:['موقع وفيق رضا سعيد، السيرة المهنية وبدايات العمل في لندن',
    'https://waficsaid.com/about/',
    'تؤرّخ السيرة بدء التدريب المصرفي في جنيف إلى ١٩٦٣ وتذكر افتتاح مطعمين في لندن سنة ١٩٦٧، أحدهما Caravanserai في كنسينغتون هاي ستريت، وبيعهما سنة ١٩٦٩.'],
  hollingsworthSaidBrothersLondon:['مارك هولينغزورث، رواية عن عمل وفيق ورفيق سعيد في لندن',
    'https://markhollingsworth.co.uk/arms-and-the-man/',
    'يسمّي رفيقًا (Rafic) أخًا لوفيق ويذكر أن وفيقًا ساعده في إدارة مطعم Caravanserai في كنسينغتون. يتعلق وصف عملهما بالإدارة في الرواية الصحفية.'],
  hollingsworthSaidWeddingDay1969:['مارك هولينغزورث، تاريخ زواج وفيق وروزماري في الرواية الصحفية',
    'https://markhollingsworth.co.uk/arms-and-the-man/#:~:text=the%20wedding%20took%20place%20on%2014%20June%201969',
    'تذكر الرواية يوم ١٤ حزيران ١٩٦٩. يقع اليوم داخل الربع الذي يورده فهرس الزواج البريطاني، وتبقى مطابقته مع تاريخ العقد بحاجة إلى صورته.'],
  guardianSaidBrotherLondon:['ديفيد لي وروب إيفانز، الغارديان، بدايات وفيق سعيد في لندن',
    'https://www.theguardian.com/uk/2006/nov/29/business.politics',
    '٢٩ تشرين الثاني ٢٠٠٦. يذكر التقرير أن وفيقًا ساعد أخاه في إدارة مطعم في غرب لندن أواخر الستينيات، ويورد الأخ في هذا الموضع من دون اسمه.'],
  waficSaidOxfordSchoolHistory:['جامعة أكسفورد، تاريخ كلية سعيد لإدارة الأعمال','https://www.sbs.ox.ac.uk/about-us/school/our-history','التسلسل المؤسسي من بدء الدراسة في ١٩٩٦ إلى الانتقال سنة ٢٠٠١ والافتتاح الرسمي سنة ٢٠٠٢.']
};

const study=(id,title,summary,places,families,paragraphs)=>({id,title,era:'modern',axis:family,summary,places,families,paragraphs,batch:30});
export const familyFollowupStudies=[
  study('asem-bahja-al-baytar-midan-school-and-family-testimony','عاصم بن محمد بهجة البيطار من بيت الميدان إلى التدريس',
    'يقابل شهادة عاصم بتعريف المجمع للأب والابن، ويصل مساره بالتعليم في الميدان وبزمالة أحمد ذو الغنى.',[midan,city],[baytar,asem,asemFamily],[
      ['يذكر عاصم في سيرته أنه ولد في دمشق سنة ١٩٢٧، ويسمي والده محمد بهجة البيطار. ويؤكد سجل المجمع الاسم ويورد المدرسة الابتدائية في حي الميدان.',['asemBaytarOwnAccount','asemBaytarAcademyLife']],
      ['يذكر سجل المجمع شهادتي عاصم الثانويتين في ١٩٤٤ و١٩٤٧، ثم إجازتي الآداب والتربية سنة ١٩٥٢. وعُيّن مدرسًا للعربية في ثانوية الكواكبي بالميدان، ثم عمل في قطر وعاد إلى مدارس دمشق.',['asemBaytarAcademyLife']],
      ['يصف عاصم في شهادته أحمد ذو الغنى زميل صف في ثانوية جودة الهاشمي، ويروي إعارته كتاب الكيمياء. ويذكر أيمن في حاشية الشهادة أن بين والده وعاصمًا جوارًا وزمالة في الدراسة والتدريس.',['asemBaytarAhmadSchoolMemoir']],
      ['عيّن مجمع اللغة العربية ندى عاصم البيطار في برنامج التأبين سنة ٢٠٠٥. وفي كلمتها تسمّي أباها عاصمًا وجدّها محمد بهجة، وتذكر عدد أبناء عاصم وبناته.',['asemBaytarMemorialProgramme2005','asemBaytarNadaFamilySpeech']],
      ['ينسب عاصم إلى أبيه رواية أقدم عن قدوم أحد أجدادهم من البليدة إلى دمشق. وسجّل الأرشيف الرواية منسوبةً إلى ناقلها، فيما يستند تعيين الأب والابن إلى تصريح مباشر وإلى السجل المؤسسي.',['asemBaytarOwnAccount','asemBaytarAcademyLife']]
    ]),
  study('baytar-father-and-son-asrar-al-arabiyya-editions-1957-2004','محمد بهجة وعاصم البيطار في طبعتَي أسرار العربية',
    'يقارن بيانات تحقيق الابن والأب في طبعتين، ويضبط دور عاصم في إعداد الفهارس.',[city],[baytar,asem],[
      ['يسجل دليل المجمع ضمن مطبوعات محمد بهجة البيطار تحقيقه «أسرار العربية» لابن الأنباري سنة ١٩٥٧. يثبت ذلك قيد عمل الأب في منشورات المجمع.',['baytarDamascusAcademyCentenary']],
      ['يحيل كتاب المجمع عن عاصم إلى طبعة دار البشائر في دمشق عام ٢٠٠٤ بتحقيق محمد بهجة وعاصم. ويصف إعداد عاصم اثني عشر فهرسًا ومعالجته النسخ التي فحصها.',['baytarTwoAsrarEditions']],
      ['توضح بيانات الطبعتين انتقال العمل العلمي داخل البيت. وتُقيّد مساهمة كل منهما ببطاقة الطبعة التي تسميه، مع حفظ التعريف الأسري في شواهده الخاصة.',['baytarTwoAsrarEditions','baytarDamascusAcademyCentenary','asemBaytarOwnAccount']]
    ]),
  study('abd-al-razzaq-al-baytar-grandson-and-hilya-edition-1961-1963','عبد الرزاق البيطار وسبطه محمد بهجة في طبعة حلية البشر',
    'يوثق صلة عبد الرزاق بسبطه محمد بهجة ويحدد أجزاء الكتاب وسنوات نشرها.',[midan,city],[baytar,bahaBaytar],[
      ['يذكر محمد بهجة صلته بجدّه عبد الرزاق في مقدمة حلية البشر، ويعيّن عبد الغني أخًا له وجدًّا من جهة الأب. وتسمّي ترجمة أدهم الجندي عبد الرزاق جدّه لأمه، وتذكر دراسته عليه.',['bahjaBaytarHilyaGrandfather','bahjaBaytarGrandfather1910s']],
      ['تصف ترجمة بهاء الدين في الجزء الأول، ص ٣٨٠، صاحبها بأنه ابن أخي المؤلف عبد الغني. ويذكر المعجم الجامع زواج بهاء الدين من ابنة عمّه عبد الرزاق، وهو شاهد المصاهرة الذي يصرّح بجهة الزوجة من البيت. بقي اسمها وتاريخ زواجها قيد التحقيق.',['bahaBaytarHilyaNephew','bahaBaytarMarriageBiographicalDictionary']],
      ['يقيد سجل المجمع بدء طباعة «حلية البشر في تاريخ القرن الثالث عشر» بالجزء الأول عام ١٩٦١. ويؤرخ الجزأين الثاني والثالث إلى ١٩٦٣، مع تعيين محمد بهجة في التحقيق.',['baytarDamascusAcademyCentenary']],
      ['يوثق سجل الأسرة هنا جَدًّا لأم محمد بهجة وأثرًا حققه الحفيد. ويقرأ تاريخ النشر على مستوى الجزء، مع تمييز عمل المؤلف عن عمل محقق الطبعة.',['bahjaBaytarGrandfather1910s','baytarDamascusAcademyCentenary']]
    ]),
  study('rida-said-education-ministry-cabinet-december-1924','رضا سعيد في وزارة المعارف بين جدول حكومة ١٩٢٤ وأخبار ١٩٢٥',
    'يفحص سنة تولي الوزارة ويعيّن رضا سعيد وعطا الأيوبي في التشكيل نفسه، ثم يقابلها بأخبار الجامعة.',[city,medical],[said,'atta-al-ayyubi-damascus-statesman'],[
      ['يسمي جدول حكومة دولة سورية المشكلة في ١٠ كانون الأول ١٩٢٤ الدكتور رضا سعيد وزيرًا للمعارف وعطا الأيوبي وزيرًا للعدلية. وتكرر مدونة أحداث العالم العربي الاسمين والوظيفتين في تأريخ اليوم نفسه. وتؤيد دراسة تنظيم الجامعة التاريخ عند وصف إعادة تشكيل حكومة صبحي بركات.',['ridaSaidPublicEducationCabinet1924','ayyubiCabinet1924Chronicle','ridaSaidUniversityDiplomaDebate1925']],
      ['تصف الدراسة احتفال الجامعة في ٩ نيسان ١٩٢٥، وتذكر حديث رضا بصفته وزيرًا للمعارف ورئيسًا للجامعة عن الاعتراف بشهادة المعهد الطبي في البلدان المجاورة.',['ridaSaidUniversityDiplomaDebate1925']],
      ['تورد مادة الإيتوني سنة ١٩٢٥ لتعيينه، في حين يسند جدول التشكيل المنصب إلى كانون الأول ١٩٢٤. يحفظ الأرشيف تأريخ الحكومة وخبر ممارسة المهمة والمادة المخالفة مع مراجعها.',['ridaSaidPublicEducationCabinet1924','ridaSaidUniversityDiplomaDebate1925','saidItuniAwqaf']]
    ]),
  study('rida-said-water-owners-fijeh-board-1924','رضا سعيد في سجل نقابة ملاكي مياه عين الفيجة',
    'يقرأ خبر تولي المقعد بعد سفر شكري القوتلي ضمن تاريخ تأسيس مشروع مياه دمشق.',['ayn-al-fijeh',city],[said],[
      ['يعرض سجل المشروع جدولًا لنقابة ملاكي المياه بعد دعوة المشتركين للانتخاب حتى ٢٤ أيار ١٩٢٤. يظهر اسم رضا سعيد بين الأعضاء إلى جانب أسماء من أسر دمشقية متعددة.',['fijehWaterOwnersFirstBoardRida']],
      ['يصرح النص التالي للجدول بأن رضا حلّ محل شكري القوتلي بعد سفر القوتلي خارج دمشق. لذلك يفيد ترتيب الجدول مع التعقيب في قراءة مرحلتين من شغل المقعد.',['fijehWaterOwnersFirstBoardRida']],
      ['تسرد موسوعة المؤسسة أسماء مجلس إدارة المشروع في السياق العام وتذكر الرجلين. ويرجع الأرشيف إلى التعقيب المطبوع لتعيين طريقة انتقال المقعد، وإلى المادة الموسوعية لفهم تنظيم مشروع الفيجة.',['fijehWaterOwnersFirstBoardRida','fijehWaterEstablishmentArabica']]
    ]),
  study('rida-said-paris-hotel-dieu-and-damascus-return-1911','رضا سعيد بين أوتيل ديو والعودة إلى طب العيون في دمشق',
    'يقابل مراحل الدراسة في باريس والعودة إلى المشفى العسكري مع ما تسنده المصادر المؤرخة.',[city,medical],[said],[
      ['يسمّي السجل العثماني رضا سعيد أفندي في ص ١٧٤ ويضعه برتبة قول أغاسي طبيبَ عيون في المستشفى المركزي بدمشق، ويذكر إتمام تحصيله في باريس. يبدأ تعداد دفعته في ص ١٧٩ تحت سنة ١٣١٩ الرومية، الموافقة لنحو ١٩٠٣–١٩٠٤. ويقوّي ورود زميله توفيق سالم فيها ترجيح ١٩٠٣، وهي سنة تخرّج توفيق في سجل جامعة إسطنبول.',['ridaSaidOttomanMedicalRoster174','ridaSaidOttomanMedicalCohort179','ridaSaidOttomanCohortTevfik']],
      ['يرد في مطبوع أقدم اسم مماثل بصيغة رضا أفندي وحدها، لطبيب أمراض جلدية من دفعة ١٣١٧. يقوم تعيين رضا سعيد في هذه الدراسة على القيد الذي يجمع الاسم الكامل وطب العيون وباريس.',['ridaSaidOttomanEarlierNamesake220','ridaSaidOttomanMedicalRoster174']],
      ['يضع عرض الأسبوع الأدبي مرحلة التخصص العملي في قسم أمراض العين في أوتيل ديو بباريس بدءًا من ١٩٠٩. وتضع ترجمة التاريخ السوري المعاصر الإيفاد في نطاق ١٩٠٨–١٩٠٩.',['saidQabbaniFamilyReview','ridaSaidParisMedicalTraining']],
      ['تذكر الترجمة نيل رتبة «مونيتور» في الطب العيني سنة ١٩١١ ثم العودة إلى دمشق والعمل في المستشفى العسكري المركزي. ويوافق عرضٌ صحفي آخر على سنة العودة ومجال التخصص.',['ridaSaidParisMedicalTraining','saidMarriageBobesReading']],
      ['يسجل المسار سفرًا للتخصص وعودة للعمل في دمشق قبل إدارة المعهد الطبي العربي. وتُعزى صيغة الرتبة وتاريخ الإيفاد إلى الترجمة إلى أن تُتاح شهادة الإيفاد أو وثيقة المشفى.',['ridaSaidParisMedicalTraining','ridaSaidArabEncyclopedia']]
    ]),
  study('rafiq-rida-said-ituni-chemical-engineering-family-record','رفيق بن رضا سعيد بين رواية الأسرة والعمل في الأصبغة',
    'يجمع شواهد التعريف برفيق وأسرته وعمله في الأصبغة، ويقابل روايتَي عمله مع أخيه وفيق في لندن.',[city],[said,marcel,rafiq,aliya,wafic],[
      ['تسمي مراجعة الأسبوع الأدبي رفيقًا من ولدي رضا سعيد ومارسيل. وتذكر مادة الإيتوني في موسوعة الصواف رفيقًا باسم رفيق بن رضا سعيد بين أولاد رضا.',['saidQabbaniFamilyReview','saidItuniFamilyDirectory']],
      ['يسمي نعي الأسرة عمر ابنًا لرفيق ونعمت الأيوبي. ويتفق نعيه ونعي قدرية فوده على أن علياء شقيقته وزوجة أحمد كمال. تبقى تسمية والدة علياء وتاريخ المصاهرة قيد التحقق.',['saidFamilyAhramNotice2022','qadriyaFoudaAhramNotice2014']],
      ['تنسب مادة الأسرة إلى رفيق دراسة الهندسة الكيميائية في ميونخ وفرانكفورت والعمل في شركات الأصبغة. كما تذكر له صلة إدارية بالشركة المتحدة للتبادل الاقتصادي.',['saidItuniAwqaf','saidItuniFamilyDirectory']],
      ['يقول مارك هولينغزورث إن وفيقًا ساعد أخاه رفيقًا في إدارة مطعم Caravanserai في كنسينغتون. وتذكر الغارديان عمل وفيق مع أخيه في غرب لندن أواخر الستينيات. وتؤرخ سيرة وفيق المهنية افتتاح المطعم إلى ١٩٦٧. اجتماع الشواهد يرجّح عمل الأخوين في المكان، ويتطلب تحديد الشراكة القانونية سجل المنشأة.',['hollingsworthSaidBrothersLondon','guardianSaidBrotherLondon','waficSaidCaravanseraiBiography']],
      ['ذكر خبر القدس العربي رفيقًا بصفته المتحدث في مؤتمر جسور سنة ٢٠١٣. ويعيّن برنامج المؤتمر وفيق رضا سعيد متحدثًا رئيسيًا، وتوافقه إفادة وفيق عن كلمته. تنسب المشاركة إلى وفيق في الأرشيف.',['alQudsJusoorRafiqName2013','jusoorProgrammeWaficSaid2013','waficSaidJusoorKeynote2013']],
      ['حُفظت معلومات العمل والدراسة منسوبة إلى موسوعة الأسرة، ويظل تاريخ التخرج ودور كل شركة بحاجة إلى سجل دراسي أو تجاري مطبوع. تسمية الأم مستندة إلى مراجعة سيرة رضا.',['saidQabbaniFamilyReview','saidItuniFamilyDirectory']]
    ]),
  study('wafic-said-oxford-business-school-damascus-education-links','وفيق سعيد في سجل تأسيس كلية سعيد بأكسفورد',
    'يقابل شهادة وفيق عن والده بمصادر عمله في أكسفورد وترميم مبنيين في جامعة دمشق.',[city,medical,conference,universityHall],[said,wafic],[
      ['يذكر وفيق سعيد أثر مسيرة والده رضا في التعليم الجامعي بدمشق. وتثبت هذه الإفادة، المنشورة بصيغة المتكلم، تعيين الأب في سياق اهتمام الابن بالتعليم.',['saidFoundationWaficFather']],
      ['تؤرخ كلية سعيد لإدارة الأعمال بداية عملها وأول دفعة ماجستير لإدارة الأعمال في أكسفورد إلى ١٩٩٦، وتربط تأسيسها بدعم وفيق سعيد. وتضع انتقالها إلى مبناها في بارك إند ستريت سنة ٢٠٠١، وافتتاحه الرسمي في ٢٩ نيسان ٢٠٠٢.',['waficSaidOxfordSchoolHistory']],
      ['ينسب خبر الدكتوراه الفخرية لوفيق ترميم مبنى المستشفى الوطني القديم تكريمًا لوالده، ويؤرخ افتتاح مركز رضا سعيد للمؤتمرات فيه في أيلول ٢٠٠٣. ويعيّن دليل الجامعة المبنى في البرامكة.',['waficSaidDamascusDoctorate2005','damascusUniversityGuideConference2010']],
      ['يؤرخ خبر حفل مبنى رئاسة الجامعة ومدرجها إعادة افتتاحه في ٢٧ شباط ٢٠١١، وينقل من كلمة وفيق عن التعليم العالي وعن والده. ويذكر أن ناجي عطري افتتح المبنى وأشاد بتمويل وفيق لأعمال الترميم.',['waficSaidMadrajInauguration2011']],
      ['في ١٩ تشرين الأول ٢٠١٣ يعيّن برنامج مؤتمر جسور في لندن وفيق رضا سعيد متحدثًا رئيسيًا بصفته رئيس مؤسسة سعيد، وتذكر إفادته أن موضوع كلمته كان التعليم العالي السوري.',['jusoorProgrammeWaficSaid2013','waficSaidJusoorKeynote2013']],
      ['يضع الأرشيف سجل أكسفورد ضمن أعمال وفيق في الخارج، مع إحالة إلى مؤسسة كريم رضا سعيد وبرنامجها للمنح. يتميّز كل تاريخ باسم الجهة وحدثه الموثق لديها.',['waficSaidOxfordSchoolHistory','saidFoundation1982History']]
    ])
];

export const familyFollowupProfiles=[
  {id:asem,title:'عاصم بن محمد بهجة البيطار في الميدان ومجمع اللغة العربية',
    aliases:['عاصم البيطار','عاصم بهجة البيطار','عاصم بن محمد بهجة البيطار','آل البيطار','Asem al-Baytar'],
    summary:'ملف يربط سيرة عاصم الذاتية بسجل تعليمه وعمله ومشاركته والده في تحقيق النصوص، وبشهادة ابنته وأخبار إخوته.',
    places:[midan,city],articles:familyFollowupStudies.filter(a=>a.families.includes(asem)).map(a=>a.id),claims:[
      ['أبوّة مصرّح بها في السيرة والسجل','يسمي عاصم والده محمد بهجة البيطار، ويؤيد سجل المجمع اسم الأب والولد ويذكر تعليمهما في دمشق.',['asemBaytarOwnAccount','asemBaytarAcademyLife']],
      ['صلة علمية مثبتة في بيانات الطبعة','تحيل دراسة المجمع إلى طبعة ٢٠٠٤ من أسرار العربية بتحقيق الأب والابن.',['baytarTwoAsrarEditions']],
      ['الإخوة وبيت عاصم','يسمّي زهير الشاويش يسارًا وعبد العزيز أخوين لعاصم، وينقل قول محمد بهجة عن ابنه عاصم. وتعيّن ندى في كلمتها أباها عاصمًا وجدّها محمد بهجة عبر سلسلة الأجيال الثلاثة.',['asemBaytarShawishLetterAndSiblings','asemBaytarNadaFamilySpeech']]
    ]},
  {id:asemFamily,title:'إخوة عاصم البيطار وابنته ندى في مراسلات البيت وشهاداته',
    aliases:['يسار بن محمد بهجة البيطار','يسار البيطار','عبد العزيز البيطار أخو عاصم','ندى عاصم البيطار','ندى بنت عاصم البيطار','عاصم بن محمد بهجة البيطار'],
    summary:'يتتبع الملف ثلاثة أجيال من بيت محمد بهجة البيطار ويضبط صلة عاصم بمحمد بديع ذو الغنى من جهة عمّته بهيجة.',
    places:[midan,city],articles:['asem-bahja-al-baytar-midan-school-and-family-testimony'],claims:[
      ['عاصم وأبوه محمد بهجة','تسمّي السيرة الذاتية والرسالة المنقولة محمد بهجة أبًا لعاصم. وتذكر ابنته ندى الاسمين في كلمة الأسرة بالمجمع، ويصفها برنامج الحفل بأنها نجلة عاصم.',['asemBaytarOwnAccount','asemBaytarShawishLetterAndSiblings','asemBaytarNadaFamilySpeech','asemBaytarMemorialProgramme2005']],
      ['يسار وعبد العزيز','تتقاطع شهادة الشاويش مع مقال يسار الأثري على تعيين يسار ابنًا لمحمد بهجة البيطار وأخًا لعاصم. ويذكر الشاويش عبد العزيز أخًا أصغر لعاصم. وتبقى الصلة الأخيرة بدرجة متوسطة حتى يعضدها شاهد مستقل.',['asemBaytarShawishLetterAndSiblings','yasarBaytarAthariFamilyMemoir']],
      ['أولاد عاصم في كلمة الأسرة','تذكر ندى أن عاصمًا خلّف ابنًا طبيبًا وخمس بنات، وتتحدث عن أمّها في سياق وصف حياة والديها. يقتصر تعيين الأسماء من هذه الكلمة على ندى وأبيها وجدّها.',['asemBaytarNadaFamilySpeech']],
      ['محمد بديع ذو الغنى ابن عمّة عاصم | ثقة متوسطة','يسمّي عاصم أباه محمد بهجة في سيرته. وتصف ترجمة عبد الله ذو الغنى محمد بهجة بخال محمد بديع، وتعيّن بهيجة شقيقة محمد بهجة وزوجة عبد الهادي والد محمد بديع. تدعم هذه الشواهد تعيين بهيجة حلقة الوصل.',['abdallahDhulGhinaFamilyBiography','asemBaytarOwnAccount','asemBaytarNadaFamilySpeech']],
      ['أحمد ذو الغنى في شهادة عاصم','يسمي عاصم أحمد زميلًا له في صفّ ثانوية جودة الهاشمي. وتذكر حاشية أيمن الجوار والزمالة في التدريس؛ وهي صلات موثّقة في سياق الميدان.',['asemBaytarAhmadSchoolMemoir']]
    ]},
  {id:rafiq,title:'رفيق بن رضا سعيد الإيتوني في سيرة الأسرة',
    aliases:['رفيق سعيد','رفيق رضا سعيد','رفيق سعيد الإيتوني','رفيق سعيد الأيتوني','Rafiq Rida Said','Rafic Said','Caravanserai'],
    summary:'ملف لرفيق كما يسميه عرض سيرة رضا ومادة الصواف، مع خبر عمله في الصناعات الكيميائية.',
    places:[city],articles:['rafiq-rida-said-ituni-chemical-engineering-family-record'],claims:[
      ['أبوّة في نعي الأسرة وموسوعة الصواف','يسمي النعي رفيقًا والد عمر، ويذكر رضا سعيد جدَّه. وتصرّح مادة الصواف بأن رفيقًا ابن رضا.',['saidFamilyAhramNotice2022','saidItuniFamilyDirectory']],
      ['علياء ومصاهرة كمال','يسمّي نعي عمر شقيقته علياء رفيق سعيد ويذكر زوجها أحمد كمال. ويؤيد نعي قدرية فوده الصلتين ويذكر أن الزوج مهندس.',['saidFamilyAhramNotice2022','qadriyaFoudaAhramNotice2014']],
      ['تصويب الاسم في خبر مؤتمر ٢٠١٣','نسب خبر القدس العربي كلمة رئيس مؤسسة سعيد إلى رفيق. ويعيّن برنامج المؤتمر وإفادة المتحدث وفيق رضا سعيد في الواقعة نفسها.',['alQudsJusoorRafiqName2013','jusoorProgrammeWaficSaid2013','waficSaidJusoorKeynote2013']],
      ['الأم | ثقة متوسطة','يسمّي عرض كتاب صباح قباني مارسيل أمًّا لرفيق. ويذكر تقرير شام نيوز سنة ٢٠١٠ رفيقًا وعدنان ابني زوجة رضا الفرنسية، التي يسمّيها أحمد بوبس مارسيل.',['saidQabbaniFamilyReview','saidDhahabiFamilyReport2010','bobesRidaAcademyLecture']],
      ['العمل مع أخيه وفيق في لندن | ثقة متوسطة','يسمّي هولينغزورث رفيقًا في رواية إدارة مطعم Caravanserai بكنسينغتون. وتذكر الغارديان عمل وفيق مع أخيه، وتؤرخ سيرة وفيق افتتاح المطعم إلى ١٩٦٧. بقي تحديد صفة الشراكة وتاريخ بداية رفيق في المطعم بحاجة إلى دليل تجاري.',['hollingsworthSaidBrothersLondon','guardianSaidBrotherLondon','waficSaidCaravanseraiBiography']],
      ['مسار عمل منقول عن موسوعة الأسرة','تنسب إليه مادة الإيتوني دراسة الهندسة الكيميائية والعمل في الأصبغة.',['saidItuniAwqaf','saidItuniFamilyDirectory']]
    ]},
  {id:wafic,title:'وفيق بن رضا سعيد في سجلات التعليم والمؤسسات',
    aliases:['وفيق سعيد','وفيق بن رضا سعيد','وفيق سعيد الإيتوني','Wafic Saïd','Wafic Said'],
    summary:'ملف يجمع تصريح وفيق عن والده رضا وتأريخ كلية سعيد في أكسفورد وترميم مبنيين في جامعة دمشق.',
    places:[city,medical,conference,universityHall],articles:['wafic-said-oxford-business-school-damascus-education-links','rafiq-rida-said-ituni-chemical-engineering-family-record'],claims:[
      ['بنوة مصرّح بها في شهادة منشورة','يصف وفيق رضا سعيد بأنه والده ويعرض أثر تجربته في اختياره دعم التعليم.',['saidFoundationWaficFather']],
      ['رفيق وفيق في لندن','تؤرّخ سيرة وفيق افتتاح مطعم Caravanserai في كنسينغتون إلى ١٩٦٧، ويسمّي هولينغزورث أخاه رفيقًا في خبر إدارة المطعم. ويتعيّن اشتراكهما في الأب من نعي عمر وإفادة وفيق ومادة الإيتوني.',['waficSaidCaravanseraiBiography','hollingsworthSaidBrothersLondon','saidFamilyAhramNotice2022','saidFoundationWaficFather','sawwafSaidItuniFamilyScan']],
      ['دور موثّق في سجل مؤسسي','تربط جامعة أكسفورد دعم وفيق ببدء عمل كلية سعيد لإدارة الأعمال وتطور مبناها.',['waficSaidOxfordSchoolHistory']],
      ['مبنيان في جامعة دمشق','يذكر موقع وفيق ترميم المستشفى الوطني القديم وافتتاح مركز المؤتمرات فيه سنة ٢٠٠٣. ويوثّق خبر حفل ٢٠١١ تمويله إعادة تأهيل مبنى رئاسة الجامعة ومدرجها، ويورد جانبًا من كلمته.',['waficSaidDamascusDoctorate2005','damascusUniversityGuideConference2010','waficSaidMadrajInauguration2011']]
    ]}
];
