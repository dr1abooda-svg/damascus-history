import { photoClosingRows } from './twentieth-batch-photo-memory-completion.mjs';

export const photoEvidenceKinds = [
  ['catalogue','فهرس مجموعة'],['studio','استوديو أو ختم'],['family','صورة أو مناسبة عائلية'],
  ['housing','إقامة أو هجرة'],['artist','أعمال مصوّر وشهادته'],
  ['oral','شهادة شفوية أو خريطة ذاكرة'],['document','وثيقة عائلية']
];

export const photoEvidenceRows = [
  ['catalogue','akkasah-syria-photo-collection-ad-mc-036-damascus','AD_MC_036','فهرس مؤسسي يبيّن الصندوق والقطعة وشروط استعمال المجموعة.','damascus',['akkasahSyriaFindingAid']],
  ['studio','damascus-firdaws-photography-studios-akkasah-addresses','Rue Fardos / Rue Fardosse','عناوين منسوبة إلى استوديوهات، مع اختلاف تهجئة اسم الشارع في الفهرس.','firdaws-photography-studios',['akkasahDamascusPhotoCredits']],
  ['studio','harentz-damascus-studio-multilingual-backstamp','خاتم ظهر بطاقة · نحو ١٨٩٠–١٨٩٩','ختم بثلاث لغات؛ مدة نشاط المصوّر تقديرية في الفهرس.','damascus',['harentzDamascusStudio']],
  ['catalogue','bonfils-chamieh-house-albumen-print-797-damascus','797 · ppmsca 04364','طبعة ألبومين يسمّي عنوانها بيت الشامية، ويؤرخها الفهرس ضمن نطاق.','bayt-shamiyya',['bonfilsChamieh797','shamiyya']],
  ['family','damascus-jewish-household-stereograph-h6092-1901','H6092 · تموز ١٩٠١','بطاقة مجسمة مسجلة بأوصاف الناشر، وأسماء الأفراد وعنوان الدار غير معيّنة في الفهرس.','damascus',['jewishHouseStereoH6092']],
  ['family','azm-family-portraits-1919-and-1925-caption-comparison','2922 و3029 · ١٩١٩ و١٩٢٥','تعليقات منشورة ترتّب أشخاصًا من آل العظم في صفوف الصورتين.','damascus',['azmFamilyPhoto1919','azmFamilyPhoto1925']],
  ['family','hana-quwatli-fayez-ujl-wedding-photo-1956','3599 · ١٩٥٦','عنوان وتعليق يسمّيان عروسَي المناسبة ووالدَي العروس ويحددان المدينة.','damascus',['quwatliWeddingPhoto3599','quwatliFamilyPhoto1957']],
  ['family','demirchyan-ekizlaryan-wedding-photo-damascus-1933','60 · ١٩٣٣','رواية بطاقة منشورة تسمّي العروسين وتوثّق نسبة الزفاف إلى دمشق.','damascus',['demirchyanEkizlaryanWedding1933']],
  ['housing','dikran-camp-bab-sharqi-construction-and-photographs','مناظر من عشرينيات وثلاثينيات القرن','صورة بناء من أرشيف نانت ومنظر مؤرّخ على سبيل الترجيح من ناحية الغوطة.','dikran-camp-bab-sharqi',['houshamadyanDikranViews','houshamadyanDamascusCamps']],
  ['housing','khcher-geondjian-zablatani-family-photo-provenance','وصول ١٩٢٤ · ملاحظة حيازة الصور','الدراسة التاريخية تصف الإقامة، والملاحظة التحريرية تذكر من وفّر الصور.','khcher-camp-haret-al-salib',['houshamadyanKhcherFamilyAlbum','houshamadyanDamascusCamps']],
  ['housing','armenian-refugee-housing-bab-tuma-pelerin-and-sarkis','باب توما وباب شرقي · عشرينيات القرن','دراسة وصفية للجوار والسكن في دور مملوكة ومستأجرة داخل السور.','pelerin-camp-bab-tuma',['houshamadyanPelerinAndSarkis']],
  ['artist','nairy-and-vahe-shahinian-studio-and-windows-damascus','أواسط العقد الأول من الألفية وأواخره','سيرة مهنية وتعليق المصوّرة على مشروع النوافذ وصلته بدمشق القديمة.','old-city',['shahinianDamascusWindows','shahinianStudioBiography']],
  ['artist','hratch-arbach-armenian-portrait-series-damascus-2006','دمشق · ٢٠٠٦','رواية المصوّر عن بداية السلسلة بصور والدته وجاره وصديق الأسرة.','damascus',['arbachArmeniansPortraits']],
  ['oral','verjin-minasian-khcher-camp-oral-testimony-2021','١٥ تشرين الأول ٢٠٢١ · نحو ١٨ دقيقة','شهادة مسجلة عن زيارات الطفولة إلى أقارب، وتاريخ التسجيل مستقل عن زمن الذكريات.','khcher-camp-haret-al-salib',['verjinKhcherOral2021','tarkmanchatsKindergarten1946']],
  ['family','tarkmanchats-kindergarten-class-photo-1946','١٩٤٦ · مدخل كنيسة مار سركيس','تعليق صورة صف يعيّن بعض الأسماء وموضع اللقطة.','tarkmanchats-school-saint-sarkis',['tarkmanchatsKindergarten1946']],
  ['housing','qadam-barracks-short-lived-armenian-refugee-shelter','عشرينيات القرن · جوار محطة القدم','دراسة محلية تصف مأوى مؤقتًا في ثكنة سابقة ولا تعين بناءً قائمًا.','kadam-refugee-barracks',['armenianKadamCampAccount']],
  ['housing','garabed-melidosian-pelerin-refugee-neighborhood-name','بيليرين · أسطة كارابيد','تنسب الدراسة اسم الموضع إلى رجل تسميه وتذكر مخترته وأصله.','pelerin-camp-bab-tuma',['armenianPelerinFounder']],
  ['artist','bedros-doumanian-photographer-damascus-to-amman','دمشق وعمّان · ١٩٢٣ وأوائل الثلاثينيات','سيرة مجموعة تنقل بدء العمل في الأردن وانتقال الأسرة لاحقًا.','damascus',['doumanianFamilyAlbum','doumanianAldataStudioGuide']],
  ['family','doumanian-damascus-residence-amman-photo-1925-1932','عمّان ١٩٢٥ و١٩٣٢ · إقامة في دمشق','يذكر تعليق الأولى مكان تصوير وإقامة مختلفين، وهويّة الصبي مرجّحة.','damascus',['doumanianAmmanVisit1925','doumanianFamilyAlbum']],
  ['housing','shakerdjian-pitcher-hauran-damascus-beirut-paris','١٩١٥ · حوران ودمشق · بيروت ١٩٢٤','رواية منشورة لأثر عائلي يرافق انتقال الأسرة، دون تعيين القرية في حوران.','hauran-shakerdjian-exile-region',['shakerdjianPitcherParis']],
  ['studio','gulbenk-studio-caption-aleppo-damascus-tobdjian-album','غولبنك · حلب ثم دمشق وبيروت','تميّز البطاقة الحلبية من شهادة انتقال المصوّر، ويبقى التدريب منسوبًا على سبيل الترجيح.','damascus',['tobdjianGulbenkAlbum']],
  ['family','abed-mustapha-naziq-family-portrait-library-6910','6910 · عشرينيات القرن','تسمية في فهرس صورة من مكتبة كريم نحاس، مع شاهد مستقل عن الأبوة.','damascus',['abedNahhasFamily6910','abidDouma']],
  ['family','azma-family-1945-bashir-bashar-portrait-and-memoir','4770 · ١٩٤٥','يفصّل التعليق موقع بشير وبشار العظمة في صفين، ويفصل فهرس المذكرات بين الدورين.','damascus',['azmaBasharArchive4770','bashirAzmaMemoirCatalogue']],
  ['family','aflaq-bashour-1959-mariamite-wedding-and-1961-letter','7658 · آب ١٩٥٩ ورسالة ١٩٦١','يعين الفهرس مكان الزواج وتربط رسالة منشورة بين الزوجين.','mariamite-cathedral-damascus',['aflaqBashourWedding7658','aflaqLetterBashour1961']],
  ['catalogue','chamieh-courtyard-bonfils-796-two-collections','796 · RP-F-1997-30-36 · EAP644/1/62/18','تعريف فناء في فهرسين، مع تأريخ تقريبي لأثر كل قيد.','bayt-shamiyya',['rijksChamieh796','blChamiehCourtyardCopy']],
  ['catalogue','bonfils-228-album-1872-damascus-courtyard-plate','228 · اللوحة ٢٨ · ١٨٧٢','رقم طبعة وتاريخ نشر الألبوم موثّقان، وهوية الدار قيد التحقيق.','damascus',['rijksDamascusRoom228']],
  ['catalogue','bonfils-consul-english-room-434-two-archive-copies','434 · 2016.322','ينسب الفهرسان الصورة إلى القاعة المسماة باسم القنصل، ورقمها مقروء عند حافة الطبعة.','damascus-bonfils-historic-consular-room',['clevelandConsulRoom434','locConsulDamascus0461']],
  ['catalogue','stambouli-damascus-salon-and-courtyard-bonfils-getty','800 · 2008.R.3-3799','تعريف بنسخ الصالون والفناء في فهرسين، وبينها طبعة ذات نسبة مرجحة.','bayt-stambouli-photographic-catalogue',['locStambouliSalon800','gettyStambouliPrints']],
  ['catalogue','bonfils-ananias-219-album-page-38a-and-matson','219 · الورقة 38A واللوحة 75','يسمي كل من الألبوم والشريحة دار حنانيا، وتختلف مادة النسختين.','bayt-hanania',['locBonfilsAnanias219','ananiasPhoto']],
  ['family','abdelkader-household-in-damascus-rijks-photo-sheet-13','RP-F-2010-117-13 · المشهد الأول','يعين التعليق صفة قرابة المرأة في المقدمة؛ اسمها الشخصي وهوية الدار على وجه التحديد غير مذكورين.','abd-al-qadir-al-naqib-lane',['rijksDamascusFamilyPlate13']],
  ['family','damascus-rooftop-family-photo-6817-and-terrace-album','6817 · ١٩٢٠','اسم المدينة وتأريخ السنة من بطاقة الصورة، وأسماء الأفراد غير معيّنة.','damascus',['damascusJewishRooftop6817','rijksDamascusTerracePlate12']],
  ['family','damascus-family-photographs-2865-3043-anonymous-captions','2865 و3043 · أوائل العقد ١٩١٠ و١٩٣٠','عنوانا الفهرس يصفان مشهدين عائليين مؤرخين بدقتين مختلفتين.','damascus',['damascusFamilyGathering2865','damascusFamilyPortrait3043']],
  ['document','damascus-ketubah-1883-decoration-and-archive-provenance','عقد زواج · ١٨٨٣','عنوان النسخة يعيّن دمشق والسنة، والكتابة والزخرفة قابلتان للمعاينة.','damascus',['damascusKetubah1883']],
  ['artist','rania-kataf-humans-of-damascus-photo-community','مشروع الأناس الدمشقيين · تقرير ٢٠٢٠','دراسة وتقرير يصفان جمع صور الدور وإفادات قاطنيها.','old-city',['katafVisualHistory2019','katafAfpHomes2020']],
  ['oral','haytham-al-maleh-domestic-work-silk-market-oral-history','SMI/OH/92-01 · ١٢ كانون الأول ٢٠٢٠','يصرح الراوي بمهنة الأبوين ويحدد اسم خاله في سوق الحرير.','sarouja-family-memory-district',['malehOralSarouja92']],
  ['oral','yarmouk-daily-routes-interview-and-drawn-memory-maps','اليرموك · مقابلات وخرائط وصفية','بحث يشرح رسم سكان سابقين مسارات يتذكرونها، ويميّز ذلك من المسح الجغرافي.','yarmouk',['midvighiYarmoukMemoryMaps','yarmoukOverview']],
  ['artist','niraz-saied-yarmouk-three-kings-photo-catalogue-2014','مسابقة الأونروا · ٢٠١٤','يثبت بيان المسابقة تعيين المصوّر وعنوان اللقطة واليرموك.','yarmouk',['nirazSaiedThreeKings','yarmoukNirazColleague']],
  ...photoClosingRows
];

export const photoEvidenceAtlasGroups = [
  ['التصوير والدور داخل المدينة', ['damascus','old-city','bayt-shamiyya','firdaws-photography-studios','salihiyya','damascus-bonfils-historic-consular-room','bayt-stambouli-photographic-catalogue','bayt-hanania','haret-al-yahud-damascus','abd-al-qadir-al-naqib-lane','mariamite-cathedral-damascus']],
  ['الإقامة حول البوابات والغوطة', ['bab-tuma','pelerin-camp-bab-tuma','bab-sharqi','armenian-saint-sarkis-neighborhood','dikran-camp-bab-sharqi','ghouta','tarkmanchats-school-saint-sarkis','hananiah-district-visit-memory']],
  ['الزبلطاني وحارة الصليب', ['al-zablatani','khcher-camp-haret-al-salib']],
  ['ذاكرة الأحياء الجنوبية ومسارات الهجرة', ['qadam-railway-station','kadam-refugee-barracks','yarmouk','hauran-shakerdjian-exile-region']],
  ['ساروجة والأسواق', ['sarouja-family-memory-district','suq-hamidiyya','zahiriyya-library']],
  ['الجامعة وذاكرة البيوت قرب السور', ['syrian-university-womens-congress-venue','al-franj-synagogue-damascus','al-amin-neighborhood-lahham-memory','jobar-damascus','bab-kisan','ummayad-mosque']]
];
