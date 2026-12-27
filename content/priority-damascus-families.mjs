import { familyFollowupSources, familyFollowupStudies, familyFollowupProfiles } from './thirtieth-batch-priority-family-followup.mjs';

import {
  additionalParisMarriageIndexes, kinshipSources, kinshipProfiles, diyaMamish, jamilMamish, shafiqMamish, misbah,
  shiblHammadBranch, shiblHamad, shubayliSulayman, shahaAssafi, shiblBasraTrade, shiblExileRoute, assafiBaghdadZubayr,
  hudaQuwaydar, quwaydarMidan, quwaydarArbin, wajihDamascus, wajihHouse, umaymaBeirut,
  ayyubiEarlyHouse, ayyubiKhalilSharq, ayyubiSaidHistorian, ayyubiSharqSquare,
  lakudSubhiya, lakudBaytar, lakudQashshat, qalamounMuadamiyya, haqlaCemetery, adnanDhulGhina, ayyubiDoumaHouse, nizar,
  nadiaNasuhAyyubi, nadiaBeirutArt, quwaydarAdibHouse, quwaydarAliHouse, quwaydarMuhammas, ahmadAyman, umaymaBarbir,
  umarKhalil, khalilTranslator, muhajirinCaption, abuWalidAuthorArticle, olivierPharmacist
} from './priority-kinship-review.mjs';
import { araqsoosiSources, araqsoosiProfiles, araqsoosiFamilyGroup, araqsoosiFamilyRelations, araqsoosiEvents } from './araqsoosi-damascus-family.mjs';
import { wattarSources, wattarPlaces, wattarProfiles, wattarFamilyGroup, wattarFamilyRelations, wattarEvents } from './wattar-damascus-family.mjs';
import { hallaqSources, hallaqPlaces, hallaqProfiles, hallaqFamilyGroup, hallaqFamilyRelations, hallaqEvents } from './hallaq-damascus-family.mjs';
import { daoudiJerusalemFamilies, daoudiJerusalemPlaces, daoudiJerusalemRelations, daoudiJerusalemEvents } from './daoudi-jerusalem-records.mjs';

const zul = 'dhul-ghina-midan-family';
const bahija = 'bahija-al-baytar-and-abd-al-hadi-dhul-ghina';
const said = 'rida-said-damascus-medical-institute';
const saidFather = 'muhammad-said-father-of-rida-ituni';
const umaymaAyyubi = 'umayma-wajih-ayyubi-saniya-beirut';
const mamish = 'khayriya-mamish-said-ituni';
const mamishAzhari = 'omar-mamish-majd-al-din-azhari-latakia-archive';
const saidAunts = 'hazama-rasha-umayma-said-family-notice';
const adnan = 'adnan-rida-said-ituni-ophthalmology';
const hamawi = 'fatima-al-hamawi-midan-household';
const maqsousa = 'maqsousa-midan-household';
const textile = 'muhammad-abd-al-rahman-dhul-ghina-maqsousa';
const abuWalidHouseholds = 'abu-al-walid-dhul-ghina-damascus-iraq-households';
const azzoBashir = 'azzo-and-muhammad-bashir-dhul-ghina-midan';
const anisKhalid = 'anis-khalid-dhul-ghina-midan-1942';
const khankiyya = 'maktab-al-khankiyya-jazmatiyya';
const mahmudBranches = 'mahmud-muhammad-dhul-ghina-midan-branches';
const harraMarriage = 'asiriya-dhul-ghina-lakud-harra-marriages';
const harraLater = 'dhul-ghina-lakud-later-harra-marriages';
const foudaParliament = 'fouda-dakahlia-parliament-and-said-affinity';
const foudaSayyidZahid = 'sayyid-fouda-and-aziza-zahid-dakahlia';
const foudaDawudManzilawi = 'dawud-hussein-fouda-and-al-manzilawi';
const rasha = 'rasha-wafic-said-foundation';
const shibl = 'al-shibl-ayesha-dhul-ghina-damascus';
const badi = 'rabia-and-muhammad-badi-dhul-ghina-midan';
const muhammadSulayman = 'muhammad-sulayman-dhul-ghina-ashrafiyya';
const rabia = 'rabia-sulayman-talib-dhul-ghina-midan';
const fakahani = 'abdallah-dhul-ghina-nahid-al-fakahani';
const rabiaMidan = 'ruqaq-al-asa-mastabat-saad-al-din';
const baytar = 'muhammad-bahja-al-baytar-midan';
const asemFamily = 'asem-baytar-siblings-and-daughter';
const bahaBaytar = 'muhammad-baha-al-din-abd-al-ghani-al-baytar';
const aliya = 'aliya-rafiq-said-and-ahmad-kamal';
const labani = 'salim-and-muhammad-al-labani-midan';
const farra = 'muhammad-al-farra-labani-dhul-ghina-midan';
const hasiba = 'hasiba-ahmad-qashshat-dhul-ghina-midan';
const bawwabaCemetery = 'bawwabat-allah-midan-cemetery';
const tawjih = 'damascus-tawjih-islamic-institute';
const marcel = 'marcel-and-rida-said-ituni';
const dalati = 'bahira-and-said-al-dalati-damascus';
const bayhum = 'nazik-al-abid-and-muhammad-jamil-bayhum';
const quwatli = 'quwatli-household';
const abid = 'abid';
const ayman = 'ayman-ahmad-and-muhammad-ali-dhul-ghina';
const aliDhulGhina = 'muhammad-ali-hasan-dhul-ghina-midan';
const midan = 'al-midan';
const jazmatiyya = 'jazmatiyya-food-market-midan';
const medical = 'damascus-arab-medical-institute-ghuraba-1919';
const city = 'damascus';

export const priorityFamilySources={
  farraHabannakaMemoir120:['عبد الرحمن حبنكة، الوالد الداعية المربي، ص ١٢٠، محمد الفرّا',
    'https://aljam3.com/ar/47753/83688/120',
    'صورة صفحة الطبعة الأولى، ٢٠٠٢. يسمّي ابن حسن حبنكة محمد الفرّا ضمن الدفعة الثانية لأبيه، ويذكر مسؤوليته عن تموين طلاب معهد التوجيه، واشتغاله بالإمامة والخطابة والتدريس في دائرة الفتوى.'],
  farraHabannakaMemoir121:['عبد الرحمن حبنكة، الوالد الداعية المربي، ص ١٢١، متابعة ترجمة محمد الفرّا',
    'https://aljam3.com/ar/47753/83688/121',
    'تكمل الصفحة ترجمة الشيخ وتذكر تولّيه المراقبة العامة في المعهد وإلقاء الدروس في بعض الصفوف والحلقات ومشاركته في لجان بناء المساجد.'],
  farraMamoGrammar738:['عبد العزيز الخطيب، غرر الشام، ج ٢، ص ٧٣٨، ترجمة محمد مصطفى مامو',
    'https://www.abdalaziz-alkhatib.com/uploads/blog_files/1602517639988688.pdf#page=111',
    'تذكر الترجمة محمد الفرّا بين مدرسي معهد التوجيه الإسلامي وتعيّن النحو مادةً كان يدرّسها لمحمد مصطفى مامو.'],
  farraNuaimiCertificate1963:['محمد رجب النعيمي، إفادة عن شهادته في معهد التوجيه سنة ١٩٦٣',
    'https://islamsyria.com/biographies/الشيخ-محمد-رجب-النعيمي',
    'يذكر النعيمي بصيغة المتكلم حصوله على شهادة متفوقي المعهد سنة ١٩٦٣، ويسمي الشيخ محمد الفرّا في عداد الموقّعين عليها. المعروض شهادة الراوي النصية.'],
  bawwabaCemeteryMidanGuide:['نسيم الشام، حي الميدان ومقابره',
    'https://www.naseemalsham.com/subjects/view/al_midan',
    'يذكر مقبرة بوابة الميدان ضمن أربع مقابر، إلى جانب الحقلة والجورة والأربعين، ويضع بوابة الله عند المخرج الجنوبي للميدان.'],
  bawwabaCemeteryNorthMap:['مقبرة بوابة الله بالميدان ١، المضلع 204137590',
    'https://mapcarta.com/ar/W204137590',
    'تسمية حديثة من بيانات OpenStreetMap للمضلع الشمالي من المقبرة قرب إطفاء الميدان.'],
  bawwabaCemeterySouthMap:['مقبرة بوابة الله بالميدان ٢، المضلع 28843903',
    'https://mapcarta.com/W28843903',
    'تسمية حديثة من بيانات OpenStreetMap للمضلع الجنوبي قرب ساحة البوابة.'],
  ...familyFollowupSources,
  ...kinshipSources,
  ...araqsoosiSources,
  ...wattarSources,
  ...hallaqSources,
  abdallahDhulGhinaFamilyBiography:['أيمن ذو الغنى، ترجمة عبد الله بن محمد بديع ذو الغنى','https://www.alukah.net/culture/0/162259/العالم-الصالح-والشيخ-الناصح-عبد-الله-بن-محمد-بديع-ذو-الغنى-pdf/','قسما النسب والأسرة. تذكر الترجمة زواج عبد الهادي من بهيجة البيطار وشقيقها محمد بهجة، وبيتي ربيعة واللبني.'],
  ahmadDhulGhinaScienceBiography:['أيمن ذو الغنى، سيرة المدرّس أحمد ذو الغنى، شبكة الألوكة','https://api.alukah.net/web/personal_pages/15/160762/مربِّي-الأجيال-الأسـتاذ-الفيزيائي-أحمـد-ذو-الغـنى/','ترجمة الابن عن دراسة والده وعمله وتأليفه، وتصريح باسم زوجته ناديا الداودي وتأريخ زواجهما سنة ١٩٦٥.'],
  baytarDamascusAcademyCentenary:['مجمع اللغة العربية بدمشق، أعلام المجمع في مئة عام','https://arabacademy-sy.org/uploads/academy_publication/books/a3lamalmajma3.pdf#page=108','ص ١٠٧–١٠٩، ترجمة محمد بهجة البيطار وخطابته في الميدان وعضويته في المجمع ومطبوعاته.'],
  baytarArabicEncyclopediaFamily:['الموسوعة العربية، محمد بهجة البيطار','https://arab-ency.com.sy/details/14090','ترجمة موسوعية تسمي محمد بهجة ووالده وتذكر تعليمه وأعماله في دمشق وخارجها.'],
  labaniMidanReciterFamilyBiography:['أيمن ذو الغنى، ترجمة محمد سليم اللبني، رابطة العلماء السوريين','https://islamsyria.com/biographies/مقرئ-حي-الميدان-بدمشق-فضيلة-الشيخ-المعمر-محمد-سليم-اللبني','ترجمة للمقرئ تشرح تعليمه في الميدان وإجازته في القراءة وحرفته وتصحيح تاريخ وفاته.'],
  adnanSaidEyeBookUniversityCatalogue:['فهرس مطبوعات جامعة دمشق، الوجيز في أمراض العين','https://mc.dlib.nyu.edu/files/books/columbia_aco003100/columbia_aco003100_hi.pdf#page=19','ص ١١ المطبوعة، المدخل ١١٦. يثبت نسبة الجزء الثاني إلى عدنان رضا سعيد، ومساعدة جوزيف قنوح، وصدوره سنة ١٩٦١.'],
  bahiraDalatiBiography:['التاريخ السوري المعاصر، بهيرة الدالاتي','https://syrmh.com/2017/08/15/بهيرة-الدالاتي/','ترجمة بهيرة مع إحالة خبر الزواج إلى صحيفة اليرموك، عدد ٢ كانون الأول ١٩٢٧.'],
  saidDalatiMidanBiography:['التاريخ السوري المعاصر، سعيد الدالاتي','https://syrmh.com/2022/08/10/سعيد-الدالاتي/','يذكر ولادته في الميدان ويسمي بهيرة ابنته نقلًا عن موسوعة الصواف، ج ٢، ص ٨.'],
  quwatliDalatiBeirutPhoto1966:['التاريخ السوري المعاصر، شكري القوتلي وأفراد عائلته','https://syrmh.com/2017/08/15/شكري-القوتلي-وأفراد-عائلته/','تعليق صورة منشورة يضع بهيرة وعددًا من أبنائها مع القوتلي في بيروت سنة ١٩٦٦.'],
  bahiraDalatiJuneHospitals1945:['التاريخ السوري المعاصر، جولة بهيرة الدالاتي على المشافي بعد أيار ١٩٤٥','https://syrmh.com/2023/06/04/جولة-عقيلة-الرئيس-القوتلي-على-المشافي/','خبر تاريخي مع إحالة صحفية عن زيارة ٤ حزيران للمستشفى الوطني والمستشفى الإنكليزي ونشاط الهلال الأحمر النسائي.'],
  nazikAbidArabicaBiography:['الموسوعة العربية للباحثين، نازك العابد','https://arabica.dohainstitute.org/Pages/nazik-alabid.aspx','ترجمة في موسوعة المركز العربي للأبحاث ودراسة السياسات تحيل إلى الصحافة المعاصرة ونشاط الجمعيات النسائية.'],
  nazikBayhumDamascusBeirut:['تلفزيون سوريا، نازك العابد ونشاطها في دمشق وبيروت','https://www.syria.tv/نازك-العابد-نموذج-مشرق-لنساء-سوريا','يسمي زوجها محمد جميل بيهم ويؤرخ الزواج في ١٩٢٩ والانتقال إلى بيروت في ١٩٣٠.'],
  nazikBayhumAssociationStudy:['آلاء عماد يوسف ومسعود إدريس، دراسة الحركة النسوية العربية','https://spu.sharjah.ac.ae/index.php/HSS/article/download/1479/1316/27429#page=12','ص ٥٨٢ وما يليها. تذكر زواج نازك من بيهم وتعاونهما في جمعية تأمين العمل للاجئين الفلسطينيين في بيروت.'],
  dhulGhinaAliFamilyBio:['أيمن ذو الغنى، سيرة محمد علي بن حسن ذو الغنى، رابطة العلماء السوريين','https://islamsyria.com/biographies/%D8%A7%D9%84%D8%B4%D9%8A%D8%AE-%D9%85%D8%AD%D9%85%D8%AF-%D8%B9%D9%84%D9%8A-%D8%B0%D9%88-%D8%A7%D9%84%D8%BA%D9%86%D9%89','شهادة حفيد عن بيت الميدان وتجارة الجد وأمه وزواجه وأبنائه، مصحوبة بصورة أسرية ونموذج خط.'],
  dhulGhinaAliMidanDelegation1934:['أسماء الوفد من حي الميدان، صورة نشرها أيمن ذو الغنى',
    'https://islamsyria.com/portal/uploads/userfiles/images/%D8%B0%D9%88%20%D8%A7%D9%84%D8%BA%D9%86%D9%891.jpg',
    'تظهر صيغة محمد علي زلغنه في الصف الرابع من العمود الرابع من اليمين في صورة تاريخ علماء دمشق، ج ٢ ص ٥٩٥. وترد أسماء أديب قويدر وحسن قويدر وقويدر قويدر سكرية، كما في نقل الصوّاف. ويسند تعليق الناشر سنة ١٩٣٤ إلى زيارة الوفد للشيخ بدر الدين الحسني.'],
  dhulGhinaAliLedger1941:['ورقة حسابات محمد علي ذو الغنى، مع تعقيب حفيده أيمن بخط اليد',
    'https://islamsyria.com/portal/uploads/userfiles/images/%D8%B0%D9%88%20%D8%A7%D9%84%D8%BA%D9%86%D9%89%203.jpg',
    'صورة ورقة الحسابات مع تعقيب بالحبر في ذيلها، يعرّف فيه أيمن الورقة بأنها بخط جدّه محمد علي، ويؤرخ كتابتها سنة ١٣٦٠ هـ. ووقّع التعقيب بصيغة أيمن أحمد محمد علي ذو الغنى، مؤرخًا في دمشق في ١٥ شباط ١٩٩٤.'],
  dhulGhinaAbuShaarMidanDelegation:['محمد شريف الصوّاف، أسرة أبو شعر، مديرية أوقاف دمشق، الحاشية ١٢',
    'https://www.awqaf-damas.com/?category_id=329&id=1597&num_page=2&page=show_det',
    'يسمّي عبد الله بن محمود أبو شعر في الوفد الذي زار بدر الدين الحسني. وترد في الحاشية قائمة أعضائه، ومنها محمد علي زلغنة مع تفسير اللقب بذي الغنى. تحيل الحاشية إلى تاريخ علماء دمشق، ج ٢ ص ٥٩٥.'],
  dhulGhinaMidanTijaniyyaTantawi:['علي الطنطاوي، ذكريات، الجزء السابع، فتنة التجانية في الشام',
    'https://s2.ketabonline.com/uploads/2020/04/2363160530731955240.pdf#page=33',
    'شهادة مشارك في سجال الجمعية الغرّاء، ص ٣٣–٣٧. تذكر مقالة معاصرة في رمضان ١٣٥٣ هـ وتصف رسالة مؤرخة في ٢١ ربيع الأول ١٣٥٣ هـ. تساند ضبط زمن الخلاف، وترد قائمة الوفد في مصدرها المصوّر.'],
  dhulGhinaMidan1942Photo:['ويكيميديا كومنز، بطاقة صورة أسرة ذو الغنى في الميدان','https://commons.wikimedia.org/wiki/File%3A%D8%A3%D8%B3%D8%B1%D8%A9_%D8%B0%D9%88_%D8%A7%D9%84%D8%BA%D9%86%D9%89_%D8%A8%D8%AF%D9%85%D8%B4%D9%82_%D8%B3%D9%86%D8%A9_1942%D9%85.jpg','صورة من مجموعة العائلة، يؤرخها الناشر في ٢٥ كانون الثاني ١٩٤٢. تُقرأ مع شرح صاحب المجموعة في ترجمة الجد.'],
  dhulGhinaTextileFamilyBio:['أيمن ذو الغنى، سيرة محمد بن عبد الرحمن ذو الغنى في رابطة أدباء الشام',abuWalidAuthorArticle,'الترجمة المنشورة سنة ٢٠١٢. تسرد نسب أبي الوليد وتذكر والده ومصاهرته لآل مقصوصة والعمل في التريكو. وينسب الكاتب خط المسودة إلى أبي الوليد ويذكر أنه عهد إليه بإتمامها.'],
  dhulGhinaSulaymanBio:['أيمن ذو الغنى، ترجمة محمد بن سليمان ذو الغنى، شبكة الألوكة','https://www.alukah.net/ab_manahej/2/39647/','نشر المؤلف ترجمته هنا في ٢٧ آذار ٢٠١٢. تعيّن نسب محمد وزوجته أمينة، وتذكر دوره في جمعية دار الحديث بالعصرونية، وتصف صورته مع والده سليمان.'],
  shiblFirstPersonDamascus:['عكاظ، مقابلة مع ماجد الشبل عن نشأته واسمه','https://www.okaz.com.sa/article/277901','يتحدث الشبل عن طفولته في الميدان وأصلي والديه واختلاف الاسم الرسمي واسم الشهرة.'],
  shiblMidanUneyzahBiography:['الوطن السعودية، سيرة ماجد الشبل وجذوره العائلية','https://www.alwatan.com.sa/article/301659','خبر ٢٠١٦ يسمي محمد عبد الله محمد الشبل ويصف انتقال جده من عنيزة إلى دمشق.'],
  shiblBirthRiyadhBio:['الرياض، مسيرة ماجد الشبل بين دمشق والإعلام السعودي','https://www.alriyadh.com/1502682','يؤرخ التقرير الولادة تقريبًا في منتصف الأربعينيات، مع تسمية دمشق مقرًا للأسرة في ذلك الوقت.'],
  shiblBirthOkazBio:['عكاظ، سيرة ماجد الشبل في الذاكرة الإعلامية','https://www.okaz.com.sa/local/na/1550174','سيرة تستعيد بداياته وتورد سنة ١٩٣٥ لميلاده في دمشق.'],
  saidQabbaniFamilyReview:['الأسبوع الأدبي، قراءة سيرة رضا سعيد لصباح قباني','https://www.awu.sy/PublicFiles/pdf/alsboa/1285.pdf#page=8','العدد ١٢٨٥، ص ٨، ٢٥ شباط ٢٠١٢. يورد اسم «خيرية خليل ماميش» ويسمي مارسيل أمًّا لرفيق وعدنان وخديجة المرادي أمًّا لرضا. تاريخ وفاة خديجة ظاهر في الطباعة سنة ١٩٧٧، ويخالف خبر فقد رضا أمه في طفولته.'],
  saidDamascusConsularCopies1913:['الأرشيف الدبلوماسي الفرنسي، نسخ الأحوال المدنية القنصلية في دمشق، 486QO/77/1',
    'https://archivesdiplomatiques.diplomatie.gouv.fr/media/34c546b1-c77d-428e-b024-68d1db25ac66.pdf#page=13',
    'يفهرس ص ١٣ نسخ سجلات دمشق من ١٩٠١ إلى ١٩١٤، ويعدّ ١٩١٣ منها. الإحالة إلى دليل الحفظ العام وتبقى صورة قيد عدنان بحاجة إلى معاينة.'],
  saidDamascusConsularPrimata56EC:['الأرشيف الدبلوماسي الفرنسي في نانت، فهرس أصول الحالة المدنية بدمشق، 56EC/1–94',
    'https://archivesdiplomatiques.diplomatie.gouv.fr/ark:/14366/fzg52rb7kqns',
    'يذكر الفهرس أن القنصلية الإسبانية تولّت تحرير أحوال الفرنسيين في دمشق من ١٩١٤ إلى ١ آذار ١٩٢٢، في نسخ مفردة على أوراق منفصلة، ويحيل إلى تقرير ٣٠ نيسان ١٩٢٤ تحت رقم 2005171ORV/1961.'],
  marieClemenceOllierBionazMarriageParis1908:['أرشيف باريس، أصل عقد جان باتيست بيوناز وماري كليمانس أولييه، الدائرة الثامنة',
    'https://archives.paris.fr/_recherche-images/show/438033/image/315154/1/full/2800,/0/default.jpg',
    'المجلد 8M 197، الصورة ٢ يسارًا، العقد ١٠٩٨ في ١٢ كانون الأول ١٩٠٨. يسمّي الزوج Jean Baptiste Bionaz والزوجة Marie Clémence Ollier، ويذكر مهنة الزوجة طاهية.'],
  saidQabbaniWatanNotice:['الوطن، عرض كتاب صباح قباني عن رضا سعيد','https://www.alwatan.com.sa/article/111382','عرض لكتاب ٢٠١١، يسمي خيرية خانم ماميش ويذكر اللاذقية والزواج سنة ١٩٢٥. ويصف أحد أولادها برجل الأعمال السوري السعودي، باسم رضا في نص العرض.'],
  saidMarriageBobesReading:['محمد العمر، رضا سعيد في قراءة مصادر سيرته','https://snacksyrian.com/رضا-سعيد-مؤسس-الجامعة-السورية-وقائد-ت/','يذكر زواجه من مارسيل وخيرية ماميش، ويورد ٢٨ تشرين الأول ١٩٤٥ للوفاة، وينقل عن أحمد بوبس خبر تنكيس الأعلام.'],
  saidAdnanMedicalGraduates1939:['التاريخ السوري المعاصر، خريجو المعهد الطبي للعام ١٩٣٨–١٩٣٩','https://syrmh.com/2025/01/24/خريجو-المعهد-الطبي-في-الجامعة-السورية-21/','قائمة الخريجين، السطر ٨: عدنان بن رضا سعيد الأيتوني، دمشق ١٩١٣.'],
  ridaSaidCongressKurun1935:['قورون، ٢ تموز ١٩٣٥، ص ٥، المؤتمر الطبي في دمشق',
    'https://nek.istanbul.edu.tr/ekos/GAZETE/kurun/kurun_1935/kurun_1935_temmuz_/kurun_1935_temmuz_2_.pdf#page=5',
    'خبر معاصر محفوظ في مكتبة جامعة إسطنبول. يسمّي رئيس الجامعة السورية بصيغة Rıza Sait bey ويذكر كلمته في الافتتاح برئاسة علي إبراهيم باشا. تاريخ العدد لاحق على موعد المؤتمر.'],
  ridaSaidEighthCongressPhoto1935:['التاريخ السوري، صورة المشاركين في المؤتمر الطبي الثامن في دمشق',
    'https://www.syrianhistory.com/ar/photos/2860',
    'ينسب التعليق الصورة إلى حزيران ١٩٣٥ ويعيّن رضا سعيد جالسًا في الصف الأول قرب علي إبراهيم باشا وأحمد منيف العائدي.'],
  ridaSaidEighthCongressOpening1935:['التاريخ السوري المعاصر، المؤتمر الطبي الثامن في دمشق في حزيران ١٩٣٥',
    'https://syrmh.com/2025/12/13/المؤتمر-الطبي-الثامن-في-دمشق-عام-1935م/',
    'يؤرخ المؤتمر في ١٧–٢١ حزيران ١٩٣٥. ويسمّي رضا سعيد بين المتحدثين في الافتتاح ويعيّنه رئيسًا للجامعة والمعهد الطبي.'],
  ridaSaidRetirementDecree1936:['الجريدة الرسمية السورية، العدد ٦ م، ص ٦٣، مرسوم رضا سعيد رقم ١٣٩',
    'https://syrmh.com/2023/01/10/مرسوم-إحالة-رضا-سعيد-رئيس-الجامعة-السو/',
    'نقل منشور للمرسوم المؤرخ في ٢٢ شباط ١٩٣٦. تسمي المادة الأولى رضا بك سعيد رئيسًا للجامعة السورية ورئيسًا لمعهد الطب وأستاذًا لأمراض العين، وتقضي بإحالته على التقاعد بناء على طلبه.'],
  midanMastabaSaadArchive:['الذاكرة السورية، مصطبة سعد الدين في الميدان',
    'https://syrianmemory.org/archive/multimedia/5d316329fbf620000130a71f',
    'فهرس توثيق حديث يعيّن مصطبة سعد الدين في حي الميدان. يساند تعيين المحلة في ترجمة عبد الله على مستواها العام.'],
  saidMemorialDateQaqarut:['حافظ قرقوط، سيرة رضا سعيد وتاريخ الوفاة','https://microsyria.com/2017/11/09/رضا-سعيد/','نقل منشور عن جيرون بتاريخ ٢٨ تشرين الأول ١٩٤٥ لوفاة رضا سعيد في دمشق.'],
  saidMemorialDateSyrianHistory:['التاريخ السوري المعاصر، سيرة رضا سعيد، فقرة الوفاة','https://syrmh.com/2019/05/04/رضا-سعيد/','يورد وفاة رضا في دمشق ودفنه فيها في ٢٨ تشرين الأول ١٩٤٥. تحيل المادة إلى عدنان تكريتي وعبد الغني العطري ضمن مراجعها العامة.'],
  saidMemorialDateBornDamascus:['Born In Damascus، رضا سعيد ١٨٧٦–١٩٤٥، قراءة في تاريخ الجامعة السورية','https://bornindamascus.blogspot.com/2020/01/blog-post.html','تضع قراءة ١ كانون الثاني ٢٠٢٠ الوفاة يوم الأحد ٢٨ تشرين الأول ١٩٤٥، وتذكر تأبين عبد القادر العظم. وتحيل إلى سلسلة عن تاريخ الجامعة تعرض دراسة عبد الكريم رافق.'],
  saidItuniAwqaf:['أوقاف دمشق، مادة الإيتوني في موسوعة الأسر الدمشقية','https://awqaf-damas.com/PrintArticle.php?id=1764','تسمّي فرع رضا سعيد وابنه وفيق وتورد رواية عن قدوم الأجداد من بيروت. إذا تعذرت صفحة الأوقاف فالنص موازٍ للمادة المنشورة في دليل رابطة آل البيت.'],
  saidItuniFamilyDirectory:['رابطة آل البيت، إعادة نشر مادة الإيتوني في دمشق','https://rabettah.net/family/family.php?id=7377','تجمع أسماء الفرع وأخبارًا من مادة الصواف. مادتها عن أصل الأسرة ليست شاهدًا مستقلًا عن نقل الأوقاف.'],
  ridaSaidFatherAlwatan:['الوطن السورية، مراحل سيرة رضا سعيد وتعليمه','https://alwatan.sy/%D8%A8%D9%8A%D9%86-%D8%A7%D9%84%D8%B9%D9%84%D9%85-%D9%88%D8%A7%D9%84%D9%85%D9%88%D8%A7%D9%82%D8%B9-%D8%A7%D9%84%D8%B3%D9%8A%D8%A7%D8%B3%D9%8A%D8%A9-%D9%83%D8%A7%D9%86-%D8%A7%D9%84%D8%B9%D9%84%D9%85/','عرض لسيرة منشورة يذكر أن والد رضا هو محمد سعيد، ويؤرخ مرحلة الدراسة بإسطنبول.'],
  saidFoundationWaficFather:['مؤسسة سعيد، نص وفيق سعيد عن والده رضا وإرث الجامعة','https://saidfoundation.org/about-mr-wafic-said/','صفحة المؤسسة تتضمن شهادة وفيق بصيغة المتكلم عن والده ومسار دعمه للتعليم.'],
  saidFoundation1982History:['مؤسسة سعيد، سياق التأسيس وسنته','https://saidfoundation.org/about-history/','التأريخ المنشور من المؤسسة للسنة ١٩٨٢ وبدء برنامج المنح في ١٩٨٤.']
};

export const priorityFamilyPlaces=[
  {id:shiblBasraTrade,title:'عنيزة والزبير والبصرة في شواهد الشبل والشبيلي',aliases:['عنيزة','الزبير','البصرة','خان الشبيلي','Unayzah','Basrah','Al Zubayr'],
    description:'يسمّي حساب سنة ١٣١٣ هـ حمد الحمّاد الشبل في عنيزة، وتنقل حاشيته عن العبودي انتقاله إلى الزبير. وتعيّن الشواهد البصرة موضع تجارة سليمان الشبيلي وأعمال حمد بالنيابة.',
    refs:['shiblHamadTradePrinted138','shubayliNasirKuwaitTrade73','shiblHamadDhukayr391']},
  {id:shiblExileRoute,title:'من البصرة إلى قونية في أخبار حمد الحمّاد الشبل',aliases:['البصرة','بغداد','الآستانة','إسطنبول','قونية','Konia','Konya'],
    description:'يذكر البسام خروج حمد من البصرة إلى الآستانة عن طريق بغداد في ذي القعدة ١٣٢٢ هـ. ويذكر الذكير إرساله إلى قونية، ويضع تقرير نوكس وكيل بيت الشبيلي فيها في رواية مبارك الصباح سنة ١٩٠٦.',
    refs:['shiblHamadBassam1322','shiblHamadIbnIsa158','shiblHamadDhukayr391','shiblKnox380Konya1906']},
  {id:assafiBaghdadZubayr,title:'بغداد والزبير في شهادة آل العسافي',aliases:['بغداد','الزبير','آل العسافي','دلول الشماس','شاهة العسافي'],
    description:'ينقل الغملاس عن محمد العسافي زواج حمد ودلول في الزبير وانتقال دلول إلى بغداد، ومولد شاهة فيها. ويذكر عودة بيت العسافي من بغداد إلى الزبير سنة ١٣٢٧ هـ.',
    refs:['shubayliGhumlasAssafiParents192','shubayliGhumlasShahaMarriage193']},
  {id:qalamounMuadamiyya,title:'معضمية القلمون في رواية انتقال بيت العرعوري',aliases:['معضمية القلمون','معضمية جيرود','القطيفة','Madamiyet Elqalmoun'],
    description:'تذكر فاطمة لكود معضمية جيرود نقطة خروج عقيل العرعوري وبعض أقاربه إلى حي الميدان بدمشق. وتطابقها المصادر الجغرافية بمعضمية القلمون في منطقة القطيفة. تبقى سنة الانتقال قيد التحقق.',
    refs:['lakudFatimaAraruriTestimony279','qalamounMuadamiyyaJayrud','qalamounMuadamiyyaOcha']},
  {id:haqlaCemetery,title:'مقبرة الحقلة في حي الميدان',aliases:['الحقلة','مقبرة الحقلة','مدفن عبد المجيد لكود'],
    description:'يسمّي محمد منير لكود الحقلة موضعًا لدفن عبد المجيد بن مفضي في الميدان. وتعيّن الخريطة المعاصرة المقبرة قرب مسجد عنابة. يبقى موضع القبر داخلها قيد التحقق.',
    refs:['lakudAbdAlMajidSubhiya47','haqlaCemeteryMap','bawwabaCemeteryMidanGuide']},
  {id:wajihHouse,title:'دار وجيه بك الأيوبي في ألبوم رحلة ١٩٢٩',aliases:['دار وجيه الأيوبي','حديقة وجيه بك الأيوبي','بيت الأيوبي أوبنهايم','Wedjih Bey el Ejoubi'],
    description:'تعيّن بطاقة الصورة دمشق موضعًا لدار وجيه بك، وتصفه بين اثنين من أولاده في حديقتها. وتظهر أسرة الأيوبي مع أعضاء البعثة في الصفحة السابقة من الألبوم. يبقى تعيين عنوان الدار وحيّها قيد التحقق.',
    refs:['wajihAyyubiOppenheimPhoto140','wajihAyyubiOppenheimPhoto139','wajihAyyubiFamilyGardenPhoto']},
  {id:umaymaBeirut,title:'بيروت والمتن في وثائق أميمة بنت سنية الأيوبي',aliases:['بيروت','المتن','بيت مري','جامع الخاشقجي','أميمة الأيوبي في لبنان'],
    description:'يسمّي النعي جامع الخاشقجي في بيروت للصلاة على أميمة، وتحدد أمانة السجل العقاري في المتن معاملة باسمها في بيت مري. يشير الموضعان إلى سياق الوثيقتين.',
    refs:['umaymaWajihAyyubiFamilyNotice2015','umaymaAyyubiMetnRegistry2016']},
  {id:nadiaBeirutArt,title:'بيروت في مسار ناديا نصوح الأيوبي الفني',aliases:['بيروت','حرفيو لبنان والشرق','الجامعة الأميركية في بيروت','Artisans du Liban et d’Orient'],
    description:'تذكر دومينيك إدّه إدارة ناديا الأيوبي لمعرض حرفيي لبنان والشرق في بيروت. ووثّقت الجامعة الأميركية في بيروت عرض لوحة لناديا وأعمال من رسومات ابنها مصطفى خالدي.',
    refs:['ayyubiNadiaNasuhDominiqueEdde2016','ayyubiNadiaKhalidyAubExhibitionCatalogue']},
  {id:quwaydarMuhammas,title:'زقاق المحمّص في الميدان ودار قويدر بن علي',aliases:['زقاق المحمص','دار قويدر سكرية','آل قويدر في الميدان'],
    description:'يضع الصوّاف دار قويدر بن علي في زقاق المحمّص ويصفها بمنتدى للعلماء والوجهاء. وتعيّن قائمة الرحلة الميدان محلة قويدر. يبقى موضع الدار الدقيق في الزقاق قيد التحقق.',
    refs:['quwaydarSawwafMuhammas230','quwaydarYasinMedina225']},
  {id:'qusur-mosque-tijara-damascus',title:'مسجد القصور في حي التجارة',aliases:['جامع القصور','مسجد القصور دمشق','حي التجارة'],
    description:'تذكر رسالة الطوالبة أن عبد القادر بن حسن قويدر تولّى المسجد قبل انتقاله إلى عمّان. ويضع خبر أنشطة أوقاف دمشق المسجد في حي التجارة.',
    refs:['quwaydarTawalbeh115','quwaydarQusurMosque']},
  ...wattarPlaces,
  ...hallaqPlaces,
  ...daoudiJerusalemPlaces,
  {id:bawwabaCemetery,title:'مقبرة بوابة الله في الميدان',aliases:['مقبرة البوابة','مقبرة بوابة الميدان','مدفن محمد علي ذو الغنى','مدفن محمد سليم اللبني'],
    description:'تسمي ترجمتا محمد علي ذو الغنى والمقرئ محمد سليم اللبني مقبرة البوابة موضعًا للدفن. تُظهر الخرائط الحديثة قسمين من المقبرة قرب ساحة البوابة وإطفاء الميدان. يحتاج تعيين موضع كل قبر إلى شاهد ميداني أو سجل دفن.',
    refs:['dhulGhinaAliFamilyBio','labaniBarmawiRecitersBiography','bawwabaCemeteryMidanGuide','bawwabaCemeteryNorthMap','bawwabaCemeterySouthMap']},
  {id:'ata-ayyubi-palace-afif',title:'قصر عطا الأيوبي في العفيف',aliases:['قصر عطا الأيوبي','دار عطا الأيوبي','قصر الأيوبي في منطقة نوري باشا','العفيف'],description:'يضع التقرير القصر في جوار قصر نوري باشا بمنطقة العفيف، ويؤرخ بناءه سنة ١٩٢٨ وينسب تصميمه إلى فرناندو دي أراندا. يدل الجوار على المنطقة العامة للقصر، ويبقى تعيين العقار بحاجة إلى مخطط أو سجل بناء.',refs:['ayyubiAfifPalace','ayyubiSyrmhAtaPersonalNames']},
  {id:ayyubiSharqSquare,title:'ساحة الاتحاد في ترويسة جريدة الشرق',aliases:['ساحة الاتحاد دمشق','مطبعة الشرق','إدارة جريدة الشرق','خليل الأيوبي'],description:'تسمّي ترويسة ٢٤ كانون الأول ١٩١٦ ساحة الاتحاد في دمشق عنوانًا لإدارة الشرق ومطبعتها. يبقى تعيين موقع الساحة التاريخي وحدود العقار قيد التحقق.',refs:['ayyubiKhalilSharqMasthead20']},
  {id:khankiyya,title:'مكتب الخانكية في الجزماتية',aliases:['مكتب الخانكية','كتّاب الخانكية','جامع التينبية','سليم اللبني','محمد الخليل الإبراهيم'],description:'يضع محمد الطيب الإبراهيم مكتب الخانكية في الجزماتية بجوار جامع التينبية، ويذكر أن أباه محمد الخليل تسلّمه من المقرئ سليم اللبني. يحدد دليل الأوقاف موقع الجامع، وتبقى قطعة المكتب غير معيّنة.',refs:['labaniIbrahimAutobiographyKhankiyya','labaniTinabiyyaAwqafDirectory']},
  {id:'wiqayat-al-abnaa-midan',title:'مدرسة وقاية الأبناء في الميدان',aliases:['وقاية الأبناء','مدرسة الغرّاء في الميدان','مدرسة وقاية الأبناء قرب الجزماتية'],description:'تضع مادة ذو الغنى المدرسة في الميدان الوسطاني قرب الجزماتية، وتذكر مساندة محمد عيد بن سعيد لطلابها. ويعيّن بيان الجمعية الغرّاء المدرسة ضمن مؤسساتها التاريخية في الحي.',refs:['sawwafMuhammadEidDhulGhina124','gharraaWiqayatSchoolStatement','habannakaWiqayatSchoolBiography']},
  {id:'al-harra-dhul-ghina-lakud',title:'الحارّة في حوران وصلات ذو الغنى ولكود',aliases:['الحارة','الحارّة','الحارة في درعا','Al-Hara','Harra'],description:'بلدة في شمال غربي درعا. يدرجها ملف لكود موضعًا لآل ذو الغنى في معجم المصاهرات، ويفهرس صلاتهم بفروع فندي وفرحان والسعيد. ويحيل الصوّاف إليها في مادته عن ذو الغنى.',refs:['harraDaraaTownMap','sawwafDhulGhinaBranches116','lakudQashamWordSecondEdition','lakudAishaMuhammadFahmi75','lakudMaryamMuhammadHilal136']},
  {id:'housh-al-burj-dhul-ghina-midan',title:'حوش البرج في الميدان',aliases:['حوش البرج','بايكة محمود ذو الغنى'],description:'يضع الصوّاف في ص ١١٦–١١٧ مركز تجارة الحبوب لمحمود بن محمد ذو الغنى في حوش البرج بالميدان. وتذكر حاشيته انتقال الملك إلى آل الهايني في مطلع الأربعينيات. تعيّن البطاقة الحي والموضع كما وردا في النص.',refs:['sawwafDhulGhinaBranches116','sawwafDhulGhinaBranches117']},
  {id:rabiaMidan,title:'رقاق العصا في مصطبة سعد الدين بالميدان',aliases:['رقاق العصا','مصطبة سعد الدين','الميدان','مولد عبد الله ذو الغنى'],
    description:'يضع أيمن ذو الغنى مولد عبد الله في رقاق العصا في محلة مصطبة سعد الدين، ويعزو تاريخ الولادة إلى تدوين أبيه. تعيّن البطاقة المحلة بحسب الرواية.',
    refs:['dhulGhinaAbdallahPaternalLinePdf2','midanMastabaSaadArchive']},
  {id:'latakia-mamish-ituni-family-origin',title:'اللاذقية في سيرة خيرية ماميش',aliases:['اللاذقية','Latakia','خيرية ماميش'],description:'تنسب عروض سيرة رضا سعيد زوجته خيرية ماميش إلى اللاذقية. وتشمل شواهد المدينة صورتَي وليمة ١٩٢٦ وجنازة باسم خليل ماميش، وسجلّ الطبيب ضياء وصورة دار الأزهري بحي القلعة من إصدار شفيق ماميش وجميل عقيلي.',refs:['saidQabbaniWatanNotice','mamishLatakiaAlbumJune1926','mamishKhalilFuneral1936','diyaMamishMidEastMed','shafiqMamishAzhariHouse1922']}
];

export const priorityFamilyGroups=[
  araqsoosiFamilyGroup,
  wattarFamilyGroup,
  hallaqFamilyGroup,
  ['آل ذو الغنى والأسر المرتبطة بهم',[zul,aliDhulGhina,hasiba,hudaQuwaydar,quwaydarMidan,quwaydarAdibHouse,quwaydarAliHouse,quwaydarArbin,mahmudBranches,azzoBashir,anisKhalid,harraMarriage,'fandi-lakud-and-said-harra-family','fahmi-and-hamdan-dhul-ghina-harra',harraLater,lakudSubhiya,lakudQashshat,lakudBaytar,'muhammad-eid-dhul-ghina-wiqayat-al-abnaa',badi,rabia,fakahani,bahija,baytar,bahaBaytar,'asem-muhammad-bahja-al-baytar',asemFamily,hamawi,'muhammad-asad-and-abu-maruf-dhul-ghina-midan','amina-dhul-ghina-midan-and-zahira',muhammadSulayman,adnanDhulGhina,labani,farra,textile,maqsousa,abuWalidHouseholds,umarKhalil,khalilTranslator,shibl,'majed-al-shibl-siblings-midan-riyadh',shiblHammadBranch,shiblHamad,shubayliSulayman,shahaAssafi,'samar-shibl-and-jawharji-family','ahmad-dhul-ghina-and-nadia-daoudi','nizar-yasin-al-daoudi-damascus','yasin-shakib-said-al-daoudi-damascus',ayman,ahmadAyman,'safwan-adnan-al-daoudi-qanawat','adib-hashim-daoudi-damascus-diplomacy','marwa-daoudi-amal-khartabil-family','wadia-qaddura-adib-khartabil-and-daoudi','riad-rashad-daoudi-damascus',...Object.values(daoudiJerusalemFamilies)]],
  ['فرع سعيد الإيتوني والأسر المرتبطة به',[said,saidFather,'khadija-al-muradi-mother-of-rida-said',mamish,'khalil-mamish-latakia-photos',diyaMamish,mamishAzhari,jamilMamish,shafiqMamish,'misbah-mamish-latakia-pharmacy','muhammad-khayrat-mamish-latakia-scouts',adnan,'rida-adnan-said-ophthalmology',marcel,'rafiq-rida-said-ituni',aliya,'wafic-rida-said-education-damascus-oxford','rosemary-thompson-said','karim-rida-wafic-said','khaled-wafic-said-foundation',rasha,'naamat-ata-al-ayyubi-and-rafiq-said','atta-al-ayyubi-damascus-statesman',ayyubiEarlyHouse,ayyubiKhalilSharq,ayyubiSaidHistorian,'ata-ayyubi-children-and-said-affinity',ayyubiDoumaHouse,'saniya-al-ayyubi-damascus-womens-union',umaymaAyyubi,umaymaBarbir,wajihDamascus,'muhammad-ali-atta-ayyubi-damascus','khalid-atta-ayyubi-damascus-commerce','hafza-amina-ayyubi-and-kazim-jazairi','kazim-al-jazairi-damascus-state-secretariat','muhammad-said-ali-al-hasani-jazairi','munira-bint-said-al-hasani-jazairi','thurayya-and-nasuh-al-ayyubi-damascus',nadiaNasuhAyyubi,'omar-rafiq-said-ahram-notice',saidAunts,'aziza-mehri-fouda-omar-rafiq-said','qadriya-hussein-fouda-and-hassan-fouda',foudaParliament,foudaSayyidZahid,foudaDawudManzilawi]],
  ['ملفات من الأسر المعروفة في دمشق',['al-azm',quwatli,dalati,abid,bayhum,'jamil-salma-mardam-bey-family-papers','amin-and-alaa-ibn-abidin','bakdash-hamidiyya-parlour']]
];

export const priorityFamilyRelations=[
  [marcel,olivierPharmacist,'مسار تحقيق مفتوح في هوية أوجيني لدى مقابلة رواية بوبس بقيود أسرة صيدلي باريس.',['bobesRidaAcademyLecture','olivierDuclairBirth1873','olivierPerineauMarriage1901']],
  [umaymaAyyubi,umaymaBarbir,'يصرّح نعي الأسرة بأمومة أميمة لرجا وميّا رشاد بربير. وتكرر وثيقتا تأسيس جمعيتين في بيروت اسم ميّا الكامل.',['umaymaWajihAyyubiFamilyNotice2015','barbirMayaRawafed2008','barbirMayaTakreem2018']],
  [ayman,ahmadAyman,'يسمّي أيمن ابنه أحمد في خبره عن مجلس الصبّاغ، ويوافقه أحمد الجدع في رسالة إلى الأب.',['ahmadAymanSabbaghGathering2011','ahmadAymanJadaaLetter']],
  [ahmadAyman,shibl,'يصف المصوّر أحمد بأنه حفيد خال ماجد، ويعيّن الخال في بطاقة صورة أخرى بالمربّي أحمد ذو الغنى.',['ahmadAymanMajidPortrait2010','ahmadMajidFamilyPortrait2013']],
  [badi,hudaQuwaydar,'تسمية هدى قويدر زوجةً لنصوح شقيق عبد الله في النعي العائلي.',['dhulGhinaAbdallahFamilyObituary2022']],
  [aliDhulGhina,quwaydarAdibHouse,'تجمع القائمة محمد علي زلغنه بأديب وحسن قويدر، ويصرح الصوّاف بأن حسنًا ابن أديب.',['dhulGhinaAliMidanDelegation1934','quwaydarSawwafHasan228']],
  [aliDhulGhina,quwaydarAliHouse,'تجمع قائمة الوفد محمد علي زلغنه وقويدر قويدر سكرية، وتعيّن ترجمة الصوّاف قويدر بن علي مشاركًا فيه.',['dhulGhinaAliMidanDelegation1934','quwaydarSawwafAli229']],
  [quwaydarMidan,quwaydarAdibHouse,'تقابل البطاقتان اسم حسن والد عبد القادر في الرسالة الجامعية باسم حسن بن ديب المسمى في أخبار الوفد. تبقى المطابقة مفتوحة.',['quwaydarTawalbeh115','quwaydarSawwafHasan228']],
  [quwaydarAdibHouse,quwaydarAliHouse,'تذكر الموسوعة مشاركة البيتين في الوفد وتصف عثمان بن قويدر بن علي وديبًا بابني عم. يحتاج ضبط الدرجة إلى قيد يجمع السلسلتين.',['quwaydarSawwafHasan228','quwaydarSawwafAli229','quwaydarSawwafMuhammas230']],
  [said,saidFather,'تسمّي ترجمتا بوبس وقباني محمد سعيد والدًا لرضا، وتبقى مطابقته بقيود الضباط قيد التحقق.',['saidQabbaniFamilyReview','bobesRidaAcademyLecture','muhammadSaidAleppoSalname32']],
  ['khalil-ali-muradi-sulk-durar','umm-al-khayr-khadija-minini-ahmad-said-muradi','يصرّح محمد خليل بالأخوّة لأحمد السعيد، ويسمّي خديجة زوجة أبيه وأمّ أخيه.',['muradiSulkAhmadBirth','muradiSulkMininiMarriage']],
  ['asem-muhammad-bahja-al-baytar',asemFamily,'تشهد كلمة ندى ومراسلات محمد بهجة المنقولة لصلات بيت عاصم.',['asemBaytarNadaFamilySpeech','asemBaytarShawishLetterAndSiblings']],
  [badi,asemFamily,'محمد بديع ابن بهيجة، شقيقة محمد بهجة والد عاصم، بحسب الشاهد العائلي والسيرة الذاتية.',['abdallahDhulGhinaFamilyBiography','asemBaytarOwnAccount']],
  ['ahmad-dhul-ghina-and-nadia-daoudi','asem-muhammad-bahja-al-baytar','يسمّي عاصم أحمد ذو الغنى زميله في الصف في ثانوية جودة الهاشمي.',['asemBaytarAhmadSchoolMemoir']],
  ['saniya-al-ayyubi-damascus-womens-union',umaymaAyyubi,'يصرّح نعي أميمة بأن سنية عطا بك الأيوبي والدتها.',['umaymaWajihAyyubiFamilyNotice2015']],
  [umaymaAyyubi,'omar-rafiq-said-ahram-notice','أميمة وعمر ابنا الأختين سنية ونعمت بحسب نعيَي الأسرتين.',['umaymaWajihAyyubiFamilyNotice2015','saidFamilyAhramNotice2022']],
  [umaymaAyyubi,wajihDamascus,'ترد صيغة محمد وجيه في اسم أميمة، وتعيّن الصورة وجيه بك في دمشق. تبقى مطابقة الرجلين قيد التحقق.',['umaymaAyyubiMetnRegistry2016','wajihAyyubiOppenheimPhoto140']],
  ...araqsoosiFamilyRelations,
  ...wattarFamilyRelations,
  ...hallaqFamilyRelations,
  ...daoudiJerusalemRelations,
  [mamishAzhari,diyaMamish,'تسمية الطبيب ضياء ماميش في شرح صورتين من اللاذقية وفي الفهرس الطبي.', ['mamishLatakiaAlbumJune1926','mamishDiyaLatakiaPhoto1955','diyaMamishMidEastMed']],
  [mamishAzhari,jamilMamish,'يظهر اسم عبد القادر ماميش في قائمة صورة اللاذقية وفي سلسلة جميل. وتبقى المطابقة قيد التحقيق.',['mamishLatakiaAlbumJune1926','jamilMamishJundiBiography']],
  [mamishAzhari,shafiqMamish,'اسم شفيق في شرح صورة دار محمد مواهب الأزهري، مع بقاء نسبه وصلته بأصحاب الصور الأخرى قيد التحقق.',['shafiqMamishAzhariHouse1922','mamishLatakiaAlbumJune1926']],
  [diyaMamish,'khalil-mamish-latakia-photos','اجتماع الاسمين في صورة ١٩٢٦ مع بقاء وجه القرابة قيد التحقق.', ['mamishLatakiaAlbumJune1926']],
  [baytar,bahaBaytar,'يصرح محمد بهجة باسم أبيه محمد بهاء الدين في ترجمته الذاتية.',['bahjaBaytarOwnLine','bahaBaytarHilyaNephew']],
  [bahija,bahaBaytar,'تسمّي ترجمة عبد الله بهيجة بنت محمد بهاء الدين، وتعينها شقيقة لمحمد بهجة.',['abdallahDhulGhinaFamilyBiography','bahjaBaytarOwnLine']],
  [aliya,'omar-rafiq-said-ahram-notice','يصف نعي الأسرة عمر بأنه شقيق علياء رفيق سعيد.',['saidFamilyAhramNotice2022']],
  [zul,aliDhulGhina,'ترد صيغة زلغنه في قائمة وفد الميدان، ويسمّي الحفيد محمد علي بن حسن في الترجمة وتعقيب دفتر الحسابات.',['dhulGhinaAliMidanDelegation1934','dhulGhinaAliLedger1941','dhulGhinaAliFamilyBio']],
  [aliDhulGhina,hamawi,'يعيّن الحفيد فاطمة الحموي زوجةً لمحمد علي بن حسن وأمًّا لأولاده الخمسة.',['dhulGhinaAliFamilyBio']],
  [aliDhulGhina,hasiba,'يعيّن الحفيد حسيبة بنت أحمد قشّاط أمًّا لمحمد علي بن حسن.',['dhulGhinaAliFamilyBio']],
  [hasiba,lakudQashshat,'تسمّي إحدى الروايتين حسيبة بنت أحمد والثانية سحر بنت عبدو بن محمد. تبقى صلة فرعَي قشّاط قيد التحقق.',['dhulGhinaAliFamilyBio','lakudKamalKumaylQashshatBaytar50']],
  [aliDhulGhina,farra,'يذكر حفيد محمد علي أنه عهد إلى محمد الفرّا بالشهادة والنظر على وصيّته.',['dhulGhinaAliFamilyBio']],
  [labani,farra,'تذكر ترجمة محمد سليم اللبني تلمذة محمد الفرّا عليه ومصاهرته له.',['labaniMidanReciterFamilyBiography','labaniBarmawiRecitersBiography']],
  ['amina-dhul-ghina-midan-and-zahira',muhammadSulayman,'يسمي أيمن عمّته أمينة زوجةً لمحمد بن سليمان في ترجمته له.',['dhulGhinaSulaymanBio']],
  [muhammadSulayman,adnanDhulGhina,'تورد الروايتان العائليتان كنيتَي أبي عدنان وأم عدنان. وتبقى مطابقة الاسم بعدنان المذكور في قيد قدسيا مفتوحة.',['dhulGhinaSulaymanBio','dhulGhinaAliFamilyBio','dhulGhinaYasinAdnanQudsayaCourt2025']],
  ['amina-dhul-ghina-midan-and-zahira',adnanDhulGhina,'أمينة مكنّاة بأم عدنان في ترجمة أبيها. تبقى الأمومة الفعلية بحاجة إلى وثيقة صريحة.',['dhulGhinaAliFamilyBio','dhulGhinaSulaymanBio']],
  [rabia,muhammadSulayman,'تذكر ترجمة عبد الله أن ربيعة ومحمدًا أخوان من جهة والدهما سليمان.',['dhulGhinaRabiaMaternalLinePdf11','dhulGhinaSulaymanBio']],
  [hamawi,'muhammad-asad-and-abu-maruf-dhul-ghina-midan','تسمّي ترجمة محمد علي ابنيه من فاطمة الحموي، ويظهر أسعد بن محمد علي في تعليق صورة الميدان.',['dhulGhinaAliFamilyBio','sawwafDhulGhinaMidanPhoto108']],
  [aliDhulGhina,ayman,'يسمّي أيمن جدّه محمد علي في التعقيب الموقّع على ورقة الحسابات.',['dhulGhinaAliLedger1941']],
  [badi,rabia,'تسمّي ترجمة عبد الله ربيعة بنت سليمان أمًّا له وتعين نسبه في الجهتين.',['dhulGhinaRabiaMaternalLinePdf11','dhulGhinaAbdallahPaternalLinePdf2']],
  [rabia,mahmudBranches,'يقابل الملف ذكر محمود بن طالب في الترجمة مع محمود بن محمد عند الصوّاف.',['dhulGhinaRabiaMaternalLinePdf11','sawwafDhulGhinaBranches116']],
  [badi,fakahani,'يسمّي النعي والدة عبد الله وزوجته، وتؤرخ الترجمة مصاهرته لآل الفاكهاني مطلع ٢٠٠٤.',['dhulGhinaRabiaMaternalLinePdf11','dhulGhinaAbdallahFamilyObituary2022']],
  [badi,ayman,'يخاطب عبد الله في إهدائه المكتوب بخطّه أيمن أحمد بصفة ابن عمّه.',['dhulGhinaAbdallahAymanDedication2022','dhulGhinaAbdallahPaternalLinePdf2']],
  [shibl,'majed-al-shibl-siblings-midan-riyadh','تتوافق قائمة إخوة ماجد وأخواته في شهادة الشبيلي وحاشية الصوّاف.',['shiblShubayliFamily2015','sawwafDhulGhinaFamilyScan']],
  ['majed-al-shibl-siblings-midan-riyadh',shiblHammadBranch,'ترجّح مقابلة حاشية الصوّاف بإفادة عبد الله بن يوسف الشبل تعيين زوجَي ماجدة وشكران بالأخوين عبد الرحمن وإبراهيم من آل حمّاد.',['sawwafDhulGhinaFamilyScan','shiblAlTayyibTribalEncyclopedia','shiblShubayliFamily2015']],
  [shiblHammadBranch,shiblHamad,'تسمّي شهادة عبد الرحمن الشبيلي إبراهيم وعبد الله ابني حمد الحمّاد، وتذكرهما رواية العبودي مع عبد الرحمن.',['shiblHamadSonsShubayli2016','shiblHamadTradePrinted138']],
  [shiblHamad,shubayliSulayman,'يعيّن المجموع سليمان الشبيلي في خبر عمل حمد لديه، ويصف الذكير حمدًا بالقائم بأعمال الشبيلي بالنيابة.',['shiblHamadIbnIsa158','shiblHamadDhukayr391']],
  [shubayliSulayman,shahaAssafi,'يسمّي الغملاس زوج شاهة محمد بن سليمان الشبيلي. وترجّح مقارنة الأسماء والزمن أنه من بيت سليمان بن ناصر.',['shubayliGhumlasShahaMarriage193','shubayliManarPardon306','shubayliNasirKuwaitTrade73']],
  [shibl,'samar-shibl-and-jawharji-family','يصرّح ماجد الشبل باسم ابنته سمر، ويعيّن الشبيلي أبناءها من الجوهرجي.',['shiblOkazDaughterAndGrandson','shiblShubayliFamily2015']],
  [mamishAzhari,'misbah-mamish-latakia-pharmacy','تسمّي صور محفوظات اللاذقية مصباحًا، ويعيّنه الفهرس في سجلات الصيدلة.',['mamishLatakiaAlbumJune1926','misbahMamishMidEastMed']],
  [mamishAzhari,'muhammad-khayrat-mamish-latakia-scouts','تتصل شهادة خيرات المنشورة بصورة للكشاف وتاريخ المفوضية في اللاذقية.',['khayratMamishResignation1950','khayratMamishScoutsPhoto1950']],
  [harraMarriage,'fandi-lakud-and-said-harra-family','يقابل الكتاب خبرَي مريم وعصرية في مدخلي فندي والسعيد من لكود.',['lakudAsriyaMahmudHarra','lakudMaryamMuhammadHilal136','lakudAsiriyaMarriageHarra']],
  [harraMarriage,'fahmi-and-hamdan-dhul-ghina-harra','يذكر كتاب لكود بيوت فهمي وحمدان ذو الغنى في أخبار المصاهرات بالحارّة.',['lakudAishaMuhammadFahmi75','lakudAnaNasirFahmi76','lakudFandiyaHamdan98']],
  [harraLater,'fahmi-and-hamdan-dhul-ghina-harra','تجمع الصفحات مصاهرات بيت ناصر لكود وبيوت ذو الغنى في الحارّة.',['lakudAminaNawaf76','lakudSamiraYahya98']],
  [harraLater,lakudSubhiya,'يضم كتاب لكود مصاهرات ذو الغنى في الحارّة وروايات بيت عبد المجيد بن مفضي وصلاته بالميدان.',['lakudAminaNawaf76','lakudAbdAlMajidSubhiya47']],
  [lakudSubhiya,lakudBaytar,'تنقل فاطمة بنت عبد المجيد نسب بيت زوجها محمد علي بن عايش، وتصرح بأن أسعد العرعوري جدها من أمها.',['lakudFatimaAraruriTestimony279','lakudBaytarAraruriHouse280']],
  [lakudSubhiya,lakudQashshat,'يصرح خبر أولاد أنور بزواج كمال من سحر بنت عبدو قشّاط.',['lakudKamalKumaylQashshatBaytar50']],
  ['qadriya-hussein-fouda-and-hassan-fouda',foudaParliament,'يصف نعي قدرية عضوية زوجها وأبيها في النواب والشيوخ، وتُراجع مطابقة الاسمين في الجداول النيابية.',['qadriyaFoudaAhramNotice2014','foudaHassanHouse459','foudaHusseinSenate503']],
  ['aziza-mehri-fouda-omar-rafiq-said',foudaParliament,'يعيّن نعي قدرية وبيت سعيد مصاهرة عمر لمهري ابنة حسن السيد فوده.',['qadriyaFoudaAhramNotice2014','saidFamilyAhramNotice2022','foudaHassanHouse459']],
  [foudaParliament,foudaSayyidZahid,'يذكر نعي تميم جدّه السيد بك فوده، ويطابق الاسم واللقب اسم نائب السنبلاوين سنة ١٩٢٤.',['tamimFoudaAhramNotice2016','foudaSayyidHouse95','foudaSayyidMinutes1924']],
  ['qadriya-hussein-fouda-and-hassan-fouda',foudaDawudManzilawi,'يصرّح النعي بأخوّة قدرية لداوود ويذكر مصاهرته لبيت المنزلاوي.',['qadriyaFoudaAhramNotice2014','foudaDawudCourt1983']],
  [textile,abuWalidHouseholds,'تذكر ترجمة أبي الوليد وطبعة الصوّاف زوجته الشامية وزوجته العراقية وذريته في البلدين.',['dhulGhinaTextileFamilyBio','maqsousaSawwafWaqfeyaPage118']],
  [zul,umarKhalil,'يذكر أيمن عمر سعيد بن خليل وابنه سامر في تعليق صورة المهاجرين سنة ٢٠٠٨.',[muhajirinCaption]],
  [umarKhalil,abuWalidHouseholds,'يضم اللقاء أبا الوليد وعمر وابنه سامر في منزل أحد أبناء أبي الوليد. ويظل وجه القرابة قيد البحث.',[muhajirinCaption]],
  [umarKhalil,khalilTranslator,'مقابلة اسم خليل والد عمر في التعليق بخليل سعيد ذو الغنى في المعجم، مع بقاء المطابقة غير محسومة.',[muhajirinCaption,'khalilDhulGhinaAuthorsLexicon']],
  [zul,azzoBashir,'يسمي تعليق صورة الميدان محمد بشير بن عزو ويظهر اسم عزو في مسودة المشجّر.',['sawwafDhulGhinaMidanPhoto108','dhulGhinaTextileTreeSnapshot2013']],
  [zul,anisKhalid,'تسمّي صفوف صورة الميدان أنيس بن خالد، وعبد الوهاب وموفّق ابنَي أنيس.',['sawwafDhulGhinaMidanPhoto108']],
  [azzoBashir,'hanaa-araqsoosi-and-muhammad-dhul-ghina','مقارنة اسم الأب في خبر المصاهرة باسم محمد بشير بن عزو في الصورة.',['araqsoosiSawwafShaghur678','sawwafDhulGhinaMidanPhoto108']],
  [maqsousa,abuWalidHouseholds,'يعين الشاهدان الزوجة الشامية في بيت أبي الوليد ويختلفان في رسم اسم أسرتها.',['dhulGhinaTextileFamilyBio','maqsousaSawwafWaqfeyaPage118']],
  [zul,'muhammad-eid-dhul-ghina-wiqayat-al-abnaa','يذكر الصوّاف بيت محمد عيد في تراجم آل ذو الغنى بالميدان.',['sawwafMuhammadEidDhulGhina124','sawwafDhulGhinaContributor123']],
  [ayman,'safwan-adnan-al-daoudi-qanawat','تنسب حاشية ترجمة صفوان إلى قريبه أيمن، وتبقى درجة القرابة قيد التحقق.',['sawwafDaoudiSafwan14','daoudiSafwanAymanPhoto']],
  ['adib-hashim-daoudi-damascus-diplomacy','marwa-daoudi-amal-khartabil-family','مروة تسمّي أديب الداودي وأمل خرطبيل الداودي والديها في كتابها.',['daoudiMarwaCambridge','daoudiWadiaNotice2007']],
  ['marwa-daoudi-amal-khartabil-family','wadia-qaddura-adib-khartabil-and-daoudi','يسمّي النعي أمل ابنة وديعة، وتصف مروة وديعة بصفتها جدتها.',['daoudiWadiaNotice2007','daoudiMarwaFamilyEssay']],
  ['ahmad-dhul-ghina-and-nadia-daoudi','yasin-shakib-said-al-daoudi-damascus','تعيّن ترجمة أيمن ناديا بنت ياسين وشقيقها نزار.',['sawwafDaoudiFamilyScan','nizarDaoudiDedication1989']],
  ['naamat-ata-al-ayyubi-and-rafiq-said','ata-ayyubi-children-and-said-affinity','يسمّي نعي عمر رفيق سعيد أمه وإخوتها في بيت عطا الأيوبي.',['saidFamilyAhramNotice2022','ataAyyubiMardamFamilyAccount']],
  ['naamat-ata-al-ayyubi-and-rafiq-said',ayyubiDoumaHouse,'يصرح إعلان دوما بأن نعمت ابنة محمد عطا الله الأيوبي، ويوافقه نعي ابنها عمر في اسم الأب.',['ayyubiDoumaCourtNotice255','saidFamilyAhramNotice2022']],
  ['atta-al-ayyubi-damascus-statesman',ayyubiDoumaHouse,'يقابل الملف الرسم المطوّل في الإعلان بالقيد الرسمي المطبوع لرئيس الدولة سنة ١٩٤٣.',['ayyubiDoumaCourtNotice255','ayyubiMuhammadAtaStampDecree1943','ayyubiMuhammadAtaAllahAlRai2019']],
  ['muhammad-ali-atta-ayyubi-damascus',ayyubiDoumaHouse,'ترد صيغة علي محمد عطا الله اسمًا للأب في الإعلان، وتبقى مطابقتها بمحمد علي رئيس الأمن العام بحاجة إلى شاهد يجمع الاسمين والمنصب.',['ayyubiDoumaCourtNotice255','ayyubiSawwafAnsari330']],
  ['khalid-atta-ayyubi-damascus-commerce',ayyubiDoumaHouse,'يعيّن الإعلان الجيل التالي بصيغ ابنة خالد وابن خالد، ويتكرر اسم خالد في ترجمة عطا ونعي آل سعيد.',['ayyubiDoumaCourtNotice255','ayyubiSawwafAnsari330','saidFamilyAhramNotice2022']],
  ['thurayya-and-nasuh-al-ayyubi-damascus',ayyubiDoumaHouse,'يصرّح الإعلان بأبوّة محمد نصوح لنادية وخليل، وتربط شهادة دومينيك إدّه بين ناديا ووالدها محافظ دمشق بثقة عالية.',['ayyubiDoumaCourtNotice255','ayyubiNadiaNasuhDominiqueEdde2016','ayyubiNasuhRetirementDecree1952']],
  ['thurayya-and-nasuh-al-ayyubi-damascus',nadiaNasuhAyyubi,'يؤيد النعي وشهادة معاصرة أن ناديا ابنة نصوح محافظ دمشق، ويذكر خليل صراحةً أنه أخوها.',['ayyubiNadiaNasuhFamilyObituary2016','ayyubiNadiaNasuhDominiqueEdde2016','ayyubiKhalilNadiaSiblingsInterview2013']],
  [ayyubiDoumaHouse,nadiaNasuhAyyubi,'تتطابق تسمية نادية وخليل واسم أبيهما في قيد دوما مع نعي ناديا وشهادة أخيها.',['ayyubiDoumaCourtNotice255','ayyubiNadiaNasuhFamilyObituary2016','ayyubiKhalilNadiaSiblingsInterview2013']],
  ['atta-al-ayyubi-damascus-statesman',ayyubiEarlyHouse,'يذكر الصوّاف محمد علي والد عطا بك، ويميّز نص البيطار عطا الله الجد بعمله في محكمة الباب.',['ayyubiSawwafAnsari328','ayyubiSawwafAnsari329','ayyubiBitarAtaAllah1282']],
  [ayyubiEarlyHouse,ayyubiKhalilSharq,'تسمي ترجمة خليل محمد علي أبًا له، وتثبت الترويسة نشاطه سنة ١٩١٦ قبل مولد محمد علي الأصغر.',['ayyubiSawwafAnsari330','ayyubiKhalilSharqMasthead20']],
  [ayyubiEarlyHouse,ayyubiSaidHistorian,'يضع الزركلي المؤرخ في ذرية محمد علي، ويورد كحّالة صيغة مختلفة لاسم أبيه.',['ayyubiMuhammadSaidZirikli142','ayyubiMuhammadSaidKahala38']],
  ['ata-ayyubi-children-and-said-affinity','muhammad-ali-atta-ayyubi-damascus','تتوافق وظيفة الأمن العام بين صيغتَي محمد علي بن عطا وعلي الأيوبي، وتقارن بطاقة التعيين خبرَ النعي.', ['ayyubiSawwafAnsari330','ayyubiSyrianGeneralSecurityRoster','saidFamilyAhramNotice2022']],
  ['ata-ayyubi-children-and-said-affinity','khalid-atta-ayyubi-damascus-commerce','يذكر الصوّاف خالدًا في أولاد عطا ويعيّنه النعي خالًا لعمر.', ['ayyubiSawwafAnsari330','saidFamilyAhramNotice2022']],
  ['atta-al-ayyubi-damascus-statesman','hafza-amina-ayyubi-and-kazim-jazairi','تذكر ترجمتا عطا صلتين بآل الجزائري، وتبقى هوية زوجة الأمير كاظم قيد البحث.', ['ataAyyubiDohaBiography','ataAyyubiMardamFamilyAccount','ayyubiKazimStateSecretariat1925']],
  ['hafza-amina-ayyubi-and-kazim-jazairi','kazim-al-jazairi-damascus-state-secretariat','نصّا تعيين كاظم يضبطان مساره في الرئاسة. وتبقى رواية زواجه من أمينة بحاجة إلى شاهد مباشر.', ['jazairiKazimDecree34February1925','jazairiKazimDecree197June1925','ataAyyubiMardamFamilyAccount']],
  ['hafza-amina-ayyubi-and-kazim-jazairi','muhammad-said-ali-al-hasani-jazairi','ترجمة عطا تذكر حفظة شقيقة الأمير سعيد. ويتيح الجرد الفرنسي فحص قيد حفصة بنت علي عند الاطلاع على الملف.', ['ataAyyubiDohaBiography','jazairiDescendantsFrenchInventory214QO']],
  ['muhammad-said-ali-al-hasani-jazairi','abd-al-qadir-al-hasani-damascus-family','تتفق شهادة منيرة والأعلام على أن علي بن الأمير عبد القادر والد الأمير محمد سعيد.', ['jazairiMuniraEchorouk2014','jazairiMuhammadSaidZirikli144']],
  ['muhammad-said-ali-al-hasani-jazairi','munira-bint-said-al-hasani-jazairi','منيرة تسمّي الأمير محمد سعيد والدها في المقابلة المنشورة.', ['jazairiMuniraEchorouk2014']],
  ['ata-ayyubi-children-and-said-affinity','thurayya-and-nasuh-al-ayyubi-damascus','يذكر مردم بك خبر الزواج، ويثبت مرسوم سنة ١٩٥٢ اسم نصوح ووظيفته.', ['ataAyyubiMardamFamilyAccount','ayyubiNasuhRetirementDecree1952']],
  [quwatli,dalati,'زواج شكري القوتلي من بهيرة بنت سعيد الدالاتي في مصر، بحسب ترجمتها التي تحيل إلى خبر صحفي من سنة ١٩٢٧.',['bahiraDalatiBiography','saidDalatiMidanBiography','quwatliDalatiBeirutPhoto1966']],
  [abid,bayhum,'زواج نازك العابد من محمد جميل بيهم سنة ١٩٢٩ بحسب الترجمة والدراسة المنشورتين.',['nazikBayhumDamascusBeirut','nazikBayhumAssociationStudy']]
];

const family='العائلات والأعلام';
const article=(id,title,era,summary,places,families,paragraphs)=>({id,title,era,axis:family,summary,places,families,paragraphs,batch:30});

export const priorityFamilyStudies=[
  ...familyFollowupStudies,
  article('rabia-sulayman-and-muhammad-badi-dhul-ghina-midan','ربيعة بنت سليمان ومحمد بديع ذو الغنى في شواهد الميدان','modern','يربط ترجمتَي عبد الله ومحمد بن سليمان لتعيين فرع ربيعة والتمييز بين صلتي الأخوّة والزواج.',[midan,rabiaMidan],[zul,badi,rabia,fakahani],[
    ['تعيّن ترجمة عبد الله ذو الغنى أباه محمد بديع بن عبد الهادي، وأمّه ربيعة بنت سليمان بن حسين. وتضع ولادة الوالدين في الميدان، سنة ١٩١٩ للأب و١٩٢١ للأم بحسب ضبط الكاتب.',['abdallahDhulGhinaFamilyBiography']],
    ['تصرح الترجمة بأن ربيعة ومحمدًا بن سليمان أخوان لأب. وتُسمّي ترجمة محمد زوجته أمينة بنت محمد علي بن حسن. يتيح الاسمان الكاملان تمييز بيت ربيعة ومحمد بديع من بيت أمينة ومحمد بن سليمان.',['abdallahDhulGhinaFamilyBiography','dhulGhinaSulaymanBio']],
    ['تسمي ص ١١ من ترجمة أيمن ربيعة بنت سليمان بن حسين بن محمود بن طالب بن محمد. وتورد ص ٢ محمود بن طالب بن محمد أيضًا في نسب عبد الله من جهة أبيه. وتقابل الطبعة المطبوعة في رواية أخرى اسم محمود بن محمد، وتبقى مطابقة الرجلين قيد البحث.',['dhulGhinaRabiaMaternalLinePdf11','dhulGhinaAbdallahPaternalLinePdf2','sawwafDhulGhinaBranches116']],
    ['تضع الترجمة ولادة عبد الله في رقاق العصا بمحلة مصطبة سعد الدين، وتعزو تاريخها إلى تدوين والده. وتروي زواجه من ناهد بنت محمد الفاكهاني مطلع عام ٢٠٠٤، وتسمّي خليل الميس في خبر العقد. ويصرّح النعي باسم والدته واسم أرملته، بينما تعيّن الإجازة اسم والده.',['dhulGhinaAbdallahPaternalLinePdf2','dhulGhinaRabiaMaternalLinePdf11','dhulGhinaAbdallahFamilyObituary2022','dhulGhinaAbdallahRamadanIjaza1992']]
  ]),
  article('muhammad-badi-dhul-ghina-bahja-al-baytar-maternal-link','محمد بديع ذو الغنى وخاله محمد بهجة البيطار','modern','يفحص صلة الخؤولة ويسند نسب محمد بهجة في بيت البيطار بترجمته الذاتية وكتابة جدّه.',[midan,city],[zul,badi,baytar,bahija,bahaBaytar],[
    ['يسمّي أيمن ذو الغنى محمد بهجة البيطار خالًا لمحمد بديع، ثم يذكر في قسم الأسرة زواج عبد الهادي ذي الغنى من بهيجة بنت محمد بهاء الدين البيطار، شقيقة محمد بهجة. يعيّن الموضعان معًا واسطة الخؤولة في الشهادة العائلية.',['abdallahDhulGhinaFamilyBiography']],
    ['يعيّن سجل مجمع اللغة العربية والموسوعة العربية محمد بهجة باسمه ومساره العلمي. يخبر سجل المجمع أنه تولى الخطابة في جامع القاعة ثم الدقاق، وعمل في مدرسة الميدان الابتدائية منذ ١٩٢١.',['baytarDamascusAcademyCentenary','baytarArabicEncyclopediaFamily']],
    ['في ترجمته الذاتية يسمي محمد بهجة أباه محمد بهاء الدين وجدّه عبد الغني. وفي حلية البشر يصف عبد الرزاق بهاء الدين بأنه ابن أخيه عبد الغني. تثبت هذه المقابلة عمود الأب عند محمد بهجة، وتظل تسمية بهيجة في هذا العمود مستندة إلى الشهادة العائلية.',['bahjaBaytarOwnLine','bahaBaytarHilyaNephew','abdallahDhulGhinaFamilyBiography']]
  ]),
  article('abdallah-dhul-ghina-muhammad-al-labani-affinity','صلة عبد الله ذو الغنى ببيت اللبني في الميدان','modern','يفحص خبر زواج خالة عبد الله من محمد بن سليم اللبني، ويعيّن والده ومكتب الخانكية في الجزماتية.',[midan,khankiyya,tawjih,bawwabaCemetery],[zul,badi,labani,farra],[
    ['يسمي أيمن ذو الغنى محمدًا ابن مقرئ الميدان سليم اللبني، ويعرّفه في ترجمة عبد الله بن محمد بديع بأنه زوج خالته. تبقى تسمية الخالة وتاريخ العقد قيد البحث؛ القدر المروي صراحة هو نوع القرابة واسم الزوج.',['abdallahDhulGhinaFamilyBiography']],
    ['تستعمل ترجمة أخرى بقلم الكاتب نفسه اسم «محمد سليم اللبني» للمقرئ، وتذكر إجازته عن محمد سليم الحلواني وعمله في إقراء أهل الميدان وإصلاح الساعات. لذلك تعيّن البطاقة المقرئ باسمه الكامل، وتسمّي ابنه بصيغة «محمد بن سليم» حين تعرض المصاهرة.',['labaniMidanReciterFamilyBiography','abdallahDhulGhinaFamilyBiography']],
    ['يسمّي البرماوي أحمد اللبني والد المقرئ محمد سليم وأول من علّمه القراءة. وفي سيرة محمد الطيب الإبراهيم، المكتوبة بخطه، خبر تسلّم والده محمد الخليل مكتب الخانكية من سليم اللبني قرب جامع التينبية. وتبقى هوية خالة عبد الله في رواية المصاهرة بحاجة إلى شاهد يسمّيها.',['labaniBarmawiRecitersBiography','labaniIbrahimAutobiographyKhankiyya','labaniTinabiyyaAwqafDirectory','abdallahDhulGhinaFamilyBiography']],
    ['يذكر أحمد السعدي أن صادق حبنكة درس بمكتب أحمد وسليم اللبني قبل ١٩٢٥. وتفصّل ترجمة حسين خطاب ما تلقّاه عند كلّ منهما. ويصرّح البرماوي في ص ٢٨٨ من الطبعة الأولى بأن أحمد والد سليم. وتبقى مطابقة اسم المكتب بمكتب الخانكية قيد البحث.',['labaniSaadiSadikPupil','labaniKhatibZaidBulletin','labaniBarmawiRecitersBiography','labaniIbrahimAutobiographyKhankiyya']],
    ['يذكر أيمن ذو الغنى مصاهرة أخرى للبيت، إذ يصف محمد الفرّا بتلميذ محمد سليم اللبني وصهره. وتذكر سيرة حسن حبنكة الفرّا في طلابه وفي إدارة معهد التوجيه، ويعيّن أحد تلاميذ المعهد اسمه على شهادة سنة ١٩٦٣. بقي وجه مصاهرته للبني قيد البحث.',['labaniMidanReciterFamilyBiography','labaniBarmawiPupils289','farraHabannakaMemoir120','farraNuaimiCertificate1963']]
  ]),
  article('ahmad-dhul-ghina-science-classroom-and-textbooks','أحمد بن محمد علي ذو الغنى من كلية العلوم إلى كتب الفيزياء','modern','يتتبع دراسة أحمد وعمله المدرسي وتأليف الكتب وما تسنده شهادة ابنه.',[midan,city],[zul,ayman,'ahmad-dhul-ghina-and-nadia-daoudi','nizar-yasin-al-daoudi-damascus','yasin-shakib-said-al-daoudi-damascus'],[
    ['تعيّن حاشية مادة الداودي أيمنَ ولدًا لناديا. ويوقّع شقيقها نزار إهداءً إلى أيمن بصفة خاله في ٢٢ شباط ١٩٨٩. وتعيّن صورة عائلية سنة ٢٠١٥ رامي بين أولاد أحمد، ويظهر اسمه الكامل في مجلة رواء.',['sawwafDaoudiFamilyScan','nizarDaoudiDedication1989','dhulGhinaSonsPhoto2015','ramiDhulGhinaRawaaSignature2021']],
    ['يذكر عاصم البيطار في شهادة كتبها بنفسه أنه كان زميل أحمد في الصف بثانوية جودة الهاشمي، ويؤرخ بدايتها إلى ١٩٤٣. ويروي كيف أعاره أحمد كتاب الكيمياء حين تعذّر العثور عليه في المسكية. ويضيف أيمن في الحاشية أن الرجلين تجاورا وكانا زميلين في التدريس.',['asemBaytarAhmadSchoolMemoir']],
    ['يؤرخ أيمن ذو الغنى دخول والده أحمد كلية العلوم في الجامعة السورية سنة ١٩٤٦ وتخرجه فيها سنة ١٩٥٠، ويذكر دراسته الفيزياء والكيمياء والرياضيات. فُهرس الخبر بصفته شهادة الابن المنشورة.',['ahmadDhulGhinaScienceBiography','aymanDhulGhinaLiteraryInterview']],
    ['تسمّي الترجمة ثانوية الميدان المعروفة باسم عبد الرحمن الكواكبي وثانوية جودة الهاشمي ضمن المدارس التي درّس فيها، وتذكر تدريس الكيمياء في كلية الصيدلة. وتروي ترجمة عبد الله بن محمد بديع أنه تلقى الفيزياء والكيمياء على أحمد في ثانوية جودة الهاشمي.',['ahmadDhulGhinaScienceBiography','abdallahDhulGhinaFamilyBiography']],
    ['يورد الكاتب مؤلفات مدرسية لأحمد، منها كتب ألّفها بالاشتراك مع مدرسين آخرين. يُفصل بين تدريس المادة ووضع الكتاب، ويظل ضبط بيانات كل طبعة مهمة فهرسة لصفحة عنوانها.',['ahmadDhulGhinaScienceBiography']],
    ['تسمي ترجمة الابن ناديا الداودي زوجة لأحمد، وتؤرخ الزواج سنة ١٩٦٥. ومن محفوظات الأسرة رسالة يذكر فيها أحمد نجاح ناديا، أرفقت بها قصاصة تحمل اسمها في نتائج البكالوريا بالجزائر سنة ١٩٧٢.',['ahmadDhulGhinaScienceBiography','ahmadDhulGhinaNadiaLetter1972']]
  ]),
  article('marcel-rida-said-children-rafiq-adnan','مارسيل أمّ رفيق وعدنان في سيرة رضا سعيد الإيتوني','modern','يعين الطفلين الواردين في مراجعة السيرة ويقابل اسم عدنان في سجل الطب.',[city,medical],[said,adnan,marcel],[
    ['تذكر مراجعة الأسبوع الأدبي لكتاب صباح قباني أن رضا سعيد تزوج مارسيل وأنجبا رفيقًا وعدنان. تسمي المراجعة الأم والابنين في موضع واحد، ويُعتمد الخبر هنا بوصفه نقلًا عن السيرة المنشورة.',['saidQabbaniFamilyReview']],
    ['يظهر عدنان في قائمة خريجي الطب باسم عدنان بن رضا سعيد الأيتوني. وتدرج مادة الإيتوني في موسوعة الصواف رفيقًا وعدنان بين أبناء رضا. وينسب تقرير سهير الذهبي المنشور في تشرين الأول ٢٠١٠ الابنين إلى زوجته الفرنسية. وقد نُشر التقرير قبل صدور كتاب قباني عام ٢٠١١، ومصدر خبره العائلي غير معيّن.',['saidAdnanMedicalGraduates1939','saidItuniFamilyDirectory','saidDhahabiFamilyReport2010','saidQabbaniWatanNotice']],
    ['يسمّي أحمد بوبس الزوجة الفرنسية مارسيل أولييه، ويصف عودة رضا معها ومع أوجيني إلى إسطنبول سنة ١٩١٢. ويسمّي عدنان في خبر رحلة حلب وإقامته مع أوجيني بفندق بارون بعد وفاة مارسيل. وترتفع الثقة في أمومة مارسيل لرفيق وعدنان إلى متوسطة بجمع مواضع الاسم والقرابة، وتبقى قيود الولادة قيد البحث.',['bobesRidaAcademyLecture','saidQabbaniFamilyReview','saidDhahabiFamilyReport2010']],
    ['عوين موضع الرسم المحتمل Ollier في فهارس زواج الدوائر الرابعة والخامسة والسادسة للفترة ١٩٠٣–١٩١٢. يحمل المجلد V11E 80 للخامسة الرسمين Olier وOllier في الصورة ٦، ويظهر في المجلد V11E 107 للسادسة مدخل Maria Ollier في الصورة ١٥. ويسمّي العقد ٣١٠ المؤرخ في ٢٣ نيسان ١٩١٠ زوج الخيّاطة Maria Ollier بالاسم Jules Raphaël Leroy.',['marcelleParisFourthMarriageTable','marcelleParisFifthMarriageTable','marcelleParisSixthMarriageTable','mariaOllierLeroyMarriageParis1910']],
    ['امتد فحص مواضع Ollier وOlier وOlivier وOllivier وOlive في الفهارس العشرية ١٩٠٣–١٩١٢ إلى الدوائر العشرين. تبيّن المراجع أرقام المجلدات والصور التي روجعت. يتعلق الفحص بمواضع هذه الألقاب في الحرف O، وتظل التهجئات الأخرى أو التسجيل خارج باريس احتمالًا مفتوحًا.',additionalParisMarriageIndexes],
    ['يضع الفهرس عقد Marcelle Léonie Olivier في ٣٠ تموز ١٩٠٩، بين مدخلين من تموز ١٩٠٨ وشباط ١٩٠٩. وقادت مراجعة سجل كانون الثاني إلى العقد ٩٩، الذي يطابق اسمها الكامل ويعيّن Jean Victor Scaglia زوجًا لها في ٣٠ كانون الثاني ١٩٠٩.', ['marcelleParisDistrict13Index','marcelleOlivierJuly1909Register','marcelleOlivierScagliaMarriage1909']],
    ['يضع فهرس الدائرة السادسة عند اسم Marcelle Marie Olive يوم ٣٠ كانون الثاني ١٩٠٩، بينما يضع عند اسم الزوج Jacques Charles Antoine Jean Duret يوم ٢٠ كانون الثاني. ويثبت العقد ٤٥ وهامش عقد ميلادها زواجهما يوم ٢٠ كانون الثاني. ويطابق قيد الوفيات الهامش في وفاتها في لا غارد بفرنسا في ١ آب ١٩٨٦. وتبقى وثيقة زوجة رضا مطلوبة بعد استبعاد هذا المدخل.', ['marcelleParisSixthMarriageTable','marcelleDuretParisSixthMarriageTable','marcelleOliveDuretParisMarriage1909','marcelleOliveBirthParis1887','marcelleOliveDeathInsee1986']],
    ['يضع قباني رضا سعيد وطفليه مع جدّتهما الكبرى في قطار العودة من حلب إلى دمشق، من دون ذكر أسمائهم في المقتطف المتاح. ويصف جيمس رايلي الانتقال السابق من فرنسا إلى إسطنبول مع والدة الزوجة الأرملة، بينما يسمي بوبس أوجيني جدّةً لمارسيل. يفيد تعيين تاريخ كل رحلة وهوية مرافقتها في تضييق البحث في سجلات الأسرة.', ['saidKabbaniAleppoReturnPreview','saidReillyKabbaniReview2022','bobesRidaAcademyLecture']],
    ['في الدائرة الثامنة يحيل مدخل Marie Clémence Ollier في المجلد V11E 158، الصورة ١٥ يمينًا، إلى ١٢ كانون الأول ١٩٠٨. ويسمّي أصل العقد ١٠٩٨ زوجها Jean Baptiste Bionaz ويذكر أن مهنتها الطهو. يتيح العقد فصل هذا المدخل عن خبر زواج رضا.',['marieClemenceOllierBionazMarriageParis1908']],
    ['لا يظهر اسم مارسيل في الموضع الأبجدي للصيغ المحتملة في قائمة متدرّبي الصيدلة بالمستشفيات الباريسية حتى ١٩٠٧. ويضع دليل الأرشيف الوطني ملفات الطلبة وسجلات الامتحان في مجموعة أخرى يمكن الرجوع إليها للتحقق من الاسم والمهنة.',['marcelleParisPharmacyInterns1908','marcelleParisPharmacyArchives']],
    ['يخص مدخل Olivier في صفحة الحرف O من معجم صيادلة باريس أوجين جوزف أوليفييه. وأمكن تعيين محفوظات المسابقة والتعيين في مستشفيات باريس بأرقامها ومددها. تعذّرت معاينة نتائج البحث الاسمي في البوابة، وبقي قيد دراسة مارسيل أو مزاولتها في باريس قيد البحث.',['marcelleParisPharmacyDebarre1925','marcelleParisHospitalNominationArchive']],
    ['تقود إحالتا الميلاد والزواج في المعجم إلى قيد دوكلير وعقد فيلديو لو شاتو. يظهر فيهما أن أوجيني جوليت ماروم أمّ الصيدلي أوجين جوزف أوليفييه. وثّق عقد دوكلير لسنة ١٨٧٠ زواجها من ميدار جوزف أوليفييه. وتظل هوية أوجيني التي يذكرها بوبس وصلتها بالأسرة الفرنسية قيد التحقيق.',['olivierDuclairBirth1873','olivierPerineauMarriage1901','olivierMarommeDuclairMarriage1870','bobesRidaAcademyLecture']],
    ['تتيح أرقام مجلدات القنصلية الفرنسية في القسطنطينية تعيين سجلات الولادة والزواج وإعلاناته عند مراجعة خبر انتقال الأسرة. ويقتصر المتاح من ملفَّي حلب والمصالح الفرنسية في الأرشيف الهولندي على وصفهما في الفهرس.',['marcelleConstantinopleCivilRegisters','marcelleDutchAleppoInventory','marcelleDutchFrenchCivilInventory']],
    ['ترد سنة ١٩١٣ ضمن سنوات نسخ السجل القنصلي الفرنسي لدمشق تحت الرقم 486QO/77/1، وهي سنة ميلاد عدنان في قائمة الخريجين. ويبيّن فهرس نانت أن قنصلية إسبانيا حررت الأحوال المدنية للفرنسيين في دمشق من ١٩١٤ إلى مطلع آذار ١٩٢٢. يحدّد الدليلان مسار البحث ويبقى قيد الولادة نفسه مطلوبًا.',['saidAdnanMedicalGraduates1939','saidDamascusConsularCopies1913','saidDamascusConsularPrimata56EC']],
    ['تعيّن محفوظات نانت مسارًا للبحث عن رسم اسم مارسيل بالفرنسية. يشمل سجل قيد الفرنسيين في دمشق ٦٦ قيدًا سنة ١٩١٤، ويضم ملف القنصلية الإسبانية ٥٢١ قيدًا من آذار ١٩١٨ مع صور تعريفية وبعض المرفقات. ويحصر دليل الحفظ قائمة الأسماء الملحقة في المسجلين من شمال أفريقيا. الإحالتان إلى وصف المجموعتين، وقيد مارسيل بعينه قيد البحث.',['marcelleDamasFrenchRegistration1914','marcelleDamasSpanishProtection1918']]
  ]),
  article('adnan-rida-said-ophthalmology-book-1961','عدنان رضا سعيد وجوزيف قنوح في فهرس أمراض العين سنة ١٩٦١','modern','يصل قيد التخرج بقيد كتاب جامعي ويحدد دور كل اسم في بطاقة النشر.',[medical,city],[said,adnan,'rida-adnan-said-ophthalmology'],[
    ['يثبت المدخل ١١٦ من فهرس مطبوعات جامعة دمشق صدور الجزء الثاني من «الوجيز في أمراض العين» سنة ١٩٦١، ويسمي عدنان رضا سعيد مؤلفًا وجوزيف قنوح بصفة المساعدة.',['adnanSaidEyeBookUniversityCatalogue']],
    ['يسمي سجل الخريجين للعام ١٩٣٨–١٩٣٩ المؤلف بصيغة أطول هي «عدنان بن رضا سعيد الأيتوني». وتذكر مادة الأسرة تدريسه لطب العيون. يجمع الأرشيف بين القيدين تحت الاسم الكامل ويبيّن نوع كل شاهد.',['saidAdnanMedicalGraduates1939','saidItuniFamilyDirectory','adnanSaidEyeBookUniversityCatalogue']],
    ['يسمّي شرح صورة أساتذة الكلية مع خريجي ١٩٥٣–١٩٥٤ عدنان رضا سعيد في الصف الأمامي. تقع الصورة بين تاريخ تخرّجه وصدور كتابه، ويظل تاريخ بدء تدريسه قيد البحث.',['saidAdnanFacultyPhoto1954','saidAdnanMedicalGraduates1939','adnanSaidEyeBookUniversityCatalogue']],
    ['يخص رقم المدخل والسنة هذا الجزء المذكور في الفهرس. ويفيد تعيين جوزيف قنوح في تتبع التعاون على التأليف الطبي داخل الجامعة.',['adnanSaidEyeBookUniversityCatalogue']],
    ['تذكر مادة الإيتوني في الطبعة المصوّرة من موسوعة الأسر الدمشقية رضا بن عدنان طبيبَ عيون. ويظهر رضا عدنان سعيد في محضر مجلس الشعب في ١٨ تشرين الثاني ٢٠٠٩ وزيرًا للصحة. ويسمّي تقرير شام نيوز في ٢٠١٠ عدنان والدًا للوزير.',['sawwafSaidItuniFamilyScan','ridaAdnanSaidParliament2009','saidDhahabiFamilyReport2010']]
  ]),
  article('bahira-dalati-shukri-quwatli-marriage-1927','بهيرة بنت سعيد الدالاتي وشكري القوتلي في خبر زواج ١٩٢٧','modern','يقرأ شاهد المصاهرة ويقارنه بتعيين الأب وتعليق صورة الأسرة.',[midan,'bayt-quwatli',city],[quwatli,dalati],[
    ['تؤرخ ترجمة بهيرة الدالاتي زواجها من شكري القوتلي في أواخر تشرين الثاني ١٩٢٧ بمصر، وتحيل إلى عدد صحيفة اليرموك الصادر في ٢ كانون الأول. يختلف تاريخ الواقعة عن تاريخ الخبر الذي رجعت إليه الترجمة.',['bahiraDalatiBiography']],
    ['تعرّف ترجمة سعيد الدالاتي، بإحالة إلى موسوعة الصواف، بهيرة بأنها ابنته. ويذكر تعليق صورة بيروت سنة ١٩٦٦ بهيرة والقوتلي وعددًا من أبنائهما في لقطة واحدة.',['saidDalatiMidanBiography','quwatliDalatiBeirutPhoto1966','bahiraDalatiBiography']],
    ['تشرح الترجمة أسماء الأبناء، وتصف بطاقة الصورة الأسماء الموجودة داخل إطار اللقطة. تُستعمل الوثيقتان لتعيين أفراد البيت بحسب سياق كل منهما.',['bahiraDalatiBiography','quwatliDalatiBeirutPhoto1966']]
  ]),
  article('bahira-dalati-hospital-visits-june-1945','بهيرة الدالاتي وزيارة جرحى دمشق في حزيران ١٩٤٥','modern','يتتبع حضور بهيرة العام في سجل المشافي والهلال الأحمر النسائي عقب قصف أيار.',[city],[dalati,quwatli],[
    ['يضع الخبر التاريخي زيارة بهيرة الدالاتي للمستشفى الوطني والمستشفى الإنكليزي في مساء ٤ حزيران ١٩٤٥. ويربطها بتفقد جرحى قصف دمشق في أواخر أيار.',['bahiraDalatiJuneHospitals1945']],
    ['تذكر المادة مشاركة بهيرة في اجتماع للهلال الأحمر النسائي يوم الزيارة، وتورد قرار الشروع في جمع التبرعات. يميّز الفهرس بين زيارة المستشفيين وبين اجتماع الجمعية.',['bahiraDalatiJuneHospitals1945']],
    ['تفيد الترجمة الأسرية في تعيين بهيرة بنت سعيد الدالاتي بصفتها صاحبة الزيارة. ويؤرخ الخبر نشاطها العام بمصدره الصحفي كما نقله الناشر.',['bahiraDalatiBiography','bahiraDalatiJuneHospitals1945']]
  ]),
  article('nazik-abid-jamil-bayhum-damascus-beirut','نازك العابد ومحمد جميل بيهم بين دمشق وبيروت','modern','يوثق المصاهرة ويتتبع العمل المدني في المدينتين من التراجم والدراسة التاريخية.',[city],[abid,bayhum],[
    ['تؤرخ مصادر سيرة نازك العابد زواجها من محمد جميل بيهم بعام ١٩٢٩. وتضع الترجمة الصحفية انتقالها للإقامة في بيروت في السنة التالية. لكل تاريخ خبر محدد في مسارها.',['nazikBayhumDamascusBeirut','nazikBayhumAssociationStudy']],
    ['تعرض ترجمة نازك في موسوعة المركز العربي نشاطها قبل الانتقال، ومنه البحث عن مقر للمنتدى النسائي في دمشق بالتعاون مع فاطمة مردم بيك، مع إحالة إلى مجلة العروس. وتذكر الدراسة التاريخية تعاون نازك وبيهم في العمل الأهلي في بيروت.',['nazikAbidArabicaBiography','nazikBayhumAssociationStudy']],
    ['تربط بطاقة نازك بآل العابد من جهة أسرتها، وتربطها بملف بيهم عبر المصاهرة. وتوثّق الصلة بمردم بيك في هذه الواقعة بصفتها تعاونًا في جمعية نسائية.',['nazikAbidArabicaBiography','nazikBayhumDamascusBeirut']]
  ]),


  article('dhul-ghina-midan-grain-trade-and-jazmatiyya','تجارة آل ذو الغنى من حوران إلى الجزماتية في الميدان','modern','يفصل خبر تجارة محمد علي عن مسار تاجر آخر من الأسرة ويعيّن مواضع العمل.',[midan,jazmatiyya],[zul,aliDhulGhina,hudaQuwaydar,quwaydarMidan,quwaydarAdibHouse,quwaydarAliHouse],[
    ['يذكر حفيد محمد علي بن حسن ذو الغنى أنه نشأ في زقاق عبّاس خلف جامع كريم الدين في الميدان الفوقاني، وعمل في الحبوب في بصرى الشام والمسيفرة. وتصف الترجمة انتقال عمله إلى محل في الجزماتية بعد أحداث ١٩٢٥.',['dhulGhinaAliFamilyBio']],
    ['وتذكر ترجمة محمد بن عبد الرحمن أن والده عبد الرحمن بن أحمد كان يتاجر بالحبوب، وتركز نشاطه في خربة غزالة بحوران. يمثّل ورود الأسماء الكاملة في الترجمتين قرينة على أن هذه أخبار تاجرين ومواضع عمل متباينة.',['dhulGhinaAliFamilyBio','dhulGhinaTextileFamilyBio']],
    ['تظهر في ورقة الحسابات أعداد مختصرة، ويتضمن ذيلها بيان أيمن أن الورقة بخط جدّه محمد علي وأن كتابتها في ١٣٦٠ هـ. ويوقّع التعقيب باسمه متبوعًا بأحمد ومحمد علي. تسند الورقة جانبًا من عمل الجد التجاري بحسب تعيين الحفيد.',['dhulGhinaAliLedger1941','dhulGhinaAliFamilyBio']],
    ['تضبط صورة وفد الميدان الصيغة المتداولة محمد علي زلغنه. وفي خبر عبد الله أبو شعر يُذكر اللفظ زلغنة مقرونًا بذو الغنى. شهد الوفد زيارةً إلى بدر الدين الحسني في سياق الخلاف حول الجمعية الغرّاء سنة ١٣٥٣ هـ بحسب الترجمة العائلية.',['dhulGhinaAliMidanDelegation1934','dhulGhinaAbuShaarMidanDelegation','dhulGhinaMidanTijaniyyaTantawi']],
    ['في قائمة الوفد أيضًا أديب قويدر وحسن قويدر وقويدر قويدر سكرية. ويعيّن الصوّاف حسنًا ابنًا لأديب، ويسمّي قويدر بن علي بين المشاركين. وتعيّن وثيقة عائلية لاحقة هدى قويدر زوجةً لنصوح ذو الغنى. ويبقى ضبط فرعها بحاجة إلى قيد يسمّي أباها.', ['dhulGhinaAliMidanDelegation1934','quwaydarSawwafHasan228','quwaydarSawwafAli229','dhulGhinaAbdallahFamilyObituary2022']],
    ['تحفظ خريطة الأرشيف الميدان والجزماتية بوصفهما موضعَي الدراسة. ويظل تعيين المحلات ومراحل العمل في حوران معتمدًا على عين المكان في الرواية إلى أن تظهر وثائق تجارية أو عقارية.',['dhulGhinaAliFamilyBio','dhulGhinaTextileFamilyBio']]
  ]),
  article('fatima-hamawi-dhul-ghina-1942-family-photo','فاطمة الحموي وبيت ذو الغنى في رواية الأسرة وصورة ١٩٤٢','modern','يربط زواجًا مذكورًا باسمي طرفيه بصورة أسرية مؤرخة عبر صاحب المجموعة.',[midan],[zul,hamawi,aliDhulGhina,'muhammad-asad-and-abu-maruf-dhul-ghina-midan'],[
    ['تسمّي ترجمة محمد علي بن حسن ذو الغنى زوجته فاطمة الحموي، وتسمي أبناءهما في سياق سرد صاحب الترجمة لحياة جده. وتذكر أن حسيبة بنت أحمد ذو الغنى، المعروف بقشّاط، هي أم محمد علي.',['dhulGhinaAliFamilyBio']],
    ['يؤرخ ناشر الصورة اللقطة في ٢٥ كانون الثاني ١٩٤٢ في الميدان. وتسمّي الطبعة المطبوعة محمد علي بن حسن في صف الجلوس. تستند صلة فاطمة به إلى ترجمة الحفيد.',['dhulGhinaMidan1942Photo','sawwafDhulGhinaMidanPhoto108','dhulGhinaAliFamilyBio']],
    ['يسمي تعليق الصورة أسعد بن محمد علي في صف الوقوف. وتسمي ترجمة الحفيد محمد أسعد ومحمدًا المكنّى أبا معروف بين أبناء محمد علي وفاطمة الحموي. وتأتي تسمية الأم من الترجمة.',['sawwafDhulGhinaMidanPhoto108','dhulGhinaAliFamilyBio']],
    ['تتعلق بطاقة الحموي بفاطمة المذكورة تحديدًا، ويظل ضبط اسم والدها وتعيين بيتها وأي صلة ببيوت أخرى تحمل الاسم بحاجة إلى شاهد أسري مستقل أو قيد يعيّنها. تفيد الإحالة إلى الصورة في توثيق زمن المشهد ومكانه العام.',['dhulGhinaAliFamilyBio','dhulGhinaMidan1942Photo']]
  ]),
  article('maqsousa-dhul-ghina-midan-textile-marriage','مصاهرة أبي الوليد ذو الغنى بين روايتي مقصوصة والقصقص','modern','يقارن رسم لقب زوجة أبي الوليد ويجمع شواهد الذرية في الشام والعراق وانتقال حرفة التريكو.',[midan,city],[zul,textile,maqsousa,abuWalidHouseholds],[
    ['تنسب ترجمة أيمن المنشورة سنة ٢٠١٢ زوجة أبي الوليد إلى آل مقصوصة في الميدان. وفي صورة الجزء الثاني، ص ١١٨، يرد رسم القصقص. وينسب الصوّاف في ص ١٢٣ صفحات الأعلام إلى دراسة أيمن، فتُقرأ الروايتان باعتبارهما نقلين من سياق عائلي واحد.',['dhulGhinaTextileFamilyBio','maqsousaSawwafWaqfeyaPage118','sawwafDhulGhinaContributor123']],
    ['تقرأ الصفحة ٦١ من الطبعة الأولى لمذكرات سعيد حوّى كمال الدين مقصوصة، وتصفه بأنه من الميدان. وتورد نشرة قضائية دمشقية في ١٨ تشرين الثاني ٢٠٢٥ اسم محمد عادل مقصوصة بن رمزي. يسند الشاهدان تداول رسم مقصوصة في زمنين مختلفين، وتبقى صلة الرجلين بزوجة أبي الوليد قيد البحث.',['kamalMaqsousaHawwaPrinted1987','maqsousaRamziDamascusCourt2025']],
    ['تتفق بطاقتا دليل النسيج العربية والإنكليزية على اسم شركة مقصوصه التجارية وعنوانها في الكسوة الشرقية. ويسمي نموذج تعيين بريطاني Mohamad Maksousa مديرًا لشركة في لندن سنة ٢٠٠٨. وتبقى مطابقة الاسم البريطاني بصاحب القيد القضائي والقرابة ببيت أبي الوليد بحاجة إلى شاهد يسمّي أطرافها.',['maqsousaTextileIndustryArabic','maqsousaTextileIndustryDirectory','maqsousaLondonDirectorAppointment2008','maqsousaRamziDamascusCourt2025']],
    ['تتفق ترجمة أيمن والطبعة على سفر أبي الوليد إلى العراق سنة ١٩٦٨ للعمل في الصناعات النسيجية وعلى زواجه من عراقية. وتذكران ثمانية أبناء له في الشام من زوجته الدمشقية، وذرية في العراق. بقيت الأسماء الفردية وأمومة كل اسم في البيت العراقي رهن شاهد يسمّي أصحابه.',['dhulGhinaTextileFamilyBio','maqsousaSawwafWaqfeyaPage118']],
    ['يرد في افتتاح الترجمة تسلسل محمد بن عبد الرحمن بن أحمد بن محمود بن محمد ذو الغنى. وتفرد فقرة تالية لعبد الرحمن بن أحمد، والد أبي الوليد، وتصف نشاطه في تجارة الحبوب في خربة غزالة. تُنسب الصلات الأقدم إلى صيغة النسب التي أوردها الكاتب.',['dhulGhinaTextileFamilyBio']],
    ['ينسب تعليق الصورة الأخيرة المسودة إلى خط أبي الوليد. وتتيح لقطة ١ حزيران ٢٠١٣ قراءة محمود على الجذع الأيسر وطالب على غصن متصل به وإسماعيل على تفرّع من طالب. ويقع عزو على غصن في النصف الأيمن. تميّز الدراسة مواضع الكتابة في الرسم من ترتيب النسب الوارد في التراجم.',['dhulGhinaTextileFamilyBio','dhulGhinaTextileTreeSnapshot2013','dhulGhinaAbdallahPaternalLinePdf2']]
  ]),
  article('ayesha-dhul-ghina-and-majid-al-shibl-midan','عائشة ذو الغنى وماجد الشبل في شواهد الميدان','modern','يقابل شهادة ماجد عن الميدان بحاشية الصواف وصورة عائلية لتعيين أولاد عائشة وبعض مصاهراتهم.',[midan,city],[zul,shibl,shiblHammadBranch,shiblHamad],[
    ['تسمي ترجمة محمد علي ذو الغنى ابنته عائشة وتعيّنها بأنها أم ماجد الشبل. وتقدم مقابلة ماجد في عكاظ شاهدًا مستقلاً على نشأته في الميدان وأصل أمه الدمشقي، من دون أن تورد المقابلة اسمها الشخصي.',['dhulGhinaAliFamilyBio','shiblFirstPersonDamascus']],
    ['يصف أيمن ذو الغنى في بطاقة صورة مؤرخة في ١١ آب ٢٠١٣ المربّي أحمد ذو الغنى بأنه خال ماجد الشبل. وتعين ترجمة محمد علي وحاشية الصواف عائشةَ حلقة الوصل بينهما.',['ahmadMajidFamilyPortrait2013','dhulGhinaAliFamilyBio','sawwafDhulGhinaFamilyScan']],
    ['قال الشبل إن والده سماه محمدًا على اسم الجد لأبيه، بينما اختارت له والدته اسم ماجد. وتسميه سيرة الوطن السعودية محمد عبد الله محمد الشبل، وتذكر أن جده غادر عنيزة إلى الشام مع العقيلات.',['shiblFirstPersonDamascus','shiblMidanUneyzahBiography']],
    ['يذكر علي الطنطاوي آل الشبل بين الأسر النجدية في دمشق. ويورد حساب عبد اللطيف الموسى البحر اسم حمد الحماد الشبل في معاملة بعنيزة في جمادى الآخرة ١٣١٣ هـ. بقي ربط حمد وطريق سفره ببيت عبد الله بن محمد قيد البحث.',['shiblTantawiDamascusFamilies266','shiblOnizahQafilahTradeAccount']],
    ['نقرأ في الجانب الأيسر من مشجّر الشبل والشبيلي الموقّع حتى ١ شوال ١٤١٧ هـ تتابع سليمان ثم محمد ثم عبد الله. ويتفرّع عن عبد الله محمد وعاطف وبشار في هذا الموضع. تنقل موسوعة الطيب أن جدّ عبد الله هو شيخ العقيلات سليمان بن عبد الله بن عبد المحسن. يوافق المشجّر على الاسم الأول ويبقى تعيين أبي سليمان ومطابقته بشيخ العقيلات بحاجة إلى وثيقة مستقلة.',['shiblFamilyTree1417','shiblAlTayyibTribalEncyclopedia','shiblFirstPersonDamascus']],
    ['يسمّي عبد الرحمن الشبيلي إخوة ماجد وأخواته، ويذكر زواج ماجدة وشكران من أبناء عمومتهما. وتسمّي حاشية الصوّاف الزوجين وتذكر عملهما. وترجّح مقابلة الحاشية بإفادة عبد الله بن يوسف تعيينهما بالأخوين عبد الرحمن وإبراهيم من آل حمّاد بدرجة متوسطة. وتصرّح شهادة أخرى للشبيلي بأبوّة حمد الحمّاد لإبراهيم وأخيه عبد الله.',['shiblShubayliFamily2015','sawwafDhulGhinaFamilyScan','shiblAlTayyibTribalEncyclopedia','shiblHamadTradePrinted138','shiblHamadSonsShubayli2016']],
    ['تسمي حاشية الصواف عاطفًا وغالبًا وبشارًا من أولاد عائشة. ويسمّيهم أيمن ذو الغنى في وصف صورة التقطها سنة ٢٠١٣ مع أبيه أحمد. وفي تغطية الرياض سنة ٢٠١٠ يرد بشار بوصفه شقيق ماجد.',['sawwafDhulGhinaFamilyScan','dhulGhinaShiblFamilyPhoto2013','shiblBasharRiyadh2010']],
    ['تذكر حاشية ص ١٢١ من مادة ذو الغنى أيضًا زيجات رحاب وماجدة وشكران الشبل، وزواج بشار من هدى التقي. ويظهر صياح المصري، زوج رحاب بحسب الحاشية، في وصف الصورة العائلية بصفة الصهر.',['sawwafDhulGhinaFamilyScan','dhulGhinaShiblFamilyPhoto2013']],
    ['تختلف التأريخات الصحفية لميلاده، بين ١٩٣٥ في مادة عكاظ ومنتصف الأربعينيات في جريدة الرياض. تحفظ البطاقة اختلافهما وتُثبت صلة الأم والابن بالدليل الذي يعيّنها، مع إبقاء سنة الميلاد بحاجة إلى شاهد أقرب إلى الواقعة.',['shiblBirthOkazBio','shiblBirthRiyadhBio','dhulGhinaAliFamilyBio']]
  ]),
  article('aminah-and-muhammad-sulayman-dhul-ghina-two-branches','أمينة ومحمد بن سليمان في فرعين من آل ذو الغنى','modern','يتتبع زواجًا داخل الأسرة وينقل إحالة إلى سجل تأسيس مدرسة العصرونية.',[midan,'al-asruniyeh'],[zul],[
    ['تسمي ترجمة محمد بن سليمان ذو الغنى زوجته أمينة بنت محمد علي بن حسن ذو الغنى. وتظهر أمينة في قائمة أبناء محمد علي في ترجمة أخرى للكاتب نفسه؛ تتوافق الروايتان العائليتان في تعيين اسمها.',['dhulGhinaSulaymanBio','dhulGhinaAliFamilyBio']],
    ['تصف الترجمة صلة محمد بن سليمان بتأسيس جمعية ومدرسة دار الحديث الأشرفيّة في العصرونية سنة ١٩٥٣، وتحيل إلى كتاب محمد مطيع الحافظ، ص ٣٠٢ لقائمة المؤسسين وص ٣٠٧ لتواقيعهم. تفيد الإحالة في فحص دوره في المؤسسة بمعزل عن صلته العائلية.',['dhulGhinaSulaymanBio']],
    ['وتذكر الترجمة تعلم أمينة القراءة والكتابة والفرنسية وحضورها مجالس العلم في جامع بالزاهرة. يضيف هذا الشاهد جانبًا من سيرتها إلى خبر المصاهرة، وتبقى تفاصيل تعليمها ومساره في نطاق ما نقلته ترجمة الأسرة.',['dhulGhinaSulaymanBio','dhulGhinaAliFamilyBio']]
  ]),
  article('khayriya-mamish-rida-said-marriage-1925','خيرية ماميش ورضا سعيد الإيتوني في قراءات سيرتهما','modern','يقابل اسم خيرية وتاريخ المصاهرة في قراءات سيرة رضا سعيد، ويفحص تعيين خليل ماميش.',[city,'latakia-mamish-ituni-family-origin'],[said,mamish,'khalil-mamish-latakia-photos'],[
    ['تسمّي نبذة دار جداول خيرية خانم ماميش من اللاذقية، وتؤرخ زواجها من رضا سعيد سنة ١٩٢٥، وتذكر زيارة عيادته في صحبة أختها. ويسمّي عرض الأسبوع الأدبي خيرية خليل ماميش. ترجع نبذة الناشر وعرض الوطن إلى السيرة نفسها.',['saidKabbaniJadawelPublisherSynopsis','saidQabbaniWatanNotice','saidQabbaniFamilyReview']],
    ['يذكر عرض سناك سوري صيغتي الزواج من مارسيل ثم خيرية ماميش، وينسب إلى أحمد بوبس خبر وفاة مارسيل في حلب سنة ١٩١٨. يحتفظ الفهرس بخبر كل زواج بإحالته المنشورة.',['saidMarriageBobesReading','saidQabbaniWatanNotice']],
    ['تذكر قائمة أسماء صورة وليمة جيمس بالف خليل ماميش بالرقم ٢٥ في حزيران ١٩٢٦. ويؤرخ وصف صورة أخرى من أرشيف عمر ماميش جنازةً باسمه في اللاذقية سنة ١٩٣٦. يحدد ملف 348PO/1/16 مجموعة من مستندات الحالة المدنية للفترة نفسها. بقي تعيين والد خيرية بحاجة إلى قيد يسمّيه.',['mamishLatakiaAlbumJune1926','mamishKhalilFuneral1936','mamishLatakiaCivilInventory']],
    ['تنسب بطاقة صورة الوليمة إلى عمر ماميش حفظ الصورة وتصفه بأنه أحد أحفاد صاحب الدار مجد الدين أزهري. وتحدد صورة أخرى من محفوظات أسعد الأزهري تاريخ المناسبة ومكانها. تفيد المقابلة في تعيين مصدر الصورة وبيئتها العائلية، وتظل واسطة قرابة عمر وأصل صلة خيرية بخليل بحاجة إلى وثائق مسمّاة.',['mamishLatakiaAlbumJune1926','azhariLatakiaBalfReception1926','mamishLatakiaCivilInventory']],
    ['يروي وفيق رضا سعيد أن والدته شجعته على مغادرة دمشق سنة ١٩٦٣، ويعيد الحديث عن دورها في مقال آخر. ويسمي عرض السيرة خيرية أمًّا لابن يصفه برجل الأعمال ويورده باسم رضا، فيما يرد الاسم الكامل وفيق رضا سعيد في سجل مؤسسة سعيد. يبقى تعيين الأم باسمها في سجل أو شهادة مباشرة قيد البحث.',['waficSaidMotherOwnAccount2015','waficSaidMotherTime2017','waficSaidPublicFullNameRegister','saidQabbaniWatanNotice']]
  ]),
  article('adnan-rida-said-ituni-medical-graduates-1939','عدنان بن رضا سعيد الأيتوني في قائمة خريجي الطب ١٩٣٨–١٩٣٩','modern','ينقل السطر الذي يصرح باسم الأب ويقارنه بذكر الابن في مادة الأسرة.',[medical,city],[said,adnan],[
    ['تسمي قائمة خريجي المعهد الطبي في الجامعة السورية لعام ١٩٣٨–١٩٣٩ عدنان بن رضا سعيد الأيتوني في سطرها الثامن. وتضع ولادته في دمشق عام ١٩١٣.',['saidAdnanMedicalGraduates1939']],
    ['تدرج مادة محمد شريف الصواف عدنان ضمن أولاد رضا سعيد. وتذكر اختصاصه بالأمراض العينية وتدريسه في كلية الطب بالجامعة السورية، وهي معلومة مستقلة عن وجود اسمه في قائمة الخريجين.',['saidItuniAwqaf','saidAdnanMedicalGraduates1939']],
    ['يتيح التصريح باسم الأب في القائمة مقارنة الصيغة «الأيتوني» بصيغة «الإيتوني» في مادة الأسرة. ويظل تأريخ اختصاص عدنان وبدء تدريسه رهن قرار تكليف أو فهرس للهيئة التدريسية.',['saidAdnanMedicalGraduates1939','saidItuniAwqaf']]
  ]),
  article('said-ituni-damascus-name-and-three-generations','فرع سعيد الإيتوني في دمشق من محمد إلى رضا وأبنائه','modern','يحدد الفرع بالأسماء المسندة ويقارن روايات الأصل وسنوات حياة رضا سعيد.',[city,medical],[said,saidFather,'khadija-al-muradi-mother-of-rida-said'],[
    ['يسمّي رياض طبّارة خديجة المرادي أمًّا لرضا سعيد، ويورد في الصفحة نفسها ولادته سنة ١٨٧٦ ووفاتها مطبوعةً في ١٠ كانون الثاني ١٩٧٧. ويذكر عرض كتاب أحمد بوبس أن رضا فقد أمه في طفولته المبكرة. لا تتيح الشهادتان ترجيح سنة وفاة محدّدة، وتحتاج التسمية إلى قيد يسمّي خديجة ووالدها.',['saidQabbaniFamilyReview','bobesRidaChildhoodAlwatan']],
    ['تذكر تراجم القرن الثاني عشر الهجري امرأة أخرى، أم الخير خديجة بنت أبي النجاح المنيني، زوجة علي المرادي وأم أحمد السعيد المتوفى سنة ١١٨٠ هـ. يقارن الأرشيف تاريخ الشخصين وصيغة اسم كل منهما. ويبقى وصل خديجة والدة رضا بفرع المرادي في سلك الدرر قيد التحقق.',['muradiSulkMininiMarriage','muradiSulkAhmadBirth','muradiSulkAhmadDeath','saidQabbaniFamilyReview']],
    ['تسمي الموسوعة العربية الطبيب رضا سعيد الإيتوني. وتعرض مادة الأوقاف بيت الإيتوني وتنسب قدوم أجداده إلى بيروت، فيما يسمي عرضٌ لسيرة رضا في صحيفة الوطن السورية والده محمد سعيد. يبقى تاريخ انتقال الفرع إلى دمشق في انتظار قيد يسمّيه.',['ridaSaidArabEncyclopedia','saidItuniAwqaf','saidItuniFamilyDirectory','ridaSaidFatherAlwatan']],
    ['تنسب ترجمتا صباح قباني وأحمد بوبس للأب خدمة عسكرية. وفي دفعة ١٣١٥ هـ يظهر سعيد بك أميرلاي لفوج الفرسان السابع والعشرين. وفي دفعتَي ١٣١٦ و١٣١٧ هـ يظهر ذو الفقار بك في الفوج، ومحمد سعيد بك أميرلاي للفوج الثامن والثلاثين في حلب. ويتكرر قيد حلب في ١٣١٨ هـ. تبقى مطابقة هذه الأسماء بوالد رضا رهن قيد خدمة أو وثيقة أسرية.',['saidQabbaniFamilyReview','bobesRidaAcademyLecture','saidCavalrySalname29','muhammadSaidAleppoSalname30','zulfiqarCavalrySalname30','muhammadSaidAleppoSalname31','zulfiqarCavalrySalname31','muhammadSaidAleppoSalname32']],
    ['تذكر مادة الأسرة رفيقًا ووفيقًا وعدنان من أبناء رضا. ويسمّي نعي عمر أباه رفيقًا وجدّه رضا. وتعيّن قائمة خريجي الطب لعام ١٩٣٨–١٩٣٩ اسم أبي عدنان، وتثبت إفادة وفيق عن والده صلته به.',['saidItuniFamilyDirectory','saidFamilyAhramNotice2022','saidAdnanMedicalGraduates1939','saidFoundationWaficFather']],
    ['تسمّي نشرة اتحاد الدول السورية الطبيب رضا سعيد وRiza Said. يثبته القرار ١٦٦ أستاذًا لطب العيون، ويعيّنه القرار ١٧٢ في ٢٧ آب ١٩٢٣ رئيسًا للجامعة السورية مدة سنة. وتذكره النشرة بهذه الصفة في قرار إجازته إلى مصر. ويستند تعيين والديه إلى مصادر الأسرة والتراجم.',['rizaFederalBulletin166','rizaFederalBulletin172','rizaFederalBulletin177']],
    ['أدرج البرنامج الأولي للمؤتمر الطبي العاشر لخريجي الجامعة الأميركية في بيروت اسم رضا سعيد بصفته رئيس جامعة دمشق في جلسة ١٢ نيسان ١٩٣٥. وتبقى وقائع انعقاد الجلسة وعنوان كلمته رهن محضر المؤتمر.',['ridaSaidAubConferenceProgram1935']],
    ['في خبر صحيفة قورون المنشور في ٢ تموز ١٩٣٥ يرد رئيس الجامعة بصيغة Rıza Sait bey بين المتحدثين في افتتاح المؤتمر الطبي الثامن. وتؤيد بطاقة صورة حزيران ووصف الافتتاح تعيين الطبيب. وتجمع المادة الأولى من المرسوم ١٣٩ في ٢٢ شباط ١٩٣٦ بين رئاسته الجامعة ومعهد الطب وتدريسه أمراض العين.',['ridaSaidCongressKurun1935','ridaSaidEighthCongressPhoto1935','ridaSaidEighthCongressOpening1935','ridaSaidRetirementDecree1936']],
    ['تتفق مادة محمد العمر وترجمتا التاريخ السوري المعاصر وحافظ قرقوط على يوم ٢٨ تشرين الأول ١٩٤٥. وتورد قراءة تاريخ الجامعة اليوم نفسه وتسمي عبد القادر العظم بين من أبّنوا رضا. يعطي خبر كلمة أسعد الحكيم قرينة على سنة ١٩٤٥، ويظل تعيين اليوم متوسط الثقة إلى أن يظهر نعي أو قيد معاصر. وتؤرخ الموسوعة العربية الوفاة بسنة ١٩٤٦.',['saidMarriageBobesReading','saidMemorialDateSyrianHistory','saidMemorialDateBornDamascus','saidMemorialDateQaqarut','ridaSaidMemorialResearch1945','ridaSaidArabEncyclopedia','saidDeathPressHolding1945','saidAlifBaIssueOctober1945']]
  ]),
  article('said-ituni-education-family-foundation-1982','التعليم في فرع سعيد الإيتوني من الجامعة السورية إلى مؤسسة سعيد','modern','يتتبع عمل جيلين في التعليم ويقابل تواريخ تأسيس المؤسسة في المصادر.',[city,medical],[said,'rosemary-thompson-said','karim-rida-wafic-said','khaled-wafic-said-foundation',rasha],[
    ['تربط ترجمة الموسوعة العربية رضا سعيد بإدارة المعهد الطبي ثم رئاسة الجامعة السورية سنة ١٩٢٣. ويستعيد وفيق سعيد هذا المسار في نص منشور لدى مؤسسته عن اهتمامه بالتعليم وصلته بجيل والده.',['ridaSaidArabEncyclopedia','saidFoundationWaficFather']],
    ['تؤرخ صفحة المؤسسة إنشاء مؤسسة كريم رضا سعيد الخيرية إلى ١٩٨٢ وبدء المنح إلى ١٩٨٤. وتذكر مادة الصواف سنة ١٩٨١، بينما يؤرخ التقرير المودع لدى سجل الشركات إنشاء المؤسسة السابقة إلى ١٩٨٦. يحتاج اختلاف تاريخ الإنشاء إلى مراجعة وثيقة التأسيس الأولى.',['saidFoundation1982History','saidItuniAwqaf','saidItuniFamilyDirectory','saidFoundationTrustees2025']],
    ['يصرّح وفيق في كلمة التقرير السنوي لسنة ٢٠١٩ بأن روزماري زوجته وأن كريم ابنهما، ويؤرخ تأسيس المؤسسة إحياءً لذكراه سنة ١٩٨٢. يتطابق مدخلا وفيق سعيد وآن ر. تومبسون في فهرس زواج وستمنستر للربع الثاني من ١٩٦٩، المجلد 5e الصفحة 1847.',['waficSaidAnnualReview2019Family','waficSaidGROMarriage1969','annThompsonGROMarriage1969']],
    ['يضع مارك هولينغزورث يوم زواج وفيق وروزماري في ١٤ حزيران ١٩٦٩. يتوافق اليوم مع الربع المسجّل في فهرس وستمنستر، ويظل مصدر اليوم رواية صحفية إلى حين مقابلة العقد.',['hollingsworthSaidWeddingDay1969','waficSaidGROMarriage1969']],
    ['يصرّح تقرير المؤسسة المودع لدى سجل الشركات البريطاني بأن خالدًا ابن وفيق وروزماري عند ذكر انتقال رئاسة المجلس إليه. ويعيّن تقرير فرساي لعام ٢٠١٢ رشا ابنةً لوفيق كما تذكرها مايا رضا سعيد في شكرها المنشور. وترد في قائمة الأمناء بصفتها نائبة لرئيس المجلس.',['saidFoundationTrustees2025','versaillesSaidWeddingReport2012','mayaSaidMITAcknowledgements2005','saidFoundationTrusteesRoster']]
  ])
];

export const priorityFamilyProfiles=[
  ...familyFollowupProfiles,
  ...kinshipProfiles,
  ...araqsoosiProfiles,
  ...wattarProfiles,
  ...hallaqProfiles,
  {id:badi,title:'بيت ربيعة ومحمد بديع ذو الغنى في الميدان',
    aliases:['ربيعة بنت سليمان','ربيعة ذو الغنى','أم نصوح','محمد بديع ذو الغنى','أبو نصوح','عبد الله ذو الغنى','نصوح ذو الغنى','هدى قويدر'],
    summary:'يوثق الملف بيتي ربيعة ومحمد بديع من الإجازة والنعي والإهداء المكتوب بخط عبد الله، ويصل الأسرة ببيوت سليمان والبيطار واللبني.',
    places:[midan],articles:priorityFamilyStudies.filter(study=>study.families.includes(badi)).map(study=>study.id),claims:[
      ['والدا عبد الله','تسمّي الترجمة ربيعة بنت سليمان أمًّا لعبد الله، ومحمد بديع بن عبد الهادي أبًا له. ويسمّي النعي ربيعة أمًّا له، وتصرّح إجازته باسم أبيه محمد بديع.',['dhulGhinaRabiaMaternalLinePdf11','dhulGhinaAbdallahPaternalLinePdf2','dhulGhinaAbdallahRamadanIjaza1992','dhulGhinaAbdallahFamilyObituary2022']],
      ['قرابة أيمن ونصوح','يخاطب عبد الله أيمن في إهداء بخطّه بصفة ابن عمّه. ويذكر نعي الأسرة نصوحًا من أشقاء عبد الله ويعيّن هدى قويدر زوجةً لنصوح.',['dhulGhinaAbdallahAymanDedication2022','dhulGhinaAbdallahFamilyObituary2022']],
      ['بيت سليمان','تذكر الترجمة أن ربيعة ومحمد بن سليمان أخوان لأب. وتذكر ترجمة محمد صلته بأمينة بنت محمد علي.',['abdallahDhulGhinaFamilyBiography','dhulGhinaSulaymanBio']]
    ]},
  {id:baytar,title:'محمد بهجة البيطار وصلته ببيت محمد بديع ذو الغنى',
    aliases:['محمد بهجة البيطار','محمد بهجت البيطار','آل البيطار','البيطار','Bahja al-Baytar'],
    summary:'مدخل للبيطار في سجل المجمع والميدان، ولصلة الخؤولة التي تعيّنها ترجمة أسرة ذو الغنى.',
    places:[midan,city],articles:priorityFamilyStudies.filter(study=>study.families.includes(baytar)).map(study=>study.id),claims:[
      ['هوية ونشاط مسندان في سجل مؤسسي','يثبت سجل المجمع اسم البيطار وخطابته وتدريسه في حي الميدان وعضويته في المجمع.',['baytarDamascusAcademyCentenary','baytarArabicEncyclopediaFamily']],
      ['تعيين الأب والجدّين','يسمي في ترجمته الذاتية محمد بهاء الدين والده، ويعين في مقدمة حلية البشر عبد الغني جدّه لأبيه وعبد الرزاق جدّه. ويصرّح أدهم الجندي بأن عبد الرزاق جدّه لأمه.',['bahjaBaytarOwnLine','bahjaBaytarHilyaGrandfather','bahjaBaytarGrandfather1910s']],
      ['ثقة متوسطة، شهادة عائلية','يذكر أيمن ذو الغنى أن البيطار خال محمد بديع، ويسمي في قسم الأسرة بهيجة البيطار شقيقة محمد بهجة وزوجة عبد الهادي ذو الغنى.',['abdallahDhulGhinaFamilyBiography']]
    ]},
  {id:labani,title:'بيت اللبني في الميدان ومصاهرته لآل ذو الغنى',
    aliases:['آل اللبني','اللبني','أحمد اللبني','محمد سليم بن أحمد اللبني','محمد سليم اللبني','سليم اللبني','محمد بن سليم اللبني','محمد الفرا','Al-Labani'],
    summary:'ملف لثلاثة أجيال من اللبني في الميدان، ومكتب الخانكية، والمصاهرة التي وردت في ترجمة عبد الله ذو الغنى.',
    places:[midan,khankiyya,bawwabaCemetery],articles:['abdallah-dhul-ghina-muhammad-al-labani-affinity'],claims:[
      ['مصاهرة مذكورة في رواية عائلية','يصف صاحب ترجمة عبد الله ذو الغنى محمد بن سليم اللبني بأنه زوج خالة عبد الله.',['abdallahDhulGhinaFamilyBiography']],
      ['اسم الأب وأجيال البيت | ثقة متوسطة','تصرّح الطبعة الأولى من ترجمة البرماوي بأن محمد سليم حفظ على أبيه أحمد. وتسمّي رواية المصاهرة محمدًا ابن المقرئ وزوجًا لخالة عبد الله.',['labaniBarmawiRecitersBiography','abdallahDhulGhinaFamilyBiography']],
      ['مكتب أحمد وسليم قبل ١٩٢٥','يذكر أحمد السعدي دراسة شيخه صادق حبنكة في المكتب. وتذكر نشرة مؤسسة زيد بن ثابت مراجعة حسين خطاب محفوظاته مع أحمد اللبني وتلقّيه التجويد على سليم. يبقى تعيين الموضع الدقيق للمكتب قيد البحث.',['labaniSaadiSadikPupil','labaniKhatibZaidBulletin','labaniBarmawiRecitersBiography']],
      ['مكتب الخانكية في شاهد مكتوب','يذكر محمد الطيب الإبراهيم في سيرته أن والده محمد الخليل تسلّم مكتب الخانكية في الجزماتية من سليم اللبني. وتضع السيرة المكتب بجوار جامع التينبية، الذي يُعيّنه دليل الأوقاف في الميدان.',['labaniIbrahimAutobiographyKhankiyya','labaniTinabiyyaAwqafDirectory']],
      ['التعليم والمصاهرة مع محمد الفرا','يذكر أيمن في ترجمة محمد سليم إجازته من محمد سليم الحلواني، ويصف محمد الفرا بتلميذه وصهره. ويسمّي البرماوي الفرّا في تلاميذ اللبني في ص ٢٨٩. بقي تعيين وجه هذه المصاهرة واسم الزوجة قيد البحث.',['labaniMidanReciterFamilyBiography','labaniBarmawiPupils289','farraHabannakaMemoir120']],
      ['موضع الدفن','يذكر البرماوي الصلاة على المقرئ في جامع منجك ودفنه في مقبرة بوابة الله. تتعيّن المقبرة بالاسم والحي في الدليل، ويبقى موضع القبر بحاجة إلى شاهد.',['labaniBarmawiPupils289','bawwabaCemeteryMidanGuide']],
      ['تاريخ الوفاة في الروايتين','تذكر ترجمة البرماوي ١٤٠٠ هـ. وينقل أيمن عن حفيد المقرئ تاريخ ١٨ شباط ١٩٧٩. يحفظ الخط الزمني التاريخ المفصل بوصفه رواية الأسرة.',['labaniBarmawiPupils289','labaniFamilyDeathDate2013','labaniMidanReciterFamilyBiography']]
    ]},
  {id:rabia,title:'ربيعة بنت سليمان وعمودا نسب بيت عبد الله ذو الغنى',
    aliases:['ربيعة بنت سليمان بن حسين','ربيعة بنت سليمان ذو الغنى','أم نصوح','سليمان بن حسين ذو الغنى','حسين بن محمود ذو الغنى','محمود بن طالب ذو الغنى','طالب بن محمد ذو الغنى'],
    summary:'يُقرأ نسب ربيعة من أصل ترجمة ابنها عبد الله، ويقابل تعيين محمود بن طالب في عمودَي الأسرة بصيغة محمود بن محمد في رواية أخرى.',
    places:[midan,rabiaMidan],articles:['rabia-sulayman-and-muhammad-badi-dhul-ghina-midan'],claims:[
      ['الميلاد والأبوّة في رواية الأسرة','يؤرّخ أيمن ولادة ربيعة في الميدان عام ١٣٤٠ هـ ووفاتها عام ١٤٢٨ هـ. ويعيّن أباها سليمان بن حسين ويصفها بأنها أخت محمد بن سليمان غير الشقيقة.',['dhulGhinaRabiaMaternalLinePdf11','dhulGhinaSulaymanBio']],
      ['عمود ربيعة في ص ١١','يورد النص ربيعة بنت سليمان بن حسين بن محمود بن طالب بن محمد. وتتدرج الثقة من تعيين الأب والأم في الترجمة إلى الحلقات الأقدم التي تحتاج قيودًا مستقلة.',['dhulGhinaRabiaMaternalLinePdf11']],
      ['المقارنة مع نسب محمد بديع','يسرد مطلع الترجمة اسم محمد بديع من جهة عبد الهادي بن أحمد بن محمود بن طالب بن محمد. يظهر محمود بن طالب بن محمد في عمودَي والدي عبد الله وفق رواية أيمن.',['dhulGhinaAbdallahPaternalLinePdf2','dhulGhinaRabiaMaternalLinePdf11']],
      ['موضع اختلاف الروايات','يرد محمود بن محمد في ترجمة أبي الوليد وطبعة الصوّاف. بقي تعيين أبي محمود ومعنى اختلاف الصيغتين في مصادر الميدان قيد البحث.',['dhulGhinaTextileFamilyBio','sawwafDhulGhinaBranches116','dhulGhinaAbdallahPaternalLinePdf2']]
    ]},
  {id:fakahani,title:'عبد الله ذو الغنى وناهد بنت محمد الفاكهاني',
    aliases:['عبد الله بن محمد بديع ذو الغنى','ناهد الفاكهاني','ناهد بنت محمد الفاكهاني','الفاكهاني','خليل الميس'],
    summary:'يوثّق الملف اسمَي الزوجين من النعي والترجمة العائلية، ويقابل تاريخ الزواج التقريبي بتعليق الصورة.',
    places:[midan,rabiaMidan],articles:['rabia-sulayman-and-muhammad-badi-dhul-ghina-midan'],claims:[
      ['بيت عبد الله في الميدان','تصرّح ترجمة أيمن باسم أبيه محمد بديع بن عبد الهادي، وتعين محلة مصطبة سعد الدين موضعًا لولادته، وتسمّي ربيعة بنت سليمان أمًّا له.',['dhulGhinaAbdallahPaternalLinePdf2','dhulGhinaRabiaMaternalLinePdf11']],
      ['مصاهرة الفاكهاني | ثقة عالية','يسمّي نعي عبد الله ناهد محمد الفاكهاني أرملته. وتؤرّخ الترجمة الزواج بمطلع ٢٠٠٤، وتذكر تولّي خليل الميس عقد القران. ويورد تعليق صورة عبد الله يوم الزواج السنة نفسها. يبقى اليوم المحدد والموضع قيد التحقق.',['dhulGhinaRabiaMaternalLinePdf11','dhulGhinaAbdallahFamilyObituary2022','dhulGhinaAbdallahWeddingAlbum2004']],
      ['بيروت في ترجمة ناهد','يذكر المؤلف أن ناهد ولدت في بيروت، ويصف دراستها اللغة العربية والإنكليزية وعملها في التعليم والتحرير. ويبقى تعيين فرع والدها محمد من آل الفاكهاني قيد البحث.',['dhulGhinaRabiaMaternalLinePdf11']]
    ]},
  {id:muhammadSulayman,title:'محمد بن سليمان ذو الغنى وأمينة في الميدان',
    aliases:['محمد بن سليمان ذو الغنى','محمد سليمان ذو الغنى','محمد ذو الغنى','أبو عدنان','سليمان بن حسين ذو الغنى','أمينة بنت محمد علي','دار الحديث الأشرفية'],
    summary:'تصل البطاقة محمدًا بأبيه سليمان وزوجته أمينة، وتقابل اسمه في الرواية العائلية بقائمة المؤسسين وتواقيعهم.',
    places:[midan,tawjih,'al-asruniyeh'],articles:['dhul-ghina-tawjih-institute-parttime-and-membership','ashrafiyya-association-signatories-rankusi-dhul-ghina-1953'],claims:[
      ['بيت سليمان والمصاهرة مع أمينة','يسمّي أيمن في الترجمة محمد بن سليمان بن حسين ويعيّن أمينة بنت محمد علي بن حسن زوجةً له. ويسمّي تعليق صورة ١٩٤٢ محمدًا ابن سليمان في صف الجلوس. وتذكر ترجمة ربيعة أختَه لأبيه.',['dhulGhinaSulaymanBio','sawwafDhulGhinaMidanPhoto108','dhulGhinaRabiaMaternalLinePdf11']],
      ['أبو عدنان وأم عدنان','يسمّي أيمن محمدًا أبا عدنان وأمينة أم عدنان في ترجمتين عائليتين. تعيّن الكنيتان وجهًا للبحث عن الجيل التالي، وتبقى نسبة عدنان إليهما بنص صريح قيد التحقق.',['dhulGhinaSulaymanBio','dhulGhinaAliFamilyBio']],
      ['الاسم والتوقيع في نظام الجمعية','يضع بند المؤسسين في ص ٣٠٢ اسم محمد ذو الغنى. وفي ص ٣٠٧ صورة توقيع تحت الاسم نفسه. وتعيّن الترجمة العائلية صاحب الصلة بمحمد بن سليمان.',['ashrafiyyaFoundersList302','ashrafiyyaFoundersSignatures307','dhulGhinaSulaymanBio']],
      ['العصرونية والتوجيه الإسلامي','يضع النظام مقر جمعية دار الحديث في مدرسة دار الحديث بسوق العصرونية. وتذكر ترجمة محمد طلبه العلم في قسم غير المتفرغين بمعهد التوجيه. ويذكر ابن حسن حبنكة آل ذو الغنى بين الأسر التي ساندت مشاريع والده.',['ashrafiyyaAssociationStatutes301','dhulGhinaSulaymanBio','habannakaDhulGhinaSupport169']],
      ['موافقة المحافظة في ١٩٥٤','ينشر الحافظ صورة كتاب المحافظة المؤرخ في ٢٥ شباط ١٩٥٤ بقبول طلب تأليف الجمعية وطلب نشر الإعلان. وتعود بداية التأسيس في ترجمة الأسرة إلى ١٩٥٣.',['ashrafiyyaAssociationApproval308','dhulGhinaSulaymanBio']]
    ]},
  {id:adnanDhulGhina,title:'اسم عدنان ذو الغنى في كنيتَي الميدان وقيد قدسيا',
    aliases:['عدنان ذو الغنى','أبو عدنان ذو الغنى','أم عدنان ذو الغنى','محمد ياسين بن عدنان ذو الغنى','حسام عدنان ذو الغنى'],
    summary:'يقابل الملف كنيتَي محمد بن سليمان وأمينة بقيد يفصح عن اسم والد محمد ياسين، ويميّز الأسماء المتشابهة بقراءة صور الوثائق.',
    places:[midan],articles:[],claims:[
      ['كنيتا الزوجين | ثقة محدودة في تعيين الابن','سمّى أيمن محمد بن سليمان أبا عدنان، ووصف أمينة بنت محمد علي بأم عدنان في ترجمة أبيها. ترجّح الكنيتان اسمًا في هذا البيت، ويحتاج تعيين عدنان ابنًا للزوجين إلى شاهد يسميه صراحة.',['dhulGhinaSulaymanBio','dhulGhinaAliFamilyBio']],
      ['محمد ياسين بن عدنان | ثقة عالية في اسم الأب','تصرّح صورة إعلان محكمة البداية المدنية الثانية بقدسيا في ١٩ تشرين الثاني ٢٠٢٥ باسم الأب في صيغة محمد ياسين بن عدنان ذو الغنى. تبقى مطابقة عدنان في القيد بعدنان كنيتَي بيت الميدان غير محسومة.',['dhulGhinaYasinAdnanQudsayaCourt2025','dhulGhinaSulaymanBio','dhulGhinaAliFamilyBio']],
      ['حسام عدنان ذو الغنى في الفهارس','تتفق بطاقة كتاب فلسفة التوافق في تحليل أسواق المال وقائمة مراجع جامعة الكوفة على صيغة اسم المؤلف. يبقى توثيق اسم والده وتعيين فرعه قيد البحث.',['dhulGhinaHusamAdnanBookCatalogue','dhulGhinaHusamAdnanKufaCitation']],
      ['قراءة عادل في الجريدة الرسمية','يقرأ فهرس العدد ٥١ لسنة ٢٠٠٩ اسم والد ماهر ذو الغنى بصيغة محمد عدنان. وتقرأ صورة ص ١٠١٣ محمد عادل. اعتمدت قراءة الصورة، وتُستبعد نتيجة الفهرس من شواهد اسم عدنان.',['dhulGhinaMaherMuhammadAdilGazette2009']]
    ]},
  {id:farra,title:'محمد الفرّا في الميدان وصلته ببيتي اللبني وذو الغنى',
    aliases:['محمد الفرا','محمد الفرّا','الشيخ محمد الفرا','آل الفرا دمشق','صهر محمد سليم اللبني','ناظر وصية محمد علي ذو الغنى','Muhammad al-Farra'],
    summary:'يقابل أخبار التلمذة والمصاهرة والوصية بشواهد على التدريس في معهد التوجيه الإسلامي بدمشق.',
    places:[midan,tawjih],articles:['abdallah-dhul-ghina-muhammad-al-labani-affinity'],claims:[
      ['القراءة والمصاهرة','يسمّي البرماوي الفرّا بين تلاميذ محمد سليم اللبني مع حسين خطاب ومحمد كريم راجح. ويصفه أيمن ذو الغنى أيضًا بالصهر. يبقى خبر المصاهرة محدود الثقة، واسم الزوجة قيد البحث.',['labaniBarmawiPupils289','labaniMidanReciterFamilyBiography']],
      ['معهد التوجيه الإسلامي','يضعه ابن حسن حبنكة بين طلاب الدفعة الثانية، ويذكر مسؤوليته عن التموين والإطعام ثم المراقبة العامة، وتدريسه في بعض الصفوف. وتعيّن ترجمة محمد مصطفى مامو مادة النحو.',['farraHabannakaMemoir120','farraHabannakaMemoir121','farraMamoGrammar738']],
      ['شهادة أحد الطلاب سنة ١٩٦٣','يذكر محمد رجب النعيمي محمد الفرا ضمن الموقّعين على شهادة تفوقه في معهد التوجيه. وتبين روايته دور الشهادة في حياة صاحبها.',['farraNuaimiCertificate1963']],
      ['وصية محمد علي ذو الغنى','يذكر حفيد محمد علي أن جدّه عهد إلى الفرّا بالشهادة والنظر على وصيته. يبقى تاريخ الوصية ونصها بحاجة إلى أصل الوثيقة.',['dhulGhinaAliFamilyBio']]
    ]},
  {id:marcel,title:'مارسيل أولييه في بيت رضا سعيد الإيتوني',
    aliases:['مارسيل','مارسيل أولييه','مارسيل زوجة رضا سعيد','مارسيل أم عدنان ورفيق','أوجيني جدّة مارسيل','Marcel','Marcelle'],
    summary:'تقابل رسم الاسم عند أحمد بوبس بخبر الأمومة في عرض سيرة قباني وبنتائج فحص مواضع الألقاب القريبة في فهارس باريس.',
    places:[city,medical],articles:priorityFamilyStudies.filter(study=>study.families.includes(marcel)).map(study=>study.id),claims:[
      ['اسم الزوجة وجدّتها عند أحمد بوبس','يسمي نص بوبس الزوجة مارسيل أولييه ويدعو جدتها أوجيني. ويضع خبر زواجها من رضا في سنوات تخصصه في باريس.',['bobesRidaAcademyLecture']],
      ['أمومة رفيق وعدنان | ثقة متوسطة','تسمي مراجعة الأسبوع الأدبي مارسيل زوجة رضا سعيد وأم رفيق وعدنان. وينسب تقرير شام نيوز المنشور سنة ٢٠١٠ رفيقًا وعدنان إلى زوجة رضا الفرنسية، التي يسمّيها أحمد بوبس مارسيل. وتبقى قيود ولادة الابنين قيد البحث.',['saidQabbaniFamilyReview','saidDhahabiFamilyReport2010','bobesRidaAcademyLecture']],
      ['قيد تعليم يعيّن الأب والابن','تسمي قائمة خريجي المعهد الطبي عدنان بن رضا سعيد الأيتوني.',['saidAdnanMedicalGraduates1939']],
      ['فهارس الزواج في باريس','عوينت مواضع Ollier في جداول الدوائر الرابعة والخامسة والسادسة للفترة ١٩٠٣–١٩١٢. وتختلف الأسماء الأولى المقروءة تحت هذا الرسم عن مارسيل. وقوبل مدخل Maria Ollier في الدائرة السادسة بأصل عقدها، فعيّنها العقد خيّاطة وسمّى زوجها Jules Raphaël Leroy. تبقى تهجئة لقب مارسيل وبلدية تسجيل عقدها قيد البحث.',['marcelleParisFourthMarriageTable','marcelleParisFifthMarriageTable','marcelleParisSixthMarriageTable','mariaOllierLeroyMarriageParis1910']],
      ['عقود الأسماء المتقاربة في باريس','يسمّي عقد الدائرة الثامنة Marie Clémence Ollier وزوجها Jean Baptiste Bionaz. ويعيّن العقد ٩٩ في الدائرة الثالثة عشرة Jean Victor Scaglia زوجًا لمارسيل ليونيه أوليفييه في ٣٠ كانون الثاني ١٩٠٩. أورد الفهرس اسمها مع شهر تموز، ويسمّي العقد أمها ماري أوجيني جوزيفين رينو.',['marieClemenceOllierBionazMarriageParis1908','marcelleParisDistrict13Index','marcelleOlivierScagliaMarriage1909']],
      ['مارسيل ماري أوليف في عقد الدائرة السادسة','يعيّن العقد ٤٥ جاك شارل أنطوان جان دوري زوجًا لها في ٢٠ كانون الثاني ١٩٠٩. يوافقه هامش قيد ميلادها ومدخل الزوج في الفهرس، بينما يذكر مدخلها يوم ٣٠. وفاتها المؤرخة في لا غارد سنة ١٩٨٦ تستبعد مطابقتها بمارسيل زوجة رضا في الرواية الدمشقية.',['marcelleOliveDuretParisMarriage1909','marcelleDuretParisSixthMarriageTable','marcelleParisSixthMarriageTable','marcelleOliveBirthParis1887','marcelleOliveDeathInsee1986']],
      ['دليل الصيادلة وملفات الدراسة','رُوجع موضع الألقاب القريبة في قائمة متدرّبي الصيدلة في مستشفيات باريس حتى ١٩٠٧. لم يظهر اسم مارسيل في هذا الموضع. ويعيّن فهرس الأرشيف الوطني مجموعات ملفات كلية الصيدلة.',['marcelleParisPharmacyInterns1908','marcelleParisPharmacyArchives']],
      ['محاضر المسابقة والتعيين','يفهرس أرشيف المستشفيات محاضر التعيين 679 FOSS وسجلات المسابقة 761 FOSS 10–28. وفي معجم مزاولي الصيدلة بباريس يظهر في موضع Olivier اسم أوجين جوزف. بقي الوصول إلى نتيجة اسمية لملف مارسيل غير متاح أثناء المراجعة.',['marcelleParisHospitalNominationArchive','marcelleParisPharmacyDebarre1925']],
      ['أوجيني ماروم وقيود أسرة الصيدلي أوليفييه | بحث مفتوح','تسمّي صورة قيد ولادة أوجين جوزف أوليفييه أوجيني جوليت ماروم أمًّا له. ويذكر عقده في فيلديو لو شاتو أنه صيدلي مقيم في باريس. تتطلب مطابقة أوجيني في رواية بوبس مع هذه الأسرة الفرنسية وثيقة تُعيّن مارسيل وأهلها.',['olivierDuclairBirth1873','olivierPerineauMarriage1901','olivierMarommeDuclairMarriage1870','bobesRidaAcademyLecture']],
      ['سجلات قنصلية للفترة','يفهرس أرشيف نانت مجلدات الولادة وإعلانات الزواج في القسطنطينية حول فترة الانتقال التي ذكرها بوبس. وتعرض بطاقتا الأرشيف الهولندي وصف ملف حلب وملف المصالح الفرنسية من دون صور الوثائق.',['marcelleConstantinopleCivilRegisters','marcelleDutchAleppoInventory','marcelleDutchFrenchCivilInventory']],
      ['رحلة حلب في نصّي بوبس وقباني','يذكر بوبس وفاة مارسيل ودفنها في حلب، وإقامة جدّتها أوجيني وعدنان في فندق بارون. ويضع العرض الصحفي خبر الوفاة في سنة ١٩١٨. ويذكر قباني سفر رضا مع طفلين وجدّتهما الكبرى في رحلة العودة إلى دمشق.',['bobesRidaAcademyLecture','saidMarriageBobesReading','saidKabbaniAleppoReturnPreview']],
      ['موضع البحث عن ولادة عدنان','يدرج فهرس النسخ القنصلية الفرنسية لدمشق سنة ١٩١٣، سنة ولادة عدنان في قائمة الخريجين. ويصف فهرس الأصول تولّي قنصلية إسبانيا أحوال الفرنسيين خلال السنوات التالية.',['saidAdnanMedicalGraduates1939','saidDamascusConsularCopies1913','saidDamascusConsularPrimata56EC']],
      ['موضع البحث عن رسم الاسم الفرنسي','يفهرس أرشيف نانت سجل الفرنسيين في دمشق لأوائل ١٩١٤، وملف قيود القنصلية الإسبانية من آذار ١٩١٨. يذكر الوصف وجود صورة تعريفية لكل قيد في الملف الثاني وبعض الوثائق المرفقة. يتطلب التحقق من ورود اسمَي مارسيل وأوجيني معاينة أصل السجل.',['marcelleDamasFrenchRegistration1914','marcelleDamasSpanishProtection1918']]
    ]},
  {id:dalati,title:'بهيرة وسعيد الدالاتي وصلتهما بآل القوتلي',
    aliases:['آل الدالاتي','بيت الدالاتي','الدالاتي','بهيرة الدالاتي','سعيد الدالاتي','Dalati'],
    summary:'مدخل لبهيرة بنت سعيد الدالاتي، وزواجها من شكري القوتلي، وعملها العلني في دمشق.',
    places:[midan,'bayt-quwatli',city],articles:priorityFamilyStudies.filter(study=>study.families.includes(dalati)).map(study=>study.id),claims:[
      ['مصاهرة مسندة إلى خبر مؤرخ','تحيل الترجمة في خبر زواج بهيرة وشكري القوتلي إلى عدد صحيفة اليرموك المؤرخ في ٢ كانون الأول ١٩٢٧.',['bahiraDalatiBiography']],
      ['اسم الأب في موسوعة الأسرة','تصرح ترجمة سعيد الدالاتي بأن بهيرة ابنته. ويمثل اسم سعيد هنا الاسم الشخصي للأب.',['saidDalatiMidanBiography']],
      ['نشاط عام في سجل الصحافة','تفرد المادة التاريخية خبرًا لزيارة بهيرة المشافي والمشاركة في اجتماع الهلال الأحمر النسائي في حزيران ١٩٤٥.',['bahiraDalatiJuneHospitals1945']]
    ]},
  {id:bayhum,title:'بيت محمد جميل بيهم ومصاهرته لآل العابد',
    aliases:['محمد جميل بيهم','آل بيهم','بيت بيهم','نازك العابد','Nazik al-Abid','Muhammad Jamil Bayhum'],
    summary:'مدخل لمصاهرة بيهم والعابد وما ورد عن عمل نازك وزوجها المدني في بيروت.',
    places:[city],articles:['nazik-abid-jamil-bayhum-damascus-beirut'],claims:[
      ['زواج مسمّى في مصدرين','تذكر الترجمة والدراسة زواج نازك العابد ومحمد جميل بيهم في ١٩٢٩.',['nazikBayhumDamascusBeirut','nazikBayhumAssociationStudy']],
      ['صلة مدنية موثقة بالمراجع','تتبع موسوعة المركز العربي نشاط نازك في دمشق بالإحالة إلى صحافة عصرها؛ وتعرض الدراسة تعاون الزوجين في بيروت.',['nazikAbidArabicaBiography','nazikBayhumAssociationStudy']]
    ]},
  {id:mamish,title:'خيرية ماميش وصلتها بآل سعيد الإيتوني',
    aliases:['خيرية ماميش','خيرية خانم ماميش','خيرية خليل ماميش','آل ماميش','Khayriya Mamish'],
    summary:'مدخل لزوجة رضا سعيد في عروض سيرته، يثبت قراءة الاسم ويبيّن ما يلزم لتعيين والدها.',
    places:[city,'latakia-mamish-ituni-family-origin'],articles:['khayriya-mamish-rida-said-marriage-1925'],claims:[
      ['مصاهرة خيرية في سيرة رضا سعيد','تسمّي نبذة الناشر خيرية خانم ماميش من اللاذقية وتذكر أنها عرفت رضا في عيادته حين زارتها مع أختها. وتؤرخ نبذة الناشر زواجهما سنة ١٩٢٥، وترد الصيغة الثلاثية خيرية خليل ماميش في الأسبوع الأدبي.',['saidKabbaniJadawelPublisherSynopsis','saidQabbaniWatanNotice','saidQabbaniFamilyReview']],
      ['تعيين الأب قيد التحقيق','تقرأ صفحة الأسبوع الأدبي اسمها خيرية خليل ماميش. ويرد الاسم خليل ماميش في وصف صورتين من اللاذقية، إحداهما لجنازة سنة ١٩٣٦.',['saidQabbaniFamilyReview','mamishLatakiaAlbumJune1926','mamishKhalilFuneral1936']]
    ]},
  {id:adnan,title:'عدنان بن رضا سعيد الأيتوني في سجل خريجي الطب',
    aliases:['عدنان سعيد','عدنان رضا سعيد','عدنان سعيد الأيتوني','عدنان سعيد الإيتوني','Adnan Rida Said'],
    summary:'بطاقة تصل قائمة خريجي الطب بسيرة رضا سعيد وفهرس مطبوعات جامعة دمشق. وتعين نوع الشاهد لاسم كل من الوالدين ولمهنة عدنان.',
    places:[medical,city],articles:priorityFamilyStudies.filter(study=>study.families.includes(adnan)).map(study=>study.id),claims:[
      ['اسم الأب في قائمة الخريجين','يسمي السطر الثامن عدنان بن رضا سعيد الأيتوني، من مواليد دمشق عام ١٩١٣.',['saidAdnanMedicalGraduates1939']],
      ['الأم | ثقة متوسطة','يسمّي عرض كتاب صباح قباني مارسيل أمًّا لعدنان. ويذكر تقرير سنة ٢٠١٠ أن عدنان ورفيق ابنا الزوجة الفرنسية.',['saidQabbaniFamilyReview','saidDhahabiFamilyReport2010']],
      ['صورة الكلية | ١٩٥٣–١٩٥٤','يسمّي شرح الصورة عدنان رضا سعيد بين أساتذة كلية الطب مع خريجي تلك السنة. يظهر في الصف الأمامي، الثالث عشر من اليمين.',['saidAdnanFacultyPhoto1954']],
      ['كتاب مثبت في فهرس الجامعة','ينسب الفهرس الجزء الثاني من الوجيز في أمراض العين إلى عدنان رضا سعيد، بمساعدة جوزيف قنوح، سنة ١٩٦١.',['adnanSaidEyeBookUniversityCatalogue']],
      ['اختصاص وتدريس منقولان عن الصواف','تذكر مادة بيت الإيتوني أن عدنان تخصص في الأمراض العينية ودرّس في كلية الطب.',['saidItuniAwqaf']]
    ]},
  {id:zul,title:'آل ذو الغنى في الميدان الدمشقي',aliases:['ذو الغنى','ذوالغنى','ذي الغنى','ذو الغنا','آل ذو الغنى','Zoulghina','Dhū al-Ghanī','محمد علي ذو الغنى','محمد بن سليمان ذو الغنى','أمينة ذو الغنى','عائشة ذو الغنى','قشاط'],
    summary:'دليل لبيوت من الأسرة في الميدان، يربط تجارة الحبوب وحرفة التريكو والتعليم بروايات الأسرة ووثائقها المصورة.',
    places:[midan,jazmatiyya,'housh-al-burj-dhul-ghina-midan','al-harra-dhul-ghina-lakud','damascus-tawjih-islamic-institute','abu-ayyub-mosque-zahira','al-asruniyeh','busra-dhul-ghina-grain-market','musayfira-dhul-ghina-grain-shop','khirbet-ghazaleh-dhul-ghina-market'],
    articles:[...priorityFamilyStudies.filter(study=>study.families.includes(zul)).map(study=>study.id),'dhul-ghina-busra-and-musayfira-two-grain-shops','dhul-ghina-khirbet-ghazaleh-grain-corridor','dhul-ghina-tawjih-institute-parttime-and-membership','ashrafiyya-association-signatories-rankusi-dhul-ghina-1953','amina-dhul-ghina-abu-ayyub-zahira-learning-circle','al-shibl-dhul-ghina-damascus-early-television-work','ayman-ahmad-dhul-ghina-damascus-oral-to-editorial-record','ayman-dhul-ghina-arnawut-damascus-amman-editorial-network'],claims:[
      ['رواية عائلية بأسماء الأطراف','تذكر التراجم محمد علي بن حسن، ومحمد بن عبد الرحمن، ومحمد بن سليمان، وتعين أدوارهم في التجارة والحرفة والتعليم.',['dhulGhinaAliFamilyBio','dhulGhinaTextileFamilyBio','dhulGhinaSulaymanBio']],
      ['الصورة العائلية وتعليقها المطبوع','تؤرَّخ الصورة في ٢٥ كانون الثاني ١٩٤٢. ويسمّي التعليق المطبوع محمد علي بن حسن وعبد الرحمن بن أحمد في صف الجلوس، ومحمد بن عبد الرحمن ومحمد بديع بن عبد الهادي بين الواقفين.',['dhulGhinaMidan1942Photo','sawwafDhulGhinaMidanPhoto108']],
      ['عمر سعيد بن خليل وابنه في تعليق صيف ٢٠٠٨','يسمي أيمن عمر سعيد بن خليل ذو الغنى وولده سامر في تعليق صورة مع أبي الوليد في حي المهاجرين. وتُراجع في ملف عمر أبوّة خليل واحتمال مطابقته مع المترجم خليل سعيد ذو الغنى.',[muhajirinCaption,'khalilDhulGhinaAuthorsLexicon']],
      ['مصدر التراجم في الموسوعة','ينسب الصوّاف صفحات أعلام ذو الغنى إلى دراسة أيمن ذو الغنى. ويضيف في الصفحة التالية ترجمة محمد عيد بن سعيد المرتبطة بمدرسة وقاية الأبناء في الميدان، وتسمية ابنه نذيرًا.',['sawwafDhulGhinaContributor123','sawwafMuhammadEidDhulGhina124','gharraaWiqayatSchoolStatement']],
      ['فرعا الميدان والحارّة','تضع المادة الرواة المتقدمين لبيت محمود بن محمد في الميدان، وتحيل إلى كتاب لكود القشعم في مصاهرات الحارّة بحوران.',['sawwafDhulGhinaBranches116','sawwafDhulGhinaBranches117','lakudAsiriyaMarriageHarra']],
      ['قرابة وردت في ترجمة عائلية','يذكر الحفيد حسيبة بنت أحمد ذو الغنى قشّاط أمًّا لمحمد علي، وتذكره الترجمة زوجًا لفاطمة الحموي. ويعين نص آخر أمينة ابنته زوجةً لمحمد بن سليمان.',['dhulGhinaAliFamilyBio','dhulGhinaSulaymanBio']]
    ]},
  {id:hamawi,title:'بيت فاطمة الحموي في شواهد آل ذو الغنى',aliases:['فاطمة الحموي','الحموي','آل الحموي','Fatima al-Hamawi'],
    summary:'بطاقة لفاطمة الحموي وصلتها ببيت محمد علي بن حسن ذو الغنى في الميدان كما تسميها رواية عائلية.',
    places:[midan],articles:['fatima-hamawi-dhul-ghina-1942-family-photo'],claims:[
      ['مسمّاة في شهادة حفيد','يذكر الحفيد فاطمة الحموي زوجةً لمحمد علي بن حسن ذو الغنى، وأمًّا لأبنائه المذكورين في الترجمة.',['dhulGhinaAliFamilyBio']],
      ['تعيين محدود للفرع','تتوفر صلة فاطمة ببيت زوجها في الرواية المنشورة. ويحتاج تعيين والدها ونطاق قرابتها في بيوت الحموي إلى قيد مستقل.',['dhulGhinaAliFamilyBio']]
    ]},
  {id:aliDhulGhina,title:'محمد علي بن حسن ذو الغنى في وفد الميدان ودفتر الحسابات',
    aliases:['محمد علي ذو الغنى','محمد علي زلغنة','محمد علي زلغنه','أبو أسعد ذو الغنى','محمد علي بن حسن بن محمود ذو الغنى'],
    summary:'ملف يجمع اسم تاجر الميدان في قائمة وفد ١٩٣٤ وورقة من حساباته وشواهد أسرته من قشّاط والحموي والشبل.',
    places:[midan,jazmatiyya,'busra-dhul-ghina-grain-market','musayfira-dhul-ghina-grain-shop',bawwabaCemetery],
    articles:['dhul-ghina-midan-grain-trade-and-jazmatiyya','fatima-hamawi-dhul-ghina-1942-family-photo','dhul-ghina-busra-and-musayfira-two-grain-shops'],
    claims:[
      ['الاسم في قائمة الوفد','ترد صيغة محمد علي زلغنه في الصف الرابع من العمود الرابع من اليمين. ويعيّنه حفيده عضوًا في وفد حي الميدان الذي قابل بدر الدين الحسني سنة ١٩٣٤. ويجمع الصوّاف لقبَي زلغنة وذو الغنى في الحاشية التي تسمي أعضاء الوفد.',['dhulGhinaAliMidanDelegation1934','dhulGhinaAbuShaarMidanDelegation','dhulGhinaAliFamilyBio']],
      ['دفتر الحسابات وتوقيع الحفيد','ينسب أيمن في تعقيب خطي مؤرخ في شباط ١٩٩٤ ورقة حسابات من سنة ١٣٦٠ هـ إلى جدّه محمد علي، ويوقّع بصيغة أيمن أحمد محمد علي ذو الغنى. يتفق التعقيب مع تسمية الأب والجد في ترجمته العائلية.',['dhulGhinaAliLedger1941','dhulGhinaAliFamilyBio']],
      ['الأب والأم | ثقة متوسطة','تسمي ترجمة الحفيد والتسمية المطبوعة للصورة محمد علي بن حسن. وتذكر ترجمة الحفيد حسيبة بنت أحمد ذو الغنى، المعروف بقشّاط، أمًّا له.',['sawwafDhulGhinaTextile118','sawwafDhulGhinaMidanPhoto108','dhulGhinaAliFamilyBio']],
      ['فاطمة الحموي والأولاد | ثقة متوسطة في المصاهرة','يسمّي الحفيد فاطمة الحموي زوجته، ويذكر بين أولادهما عائشة ومحمد أسعد وأمينة ومحمدًا المكنّى بأبي معروف وأحمد والد صاحب الترجمة. وتصل عائشة إلى آل الشبل، وأمينة إلى بيت محمد بن سليمان ذو الغنى.',['dhulGhinaAliFamilyBio','sawwafDhulGhinaFamilyScan','dhulGhinaSulaymanBio']],
      ['مواضع العمل','ترجع معرفة محلَّي الحبوب في بصرى الشام والمسيفرة ومحل الجزماتية إلى رواية الحفيد. وتضيء ورقة الحسابات جانبًا من عمله في أواخر حياته، ويبقى تعيين المحال على مستوى الموضع العام.',['dhulGhinaAliFamilyBio','dhulGhinaAliLedger1941']],
      ['الوصية والدفن','يسمّي الحفيد محمد الفرّا شاهدًا وناظرًا على وصيّة جدّه، ويؤرخ الوفاة إلى ١ تموز ١٩٤٢ في دمشق، والدفن إلى مقبرة البوابة في الميدان. يتحدد موضع الدفن على مستوى المقبرة.',['dhulGhinaAliFamilyBio','bawwabaCemeteryMidanGuide']]
    ]},
  {id:textile,title:'محمد بن عبد الرحمن ذو الغنى ومصاهرة الميدان',
    aliases:['محمد بن عبد الرحمن ذو الغنى','أبو الوليد ذو الغنى','الحاج المعمّر محمد ذو الغنى','عبد الرحمن بن أحمد ذو الغنى','أبو عمر ذو الغنى','محمود ذو الغنى'],
    summary:'تفهرس البطاقة النسب الوارد في سيرة أبي الوليد، وتربط بيت الميدان بتجارة الحبوب في حوران وحرفة التريكو.',
    places:[midan,'khirbet-ghazaleh-dhul-ghina-market'],
    articles:['maqsousa-dhul-ghina-midan-textile-marriage'],
    claims:[
      ['ثقة متوسطة في أبوّة عبد الرحمن','تسمي ترجمة أيمن أبا الوليد محمد بن عبد الرحمن، وتعيّن والده تاجر الحبوب عبد الرحمن بن أحمد أبا عمر.',['dhulGhinaTextileFamilyBio']],
      ['تسلسل الأجيال واختلاف اسم والد محمود','تقابل الرواية المطبوعة سلسلة عبد الرحمن بن أحمد بن محمود بن محمد في ترجمة أبي الوليد. وتزيد ترجمة عبد الله طالبًا بين محمود ومحمد. وفي المسودة المقروءة يقع طالب على غصن جانبي متصل بجزء مكتوب عليه محمود. يبقى تعيين الرجلين وترتيب الأبوة في هذا الموضع قيد التحقق.',['dhulGhinaTextileFamilyBio','sawwafDhulGhinaBranches116','dhulGhinaAbdallahPaternalLinePdf2','dhulGhinaTextileTreeSnapshot2013']],
      ['زوجتان وذرية في الشام والعراق','تذكر ترجمة الأسرة وطبعة الصوّاف زوجته الشامية وثمانية أبناء منها، وزوجته العراقية والذرية هناك. وتختلف الروايتان في اسم أسرة الزوجة الشامية. يسند أيمن بالتحديد لفظ مقصوصة، وفي صورة الصوّاف لفظ القصقص.',['dhulGhinaTextileFamilyBio','maqsousaSawwafWaqfeyaPage118','sawwafDhulGhinaContributor123']]
    ]},
  {id:maqsousa,title:'مقصوصة والقصقص في روايتَي مصاهرة آل ذو الغنى',aliases:['مقصوصة','مقصوصه','آل مقصوصة','القصقص','آل القصقص','كمال الدين مقصوصة','كمال مقصوصة','محمد عادل مقصوصة بن رمزي','Maqsousa','Maksousa'],
    summary:'يقابل المدخل رسم اسم أسرة زوجة محمد بن عبد الرحمن ذو الغنى بالشواهد المستقلة على اسم مقصوصة في الميدان وقيود دمشق ولندن.',
    places:[midan],articles:['maqsousa-dhul-ghina-midan-textile-marriage'],claims:[
      ['تعيين بيت الزوجة غير محسوم','تسمي ترجمة عام ٢٠١٢ آل مقصوصة، وتسمي طبعة موسوعة الصوّاف لعام ٢٠١٠ آل القصقص. ويحيل الصوّاف في الصفحات نفسها إلى دراسة عائلية لأيمن. بقي عقد الزواج أو اسم الزوجة واسم أبيها مطلوبًا.',['dhulGhinaTextileFamilyBio','maqsousaSawwafWaqfeyaPage118','sawwafDhulGhinaContributor123']],
      ['اسم مقصوصة في الميدان والكسوة','تثبت صورة الصفحة ٦١ من مذكرات سعيد حوّى رسم مقصوصة في اسم كمال الدين ووصفه بأنه من الميدان. وتتفق نسختا الدليل الصناعي على عنوان شركة مقصوصه التجارية في الكسوة الشرقية. تبقى صلة كمال الدين والمنشأة ببيت الزوجة قيد التحقق.',['kamalMaqsousaHawwaPrinted1987','maqsousaTextileIndustryArabic','maqsousaTextileIndustryDirectory']],
      ['محمد عادل بن رمزي | ثقة عالية في اسم الأب','يسمّي إعلان المحكمة الشرعية الرابعة في دمشق محمد عادل مقصوصة بن رمزي ويورد الاسم مختصرًا إلى عادل مقصوصة في صدر الإعلان. يثبت هذا رسم اللقب والأبوّة في هذا القيد.',['maqsousaRamziDamascusCourt2025']],
      ['اسم مقصوصة في لندن | المطابقة مفتوحة','تسمي استمارة تعيين المدير في سجل الشركات البريطاني Mohamad Maksousa سنة ٢٠٠٨. ويشير إعلان دمشق عن محمد عادل مقصوصة إلى لندن أيضًا. تحتاج المطابقة بين الشخصين إلى وثيقة تحمل الاسم الكامل بالعربية أو بالرسم اللاتيني.',['maqsousaLondonDirectorAppointment2008','maqsousaRamziDamascusCourt2025']]
    ]},
  {id:abuWalidHouseholds,title:'بيت أبي الوليد ذو الغنى وذريته في الشام والعراق',
    aliases:['أبو الوليد ذو الغنى','محمد بن عبد الرحمن ذو الغنى','أبناء أبي الوليد','ذرية ذو الغنى في العراق','بيت ذو الغنى والتريكو'],
    summary:'يوثّق الملف الرواية عن زوجتي محمد بن عبد الرحمن والذرية في الشام والعراق، ويفهرس حدود ما تسمّيه الشواهد.',
    places:[midan,'khirbet-ghazaleh-dhul-ghina-market'],articles:['maqsousa-dhul-ghina-midan-textile-marriage'],claims:[
      ['البيت الدمشقي','تسند الروايتان ثمانية أبناء إلى الزوجة الشامية. تذكر ترجمة أيمن آل مقصوصة، وترد صيغة آل القصقص في ص ١١٨ من طبعة الصوّاف. بقيت الأسماء الفردية للأم والأبناء بحاجة إلى قيد.',['dhulGhinaTextileFamilyBio','maqsousaSawwafWaqfeyaPage118']],
      ['البيت العراقي','تؤرخ الروايتان سفر أبي الوليد إلى العراق سنة ١٩٦٨ وتذكران عمله في النسيج وزواجه من عراقية وترك ذرية في العراق. بقيت تسمية الزوجة وتعيين محل إقامة البيت والذرية في العراق قيد البحث.',['dhulGhinaTextileFamilyBio','maqsousaSawwafWaqfeyaPage118']],
      ['طبيعة الروايتين','تحيل طبعة الصوّاف إلى دراسة عائلية لأَيمن ذو الغنى مصدرًا لصفحات الأعلام، وتضيف الترجمة المنشورة وصف مسودة مشجّر كتبها أبو الوليد. يُستفاد من النصين في ضبط القراءة، وتحتاج أسماء هذا الجيل إلى مصدر يسميها.',['sawwafDhulGhinaContributor123','dhulGhinaTextileFamilyBio','dhulGhinaTextileTreeSnapshot2013']]
    ]},
  {id:shibl,title:'فرع الشبل في الميدان وصلته بعائشة ذو الغنى',aliases:['ماجد الشبل','محمد عبد الله محمد الشبل','آل الشبل','بيت الشبل','عاطف الشبل','غالب الشبل','بشار الشبل','رحاب الشبل','صياح المصري','هدى التقي','ماجدة الشبل','شكران الشبل','سليمان بن عبد الله بن عبد المحسن الشبل','Al-Shibl'],
    summary:'يجمع شواهد صلة عائشة ذو الغنى وأولادها بالميدان، ويقابل مصاهرات فرع الشبل بحديث ماجد وصورة عائلية.',
    places:[midan,city],articles:['ayesha-dhul-ghina-and-majid-al-shibl-midan','al-shibl-dhul-ghina-damascus-early-television-work'],claims:[
      ['اسم الزوج في موسوعة الأسر','تسمي موسوعة الصواف عبد الله بن محمد الشبل زوجًا لعائشة في مادة ذو الغنى، وتذكر ماجد ضمن أولادها.',['sawwafDhulGhinaFamilyScan']],
      ['صورة من محفوظات الأسرة','يسمي أيمن عاطفًا وغالبًا وبشارًا من أبناء أخت أبيه في وصف صورة التقطها سنة ٢٠١٣. وتسمّي الحاشية أمّهم عائشة.',['dhulGhinaShiblFamilyPhoto2013','sawwafDhulGhinaFamilyScan']],
      ['اسم الأم في شهادة الأسرة','يسمي أيمن ذو الغنى عائشة بنت محمد علي ذو الغنى أمًّا لماجد. ويصف أحمد بصفة خال ماجد في بطاقة صورة ١١ آب ٢٠١٣. ويذكر ماجد في مقابلة أصل والدته الدمشقي.',['dhulGhinaAliFamilyBio','ahmadMajidFamilyPortrait2013','shiblFirstPersonDamascus']],
      ['الإخوة والأخوات وذرية سمر','تسمّي شهادة عبد الرحمن الشبيلي ثلاثة إخوة وثلاث أخوات لماجد. ويذكر ماجد في مقابلته ابنته سمر وحفيده ماجد. وتتصل هذه الشواهد بملف أسرة الجوهرجي وملف إخوة ماجد.',['shiblShubayliFamily2015','shiblOkazDaughterAndGrandson','majidJawharjiGrandfatherVoice2016']],
      ['سيرة صحافية ومقابلة شخصية','تسجل مصادر الشبل اسمه الرسمي محمد عبد الله محمد الشبل واسم الشهرة ماجد. وتصف انتقال أسرته من القصيم إلى دمشق. ويقول ماجد إن أباه عبد الله سمّاه محمدًا باسم جدّه.',['shiblMidanUneyzahBiography','shiblFirstPersonDamascus','sawwafDhulGhinaFamilyScan']],
      ['سليمان بنسب المشجّر | ثقة متوسطة في صلته بمحمد','يضع مشجّر عبد الرحمن بن سليمان الشبيلي محمداً بين سليمان وعبد الله في الفرع الواقع يسار الجذع. وتؤيد شهادة ماجد الطرف الأقرب من السلسلة بتسمية أبيه عبد الله وجدّه محمدًا.',['shiblFamilyTree1417','shiblFirstPersonDamascus']],
      ['تعيين سليمان شيخ العقيلات | ثقة محدودة','يسمّي النقل عن عبد الله بن يوسف الشبل سليمان بن عبد الله بن عبد المحسن. ويعضد المشجّر اسم سليمان في ذلك الجيل، بينما يبقى التحقق من اسم أبيه ومطابقته بشيخ العقيلات قيد البحث.',['shiblAlTayyibTribalEncyclopedia','shiblFamilyTree1417']]
    ]}
];

export const priorityFamilyEvents=[
  {year:'قبل ١٩٢٥ بحسب أحمد السعدي',label:'دراسة صادق حبنكة في مكتب أحمد وسليم اللبني',range:[1918,1924],refs:['labaniSaadiSadikPupil'],family:labani},
  {year:'١ نيسان ٢٠٠٨',label:'ورود ميّا رشاد بربير في علم وخبر تأسيس مؤسسة روافد في بيروت',range:[2008,2008],refs:['barbirMayaRawafed2008','umaymaWajihAyyubiFamilyNotice2015'],family:umaymaBarbir},
  {year:'٧ تشرين الثاني ٢٠١٨',label:'ورود ميّا رشاد بربير في علم وخبر تأسيس جمعية تكريم في بيروت',range:[2018,2018],refs:['barbirMayaTakreem2018'],family:umaymaBarbir},
  {year:'٢٦ رجب ١٤٣٢ هـ بحسب أيمن ذو الغنى',label:'حضور أحمد بن أيمن ذو الغنى مع أبيه مجلس محمد بن لطفي الصبّاغ في الرياض',range:[2011,2011],refs:['ahmadAymanSabbaghGathering2011'],family:ahmadAyman},
  {year:'١٩٣٤م بحسب كتاب الأسرة',label:'مولد فاطمة بنت عبد المجيد لكود في الحارّة',range:[1934,1934],refs:['lakudFatimaMuhammadAli49'],family:lakudBaytar},
  {year:'١١ شباط ١٩٧٩ بحسب كتاب الأسرة',label:'وفاة عبد المجيد بن مفضي لكود ودفنه في الحقلة بالميدان',range:[1979,1979],refs:['lakudAbdAlMajidSubhiya47','haqlaCemeteryMap'],family:lakudSubhiya},
  {year:'١٣ تموز ١٩٢٠ بحسب كشف الخريجين المنقول',label:'ورود وجيه الأيوبي في قائمة خريجي المعهد الحقوقي في دمشق',range:[1920,1920],refs:['wajihAyyubiDamascusLawRoll1920'],family:wajihDamascus},
  {year:'١٢٥٠ هـ بحسب البيطار',label:'بدء خدمة عطا الله الأيوبي الجد في محكمة الباب',range:[1834,1835],refs:['ayyubiBitarAtaAllah1282','ayyubiSawwafAnsari328'],family:ayyubiEarlyHouse},
  {year:'آب ١٩٠٩ بحسب خبر المقتبس',label:'تعيين خليل أفندي الأيوبي في محكمة استئناف ولاية سورية',range:[1909,1909],refs:['ayyubiKhalilMuqtabas1909'],family:ayyubiKhalilSharq},
  {year:'٢٤ كانون الأول ١٩١٦',label:'إثبات خليل الأيوبي الأنصاري صاحبًا للامتياز في العدد ٢٠ من جريدة الشرق',range:[1916,1916],refs:['ayyubiKhalilSharqMasthead20'],family:ayyubiKhalilSharq},
  {year:'١٣٣٥ هـ بحسب التراجم',label:'وفاة محمد سعيد الأيوبي رئيس كتّاب محكمة الباب وصاحب كتاب التراجم',range:[1916,1917],refs:['ayyubiMuhammadSaidZirikli142','ayyubiMuhammadSaidKahala38','ayyubiSawwafAnsari329'],family:ayyubiSaidHistorian},
  {year:'١٩٢٩ بحسب ألبوم الرحلة',label:'صورتا أسرة الأيوبي ووجيه بك مع طفلين في دمشق في مجموعة أوبنهايم',range:[1929,1929],refs:['wajihAyyubiOppenheimPhoto139','wajihAyyubiOppenheimPhoto140'],family:wajihDamascus},
  {year:'١٩٤٣م بحسب ذكريات عاصم',label:'زمالة عاصم البيطار وأحمد ذو الغنى في صفّ ثانوية جودة الهاشمي بدمشق',range:[1943,1943],refs:['asemBaytarAhmadSchoolMemoir'],article:'ahmad-dhul-ghina-science-classroom-and-textbooks'},
  {year:'٢١ أيلول ٢٠٠٥',label:'كلمة ندى عاصم البيطار عن أبيها وأسرتها في حفل تأبينه بمجمع اللغة العربية بدمشق',range:[2005,2005],refs:['asemBaytarMemorialProgramme2005','asemBaytarNadaFamilySpeech'],family:asemFamily},
  {year:'٢٢ أيلول ٢٠١٥',label:'نشر نعي أميمة الأيوبي في بيروت وإعلان الصلاة عليها في جامع الخاشقجي',range:[2015,2015],refs:['umaymaWajihAyyubiFamilyNotice2015'],family:umaymaAyyubi},
  {year:'١٦ آذار ٢٠١٦',label:'نشر إعلان أمانة السجل العقاري في المتن وفيه صيغة اسم أميمة محمد وجيه الأيوبي',range:[2016,2016],refs:['umaymaAyyubiMetnRegistry2016'],family:umaymaAyyubi},
  ...araqsoosiEvents,
  ...wattarEvents,
  ...hallaqEvents,
  ...daoudiJerusalemEvents,
  {year:'١٩٢٠م بحسب الفهرس الطبي',label:'درجة الدكتور في الطب لضياء ماميش في بيروت',range:[1920,1920],refs:['diyaMamishMidEastMed','misbahMamishBulletin1947'],family:diyaMamish},
  {year:'١٩٢٢م بحسب شرح الصورة',label:'إصدار شفيق ماميش وجميل عقيلي صورة دار محمد مواهب الأزهري باللاذقية',range:[1922,1922],refs:['shafiqMamishAzhariHouse1922'],family:shafiqMamish},
  {year:'٩ آذار ١٩٤٤ بحسب شرح الصورة',label:'ظهور مبنى منسوب إلى مصباح ماميش في صورة زيارة القوتلي إلى مدرسة الفرير في اللاذقية',range:[1944,1944],refs:['misbahMamishLatakiaQuwatli1944'],family:misbah},
  {year:'١٩٤٧م بحسب الفهرس الطبي',label:'عمل الطبيب ضياء ماميش في اللاذقية',range:[1947,1947],refs:['diyaMamishMidEastMed','misbahMamishBulletin1947'],family:diyaMamish},
  {year:'١ كانون الأول ١٩٤٨',label:'ورود جميل ماميش في مرسوم منح وسام الاستحقاق السوري رقم ٢٥٤٦',range:[1948,1948],refs:['jamilMamishDecree2546'],family:jamilMamish},
  {year:'١٩٥١م',label:'تسمية الصيدلي مصباح ماميش في صورة فرع الهلال الأحمر في اللاذقية',range:[1951,1951],refs:['misbahMamishRedCrescent1951','misbahMamishRedCrescent1942'],family:misbah},
  {year:'١٩٥٥م بحسب شرح الصورة',label:'تسمية الدكتور ضياء ماميش وخيرات ماميش في صورة جماعية من اللاذقية',range:[1955,1955],refs:['mamishDiyaLatakiaPhoto1955'],family:diyaMamish},
  {year:'٢٥ شباط ١٩٥٤',label:'موافقة محافظة دمشق على طلب تأليف جمعية دار الحديث التي وقّع في وثائقها محمد ذو الغنى',range:[1954,1954],refs:['ashrafiyyaAssociationApproval308','ashrafiyyaFoundersSignatures307'],family:muhammadSulayman},
  {year:'أيلول ٢٠٠٣',label:'افتتاح مركز رضا سعيد للمؤتمرات في مبنى المستشفى الوطني القديم بعد ترميمه',range:[2003,2003],refs:['waficSaidDamascusDoctorate2005','damascusUniversityGuideConference2010'],article:'rida-said-namesake-conference-centre-damascus-2025'},
  {year:'٢٧ شباط ٢٠١١',label:'افتتاح مبنى رئاسة جامعة دمشق ومدرجها بعد ترميم موّله وفيق رضا سعيد',range:[2011,2011],refs:['waficSaidMadrajInauguration2011'],article:'wafic-said-oxford-business-school-damascus-education-links'},
  {year:'١ تموز ١٩٤٢ بحسب الحفيد',label:'وفاة محمد علي ذو الغنى ودفنه في مقبرة بوابة الله في الميدان',range:[1942,1942],refs:['dhulGhinaAliFamilyBio','bawwabaCemeteryMidanGuide'],family:aliDhulGhina},
  {year:'١٩٦٣م',label:'ذكر محمد الفرّا في توقيعات شهادة معهد التوجيه الإسلامي بحسب إفادة محمد رجب النعيمي',range:[1963,1963],refs:['farraNuaimiCertificate1963','farraHabannakaMemoir121'],family:farra},
  {year:'آب ١٩٨١',label:'أديب ورياض الداودي في قائمة الوفد السوري إلى مؤتمر قانون البحار في جنيف',range:[1981,1981],refs:['daoudiRiadAdibDelegation'],family:'adib-hashim-daoudi-damascus-diplomacy'},
  {year:'١٩٧٩ و١٩٨١',label:'مشاركة وديعة قدورة خرطبيل في دورتين للمجلس الوطني الفلسطيني في دمشق',range:[1979,1981],refs:['daoudiWadiaPalquest'],family:'wadia-qaddura-adib-khartabil-and-daoudi'},
  {year:'٢٠٠٢م',label:'بدء رئاسة رياض الداودي للجامعة الافتراضية السورية وفق السيرة المودعة لدى الأمم المتحدة',range:[2002,2002],refs:['daoudiRiadUNCurriculum2006'],family:'riad-rashad-daoudi-damascus'},
  {year:'١٤ نيسان ٢٠٠٧',label:'نشر نعي وديعة قدورة خرطبيل في بيروت وتسمية ابنتها أمل زوجة السفير أديب الداودي',range:[2007,2007],refs:['daoudiWadiaNotice2007'],family:'wadia-qaddura-adib-khartabil-and-daoudi'},
  {year:'١٣٠٠ هـ بحسب شهادة محمد العسافي',label:'زواج حمد العسافي من دلول بنت حمد الشماس في الزبير',range:[1882,1883],refs:['shubayliGhumlasAssafiParents192','shubayliGhumlasShahaMarriage193'],family:shahaAssafi},
  {year:'١٣٠٥ هـ بحسب شهادة أخيها',label:'ولادة شاهة بنت حمد العسافي في بغداد',range:[1887,1888],refs:['shubayliGhumlasShahaMarriage193'],family:shahaAssafi},
  {year:'جمادى الآخرة ١٣١٣ هـ',label:'قيد حمد الحمّاد الشبل في حساب تجارة عنيزة',range:[1895,1895],refs:['shiblHamadTradePrinted138'],family:shiblHamad},
  {year:'١٣٢٠ هـ بحسب شهادة أخيها',label:'زواج شاهة بنت حمد العسافي من محمد بن سليمان الشبيلي',range:[1902,1903],refs:['shubayliGhumlasShahaMarriage193'],family:shahaAssafi},
  {year:'٣ و١١ ذي القعدة ١٣٢٢ هـ',label:'أمر القبض على حمد الحمّاد في البصرة ثم ترحيله عن طريق بغداد',range:[1905,1905],refs:['shiblHamadBassam1322','shiblHamadIbnIsa158','shiblHamadDhukayr391'],family:shiblHamad},
  {year:'١٦ ربيع الآخر ١٣٢٣ هـ',label:'نشر مراسلات العفو التي سمّت سليمان الشبيلي وابنه محمدًا في المنار',range:[1905,1905],refs:['shubayliManarPardon306'],family:shubayliSulayman},
  {year:'٣٠ أيلول ١٩٠٦',label:'تقرير نوكس عن قول مبارك الصباح بشأن وكيل بيت الشبيلي في قونية',range:[1906,1906],refs:['shiblKnox380Konya1906','shiblHamadDhukayr391'],family:shiblHamad},
  {year:'تشرين الثاني ٢٠١٤',label:'منصور جوهرجي يتسلّم تكريم جدّه ماجد الشبل في الرياض',range:[2014,2014],refs:['mansurJawharjiRiyadhAward2014','shiblRiyadhMemorialAffinity2014'],family:'samar-shibl-and-jawharji-family'},
  {year:'١٣١٩ رومي',label:'رضا سعيد في دفعة مدرسة الطب العثمانية، نحو ١٩٠٣–١٩٠٤',range:[1903,1904],refs:['ridaSaidOttomanMedicalRoster174','ridaSaidOttomanMedicalCohort179','ridaSaidOttomanCohortTevfik'],article:'rida-said-paris-hotel-dieu-and-damascus-return-1911'},
  {year:'١٩١١م',label:'عودة رضا سعيد إلى دمشق بعد تخصصه في طب العيون بحسب ترجمته',range:[1911,1911],refs:['ridaSaidParisMedicalTraining','saidMarriageBobesReading'],article:'rida-said-paris-hotel-dieu-and-damascus-return-1911'},
  {year:'١٩٤٥م بحسب الدراسة',label:'كلمة أسعد الحكيم في تأبين الدكتور رضا سعيد',range:[1945,1945],refs:['ridaSaidMemorialResearch1945','saidMemorialDateQaqarut'],family:said},
  {year:'٢٨ تشرين الأول ١٩٤٥ بحسب عدة تراجم',label:'التاريخ المرجّح لوفاة رضا سعيد في دمشق',range:[1945,1945],refs:['saidMemorialDateQaqarut','saidMarriageBobesReading','saidMemorialDateSyrianHistory','saidMemorialDateBornDamascus'],family:said},
  {year:'صيف ٢٠٠٨م بحسب التعليق',label:'لقاء عمر سعيد بن خليل وابنه سامر مع أبي الوليد وأيمن ذو الغنى في المهاجرين',range:[2008,2008],refs:[muhajirinCaption],family:umarKhalil},
  {year:'٤ شوال ١١٨٠ هـ',label:'وفاة أحمد السعيد المرادي ودفنه في مدرسة أسرته في سوق صاروجا',range:[1767,1767],refs:['muradiSulkAhmadDeath'],family:'umm-al-khayr-khadija-minini-ahmad-said-muradi'},
  {year:'١٥ حزيران ١٩٢٣',label:'صدور قرار تأسيس الجامعة السورية رقم ١٣٢',range:[1923,1923],refs:['syrianUniversityFederalBulletin132'],article:'rida-said-medical-institute-to-university-1920-1923'},
  {year:'١ تموز ١٩٢٣',label:'بدء مدة رئاسة رضا سعيد للمعهد الطبي العربي بموجب القرار رقم ١٤٤',range:[1923,1923],refs:['rizaFederalBulletin144'],family:said},
  {year:'٢٥ آب ١٩٢٣',label:'ذكر رضا سعيد أستاذًا للأمراض العينية في قرار اتحاد الدول السورية رقم ١٦٦',range:[1923,1923],refs:['rizaFederalBulletin166'],family:said},
  {year:'٢٧ آب ١٩٢٣',label:'تعيين رضا سعيد رئيسًا للجامعة السورية سنة واحدة بموجب القرار رقم ١٧٢',range:[1923,1923],refs:['rizaFederalBulletin172'],family:said},
  {year:'١٣١٦–١٣١٨ هـ',label:'محمد سعيد بك أميرلاي لفوج حلب الثامن والثلاثين في ثلاث دفعات من السالنامة',range:[1898,1901],refs:['muhammadSaidAleppoSalname30','muhammadSaidAleppoSalname31','muhammadSaidAleppoSalname32'],family:saidFather},
  {year:'١٢ نيسان ١٩٣٥ في البرنامج الأولي',label:'إدراج رضا سعيد في برنامج المؤتمر الطبي العاشر لخريجي الجامعة الأميركية في بيروت',range:[1935,1935],refs:['ridaSaidAubConferenceProgram1935'],family:said},
  {year:'١٧–٢١ حزيران ١٩٣٥',label:'المؤتمر الطبي الثامن في دمشق وخطاب رضا سعيد في افتتاحه',range:[1935,1935],refs:['ridaSaidCongressKurun1935','ridaSaidEighthCongressOpening1935','ridaSaidEighthCongressPhoto1935'],family:said},
  {year:'١٨ أيلول ١٩٩٤ بحسب التأشير',label:'قيد خروج الشريكة حزامه محمد رضا سعيد من شركة قباني إخوان بسبب الوفاة',range:[1994,1994],refs:['hazamaSaidEgyptCommercialGazette','hazamaSaidQabbaniCompanyGazette2023'],family:saidAunts},
  {year:'٢٢ شباط ١٩٣٦',label:'مرسوم إحالة رضا سعيد رئيس الجامعة السورية ورئيس معهد الطب على التقاعد',range:[1936,1936],refs:['ridaSaidRetirementDecree1936'],family:said},
  {year:'١٠ أيلول ١٩٩٢',label:'إجازة محمد بن درويش رمضان لعبد الله بن محمد بديع ذو الغنى',range:[1992,1992],refs:['dhulGhinaAbdallahRamadanIjaza1992'],family:badi},
  {year:'مطلع ٢٠٠٤ بحسب الترجمة',label:'زواج عبد الله ذو الغنى من ناهد بنت محمد الفاكهاني',range:[2004,2004],refs:['dhulGhinaRabiaMaternalLinePdf11','dhulGhinaAbdallahFamilyObituary2022','dhulGhinaAbdallahWeddingAlbum2004'],family:fakahani},
  {year:'محرّم ١٤٤٤ هـ',label:'إهداء عبد الله ذو الغنى في بيروت إلى أيمن أحمد ذو الغنى',range:[2022,2022],refs:['dhulGhinaAbdallahAymanDedication2022'],family:badi},
  {year:'٤ أيلول ١٩٢٣',label:'قرار إجازة رضا سعيد رئيس الجامعة السورية للذهاب إلى مصر',range:[1923,1923],refs:['rizaFederalBulletin177'],family:said},
  {year:'١٩٤٤ بحسب الترجمة',label:'وفاة محمد عيد بن سعيد ذو الغنى المرتبط بمدرسة وقاية الأبناء',range:[1944,1944],refs:['sawwafMuhammadEidDhulGhina124'],family:'muhammad-eid-dhul-ghina-wiqayat-al-abnaa'},
  {year:'١٩٢٤م',label:'ورود رضا سعيد في سجل نقابة ملاكي مياه الفيجة',range:[1924,1924],refs:['fijehWaterOwnersFirstBoardRida'],article:'rida-said-water-owners-fijeh-board-1924'},
  {year:'١٠ كانون الأول ١٩٢٤',label:'رضا سعيد للمعارف وعطا الأيوبي للعدلية في جدول تشكيل حكومة صبحي بركات',range:[1924,1924],refs:['ridaSaidPublicEducationCabinet1924','ayyubiCabinet1924Chronicle'],article:'rida-said-education-ministry-cabinet-december-1924'},
  {year:'١٣ تموز ١٩٤٣',label:'ورود صيغة محمد عطا الأيوبي بصفته رئيس الدولة ورئيس الحكومة في مرسوم الرسوم والطوابع',range:[1943,1943],refs:['ayyubiMuhammadAtaStampDecree1943'],family:'atta-al-ayyubi-damascus-statesman'},
  {year:'١٥ كانون الأول ٢٠٢٦',label:'نشر إعلان محكمة دوما الذي سمّى نعمت وأمينة ابنتي محمد عطا الله الأيوبي',range:[2026,2026],refs:['ayyubiDoumaCourtNotice255'],family:ayyubiDoumaHouse},
  {year:'أيلول–تشرين الأول ١٩١٨',label:'الأمير محمد سعيد الجزائري وعطا الأيوبي في الحكومة الانتقالية بدمشق',range:[1918,1918],refs:['ataAyyubiDohaBiography','jazairiAbdAlQadirBrotherDoha'],family:'muhammad-said-ali-al-hasani-jazairi'},
  {year:'١٨ شباط ١٩٢٥',label:'قرار تعيين كاظم الجزائري سكرتيرًا مترجمًا في ديوان رئاسة دولة سورية',range:[1925,1925],refs:['jazairiKazimDecree34February1925'],family:'kazim-al-jazairi-damascus-state-secretariat'},
  {year:'٢٠ حزيران ١٩٢٥',label:'قرار تعيين الأمير كاظم الجزائري سكرتيرًا خاصًّا لرئيس دولة سورية',range:[1925,1925],refs:['jazairiKazimDecree197June1925'],family:'kazim-al-jazairi-damascus-state-secretariat'},
  {year:'٣٠ نيسان ٢٠١٤',label:'نشر شهادة منيرة بنت الأمير سعيد الجزائري عن أسرتها في دمشق',range:[2014,2014],refs:['jazairiMuniraEchorouk2014'],family:'munira-bint-said-al-hasani-jazairi'},
  {year:'١٩٢٨م بحسب التقرير',label:'بناء قصر عطا الأيوبي في العفيف ونسبته إلى المهندس فرناندو دي أراندا',range:[1928,1928],refs:['ayyubiAfifPalace'],family:'atta-al-ayyubi-damascus-statesman'},
  {year:'٧ شباط ١٩٥٢',label:'المرسوم ١٩٨ بإحالة نصوح الأيوبي محافظ دمشق الممتازة على التقاعد',range:[1952,1952],refs:['ayyubiNasuhRetirementDecree1952'],family:'thurayya-and-nasuh-al-ayyubi-damascus'},
  {year:'٦ تموز ٢٠٠٥',label:'نشر نعي بيار فؤاد الخوري وورود اسم ناديا من بيت الأيوبي في إعلان الأسرة',range:[2005,2005],refs:['ayyubiNadiaPierreKhouryFamilyObituary2005'],family:nadiaNasuhAyyubi},
  {year:'٢٦ تشرين الثاني ٢٠١٣',label:'تصريح خليل الأيوبي في مقابلة بيروت بأن ناديا الخوري أخته',range:[2013,2013],refs:['ayyubiKhalilNadiaSiblingsInterview2013'],family:nadiaNasuhAyyubi},
  {year:'١٥ آب ٢٠١٦',label:'وفاة ناديا نصوح الأيوبي بحسب النعي العائلي',range:[2016,2016],refs:['ayyubiNadiaNasuhFamilyObituary2016','ayyubiNadiaNasuhDominiqueEdde2016'],family:nadiaNasuhAyyubi},
  {year:'١٩٥٢م',label:'إجازتا عاصم البيطار في الآداب والتربية كما في سجل المجمع',range:[1952,1952],refs:['asemBaytarAcademyLife'],article:'asem-bahja-al-baytar-midan-school-and-family-testimony'},
  {year:'١٩٦١–١٩٦٣م',label:'نشر مجلدات حلية البشر بتحقيق محمد بهجة البيطار',range:[1961,1963],refs:['baytarDamascusAcademyCentenary'],article:'abd-al-razzaq-al-baytar-grandson-and-hilya-edition-1961-1963'},
  {year:'١٧ حزيران ٢٠١٤',label:'نعي فاطمة قدرية حسين فوده في الأهرام وتسمية أولادها وصلتها ببيت سعيد',range:[2014,2014],refs:['qadriyaFoudaAhramNotice2014'],family:'qadriya-hussein-fouda-and-hassan-fouda'},
  {year:'١٠ أيار ١٩٢٤',label:'استجواب السيد فوده بك رئيس الوزراء سعد زغلول بشأن مفاوضات الجلاء عن مصر والسودان',range:[1924,1924],refs:['foudaSayyidHouse95','foudaSayyidMinutes1924'],family:foudaSayyidZahid},
  {year:'٢٨ نيسان ١٩٣٦',label:'فوز حسين فوده بك بالترشيح لمجلس الشيوخ عن دائرة السنبلاوين بالدقهلية',range:[1936,1936],refs:['foudaHusseinHouse179','foudaHusseinSenate503'],family:foudaParliament},
  {year:'٢١ آذار ١٩٤٢',label:'فوز حسن السيد فوده بالترشيح لمجلس النواب عن دائرة سنفا بالدقهلية',range:[1942,1942],refs:['foudaHassanHouse459','foudaHassanIndex600'],family:foudaParliament},
  {year:'٢٠١٢م',label:'استقبال زواج رشا سعيد وخالد خواجة في الأورانجري بفرساي',range:[2012,2012],refs:['versaillesSaidWeddingReport2012','orientLeJourSaidWedding2012'],family:rasha},
  {year:'١٩٩٦م',label:'بدء الدراسة في كلية سعيد لإدارة الأعمال بحسب تاريخ جامعة أكسفورد',range:[1996,1996],refs:['waficSaidOxfordSchoolHistory'],article:'wafic-said-oxford-business-school-damascus-education-links'},
  {year:'٢٠٠٤م',label:'طبعة أسرار العربية بتحقيق محمد بهجة وعاصم البيطار',range:[2004,2004],refs:['baytarTwoAsrarEditions'],article:'baytar-father-and-son-asrar-al-arabiyya-editions-1957-2004'},
  {year:'أواخر تشرين الثاني ١٩٢٧',label:'زواج بهيرة الدالاتي وشكري القوتلي بحسب خبر اليرموك المحال إليه',range:[1927,1927],refs:['bahiraDalatiBiography'],article:'bahira-dalati-shukri-quwatli-marriage-1927'},
  {year:'١٩٢٩م',label:'زواج نازك العابد ومحمد جميل بيهم بحسب ترجمتها والدراسة التاريخية',range:[1929,1929],refs:['nazikBayhumDamascusBeirut','nazikBayhumAssociationStudy'],article:'nazik-abid-jamil-bayhum-damascus-beirut'},
  {year:'٤ حزيران ١٩٤٥',label:'زيارة بهيرة الدالاتي جرحى قصف دمشق في مستشفيَين',range:[1945,1945],refs:['bahiraDalatiJuneHospitals1945'],article:'bahira-dalati-hospital-visits-june-1945'},
  {year:'١٩٤٦–١٩٥٠م',label:'دراسة أحمد ذو الغنى في كلية العلوم بحسب ترجمة ابنه',range:[1946,1950],refs:['ahmadDhulGhinaScienceBiography'],article:'ahmad-dhul-ghina-science-classroom-and-textbooks'},
  {year:'١٩٦١م',label:'صدور الجزء الثاني من الوجيز في أمراض العين لعدنان رضا سعيد في فهرس الجامعة',range:[1961,1961],refs:['adnanSaidEyeBookUniversityCatalogue'],article:'adnan-rida-said-ophthalmology-book-1961'},
  {year:'١٩٥٣–١٩٥٤م',label:'عدنان رضا سعيد في صورة أساتذة الطب مع خريجي الكلية',range:[1953,1954],refs:['saidAdnanFacultyPhoto1954'],family:adnan},
  {year:'١٩٢٥م',label:'زواج رضا سعيد وخيرية ماميش بحسب عرض كتاب صباح قباني',range:[1925,1925],refs:['saidQabbaniWatanNotice','saidMarriageBobesReading'],article:'khayriya-mamish-rida-said-marriage-1925'},
  {year:'١ شباط ١٩٥٠',label:'كتاب استقالة خيرات ماميش من مفوضية كشاف اللاذقية بحسب نص الخبر',range:[1950,1950],refs:['khayratMamishResignation1950','khayratMamishKhabarIssue1950'],family:'muhammad-khayrat-mamish-latakia-scouts'},
  {year:'١٩٣٦م',label:'جنازة خليل ماميش في اللاذقية بحسب تعليق الصورة العائلية',range:[1936,1936],refs:['mamishKhalilFuneral1936'],article:'khayriya-mamish-rida-said-marriage-1925'},
  {year:'٢٢ شباط ١٩٨٩',label:'إهداء نزار الداودي بخطّه إلى ابن أخته أيمن ذو الغنى',range:[1989,1989],refs:['nizarDaoudiDedication1989'],article:'ahmad-dhul-ghina-science-classroom-and-textbooks'},
  {year:'١٩٧٩–١٩٨٧م بحسب الترجمة',label:'عمل نزار الداودي في صحيفة تشرين وتحريره باب ما وراء الخبر',range:[1979,1987],refs:['sawwafDaoudiFamilyScan','nizarDaoudiMiddleBiographies203'],family:nizar},
  {year:'حزيران ١٩٨٩ بحسب وصف الصورة',label:'صورة نزار الداودي مع محمود الزعبي وفاروق الشرع في طهران',range:[1989,1989],refs:['nizarDaoudiTehranPhoto1989'],family:nizar},
  {year:'٢٤ آب ٢٠٠٥ بحسب الأوسط',label:'وفاة نزار ياسين الداودي في تأريخ محمد خير رمضان يوسف',range:[2005,2005],refs:['nizarDaoudiMiddleBiographies203','sawwafDaoudiFamilyScan'],family:nizar},
  {year:'١٩٣٨–١٩٣٩م',label:'إدراج عدنان بن رضا سعيد الأيتوني في قائمة خريجي الطب',range:[1938,1939],refs:['saidAdnanMedicalGraduates1939'],article:'adnan-rida-said-ituni-medical-graduates-1939'},
  {year:'١٩٦٨م بحسب الرواية',label:'انتقال أبي الوليد ذو الغنى للعمل في النسيج في العراق',range:[1968,1968],refs:['dhulGhinaTextileFamilyBio','maqsousaSawwafWaqfeyaPage118'],family:abuWalidHouseholds},
  {year:'١٨ تشرين الثاني ٢٠٢٥',label:'ورود اسم محمد عادل مقصوصة بن رمزي في إعلان قضائي من دمشق',range:[2025,2025],refs:['maqsousaRamziDamascusCourt2025'],family:maqsousa},
  {year:'١٩ تشرين الثاني ٢٠٢٥',label:'ورود اسم محمد ياسين بن عدنان ذو الغنى في إعلان محكمة قدسيا',range:[2025,2025],refs:['dhulGhinaYasinAdnanQudsayaCourt2025'],family:adnanDhulGhina},
  {year:'١٨ شباط ١٩٧٩ بحسب إفادة الحفيد',label:'وفاة مقرئ الميدان محمد سليم اللبني في رواية الأسرة',range:[1979,1979],refs:['labaniFamilyDeathDate2013','labaniBarmawiPupils289'],family:labani},
  {year:'٢٥ كانون الثاني ١٩٤٢',label:'صورة آل ذو الغنى في الميدان بحسب بطاقة المجموعة العائلية',range:[1942,1942],refs:['dhulGhinaMidan1942Photo','sawwafDhulGhinaMidanPhoto108','dhulGhinaAliFamilyBio'],article:'fatima-hamawi-dhul-ghina-1942-family-photo'},
  {year:'١٣٥٣ هـ / ١٩٣٤م بحسب الترجمة',label:'محمد علي زلغنه وأسماء من قويدر في قائمة وفد الميدان إلى بدر الدين الحسني',range:[1934,1934],refs:['dhulGhinaAliMidanDelegation1934','dhulGhinaAliFamilyBio','dhulGhinaAbuShaarMidanDelegation'],family:aliDhulGhina},
  {year:'١٩٤٠م',label:'ورود قويدر بن علي قويدر من الميدان في قائمة رحلة محمود ياسين إلى المدينة المنورة',range:[1940,1940],refs:['quwaydarYasinMedina225','quwaydarYasinAwqaf1940','quwaydarSawwafMuhammas230'],family:quwaydarAliHouse},
  {year:'١٩٩٥م بحسب الصوّاف',label:'وفاة حسن بن أديب قويدر، من أعضاء وفد الميدان مع محمد علي ذو الغنى',range:[1995,1995],refs:['quwaydarSawwafHasan228','dhulGhinaAliMidanDelegation1934'],family:quwaydarAdibHouse},
  {year:'١٣٩٠ هـ',label:'وفاة أحمد قويدر العربيلي، إمام دار الحديث بدمشق',range:[1970,1971],refs:['quwaydarAhmadDarHadith','quwaydarAhmadNathr84'],family:quwaydarArbin},
  {year:'٢٣ أيلول ٢٠٢١م',label:'نشر نعي عبد القادر قويدر في جامعة العلوم الإسلامية العالمية وتسمية ابنيه عبد الله ومحمد',range:[2021,2021],refs:['quwaydarWiseObituary2021'],family:quwaydarMidan},
  {year:'١٣٦٠ هـ بحسب تعقيب الحفيد',label:'ورقة حسابات منسوبة إلى محمد علي ذو الغنى في أرشيف الأسرة',range:[1941,1942],refs:['dhulGhinaAliLedger1941'],family:aliDhulGhina},
  {year:'١٩٥٣م',label:'مشاركة محمد بن سليمان ذو الغنى في تأسيس جمعية ومدرسة في العصرونية بحسب ترجمته',range:[1953,1953],refs:['dhulGhinaSulaymanBio'],article:'aminah-and-muhammad-sulayman-dhul-ghina-two-branches'},
  {year:'١٩٦٧م بحسب سيرة وفيق',label:'افتتاح مطعم Caravanserai في كنسينغتون في سياق عمل رفيق ووفيق سعيد في لندن',range:[1967,1967],refs:['waficSaidCaravanseraiBiography','hollingsworthSaidBrothersLondon','guardianSaidBrotherLondon'],article:'rafiq-rida-said-ituni-chemical-engineering-family-record'},
  {year:'ربع حزيران ١٩٦٩',label:'زواج وفيق سعيد وروزماري تومبسون في فهرس وستمنستر، ويرد يوم ١٤ حزيران في رواية صحفية',range:[1969,1969],refs:['waficSaidGROMarriage1969','annThompsonGROMarriage1969','hollingsworthSaidWeddingDay1969'],article:'said-ituni-education-family-foundation-1982'},
  {year:'١ تموز ١٩٧٢',label:'نتائج البكالوريا الجزائرية في قصاصة ناديا الداودي',range:[1972,1972],refs:['ahmadDhulGhinaNadiaLetter1972'],article:'ahmad-dhul-ghina-science-classroom-and-textbooks'},
  {year:'١٩٨٢م',label:'تأسيس مؤسسة كريم رضا سعيد بحسب سجلها المؤسسي',range:[1982,1982],refs:['saidFoundation1982History'],article:'said-ituni-education-family-foundation-1982'},
  {year:'١٩ تشرين الأول ٢٠١٣',label:'إلقاء وفيق رضا سعيد كلمة التعليم العالي في مؤتمر جسور بلندن',range:[2013,2013],refs:['jusoorProgrammeWaficSaid2013','waficSaidJusoorKeynote2013'],article:'wafic-said-oxford-business-school-damascus-education-links'}
];
