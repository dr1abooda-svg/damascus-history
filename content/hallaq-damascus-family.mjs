import { damascusCourtBook } from './fourteenth-batch-watermills.mjs';

const hub = 'hallaq-damascus-family';
const sanjari = 'muhammad-shah-qasim-hallaq-sanjari-midan';
const midanHasa = 'midan-tahtani-map-sector';
const aliBakri = 'ali-bakri-hallaq-damascus-scribe';
const qasim = 'qasim-salih-hallaq-qasimi';
const qasimiAncestors = 'abu-bakr-qasim-hallaq-qasimi-deir-atiyah';
const mustafa = 'mustafa-ali-qasim-hallaq-damascus';
const aliMustafa = 'ali-qasim-hallaq-father-of-mustafa';
const anaba = 'anaba-mosque-bab-sreija';
const aisha = 'aisha-fatima-dasuqi-qasim-hallaq';
const hasan = 'hasan-ahmad-jubayna-dasuqi';
const ahmadJubayna = 'ahmad-abd-al-qadir-jubayna-damascus';
const fatimaDasuqi = 'fatima-muhammad-dasuqi-jubayna';
const muhammadDasuqi = 'muhammad-muhammad-yahya-dasuqi-damascus';
const salihDasuqi = 'salih-muhammad-dasuqi-damascus';
const saidiyya = 'hallaq-qasimi-saidiyya-household';
const said = 'muhammad-said-qasim-hallaq-qasimi';
const jamal = 'jamal-al-din-hallaq-qasimi';
const zafir = 'zafir-jamal-al-din-qasimi';
const qasimChildren = 'qasim-hallaq-children-damascus';
const ahmadQasimi = 'ahmad-muhammad-qasimi-hallaq-awqaf';
const hassanMosque = 'hassan-mosque-qasr-al-hajjaj';
const newAqsabMosque = 'jdid-mosque-aqsab';
const saidChildren = 'muhammad-said-qasimi-children-damascus';
const fatimaQasimi = 'fatima-muhammad-said-qasimi';
const khalilAzm = 'khalil-asad-azm-qasimi';
const khayr = 'muhammad-qasim-khayr-al-din-al-qasimi';
const salah = 'salah-al-din-yusuf-al-qasimi';
const jamalChildren = 'jamal-al-din-qasimi-children-damascus';
const ghabbra = 'nazmiyya-qasimi-samih-ghabbra';
const fatimaAbuQura = 'fatima-abu-qura-jamal-al-din-qasimi';
const abdAlGhaniAbuQura = 'abd-al-ghani-muhammad-abu-qura-sinaniyya';
const moubayed = 'arabi-marwan-moubayed-damascus';
const munira = 'munira-qasimi-hasan-barakat-rifai';
const budayri = 'ahmad-budayri-hallaq-damascus';
const budayriFamily = 'budayri-hallaq-household-damascus';
const jibawiBrothers = 'yahya-ibrahim-yusuf-jibawi-shaghur';
const jibawiFamily = 'al-saadi-jibawi';
const ibnHashish = 'ahmad-hallaq-ibn-hashish-bab-al-barid';
const sulaymanHashish = 'sulayman-ibn-al-hashish-damascus-storyteller';
const glass = 'hallaq-qazzaz-glass-family';
const muhammad = 'muhammad-khalid-mustafa-hallaq-glass';
const ahmad = 'ahmad-hallaq-glass-shaghur';
const rashid = 'rashid-shadi-hallaq-nawfara-shadow-play';
const merchants = 'muhammad-hallaq-daqqaqin-merchants';
const industry = 'abd-al-qadir-hallaq-sons-bayt-sahm';
const akram = 'muhammad-akram-hallaq-mishkat-trade';
const tawfiq = 'tawfiq-hallaq-deir-atiyah-bab-tuma';
const khidr = 'khidr-yahya-ishaq-hallaq-damascus';
const yahyaKashk = 'yahya-ishaq-kashk-hallaq-damascus';
const habib = 'habib-umar-yusuf-hallaq-darayya';
const darayya = 'darayya';
const minbar = 'minbar-mosque-darayya';
const taha = 'taha-mosque-darayya';
const jewishQuarter = 'haret-al-yahud-damascus';
const hallaqCourtyard = 'hawsh-al-hallaq-jewish-quarter';
const fridayMarket = 'friday-market-hallaq-jewish-quarter';
const deirAtiyah = 'deir-atiyah-nabk-1317';
const daqqaqin = 'suq-al-daqqaqin-damascus';
const baytSahm = 'bayt-sahm-hallaq-industry';
const sinaniyya = 'suq-sinaniyya';
const babSharqi = 'bab-sharqi-glassblowing-workshop';
const shaghur = 'shaghur';
const nawfara = 'nawfara-cafe-damascus';
const qasimiStudy = 'damascus-adra-sand-glass-makers-qasimi';
const familyScan = 'https://archive.org/details/20260715_20260715_2101/page/';
const asbatScan = 'https://mc.dlib.nyu.edu/files/books/aub_aco000092/aub_aco000092_hi.pdf#page=';

const ajmiScan = 'https://archive.org/download/waq43800/43800.pdf#page=';
const ahmadAncestry = 'hallaqAhmadFamilyAccount1407';
const ahmadAncestryAttribution = 'hallaqAhmadFamilyAccountAttribution26';
const qasimiAncestryArticle = 'hallaqQasimiAlQaisiAncestry343';
const qasimHajjEdition = 'hallaqQasimHajjEdition2022';
const qasimSonBiography = 'hallaqSaidThaghrBasim27';
const qasimSonBirth = 'hallaqSaidThaghrBasimBirth28';
const qasimKuzbariIjaza = 'hallaqQasimKuzbariIjaza1252';
const qasimKuzbariDate = 'hallaqQasimKuzbariIjazaDate1252';
const qasimBajuriIjaza = 'hallaqQasimBajuriIjaza1270';
const qasimMuballatIjaza = 'hallaqQasimMuballatIjaza1270';
const qasimSawiIjaza = 'hallaqQasimSawiIjaza1266';
const qasimDalatiCatalog = 'hallaqQasimDalatiManuscript09757';
const ajmiQasimChildren = 'hallaqAjmiQasimChildren63';
const ajmiSaidChildren = 'hallaqAjmiSaidChildren65';
const ajmiEid = 'hallaqAjmiMuhammadEid66';
const ajmiKhayr = 'hallaqAjmiQasimKhayr70';
const khayrEdition = 'hallaqKhayrDamascusEdition1332';
const lettersScan = 'https://archive.org/download/FP53974/53974.pdf#page=';
const jamalKhayrLetter = 'hallaqJamalAlusiKhayrLetter122';
const jamalSalahLetter = 'hallaqJamalAlusiSalahLetter173';
const jamalHouseLetter = 'hallaqJamalAlusiSharedHouseLetter229';
const ghazziIjaza = 'hallaqHusaynGhazziIjaza1318';
const ajmiSalah = 'hallaqAjmiSalah91';
const ajmiSalahDeath = 'hallaqAjmiSalahDeath95';
const salahAlam = 'hallaqSalahZirikliAlam';
const salahHanna = 'hallaqSalahAbdallahHanna';
const ajmiDiya = 'hallaqAjmiDiya117';
const ajmiDiyaSon = 'hallaqAjmiDiyaSon125';
const ajmiMuslim = 'hallaqAjmiMuslim131';
const ajmiZafir = 'hallaqAjmiZafir139';
const ajmiAbdRahman = 'hallaqAjmiAbdAlRahman171';
const ajmiMuhammad = 'hallaqAjmiMuhammad173';
const ajmiMuhammadChildren = 'hallaqAjmiMuhammadChildren175';
const ajmiAhmad183 = 'hallaqAjmiAhmad183';
const ajmiAhmad184 = 'hallaqAjmiAhmad184';
const ajmiAhmad186 = 'hallaqAjmiAhmad186';
const ahmadIjaza = 'hallaqAhmadSibiniIjaza187';
const ahmadTatimma = 'hallaqAhmadTatimmatAlam61';
const ahmadDecree = 'hallaqAhmadAwqafDecree43';
const halabAwqafPreface = 'hallaqAhmadHalabAwqafPreface1947';
const ghurarScan = 'https://www.abdalaziz-alkhatib.com/uploads/blog_files/1602517639988688.pdf#page=';
const ghurarFamily = 'hallaqAhmadGhurar648';
const ghurarSons = 'hallaqAhmadGhurar649';
const ghurarOffice = 'hallaqAhmadGhurar650';
const ghurarRetirement = 'hallaqAhmadGhurar651';
const sanjariIbnTulun = 'hallaqSanjariIbnTulun189';
const sanjariIbnTulunEdition = 'hallaqSanjariIbnTulun224';
const newAqsabAwqaf = 'hallaqJdidAqsabAwqaf';
const newAqsabShihabi = 'hallaqJdidAqsabShihabi';
const hassanEncyclopedia = 'hallaqHassanMosqueArabicEncyclopedia';
const ajmiAbdGhani = 'hallaqAjmiAbdAlGhani188';
const ajmiBaytQasid = 'hallaqJamalBaytAlQasid199';
const zafirScan = 'https://archive.org/download/waq110915/110915.pdf#page=';
const zafirAncestry = 'hallaqZafirJamalAncestry20';
const zafirBirthHouse = 'hallaqZafirJamalBirthHouse22';
const zafirFatima = 'hallaqZafirFatimaAbuQura190';
const zafirFatimaMemory = 'hallaqZafirFatimaAbuQura191';
const zafirChildren = 'hallaqZafirChildren193';
const zafirMuniraDiary = 'hallaqJamalMuniraRifaiDiary195';
const zafirMuslim = 'hallaqZafirMuslim197';
const grandsonBio = 'hallaqMuhammadSaidGrandsonBiography';
const ghabbraTestimony = 'hallaqGhabbraNazmiyyaInterview';
const ghabbraDedication = 'hallaqGhabbraNazmiyyaDedication';
const qasimScan = 'hallaqSawwafQasimi75';
const talloScan = 'hallaqSawwafTallo472';
const asbatBranches = 'hallaqQasimiAsbatBranches63';
const asbatHasan = 'hallaqQasimiAsbatHasan80';
const asbatMuhammad = 'hallaqQasimiAsbatMuhammad69';
const asbatMuhammadLife = 'hallaqQasimiAsbatMuhammad74';
const asbatMuhammadMemoir = 'hallaqQasimiAsbatMuhammad75';
const asbatSalih = 'hallaqQasimiAsbatSalih76';
const asbatSalihMosques = 'hallaqQasimiAsbatSalih77';
const asbatDasuqiChain = 'hallaqQasimiAsbatDasuqiChain86';
const dahlawiMuhammad = 'hallaqDahlawiMuhammadDasuqi665';
const dahlawiSalih = 'hallaqDahlawiSalihDasuqi668';
const dahlawiSalihMosques = 'hallaqDahlawiSalihDasuqi475';
const jamalAutobiography = 'hallaqJamalAutobiographyTafsir';
const bitarSaid = 'hallaqBitarHilyatSaid';
const budayriManuscript = 'hallaqSajdiIbnBudayrManuscript';
const asbatAisha = 'hallaqQasimiAsbatMarriage78';
const asbatSaid = 'hallaqQasimiAsbatGrandmother79';
const asbatAttestation = 'hallaqQasimiAsbatAttestation';
const qasimAlam = 'hallaqQasimZirikliAlam';
const qasimCommentary = 'hallaqQasimRiyadCommentary';
const bukhariChain = 'hallaqJamalBukhariFamilyChain';
const saidAlam = 'hallaqSaidZirikliAlam';
const dictionary = 'hallaqQasimiCraftsCatalogue';
const craftsScan = 'https://archive.org/download/lis_ma63/lisanarb.com_ma6301.pdf#page=';
const journeyScan = 'https://archive.org/details/menhagmuslim-book-15565-0e852aad05eb/page/n';
const jamalKattaniIjaza = 'hallaqJamalKattaniFamilyIjaza59';
const jamalKattaniDate = 'hallaqJamalKattaniIjazaDate62';
const kattaniWitness = 'hallaqAbdAlHayyKattaniWitness143';
const kattaniIjazaCatalog = 'hallaqKattaniIjazaCatalogA396';
const azmLineageScan = 'https://mc.dlib.nyu.edu/files/books/princeton_aco002187/princeton_aco002187_lo.pdf#page=';
const azmCraftBiography = 'hallaqAzmQasimiCraftBiography209';
const azmCraftPreface = 'hallaqAzmJamalCraftPreface212';
const azmJourney = 'hallaqAzmJamalMedinaDiary17';
const rifaiJourney = 'hallaqRifaiJamalMedinaDiary18';
const dasuqiJourney = 'hallaqDasuqiJamalHadiyaDiary19';
const azmBrothersRegister = 'hallaqAzmAsadFamilyRegister93';
const azmChildrenRegister = 'hallaqAzmKhalilFamilyRegister107';
const azmMayorRegister = 'hallaqAzmAbdullahMayorRegister56';
const zafirBio = 'hallaqZafirArabicEncyclopedia';
const zafirEntry = 'hallaqZafirDhaylAlam';
const daily = 'hallaqBudayriDamascusDailyWorldcat';
const dailyEdition = 'hallaqBudayriDailyEditionCover';
const budayriBio = 'hallaqBudayriArabicEncyclopedia';
const maternalGlass = 'hallaqAhmadSalonQazzaz2022';
const glassAP = 'hallaqAhmadAssociatedPress2024';
const glass1969 = 'hallaqAhmadSanaWorkshop1969';
const glassAFP = 'hallaqMuhammadGlassAFP2020';
const glassXinhua = 'hallaqMuhammadGlassXinhua2023';
const glassPhoto = 'hallaqAhmadUnescoNominationPhoto';
const glassName = 'hallaqAhmadMahmoudIndustryCaption';
const glassMahmoudInterview = 'hallaqAhmadAndMahmoudTheNational2026';
const glassMuayyad2010 = 'hallaqAhmadAndMuayyadAnnabaa2010';
const glassAkhbar2019 = 'hallaqMuhammadAbuNaeemAlAkhbar2019';
const glassSharedWorkshop = 'hallaqAhmadMuhammadAlMayadeenSpanish';
const glassMuhammadWorkshop = 'hallaqMuhammadAbuNaeemMashgal';
const glassNaeem = 'hallaqMuhammadMahmoudNaeemArtisanDirectory';
const glassMuhammad1969 = 'hallaqMuhammadHallaqEremWorkshop1969';
const glassWorkshopVisit = 'hallaqAhmadGlassAlMayadeen';
const rashidEarlyInterview = 'hallaqRashidAlBayan2007';
const rashidIfpo = 'hallaqRashidBaybarsIfpo';
const rashidName = 'hallaqRashidSaeedSyrianBook';
const rashidAP = 'hallaqRashidSyriaAP2014';
const shadiInterview = 'hallaqShadiShadowInterview2018';
const shadiConsent = 'hallaqShadiSignedUnescoStatement2016';

const tabaqat = 'https://thahabi.org/book/22765/read/';
const mustafaTabaqat = 'hallaqQasimiMustafaTabaqat107';
const mustafaTeaching = 'hallaqQasimiMustafaTeaching108';
const mustafaDeath = 'hallaqQasimiMustafaDeath110';
const mustafaLetter = 'hallaqAlusiMustafaLetter157';
const mustafaMuqtabas = 'hallaqMustafaMuqtabas716';
const mustafaMeeting = 'hallaqJamalMustafaAnaba50';
const mustafaCousinReport = 'hallaqMustafaCousinAlquds';
const anabaAwqaf = 'hallaqAnabaAwqafDirectory';
const anabaStreet = 'hallaqAnabaBabSreijaStreet';
const moubayedAccount = 'hallaqMoubayedSurnameAccount2019';
const moubayedAdvertisement = 'hallaqArabiMoubayedAdvertisement1937';
const moubayedDirectory = 'hallaqArabiMoubayedDirectory294';
const moubayedFather = 'hallaqSamiMoubayedMyFather2020';
const moubayedMarwanBiography = 'hallaqMarwanArabiMoubayedBiography2020';
const moubayedTinning = 'hallaqMoubayedTinningSyrianBook';
const abuQuraCourt = 'hallaqAbuQuraMidanCourt266';
const hasanTabaqat = 'hallaqHasanJubaynaTabaqat21';
const jubaynaPublication = 'https://assets.usul.ai/pdfs/-aH7eVkJWt.pdf#page=';
const jubaynaSelfName = 'hallaqHasanJubaynaSelfName';
const jubaynaIjaza = 'hallaqHasanJubaynaIjaza49';
const jubaynaIjazaDate = 'hallaqHasanJubaynaIjaza51';
const jubaynaIjazaImage = 'hallaqHasanJubaynaIjazaFacsimile26';
const jubaynaMigration = 'hallaqJubaynaAleppoMigration24';
const jubaynaBitar = 'hallaqHasanJubaynaBitar497';
const qasimShattiBirth = 'hallaqQasimShatti194';
const qasimShattiMosques = 'hallaqQasimShatti195';
const qasimShattiChildren = 'hallaqQasimShatti197';
const merchantsInterview = 'hallaqDaqqaqinMerchantsInterview2020';
const merchantsPrint = 'hallaqDaqqaqinMashhadIssue17';
const merchantsBoard = 'hallaqAlBadiaBoard';
const daqqaqinEntry = 'hallaqDaqqaqinShihabi';
const daqqaqinStreet = 'hallaqDaqqaqinAlkhabar2021';
const industryDirectory = 'hallaqAbdAlQadirIndustryDirectory';
const industryMedical = 'hallaqAbdAlQadirSmpDirectory';
const industryChamber = 'hallaqMuhammadAkramIndustryChamber';
const industryAkram = 'hallaqMuhammadAkramManhom';
const industryKhalid = 'hallaqKhalidAbdAlQadirManhom';
const industryMahmoud = 'hallaqMahmoudAbdAlQadirManhom';
const akramInterview = 'hallaqAkramBuzuriyyaInterview';
const akramGs1 = 'hallaqAkramMishkatGs1';
const lexterApplication = 'hallaqLexterJordanApplication131342';
const lexterAssignment = 'hallaqLexterJordanAssignment131342';
const budayriApprenticeship = 'hallaqSajdiIbnBudayrApprenticeship';
const budayriHousehold = 'hallaqBudayriHousehold1155';
const budayriOwnership = 'hallaqBudayriWetzstein745Ownership';
const budayriMother = 'hallaqBudayriMotherShawwal1155';
const budayriMustafa = 'hallaqBudayriMustafaZaynab1165';
const budayriSajdiChildren = 'hallaqBudayriSajdiChildren71';
const budayriMuhammad = 'hallaqBudayriMuhammadPantic40';
const budayriBirthReading = 'hallaqBudayriBualuanBirth';
const jibawiArrival = 'hallaqBudayriYahyaJibawi1165';
const jibawiObituary = 'hallaqBudayriIbrahimJibawi1170';
const jibawiCourt = 'hallaqJibawiBrothersCourt1136';
const jibawiMuradi = 'hallaqIbrahimJibawiMuradi';
const budayriBeatty = 'hallaqChesterBeatty3551Part2';
const budayriHashishReading = 'hallaqSajdiIbnHashishReading';
const tawfiqInterview = 'hallaqTawfiqDarunaAuthorInterview2019';
const tawfiqChile = 'hallaqTawfiqFamilyTestimonyChile2016';
const chileDirectory = 'hallaqChileArabDirectory1941';
const dhulGhinaWorkshop = 'hallaqDhulGhinaKafrSusaWorkshop2026';
const tawfiqRead = 'hallaqTawfiqDarunaArabicReview2021';
const tawfiqCatalog = 'hallaqTawfiqDarunaQnl2733672';
const tawfiqCv = 'hallaqTawfiqAutobiographicalCv';
const tawfiqMemory = 'hallaqTawfiqSyrianMemory2187';
const tawfiqMove = 'hallaqTawfiqOralMoveToDamascus2024';
const tawfiqHouse = 'hallaqTawfiqOralHouseInDamascus2024';
const glassSana2026 = 'hallaqAhmadSanaDecember2026';
const khidrLease = 'hallaqKhidrLease1017';
const ishaqCourt = 'hallaqIshaqGoldsmith973';
const yahyaAgency = 'hallaqYahyaAgency1287';
const kashkSale = 'hallaqYahyaIshaqKashkSale324';
const hasanCourtyard = 'hallaqHasanCourtyard250';
const sulaymanCloth = 'hallaqSulaymanCloth300';
const abdAlQadirExpert = 'hallaqAbdAlQadirExpert1309';
const courtyardCalendar = 'hallaqCourtRajab1227Calendar';
const orwaPress = 'hallaqOrwaEnab239';
const tawfiqPublisher = 'hallaqTawfiqRaminaProfile';
const habibBiography = 'hallaqHabibUlmaDamascus501';
const habibIndex = 'hallaqHabibUlmaIndex594';
const habibSupplement = 'hallaqHabibTatimmatAlam126';
const habibCalendar = 'hallaqHabibDeathCalendar1407';
const minbarMemory = 'hallaqDarayyaMinbarSharabji';
const minbarLocation = 'hallaqDarayyaMinbarAjmStreet';
const tahaMemory = 'hallaqDarayyaTahaStreetMemory';
const tahaEndowment = 'hallaqDarayyaTahaAwqaf2025';
const saqqaMemory = 'hallaqHabibSaqqaSyrianMemory';
const scribeAzhar = 'hallaqAliBakriAzhar1176';
const scribeCambridge = 'hallaqAliBakriCambridge1183';
const scribeBrowne = 'hallaqAliBakriBrowneAdd2927';
const scribePoetryColophon = 'hallaqAliHajjBakriPoetryColophon1160';
const scribePoetryDescription = 'hallaqAliHajjBakriPoetryDescription6654';
const scribeQuran = 'hallaqAliBakriZahiriyya272';
const scribeKhaymi = 'hallaqAliBakriKhaymi272';

const courtEdition = 'أكرم حسن العلبي، يهود الشام في العصر العثماني، ';

export const hallaqSources = {
  [ahmadAncestry]: ['العجمي، آل القاسمي، ص ٢٥، نص رواية أحمد القاسمي عن الجد الأعلى', ajmiScan+'25',
    'يعيّن أبا بكر قاسم بن عمر الكيلاني وأخاه محمدًا. وينسب إلى شجرة الأسرة وصف أبي بكر قاسم بدفين دير عطية. ويروي إقامة محمد في حُلى من قضاء النبك، وانتقال فروع من الذريتين إلى دمشق وإلى عدرا.'],
  [ahmadAncestryAttribution]: ['العجمي، آل القاسمي، ص ٢٦، حاشية نسبة الرواية إلى أحمد القاسمي', ajmiScan+'26',
    'يصرح العجمي بأن أحمد بن محمد القاسمي كتب الرواية في ثلاث ورقات بخطه سنة ١٤٠٧ هـ جوابًا عن سؤال النسب، وأن محمد مطيع الحافظ أتاح تصويرها. الرابط إلى النشر المطبوع وإحالته إلى الإفادة.'],
  [qasimiAncestryArticle]: ['رويدة القيسي، الحمل على الظاهر عند القاسمي، مجلة العلوم الإسلامية، ع ٤٢، ص ٣٤٣–٣٤٤',
    'https://isscj.edu.iq/api/uploads/Book_1_339_366_da25d58d6d.pdf#page=5',
    'تسوق الدراسة سلسلة تصل أبا بكر والد إسماعيل بمحمد أمين وأبي بكر قاسم، ثم بعمر وياسين، وتواصلها إلى عبد القادر الجيلاني. تحيل حاشية النسب إلى كتاب الإستانبولي. المقالة مصدر متأخر وتحتاج كل حلقة قديمة فيه إلى شاهد مؤرخ.'],
  [qasimHajjEdition]: ['إعانة الناسك على أداء المناسك، النبذة العلنية لطبعة دار المقتبس، ٢٠٢٢',
    'https://www.neelwafurat.com/itempage.aspx?id=lbb377665-374388&search=books',
    'تورد النبذة أبا بكر، ثم محمد أمين، ثم أبا قاسم دفين دير عطية، ثم عمر وياسين. وتختصر السلسلة الأبعد بنقاط الحذف. الرابط إلى وصف الطبعة المتاح للقراءة.'],
  [qasimSonBiography]: ['محمد سعيد القاسمي، الثغر الباسم في ترجمة سيدي الشيخ قاسم، نقل العجمي ص ٢٧', ajmiScan+'27',
    'ينقل نص الابن تسمية أبيه قاسم بن صالح بن إسماعيل بن أبي بكر الشهير بالحلاق. ويذكر محمد سعيد أن ابنه جمال الدين حثّه على كتابة هذه الترجمة.'],
  [qasimSonBirth]: ['محمد سعيد القاسمي، خبر مولد أبيه قاسم ونشأته، نقل العجمي ص ٢٨', ajmiScan+'28',
    'يروي الابن مولد أبيه قاسم سنة ١٢٢١ هـ، ويصف نشأته في رعاية الشيخ صالح. وتضع قراءة الشطي المنقولة عن الحفيد مولده سنة ١٢٢٣ هـ.'],
  [qasimKuzbariIjaza]: ['إجازة عبد الرحمن الكزبري لقاسم الحلاق، النص المنشور عند العجمي، ص ٣٥–٣٨', ajmiScan+'36',
    'يذكر المجيز قاسمًا بن الشيخ صالح ويصف الأب بالمرحوم. ويثبت حضور قاسم بعض دروسه وسماعه الحديث وقراءته الثبت ومقابلته بالأصل.'],
  [qasimKuzbariDate]: ['خاتمة إجازة الكزبري لقاسم، النص المنشور عند العجمي، ص ٣٧–٣٨', ajmiScan+'37',
    'يوقّع عبد الرحمن بن محمد بن عبد الرحمن بن محمد الكزبري ويؤرخ الإجازة في الخميس ١٢ شوال ١٢٥٢ هـ. تحيل ص ٣٨ إلى نقل محمد سعيد في الثغر الباسم ص ٧٥، ونقل جمال الدين في مجموعة الإجازات.'],
  [qasimBajuriIjaza]: ['إجازة إبراهيم الباجوري لقاسم الحلاق، النص المنشور عند العجمي، ص ٣٨–٣٩', ajmiScan+'39',
    'يذكر شيخ الأزهر قاسم الدمشقي ابن الشيخ صالح في نص الإجازة العامة. يضع العجمي الرحلة والإجازة في ١٢٧٠ هـ.'],
  [qasimMuballatIjaza]: ['إجازة مصطفى المبلّط لقاسم الحلاق، النص المنشور عند العجمي، ص ٤٠', ajmiScan+'40',
    'يضيف مصطفى المبلّط إجازته تحت إجازة الباجوري، ويسمّي قاسمًا ابن الشيخ صالح ويؤرخها في ذي الحجة ١٢٧٠ هـ.'],
  [qasimSawiIjaza]: ['إجازة يوسف الصاوي لقاسم الحلاق، النص المنشور عند العجمي، ص ٤٠–٤١', ajmiScan+'41',
    'يذكر يوسف الصاوي المالكي اسم قاسم المشهور بالحلاق، ويوقّع بصفته خادم العلم بالحرم النبوي، ويؤرخ الإجازة في ٢٨ ذي القعدة ١٢٦٦ هـ.'],
  [qasimDalatiCatalog]: ['خزانة التراث، ج ١٩، ص ٦٥٥، المدخل ١٧٨٩٥، إجازة الحلاق للدالاتي',
    'https://qurangallery.com/maktabah/book/5678/p/18614',
    'يصف الفهرس إجازة قاسم بن صالح الحلاق ليحيى بن سرور الطحّان الشهير بالدالاتي في مركز الملك فيصل برقم ٠٩٧٥٧-٤. يعطي القرن الثالث عشر الهجري نطاقًا عامًا. رقم ١٢٨٤ هـ يخص وفاة المؤلف في البطاقة.'],
  [zafirAncestry]: ['ظافر القاسمي، جمال الدين القاسمي وعصره، ص ٢٠، نقل ترجمة المؤلف لنفسه',
    'https://archive.org/download/waq110915/page/n19.jpg',
    'ينقل ظافر صيغة أبيه في أول ترجمته لنفسه، وفيها قاسم بن صالح بن إسماعيل بن أبي بكر. ويذكر أن محمد سعيد كانت له تجارة في العصرونية.'],
  [zafirBirthHouse]: ['ظافر القاسمي، جمال الدين القاسمي وعصره، ص ٢٢، ولادة جمال الدين ودار أبيه',
    'https://archive.org/download/waq110915/page/n21.jpg',
    'يعين ظافر الدار في زقاق المكتبي ظاهر باب الجابية قرب قصر حجاج في القنوات. وينقل جمال الدين يوم مولده في القنوات في ٨ جمادى الأولى ١٢٨٣ هـ من تقييد أبيه وخال أبيه حسن جبينة.'],
  [sanjariIbnTulun]: ['ابن طولون، مفاكهة الخلان في حوادث الزمان، تحقيق محمد مصطفى، ص ١٨٨–١٨٩',
    'https://www.marefa.org/w/images/e/ea/Mofakahet.pdf#page=189',
    'تسمّي ص ١٨٩ محمد شاه بن قاسم الحلاق وتذكر شهرته ببيت السنجاري. يمتد سياق الخبر بين آخر صفر ومطلع ربيع الأول من سنة ٩١٠ هـ، ويعيّن محلة ميدان الحصى موضعًا للواقعة.'],
  [sanjariIbnTulunEdition]: ['ابن طولون، مفاكهة الخلان، طبعة خليل المنصور، ص ٢٢٢–٢٢٥',
    'https://arabic-books.amuslim.org/التاريخ/Web/26578/001.htm',
    'يضع النص الرقمي رأس سنة ٩١٠ هـ في ص ٢٢٢، ويورد خبر محمد شاه بن قاسم الحلاق وشهرته ببيت السنجاري في الانتقال بين ص ٢٢٤ و٢٢٥. هذه طبعة أخرى من نص ابن طولون نفسه.'],
  [scribeAzhar]: ['الفهرس الشامل للمخطوطات العربية الإسلامية، المجاميع، ص ٣٣٧، المدخل ٤٤٤٣٤',
    'https://bibliography.mk.iq/files/b5d0944dc8b200f7.pdf#page=337',
    'يصف حاشية محمد الشيراني على شرح العصام على السمرقندية، ويعيّن الناسخ علي بن بكري الحلاق الدمشقي وسنة النسخ ١١٧٦ هـ. رقم الحفظ ٧١٦ مجاميع، ٣٤٧٦٣ حليم، الرسالة الأولى، الأوراق ١–٣٢. يحيل إلى فهرس الأزهر ٤/٣٧٥.'],
  [scribeCambridge]: ['ابن عساكر، تاريخ مدينة دمشق، مقدّمة صلاح الدين المنجّد، ص ٤٧–٤٨',
    'https://mc.dlib.nyu.edu/files/books/columbia_aco003115/columbia_aco003115_lo.pdf#page=68',
    'يذكر المحقّق إثبات اسم علي بن بكري الحلاق الدمشقي في آخر الجلد الثاني من نسخة كمبردج، وأن نسخ هذا الجلد تمّ في ١١٨٣ هـ. الرابط إلى صورة المقدّمة المطبوعة التي تصف قيد الفراغ.'],
  [scribeBrowne]: ['إدوارد غرانفيل براون، فهرس مخطوطات جامعة كامبريدج، ص ٣١–٣٢، المدخلان ١٨٤ و١٨٥',
    'https://upload.wikimedia.org/wikipedia/commons/a/ad/A_hand-list_of_the_Muhammadan_manuscripts%2C_including_all_those_written_in_the_Arabic_character%2C_preserved_in_the_library_of_the_University_of_Cambridge_%28IA_handlistofmuhamm00camb%29.pdf#page=54',
    'يضمّ الرقم Add. 2927 الجلدين الأول والثاني من تاريخ ابن عساكر. يقرأ الفهرس اسم علي بن بكري وسنة ١١٨٣ هـ في خاتمة الجلد الثاني، ويصفه في ٣٣٠ ورقة. ويخصّ Add. 2928 الجلد الثالث. الفهرس ومقدمة المنجّد يصفان الخاتمة نفسها.'],
  [scribePoetryColophon]: ['صورة خاتمة المنتقى من شعر أبي تمام، الظاهرية ٦٦٥٤، ورقة ٣٢أ بحسب تعليق الصورة',
    'https://albabtainlibrary.org/wp-content/uploads/pdf/138.pdf#page=95',
    'تُظهر صورة الورقة، المنشورة في المستوفى من شعر أبي تمام لمحمد مصطفى أبو شوارب، اسم علي بن الحاج بكري في السطر الأخير وسنة ١١٦٠ هـ. يعيّن تعليق الصورة الورقة ٣٢أ.'],
  [scribePoetryDescription]: ['محمد مصطفى أبو شوارب، المستوفى من شعر أبي تمام، المجلد الأول، القسم الأول، ص ٥٠',
    'https://albabtainlibrary.org/wp-content/uploads/pdf/138.pdf#page=50',
    'يصف نسخة الظاهرية من منتقى درويش الطالوي من شعر أبي تمام في المجموع ٦٦٥٤. يعيّن النص من الورقة ٢ب إلى ٣٢أ، ويذكر أنها نُسخت سنة ١١٦٠ هـ على يد علي بن الحاج بكري.'],
  [scribeQuran]: ['عزة حسن، فهرس مخطوطات دار الكتب الظاهرية، علوم القرآن، ص ٥، المصحف ٢٧٢',
    'https://mc.dlib.nyu.edu/files/books/columbia_aco002814/columbia_aco002814_lo.pdf#page=23',
    'تُظهر صورة الفهرس المطبوع الاسم «علي بن بكري الحلاق بن درويش الدمشقي» والسنة ١١٩١ هـ. وصفه الفهرس في ٢٤٩ ورقة و١٧ سطرًا في الصفحة، بخط نسخ وأسماء سور بالحمرة. الصفحة صورة الفهرس المطبوع، وتبقى صورة خاتمة المصحف مطلوبة.'],
  [scribeKhaymi]: ['صلاح محمد الخيمي، فهارس علوم القرآن الكريم لمخطوطات دار الكتب الظاهرية، ص ٧، المصحف ٢٧٢',
    'https://usul.ai/ar/t/fihris-zahiriyya-culum-quran/6',
    'يعيد تعيين المصحف برقم ٢٧٢ و٢٤٩ ورقة، ويورد اسم الناسخ بصيغة مختصرة وسنة النسخ ١١٩١ هـ. ويصف قيد وقف مصطفى الخوام على ذريته سنة ١٢٩٠ هـ. يصف الفهرسان المصحف نفسه.'],
  [habibBiography]: ['الحافظ وأباظة، تاريخ علماء دمشق، ج ٣، ص ٥٠١، ترجمة حبيب الحلاق',
    'https://aljam3.com/ar/48341/84719/501',
    'صورة الصفحة من طبعة المستدرك. تصرّح بتسلسل حبيب بن عمر بن يوسف بن محمد، وتعين دار والده في داريا مكانًا لمولده. ينسب المؤلفان مادة الترجمة إلى تلميذه عبد الأكرم السقا.'],
  [habibIndex]: ['الحافظ وأباظة، فهرس تاريخ علماء دمشق، ج ٣، ص ٥٩٤',
    'https://aljam3.com/ar/48341/84719/594',
    'يدرج حبيب بن عمر حلاق ويحيل إلى ترجمة ج ٣، ص ٥٠١، ويورد سنة الوفاة ١٤٠٧ هـ. الفهرس من الطبعة نفسها.'],
  [habibSupplement]: ['محمد خير رمضان يوسف، تتمة الأعلام، ج ١، ص ١٢٦، حبيب عمر الحلاق',
    'https://alkitabdar.com/wp-content/uploads/tatimmat1_yusuf_2002.pdf#page=126',
    'يورد الاسم مختصرًا وسنة الميلاد وتسلسل الخطابة، ويحيل في آخر الترجمة إلى تاريخ علماء دمشق.'],
  [habibCalendar]: ['أم القرى، صدر العدد المؤرخ في ١٢ ربيع الأول ١٤٠٧ هـ',
    'https://saudiarchive.org/es/documents/3127/pages/43130',
    'تؤرّخ ترويسة العدد يوم الجمعة ١٢ ربيع الأول ١٤٠٧ هـ بالموافق ١٤ تشرين الثاني ١٩٨٦. الشاهد لمقابلة التاريخين.'],
  [minbarMemory]: ['عنب بلدي داريا، شهادة علي الشربجي عن داريا في الثلاثينيات والأربعينيات',
    'https://daraya.enabbaladi.net/في-ذاكرة-الشيخ-علي-الشربجي-ملامح-داريا/amp/',
    'يسمّي الراوي حبيب الحلاق خطيبًا لجامع المنبر في شهادته عن عمران داريا ومساجدها في الثلاثينيات والأربعينيات.'],
  [minbarLocation]: ['عنب بلدي داريا، حارة جامع المنبر ومدخل سوق عجم',
    'https://daraya.enabbaladi.net/دهان-ورمل-على-شوارع-داريا-بعد-تزفيتها/',
    'يضع التقرير حارة جامع المنبر عند مدخل سوق عجم في وصف ميداني معاصر.'],
  [tahaMemory]: ['الذاكرة السورية، شهادة شفوية عن بدايات الحراك السلمي في داريا',
    'https://syrianmemory.org/testimonials/audio/658aad79706a1b00016a38f4',
    'يعيّن الراوي جامع طه في شارع الثورة، قرب جامع العباس وسوق عجم في وصفه لداريا عام ٢٠١١.'],
  [tahaEndowment]: ['مديرية أوقاف ريف دمشق، إعلان وقف جامع طه في داريا الغربية، الثورة، ص ٢٢',
    'https://thawra.sy/wp-content/uploads/2025/12/العدد-رقم-21-لصحيفة-الثورة-السورية.pdf#page=22',
    'يذكر إعلان شعبة أوقاف داريا عقارًا تابعًا لوقف جامع طه في داريا الغربية. رقم العقار الوارد يخص الوقف المعلن.'],
  [saqqaMemory]: ['الذاكرة السورية، بطاقة عبد الأكرم السقا',
    'https://syrianmemory.org/archive/figures/6585563a6f0f2d0001c2d918',
    'يعيّن المترجم له من داريا، ويذكر تولّيه إمامة جامع المنبر ثم جامع أنس بن مالك.'],
  [khidrLease]: [courtEdition+'القيد ٢٤٦، ص ٢٧٦',
    damascusCourtBook+'#page=277',
    'نشر القيد المؤرخ في ٢١ جمادى الأولى ١٣١١ هـ، السجل ١٠١٧، الورقة ٣١. يسمّي خضر بن يحيى بن إسحاق الحلاق مستأجر أرض دارين بسوق الجمعة في محلة اليهود، من وقف الشيخ محمد القطان.'],
  [ishaqCourt]: [courtEdition+'القيد ٢٤٥، ص ٢٧٥',
    damascusCourtBook+'#page=276',
    'نشر القيد المؤرخ في ١٢ ربيع الثاني ١٣١١ هـ، بالإحالة ٩٧٣ – ٢٩٢. يسمّي إسحاق بن خضر بن يحيى الحلاق، ويذكر عمله صائغًا وتعريفه بأطراف وكالة.'],
  [yahyaAgency]: [courtEdition+'القيد ٢٥٧، ص ٢٨٨',
    damascusCourtBook+'#page=289',
    'نشر قيد محكمة البزورية الكبرى المؤرخ في ٣ ذي الحجة ١٣١٩ هـ، السجل ١٢٨٧، الورقة ١٣. وكّل خضر بن يحيى بن إسحاق الحلاق نسيم بن مراد بن سليمان في قبض مبلغ مرصود لولده يحيى على وقف القطان. تحيل الوكالة إلى حجة محكمة السناجقية في ٢٢ ربيع الثاني ١٢٧٩ هـ.'],
  [kashkSale]: [courtEdition+'القيد ١٦٧، ص ١٩٠',
    damascusCourtBook+'#page=191',
    'تسمّي صورة الصفحة المطبوعة يحيى بن إسحاق الكشك وتصفه بالحلاق. القضية في ثمن دار بمحلة اليهود. تاريخ خاتمة القيد ٢٣ ذي القعدة ١٢٤٦ هـ، وإحالته ٣٢٤ – ٧٢ – ٦٦. يرد في السرد تاريخ ١١٤٤ هـ لحجة التبايع السابقة، وهو بحاجة إلى مقابلة بأصل السجل.'],
  [hasanCourtyard]: [courtEdition+'القيد ١٤٤، ص ١٦٧',
    damascusCourtBook+'#page=168',
    'يسمّي القيد حوش الحلاق، ويذكر دار حسن الحلاق على الحد الجنوبي للعقار المبيع، مع الإحالة ٢٥٠ – ٢١٦ – ٣٦٦. خاتمة القيد ٥ رجب ١٢٢٧ هـ، فيما يضع العنوان المطبوع سنة ١٨٠٢م.'],
  [sulaymanCloth]: [courtEdition+'القيد ١٥٩، ص ١٨٢–١٨٣',
    damascusCourtBook+'#page=183',
    'يسمّي نشر الاتفاق سليمان بن روفائيل الحلاق بين جماعة غسالي الأقمشة. وتذكر الصفحة التالية تاريخ ١٨ محرم ١٢٣٨ هـ والإحالة ٣٠٠ – ١٠٦ – ٢٧١.'],
  [abdAlQadirExpert]: [courtEdition+'القيد ٢٦٦، ص ٣٠٠–٣٠١',
    damascusCourtBook+'#page=302',
    'يسمّي نشر قسمة الدار عبد القادر بن محمد بن حسين الحلاق من أهل الخبرة الحاضرين. تاريخ القيد ٢٩ جمادى الأولى ١٣٢٦ هـ في السجل ١٣٠٩، الورقة ١٤٨.'],
  [courtyardCalendar]: ['تقويم رجب ١٢٢٧ هـ، مقابلة السنة الميلادية',
    'https://calendarhijri.com/en/1227/rajab/letters/',
    'يقع رجب ١٢٢٧ هـ في سنة ١٨١٢م، وهو شاهد للتحويل التقويمي عند مقابلة عنوان القيد ١٤٤ بخاتمته.'],
  [orwaPress]: ['عنب بلدي، العدد ٢٣٩، ص ٢٠، خبر مشاركة عروة الحلاق في مهرجان واشنطن',
    'https://cdn.enabbaladi.net/arabic/wp-content/uploads/2016/09/Enab_Baladi-issue_239-18_09_2016.pdf#page=20',
    '١٨ أيلول ٢٠١٦. يسمّي التقرير المخرج عروة الحلاق ابنًا للإعلامي توفيق الحلاق.'],
  [tawfiqPublisher]: ['منشورات رامينا، بطاقة المؤلف توفيق الحلاق',
    'https://raminabooks.com/ar/author/tofyk-alhlak/view',
    'يذكر الناشر أن لتوفيق ابنتين وابنًا، ويعرض سلسلة دارنا العربية ضمن أعماله.'],
  [tawfiqInterview]: ['حرية برس، حديث توفيق الحلاق عن دارنا العربية، ٢٥ أيلول ٢٠١٩',
    'https://horrya.net/archives/113961',
    'يروي الحلاق طفولته في دير عطية ثم دمشق، ويعيّن الدار التي سكنها في حي باب توما في دمشق القديمة. ويقول إن سرد الكتاب يبدأ من ١٩٥٥، وهي بداية نطاق السرد في تصريحه.'],
  [tawfiqChile]: ['علاء الدين آل رشي، شهادة توفيق الحلاق في المنفيون في الأرض، الجزيرة مباشر، ١٠ تشرين الأول ٢٠١٦',
    'https://www.aljazeeramubasher.net/amp/blogs/2016/10/10/علاء-الدين-آل-رشي-يكتب-المنفيون-في-الأرض',
    'ينقل عن الحلاق أن أباه ولد في تشيلي لأب سوري وأم تشيلية اسمها في النص مريام مندس، نشأت في سانتياغو. ويذكر الحلاق أنه انتقل مع أسرته إلى باب توما في سن التاسعة.'],
  [chileDirectory]: ['المكتبة الوطنية التشيلية، دليل الجالية العربية الذي أشرف عليه أحمد حسن مطر سنة ١٩٤١',
    'https://www.memoriachilena.gob.cl/602/w3-article-92245.html',
    'تصف المكتبة دليلًا اجتماعيًا مرتبًا بحسب المدن والبلدات التشيلية. الإحالة مدخل لمراجعة سجلات الهجرة والتهجئات الإسبانية للاسم.'],
  [dhulGhinaWorkshop]: ['صحيفة الحرية، ورشة الحساب الذهني في المركز الثقافي في كفرسوسة، ٨ شباط ٢٠٢٦',
    'https://alhurriyah.sy/ورشة-تطبيقية-للتعريف-ببرنامج/',
    'ينقل التقرير إفادتي إيمان الحلاق بصفتها مدرّبة في البرنامج، ورغداء أحمد ذو الغنى بصفتها معدّة البرنامج.'],
  [tawfiqRead]: ['أحمد العربي، قراءة في دارنا العربية، ٥ حزيران ٢٠٢١',
    'https://arabiansforum.net/archives/18638',
    'ينقل قارئ الجزأين الأول والثاني أن الأسرة انتقلت في أعوام دراسة توفيق الابتدائية واشترت دارًا في باب توما وأجّرت غرفًا فيها. ينسب إلى الأم دورًا في تدبير دخل الإيجار، وإلى الأب العمل في النقل بالشاحنة إلى الكويت.'],
  [tawfiqCatalog]: ['مكتبة قطر الوطنية، دارنا العربية، المجلد الأول، رقم ٢٧٣٣٦٧٢',
    'https://ediscovery.qnl.qa/ar/islandora/object/QNL%3ABOOKS?display=list&f%5B0%5D=dc.language%3A%22ara%22&f%5B1%5D=dc.date%3A%222018%22&page=5',
    'يفهرس الجزء الأول لتوفيق الحلاق في مجموعة الإيداع القانوني، رقم النسخة i25767744 ورمز الرف FIC Hal vol. 1. يتيح الفهرس ضبط الطبعة ومكان النسخة.'],
  [tawfiqCv]: ['توفيق الحلاق، السيرة الذاتية، ملف تنوير المنشور، ص ٢',
    'https://tanwair.com/wp-content/uploads/2015/05/السيرة-الذاتية-للأستاذ-الدكتور-توفيق-الحلاق.pdf#page=2',
    'تعيّن السيرة دير عطية مكانًا لميلاده في ١ آذار ١٩٥٠ وتذكر حصوله على إجازة في علم الاجتماع من جامعة دمشق سنة ١٩٨٠.'],
  [tawfiqMemory]: ['الذاكرة السورية، بطاقة توفيق الحلاق SMI/A300/2187',
    'https://syrianmemory.org/archive/figures/5f4f535f79845a0001d1d5a4',
    'تصف خدمته في التلفزيون السوري وتسمّي كتابه وبرنامجه. ويذكر الحقل الجغرافي مدينة دمشق مكانًا للميلاد، خلافًا للسيرة الذاتية التي تعيّن دير عطية.'],
  [tawfiqMove]: ['ماهر شرف الدين، ذكريات توفيق الحلاق، الحلقة ٤، الرحيل إلى دمشق',
    'https://www.youtube.com/watch?v=auilEequqE4',
    'شهادة شفوية منشورة في ١٨ نيسان ٢٠٢٤، يحيل عنوانها إلى رحلة الانتقال. الإحالة إلى التسجيل ضمن السلسلة.'],
  [tawfiqHouse]: ['ماهر شرف الدين، ذكريات توفيق الحلاق، الحلقة ٥، بيتنا الدمشقي',
    'https://www.youtube.com/watch?v=5uSNXydK7Kc',
    'شهادة شفوية منشورة في ١٩ نيسان ٢٠٢٤، يحيل عنوانها إلى البيت الدمشقي. تُقرأ الحلقة مع تصريح الحلاق المنشور عن باب توما.'],
  [glassSana2026]: ['سانا، شهادة أحمد الحلاق خلال فعالية الحرف في دمشق، ١٢ كانون الأول ٢٠٢٦',
    'https://sana.sy/culture-and-arts/2663001/',
    'يذكر أحمد أن أباه علّمه النفخ وأن الأب تلقّى الصنعة عن أجداده. ويقدّر عدد معامل الزجاج في الشاغور قديمًا بنحو ستة عشر، استنادًا إلى ذاكرته.'],
  [merchantsInterview]: ['ريم غانم، مقابلة محمد الحلاق عن تجارة أسرته في الدقاقين، المشهد أونلاين',
    'https://almashhadonline.com/article/5f91d6b43c6f2',
    'يصف صاحب المقابلة نفسه بأنه من الجيل الرابع في العمل العائلي، ويروي أن والد جدّه فتح دكانًا في الدقاقين. ويذكر عمله الخاص في الصناعة ثم الاستيراد.'],
  [merchantsPrint]: ['المشهد، العدد ١٧، ص ٢٧، مقابلة محمد الحلاق ومقدمتها التحريرية',
    'https://almashhadonline.com/uploads/releases/5fb42f9204fa2.pdf#page=27',
    'تشرين الثاني ٢٠٢٠. تنسب المقدمة تجارة الغذاء في ١٩٤٠ ومعمل صابون النجاح في ١٩٥٠ إلى الأب والجد. وفي متن المقابلة يعيد المتحدث بداية تجارة البيت إلى والد جدّه بلا سنة ولا اسم. النسختان الورقية والرقمية للمقابلة نفسها.'],
  [merchantsBoard]: ['إسمنت البادية، التعريف بمجلس الإدارة، محمد الحلاق',
    'https://www.albadiacement.com/en/about',
    'تسمّي صفحة الشركة محمد الحلاق عضوًا في مجلس إدارتها، وهو المنصب الذي تذكره مقدمة مقابلة المشهد. تختص الصفحة بتعيين الرجل في عمله العلني.'],
  [daqqaqinEntry]: ['قتيبة الشهابي، معجم دمشق التاريخي، خان الدقّاقين',
    'https://lib.rafed.net/view.php?b_id=2777&page=225&type=c_fbook',
    'يضع الخان العثماني في محلّة الدقاقين قبالة الطرف الجنوبي لسوق البزورية. يفيد في تعيين المحلة التي وردت في المقابلة.'],
  [daqqaqinStreet]: ['تلفزيون الخبر، الدقاقين في دمشق، ١٦ آذار ٢٠٢١',
    'https://alkhabar-sy.com/archives/110225',
    'يعيّن موضع الدقاقين عند تقاطع البزورية ومدحت باشا، ويذكر اسم شارع حسن الخراط وامتداده باتجاه باب الصغير.'],
  [industryDirectory]: ['الدليل الصناعي السوري، شركة عبد القادر الحلاق وأولاده',
    'https://industrysy.com/textile/ar/company/شركة-عبد-القادر-الحلاق-واولاده-32',
    'ترد المنشأة بهذا الاسم في دليل الصناعات الكيميائية، ويعيّن قيدها بيت سحم في ريف دمشق.'],
  [industryMedical]: ['الصفحات الطبية السورية، الشركة المتحدة، عبد القادر الحلاق وأولاده',
    'https://smp.net4syria.net/doctor/138160/',
    'يربط مدخل الدليل اسم عبد القادر الحلاق وأولاده باسم الشركة المتحدة، ويذكر معقمات ومنظفات وبيت سحم.'],
  [industryChamber]: ['غرفة صناعة دمشق وريفها، خبر مشاركة محمد أكرم الحلاق بصفته أمين سر الغرفة',
    'https://t.me/s/dcisyriaorg/1726',
    'يعيّن المنشور العام للغرفة محمد أكرم الحلاق باسمه وصفته في خبر مشاركة رسمية في دمشق.'],
  [industryAkram]: ['من هم، ملف محمد أكرم بن عبد القادر الحلاق',
    'https://manhom.com/شخصيات/محمد-أكرم-الحلاق/',
    'يسمّي المدخل المفهرس محمد أكرم بن عبد القادر الحلاق، ويذكر صلته بالشركة المتحدة للصابون والمنظفات. الدليل مهني ثانوي.'],
  [industryKhalid]: ['من هم، ملف خالد عبد القادر الحلاق',
    'https://www.manhom.com/شخصيات/خالد-عبدالقادر-الحلاق/',
    'تجمع الترجمة المهنية المفهرسة صيغة خالد عبد القادر الحلاق مع عضويته التأسيسية في الشركة المتحدة للصابون والمنظفات.'],
  [industryMahmoud]: ['من هم، ملف محمود عبد القادر الحلاق',
    'https://www.manhom.com/شخصيات/محمود-الحلاق/',
    'تجمع الترجمة المهنية المفهرسة صيغة محمود عبد القادر الحلاق مع تأسيسه الشركة المتحدة للصابون والمنظفات.'],
  [akramInterview]: ['سوا نيوز، حديث محمد أكرم الحلاق عن البزورية وغرفتَي التجارة والصناعة',
    'https://sawanews.sy/?p=27143',
    'يذكر في تصريح منشور أنه بدأ في تجارة المواد الغذائية في البزورية، وانتسب إلى غرفة التجارة ثم إلى غرفة الصناعة بعد دخوله العمل الصناعي. ويصف دور الدقّاقين في تموين التجار من مدن سورية أخرى.'],
  [akramGs1]: ['GS1 Syria، بطاقة مؤسسة محمد أكرم الحلاق والمشكاة',
    'https://gepirsy.org/members_export.aspx?x=6213560000036',
    'يحمل قيد المنتج اسم مؤسسة محمد أكرم الحلاق والمشكاة بالعربية، ويعطيه بالإنجليزية Mhd. Akram Al Hallak Trading Est. وتصف البطاقة شامبو زيت زيتون وصابونة طبيعية.'],
  [lexterApplication]: ['الجريدة الرسمية الأردنية للعلامات التجارية، العدد ٥٣٦، طلب علامة لكستر رقم ١٣١٣٤٢',
    'https://ippd.mit.gov.jo/EchoBusV3.0/SystemAssets/PDFs/AR/Departements/IndustrialProperty/Newspaper/2014/536.pdf#page=24',
    'ترد صيغة لكستر وLEXTER بجوار رقم العلامة ١٣١٣٤٢ ضمن الصنف ٣. أودعت شركة الشاعر للتجارة والصناعة الطلب في ٢ نيسان ٢٠١٣.'],
  [lexterAssignment]: ['الجريدة الرسمية الأردنية للعلامات التجارية، العدد ٧٧٨، إعلان نقل ملكية لكستر',
    'https://ippd.mit.gov.jo/EchoBusV3.0/SystemAssets/PDFs/AR/Departements/IndustrialProperty/Newspaper/2024/778_compressed.pdf#page=211',
    'العدد مؤرخ في ١٦ كانون الثاني ٢٠٢٤. يسجل انتقال العلامة ١٣١٣٤٢ في الصنف ٣ من شركة الشاعر إلى مؤسسة محمد أكرم الحلاق التجارية في ريف دمشق بموجب وثيقة تنازل مؤرخة في ٢١ أيلول ٢٠٢٢.'],
  [budayriApprenticeship]: ['دانا سجدي، ترجمة ابن بدير في مشروع مؤرخي الدولة العثمانية، ص ١',
    'https://ottomanhistorians.uchicago.edu/sites/default/files/ibnbudayr_en.pdf#page=1',
    'من قراءة مخطوطة اليوميات، تصف أسرة ابن بدير العاملة في نقل الأحمال على طريق الحج، وتسمّي معلم حلاقته أحمد الحلاق ابن الحشيش وتضع دكانه في باب البريد.'],
  [budayriHousehold]: ['أحمد بن بدير الحلاق، حوادث دمشق اليومية، تنقيح محمد سعيد القاسمي، حوادث ١١٥٥ هـ',
    'https://www.dhadproject.org/books/ahmad-budayri-hawadith-dimashq/1',
    'يذكر الراوي مولودة سماها أهل البيت صالحة في غرة رجب، وشراء منزل في محلة التعديل. وينقل النص في رمضان رثاء الحاج أحمد بن حشيش وتصريح ابن بدير بتعلّم الحلاقة منه.'],
  [budayriOwnership]: ['دانا سجدي، صورة قيد تملّك ابن بدير، اللوحة ١٧٥ والحاشية ٣',
    'https://www.academia.edu/34398382/Chained_Orality_Authority_and_History_in_Blair_and_Bloom_eds_By_the_Pen_',
    'تعرّف الدراسة القيد في هامش رسالة «ذكر إسلام أمير المؤمنين ابن الخطاب» بالورقة ٣٢ظ من مخطوط مكتبة برلين Wetzstein II 745. تنشر صورته في اللوحة ١٧٥ وتقرأ فيه صيغة أحمد الحلاق ابن بدير، التي تنسبها إلى يده.'],
  [budayriMother]: ['أحمد بن بدير، حوادث دمشق اليومية، وفاة والدته في حادي عشر شوال ١١٥٥ هـ',
    'https://dhadproject.org/books/ahmad-budayri-hawadith-dimashq/1#:~:text=توفيت%20والدتي',
    'خبر بصيغة المتكلم في تنقيح القاسمي، في الفقرة ٧٠ من طبعة ضاد، يعيّن ليلة السبت حادي عشر شوال ويذكر صلاة الأم وأورادها دون التصريح باسمها.'],
  hallaqSulaymanHashishObituary: ['أحمد بن بدير، حوادث دمشق اليومية، رثاء سليمان بن الحشيش',
    'https://dhadproject.org/books/ahmad-budayri-hawadith-dimashq/2#:~:text=سليمان%20بن%20الحشيش%20الحكواتي',
    'الفقرة الأولى من الجزء الثاني في نشر ضاد لتنقيح القاسمي. يضع الخبر وفاة سليمان يوم السبت منتصف ذي الحجة قبل افتتاح سنة ١١٥٦ هـ، ويصفه بالتعليم والتربية ورواية السير بالعربية والتركية.'],
  [budayriMustafa]: ['أحمد بن بدير، حوادث دمشق اليومية، زيارة السيدة زينب مع مصطفى سنة ١١٦٥ هـ',
    'https://dhadproject.org/books/ahmad-budayri-hawadith-dimashq/8#:~:text=ومعي%20ولدي%20مصطفى',
    'يقول أحمد في رواية زيارته للمقام «ومعي ولدي مصطفى». وتذكر الفقرة ٢٠ من الجزء الثامن أعمال أسعد باشا العظم في المقام ومباشرة مصطفى بك أعمال الحمام.'],
  [budayriSajdiChildren]: ['دانا سجدي، حلاق دمشق، ص ٧١–٧٢، الأسرة في قراءة مخطوط اليوميات',
    'https://dokumen.pub/the-barber-of-damascus-nouveau-literacy-in-the-eighteenth-century-ottoman-levant-9780804788281.html',
    'تحصر الدراسة في هذا الموضع من اليوميات خبر أم وابنة وابنين. وتسمّي محمدًا في سياق تلقي أبيه أدعيةً من المقّار، ومصطفى في زيارتين مع أبيه إلى السيدة زينب. وتناقش في فصل تنقيح اليوميات حذف خبر وفاة محمد.'],
  [budayriMuhammad]: ['نيكولا بانتيتش، الدين في يوميات ابن بدير، ص ٤٠، قراءة الورقتين ٢٤ظ–٢٥و بحسب ترقيم الباحث',
    'https://www.scribd.com/document/383494370/YSU-ARABIC-STUDIES-JOURNAL-8-pdf',
    'في دراسة منشورة ضمن مجلة الدراسات العربية في جامعة يريفان، يقرأ المؤلف في مخطوط تشستر بيتي خبر وفاة ابن المؤرخ محمد المهدي زمن طاعون ١٧٤٤، في سن الرابعة عشرة بحسب الدراسة. وينقل تفسير الأب لاختياره لقب السيّد للابن.'],
  [budayriBirthReading]: ['حياة العيد بوعلوان، البديري الحلاق وحوادث دمشق اليومية، ص ٢ والحاشية ٣',
    'https://www.researchgate.net/publication/291639438_al_Budayri_al_Hallaq_and_his_Hawadith_Dimashq_al_Yawmiyyah',
    'تقرأ الباحثة خبر صالحة بوصفها ابنة المؤرخ وتحيل إلى ص ١٨ من طبعة اليوميات. وتذكر الأم كذلك، مع الإحالة إلى ص ٣٨–٣٩.'],
  [jibawiArrival]: ['أحمد بن بدير، حوادث دمشق اليومية، ورود يحيى الجباوي إلى دمشق سنة ١١٦٥ هـ',
    'https://dhadproject.org/books/ahmad-budayri-hawadith-dimashq/8#:~:text=ومعها%20نسيبنا',
    'يسمي يحيى أفندي الجباوي شيخ السعدية في الديار المصرية ويدعوه «نسيبنا»، ويصفه بأخي الشيخ إبراهيم الجباوي الشاغوري من أبيه. يضع وصوله مع خزنة مصر في اليوم التالي لخبر ٢٢ محرم.'],
  [jibawiObituary]: ['أحمد بن بدير، حوادث دمشق اليومية، نعي إبراهيم الجباوي في حوادث ١١٧٠ هـ',
    'https://dhadproject.org/books/ahmad-budayri-hawadith-dimashq/9#:~:text=توفي%20شيخنا%20الشيخ%20إبراهيم%20الجباوي',
    'ينعيه المؤرخ بلفظ «شيخنا»، ويذكر توليته للجامع الأموي ودفنه عند الشيخ حسن الجباوي. ورد النعي في الفقرة ٢٩ دون يوم رقمي من الشهر.'],
  [jibawiCourt]: ['هاني سكرية، نقل قيد آل السعدي الجباوي في محكمة دمشق، ١١٣٦ هـ',
    'https://syrmh.com/2017/09/22/الباحث-هاني-سكرية-سلسلة-عائلات-دمشقية/',
    'يذكر نشر القيد دعوى يحيى بن يوسف بن عبد الباقي السعدي على إبراهيم الجباوي السعدي بشأن الوقف الموروث في الشاغور البراني، وينقل وصف إبراهيم بشقيق يحيى.'],
  [jibawiMuradi]: ['محمد خليل المرادي، سلك الدرر، ترجمة أبي الوفاء إبراهيم الجباوي الشاغوري',
    'https://arabic-books.amuslim.org/التاريخ/Web/9607/001.htm#:~:text=إبراهيم%20المكنى%20بأبي%20الوفا',
    'يسمي المرادي أبا الوفاء إبراهيم بن يوسف بن عبد الباقي، المعروف بابن سعد الدين الشاغوري. ويصف إقامته في الشاغور البراني وتوليه وقف الجامع الأموي.'],
  [budayriBeatty]: ['فهرس تشستر بيتي للمخطوطات العربية، المجلد الثالث، ص ٢٤، ‏Ar. 3551/2',
    'https://chesterbeatty.ie/assets/uploads/2021/11/A-Handlist-of-the-Arabic-Manuscripts-Vol-3-Ar-3251-3750.pdf#page=27',
    'يفهرس حوادث دمشق الشام اليومية في الأوراق ٢٤–١١٨ من المجموع، وينسبها إلى شهاب الدين أحمد بن بدير الحلاق الدمشقي الشافعي. يعدّ النسخة بخط المؤلف ويورد المدى ١١٥٤–١١٧٦ هـ.'],
  [budayriHashishReading]: ['دانا سجدي، قراءة يوميات ابن بدير في مجلة معهد ماساتشوستس للتكنولوجيا، ص ٢٠ و٢٣ و٢٧',
    'https://dome.mit.edu/server/api/core/bitstreams/9d0b3973-7918-41be-819c-abac7ead70de/content#page=33',
    'تقرأ الباحثة المخطوط السابق للتنقيح، وتتحفظ في الحاشية الثالثة على نسب خطه إلى المؤلف. وتسمّي أحمد ابن حشيش معلم الصنعة، وتنقل وصف سليمان ابن حشيش الحكواتي في رثائه بلفظ الأب والمعلّم.'],
  [mustafaTabaqat]: ['جمال الدين القاسمي، طبقات مشاهير الدمشقيين، ص ١٠٧، اسم مصطفى الحلاق وأسرته',
    tabaqat+'107',
    'ترجمة وضعها معاصره وصديقه. تسمي مصطفى بن علي بن قاسم، وتذكر ولادته سنة ١٢٧٦ هـ، وحلاقة الجد واستئجاره حمّامًا، وحلاقة الأب وانتقاله إلى تجارة ورق التبغ.'],
  [mustafaTeaching]: ['جمال الدين القاسمي، طبقات مشاهير الدمشقيين، ص ١٠٨–١٠٩، التدريس والمحاماة',
    tabaqat+'108',
    'يصف المؤلف تدريسه في التعديل والعدّاس بالقنوات، ثم عمله في وكالة الدعاوى في المحاكم الشرعية والنظامية، ويذكر زواجه وأولاده بغير تسمية.'],
  [mustafaDeath]: ['جمال الدين القاسمي، طبقات مشاهير الدمشقيين، ص ١١٠–١١١، وفاة مصطفى ودفنه',
    tabaqat+'110',
    'يؤرخ المؤلف الوفاة بغرة رجب ١٣٢٩ هـ، ويحدد الدفن غرب المقام البلالي في مقبرة باب الصغير. وفي الصفحة التالية ينقل خبر المقتبس، العدد ٧١٦، ويحيل إلى ص ٤، بينما يقع الخبر في ص ٣ من الصورة المحفوظة.'],
  [mustafaMuqtabas]: ['جريدة المقتبس، العدد ٧١٦، ص ٣، خبر وفاة الشيخ مصطفى الحلاق',
    'https://images.eap.bl.uk/EAP119/EAP119_1_19_282/3.jp2/full/full/0/default.jpg',
    'الأصل المؤرخ في ٢٩ حزيران ١٩١١، رقم الحفظ EAP119/1/19/282 لدى المكتبة البريطانية. يبدأ الخبر في أسفل العمود الأوسط من الصفحة الثالثة، ويستكمل في أعلى العمود الذي عن يساره. ويصف التعقيب مصطفى بأنه من وكلاء الدعاوى وأهل العلم.'],
  [mustafaLetter]: ['محمود شكري الآلوسي إلى جمال الدين القاسمي، الرسالة ٢٣، ص ١٥٧–١٥٨',
    'https://archive.org/download/FP53974/53974.pdf#page=157',
    'يعزّي الآلوسي في مصطفى الحلاق في رسالة موقعة بغرة شعبان ١٣٢٩ هـ. وتسمّيه حاشية المحقق محمد بن ناصر العجمي مصطفى بن علي، وتحيل إلى تعطير المشام، ج ٣، ص ٢٥.'],
  [mustafaMeeting]: ['جمال الدين القاسمي، روايته عن حادثة المجتهدين، نقل ظافر في جمال الدين القاسمي وعصره، ص ٤٨–٥٦',
    zafirScan+'50',
    'في ص ٥٠ اسم مصطفى بين حاضري الاجتماع في حجرة المؤلف بجامع العنابة في باب السريجة صباح ٢ رجب ١٣١٣ هـ. وفي ص ٥٦ يسرد القاسمي خبر استجوابه.'],
  [mustafaCousinReport]: ['محمد تركي الربيعو، جامع العنابة وغرفة القاسمي، القدس العربي، ٢٠٢٤',
    'https://www.alquds.co.uk/%D8%AC%D8%A7%D9%85%D8%B9-%D8%A7%D9%84%D8%B9%D9%90%D9%86%D8%A7%D8%A8%D9%91%D8%A9-%D8%A7%D9%84%D8%B9%D9%86%D8%A7%D8%A8%D9%8A-%D8%B3%D9%8A%D8%B1%D8%A9-%D8%A7%D9%84%D8%A5%D8%B5%D9%84%D8%A7%D8%AD-%D8%A7/',
    'مقال تاريخي يصف مصطفى الحلاق بأنه ابن عم القاسمي عند ذكر الاجتماع. تُقارن عبارة القرابة بترجمة مصطفى وقائمة أولاد قاسم.'],
  [anabaAwqaf]: ['مديرية أوقاف دمشق، دليل مساجد القنوات، باب سريجة',
    'https://awqaf-damas.com/?category_id=255&page=category',
    'يدرج الدليل جامع العنابي ضمن مساجد باب سريجة بالقنوات. وللأوقاف مدخل آخر باسم مسجد العنابة في الميدان حقلة.'],
  [anabaStreet]: ['أثر برس، تقرير ترميم جامع العنابي بباب سريجة، ١٤ كانون الثاني ٢٠٢٤',
    'https://athrpress.com/الأوقاف-تعيد-ترميم-جامع-العنابي-دمشق/محليات/',
    'يحدد التقرير الجامع في طريق الحجر وسط السوق التجاري بباب سريجة، وينقل بدء إجراءات الترميم عن المكتب الصحفي لوزارة الأوقاف.'],
  [moubayedAccount]: ['سامي مبيض، رشة مازهر، وشوشات شامي عتيق، إعادة نشر أيام كندية، ص ١٢',
    'https://www.canadiandays.ca/pages/photos/a1562098983754aall%20a%20high.pdf#page=12',
    'رواية مطبوعة عن تسمية بيت المبيض بعد انتقال أحد أفراد بيت الحلاق إلى تبييض الأواني. لا تعيّن الشخص الذي تغيّر لقبه أو جيله.'],
  [moubayedAdvertisement]: ['إعلان مفروشات عربي مبيّض، مجموعة تميم مردم بك، مادة رقم ٤٥٧٩',
    'https://syrianhistory.com/ar/photos/4579',
    'تظهر في صورة الإعلان سنتا ١٩٣٦ و١٩٣٧، والاسم بالعربية والفرنسية، والموضع في سوق الخجا بدمشق. تؤرخ بطاقة الأرشيف الإعلان بسنة ١٩٣٧ وتضيف رواية عن أجيال الأسرة.'],
  [moubayedDirectory]: ['الدليل العربي، ص ٢٩٤، الموبليا والتنجيد في دمشق',
    'https://mc.dlib.nyu.edu/files/books/princeton_aco002405/princeton_aco002405_lo.pdf#page=440',
    'نسخة مكتبات برينستون، بيروت، ١٩٤٦ بحسب فهرس المجموعات العربية. تدرج صورة الصفحة عربي مبيّض ضمن تجارة المفروشات والتنجيد وتذكر طريق الصالحية وسوق الخوجة.'],
  [moubayedFather]: ['سامي مروان مبيّض، أبي…، شهادة منشورة في ١٥ شباط ٢٠٢٠',
    'https://samimoubayed.com/%D8%A3%D8%A8%D9%8A/',
    'يسمّي الكاتب والده مروان عربي مبيّض ويصف عمل جدّه لأبيه في سوق الخجا وانتقال الصالة إلى مروان سنة ١٩٥٦.'],
  [moubayedMarwanBiography]: ['التاريخ السوري المعاصر، مروان عربي مبيّض',
    'https://syrmh.com/2020/03/09/مروان-عربي-مبيض/',
    'تسمّي الترجمة عربي مبيّض أبًا لمروان، وتنسب والدة مروان إلى بيت الربّاط. وتختلف صياغتها للجيل الأسبق عن بطاقة إعلان مفروشات عربي.'],
  [moubayedTinning]: ['الهيئة العامة السورية للكتاب، التراث الشعبي، تبييض النحاس في دمشق',
    'https://syrbook.gov.sy/wp-content/uploads/2021/08/torath.pdf#page=53',
    'يصف المقال حرفة تبييض الأواني النحاسية ويشير إلى تعدد بيوت لقب مبيّض في دمشق. الإحالة إلى سياق التسمية المهنية.'],
  [abuQuraCourt]: ['هاني سكرية، نقل قيد آل أبو قورة، محكمة الميدان، السجل ٢٦٦، المعاملة ١١٣',
    'https://syrmh.com/2017/12/08/هاني-سكرية-سلسلة-عائلات-دمشقية-من-واقع/',
    'نشر وصف قيد سنة ١٢٢٤ هـ / ١٨٠٩ م. يسمّي المشتري عبد الغني بن الحاج محمد أبو قورة المسالخي، ويضع الدكان المعد للحامة قبالة جامع السنانية في الصف الغربي. يستند العرض إلى نقل القيد المنشور.'],
  [hasanTabaqat]: ['جمال الدين القاسمي، طبقات مشاهير الدمشقيين، ص ٢١، ترجمة حسن جبينة',
    'https://www.islamarchive.cc/ketab_content/54831/p-21',
    'يصرّح المؤلف بأن حسن بن أحمد بن عبد القادر جبينة سبط الشيخ محمد الدسوقي وخال والده. ويصف قراءته على قاسم الحلاق وإعادته دروسه في السنانية قبل محمد سعيد.'],
  [jubaynaSelfName]: ['حسن جبينة، نبذة لطيفة ونصيحة شريفة، مطلع الرسالة، ص ٣٩',
    jubaynaPublication+'39',
    'يسمّي المؤلف نفسه حسن بن أحمد بن عبد القادر جبينة في افتتاح رسالته ويذكر انتسابه إلى بني الدسوقي من جهة الأم.'],
  [jubaynaIjaza]: ['إجازة حسن جبينة لجمال الدين القاسمي، النص المحقق، ص ٤٩–٥٠',
    jubaynaPublication+'49',
    'يذكر حسن محمد جمال بن محمد سعيد بن قاسم الشهير بالحلاق، ويصف قاسمًا بشيخه وجدّ المجاز، ويسجل مقابلة جمال للرسالة عليه. ويختم بتسمية أبيه أحمد جبينة وجدّه لأمه محمد الدسوقي في ص ٥٠.'],
  [jubaynaIjazaDate]: ['إجازة حسن جبينة لجمال الدين القاسمي، خاتمة النص، ص ٥١',
    jubaynaPublication+'51',
    'يؤرّخ حسن الإجازة في ١٨ محرم ١٣٠٠ هـ. وتؤرّخ حاشية العجمي مقابلة النص على أصله المخطوط في ١٤١٩ هـ.'],
  [jubaynaIjazaImage]: ['إجازة حسن جبينة لجمال الدين القاسمي، صورة الورقة الأخيرة، ص ٢٦',
    jubaynaPublication+'26',
    'نشر العجمي صورة الورقة الأخيرة وفي أعلاها خاتمة النسخ بخط القاسمي، وتحتها الإجازة بخط حسن جبينة وختمه بحسب وصف المحقق.'],
  [jubaynaMigration]: ['جمال الدين القاسمي، تعطير المشام ٣/٦–٨، نقل العجمي، ص ٢٤',
    jubaynaPublication+'24',
    'ينقل العجمي بتصرف يسير عن مخطوط بخط مؤلفه في مكتبة آل القاسمي. يذكر قدوم التاجر عبد القادر آغا من حلب إلى دمشق، ومصاهرة ابنه أحمد لمحمد الدسوقي، ووفاة حسن في ١٢ محرم ١٣٠٦ هـ والصلاة عليه بالسنانية ودفنه قرب مقام بلال.'],
  [jubaynaBitar]: ['عبد الرزاق البيطار، حلية البشر، ترجمة حسن جبينة',
    'https://tarajm.com/people/87766',
    'تذكر الترجمة حسن بن أحمد آغا بن عبد القادر آغا جبينة، وتؤرّخ وفاته في ١٣٠٥ هـ، وتورد دفنه بالباب الصغير.'],
  [qasimShattiBirth]: ['جميل الشطي، روض البشر، ص ١٩٤، ترجمة قاسم الحلاق',
    'https://mc.dlib.nyu.edu/files/books/aub_aco001051/aub_aco001051_lo.pdf#page=204',
    'تنقل الصفحة عن تعطير المشام لجمال الدين القاسمي الاسم إلى أبي بكر، وتذكر ولادة قاسم بدمشق سنة ١٢٢٣ هـ وعمله بالحلاقة في حداثته.'],
  [qasimShattiMosques]: ['جميل الشطي، روض البشر، ص ١٩٥، جامع حسان والسنانية',
    'https://mc.dlib.nyu.edu/files/books/aub_aco001051/aub_aco001051_lo.pdf#page=205',
    'تذكر الصفحة إمامة قاسم وخطابته وتدريسه في جامع حسان، وتعيينه لإمامة الشافعية في السنانية سنة ١٢٧٩ هـ خلفًا لعبد الله الكردي.'],
  [qasimShattiChildren]: ['جميل الشطي، روض البشر، ص ١٩٧، وفاة قاسم وأسماء من أعقبوا من بنيه',
    'https://mc.dlib.nyu.edu/files/books/aub_aco001051/aub_aco001051_lo.pdf#page=207',
    'يذكر النص الوفاة في ختام شعبان ١٢٨٤ هـ والدفن في باب الصغير. ويذكر الشطي سعيدًا ومحمدًا وعبد الغني ضمن الأبناء الذين أعقبوا، ويعيّن محمدًا أبًا لأحمد القاسمي مدير أوقاف دمشق وقت كتابة التعقيب.'],
  [ajmiQasimChildren]: ['محمد بن ناصر العجمي، آل القاسمي ونبوغهم في العلم والتحصيل، ص ٦٣', ajmiScan+'63',
    'دار البشائر الإسلامية، الطبعة الأولى، ١٩٩٩. يذكر أربعة أبناء وثلاث بنات لقاسم الحلاق ويشرح ما ورد في ذرية زوجاته.'],
  [ajmiSaidChildren]: ['العجمي، آل القاسمي، ص ٦٥، أولاد محمد سعيد', ajmiScan+'65',
    'تسمّي الصفحة جمال الدين ومحمد عيد وفاطمة ومحمد قاسم خير الدين وصلاح الدين يوسف. وتعين الحاشية مصدر تواريخ المواليد في تقييدات محمد سعيد على نسخة كتاب والده الدرة الزاهرة.'],
  [ajmiEid]: ['العجمي، آل القاسمي، ص ٦٦، ترجمة محمد عيد', ajmiScan+'66',
    'ينقل قيد محمد سعيد لمولد ابنه في ١٠ ذي الحجة ١٢٨٧ هـ، ويورد تعريف أخيه جمال الدين له بكنية أبي السرور.'],
  [ajmiKhayr]: ['العجمي، آل القاسمي، ص ٧٠–٧١، محمد قاسم خير الدين', ajmiScan+'70',
    'ينقل قيد الأب لمولده وتسميته على اسم الجد قاسم، وينقل تقييد الابن لقراءته على أخيه جمال الدين وصفته أخًا له.'],
  [khayrEdition]: ['صفحة عنوان المسح على الجوربين، دمشق، مطبعة الترقي، ١٣٣٢ هـ', 'https://mc.dlib.nyu.edu/files/books/aub_aco001330/aub_aco001330_hi.pdf#page=5',
    'نسخة الجامعة الأميركية في بيروت ضمن المجموعات العربية على الإنترنت. تنص صفحة العنوان على أن قاسم خير الدين القاسمي شقيق المؤلف جمال الدين وأنه عني بتصحيح الكتابين.'],
  [jamalKhayrLetter]: ['جمال الدين القاسمي إلى محمود شكري الألوسي، ١١ محرّم ١٣٢٨ هـ، ص ١٢٢–١٢٣', lettersScan+'122',
    'في النص المنشور بتحقيق محمد بن ناصر العجمي يصف المرسل قاسم خير الدين بشقيقه ويذكر تعيينه مدرّسًا لبعلبك ووعد المفتي بإبقائه في دمشق. يظهر اسم المرسل وتاريخ الرسالة في الصفحة التالية.'],
  [jamalSalahLetter]: ['جمال الدين القاسمي إلى محمود شكري الألوسي، ٢٩ ذي الحجة ١٣٢٩ هـ، ص ١٧٢–١٧٥', lettersScan+'173',
    'يسمّي المرسل صلاح الدين أخًا له في سياق إهداء أنستاس الكرملي مجلّة لغة العرب إليهما. يرد اسم المرسل والتاريخ في ص ١٧٥.'],
  [jamalHouseLetter]: ['جمال الدين القاسمي إلى محمود شكري الألوسي، ٢٣ شوّال ١٣٣١ هـ، ص ٢٢٩–٢٣٠', lettersScan+'229',
    'يذكر المرسل أخاه صلاح الدين في حديث عن مجلة لغة العرب، ويصرح بأنه يسكن مع أشقائه في دار والدهم المتوفى. تعيّن الصفحة التالية اسم المرسل وتاريخ الرسالة.'],
  [ghazziIjaza]: ['إجازة حسين بن إسماعيل الغزّي، ٢٧ ذي الحجة ١٣١٨ هـ، النص المنشور عند العجمي ص ١٢٥–١٢٧', ajmiScan+'126',
    'يسمّي الغزّي جمال الدين ومحمد عيد وقاسمًا وصلاح الدين أولاد محمد سعيد القاسمي ابن قاسم، ويعيّن ضياء الدين ابنًا لجمال الدين. يرد توقيع المجيز وتاريخه في الصفحة التالية.'],
  [ajmiSalah]: ['العجمي، آل القاسمي، ص ٩١–٩٢، صلاح الدين يوسف', ajmiScan+'91',
    'ينقل تاريخ المولد من تقييد محمد سعيد، ويورد شهادة ظافر عن كفالة جمال الدين لأخيه الأصغر صلاح الدين بعد وفاة أبيهما.'],
  [ajmiSalahDeath]: ['العجمي، آل القاسمي، ص ٩٥، روايتا وفاة صلاح الدين', ajmiScan+'95',
    'يعرض المتن رواية تضع الوفاة بين رمضان وشوال ١٣٣٤ هـ، وتنقل الحاشية ترجيح محمد سعيد الحفيد لربيع الأول من السنة نفسها بناء على مرثية ورسالة.'],
  [salahAlam]: ['خير الدين الزركلي، الأعلام، ترجمة صلاح الدين بن محمد سعيد القاسمي', 'https://download.almohsinlibrary.com/OBooks/OB1652.pdf#page=224',
    'يسمّي الأب والأخ الأكبر في الترجمة، ويذكر التخرج في مدرسة دمشق الطبية والعمل بالحجاز والدفن في الطائف. وينقل في الحاشية قراءة ظافر لاسم يوسف في تقييد الجد.'],
  [salahHanna]: ['عبد الله حنّا، صلاح الدين القاسمي النهضوي العربي، ص ١٠٨ من الملف الرقمي', 'https://www.zmo.de/fileadmin/user_upload/Hana_2021_digital.pdf#page=108',
    'يذكر نشأته مع أبيه ثم كفالة جمال الدين، ودراسته في مكتب عنبر ومدرسة الطب ووفاته في الطائف سنة ١٩١٦.'],
  [ajmiDiya]: ['العجمي، آل القاسمي، ص ١١٧، محمد ضياء الدين', ajmiScan+'117',
    'ينقل تقييد محمد سعيد الجد لمولد ابن ابنه جمال الدين، ويذكر اسم ضياء الدين آدم قبل اعتماد محمد ضياء الدين بحسب إفادة ابنه.'],
  [ajmiDiyaSon]: ['العجمي، آل القاسمي، ص ١٢٥، محمد سعيد ابن ضياء الدين', ajmiScan+'125',
    'يعيّن محمد سعيد ابنًا وحيدًا لضياء الدين، وينقل عنه تاريخ وفاة أبيه. وفي الصفحة نفسها تقديم جمال الدين لإجازة حسين الغزي له ولإخوته وابنه.'],
  hallaqAjmiDiyaTafsir129: ['العجمي، آل القاسمي، ص ١٢٩، صورة صفحة عنوان التفسير بخط ضياء الدين', ajmiScan+'129',
    'صورة صفحة من الإعداد للطبع، وفيها تعريف ضياء الدين بنفسه ابنًا للمؤلف.'],
  [ajmiMuslim]: ['العجمي، آل القاسمي، ص ١٣١، الطبيب محمد مسلّم', ajmiScan+'131',
    'يعيّنه ابنًا لجمال الدين، ويذكر تعلّمه مع عمه قاسم وأخيه ضياء الدين وجمع مقالات عمه صلاح الدين. يحيل إلى مقابلة محمد سعيد حفيد جمال الدين.'],
  [ajmiZafir]: ['العجمي، آل القاسمي، ص ١٣٩، محمد ظافر', ajmiScan+'139',
    'ينقل تقييد المولد بقلم جمال الدين، ويسمي محمد ظافر ويذكر نشأته في كنف عمه قاسم وأخيه ضياء الدين.'],
  [ajmiAbdRahman]: ['العجمي، آل القاسمي، ص ١٧١–١٧٢، عبد الرحمن وإخوته لأب', ajmiScan+'171',
    'ينقل من مسودة تعطير المشام لجمال الدين أسماء أعمامه عبد الرحمن ومحمد وعبد الغني، ويصفهم النص بأنهم إخوة محمد سعيد لأبيه.'],
  [ajmiMuhammad]: ['العجمي، آل القاسمي، ص ١٧٣–١٧٤، محمد بن قاسم', ajmiScan+'173',
    'ينقل ترجمة جمال الدين لعمّه محمد بن قاسم، ويورد في تتمتها عمله في جامع حسان وصلته التدريسية بمحلة باب الجابية.'],
  [ajmiMuhammadChildren]: ['العجمي، آل القاسمي، ص ١٧٥ و١٨٢، أولاد محمد بن قاسم', ajmiScan+'175',
    'يسمّي أحمد وبديع ومحمد نور الدين أولادًا لمحمد القاسمي. وتعيّن ترجمة أحمد في ص ١٨٢ أباه وتصف نشأته في حي باب الجابية.'],
  hallaqAjmiAhmad182: ['العجمي، آل القاسمي، ص ١٨٢، أحمد بن محمد القاسمي', ajmiScan+'182',
    'يعيّن والده محمد القاسمي ومكان مولده في محلة قصر الحجاج بحي باب الجابية. يؤرخ المولد بغرّة محرم ١٣١٥ هـ، ويذكر مكتب عنبر والكلية الصلاحية بالقدس وشهادتها سنة ١٣٣٤ هـ.'],
  [ajmiAhmad183]: ['العجمي، آل القاسمي، ص ١٨٣، دراسة أحمد وخطّه وعمله في المعارف', ajmiScan+'183',
    'يذكر تلقيه الخط عن حسين البغجاتي ويوسف رسا أفندي، ويسمّي بهجة البيطار من زملائه في المعارف. وينقل رواية وصية محمد القاسمي لابنه أحمد بإعمار مسجد حسان.'],
  [ajmiAhmad184]: ['العجمي، آل القاسمي، ص ١٨٤، جامع حسان ومسار أحمد في الأوقاف', ajmiScan+'184',
    'يصف تولّيه الترميم والإمامة والخطابة في حسان، وتعريب سجلات الأوقاف من التركية، وانتقاله من أوقاف دمشق إلى حلب ثم إلى الإدارة العامة. يذكر تقاعده سنة ١٣٧٧ هـ.'],
  [ajmiAhmad186]: ['العجمي، آل القاسمي، ص ١٨٦، أولاد أحمد ووفاته', ajmiScan+'186',
    'يسمّي أربعة أبناء لأحمد ويذكر ثلاث بنات دون أسماء. ويقول إنه قرأ تاريخ الوفاة على لوحة القبر. يذكر في مصادر الترجمة لقاء ابن عم أحمد، محمد بن عبد الغني القاسمي.'],
  [ahmadIjaza]: ['صورة إجازة أحمد بن محمد القاسمي لمحمد معتز السبيني، في آل القاسمي، ص ١٨٧', ajmiScan+'187',
    'تنشر الصفحة صورة الإجازة بخط أحمد بحسب تعليق العجمي، وتسمي صاحبها والشيخ الذي أجازه. الشاهد على التعليم والخط، ويُقرأ مع ذكر السبيني بين التلاميذ في ص ١٨٦.'],
  [ahmadTatimma]: ['محمد خير رمضان يوسف، تتمة الأعلام، ج ١، ص ٦١، أحمد محمد القاسمي',
    'https://alkitabdar.com/wp-content/uploads/tatimmat1_yusuf_2002.pdf#page=61',
    'تثبت صورة الصفحة صيغة أحمد بن محمد بن قاسم بن صالح الحلاق، وتعاقب الوظائف وإمامته حسان بعد أبيه. يطبع رأس الترجمة ١٣١٢ هـ و١٨٩٦م للمولد، ويورد المتن الوفاة في ١٢ صفر الموافق ٣١ تموز من سنة ١٩٩٣.'],
  [ahmadDecree]: ['التاريخ السوري المعاصر، ملخص مرسوم تعيين أحمد القاسمي رقم ٤٣',
    'https://syrmh.com/2022/05/12/مرسوم-تعيين-أحمد-القاسمي-مديراً-عاماً/',
    'ينقل الملخص أن المرسوم الصادر في ٦ نيسان ١٩٤٩ سمّى أحمد القاسمي بصفته مدير أوقاف حلب وعيّنه مديرًا عامًا للأوقاف. المرجع ملخص منشور، وتبقى صورة المرسوم مطلوبة.'],
  [halabAwqafPreface]: ['إدارة أوقاف حلب، مجموعة أنظمة إدارية لأوقاف سوريا، تقديم أحمد القاسمي، ١٩٤٧',
    'https://mc.dlib.nyu.edu/files/books/princeton_aco004714/princeton_aco004714_hi.pdf#page=5',
    'صورة نسخة مكتبة برينستون. تحمل مقدمة المجموعة اسم أحمد القاسمي وصفته مدير أوقاف حلب وتاريخ ١٠ أيلول ١٩٤٧، الموافق ٢٥ شوال ١٣٦٦ هـ. يصرّح المقدّم بأن المجموعة أعادت طبع مرسومي الأوقاف ٦٨ و٦٩ من الجريدة الرسمية.'],
  [ghurarFamily]: ['عبد العزيز الخطيب، غرر الشام في تراجم آل الخطيب الحسنية ومعاصريهم، ج ٢، ص ٦٤٨', ghurarScan+'21',
    'يسمّي أحمد بن محمد بن قاسم بن صالح بن إسماعيل. وتذكر حاشية الترجمة رواية قرابة بيت بكر في دير عطية ودفن بكر فيها. تحتاج حلقات هذه الرواية إلى شواهد مؤرخة.'],
  [ghurarSons]: ['عبد العزيز الخطيب، غرر الشام، ج ٢، ص ٦٤٩، بيت أحمد القاسمي', ghurarScan+'22',
    'يعيّن جادة جامع حسان في باب الجابية موضع مولده، ويذكر ٧ ذي الحجة ١٣١٤ هـ و١٨٩٦م معًا. يسمّي أخويه بديعًا ونور الدين وأبناءه محمد كمال وماجدًا وصالحًا وحامدًا، ويورد سنوات ميلادهم.'],
  [ghurarOffice]: ['عبد العزيز الخطيب، غرر الشام، ج ٢، ص ٦٥٠، الأوقاف والخط', ghurarScan+'23',
    'يؤرخ نقله من أوقاف دمشق إلى أوقاف حلب بمنتصف ١٩٤٤، ويروي انتقاله إلى الإدارة العامة في ١٩٤٩. ويعيّن مكتب حسين البغجاتي عند مدخل الدقاقين مقابل سوق البزورية موضعًا لتعلّم أحمد الخط.'],
  [ghurarRetirement]: ['عبد العزيز الخطيب، غرر الشام، ج ٢، ص ٦٥١، مجالات الدراسة والتقاعد', ghurarScan+'24',
    'يذكر مجالس أحمد مع والده ومحمد عطاء الله الكسم، ويؤرخ تقاعده بسنة ١٩٥٦ ووفاته بسنة ١٩٩٣ في متن الترجمة.'],
  [newAqsabAwqaf]: ['مديرية أوقاف دمشق، مسجد الجديد في العمارة البرانية',
    'https://awqaf-damas.com/PrintArticle.php?id=1422',
    'يضع المسجد على امتداد شارع الملك فيصل، في المحضر الوقفي ٤٨٥ بمحلة مسجد الأقصاب. ينقل مدخل أسعد طلس رقم ٦٠، ص ٢٠٥، ويصف لوحة المحراب التي تذكر أحمد القاسمي وتجديد سنة ١٣٥٩ هـ.'],
  [newAqsabShihabi]: ['قتيبة الشهابي، معجم دمشق التاريخي، الجامع الجديد (٢)',
    'https://lib.rafed.net/view.php?b_id=2777&page=19&type=c_fbook',
    'يعيّن الجامع المعلّق في حي مسجد الأقصاب على الطريق العام، ويؤرخ إنشاءه على أطلال مسجد أقدم بسنة ١٩٤٠م.'],
  [hassanEncyclopedia]: ['موسوعة الآثار في سورية، جامع حسّان',
    'https://arab-ency.com.sy/archeology/details/170453/2027',
    'تضع الجامع خارج السور قرب باب الجابية، عند تقاطع شارع قصر الحجاج مع الزقاق المؤدي إلى دار القرآن الصابونية، وتنشر مسقطه ووصفه المعماري.'],
  [ajmiAbdGhani]: ['العجمي، آل القاسمي، ص ١٨٨–١٩١، عبد الغني وابناه', ajmiScan+'188',
    'ينقل العجمي كلام جمال الدين عن عمّه عبد الغني، ويصرّح بلقائه ابنه محمد. وتسمّي ص ١٨٩ منيرًا ومحمدًا، وتفرد ص ١٩١ ترجمة لمحمد بن عبد الغني.'],
  hallaqAjmiMuhammadAbdAlGhani191: ['العجمي، آل القاسمي، ص ١٩١، محمد بن عبد الغني القاسمي', ajmiScan+'191',
    'ترجمة مستقلة تسمي الأب عبد الغني وتذكر الدراسة الشرعية في دمشق والقاهرة والعمل في بلاد الشام ثم مكة.'],
  [ajmiBaytQasid]: ['جمال الدين القاسمي، بيت القصيد في ترجمة الإمام الوالد السعيد، ضمن كتاب العجمي ص ١٩٩', ajmiScan+'199',
    'صورة النص الذي كتبه جمال الدين عن أبيه. يعيّن محمد سعيد أبا الخير بن قاسم بن صالح بن إسماعيل بن أبي بكر الشهير بالحلاق، ويؤرخ مولده في دمشق في أوائل محرّم ١٢٥٩ هـ.'],
  hallaqBaytQasidSinaniyya200: ['جمال الدين القاسمي، بيت القصيد، ضمن كتاب العجمي ص ٢٠٠',
    'https://archive.org/details/waq43800/page/n199/mode/1up',
    'يذكر تولّي والده محمد سعيد إمامة جامع السنانية بعد وفاة قاسم سنة ١٢٨٤ هـ، وبدء خبر خطبته في جامع حسان.'],
  hallaqBaytQasidHassan201: ['جمال الدين القاسمي، بيت القصيد، ضمن كتاب العجمي ص ٢٠١',
    'https://archive.org/details/waq43800/page/n200/mode/1up',
    'تتمة خبر الخطابة في حسان. يصرّح جمال الدين بأن والده محمد سعيد سلّم الخطابة لأخيه لأبيه محمد القاسمي، عمّ المؤلف.'],
  hallaqSaidAlamEarlierEdition: ['خير الدين الزركلي، الأعلام، ترجمة محمد سعيد القاسمي، ص ١٣',
    'https://mc.dlib.nyu.edu/files/books/cornell_aco000723/cornell_aco000723_hi.pdf#page=27',
    'تؤرخ هذه الطبعة مولد محمد سعيد القاسمي بسنة ١٢٥٨ هـ. ويؤرخه ابنه جمال الدين في بيت القصيد في أوائل محرّم ١٢٥٩ هـ.'],
  [zafirFatima]: ['ظافر القاسمي، جمال الدين القاسمي وعصره، ص ١٩٠، زواجه من فاطمة أبو قورة', zafirScan+'190',
    'الطبعة الأولى، دمشق، ١٣٨٥ هـ / ١٩٦٥. يسمّي المؤلف فاطمة بنت محمد أبو قورة زوجة لأبيه، ويؤرخ الزواج بليلة الجمعة ١٥ ذي الحجة ١٣٠٧ هـ. ويصف أباها بالتاجر.'],
  [zafirFatimaMemory]: ['ظافر القاسمي، جمال الدين القاسمي وعصره، ص ١٩١، رواية فاطمة عن بيتها', zafirScan+'191',
    'يذكر ظافر أن فاطمة توفيت عام ١٩٤٨، وينقل عنها مباشرة ذكريات من حياتها مع زوجها.'],
  [zafirChildren]: ['ظافر القاسمي، جمال الدين القاسمي وعصره، ص ١٩٣، تربية أولاد جمال الدين', zafirScan+'193',
    'يعدّ ظافر أولاد والده سبعة، ثلاثة أبناء وأربع بنات. ويصف تعليم شقيقته الكبرى وينقل من مذكرة أبيه المؤرخة في ٢ جمادى الآخرة ١٣٢٤ هـ عن تعليمها الخياطة.'],
  [zafirMuniraDiary]: ['جمال الدين القاسمي، قيدا عقد منيرة وزفافها، نقلهما ظافر في جمال الدين القاسمي وعصره، ص ١٩٥–١٩٦', zafirScan+'195',
    'يسمّي الأب منيرة ابنته الكبرى ويعيّن زوجها حسن أفندي بركات الرفاعي في قيد ٢٧ ربيع الآخر ١٣٢٦ هـ، الموافق ٢٨ أيار ١٩٠٨ بحسب الحاشية. ويورد ظافر قيد الزفاف في ٢٣ جمادى الآخرة، الموافق ٢٢ تموز في الطبعة.'],
  [zafirMuslim]: ['ظافر القاسمي، جمال الدين القاسمي وعصره، ص ١٩٧–١٩٨، شهادة عن والده وأخويه', zafirScan+'197',
    'يسمّي ظافر أباه جمال الدين وأخويه ضياء الدين ومسلّمًا. ويذكر أن مسلّمًا نال شهادة الطب وتوفي بعد أشهر من نيلها سنة ١٩٣١.'],
  [grandsonBio]: ['رابطة العلماء السوريين، جوهرة دمشق العالم الأديب محمد سعيد القاسمي',
    'https://islamsyria.com/biographies/جوهرة-دمشق-العالم-الأديب-العم-محمد-سعيد-القاسمي',
    'تعرف الترجمة محمد سعيد بن محمد ضياء الدين حفيدَ جمال الدين، وتذكر دراسته وقراءته تفسير جدّه قبل طباعته.'],
  [ghabbraTestimony]: ['محمد بن ناصر العجمي، حكايات مما رأى وسمع، شهادة سميح الغبرة', 'https://sotour.net/20014/',
    'ينقل العجمي ما سمعه من القاضي سميح بن شفيق الغبرة في المهاجرين بدمشق، وفيه تسمية سميح لوالدته نظمية بنت جمال الدين القاسمي.'],
  [ghabbraDedication]: ['بوابة تراث الألباني، بطاقة إهداء كتاب قواعد التحديث', 'https://www.al-albany.com/ihdaa/574',
    'تسمي مُهدي كتاب جمال الدين القاسمي، القاضي سميح بن شفيق الغبرة، ابنًا لنظمية بنت القاسمي وسبطًا للمؤلف، وتحيل إلى ص ٤٨٥ من فهرس الكتب المهداة.'],
  [asbatBranches]: ['جمال الدين القاسمي، شرف الأسباط، ص ٦٣، فروع بيت قاسم', asbatScan+'71',
    'حاشية المؤلف في طبعة دمشق سنة ١٣٣١ هـ. يشرح تسمية السعيدية نسبة إلى والده محمد سعيد، ويذكر أربع زوجات لقاسم وثلاثًا لهنّ عقب، من بينهنّ عائشة.'],
  [asbatHasan]: ['جمال الدين القاسمي، شرف الأسباط، ص ٨٠، الحسن وشقيقته عائشة', asbatScan+'88',
    'تتمة ترجمة حسن بن أحمد جبينة. يذكر المؤلف أن حسنًا زوّج شقيقته عائشة للشيخ قاسم، ويؤرخ تولي قاسم إمامة السنانية سنة ١٢٧٩ هـ وانتقال حسن إلى إمامة جامع حسان.'],
  [asbatMuhammad]: ['جمال الدين القاسمي، شرف الأسباط، ص ٦٩–٧٠، أول ترجمة محمد الدسوقي', asbatScan+'77',
    'تسمّي بداية الترجمة محمدًا بن محمد الدسوقي. وتتابع الصفحة التالية اسمه في صدر سلسلة النسب.'],
  [asbatMuhammadLife]: ['جمال الدين القاسمي، شرف الأسباط، ص ٧٤، إمامة محمد الدسوقي ورحلة حجّه', asbatScan+'82',
    'ينسب إليه الإمامة بعد أبيه في جامع حسان ظاهر باب الجابية، ويذكر وفاته بمنزلة هديّة في طريق الحج سنة ١٢٤١ هـ. ويبدأ في الصفحة نفسها نقل مقاطع من مجموعة رآها بخط محمد.'],
  [asbatMuhammadMemoir]: ['جمال الدين القاسمي، شرف الأسباط، ص ٧٥، نقل عن مجموعة محمد الدسوقي', asbatScan+'83',
    'ينقل القاسمي حديث محمد بصيغة المتكلم عن قراءته على أبيه. ويسمّي القاسمي الأب في التعليق محمد بن يحيى الدسوقي.'],
  [asbatSalih]: ['جمال الدين القاسمي، شرف الأسباط، ص ٧٦، نسب صالح الدسوقي', asbatScan+'84',
    'يسمّيه صالح بن محمد بن محمد بن يحيى ويصفه بخال جدّته لأبيه. ويذكر أنه رأى بخط صالح ما يدل على إجازة محمد الكزبري له سنة ١٢٢١ هـ.'],
  [asbatSalihMosques]: ['جمال الدين القاسمي، شرف الأسباط، ص ٧٧–٧٨، وظائف صالح الدسوقي ووفاته', asbatScan+'85',
    'تطبع الصفحة سنة ١٢٣٩ هـ لإمامة صالح للشافعية في السنانية، وتذكر خطبته في جامع حسان بعد أبيه. وفي ص ٧٨ خبر وفاته في مكة ودفنه في المعلاة سنة ١٢٤٦ هـ وتعليم قاسم الحلاق.'],
  [asbatDasuqiChain]: ['جمال الدين القاسمي، شرف الأسباط، ص ٨٦، سند رواية مؤلفات إبراهيم الدسوقي', asbatScan+'94',
    'يروي جمال الدين عن أبيه محمد سعيد عن جدّه قاسم الحلاق عن أستاذه صالح، ثم عن محمد والد صالح، ومحمد جدّه، ويحيى. ويفيد صدر السند أيضًا في تعيين وظائف هؤلاء في السنانية وحسان.'],
  [dahlawiMuhammad]: ['عبد الستار الدهلوي، الأزهار الطيبة النشر، ج ٢، ص ٤٧٢–٤٧٣، الترجمة ٦٦٥',
    'https://www.tadween.sa/documents/researchDatabase/4980i5mnvx.pdf#page=479',
    'يترجم لمحمد بن محمد بن يحيى الدسوقي الدمشقي ويذكر تدريسه في جامع حسان ووفاته بمنزلة هديّة سنة ١٢٤١ هـ. الرابط إلى تحقيق صلاح الدين الصواف.'],
  [dahlawiSalih]: ['عبد الستار الدهلوي، الأزهار الطيبة النشر، ج ٢، ص ٤٧٤، الترجمة ٦٦٨',
    'https://www.tadween.sa/documents/researchDatabase/4980i5mnvx.pdf#page=481',
    'يعطي رأس الترجمة اسم صالح بن محمد بن محمد بن يحيى الدسوقي. تحيل حاشية التحقيق إلى البيطار والشطي وغيرهما.'],
  [dahlawiSalihMosques]: ['عبد الستار الدهلوي، الأزهار الطيبة النشر، ج ٢، ص ٤٧٥، تتمة ترجمة صالح الدسوقي',
    'https://www.tadween.sa/documents/researchDatabase/4980i5mnvx.pdf#page=482',
    'تذكر الترجمة السليمانية في خبر الإمامة سنة ١٢٣٩ هـ، وحسان في خبر الخطابة، ومكة في خبر الوفاة والدفن سنة ١٢٤٦ هـ. وتشير الحاشية إلى نسختين من رسالة صالح في الظاهرية برقمَي ١٠٧٧٣ و١١٠٣٨.'],
  [jamalAutobiography]: ['محاسن التأويل، المقدمة، ترجمة جمال الدين القاسمي بخطّه كما نقلها ابنه ظافر',
    'https://shamela.org/gen/a4bbfb7f2159f7ba39f8cb60aa719468_gen.pdf#page=120',
    'ينقل المحقّق صيغة تعريف المؤلف بنفسه من كتاب ظافر، ويذكر أحمد جبينة والد عائشة، وحسن بن أحمد جبينة خال محمد سعيد. وينقل قول جمال الدين عن مولده في دار أبيه بظاهر باب الجابية.'],
  [bitarSaid]: ['عبد الرزاق البيطار، حلية البشر، ترجمة سعيد بن قاسم الحلاق',
    'https://ibnalarabi.com/tarajim/tarjamat.php?id=26916',
    'ينقل الموقع نص حلية البشر. يضبط البيطار سلسلة أسماء محمد سعيد، ويذكر مولده بدمشق في أوائل محرّم ١٢٥٩ هـ وإمامته في جامع السنانية بعد أبيه.'],
  [budayriManuscript]: ['دانا سجدي، دراسة النسخة الخطية من يوميات ابن بدير',
    'https://www.academia.edu/34398382/Chained_Orality_Authority_and_History_in_Blair_and_Bloom_eds_By_the_Pen_',
    'تحيل الباحثة إلى خزانة تشستر بيتي في دبلن، رقم Ar. 3551/2، الأوراق ٢٤–١١٨، وتذكر أن والد صاحب اليوميات وعمه وأبناء عمه اشتغلوا في حمل الأمتعة. الإحالة إلى دراسة المخطوطة.'],
  [qasimScan]: ['الصوّاف، موسوعة الأسر الدمشقية، القاسمي، ج ٣ ص ٧٥', familyScan+'n1723/mode/1up',
    'الطبعة الثانية، ٢٠١٠. يذكر قاسم بن صالح بن إسماعيل الحلاق ويشرح اشتهار ذريته بالقاسمي ويورد رواية قدوم أسلاف البيت إلى دير عطية.'],
  [talloScan]: ['الصوّاف، موسوعة الأسر الدمشقية، أرسلان التلّو ومصاهرة الدسوقي', familyScan+'n471/mode/1up',
    'في ترجمة أرسلان بن حامد يربط المؤلف بينه وبين قاسم الحلاق بالمصاهرة مع حفيدتي شيخِهما صالح الدسوقي. وسمّى جمال الدين في شرف الأسباط عائشة من طريق فاطمة بنت محمد الدسوقي، والد صالح.'],
  [asbatAisha]: ['جمال الدين القاسمي، شرف الأسباط، ص ٧٨، زواج قاسم من عائشة', asbatScan+'86',
    'مطبعة الترقي بدمشق، ١٣٣١ هـ، في نسخة الجامعة الأميركية في بيروت. يسمّي المؤلف جدته عائشة بنت فاطمة ويؤرخ زواجها من قاسم بسنة ١٢٥٨ هـ.'],
  [asbatSaid]: ['جمال الدين القاسمي، شرف الأسباط، ص ٧٩، صلة عائشة بمحمد سعيد', asbatScan+'87',
    'تتم الصفحة اسم محمد الدسوقي، ويصرّح المؤلف بأن محمد سعيد والده وابن قاسم وعائشة. ويسمّي خال أبيه حسن بن أحمد بن عبد القادر جبينة الدسوقي، ابن فاطمة.'],
  [asbatAttestation]: ['جمال الدين القاسمي، شرف الأسباط، إثبات مطبوع عن دار نقابة الأشراف بالقاهرة', asbatScan+'90',
    'ص ٨٢–٨٣. صورة الإثبات الذي أورد القاسمي في كتابه أنه سُجّل تحت رقم ٦١. تسمّي الوثيقة سلسلة أمهات البيت في جيل عائشة وفاطمة.'],
  [qasimAlam]: ['خير الدين الزركلي، الأعلام، ترجمة قاسم الحلاق', 'https://mc.dlib.nyu.edu/files/books/cornell_aco000722/cornell_aco000722_hi.pdf#page=21',
    'يسمي قاسم بن صالح بن إسماعيل الحلاق، ويذكر ابنه محمد سعيد وحفيده جمال الدين وينقل عنوان كتاب الابن في سيرة أبيه.'],
  [qasimCommentary]: ['تعليق لطيف على آخر حديث في رياض الصالحين، قاسم بن صالح الحلاق', 'https://qurangallery.com/maktabah/book/17741',
    'طبعة لرسالة من تأليف قاسم الحلاق. تنقل مقدمتها شهادة الحفيد جمال الدين عن مجالس الجد في جامع السنانية.'],
  [bukhariChain]: ['جمال الدين القاسمي، حياة البخاري، سند القراءة في دمشق',
    'https://www.bukhari-pedia.net/book/haiah_bukhari/39',
    'يسمّي الكاتب أباه محمد سعيد، وجدّه قاسم بن صالح بن إسماعيل الشهير بالحلاق، ويذكر عملهما وشيخهما صالح الدسوقي في جامع سنان باشا.'],
  [saidAlam]: ['خير الدين الزركلي، الأعلام، محمد سعيد بن قاسم الحلاق القاسمي', 'https://ablibrary.net/book_content/b/1479/141?lang=ar',
    'يورد الاسم ونشاطه في التأليف، ويذكر بدائع الغرف في الصناعات والحرف وتنقيح حوادث دمشق وكتاب سيرة الأب.'],
  [dictionary]: ['فهرس الجامعات اليابانية CiNii، قاموس الصناعات الشامية', 'https://ci.nii.ac.jp/ncid/BA67441152',
    'يثبت أسماء محمد سعيد القاسمي وجمال الدين القاسمي وخليل العظم، ويعيّن ظافر القاسمي محققًا ومقدمًا.'],
  [azmCraftBiography]: ['ظافر القاسمي، ترجمة خليل بك العظم في قاموس الصناعات الشامية، ص ٢٠٩', craftsScan+'209',
    'في طبعة دار طلاس سنة ١٩٨٨. يذكر زواج خليل من ابنة محمد سعيد القاسمي الوحيدة، ويؤرخ مولده بسنة ١٨٧٠ ووفاته بأواخر ١٩٢٦. ويذكر رئاسته محاسبة بلدية دمشق قبل الحرب العالمية الأولى ومحاسبة دائرة المحروقات خلالها.'],
  [azmCraftPreface]: ['جمال الدين القاسمي، مقدمة الجزء الثاني من قاموس الصناعات الشامية، ص ٢١٢–٢١٣', craftsScan+'214',
    'يسمّي شريكه خليل بك بن أسعد باشا بن عبد الله بك العظم، ويؤرخ شروعه في استكمال عمل أبيه وما فاته بسنة ١٣١٩ هـ.'],
  [jamalKattaniIjaza]: ['جمال الدين القاسمي، إجازته لمحمد بن جعفر الكتاني، ص ٥٩', journeyScan+'58/mode/1up',
    'يصرّح جمال الدين أن محمد سعيد أبا الخير والده وأن قاسم بن صالح الشهير بالحلاق جدّه. ويصف الأب والجد بإمامة جامع السنانية وتدريسه، وصالح الدسوقي بخال جدّته، ومحمد بن محمد الدسوقي بجدّها. النص في ملحق رحلتي إلى المدينة المنورة بتحقيق محمد بن ناصر العجمي.'],
  [jamalKattaniDate]: ['جمال الدين القاسمي، خاتمة إجازته لمحمد بن جعفر الكتاني، ص ٦٢', journeyScan+'61/mode/1up',
    'تأتي في خاتمة النص صيغة توقيع محمد جمال الدين القاسمي الدمشقي وتأريخ ٣ ربيع الأول ١٣٢٢ هـ.'],
  [kattaniWitness]: ['عبد الحي الكتاني، فهرس الفهارس، المدخل ١٤٣ «الطالع السعيد»',
    'https://www.almutadaber.com/books/book1_9918.pdf#page=190',
    'يذكر المؤلف لقاء جمال الدين في دمشق واطّلاعه على مسودته. ويسوق أسماء جمال الدين ووالده محمد سعيد وجدّه قاسم بن صالح الحلاق. يقدّر وفاة جمال الدين بنحو ١٣٣٨ هـ، فيما تؤرّخها مصادر ترجمته بسنة ١٣٣٢ هـ.'],
  [kattaniIjazaCatalog]: ['فهرس مخطوطات مؤسسة علال الفاسي، إجازة القاسمي لمحمد بن جعفر الكتاني، ع ٣٩٦',
    'https://bibliography.mk.iq/files/0c1ed4ee31a956c8.pdf#page=4',
    'تسمّي بطاقة المخطوط المؤلف جمال الدين بن الشيخ محمد سعيد بن قاسم الحلاق القاسمي. تصف نسخة من ثماني صفحات بخط مغربي متوسط. المطابقة هنا بين عنوان العمل واسم مؤلفه في الفهرس والنص المطبوع.'],
  [azmJourney]: ['جمال الدين القاسمي، رحلتي إلى المدينة المنورة، ص ١٧، قيد ٢٤ ربيع الأول ١٣٢٨ هـ', journeyScan+'16/mode/1up',
    'طبعة دار البشائر الإسلامية الثانية، تحقيق محمد بن ناصر العجمي. يصف المؤلف خليل بك العظم بصهره، ويعين عبد الله بك شقيقًا لخليل في قيد الرحلة.'],
  [rifaiJourney]: ['جمال الدين القاسمي، رحلتي إلى المدينة المنورة، ص ١٨ وتتمة الحاشية', journeyScan+'17/mode/1up',
    'يصف القاسمي حسن أفندي بركات بصهره ويسجل مغادرة دمشق بالقطار الحجازي. وتذكر حاشية العجمي زواج خليل من ابنة محمد سعيد وأخت جمال الدين، وتحيل إلى ترجمته في القاموس.'],
  [dasuqiJourney]: ['جمال الدين القاسمي، رحلتي إلى المدينة المنورة، ص ١٩، قيد ٢٦ ربيع الأول ١٣٢٨ هـ', journeyScan+'18/mode/1up',
    'يذكر المؤلف بلوغ محطة هديّة والدعاء فيها لجدّه محمد الدسوقي الذي قال إنه توفي هناك سنة ١٢٤١ هـ. وتعيّن الحاشية ترجمة محمد بن محمد الدسوقي إمام جامع حسان.'],
  [azmBrothersRegister]: ['عبد القادر العظم، الأسرة العظمية، ص ٩٣–٩٤، أسعد باشا وأولاده', azmLineageScan+'97',
    'طبعة مطبعة الإنشاء، دمشق ١٩٦٠. يضع خليلًا برقم ٦١٣ وعبد الله برقم ٦١٤ بين أولاد أسعد رقم ٣٣٩. وفي الصفحة التالية يعيّن أسعد باشا الصغير ابن عبد الله بك وأبا مؤلف كتاب الأسرة.'],
  [azmChildrenRegister]: ['عبد القادر العظم، الأسرة العظمية، ص ١٠٧، قيد خليل رقم ٦١٣', azmLineageScan+'111',
    'يسمّي أفراد الجيل التالي في قيد خليل بالأرقام ٧٩٤ إلى ٨٠٠. ويضع قيد أخيه عبد الله رقم ٦١٤ في سطر مستقل.'],
  [azmMayorRegister]: ['عبد القادر العظم، الأسرة العظمية، ص ٥٦، عبد الله بن أحمد مؤيد باشا', azmLineageScan+'60',
    'يترجم لصاحب القيد رقم ٥٤ ويصف توليه رئاسة بلدية دمشق. هذا هو رقم القيد الذي أحالت إليه حاشية الرحلة في ترجمة عبد الله، بينما يقع عبد الله أخو خليل في القيد رقم ٦١٤ من الكتاب نفسه.'],
  [zafirBio]: ['الموسوعة العربية، ظافر القاسمي', 'https://mail.arab-ency.com.sy/details/161577',
    'ترجمة حقوقي ومؤرخ ولد بدمشق، وتعيين والده جمال الدين واشتغاله بالمحاماة والنشر.'],
  [zafirEntry]: ['أحمد العلاونة، ذيل الأعلام، ترجمة ظافر القاسمي', 'https://alkitabdar.com/wp-content/uploads/dhayl_alawinah_1998.pdf#page=109',
    'يضبط الاسم، ويذكر كتابه في سيرة أبيه جمال الدين وتحقيقه قاموس الصناعات الشامية.'],
  [daily]: ['WorldCat، حوادث دمشق اليومية، بيانات طبعة القاهرة ١٩٥٩',
    'https://search.worldcat.org/title/hwadth-dmshq-alywmyh-1154-1175-1741-1762-m/oclc/16840261',
    'يسجّل أحمد البديري الحلاق جامعًا، ومحمد سعيد القاسمي منقّحًا، وأحمد عزت عبد الكريم محققًا وناشرًا.'],
  [dailyEdition]: ['صورة غلاف حوادث دمشق اليومية، طبعة ١٩٥٩',
    'https://majma.ly/wp-content/uploads/2021/06/معجم-اليوميات-الليبية-نسخة-نهائية-6_5_2021-1.pdf#page=41',
    'إعادة تصوير صفحة العنوان في معجم اليوميات الليبية. تتيح مقابلة أسماء الجامع والمنقّح والمحقق كما وردت على أصل الطبعة.'],
  [budayriBio]: ['الموسوعة العربية، أحمد البديري الحلاق', 'https://arab-ency.com.sy/overview/15627',
    'تذكر أسرته في القبيبات بالميدان، ومزاولة الحلاقة من أب وجد، ودكانه قرب قصر العظم وتأليفه اليوميات.'],
  [maternalGlass]: ['حسن سنديان، مقابلة أحمد الحلاق في صالون سوريا، ١٩ أيار ٢٠٢٢',
    'https://www.salonsyria.com/مهن-على-طريق-الزوال/',
    'يسمّي صاحب الورشة «أبو محمود» ويضع المعمل مقابل باب شرقي. يصرح الحرفي بأن بيت القزّاز أسرة والدته وأن المعرفة آلت إلى أسرته.'],
  [glassAP]: ['أسوشيتد برس، مقابلة أحمد الحلّاق عن انتقال نفخ الزجاج بين البيوت',
    'https://www.youtube.com/watch?v=2Vukt7ytDEQ',
    'في الشهادة العربية المنسوبة لأحمد يذكر أن والده تعلّم من جدّه من القزّاز، وأن الأب علّم أولاده.'],
  [glass1969]: ['سانا، تصريح أحمد الحلاق عن خان الزجاج، إعادة نشر في نبض',
    'https://nabdn.com/post/18406404/الحرفي-أحمد-الحلاق-نفخ-الزجاج-يدوياً-تراث-سوري-أصيل',
    'يعزو افتتاح معمل الأسرة بخان الزجاج عند باب شرقي عام ١٩٦٩ إلى شهادة أحمد، ويذكر انتقال الحرفة في الشاغور من القزّاز إلى أبناء البنات.'],
  [glassAFP]: ['فرانس برس، مقابلة محمد الحلاق عن ورشة الزجاج، ٢٠٢٠',
    'https://al-ain.com/article/hand-made-glass-industry-syrian-family',
    'تصريح محمد عن اشتغاله مع شقيقيه مصطفى وخالد وتعلّمهم جميعًا عن والدهم.'],
  [glassXinhua]: ['شينخوا، مقابلة محمد الحلاق بعد إدراج نفخ الزجاج، ٢٨ كانون الأول ٢٠٢٣',
    'https://arabic.xinhuanet.com/20231229/fce450fa1b434bfe973c4f72aa1962d0/c.html',
    'يتحدث محمد عن تعليم ابنه ومشاركة إخوته وأبناء إخوته واستعداد حفيده للتعلّم.'],
  [glassPhoto]: ['اليونسكو، صور ملف ترشيح نفخ الزجاج السوري ٠١٩٥٦',
    'https://ich.unesco.org/en/8a-urgent-safeguarding-list-01324?call=slideshow&id=01956&include=slideshow_inc.php&mode=scroll&width=620',
    'تسمّي بطاقة صورة الأمانة السورية للتنمية، المؤرخة ٢٠٢٢، الحرفي أحمد الحلاق وتوصف عمله في تشكيل الزجاج.'],
  [glassName]: ['الإدارة العامة للصناعة، تقديم أحمد محمود الحلاق في شهادة عن نفخ الزجاج',
    'https://t.me/s/tusrt?q=%23الغرفة_الفتية_الدولية_بدمشق',
    'تعرّف المادة الحرفي الظاهر فيها باسم أحمد محمود الحلاق وكنية أبي محمود، في تقديم لحملة توثيق الحرف.'],
  [glassMahmoudInterview]: ['خالد يعقوب عويس، مقابلة أحمد الحلاق وابنه محمود في ذا ناشيونال، ٢٧ تشرين الثاني ٢٠٢٦',
    'https://www.thenationalnews.com/news/mena/2026/11/27/syria-glass-economy-old-city/',
    'يصف أحمد انتقال أبيه من العمل بأجر في صناعة الزجاج إلى فتح ورشته خارج باب شرقي. ويتحدث محمود في المقابلة عن أبيه أحمد أبو محمود وتعليمه الحرفة.'],
  [glassMuayyad2010]: ['شبكة النبأ، شهادة أحمد ومؤيد الحلاق في مادة عن صناعة الزجاج، تشرين الأول ٢٠١٠',
    'https://annabaa.org/nbanews/2010/10/055.htm',
    'تسمّي المادة مؤيدًا ابن أحمد وتورد حديثه أثناء التدريب في الورشة. قُرئت الفقرة من الفهرسة النصية، وتعذّر فتح صفحة النشر كاملة أثناء التحقق.'],
  [glassAkhbar2019]: ['الأخبار، مقابلة محمد الحلاق أبو نعيم في خان الزجاج، العدد ٣٧٩٣، ص ٧، ٢٨ حزيران ٢٠١٩',
    'https://media.al-akhbar.com/PDF_Files/3793/alakhbar20190628.pdf#page=7',
    'يسمّي التحقيق محمدًا بكنية أبي نعيم، ويصف عمله مع أخ له من الشاغور قرب باب شرقي. ويروي محمد أنه أخذ الحرفة من أبيه وأنه لم يستطع نقلها إلى ابنه حينئذ.'],
  [glassSharedWorkshop]: ['طارق ميري، الميادين بالإسبانية، زيارة أحمد الحلاق في معمل نفخ الزجاج',
    'https://espanol.almayadeen.net/noticias/cultura/1812853/el-arte-del-vidrio-soplado-surge-al-calor-de-artista-de-siria',
    'يصف التقرير استئناف أحمد العمل في المعمل مع أخيه محمد. عُوينت عبارة الأخوّة في النص المفهرس، ولم تُفتح صفحة الناشر مباشرة أثناء التحقق.'],
  [glassMuhammadWorkshop]: ['مشغل، بطاقة الحرفي محمد الحلاق أبو نعيم',
    'https://mashgal.com/en/craftswomen/muhammad-alhallak-abu-naeem/',
    'يعيّن دليل الحرفيين محمدًا بكنية أبي نعيم في معمل أبو أحمد الحلاق وأولاده مقابل باب شرقي.'],
  [glassNaeem]: ['Østerland، دليل الحرفيين، محمد محمود الحلاق ونعيم',
    'https://oesterland.world/pages/artisans',
    'تسمي بطاقة الجهة المتعاملة مع الحرفي محمد محمود الحلاق أبا نعيم وتذكر أن ابنه نعيم يعمل معه. وتؤرخ نشاط العائلة في باب شرقي منذ ١٩٦٥.'],
  [glassMuhammad1969]: ['إرم نيوز، مقابلة محمد الحلاق عن ورشة الباب الشرقي',
    'https://www.eremnews.com/entertainment/8pd7av8srf',
    'يؤرخ محمد افتتاح المشغل بسنة ١٩٦٩، ويذكر توقفه وإخوته عن ممارسة المهنة خلال الحرب.'],
  [glassWorkshopVisit]: ['الميادين، زيارة مشغل أبو أحمد ومقابلة أحمد الحلاق عن الفرن',
    'https://www.almayadeen.net/investigation/الأزمة-تخمد-لهيب-آخر-فرن-للزجاج-اليدوي-في-دمشق',
    'يضع التقرير المشغل مقابل سور باب شرقي، ويفصل أحمد مراحل العمل بالفرن وكيف تلقّى الحرفة من أبيه.'],
  [rashidEarlyInterview]: ['البيان، مقابلة رشيد الحلاق عن والده وبداياته في النوفرة، ١٤ نيسان ٢٠٠٧',
    'https://www.albayan.ae/one-world/2007-04-14-1.766305',
    'يتحدث رشيد عن وفاة والده حين كان في الخامسة عشرة وعن تركه المدرسة لإعالة أمه، ويسمّي صاحب النوفرة أحمد الربّاط في روايته عن بدايته في الحكاية.'],
  [rashidIfpo]: ['المعهد الفرنسي للشرق الأدنى، تقديم الجزء الثاني عشر من سيرة الظاهر بيبرس',
    'https://www.ifporient.org/978-2-35159-703-23/',
    'يشير الناشر إلى إهداء الجزء إلى ذكرى رشيد الحلاق أبو شادي في أيلول ٢٠١٤، ويفصل تعاون الحكواتي مع المحققين في توضيح الرواية الشفوية.'],
  [rashidName]: ['الهيئة العامة السورية للكتاب، التراث الشعبي، حاشية رشيد سعيد الحلاق',
    'https://syrbook.gov.sy/wp-content/uploads/2021/08/torathnet.pdf#page=15',
    'تضبط الحاشية ١٠ اسم أبو شادي رشيد سعيد الحلاق وتذكر عودته إلى النوفرة سنة ١٩٩٠.'],
  [rashidAP]: ['أسوشيتد برس، لقاء مع حكواتي النوفرة، إعادة نشر في صحيفة مكة',
    'https://makkahnewspaper.com/article/39426/%D8%A3-%D8%A8---%D8%AF%D9%85%D8%B4%D9%82',
    'يسمي شادي ابن رشيد ويعرض ظروف انتقال الأسرة إلى لبنان، ويذكر الغوطة منطقةً لمسقط رأس رشيد.'],
  [shadiInterview]: ['مصراوي، حوار شادي الحلاق عن مسرح خيال الظل، ١٧ كانون الأول ٢٠١٨',
    'https://www.masrawy.com/news/news_various/details/2018/12/17/1480823/العرائس-تكسب-الحرب-كيف-عادت-الحياة-لآخر-فنان-خيال-ظل-في-سوريا-حوار-',
    'يصف شادي عمله مع أبيه في تجارة العصرونية ثم تجربته الخاصة في خيال الظل والعروض وصناعة الدمى، ويؤرخ عرضه الأول بسنة ١٩٩٣.'],
  [shadiConsent]: ['شادي رشيد الحلاق، رسالة مؤرخة في ١٧ شباط ٢٠١٦، مرفق ترشيح اليونسكو ٠١٣٦٨، ص ١',
    'https://ich.unesco.org/doc/src/36723.pdf?t=1495610884#page=1',
    'يعرّف شادي نفسه بأنه ابن حكواتي دمشق رشيد الحلاق، ويذكر ممارسته خيال الظل منذ ١٩٩٣، وورشًا للجمهور ومشاركته في عرض دمى قديمة بمتحف التقاليد الشعبية بقصر العظم. تاريخ الرسالة المدوّن سابق لختم استلام المرفق.']
};

export const hallaqPlaces = [
  {id:hassanMosque,title:'جامع حسّان في قصر الحجاج',aliases:['مسجد حسّان','جامع حسان باب الجابية','شارع قصر الحجاج'],
    description:'يقع عند الزقاق المؤدي إلى دار القرآن الصابونية من شارع قصر الحجاج. تولّى أحمد الحلاق القاسمي إمامته وخطابته خلفًا لأبيه محمد وفق الترجمتين.',
    refs:[hassanEncyclopedia,ajmiAhmad184,ahmadTatimma]},
  {id:newAqsabMosque,title:'مسجد الجديد في محلة الأقصاب',aliases:['الجامع الجديد بالأقصاب','مسجد الجديد العمارة البرانية','مسجد الجديد شارع الملك فيصل'],
    description:'مسجد على امتداد شارع الملك فيصل في العمارة البرانية، في المحضر الوقفي ٤٨٥. تؤرخ مديرية الأوقاف تجديده بإدارة أحمد القاسمي سنة ١٣٥٩ هـ.',
    refs:[newAqsabAwqaf,newAqsabShihabi]},
  {id:minbar,title:'جامع المنبر في داريا',aliases:['مسجد المنبر','حارة جامع المنبر','مدخل سوق عجم'],
    description:'تذكر ترجمة حبيب الحلاق أنه تولّى الإمامة والخطابة هنا قبل انتقاله إلى جامع طه. وتضع تغطية محلية حارة الجامع عند مدخل سوق عجم.',
    refs:[habibBiography,minbarMemory,minbarLocation]},
  {id:taha,title:'جامع طه في داريا الغربية',aliases:['مسجد طه','وقف جامع طه','جامع طه شارع الثورة'],
    description:'تذكر ترجمة حبيب الحلاق أنه بقي إمامًا وخطيبًا هنا حتى وفاته. وتضع شهادة محلية الجامع في شارع الثورة قرب جامع العباس، ويذكر إعلان للأوقاف وقف الجامع في داريا الغربية.',
    refs:[habibBiography,tahaMemory,tahaEndowment]},
  {id:hallaqCourtyard,title:'حوش الحلاق في محلة اليهود',aliases:['حوش الحلاق','دار حسن الحلاق'],
    description:'تحيل معاملة بيع في ٥ رجب ١٢٢٧ هـ إلى حوش الحلاق، وتضع دار حسن الحلاق على الحد القبلي للعقار المباع. تعيين الموضع على مستوى المحلة، ويحتاج ضبط موقعه الحالي إلى مقابلة حدود العقار مع خريطة تاريخية.',
    refs:[hasanCourtyard,courtyardCalendar,'farhiQuarterSurvey']},
  {id:fridayMarket,title:'سوق الجمعة في محلة اليهود في قيد خضر الحلاق',aliases:['سوق الجمعة في محلة اليهود','سوق الجمعة بدمشق القديمة','وقف محمد القطان'],
    description:'يسمّي عقد ١٨٩٣ سوق الجمعة في محلة اليهود، ويذكر دارين متلاصقتين برقمَي ٤٣ و٤٥ في القيد. تعود الأرقام إلى وصف القيد التاريخي. ويمكن تتبّع موضع الوقف عبر أوصاف الجوار قبل تعيينه على خريطة حديثة.',
    refs:[khidrLease,yahyaAgency,'farhiQuarterSurvey']},
  {id:anaba,title:'جامع العنابة في باب السريجة',aliases:['جامع العنابي','جامع العنابة','جامع العنابي في القنوات'],
    description:'تذكر مذكرات جمال الدين القاسمي أن مصطفى الحلاق حضر اجتماعًا في حجرته بجامع العنابة في باب السريجة. يدرج دليل الأوقاف جامع العنابي في الباب نفسه، ويضعه تقرير الترميم في طريق الحجر وسط السوق.',
    refs:[mustafaMeeting,anabaAwqaf,anabaStreet]},
  {id:daqqaqin,title:'سوق الدقّاقين عند البزورية ومدحت باشا',aliases:['الدقاقين','محلة الدقاقين','شارع حسن الخراط'],
    description:'تضع مقابلة محمد الحلاق متجر أسرته في الدقاقين عند البزورية ومدحت باشا. ويضع معجم دمشق خَان الدقاقين قبالة طرف البزورية الجنوبي. يتحدد موضع المتجر على مستوى المحلة.',
    refs:[merchantsInterview,daqqaqinEntry,daqqaqinStreet]},
  {id:baytSahm,title:'بيت سحم في دلائل صناعة آل الحلاق',aliases:['بيت سحم','ببيلا','عبد القادر الحلاق وأولاده','Bayt Sahm'],
    description:'يذكر الدليل الصناعي السوري والصفحات الطبية السورية بيت سحم في ريف دمشق موضعًا لمنشأة عبد القادر الحلاق وأولاده.',
    refs:[industryDirectory,industryMedical]}
];

const profile = (id, title, summary, aliases, places, articles, claims) =>
  ({id, title, summary, aliases, places, articles, claims});

export const hallaqProfiles = [
  profile(hub, 'أسرة الحلاق في دمشق وبيوت الاسم',
    'دليل لبيوت الحلاق في دمشق ومحيطها، من ذكر بيت السنجاري في ميدان الحصى إلى الحلاق القاسمي والناسخ علي بن بكري وبيوت سجلات المحاكم وداريا ودير عطية والزجّاجين والحكواتية والتجّار.',
    ['آل الحلاق','الحلاق','الحلّاق','الحلاّق','Hallaq','Hallak','al-Hallaq','الحلاق القاسمي','الحلاق الزجاج'],
    ['damascus', midanHasa, sinaniyya, hassanMosque, newAqsabMosque, anaba, shaghur, babSharqi, nawfara, daqqaqin, baytSahm, 'bab-tuma', 'bab-al-barid', 'kafr-souseh', deirAtiyah, jewishQuarter, hallaqCourtyard, fridayMarket, darayya, minbar, taha], [], [
      ['محمد شاه الحلاق وبيت السنجاري', 'يسمّيه ابن طولون محمد شاه بن قاسم الحلاق، ويذكر شهرته ببيت السنجاري في خبر بميدان الحصى سنة ٩١٠ هـ. تبقى صلته بالبيوت اللاحقة قيد التحقق.', [sanjariIbnTulun,sanjariIbnTulunEdition]],
      ['علي بن بكري الحلاق الناسخ', 'تسمّيه أوصاف ثلاثة مخطوطات بين ١١٧٦ و١١٩١ هـ. يعيّن فهرس كامبريدج رقم حفظ الجلد الثاني من تاريخ ابن عساكر، وتفتح صورة خاتمة من الظاهرية سنة ١١٦٠ هـ مجالًا لمقارنة الخط والاسم. تبقى صلته بالقاسميين وبابن بدير قيد التحقق.', [scribeAzhar,scribeBrowne,scribeQuran,scribePoetryColophon]],
      ['بيت الحلاق القاسمي ومصاهرة الدسوقي', 'يسمي جمال الدين جده قاسمًا وزوجته عائشة بنت فاطمة بنت محمد الدسوقي، ويعيّن ابنهما محمد سعيد أبًا له. وفي إجازته للكتاني سنة ١٣٢٢ هـ يعيد تسمية أبيه وجدّه، ويذكر صالح الدسوقي أستاذًا لقاسم وخالًا لجدّته. وتصل هذه الشهادات صلات الأسرة بجامعي حسان والسنانية.', [asbatAisha,asbatSaid,asbatSalih,asbatDasuqiChain,jamalKattaniIjaza,jamalKattaniDate]],
      ['بيت بكر ودير عطية', 'تسمّي رواية أحمد القاسمي المدونة سنة ١٤٠٧ هـ أبا بكر قاسم بن عمر في دير عطية وتذكر أخاه محمدًا. ويتيح نص محمد سعيد عن والده قاسم الحلاق تتبّع أسماء هذا الفرع حتى أبي بكر والد إسماعيل. تربط المصادر المتأخرة بين أبي بكر والد إسماعيل وأبي بكر قاسم بواسطة محمد أمين بدرجة ثقة محدودة.', [qasimSonBiography,ahmadAncestry,ahmadAncestryAttribution,qasimiAncestryArticle]],
      ['فرع محمد بن قاسم وأوقاف دمشق', 'خلف أحمد أباه محمدًا في إمامة جامع حسّان وخطابته. وتوثق لوحة مسجد الجديد تجديده في عهده، وتثبت مقدمة مجموعة الأوقاف أنه كان يدير أوقاف حلب في ١٩٤٧. وتؤيد ترجمتان تسمية أخويه وأبنائه الأربعة.', [ajmiAhmad184,newAqsabAwqaf,halabAwqafPreface,ghurarSons,ajmiAhmad186]],
      ['بيت مصطفى بن علي الحلاق', 'تذكر ترجمة معاصرة عمل الجدّ في الحلاقة والحمّام، وتجارة أبيه بالتبغ، وتدريس مصطفى في القنوات وعمله في وكالة الدعاوى. يثبت القاسمي صحبته ويذكر مجلس العنابة، وتظل درجة القرابة بينهما قيد التحقق.', [mustafaTabaqat,mustafaTeaching,mustafaMeeting,mustafaCousinReport]],
      ['رواية بيت المبيّض', 'ينسب سامي مبيّض ظهور اللقب إلى انتقال أحد أفراد بيت الحلاق إلى تبييض الأواني. وتظهر في إعلان عربي مبيّض في سوق الخجا سنتا ١٩٣٦ و١٩٣٧. تبقى مطابقة الفرع التجاري بصاحب الرواية عن تغيّر اللقب رهن قيد أقدم.', [moubayedAccount,moubayedAdvertisement,moubayedDirectory]],
      ['القاسمية السعيدية', 'خصّ جمال الدين ذرّية والده محمد سعيد بهذه التسمية، وذكر في الحاشية ثلاث زوجات أخريات للجد قاسم وفروعًا أخرى له. وفي ترجمة حسن جبينة عيّن شقيقته عائشة وذكر دوره في زواجها من قاسم.', [asbatBranches, asbatSaid, asbatHasan]],
      ['أخوّة في مراسلات القاسمي', 'سمّى جمال الدين قاسم خير الدين وصلاح الدين أخوين له في مراسلاته مع الألوسي. ووصف في رسالة سنة ١٣٣١ هـ إقامته مع أشقائه في دار أبيهم محمد سعيد.', [jamalKhayrLetter,jamalSalahLetter,jamalHouseLetter,ghazziIjaza]],
      ['أبو قورة والرفاعي والغبرة', 'سمّى ظافر القاسمي فاطمة بنت محمد أبو قورة زوجةً لوالده جمال الدين. ونقل من مفكرة والده عقد منيرة بنت جمال الدين على حسن بركات الرفاعي. وسمّى سميح الغبرة أمّه نظمية بنت جمال الدين.', [zafirFatima, zafirMuniraDiary, ghabbraTestimony]],
      ['مصاهرة آل العظم', 'يصف جمال الدين خليل بك العظم بصهره في مفكرة سنة ١٣٢٨ هـ. ويعيّن ظافر زوجته ابنةَ محمد سعيد الوحيدة. ويسمّي العجمي فاطمة الابنة الوحيدة المذكورة في قائمة أولاد محمد سعيد، وهو ما يرجّح تعيين الزوجة بدرجة متوسطة.', [azmJourney,azmCraftBiography,ajmiSaidChildren]],
      ['بيت نفخ الزجاج', 'يصرح أحمد الحلاق بأن القزّاز أهل والدته. ويسمّي محمود الحلاق أحمد أبًا له، ويسمّي دليل الحرفيين نعيمًا ابنًا لمحمد الحلاق أبي نعيم. ويضع تحقيق ميداني أحمد ومحمد في الورشة نفسها ويصفهما بالأخوين، وهي صلة متوسطة الثقة.', [maternalGlass, glassMahmoudInterview, glassNaeem, glassSharedWorkshop, glassMuhammadWorkshop]],
      ['بيت الحكواتي وخيال الظل', 'يصرّح شادي الحلاق بأبوّة حكواتي دمشق رشيد له في رسالته المؤرخة سنة ٢٠١٦. ويذكر المعهد الفرنسي تعاون الأب مع مشروع نشر سيرة بيبرس، ويوثّق ملف اليونسكو مساهمة الابن في ورش خيال الظل.', [shadiConsent,rashidAP,rashidIfpo,'unescoShadowConsent']],
      ['تجار الدقاقين وصنّاع بيت سحم', 'يروي محمد الحلاق عمل أربعة أجيال في التجارة وافتتاح معمل صابون النجاح. وتسمّي الدلائل المهنية منشأة عبد القادر الحلاق وأولاده في بيت سحم باسم الشركة المتحدة. تظل القرابة بين البيتين قيد التحقق.', [merchantsInterview,merchantsPrint,industryDirectory,industryMedical]],
      ['محمد أكرم الحلاق والمشكاة', 'يصف محمد أكرم بدايته في تجارة المواد الغذائية في البزورية. ويعيّن سجل المنتجات مؤسسته التجارية باسم المشكاة، وتذكر نشرة العلامات الأردنية انتقال ملكية علامة لكستر إلى مؤسسته بوثيقة تنازل مؤرخة في ٢٠٢٢.', [akramInterview,akramGs1,lexterApplication,lexterAssignment]],
      ['بيت توفيق الحلاق بين دير عطية وباب توما وتشيلي', 'يروي توفيق طفولته في دير عطية ثم انتقال الأسرة إلى باب توما في سن التاسعة. وتسمّي روايته جدّته لأبيه مريام مندس وتذكر أن والده ولد في تشيلي. تبقى صلة هذا البيت بالقاسميين قيد التحقق.', [tawfiqInterview,tawfiqChile,qasimScan]],
      ['بيت حبيب الحلاق في داريا', 'تنقل ترجمة كتبها تلميذه عبد الأكرم السقا تسلسل حبيب بن عمر بن يوسف بن محمد الحلاق. وتذكر دراسته في دمشق ثم توليه الخطابة في جامعي المنبر وطه في داريا. تبقى صلة بيته ببيوت لقب الحلاق الأخرى قيد التحقق.', [habibBiography,habibIndex]],
      ['بيت خضر الحلاق في محلّة اليهود', 'تسمّي ثلاثة قيود إسحاق ثم ابنه يحيى ثم حفيده خضرًا، وتعيّن إسحاق ويحيى ولدين لخضر. ويذكر عقد الإيجار سوق الجمعة، كما تسجّل وكالة سنة ١٩٠٢ مبلغًا لابنه يحيى على وقف القطان.', [khidrLease,ishaqCourt,yahyaAgency]],
      ['أسماء متفرقة في القيود', 'ترد دار حسن الحلاق في حدود عقار، وسليمان بن روفائيل الحلاق في اتفاق لغسّالي القماش، وعبد القادر بن محمد بن حسين الحلاق بين أهل الخبرة في قسمة دار. تبقى صلات هؤلاء ببيت خضر وبالبيوت المعروفة قيد البحث.', [hasanCourtyard,sulaymanCloth,abdAlQadirExpert]],
      ['الحلاقة في باب البريد', 'يسمّي ابن بدير أحمد الحلاق ابن حشيش أستاذه في الصنعة. وتذكر قراءة المخطوط دكان المعلّم في باب البريد. ويذكر ابن بدير في حوادث ١١٥٥ هـ مولودة سُمّيت صالحة وشراء البيت في محلة التعديل.', [budayriHousehold,budayriApprenticeship]],
      ['أهل بيت ابن بدير وآل الجباوي', 'يُقرأ اسم أبي المؤرخ في قيد تملّك من مخطوط برلين. ويسمّي المؤرخ مصطفى ابنًا له في نص اليوميات. ويصف يحيى أفندي الجباوي بلفظ «نسيبنا»، وتوضح مراجعة الوقف هوية يحيى وأخيه إبراهيم، فيما يبقى وجه القرابة أو المصاهرة قيد البحث.', [budayriOwnership,budayriMustafa,jibawiArrival,jibawiCourt]],
      ['تعاون تعليمي في كفرسوسة', 'تورد تغطية ورشة في شباط ٢٠٢٦ اسم إيمان الحلاق بصفتها مدرّبة واسم رغداء أحمد ذو الغنى بصفتها معدّة البرنامج. وتبقى صلات النسب والمصاهرة بآل ذو الغنى وسعيد الإيتوني والعرقسوسي والوتار قيد البحث.', [dhulGhinaWorkshop]]
    ]),
  profile(aliBakri, 'علي بن بكري الحلاق الدمشقي وبيت الناسخ',
    'تتبع الصفحة ثلاثة مخطوطات منسوبة إلى الناسخ بين ١١٧٦ و١١٩١ هـ، وتقابل اسمه بخاتمة محفوظة من سنة ١١٦٠ هـ تحمل اسم علي بن الحاج بكري.',
    ['علي بن بكري الحلاق','علي بن بكري الحلاق الدمشقي','علي بن بكري الحلاق بن درويش الدمشقي','بكري الحلاق','درويش الحلاق','Ali ibn Bakri al-Hallaq'],
    ['damascus','zahiriyya-library'], ['ali-qasim-ibn-asakir-authorship-hearing'], [
      ['١١٦٠ هـ | خاتمة منتقى شعر أبي تمام', 'يظهر اسم علي بن الحاج بكري وتاريخ النسخ في خاتمة نسخة الظاهرية ٦٦٥٤. يوافق الاسم واسم الأب ما ورد في أوصاف مخطوطات علي الحلاق، ويضيف القيد لقب الحاج للأب. مطابقة الناسخَين محدودة الثقة إلى حين مقابلة الخط والتوقيع.', [scribePoetryColophon,scribePoetryDescription]],
      ['١١٧٦ هـ | حاشية بلاغية في فهرس الأزهر', 'تسمّي بطاقة حاشية الشيراني على شرح العصام على السمرقندية علي بن بكري الحلاق الدمشقي، وتعيّن الأوراق ١–٣٢ في المجموع الذي يحمل رقم ٣٤٧٦٣ حليم.', [scribeAzhar]],
      ['١١٨٣ هـ | الجلد الثاني من تاريخ مدينة دمشق', 'يعيّن فهرس كامبريدج الرقم Add. 2927 للجلدين الأول والثاني، ويذكر اسم علي بن بكري وسنة ١١٨٣ هـ في آخر الثاني. وينقل المنجّد الصيغة الكاملة علي بن بكري الحلاق الدمشقي. يخص رقم Add. 2928 الجلد الثالث.', [scribeBrowne,scribeCambridge]],
      ['١١٩١ هـ | مصحف الظاهرية', 'تُظهر الصفحة المطبوعة من الفهرس اسم علي بن بكري الحلاق بن درويش الدمشقي وتاريخ النسخ. رقم الحفظ ٢٧٢ في فهارس الظاهرية. ويضيف الخيمي ذكر قيد وقف مصطفى الخوام على ذريته سنة ١٢٩٠ هـ، بعد النسخ بنحو قرن هجري. القيد شاهد على تاريخ المصحف وتداوله، وقرابة الخوام بالناسخ تحتاج إلى وثيقة مستقلة.', [scribeQuran,scribeKhaymi]],
      ['بكري ودرويش | درجتان من الثقة', 'تتفق أوصاف المخطوطات الثلاثة على اسم الأب بكري، بدرجة ثقة عالية. وتدعم الصيغة الأطول في فهرس المصحف قراءة درويش جدًّا لعلي، بدرجة متوسطة حتى تُقابل بخاتمة المصحف أو بشاهد مستقل.', [scribeAzhar,scribeCambridge,scribeQuran,scribeKhaymi]],
      ['الموضع وصلة البيوت الأخرى', 'تصف الشواهد عليًا بالدمشقي، وتظهر الظاهرية على الخريطة بوصفها جهة الفهرسة التاريخية للمصحف. لا تعيّن المصادر المذكورة دار الناسخ أو موضع النسخ. تبقى صلة بيته بقاسم بن صالح الحلاق أو بأحمد بن بدير قيد التحقق.', [scribeQuran,qasimAlam,budayriApprenticeship]]
    ]),
  profile(habib, 'بيت حبيب بن عمر بن يوسف الحلاق في داريا',
    'أربعة أجيال سمّاها عبد الأكرم السقا في ترجمة أستاذه. تتتبّع الصفحة انتقال حبيب من بيت والده في داريا إلى مجالس العلم بدمشق ثم عودته للخطابة في داريا.',
    ['حبيب الحلاق','حبيب عمر الحلاق','حبيب بن عمر بن يوسف بن محمد الحلاق','عمر بن يوسف الحلاق','يوسف بن محمد الحلاق','الحلاق داريا','Habib Umar al-Hallaq'],
    [darayya,'damascus',minbar,taha], [], [
      ['أربعة أجيال | ثقة متوسطة', 'تقرأ ص ٥٠١ في الاسم حبيب بن عمر بن يوسف بن محمد الحلاق. ويذكر تلميذه ولادته بدار والده في داريا سنة ١٣٣٢ هـ. تعود سلسلة الأسماء إلى شهادة التلميذ، وتحتاج إلى مقابلة بقيود مستقلة.', [habibBiography,habibIndex,habibSupplement]],
      ['مجالس حبيب في دمشق', 'درس على علي الدقر وهاشم الخطيب ومحمد الواوي، وحضر مجلس بدر الدين الحسني. وكانت أكثر دراسته على محمد الهاشمي في جامع النورية وفي بيته بحسب الترجمة. تذكر الصفحة صلته بالطريقة الشاذلية الدرقاوية.', [habibBiography]],
      ['العمل والإمامة في داريا', 'عمل في الزراعة، وعُيّن إمامًا وخطيبًا في جامع المنبر ثم انتقل إلى جامع طه، وبقي فيه حتى وفاته. وتؤيد شهادة علي الشربجي خطابة حبيب في المنبر. وتذكر ترجمة تلميذه السقا أنه تولّى إمامة المنبر كذلك. تبقى تواريخ تولّيهما وتحديد ترتيب الأئمة رهن وثائق الأوقاف.', [habibBiography,minbarMemory,saqqaMemory,tahaEndowment]],
      ['الوفاة ومكان الدفن', 'تؤرخ خاتمة الترجمة الوفاة في داره بداريا في ١٢ ربيع الأول ١٤٠٧ هـ، وتذكر دفنه في المقبرة الشمالية. يقابل اليوم الهجري نحو ١٤ تشرين الثاني ١٩٨٦، بينما يطبع عنوان الترجمة وتتمة الأعلام سنة ١٩٨٧. يبقى ضبط اليوم الميلادي المحلي وموضع القبر رهن وثيقة من داريا.', [habibBiography,habibCalendar,habibSupplement]],
      ['صلة البيوت الأخرى | قيد التحقق', 'تنتهي سلسلة داريا المسماة بمحمد. يحتاج ربطه بالحلاق القاسمي أو ببيت توفيق الحلاق من دير عطية إلى شاهد يسمّي طرفي القرابة أو المصاهرة.', [habibBiography,asbatBranches,tawfiqCv]]
    ]),
  profile(khidr, 'بيت خضر الحلاق في سجلات محلة اليهود بدمشق',
    'تسمي قيود دمشق في ١٨٩٣ و١٩٠٢ أربعة أجيال من بيت الحلاق في محلة اليهود، وتحدد عمل إسحاق في الصياغة، ومعاملتين لخضر على وقف القطان.',
    ['خضر بن يحيى بن إسحاق الحلاق','خضر الحلاق','يحيى بن إسحاق الحلاق','إسحاق بن خضر بن يحيى الحلاق','يحيى بن خضر الحلاق','الحلاق الصائغ','الحلاق في محلة اليهود'],
    [jewishQuarter,fridayMarket], [], [
      ['أربعة أجيال | ثقة عالية', 'يسمّي عقد سنة ١٨٩٣ المستأجر خضر بن يحيى بن إسحاق الحلاق. وفي العام نفسه يرد ابنه إسحاق بن خضر بن يحيى في قيد وكالة آخر. وتسمّي وكالة ١٩٠٢ يحيى ابنًا لخضر. يتكرر اسما إسحاق ويحيى بين جيل الأجداد وجيل الأبناء.', [khidrLease,ishaqCourt,yahyaAgency]],
      ['حجة السناجقية سنة ١٢٧٩ هـ', 'تحيل وكالة ١٩٠٢ على حجة أقدم، مؤرخة في ٢٢ ربيع الثاني ١٢٧٩ هـ، في سياق استحقاق يحيى ابن خضر من وقف القطان. تصلح الإحالة لتعيين الحجة المطلوبة عند مراجعة السجل. وتبقى صلة يحيى الأكبر بالكشك رهن نص يسمّيهما.', [yahyaAgency,khidrLease,kashkSale]],
      ['إسحاق الصائغ | ثقة عالية في صفة القيد', 'ورد إسحاق بن خضر بن يحيى الحلاق ضمن المعرّفين بأطراف وكالة سارة بنت يوسف شايك، وسمّاه القيد صائغًا. تعطي الوثيقة مثالًا على استعمال الحلاق في الاسم مع التصريح بحرفة أخرى.', [ishaqCourt]],
      ['عقد سوق الجمعة | ثقة عالية في الموضع النصي', 'في ٢١ جمادى الأولى ١٣١١ هـ استأجر خضر أرض دارين متلاصقتين من ناظر وقف محمد القطان. يذكر النص أرقام الدارين وحدودهما، وأجرة سنوية قدرها ٧٥ غرشًا لثلاث مدد من ثلاث سنين.', [khidrLease]],
      ['وكالة البزورية | ثقة عالية', 'في ٣ ذي الحجة ١٣١٩ هـ وكّل خضر نسيم بن مراد بن سليمان في قبض ١٥٬٠٠٠ غرش مرصودة لولده يحيى على وقف القطان. يحتاج تعيين ما إذا كانت الدار في هذه الوكالة إحدى الدارين في عقد ١٨٩٣ إلى مطابقة الحدود والوثائق.', [yahyaAgency,khidrLease]],
      ['مرشّح للمقابلة في ١٨٣١ | ثقة محدودة', 'يذكر قيد بيع في المحلة يحيى بن إسحاق الكشك ويصفه بالحلاق. ويأتي اسم يحيى بن إسحاق في سلسلة خضر في قيد ١٨٩٣. يبقى تعيين يحيى رجلًا واحدًا رهن وثيقة تربط الاسمين أو تسمّي خضرًا ابنًا لصاحب قيد ١٨٣١.', [kashkSale,khidrLease,yahyaAgency]],
      ['حدود صلة البيوت | مفتوح', 'يسبق قيد حوش الحلاق وقيد سليمان بن روفائيل معاملات خضر بعقود. تتطلب صلة هذه الأسماء ببيت خضر تركة أو وقفًا أو قيدًا يذكر جيلًا وسيطًا. الإحالات في هذه الصفحة إلى نشر القيود سنة ٢٠١١.', [hasanCourtyard,sulaymanCloth,khidrLease,abdAlQadirExpert]]
    ]),
  profile(yahyaKashk, 'يحيى بن إسحاق الكشك الحلاق في قيد دمشق سنة ١٨٣١',
    'يعيّن قيد بيع دار في محلة اليهود اسم يحيى وأبيه ووصفه بالحلاق، ويتيح المقارنة مع اسم والد خضر في معاملات متأخرة.',
    ['يحيى بن إسحاق الكشك','يحيى الكشك الحلاق','يحيى الحلاق','إسحاق الكشك'],
    [jewishQuarter], [], [
      ['القيد والاسم', 'تطبع الصفحة ١٩٠ من نشر أكرم العلبي اسم يحيى بن إسحاق الكشك وتصفه بالحلاق. أرّخت خاتمة المعاملة في ٢٣ ذي القعدة ١٢٤٦ هـ، وطبعت إحالة السجل ٣٢٤، الصفحة ٧٢، الوثيقة ٦٦.', [kashkSale]],
      ['بيع الدار', 'يدور النزاع على ثمن دار في محلة اليهود قدره ألفا غرش. قدّم يحيى حجة الشراء وأقرّ الشهود دفع الثمن. يظهر في الطباعة تاريخ سابق للحجة هو ٢٠ رمضان ١١٤٤ هـ، بفارق ١٠٢ سنة هجرية عن القيد، ويظل ضبط تاريخ الحجة رهن فحص الأصل.', [kashkSale]],
      ['تعيين الهوية | ثقة محدودة', 'يتكرر اسم يحيى بن إسحاق في سلسلة خضر الحلاق، ويشترك القيدان في ذكر المحلة. ترد الكشك في قيد ١٨٣١ وحده. يحتاج ربط البيتين إلى حجة تسمّي خضرًا أو تربط صيغة الكشك بصيغة الحلاق في السلسلة نفسها.', [kashkSale,khidrLease,yahyaAgency]]
    ]),
  profile(tawfiq, 'أسرة توفيق الحلاق من دير عطية إلى باب توما',
    'ذاكرة أسرة انتقلت من القلمون إلى دمشق، واتخذت من دار في باب توما مسكنًا وموردًا من الإيجار، بحسب سيرة الكاتب والإعلامي توفيق الحلاق.',
    ['توفيق الحلاق','توفيق حلاق','دارنا العربية','الحلاق دير عطية','الحلاق باب توما','Tawfiq al-Hallaq','Tawfiq Hallak'],
    [deirAtiyah, 'bab-tuma', 'damascus'], [], [
      ['الميلاد والانتقال | ثقة عالية للبلدة', 'تعيّن سيرة الحلاق الذاتية دير عطية مكانًا لميلاده في ١ آذار ١٩٥٠. ويذكر في حديثه عن كتابه طفولته في دير عطية قبل إقامته في دمشق. ويضع فهرس الذاكرة السورية الميلاد في مدينة دمشق. تتقدّم في هذا الترجيح إفادة صاحب السيرة التي تفصّل تاريخ الميلاد وبلدته.', [tawfiqCv,tawfiqInterview,tawfiqMemory]],
      ['الدار وموضعها | ثقة عالية للحي', 'عيّن الحلاق الدار بحي باب توما في المدينة القديمة. ويذكر أنه انتقل إلى دمشق في سن التاسعة، مما يضع الانتقال نحو ١٩٥٩ عند مقابلة شهادته بتاريخ ميلاده. وخصّ الانتقال والبيت بحلقتين منشورتين في ٢٠٢٤. يبقى رقم العقار وتاريخ الانتقال الدقيق قيد البحث.', [tawfiqChile,tawfiqCv,tawfiqInterview,tawfiqMove,tawfiqHouse]],
      ['الأسرة والإيجار | ثقة متوسطة', 'بحسب قراءة أحمد العربي للجزأين الأول والثاني، انتقل البيت حين كان توفيق في التعليم الابتدائي، وخصصت الأسرة غرفًا من الدار للسكن وأجّرت غرفًا للأسر الوافدة إلى دمشق. وينسب الكاتب إلى الأم إدارة شؤون البيت بمساعدة دخل الإيجار، وإلى الأب العمل في النقل بالشاحنة إلى الكويت. تبقى أسماء الوالدين وقيد شراء الدار قيد البحث.', [tawfiqRead,tawfiqInterview]],
      ['جدّة الأب وولادة أبيه في تشيلي | ثقة متوسطة', 'يسمّي توفيق في شهادة منشورة جدّته لأبيه مريام مندس، ويذكر أنها نشأت في سانتياغو وأنها أنجبت والده في تشيلي من أب سوري. يرد الاسم بالتهجئة العربية في الشهادة، وتبقى كتابته الإسبانية وسجلّ ولادة الأب قيد التحقق.', [tawfiqChile,chileDirectory]],
      ['كتاب الذاكرة العائلية', 'صدر الجزء الأول من دارنا العربية بصيغة الرواية. تفيد شهادة المؤلف في تعيين مسار الأسرة والحي، ويضبط فهرس مكتبة قطر الوطنية بيانات الجزء الأول تحت الرقم ٢٧٣٣٦٧٢. يبدأ النطاق الزمني للسرد في تصريح المؤلف من ١٩٥٥، وتحتاج سنة الانتقال إلى شاهد يذكرها صراحةً.', [tawfiqCatalog,tawfiqInterview]],
      ['عروة ابن توفيق | ثقة متوسطة', 'يسمّي خبر منشور عن المخرج عروة الحلاق توفيقًا أبًا له. وتذكر بطاقة الناشر أن لتوفيق ابنًا، وترد تسمية عروة في الخبر الصحفي.', [orwaPress,tawfiqPublisher]],
      ['احتمال القرابة مع بيت القاسمي | مفتوح', 'تلتقي ذكريات توفيق ورواية أحمد القاسمي في دير عطية. عيّن أحمد أبا بكر قاسم بن عمر في البلدة. تحتاج مطابقة البيوت إلى تسمية جيل والد توفيق وجدّه في وثائق القرابة أو المصاهرة.', [tawfiqCv,tawfiqInterview,ahmadAncestry,ahmadAncestryAttribution]]
    ]),
  profile(qasimiAncestors, 'أجداد الحلاق القاسمي وبيت بكر في دير عطية',
    'ملف يقابل نص محمد سعيد عن أبيه قاسم بإفادة أحمد القاسمي عن أجداد البيت، ويراجع أسماء الحلقة التي تصل دمشق بدير عطية.',
    ['بيت بكر دير عطية','آل بكر القلمون','أبو بكر قاسم بن عمر','أبو قاسم بن عمر الكيلاني','محمد أمين بن أبي بكر قاسم','أبو بكر بن محمد أمين','ياسين القاسمي','أجداد الحلاق القاسمي'],
    [deirAtiyah,'damascus','adra-thoumin-route'], [], [
      ['قاسم وصالح وإسماعيل وأبو بكر', 'يورد محمد سعيد هذه الأسماء في ترجمة أبيه قاسم. ويكررها جمال الدين في ترجمته لنفسه كما نقلها ظافر. ويذكر نص إجازة الكزبري أن صالحًا كان متوفى بحلول ١٢ شوال ١٢٥٢ هـ. درجة صلة قاسم بصالح عالية، وصلتا صالح بإسماعيل وإسماعيل بأبي بكر متوسطتان.', [qasimSonBiography,zafirAncestry,qasimKuzbariIjaza,qasimKuzbariDate]],
      ['الرواية العائلية المؤرّخة', 'ينقل العجمي إفادة كتبها أحمد بن محمد القاسمي سنة ١٤٠٧ هـ. ويعيّن نصها أبا بكر قاسم بن عمر الكيلاني جدًّا أقام في دير عطية، ويربط به اسم بيت بكر، وينقل عن شجرة الأسرة خبر دفنه في البلدة. الثقة محدودة إلى حين العثور على شاهد قبر أو قيد محلي مؤرخ.', [ahmadAncestry,ahmadAncestryAttribution,ghurarFamily]],
      ['اسمان متشابهان وبينهما محمد أمين', 'تضع السلسلة المتأخرة أبا بكر والد إسماعيل ابنًا لمحمد أمين، وتضع محمد أمين ابنًا لأبي بكر قاسم بن عمر. تختصر نبذة طبعة إعانة الناسك الاسم الأقدم إلى أبي قاسم وتصفه بدفين دير عطية. درجة كل حلقة بعد أبي بكر والد إسماعيل محدودة.', [qasimiAncestryArticle,qasimHajjEdition,ahmadAncestry]],
      ['محمد الكيلاني وحُلى وعدرا', 'تذكر إفادة أحمد أن محمدًا أخا أبي بكر قاسم نزل حُلى من قضاء النبك، وتنسب إليه آل الخطيب الذين عملوا في الجامع الأموي. وتروي انتقال فروع من ذرية الأخوين إلى دمشق وعدرا. تعيين حُلى وبيوت الذرية وأزمان انتقالها قيد التحقق.', [ahmadAncestry,ahmadAncestryAttribution]],
      ['الرواية عن بغداد والجيلاني', 'تروي إفادة أحمد قدوم الأخوين من بغداد، وتنسب البيت إلى الشيخ عبد القادر الجيلاني. تسوق دراسة لاحقة سلسلة مطوّلة. تبقى الصلة البعيدة قيد التحقق من وثائق تسمي الوسطاء وتؤرّخهم.', [ahmadAncestry,qasimiAncestryArticle,qasimHajjEdition]]
    ]),
  profile(qasim, 'قاسم بن صالح الحلاق وبداية اسم القاسمي',
    'يضبط الاسم عبر كتب الحفيد والأعلام، ويصل بين الحلاقة والعلم في السنانية والمصاهرة مع الدسوقي.',
    ['قاسم الحلاق','قاسم بن صالح بن إسماعيل','قاسم الحلاق القاسمي','بيت القاسمي','الشيخ قاسم بن صالح الحلاق'],
    [sinaniyya, 'damascus','maqbarat-bab-saghir'], ['sinaniyya-sukariyya'], [
      ['الاسم والأب والجد', 'يسمّي نص إجازة الكزبري قاسمًا ابن الشيخ صالح، ويذكر أن صالحًا كان متوفى عند تحريرها في ١٢ شوال ١٢٥٢ هـ. وتكرر الإجازتان المصريتان اسم الأب، وتضيف ترجمة محمد سعيد لأبيه اسمَي إسماعيل وأبي بكر.', [qasimKuzbariIjaza,qasimKuzbariDate,qasimBajuriIjaza,qasimMuballatIjaza,qasimSonBiography]],
      ['اختلاف سنة الميلاد', 'يروي محمد سعيد أن والده ولد سنة ١٢٢١ هـ، وهي السنة التي اعتمدها الأعلام أيضًا. وينقل روض البشر عن تعطير المشام سنة ١٢٢٣ هـ. ويذكر الشطي الوفاة في ختام شعبان ١٢٨٤ هـ والدفن في باب الصغير.', [qasimSonBirth,qasimAlam,qasimShattiBirth,qasimShattiChildren]],
      ['صالح وإسماعيل وأبو بكر', 'تتفق ترجمتا محمد سعيد وجمال الدين على قاسم بن صالح بن إسماعيل بن أبي بكر. ويورد ظافر نص جمال الدين في باب نسبه. تبقى الحاجة إلى قيد يعود إلى زمن صالح وأبيه إسماعيل.', [qasimSonBiography,zafirAncestry,bitarSaid,qasimShattiBirth]],
      ['الحلاقة والتعليم', 'يذكر نص روض البشر تكسب قاسم بالحلاقة في حداثته، ثم توليه إمامة جامع حسان وخطابته وتدريسه. ويؤرخ تعيينه لإمامة الشافعية في السنانية سنة ١٢٧٩ هـ. ودوّن حفيده حلقات القراءة في السنانية.', [qasimShattiBirth,qasimShattiMosques,qasimCommentary]],
      ['صلة التلمذة ببيت الدسوقي', 'يذكر جمال الدين ملازمة قاسم لصالح الدسوقي وقراءته على أبيه محمد في الحديث والفروع. ويورد في سند رواية مؤلفات إبراهيم الدسوقي أسماء جده قاسم وأستاذه صالح ووالد صالح محمد.', [asbatAisha,asbatDasuqiChain]],
      ['إجازات دمشق والمدينة والأزهر', 'نشر العجمي نصوص إجازة الكزبري في ١٢٥٢ هـ، والصاوي في الحرم النبوي سنة ١٢٦٦ هـ، والباجوري ومصطفى المبلّط في الأزهر سنة ١٢٧٠ هـ. ويصف فهرس خزانة التراث إجازة صادرة عن قاسم إلى يحيى بن سرور الطحّان الدالاتي برقم الحفظ ٠٩٧٥٧-٤.', [qasimKuzbariDate,qasimSawiIjaza,qasimBajuriIjaza,qasimMuballatIjaza,qasimDalatiCatalog]],
      ['المصاهرة والأسرة', 'يصرّح جمال الدين بأن قاسمًا تزوج جدته عائشة سنة ١٢٥٨ هـ وأن محمد سعيد ابنهما. ويورد الصوّاف رواية قدوم أسلاف بيت القاسمي من بغداد إلى دير عطية. تتطلب مراجعة كل حلقة من النسب الأبعد سجلات أقدم تسمي أصحابها.', [asbatAisha, asbatSaid, qasimScan]]
    ]),
  profile(mustafa, 'مصطفى بن علي بن قاسم الحلاق في القنوات ومحاكم دمشق',
    'سيرة مدرس ووكيل دعاوى ولد سنة ١٢٧٦ هـ، وردت أخبار أسرته في ترجمة كتبها صديقه جمال الدين القاسمي.',
    ['مصطفى الحلاق','مصطفى الحلّاق','مصطفى بن علي الحلاق','مصطفى بن علي بن قاسم','Mustafa al-Hallaq'],
    ['damascus','qanawat','bab-al-sreija',anaba,'maqbarat-bab-saghir'], [], [
      ['الأب والجد', 'يسمّي القاسمي والده عليًا وجدّه قاسمًا، ويصف أعمالهما في الحلاقة والحمّام والتبغ. وتضبط حاشية رسائل الآلوسي اسم الأب عليًا وتحيل إلى ترجمة القاسمي.', [mustafaTabaqat,mustafaLetter]],
      ['الأسرة والعمل', 'درّس في مدرستي التعديل والعدّاس في القنوات، وكانت له حجرة في الثانية. وتعلّم المحاماة وزاول وكالة الدعاوى في المحاكم الشرعية والنظامية. يذكر القاسمي زواجه وإنجابه ويبقى تعيين أسماء الزوجة والأولاد مفتوحًا.', [mustafaTeaching]],
      ['مجلس العنابة', 'يسميه جمال الدين في رواية حضوره اجتماع ٢ رجب ١٣١٣ هـ بجامع العنابة في باب السريجة، وفي وصف استجوابه في حادثة المجتهدين. ويصفه في الترجمة بصديقه ورفيقه في الدروس.', [mustafaMeeting,mustafaDeath]],
      ['صفة ابن العم', 'يصف مقال القدس العربي مصطفى بأنه ابن عم القاسمي. تسمي ترجمة مصطفى أباه عليًا وجدّه قاسمًا، وتذكر قائمة العجمي أربعة أبناء لقاسم بن صالح بأسماء أخرى. يبقى تعيين الجدّ المشترك قيد التحقق.', [mustafaCousinReport,mustafaTabaqat,ajmiQasimChildren]],
      ['الوفاة ومكان الدفن', 'أرخ القاسمي وفاته بغرة رجب ١٣٢٩ هـ وذكر دفنه غربي المقام البلالي في مقبرة باب الصغير. وقوبل الخبر الذي نقله بالمقتبس نفسه، الصفحة الثالثة من عدد ٢٩ حزيران ١٩١١. وفي غرة شعبان كتب الآلوسي إلى القاسمي يعزّيه في مصطفى.', [mustafaDeath,mustafaMuqtabas,mustafaLetter]]
    ]),
  profile(aliMustafa, 'علي بن قاسم الحلاق وأسرته بين الحلاقة والتجارة',
    'يسمّي القاسمي ثلاثة أجيال في ترجمة مصطفى ويصف انتقال الحرفة من جده قاسم إلى والده علي.',
    ['علي بن قاسم الحلاق','علي الحلاق والد مصطفى','قاسم الحلاق جد مصطفى','تجارة التبغ في دمشق'],
    ['damascus'], [], [
      ['حرفة الجدّ والأب', 'تذكر ترجمة مصطفى أن جدّه قاسمًا مارس الحلاقة ثم استأجر حمّامًا وأداره، وأن أباه عليًا بدأ بالحلاقة ثم تاجر بورق التبغ. وتذكر وفاة علي حين كان ابنه في نحو السادسة.', [mustafaTabaqat]],
      ['تعيين قاسم جدّ مصطفى', 'يتحدد اسمه الأول من سلسلة مصطفى بن علي بن قاسم. ويبقى اسم أبيه واسم الحمّام وتعيين صلته بقاسم بن صالح في حاجة إلى شاهد يسمّي كلًّا منهما.', [mustafaTabaqat,asbatAisha,ajmiQasimChildren]]
    ]),
  profile(aisha, 'عائشة بنت فاطمة الدسوقية وزواجها من قاسم الحلاق',
    'يقرأ الملف صلة الزواج والأمومة في شهادة الحفيد المطبوعة، ويستكمل أسماء آل الدسوقي في جهة الأم.',
    ['عائشة بنت فاطمة','عائشة بنت أحمد جبينة','عائشة الدسوقية','فاطمة بنت محمد الدسوقي','آل الدسوقي','حسن جبينة'],
    ['damascus', sinaniyya], [], [
      ['اسم الزوجة وسنة الزواج', 'يصرّح جمال الدين في شرف الأسباط بأن جدّه قاسمًا تزوج جدته عائشة سنة ١٢٥٨ هـ. ويسمّي والدتها فاطمة وجدها لأمها محمد الدسوقي.', [asbatAisha, asbatSaid]],
      ['الأمومة والذاكرة العائلية', 'يذكر المؤلف أن محمد سعيد هو الابن الوحيد لجدّته عائشة. وترد أسماؤهم في النسخة المطبوعة من إثبات النسب المنقول عن دار النقابة بالقاهرة. ويذكر المؤلف حسن بن أحمد بن عبد القادر جبينة الدسوقي، ابن فاطمة، بوصفه خال أبيه محمد سعيد.', [asbatSaid, asbatAttestation]],
      ['الأب والأخ | ثقة متوسطة للأبوّة', 'تصرّح مقدمة محاسن التأويل بأن عائشة بنت أحمد جبينة. ويصف شرف الأسباط عائشة بأنها شقيقة حسن، ويذكر حسن في رسالته اسم أبيه أحمد بن عبد القادر. وتورد وثيقة النقابة أسماء جهة الأم.', [jamalAutobiography, asbatSaid, asbatHasan, asbatAttestation, jubaynaSelfName]],
      ['أرسلان التلّو في رواية أخرى', 'تعدّ موسوعة الصوّاف أرسلان التلّو وقاسم الحلاق صهرين لبيت الدسوقي، وتصف الزوجتين بأنهما حفيدتا صالح. ويحدد الحفيد عائشة بنت فاطمة بنت محمد الدسوقي، ويصف صالحًا بخال عائشة. تبقى هوية زوجة أرسلان ووجه صلتها ببيت الدسوقي قيد التحقق.', [talloScan,asbatAisha,asbatSaid,asbatSalih]]
    ]),
  profile(fatimaDasuqi, 'فاطمة بنت محمد الدسوقي، جدّة محمد سعيد الحلاق',
    'تتبع الصفحة صلة فاطمة بمحمد الدسوقي وولديها عائشة وحسن جبينة في طبعة شرف الأسباط الدمشقية.',
    ['فاطمة الدسوقية','فاطمة بنت محمد الدسوقي','أم عائشة جبينة','أم حسن الدسوقي','جدة محمد سعيد القاسمي'],
    ['damascus'], [], [
      ['الأب والذرية | ثقة عالية', 'تسميها طبعة ١٣٣١ هـ فاطمة بنت محمد الدسوقي وأم عائشة زوجة قاسم الحلاق، وتذكر أن حسن بن أحمد جبينة ابنها. ويعين المؤلف حسنًا خالًا لوالده محمد سعيد، فتتضح صلة فاطمة به جدّةً لأمّه.', [asbatAisha,asbatSaid,asbatHasan,asbatAttestation]],
      ['زواجها بأحمد جبينة | ثقة متوسطة', 'ينسب جمال الدين في تعطير المشام مصاهرة بنت محمد الدسوقي إلى أحمد آغا والد حسن، ويسمّيها فاطمة في شرف الأسباط. ويذكر حسن بخطّه أباه أحمد وجدّه لأمه محمد. يبقى تاريخ العقد وتعيين موضعه قيد البحث.', [jubaynaMigration,asbatSaid,jubaynaIjaza]],
      ['صلة صالح الدسوقي | ثقة متوسطة', 'يصف جمال الدين صالح بن محمد الدسوقي بخال جدّته لأبيه عائشة، ويسمّي محمدًا أبًا لصالح وفاطمة. تثبت هذه القراءة اشتراكهما في الأب بدرجة متوسطة، وتبقى أمهما أو أماهما قيد البحث.', [asbatSalih,asbatAisha,asbatSaid,dahlawiSalih]],
      ['المصاهرة في الجيل التالي', 'يؤرّخ القاسمي زواج ابنتها عائشة من جدّه قاسم الحلاق في ١٢٥٨ هـ. وينقل في ترجمة حسن دوره في تزويج شقيقته. وتحتاج تواريخ فاطمة إلى قيد معاصر يذكرها.', [asbatAisha,asbatHasan]]
    ]),
  profile(muhammadDasuqi, 'محمد بن محمد بن يحيى الدسوقي، إمام جامع حسان',
    'ملف لجدّ عائشة جبينة من جهة أمها، يضبط اسمه ويميّزه عن والده الذي حمل الاسم نفسه وعمل في الجامع ذاته.',
    ['محمد الدسوقي الدمشقي','محمد بن محمد بن يحيى الدسوقي','والد فاطمة الدسوقية','والد صالح الدسوقي','جد عائشة جبينة'],
    [hassanMosque,'damascus','hejaz-link'], [], [
      ['تعيين الاسمين والأجيال | ثقة عالية', 'يذكر القاسمي محمد بن محمد الدسوقي في صدر الترجمة، ويعين الأب محمد بن يحيى في نقله عن مجموعة الابن. وتوافق ترجمة الدهلوي ضبط الأسماء الثلاثة. وتضع رواية شرف الأسباط فاطمة وصالحًا في ذرية محمد الابن.', [asbatMuhammad,asbatMuhammadMemoir,asbatDasuqiChain,asbatSaid,asbatSalih,dahlawiMuhammad]],
      ['جامع حسان بظاهر باب الجابية', 'يذكر النص أن محمدًا أمّ في جامع حسان بعد أبيه وخطب ودرّس فيه. ويثبت قيد التلمذة في شرف الأسباط أن قاسم الحلاق قرأ على محمد كما أخذ عن ابنه صالح.', [asbatMuhammadLife,asbatAisha,asbatDasuqiChain,dahlawiMuhammad]],
      ['الوفاة على طريق الحج', 'تتفق ترجمتا القاسمي والدهلوي على سنة ١٢٤١ هـ ومنزلة هديّة. ويذكر القاسمي حضور خالد النقشبندي احتضاره، ثم ينقل مقتطفًا من مجموعة محمد التي قال إنه رآها بخطه.', [asbatMuhammadLife,asbatMuhammadMemoir,dahlawiMuhammad]],
      ['في مفكرة حفيد الأسرة', 'سجّل جمال الدين القاسمي بلوغ القطار محطة هديّة سنة ١٣٢٨ هـ والدعاء فيها لمحمد الدسوقي، ووصفه بجدّه. وتفصل صلات الأجيال في شرف الأسباط طريق القرابة عبر فاطمة الدسوقية ثم عائشة جبينة ثم محمد سعيد.', [dasuqiJourney,asbatAisha,asbatSaid,asbatMuhammad]]
    ]),
  profile(salihDasuqi, 'صالح بن محمد الدسوقي، أستاذ قاسم الحلاق وخال عائشة',
    'تجمع الصفحة ترجمة صالح في طبعة دمشق سنة ١٣٣١ هـ ومقابلها عند الدهلوي، وتعين صلته ببيت الحلاق بين التلمذة والمصاهرة.',
    ['صالح الدسوقي','صالح بن محمد بن محمد بن يحيى الدسوقي','خال عائشة جبينة','شيخ قاسم الحلاق','صالح الدسوقي الحسيني'],
    [hassanMosque,sinaniyya,'damascus'], [], [
      ['الأب والقرابة | ثقة عالية للأبوّة ومتوسطة للأخوّة', 'يصرح القاسمي والدهلوي باسم أبيه محمد بن محمد بن يحيى. ويسمّي القاسمي صالحًا خالًا لجدّته عائشة بنت فاطمة. تدل المواضع مجتمعة على أخوّة صالح وفاطمة من جهة الأب، وتبقى جهة أمهما قيد البحث.', [asbatSalih,asbatAisha,asbatSaid,dahlawiSalih]],
      ['صالح وقاسم في سند الرواية', 'يذكر جمال الدين أن جدّه قاسمًا لازم صالحًا وتعلّم منه، ويضعهما في سند رواية مؤلفات إبراهيم الدسوقي. ويعيّن صالحًا بن محمد الدسوقي في الترجمة، وتعيّن إجازة الكزبري أبا قاسم باسم صالح في نص مستقل.', [asbatAisha,asbatDasuqiChain,asbatSalih,qasimKuzbariIjaza]],
      ['حسان والسنانية وموضع الاختلاف', 'يتفق القاسمي والدهلوي على خطابة صالح في جامع حسان بعد أبيه. وتسمّي طبعة شرف الأسباط السنانية في خبر إمامته سنة ١٢٣٩ هـ، بينما تسمي طبعة الأزهار الطيبة النشر السليمانية. يبقى حسم الفرق رهن قيد تعيين أو وقف.', [asbatSalihMosques,asbatDasuqiChain,dahlawiSalihMosques]],
      ['آثاره ووفاته', 'تذكر ترجمة القاسمي مجموع خطب ومولدًا ورسالة في أخذ الأجرة على التلاوة. وتشير حاشية تحقيق الدهلوي إلى نسختين من الرسالة في الظاهرية برقمَي ١٠٧٧٣ و١١٠٣٨. ويتفق المتنان على وفاة صالح في مكة ودفنه في المعلاة سنة ١٢٤٦ هـ.', [asbatSalihMosques,asbatAisha,dahlawiSalihMosques]]
    ]),
  profile(hasan, 'حسن بن أحمد جبينة الدسوقي وخؤولة محمد سعيد القاسمي',
    'يوثّق الملف نسب حسن جبينة في رسالته وإجازته لجمال الدين القاسمي، وصلته بآل الحلاق ودوره في جامعي السنانية وحسان.',
    ['حسن الدسوقي','حسن جبينة','حسن بن أحمد بن عبد القادر جبينة','الشيخ حسن كحيلة'],
    ['damascus', sinaniyya, hassanMosque], [], [
      ['الاسم والوالدان | ثقة عالية', 'يكتب حسن في مطلع رسالته اسمه إلى جدّه عبد القادر، ويسمّي أباه أحمد وجدّه لأمه محمد الدسوقي في خاتمة الإجازة. ويعيّن جمال الدين أمّه فاطمة بنت محمد ويؤرّخ مولده بدمشق سنة ١٢٤١ هـ.', [jubaynaSelfName,jubaynaIjaza,jubaynaBitar,asbatSaid]],
      ['صلة الخؤولة والمصاهرة', 'يصفه المؤلف بأنه خال أبيه محمد سعيد، ويذكر أنه زوّج شقيقته عائشة لجدّه قاسم الحلاق. ويبيّن في الطبقات أن حسنًا أعاد دروس قاسم في السنانية قبل أن يتولاها محمد سعيد.', [asbatSaid,asbatHasan,hasanTabaqat]],
      ['إجازة ١٨ محرم ١٣٠٠ هـ', 'سجّل حسن أن جمال الدين قابل عليه نسخة الرسالة. وسمّاه محمد جمال بن محمد سعيد بن قاسم الحلاق، وذكر أنه أخذ عن قاسم وأذن لجمال الدين في رواية ما أخذ. تنشر الطبعة صورة خاتمة النسخة والإجازة المكتوبة تحتها.', [jubaynaIjazaImage,jubaynaIjaza,jubaynaIjazaDate]],
      ['جامع حسان والسنانية', 'تذكر الترجمة تولي حسن إمامة جامع حسان وأوقافه بعد تعيين قاسم في السنانية سنة ١٢٧٩ هـ، وتذكر تدريسه في السنانية.', [asbatHasan,hasanTabaqat]],
      ['الوفاة والصلاة والدفن', 'يعين جمال الدين الثلاثاء ١٢ محرم ١٣٠٦ هـ، ويذكر أن والده محمد سعيد أمّ الصلاة عليه في السنانية وأنه دُفن قرب مقام بلال بالباب الصغير. ويذكر البيطار سنة ١٣٠٥ هـ، ويوافق رواية القاسمي في موضع الدفن.', [jubaynaMigration,jubaynaBitar,asbatHasan]]
    ]),
  profile(ahmadJubayna, 'أحمد بن عبد القادر جبينة ومصاهرة آل الدسوقي',
    'يجمع الملف الشواهد على والد حسن وعائشة جبينة، وقدوم أبيه عبد القادر من حلب إلى دمشق، ومصاهرة البيت لآل الدسوقي.',
    ['أحمد جبينة','أحمد آغا جبينة','عبد القادر آغا جبينة','آل جبينة','والد حسن جبينة','والد عائشة جبينة'],
    ['damascus'], [], [
      ['أحمد وأبوه عبد القادر | ثقة عالية', 'يورد حسن في مطلع رسالته اسم أبيه أحمد وجدّه عبد القادر. وتتفق ترجمتا القاسمي والبيطار في ترتيب الاسمين. ويذكر القاسمي أن عبد القادر آغا قدم تاجرًا من حلب إلى دمشق، ويظل تاريخ قدومه قيد البحث.', [jubaynaSelfName,jubaynaMigration,jubaynaBitar,hasanTabaqat]],
      ['المصاهرة مع فاطمة الدسوقية | ثقة متوسطة', 'يذكر القاسمي مصاهرة أحمد لبنت محمد الدسوقي في تعطير المشام، ويعيّن فاطمة أمّ حسن وعائشة في شرف الأسباط. ويسمّي حسن أحمد أبًا له ومحمدًا جدًّا له من جهة أمّه في الإجازة. ويظل قيد العقد وتاريخه قيد البحث.', [jubaynaMigration,asbatSaid,asbatAisha,jubaynaIjaza]],
      ['حسن وعائشة', 'يسمّي حسن والده أحمد في رسالته وإجازته، وتصف مقدمة محاسن التأويل عائشة ببنت أحمد جبينة. ويذكر القاسمي أنها شقيقة حسن وأنها تزوجت قاسم الحلاق سنة ١٢٥٨ هـ.', [jubaynaSelfName,jubaynaIjaza,jamalAutobiography,asbatAisha,asbatHasan]]
    ]),
  profile(saidiyya, 'القاسمية السعيدية وفروع بيت قاسم الحلاق',
    'يوثق الملف دلالة اسم السعيدية في شهادة جمال الدين، ويفهرس ما ذكره عن زوجات جدّه وذريته.',
    ['القاسمية السعيدية','الفرع السعيدي القاسمي','ذرية محمد سعيد القاسمي','زوجات قاسم الحلاق'],
    ['damascus','qanawat','bab-jabiya',sinaniyya], [], [
      ['دلالة السعيدية', 'يعزو جمال الدين التسمية إلى أبيه محمد سعيد ويقصرها في كتابه على ذريته. ويذكر أن عائشة أنجبت محمد سعيد وحده من قاسم. وتسمّي وثيقة القاهرة، في النسخة التي نشرها، أمّ محمد سعيد عائشة وجدّته لأمّه فاطمة.', [asbatBranches, asbatSaid, asbatAttestation]],
      ['الزوجات والأولاد', 'يذكر الحفيد ثلاث زوجات أخريات لقاسم. إحداهن لم تعقب، وخلّفت أخرى بنتًا، والثالثة خلّفت ذكورًا وإناثًا. وتسمّي قائمة العجمي أربعة أبناء وثلاث بنات لقاسم. يبقى تعيين الزوجات الثلاث وتوزيع بقية الأبناء والبنات على الأمهات قيد التحقق.', [asbatBranches, asbatSaid, ajmiQasimChildren, ajmiAbdRahman]],
      ['دار محمد سعيد في القنوات', 'تضع مقدمة محاسن التأويل دار محمد سعيد في زقاق المكتبي بظاهر باب الجابية، وتورد شهادة جمال الدين عن مولده سنة ١٢٨٣ هـ كما رآه بخط أبيه وحسن جبينة.', [jamalAutobiography]]
    ]),
  profile(said, 'محمد سعيد بن قاسم الحلاق القاسمي ويوميات دمشق',
    'يجمع الملف شهادة ابنه في اسمي الوالدين مع تاريخ تدوين الحرف وتنقيح يوميات البديري.',
    ['محمد سعيد بن قاسم الحلاق','محمد سعيد القاسمي','محمد سعيد بن قاسم بن صالح الحلاق','محمد سعيد أبو الخير القاسمي','بدائع الغرف','الثغر الباسم'],
    ['damascus', sinaniyya, 'qanawat'], [qasimiStudy], [
      ['الأب والأم', 'يذكر جمال الدين أن محمد سعيد والده، وأنه ابن قاسم الحلاق وعائشة بنت فاطمة الدسوقية. وتورد إجازة حسن جبينة سنة ١٣٠٠ هـ اسم محمد سعيد بن قاسم الشهير بالحلاق، وتثبت ترجمة الأعلام الاسم إلى صالح.', [asbatSaid,jubaynaIjaza,jubaynaIjazaDate,saidAlam]],
      ['مولده في دمشق', 'يؤرّخ جمال الدين مولد أبيه في أوائل محرّم ١٢٥٩ هـ، ويوافقه النص المنقول عن البيطار. اعتمد الملف شهادة الابن في تأريخ المولد، وحفظ سنة ١٢٥٨ هـ الواردة في نسخة من الأعلام.', [ajmiBaytQasid, bitarSaid, 'hallaqSaidAlamEarlierEdition']],
      ['متجر العصرونية ودار القنوات', 'يذكر ظافر أن جدّه محمد سعيد اتّجر في سوق العصرونية في أول حياته. ويضع دار الأسرة التي ولد فيها جمال الدين في زقاق المكتبي قرب قصر حجاج. يبقى رقم الدار وموضع المتجر داخل السوق قيد التحقق.', [zafirAncestry,zafirBirthHouse]],
      ['إمامة السنانية وخطابة حسان', 'يذكر جمال الدين أن والده صار إمام جامع السنانية بعد وفاة قاسم سنة ١٢٨٤ هـ. ويذكر أن والده خطب كذلك في جامع حسان ثم سلّم الخطابة فيه إلى أخيه لأبيه محمد بن قاسم.', ['hallaqBaytQasidSinaniyya200','hallaqBaytQasidHassan201',bitarSaid]],
      ['قاموس الحرف', 'بدأ محمد سعيد تدوين بدائع الغرف في الصناعات والحرف. وتثبت فهرسة القاموس مشاركة ابنه جمال الدين وخليل العظم في العمل، وتقديم ظافر القاسمي الطبعة وتحقيقها. ومن شواهد مواد القاموس وصف الزجّاج وموارد الزجاج الدمشقي.', [saidAlam, dictionary, 'glassCraftsDamascus']],
      ['الأولاد في الإجازة وقائمة الأسرة', 'يسمي حسين الغزي أبناءه جمال الدين ومحمد عيد وقاسمًا وصلاح الدين في إجازة ١٣١٨ هـ، ويضيف العجمي فاطمة في قائمة الأولاد. وفي بيت القصيد يكتب جمال الدين سيرة أبيه ويورد سلسلة اسم الحلاق.', [ghazziIjaza, ajmiSaidChildren, ajmiBaytQasid]],
      ['تنقيح يوميات البديري', 'تفصل طبعة ١٩٥٩ بين أحمد البديري الذي جمع اليوميات ومحمد سعيد الذي نقحها وأحمد عزت عبد الكريم الذي نشرها محققة. تبيّن الصفحة صلة النص ببيت القاسمي ووجه تداول اليوميات.', [daily, dailyEdition]]
    ]),
  profile(jamal, 'جمال الدين بن محمد سعيد الحلاق القاسمي',
    'يقرأ الملف كتابة القاسمي عن أبيه وجدّيه، ودوره في معجم الحرف مع أبيه وخليل العظم.',
    ['جمال الدين القاسمي','جمال الدين الحلاق القاسمي','محمد جمال الدين القاسمي','شرف الأسباط','محاسن التأويل'],
    ['damascus', sinaniyya, 'qanawat'], [], [
      ['شهادة المؤلف', 'يورد القاسمي في شرف الأسباط أسماء أبيه محمد سعيد وجدّه قاسم وجدّته عائشة ويبيّن المصاهرة مع بيت الدسوقي. وتؤرخ النسخة بطبعة الترقي سنة ١٣٣١ هـ.', [asbatAisha, asbatSaid]],
      ['إجازة سنة ١٣٢٢ هـ وشهادة معاصر', 'يفصل جمال الدين في إجازته لمحمد بن جعفر الكتاني صلة محمد سعيد بأبيه قاسم الحلاق، ويصف كليهما بإمامة السنانية. ويسمّي صالح الدسوقي خال جدّته ومحمد بن محمد الدسوقي جدّها. يوافق عبد الحي الكتاني سلسلة الأسماء في وصفه لمسودة عرضها عليه جمال الدين في دمشق. ويتيح رقم الحفظ ع ٣٩٦ الرجوع إلى وصف النسخة الخطية.', [jamalKattaniIjaza,jamalKattaniDate,kattaniWitness,kattaniIjazaCatalog]],
      ['المولد في زقاق المكتبي', 'يضع ظافر دار والده في زقاق المكتبي ظاهر باب الجابية قرب قصر حجاج، في محلة القنوات. وينقل عن جمال الدين أنه قرأ تاريخ مولده، ٨ جمادى الأولى ١٢٨٣ هـ، في تقييد أبيه وحسن جبينة خال أبيه.', [zafirBirthHouse,jamalAutobiography]],
      ['دار الأب في رسالة سنة ١٣٣١ هـ', 'يذكر جمال الدين أنه يقيم مع أشقائه في دار أبيهم المتوفى. وتعيّن شهادة ظافر موضع دار الأسرة التي ولد فيها أبوه. وتبقى مطابقة الدار المذكورة في الرسالة بدار المولد وتعيين جميع المقيمين فيها بحاجة إلى قيد عقاري أو عائلي.', [jamalHouseLetter,zafirBirthHouse]],
      ['إثبات نشره صاحب الرواية', 'ينشر القاسمي صورة إثبات لفرعه من جهة الجدّة عائشة ويذكر وروده في سجل دار النقابة بالقاهرة. يسند المطبوع تاريخ تداول الوثيقة وتعريف صاحبها بأهل بيته.', [asbatAttestation]],
      ['فاطمة أبو قورة والأولاد', 'يسمّي ظافر فاطمة بنت محمد أبو قورة زوجةً لأبيه ويذكر أن لجمال الدين سبعة أولاد، ثلاثة أبناء وأربع بنات. وتعيّن إجازة الغزّي ضياء الدين ابنًا له.', [zafirFatima, zafirChildren, ghazziIjaza]],
      ['منيرة ونظمية وصلتا الرفاعي والغبرة', 'ينقل ظافر قيد أبيه لعقد منيرة كبرى بناته على حسن بركات الرفاعي. وتسمّي شهادة سميح الغبرة أمه نظمية بنت جمال الدين وتوافقها بطاقة الإهداء.', [zafirMuniraDiary, ghabbraTestimony, ghabbraDedication]],
      ['القاموس ومصاهرة خليل العظم', 'يسمّي جمال الدين خليل بن أسعد باشا شريكًا له في استكمال قاموس الصناعات، ويصفه بصهره في مفكرة الرحلة. ويذكر ظافر زواج خليل من ابنة محمد سعيد الوحيدة، وتورد قائمة أولاد محمد سعيد اسم فاطمة.', [azmCraftPreface,azmJourney,azmCraftBiography,ajmiSaidChildren]]
    ]),
  profile(zafir, 'ظافر بن جمال الدين القاسمي وتحقيق قاموس الصناعات',
    'يتتبع الملف ابن جمال الدين بين مكتب عنبر والعمل الحقوقي وتأليف سيرة والده وتحقيق القاموس.',
    ['ظافر القاسمي','ظافر بن جمال الدين القاسمي','جمال الدين القاسمي وعصره','القاسمي مكتب عنبر'],
    ['damascus'], [], [
      ['الأب والنشأة', 'تسميه الموسوعة العربية ظافر بن جمال الدين بن محمد سعيد القاسمي، وتوثق عمله في المحاماة ثم التدريس والكتابة. ويذكر ذيل الأعلام وفاة أبيه وهو صغير.', [zafirBio, zafirEntry]],
      ['صلة التحقيق بالسلسلة الأسرية', 'يورد ذيل الأعلام كتابه في سيرة أبيه وتحقيقه قاموس الصناعات الشامية. وتطابق ذلك بطاقة القاموس التي تضع ظافر محققًا ومقدّمًا، إلى جانب أسماء المؤلفين في جيل أبيه وجدّه.', [zafirEntry, dictionary]]
    ]),
  profile(qasimChildren, 'أبناء قاسم الحلاق وبناته وفروع القاسمي',
    'تجمع الصفحة أسماء أولاد قاسم من الجيل الأول، وتصل فروع محمد وعبد الغني بسِيَر أبنائهما وشهاداتها.',
    ['أولاد قاسم الحلاق','عبد الرحمن بن قاسم القاسمي','محمد بن قاسم القاسمي','عبد الغني بن قاسم القاسمي','آسية القاسمي','ميمونة القاسمي','عائشة بنت قاسم الحلاق','أحمد بن محمد القاسمي','بديع القاسمي','محمد نور الدين القاسمي','منير القاسمي','محمد بن عبد الغني القاسمي'],
    ['damascus','bab-jabiya',sinaniyya,hassanMosque], [], [
      ['الأبناء الأربعة', 'تسمّي قائمة العجمي محمد سعيد وعبد الرحمن ومحمدًا وعبد الغني. وفي النقل عن مسودة تعطير المشام يصرح جمال الدين بأن عبد الرحمن ومحمدًا وعبد الغني إخوة أبيه لأبيه.', [ajmiQasimChildren, ajmiAbdRahman]],
      ['الأبناء الذين أعقبوا', 'يسمّي الشطي سعيدًا ومحمدًا وعبد الغني بين الأبناء الذين أعقبوا. ويعيّن محمدًا والدًا لأحمد القاسمي، ويذكر أحمد بصفة مدير أوقاف دمشق في تعقيبه.', [qasimShattiChildren,'hallaqAjmiAhmad182']],
      ['البنات الثلاث', 'تسمّي القائمة آسية وميمونة وعائشة. عائشة هنا بنت قاسم، وعائشة الدسوقية زوجته وأم محمد سعيد. ويبقى تعيين أمهات البنات الثلاث في بطاقاتهن مفتوحًا.', [ajmiQasimChildren, asbatSaid, asbatBranches]],
      ['محمد وفرعه عند باب الجابية', 'تذكر ترجمة محمد بن قاسم خطبته وإمامته في جامع حسان. ويصرّح جمال الدين بأن والده محمد سعيد سلّم الخطابة لأخيه لأبيه محمد. ويسمّي العجمي من أولاده أحمد وبديعًا ومحمد نور الدين.', [ajmiMuhammad, 'hallaqBaytQasidHassan201', ajmiMuhammadChildren, 'hallaqAjmiAhmad182']],
      ['عبد الغني وابناه', 'يسمّي العجمي منيرًا ومحمدًا ابنين لعبد الغني ويذكر أن له بنات. صاحب ترجمة ص ١٩١ محمد بن عبد الغني، بينما صاحب ترجمة ص ١٧٣ عمّه محمد بن قاسم.', [ajmiAbdGhani, 'hallaqAjmiMuhammadAbdAlGhani191']]
    ]),
  profile(sanjari, 'محمد شاه بن قاسم الحلاق وبيت السنجاري في ميدان الحصى',
    'يسجل ابن طولون اسم محمد شاه واسم أبيه وشهرته ببيت السنجاري في ميدان الحصى خلال العهد المملوكي المتأخر، سنة ٩١٠ هـ.',
    ['محمد شاه الحلاق','محمدشاه الحلاق','محمد شاه بن قاسم الحلاق','قاسم الحلاق المملوكي','بيت السنجاري','السنجاري ميدان الحصى'],
    [midanHasa], [], [
      ['الاسم واسم الأب', 'يذكر ابن طولون محمد شاه بن قاسم الحلاق بصيغة صريحة، ويقول إنه عُرف ببيت السنجاري. تحفظ طبعتا محمد مصطفى وخليل المنصور هذه الصيغة من الخبر نفسه.', [sanjariIbnTulun,sanjariIbnTulunEdition]],
      ['الموضع والزمن', 'ورد الاسم في خبر وفاة محمد شاه في محلة ميدان الحصى أواخر صفر ٩١٠ هـ، وعاد في خبر من ربيع الأول من السنة نفسها. يحدد الخبر محلة الواقعة، ويبقى سكن الأسرة وموضع دفن محمد شاه قيد التحقق.', [sanjariIbnTulun,sanjariIbnTulunEdition]],
      ['صلة بيوت الاسم | قيد التحقق', 'يعود الشاهد إلى أوائل القرن العاشر الهجري. وترد سلسلة قاسم بن صالح بن إسماعيل الحلاق في مصادر القاسميين بعد ذلك بقرون. يحتاج وصلهما إلى قيود تسمي أجيالًا وسيطة وتثبت صلتها ببيت السنجاري.', [sanjariIbnTulun,qasimAlam,ghurarFamily]]
    ]),
  profile(ahmadQasimi, 'أحمد بن محمد الحلاق القاسمي وأوقاف دمشق',
    'يتتبع الملف فرع محمد بن قاسم من جامع حسّان إلى إدارة الأوقاف، ويقابل سجل الأسرة بصورة إجازة أحمد وشواهد ترميم المساجد والتعيين الرسمي.',
    ['أحمد القاسمي','أحمد محمد القاسمي','أحمد بن محمد بن قاسم بن صالح الحلاق','أحمد الحلاق القاسمي','مدير أوقاف دمشق','أحمد القاسمي مدير أوقاف حلب'],
    ['damascus','bab-jabiya',hassanMosque,newAqsabMosque,daqqaqin,'maqbarat-bab-saghir',deirAtiyah], ['jdid-mosque-distinct-names-and-1797-layer'], [
      ['من بيت محمد بن قاسم | ثقة عالية', 'يتفق الشطي والعجمي والخطيب وتتمة الأعلام على أن أحمد ابن محمد بن قاسم الحلاق. وبما أن محمدًا ومحمد سعيد ابنا قاسم، فأحمد وجمال الدين ابنا عم. ويسمّي الخطيب بديعًا ونور الدين أخوين لأحمد، ويوافقه العجمي في قائمة أولاد محمد.', [qasimShattiChildren,ajmiMuhammadChildren,ahmadTatimma,ajmiAbdRahman,ghurarFamily,ghurarSons]],
      ['مولده عند جامع حسّان | تاريخ مختلف فيه', 'يضع العجمي ولادته في محلة قصر الحجاج بحي باب الجابية في غرّة محرّم ١٣١٥ هـ. ويحدد الخطيب جادة جامع حسان في باب الجابية ويطبع ٧ ذي الحجة ١٣١٤ هـ و١٨٩٦م معًا. وتطبع تتمة الأعلام ١٣١٢ هـ و١٨٩٦م في رأس الترجمة. تبقى مقابلة التواريخ بقيد ولادة أو تقييد عائلي معاصر مطلوبة.', ['hallaqAjmiAhmad182',ghurarSons,ahmadTatimma]],
      ['من مكتب عنبر إلى القدس والمعارف', 'يذكر العجمي دراسته في مكتب عنبر ثم الكلية الصلاحية بالقدس، وحصوله على شهادتها سنة ١٣٣٤ هـ. ويذكر انتقاله من الجندية إلى التعليم، ويعدّ الشيخ بهجة البيطار من زملائه في المعارف.', ['hallaqAjmiAhmad182',ajmiAhmad183,ahmadTatimma]],
      ['جامع حسّان وتعاقب الأجيال', 'تذكر ترجمة محمد بن قاسم تولّيه خطابة الجامع بعد أخيه لأبيه محمد سعيد. وتذكر ترجمة أحمد في تتمة الأعلام أنه خلف أباه محمدًا في الإمامة والخطابة والتدريس. ويروي العجمي ترميم أحمد المسجد قبل تولّيه الإمامة فيه.', ['hallaqBaytQasidHassan201',ajmiMuhammad,ajmiAhmad183,ajmiAhmad184,ahmadTatimma,hassanEncyclopedia]],
      ['أوقاف دمشق وحلب والإدارة العامة', 'يضع الخطيب نقله إلى أوقاف حلب في منتصف ١٩٤٤. وتظهر صفته مديرًا لأوقاف حلب في تقديم مطبوع لإدارة الأوقاف بتاريخ ١٠ أيلول ١٩٤٧. ويؤرخ ملخص المرسوم رقم ٤٣ تعيينه مديرًا عامًا للأوقاف في ٦ نيسان ١٩٤٩، فيما يضع الخطيب الانتقال في آخر السنة. تبقى صورة المرسوم وقيد مباشرة العمل مطلوبين. ويؤرخ الخطيب التقاعد في ١٩٥٦ ويضعه العجمي في ١٣٧٧ هـ.', [ghurarOffice,halabAwqafPreface,ahmadDecree,ghurarRetirement,ajmiAhmad184]],
      ['تجديد مسجد الجديد بالأقصاب', 'تسمّي بطاقة مديرية الأوقاف أحمد القاسمي في وصف لوحة المحراب، وتؤرخ التجديد بسنة ١٣٥٩ هـ. ويوافقها الشهابي في تعيين المسجد في محلة الأقصاب ويؤرخ بناءه الجديد بسنة ١٩٤٠م.', [newAqsabAwqaf,newAqsabShihabi]],
      ['الخط والإجازة', 'يسمّي العجمي حسين البغجاتي ويوسف رسا أفندي من أساتذة أحمد في الخط. ويحدد الخطيب مكتب البغجاتي في مدخل الدقاقين مقابل سوق البزورية. وينشر العجمي صورة إجازة أحمد بخطه لتلميذه محمد معتز السبيني.', [ajmiAhmad183,ghurarOffice,ahmadIjaza]],
      ['أبناؤه الأربعة | ثقة عالية للأسماء', 'يتفق العجمي والخطيب على تسمية محمد كمال الدين وماجد وصالح وحامد. ويورد الخطيب سنوات ميلادهم بالترتيب ١٩٢٤ و١٩٣٠ و١٩٣٥ و١٩٣٨. تحفظ السنوات بدرجة ثقة متوسطة إلى أن تقابل بقيود المواليد أو التقييدات العائلية.', [ajmiAhmad186,ghurarSons]],
      ['البنات | ثقة متوسطة للعدد', 'يذكر العجمي ثلاث بنات لأحمد دون أسماء. وتبقى أسماؤهن واسم أم الأولاد أو أسماء أمّهاتهم قيد التوثيق.', [ajmiAhmad186,ghurarSons]],
      ['بيت بكر في دير عطية | رواية محدودة', 'يذكر الخطيب أن آل بكر في دير عطية أقارب من جهة العمومة، ويصل الاسم بجدّ دفين البلدة. ويورد الصوّاف رواية إقامة أسلاف البيت في دير عطية. تحتاج مطابقة الأشخاص وسلسلة الفروع في البلدة إلى وثائق تسميهم.', [ghurarFamily,qasimScan]],
      ['الوفاة والدفن', 'يقول العجمي إنه قرأ على لوحة القبر تاريخ ١٢ صفر ١٤١٤ هـ. وتقابله تتمة الأعلام بالسبت ٣١ تموز ١٩٩٣م. ويذكر المصدران الصلاة عليه في جامع لالا باشا والدفن في مقبرة الباب الصغير.', [ajmiAhmad186,ahmadTatimma]]
    ]),
  profile(saidChildren, 'أولاد محمد سعيد بن قاسم الحلاق في قيد الأسرة وإجازة الغزّي',
    'تقابل الصفحة تقييدات المواليد المنقولة عن محمد سعيد بإجازة حسين الغزّي وتعيّن الأخوة في الفرع السعيدي.',
    ['أولاد محمد سعيد القاسمي','محمد عيد القاسمي','أبو السرور القاسمي','فاطمة بنت محمد سعيد القاسمي','إخوة جمال الدين القاسمي'],
    ['damascus','bab-jabiya',sinaniyya], [], [
      ['تسمية الأبناء في وثيقة واحدة', 'جمع حسين بن إسماعيل الغزّي في إجازة مؤرخة في ٢٧ ذي الحجة ١٣١٨ هـ جمال الدين ومحمد عيد وقاسمًا وصلاح الدين بوصفهم إخوة وأبناء محمد سعيد بن قاسم، وأضاف ضياء الدين بصفته ابن جمال الدين.', [ghazziIjaza, ajmiSaidChildren]],
      ['شهادة جمال الدين عن أخويه', 'يصرح جمال الدين بأخوّة قاسم خير الدين وصلاح الدين في رسالتين إلى الألوسي. وتذكر رسالة ثالثة أنه كان يقيم مع أشقائه في دار والدهم المتوفى في شوّال ١٣٣١ هـ، من غير تعداد أسمائهم.', [jamalKhayrLetter,jamalSalahLetter,jamalHouseLetter]],
      ['محمد عيد وفاطمة', 'يورد العجمي مولد محمد عيد في عيد الأضحى سنة ١٢٨٧ هـ نقلًا عن والده، وكنيته أبا السرور نقلًا عن أخيه جمال الدين. وتسمّي القائمة فاطمة بنت محمد سعيد، ويرجّح وصف ظافر لزوجة خليل العظم بأنها ابنة محمد سعيد الوحيدة أن المقصودة فاطمة.', [ajmiSaidChildren,ajmiEid,azmCraftBiography]],
      ['الأوراق التي حفظت الأسماء', 'يذكر العجمي أن محمد سعيد كتب تقييدات المواليد خلف الغلاف الأخير من كتاب الدرة الزاهرة لوالده قاسم، ومنها نقل تواريخ الأبناء ومن أدركهم الأب من الأحفاد.', [ajmiSaidChildren, ajmiDiya]]
    ]),
  profile(fatimaQasimi, 'فاطمة بنت محمد سعيد القاسمي ومصاهرة آل العظم',
    'تسمّي قائمة أبناء محمد سعيد فاطمة، وتربط شهادة ظافر خليل العظم بابنة محمد سعيد الوحيدة. وتوثق مفكرة جمال الدين المصاهرة من داخل الأسرة.',
    ['فاطمة بنت محمد سعيد القاسمي','فاطمة الحلاق القاسمي','أخت جمال الدين القاسمي','مصاهرة الحلاق القاسمي والعظم'],
    ['damascus'], [], [
      ['الأب والاسم', 'يسمّي العجمي فاطمة بين أولاد محمد سعيد بن قاسم الحلاق. ويضعها في ترتيب الأولاد بعد محمد عيد وقبل محمد قاسم خير الدين.', [ajmiSaidChildren]],
      ['الزواج | ثقة عالية في المصاهرة ومتوسطة في تعيين الاسم', 'يذكر ظافر أن خليلًا تزوّج الابنة الوحيدة لمحمد سعيد، ويصف جمال الدين خليلًا بصهره في مفكرة ١٣٢٨ هـ. يرجح الجمع بين وصف ظافر وقائمة العجمي أن اسم الزوجة فاطمة. ويبقى تاريخ العقد واسم أم فاطمة قيد البحث.', [azmCraftBiography,azmJourney,ajmiSaidChildren]],
      ['الذرية في كتاب الأسرة العظمية', 'ترد أسماء سبعة في قيد خليل العظم رقم ٦١٣. يبقى تعيين أم كل واحد منهم بحاجة إلى وثيقة تسمّيها.', [azmChildrenRegister,azmCraftBiography]]
    ]),
  profile(khalilAzm, 'خليل بن أسعد باشا العظم وصلة الحلاق القاسمي',
    'يقابل الملف اسم خليل في مقدمة قاموس الصناعات بقيد أبيه في كتاب الأسرة العظمية ومفكرة رحلة صهره جمال الدين القاسمي.',
    ['خليل العظم','خليل بك العظم','خليل بن أسعد العظم','خليل بن أسعد باشا بن عبد الله بك العظم'],
    ['damascus','damascus-ottoman-municipality','hejaz-link'], [qasimiStudy], [
      ['الأب والجد والأخ', 'يكتب جمال الدين الاسم كاملًا خليل بن أسعد باشا بن عبد الله بك العظم. ويضع كتاب الأسرة العظمية خليلًا رقم ٦١٣ وعبد الله رقم ٦١٤ بين أولاد أسعد باشا الصغير. ويصف جمال الدين عبد الله بشقيق خليل في نص الرحلة. وتحيل حاشية الطبعة إلى ترجمة عبد الله بن أحمد مؤيد باشا، صاحب القيد رقم ٥٤ في فرع آخر من كتاب الأسرة.', [azmCraftPreface,azmBrothersRegister,azmJourney,rifaiJourney,azmMayorRegister]],
      ['المصاهرة واستكمال القاموس', 'يصفه جمال الدين بصهره في مفكرة ١٣٢٨ هـ. ويسجل في مقدمة القاموس بدء عمله معه لاستكمال كتاب أبيه سنة ١٣١٩ هـ. ويروي ظافر زواج خليل من الابنة الوحيدة لمحمد سعيد، ويقدّر أن خليلًا جمع نحو نصف مادة الجزء الثاني.', [azmJourney,azmCraftPreface,azmCraftBiography]],
      ['من البلدية إلى دائرة المحروقات', 'تؤرخ ترجمة ظافر ولادة خليل بسنة ١٨٧٠ ووفاته بأواخر ١٩٢٦. وتذكر عمله في التجارة والزراعة وتوليه رئاسة محاسبة بلدية دمشق قبل الحرب العالمية الأولى، ثم محاسبة دائرة المحروقات خلالها.', [azmCraftBiography]],
      ['قيد الذرية رقم ٦١٣', 'يورد كتاب الأسرة العظمية فائزة وإفاقت وعبد الحميد وأسما ومسرّة وسعاد ورفيقة في قيد خليل. يورد سعاد بصيغة الحقوقي. ويبقى تعيين أم كل واحد من المذكورين قيد البحث.', [azmChildrenRegister]]
    ]),
  profile(khayr, 'محمد قاسم خير الدين بن محمد سعيد القاسمي',
    'يوثّق الملف تسمية قاسم خير الدين على اسم جدّه قاسم الحلاق، ويتتبع تعاونه مع أخيه جمال الدين في دمشق.',
    ['محمد قاسم خير الدين القاسمي','قاسم خير الدين القاسمي','محمد قاسم بن محمد سعيد القاسمي','قاسم القاسمي محقق المسح على الجوربين'],
    ['damascus',sinaniyya], [], [
      ['المولد والاسم', 'ينقل العجمي تقييد محمد سعيد لمولد ابنه في ١٦ شعبان ١٢٩٩ هـ وتسميته على اسم جده قاسم الحلاق. وترد صيغته الكاملة محمد قاسم خير الدين في تقييده لدروسه وفي ترجمته.', [ajmiKhayr, ghazziIjaza]],
      ['التدريس ودمشق في رسالة ١٣٢٨ هـ', 'يصفه جمال الدين بشقيقه، ويذكر تعيينه مدرّسًا لبعلبك ووعد المفتي الجديد بإبقائه في دمشق. تفيد الرسالة في تأريخ التعيين والوعد، ويبقى مباشرته التدريس في بعلبك بحاجة إلى شاهد مستقل.', [jamalKhayrLetter]],
      ['تصحيح كتابَي أخيه', 'تذكر صفحة عنوان طبعة الترقي سنة ١٣٣٢ هـ قاسم خير الدين بصفته شقيق جمال الدين والمتولي تصحيح المسح على الجوربين والاستئناس لتصحيح أنكحة الناس.', [khayrEdition, ajmiKhayr]],
      ['مع أبناء أخيه', 'تذكر ترجمتا محمد مسلّم ومحمد ظافر اشتراك عمهما قاسم وأخيهما ضياء الدين في نشأتهما العلمية. وتروي ترجمة مسلّم أنه جمع مقالات عمه صلاح الدين تحت إشراف قاسم.', [ajmiMuslim, ajmiZafir]]
    ]),
  profile(salah, 'صلاح الدين يوسف بن محمد سعيد القاسمي، الطبيب والكاتب',
    'يصل الملف قيد المولد وإجازة الأخوة بمدرسة الطب في دمشق والعمل في الحجاز.',
    ['صلاح الدين القاسمي','صلاح الدين يوسف القاسمي','يوسف القاسمي طبيب','الدكتور صلاح الدين القاسمي'],
    ['damascus','hejaz-link'], [], [
      ['الاسم والأب', 'تسميه قائمة الأولاد وترجمة العجمي صلاح الدين يوسف بن محمد سعيد القاسمي. ويذكر الزركلي أن ظافرًا قرأ يوسف في تقييد جدّه. وتتفق الروايات على شهر صفر ١٣٠٥ هـ، مع اختلاف نقل اليوم بين ١٩ و٢٠ صفر.', [ajmiSaidChildren, ajmiSalah, salahAlam]],
      ['الأخ والكفالة', 'يسمّي جمال الدين صلاح الدين أخًا له في مراسلته عن تلقّيهما مجلة لغة العرب، وتضعهما إجازة الغزّي بين أبناء محمد سعيد. ويذكر ظافر أن جمال الدين تكفّل بتعليم صلاح الدين بعد وفاة والدهما.', [jamalSalahLetter,jamalHouseLetter,ghazziIjaza,ajmiSalah,salahHanna]],
      ['الطب والوفاة', 'يذكر الزركلي وعبد الله حنّا تخرجه من مدرسة الطب بدمشق سنة ١٩١٤ ووفاته في الحجاز سنة ١٩١٦، ويعيّنان الطائف. وينقل العجمي اختلافًا في شهر الوفاة من سنة ١٣٣٤ هـ.', [salahAlam, salahHanna, ajmiSalahDeath]]
    ]),
  profile(jamalChildren, 'ضياء الدين ومسلّم وظافر أبناء جمال الدين القاسمي',
    'يتتبع الملف أسماء الأبناء الثلاثة ويستكمل ما ورد عن بنات جمال الدين من المذكرات والشهادات العائلية، ويعيّن محمد سعيد الحفيد باسم أبيه.',
    ['أبناء جمال الدين القاسمي','محمد ضياء الدين القاسمي','ضياء الدين آدم القاسمي','الطبيب محمد مسلّم القاسمي','محمد مسلم القاسمي','محمد ظافر القاسمي','محمد سعيد بن محمد ضياء الدين القاسمي','محمد سعيد القاسمي الحفيد'],
    ['damascus','bab-jabiya'], [], [
      ['محمد ضياء الدين', 'يسمّيه جده محمد سعيد في تقييد مولده ويعيّن جمال الدين أبًا له. وتكرر إجازة الغزّي الصلة. ويذكر العجمي أن ضياء الدين كان يهيئ تفسير أبيه للطبع.', [ajmiDiya, ghazziIjaza, 'hallaqAjmiDiyaTafsir129']],
      ['محمد مسلّم ومحمد ظافر', 'يسمي ظافر في كتابه أخاه مسلّمًا ويذكر حصوله على شهادة الطب. وينقل العجمي قيد جمال الدين لمولد ظافر سنة ١٣٣١ هـ وأخبار عناية عمه قاسم وأخيه ضياء الدين بتعليمه.', [zafirMuslim, ajmiMuslim, ajmiZafir]],
      ['أربع بنات في شهادة ظافر', 'يذكر ظافر أن لأبيه أربع بنات، ويسمي في نقل قيد الزواج منيرة كبرى البنات. وتسمّي شهادة سميح الغبرة أمّه نظمية بنت جمال الدين. يبقى اسما البنتين الأخريين قيد التحقق.', [zafirChildren, zafirMuniraDiary, ghabbraTestimony]],
      ['محمد سعيد الحفيد', 'يذكر العجمي أن محمد سعيد ابن محمد ضياء الدين. وتعرّفه الترجمة المنشورة باسم أبيه واسم جدّه جمال الدين، وتذكر قراءته تفسير جدّه كاملًا على حامد التقي قبل طبعه.', [ajmiDiyaSon, grandsonBio]]
    ]),
  profile(fatimaAbuQura, 'فاطمة بنت محمد أبو قورة وزواجها من جمال الدين القاسمي',
    'يوثق الملف مصاهرة الحلاق القاسمي وآل أبو قورة بتاريخ الزواج الذي دوّنه ظافر، مع رواية فاطمة عن بيتها.',
    ['فاطمة أبو قورة','فاطمة بنت محمد أبو قورة','فاطمة أبو قوره','محمد أبو قورة','آل أبو قورة'],
    ['damascus','qanawat','bab-jabiya'], [], [
      ['الزواج واسم الأب', 'سمّى ظافر فاطمة بنت محمد أبو قورة زوجةً لأبيه، وذكر أن الزواج عُقد ليلة الجمعة ١٥ ذي الحجة ١٣٠٧ هـ. ووصف محمدًا بالتاجر الذي كان يتعامل مع العشائر.', [zafirFatima]],
      ['بيت أبو قورة في قيد أقدم', 'يعيّن نقل قيد محكمة الميدان سنة ١٨٠٩ عبد الغني بن الحاج محمد أبو قورة المسالخي في شراء كدك دكان بالسنانية. ويذكر ظافر والد فاطمة في سياق زواجها عام ١٨٩٠. تظل الصلة بين البيتين مفتوحة حتى يظهر شاهد يسمّي الأجيال الوسيطة.', [abuQuraCourt,zafirFatima]],
      ['شهادة فاطمة', 'أرّخ ظافر وفاتها بعام ١٩٤٨، ونقل عنها ذكريات عن حياتها مع زوجها في دمشق. وفي السيرة خبر عن إعدادها الكنافة التي كانت تُصنع في البيوت الدمشقية، وعن تعلّمها قصار السور وبعض الأدعية.', [zafirFatimaMemory]],
      ['تعيين الأسماء', 'فاطمة في هذه الصفحة هي فاطمة أبو قورة التي سماها ظافر في خبر زواج والده. وترد فاطمة بنت محمد سعيد القاسمي في قائمة العجمي ضمن إخوة جمال الدين.', [zafirFatima, ajmiSaidChildren]]
    ]),
  profile(abdAlGhaniAbuQura, 'عبد الغني بن الحاج محمد أبو قورة في قيد السنانية',
    'يعيّن نشر قيد محكمة الميدان سنة ١٨٠٩ أبًا وابنًا من آل أبو قورة، ويحدد موضع الدكان الذي اشترى الابن حقه في سوق السنانية.',
    ['عبد الغني أبو قورة','عبد الغني بن الحاج محمد أبو قورة المسالخي','محمد أبو قورة المسالخي','آل أبو قورة','أبو قوره'],
    [sinaniyya,'damascus'], [], [
      ['اسم الأب في المعاملة', 'يسمي نشر القيد عبد الغني ابن الحاج محمد أبو قورة المسالخي، وهو المشتري في المعاملة ١١٣ من سجل محكمة الميدان ٢٦٦. ثقة متوسطة استنادًا إلى النقل المنشور.', [abuQuraCourt]],
      ['موضع الدكان والحق المبيع', 'يضع النقل الدكان في الصف الغربي من سوق السنانية تجاه الجامع، ويذكر أنه معدّ للحامة وأن الكدك بيع بـ٣٠١ قرش فضة. يبقى تعيين العقار الحديث رهن مقابلة الحدود.', [abuQuraCourt]],
      ['صلة فاطمة أبو قورة | مفتوح', 'يسمّي ظافر القاسمي فاطمة بنت التاجر محمد أبو قورة عند ذكر زواجها من جمال الدين في ١٣٠٧ هـ. يتكرر اسم محمد أبو قورة في المصدرين وتحتاج صلة البيتين إلى وسيط مسمّى في سجل الأسرة أو المحاكم.', [abuQuraCourt,zafirFatima]]
    ]),
  profile(moubayed, 'بيت عربي ومروان مبيّض في سوق الخجا والصالحية',
    'إعلان تجاري من مجموعة تميم مردم بك، وشهادة سامي مبيّض عن والده وجدّه، ومراجعة رواية الانتقال من لقب الحلاق إلى المبيّض.',
    ['عربي مبيّض','مروان عربي مبيض','سامي مروان مبيض','آل المبيض','آل مبيّض','مفروشات مبيض','محمد أديب مبيض','محي الدين مبيض','Arabi Moubayed'],
    ['suq-al-khaja','salihiyya','damascus'], [], [
      ['سوق الخجا وطريق الصالحية', 'يسمّي إعلان ١٩٣٦–١٩٣٧ محلات ومعامل عربي مبيّض في سوق الخجا، ويكتب الاسم بالفرنسية Arabi El-Moubayed. وتضعه طبعة الدليل العربي سنة ١٩٤٦ بين تجار المفروشات في سوق الخجا وطريق الصالحية معًا. ويروي سامي أن الصالة انتقلت إلى والده مروان سنة ١٩٥٦.', [moubayedAdvertisement,moubayedDirectory,moubayedFather]],
      ['عربي ومروان وسامي', 'يصرّح سامي بأن مروان عربي مبيّض والده، ويصف عمل جدّه لأبيه. كما تعيّن ترجمة مروان والده عربيًا، وتنسب والدته إلى آل الربّاط من دون تعيين اسمها.', [moubayedFather,moubayedMarwanBiography]],
      ['مقابلة الاسمين الأقدمين', 'تورد بطاقة الإعلان محمد أديب أبًا لعربي ومحيي الدين جدًّا له. وتصف ترجمة مروان مؤسس العمل محيي الدين بجدّ مروان. تظل درجة القرابة في هذا الجيل رهن إعلان أقدم أو سجل يعيّن الأبناء بالأسماء.', [moubayedAdvertisement,moubayedMarwanBiography]],
      ['رواية الانتقال من الحلاق | ثقة محدودة', 'يذكر سامي تحول أحد أفراد بيت الحلاق إلى تبييض أواني النحاس سببًا لاسم المبيّض. وتشير دراسة الحرف إلى تعدد البيوت التي تحمل لقب مبيّض بدمشق. يحتاج تحديد الشخص الذي حمل اللقبين إلى قيد يثبت اسمه وجيله.', [moubayedAccount,moubayedTinning,moubayedAdvertisement]]
    ]),
  profile(munira, 'منيرة بنت جمال الدين القاسمي وحسن بركات الرفاعي',
    'يقرأ الملف قيدي العقد والزفاف اللذين كتبهما والد منيرة ونقلهما أخوها ظافر.',
    ['منيرة القاسمي','منيرة بنت جمال الدين','منيرة الحلاق القاسمي','حسن بركات الرفاعي','حسن أفندي بركات الرفاعي','بركات الرفاعي'],
    ['damascus','qanawat'], [], [
      ['اسم البنت والزوج', 'سمّى جمال الدين في قيد العقد منيرة ابنته الكبرى، وكتب اسم الزوج حسن أفندي بركات الرفاعي. نشر ظافر القيد وأورد تاريخ الزفاف. ويصف جمال الدين حسن أفندي بركات بصهره بين رفاق الرحلة إلى المدينة سنة ١٣٢٨ هـ.', [zafirMuniraDiary,rifaiJourney]],
      ['تاريخا العقد والزفاف', 'تؤرخ الحاشيتان العقد في ٢٧ ربيع الآخر ١٣٢٦ هـ الموافق ٢٨ أيار ١٩٠٨، والزفاف في ٢٣ جمادى الآخرة من السنة نفسها الموافق ٢٢ تموز وفق الطبعة. ويذكر الأب أنه كان في المزة مساء الزفاف، ثم ذهب إلى ابنته. ويبقى موضع حفل الزفاف غير معيّن في القيد.', [zafirMuniraDiary]],
      ['تعليم منيرة وأخواتها', 'ذكر ظافر أن شقيقته الكبرى نالت الشهادة الابتدائية في مدارس الدولة وتعلمت الخياطة. ونقل من مذكرة أبيه خبر تعلّمها في سنة ١٣٢٤ هـ، قبل عقد زواجها بعامين.', [zafirChildren, zafirMuniraDiary]],
      ['الذرية وفرع الرفاعي', 'يعيّن قيد العقد الزوج بصيغة حسن بركات الرفاعي، ويبقى تحديد فرعه وأسماء أولاده من منيرة رهن سجلات تسمّيهم.', [zafirMuniraDiary]]
    ]),
  profile(ghabbra, 'نظمية بنت جمال الدين القاسمي وابنها سميح الغبرة',
    'يوثّق الملف صلة آل الغبرة ببيت الحلاق القاسمي عن طريق نظمية، من شهادة ابنها وبطاقة إهداء كتاب جدّه.',
    ['نظمية القاسمي','نظمية بنت جمال الدين القاسمي','نظيمة القاسمي','سميح بن شفيق الغبرة','سميح شفيق الغبرة','آل الغبرة'],
    ['damascus'], [], [
      ['الأم والجد', 'نقل محمد بن ناصر العجمي عن القاضي سميح بن شفيق الغبرة في منزله بحي المهاجرين أنه سمّى أمه نظمية بنت جمال الدين القاسمي. وروى عنها خبرًا في مجالس أبيها بدمشق.', [ghabbraTestimony]],
      ['إهداء كتاب الجد', 'تسجل بطاقة إهداء قواعد التحديث أن سميحًا سبط المؤلف وابن نظمية. ويوافق ضبط اسمها في البطاقة لفظ الشهادة المنشورة عن ابنها.', [ghabbraDedication, ghabbraTestimony]]
    ]),
  profile(budayri, 'أحمد البديري الحلاق ويوميات دمشق العثمانية',
    'يراجع الملف اسم صاحب اليوميات وأسرته وتلمذته في باب البريد، ويقابل فهرس مخطوطة دبلن بتنقيح محمد سعيد الحلاق القاسمي.',
    ['أحمد البديري الحلاق','أحمد بن بدير','البديري الحلاّق','شهاب الدين البديري','حوادث دمشق اليومية','صالحة في يوميات البديري','محلة التعديل'],
    ['al-midan','azm-palace-damascus','bab-al-barid','qanawat','sayyida-zaynab-shrine-complex'], [], [
      ['اسم الأب في قيد تملّك برلين', 'تقرأ دانا سجدي على هامش مخطوط برلين Wetzstein II 745 اسم أحمد الحلاق ابن بدير. وتوافق الصيغة اسم المؤرخ في صدر تنقيح اليوميات وفهرس نسخة دبلن. تبقى سيرة بُدير واسم والده بحاجة إلى قيد يسمّيهما.', [budayriOwnership,budayriHousehold,budayriBeatty]],
      ['مهن الأسرة', 'تضع الموسوعة العربية أسرته في القبيبات بالميدان، وتذكر توارث الحلاقة والعمل قرب قصر العظم. وتورد دانا سجدي في دراستها للمخطوطة أن والده وعمه وأبناء عمه اشتغلوا في نقل الأحمال. يبقى ضبط مهنة الأب مرتبطًا بمقابلة نص الورقة الأصلية.', [budayriBio, budayriManuscript, budayriApprenticeship]],
      ['صالحة وبيت محلة التعديل | ثقة متوسطة في الأبوّة', 'يذكر ابن بدير في غرة رجب ١١٥٥ هـ مولودة سمّاها أهل بيته صالحة بعد شراء منزل في محلة التعديل. تدعم صيغة المتكلم ترجيح أنها ابنته، ويبقى قيد النسب الصريح واسم الأم قيد البحث.', [budayriHousehold]],
      ['معلم الحلاقة في باب البريد | ثقة عالية للتلمذة', 'يصرّح ابن بدير في رثائه بأنه تعلم صنعة الحلاقة من أحمد ابن حشيش. وتضع دانا سجدي دكان المعلم في باب البريد اعتمادًا على النسخة السابقة للتنقيح.', [budayriHousehold,budayriApprenticeship]],
      ['مسار النص', 'تسجّل طبعة ١٩٥٩ البديري جامعًا، والقاسمي منقّحًا، وأحمد عزت عبد الكريم محقّقًا. ويفهرس تشستر بيتي نسخة دبلن برقم Ar. 3551/2، الأوراق ٢٤–١١٨، بعنوان حوادث دمشق الشام اليومية. يصف الفهرس النسخة بأنها بخط المؤلف، وتتحفظ دانا سجدي على الجزم بذلك. يورد الفهرس نهاية المدى في ١١٧٦ هـ، ويورد عنوان الطبعة ١١٧٥ هـ.', [dailyEdition,budayriBeatty,budayriHashishReading]],
      ['الأسرة في اليوميات', 'يؤرّخ المؤرخ وفاة أمه ويصرّح باسم ابنه مصطفى. وتسمي دراستان لمخطوط دبلن ابنه محمدًا، وتعيّن إحداهما لقب المهدي في خبر رثائه. أما صلته ببيت القاسمي فتظل بحثًا مفتوحًا، وتثبت طبعة ١٩٥٩ انتقال اليوميات من مؤلفها إلى منقّحها.', [budayriMother,budayriMustafa,budayriSajdiChildren,budayriMuhammad,dailyEdition]]
    ]),
  profile(budayriFamily, 'أهل بيت أحمد بن بدير الحلاق في يوميات دمشق',
    'يقابل الملف قيد التملّك في مخطوط برلين بخبر الأم والذرية في نص اليوميات وقراءات نسخة دبلن.',
    ['أهل بيت ابن بدير','بُدير والد أحمد الحلاق','والدة أحمد البديري','صالحة بنت أحمد بن بدير','مصطفى بن أحمد بن بدير','محمد المهدي بن أحمد بن بدير','أولاد البديري الحلاق'],
    ['damascus','qanawat','sayyida-zaynab-shrine-complex'], [], [
      ['بُدير في صيغة اسم أحمد | ثقة عالية', 'تتفق قراءة قيد التملّك في برلين مع اسم صاحب اليوميات في صدر التنقيح وفهرس مخطوطة دبلن. وتعطي اللوحة ١٧٥ موضع القيد المصوّر في الورقة ٣٢ظ من مخطوط برلين.', [budayriOwnership,budayriHousehold,budayriBeatty]],
      ['الأم | ثقة عالية في الصلة', 'دوّن أحمد وفاة والدته ليلة السبت حادي عشر شوال ١١٥٥ هـ ووصف جانبًا من عبادتها. يعرف الأرشيف صلتها بالمؤرخ من روايته، ويظل اسمها قيد البحث.', [budayriMother,budayriBirthReading]],
      ['صالحة | ثقة متوسطة', 'سجّل أحمد مولودةً سُمّيت صالحة في غرة رجب ١١٥٥ هـ، بعد شراء منزله في محلة التعديل. تدعم صيغة المتكلم وقراءة حياة العيد بوعلوان تعيينها ابنةً له، مع بقاء اسم الأم قيد البحث.', [budayriHousehold,budayriBirthReading]],
      ['مصطفى | ثقة عالية', 'سمّاه أحمد ابنه صراحةً حين روى زيارته مقام السيدة زينب في حوادث ١١٦٥ هـ. وترصد دراسة مخطوط دبلن زيارتين رافق فيهما مصطفى أباه. ومصطفى بك المذكور في وصف البناء شخص آخر في الخبر نفسه.', [budayriMustafa,budayriSajdiChildren]],
      ['محمد المهدي | ثقة متوسطة', 'تسمّي دانا سجدي ابن المؤرخ محمدًا وتعدّ خبر وفاته من المواد التي غابت في التنقيح. ويقرأ نيكولا بانتيتش رثاءه في المخطوط باسم محمد المهدي في طاعون ١٧٤٤. تشترك القراءتان في أصل خطي واحد، واسم أم محمد قيد البحث.', [budayriSajdiChildren,budayriMuhammad,budayriBeatty]]
    ]),
  profile(jibawiBrothers, 'يحيى وإبراهيم ابنا يوسف الجباوي بين الشاغور ومصر',
    'يقابل الملف وصف الأخوّة في يوميات أحمد بن بدير بنقل قيد وقف الشاغور البراني وترجمة المرادي.',
    ['يحيى أفندي الجباوي','يحيى بن يوسف بن عبد الباقي السعدي','إبراهيم الجباوي الشاغوري','أبو الوفاء إبراهيم الجباوي','إبراهيم بن يوسف بن عبد الباقي الجباوي','الجباوي السعدي في مصر','زاوية الجباوي في الشاغور البراني'],
    ['damascus',shaghur,'ummayad-mosque'], [], [
      ['الأخوان واسم أبيهما | ثقة عالية', 'يورد هاني سكرية دعوى في قيد ١١٣٦ هـ تسمّي يحيى بن يوسف وتصف إبراهيم بشقيقه. يصف ابن بدير الأخوّة بأنها من الأب، ويعيّن المرادي يوسف بن عبد الباقي والدًا لإبراهيم أيضًا. تبقى الأم المشتركة غير محسومة حتى يُراجع أصل القيد أو يظهر شاهد يسمّيها.', [jibawiCourt,jibawiArrival,jibawiMuradi]],
      ['الشاغور البراني والديار المصرية', 'يضع القيد زاوية إبراهيم والنظر على وقف أجداده في الشاغور البراني. وتذكر يوميات ١١٦٥ هـ ابنَ يوسف الآخر يحيى شيخًا للسعدية في الديار المصرية، وتؤرخ وصوله إلى دمشق مع خزنة مصر.', [jibawiCourt,jibawiArrival,jibawiMuradi]],
      ['صلتا الأخوين بابن بدير', 'يقول ابن بدير «نسيبنا» في خبر يحيى، ويقول «شيخنا» في نعي إبراهيم الذي يذكر توليته للجامع الأموي. تبقى الصلة العائلية التي يشير إليها وصف يحيى محدودة الثقة، ووجهها وأسماء من يصلون البيتين قيد البحث.', [jibawiArrival,jibawiObituary,jibawiCourt]]
    ]),
  profile(ibnHashish, 'أحمد الحلاق ابن حشيش، معلّم ابن بدير في باب البريد',
    'تجمع الصفحة خبر ابن بدير عن معلّمه في الحلاقة وقراءة مخطوطته، وتراجع سؤال القرابة مع سليمان ابن حشيش الحكواتي.',
    ['أحمد الحلاق ابن حشيش','الحاج أحمد الحلاق بن حشيش','أحمد الحلاق ابن الحشيش'],
    ['bab-al-barid','damascus'], [], [
      ['التلمذة في باب البريد', 'يعيّن ابن بدير في الرثاء أحمد ابن حشيش أستاذه في الصنعة، وتضع قراءة دانا سجدي دكانه في باب البريد. تذكر اليوميات أنه كان يحلق لعبد الغني النابلسي ومراد أفندي النقشبندي ومحمد العجلوني.', [budayriHousehold,budayriApprenticeship]],
      ['تاريخ الوفاة في اليوميات', 'تضع النسخة المنقّحة خبر وفاة أحمد في ٢٣ رمضان ضمن حوادث ١١٥٥ هـ. يرد الخبر بعد رصد دخول رمضان وقبل ذكر عيد الفطر في السنة نفسها.', [budayriHousehold]],
      ['سليمان ابن حشيش الحكواتي | بحث مفتوح', 'يروِي ابن بدير رثاءين مؤرّخين لأحمد الحلاق وسليمان الحكواتي. يذكر في الأول تعلّم الحلاقة، وفي الثاني يصف سليمان بالأب والمعلّم والمربّي. تبقى قرابة الرجلين وصلتهما العائلية ببيت ابن بدير قيد التحقيق.', [budayriHousehold,'hallaqSulaymanHashishObituary',budayriHashishReading]]
    ]),
  profile(sulaymanHashish, 'سليمان بن الحشيش الحكواتي في يوميات ابن بدير',
    'يوثّق نعي الحكواتي وصلته التربوية بابن بدير، ويبيّن ما تسمح به القرائن حول بيت ابن الحشيش.',
    ['سليمان بن الحشيش','سليمان بن حشيش','سليمان بن الحشيش الحكواتي','Sulayman ibn al-Hashish'],
    ['damascus'], [], [
      ['التربية والتعليم | ثقة عالية', 'يصفه ابن بدير في رثائه بالأستاذ والمربّي، ويقول إنه كان يروي سير الظاهر وعنترة وسيف بالعربية والتركية. وتنقل دانا سجدي الرثاء في دراستها للنسخة السابقة للتنقيح.', ['hallaqSulaymanHashishObituary',budayriHashishReading]],
      ['تاريخ الوفاة', 'يؤرخ النص الوفاة بيوم السبت منتصف ذي الحجة، ويقع الخبر قبل افتتاح سنة ١١٥٦ هـ. يقع منتصف ذي الحجة من سنة ١١٥٥ هـ في شباط ١٧٤٣ بحسب التحويل الحسابي.', ['hallaqSulaymanHashishObituary']],
      ['النسب إلى أحمد الحلاق ابن حشيش | بحث مفتوح', 'يذكر ابن بدير أحمد الحلاق في رثاء آخر في رمضان من السنة نفسها. تسمية ابن الحشيش وعبارات التبجيل في الرثاء قرائن للبحث. تحتاج درجة القرابة إلى وثيقة تسمي الأبوين أو تصرّح بالصلة.', [budayriHousehold,'hallaqSulaymanHashishObituary',budayriOwnership]]
    ]),
  profile(glass, 'الحلاق والقزّاز في الشاغور وباب شرقي',
    'يقابل شهادة أحمد الحلاق عن أهل أمه بتصريحاته عن انتقال نفخ الزجاج وموضع ورشة الأسرة.',
    ['الحلاق القزاز','القزّاز','القزاز','أحمد محمود الحلاق','أبو محمود الحلاق','مشغل أبو أحمد','خان الزجاج باب شرقي'],
    [shaghur, babSharqi], [], [
      ['صلة من جهة الأم', 'يصف أحمد الحلاق القزّاز بأنهم أسرة والدته. وفي مقابلته مع أسوشيتد برس يذكر أن والده تعلّم من جدّه الذي كان من القزّاز. يحتاج تعيين الأشخاص واسم الجد ووجه القرابة إلى شهادة مسمّاة.', [maternalGlass, glassAP]],
      ['الورشة وأزمنة التأسيس المنقولة', 'يؤرخ أحمد ومحمد افتتاح معمل الأسرة عند باب شرقي بسنة ١٩٦٩ في مقابلتين. ويؤرخ دليل الحرفيين عمل العائلة في الحي منذ ١٩٦٥. ورد تاريخ ١٩٦٩ للافتتاح في المقابلتين، ويظل تعيين بدء العمل في المبنى رهن قيد حرفي أو تجاري.', [glass1969, glassMuhammad1969, glassNaeem]],
      ['أحمد ومحمد في المعمل | ثقة متوسطة', 'يسمّي تحقيق الميادين محمدًا أخًا لأحمد عند وصف استئناف العمل، وتضع بطاقة محمد أبي نعيم معمله في الموضع نفسه الذي تعيّنه مقابلات أحمد. ويضيف دليل الحرفيين صيغة محمد محمود الحلاق.', [glassSharedWorkshop, glassMuhammadWorkshop, glassWorkshopVisit, glassNaeem]],
      ['الورشة عبر جيلين', 'تصف مقابلة ٢٠٢٦ عمل والد أحمد بأجر في أفران المدينة قبل افتتاح ورشته خارج باب شرقي. ويروي محمود تعلّمه بعض مراحل النفخ على يد أبيه أحمد. وتسمّي مادة من ٢٠١٠ مؤيدًا ابنًا لأحمد، وهي صلة محدودة الثقة من النص المفهرس.', [glassMahmoudInterview, glassMuayyad2010, glassWorkshopVisit]],
      ['شاهد بصري وصون الحرفة', 'تسمّي صور ملف ترشيح اليونسكو أحمد في ورشة الزجاج سنة ٢٠٢٢. وينص قرار ٢٠٢٣ على إدراج الحرفة السورية في قائمة الصون العاجل، بعد ورودها في الجرد الوطني منذ ٢٠١٧.', [glassPhoto, 'glassDecision2023']],
      ['أفران الشاغور في شهادة كانون الأول ٢٠٢٦', 'عاد أحمد إلى ذكر تعلّمه المهنة من والده، وقدّر عدد المعامل قديمًا بنحو ستة عشر. ويقارب ذلك تقديره بنحو خمسة عشر فرنًا في تصريح ٢٠٢٣. يظل الرقمان تقديرين شفويين يتصلان بذاكرة الحرفة في الشاغور.', [glassSana2026,glass1969]]
    ]),
  profile(merchants, 'محمد الحلاق وتجارة أسرته في الدقّاقين',
    'يتتبّع الملف أربعة أجيال في الرواية العائلية، من دكان المواد الغذائية في الدقاقين إلى معمل صابون النجاح ثم الاستيراد.',
    ['محمد الحلاق التاجر','آل الحلاق الدقاقين','الحلاق تجارة دمشق','صابون النجاح','شاي تمارى','Mohammad Al Hallak'],
    [daqqaqin,'bazuriyya','suq-midhat','damascus'], [], [
      ['أربعة أجيال في شهادة المتحدث', 'يقدّم محمد الحلاق نفسه في مقابلة ٢٠٢٠ بوصفه الجيل الرابع في تجارة أسرته، ويعزو فتح الدكان إلى والد جدّه. وتصف الصحفية المكتب الذي أُجريت فيه المقابلة بأنه موروث عن أبيه. بقيت أسماء الأجيال الثلاثة السابقة خارج نص المقابلة.', [merchantsInterview,merchantsPrint]],
      ['سنتا ١٩٤٠ و١٩٥٠ في المقدمة', 'تؤرخ مقدمة المقابلة عمل الأب والجد بتجارة الغذاء منذ ١٩٤٠ وافتتاح معمل صابون النجاح في ١٩٥٠. ويرجع المتحدث بدء تجارة البيت إلى والد جدّه من دون تاريخ. يفيد التفريق في ضبط بداية التجارة وتاريخ المصنع.', [merchantsPrint]],
      ['موضع العمل والاستيراد', 'يضع الحلاق محلّ أسرته في الدقاقين، قرب التقاء البزورية بسوق مدحت باشا. ويذكر انتقاله الشخصي إلى العمل التجاري سنة ١٩٩٠ واستيراد الشاي السيلاني واختيار تمارى علامة له. وتؤيد صفحة إسمنت البادية تعيينه في مجلس الإدارة المذكور في المقابلة.', [merchantsInterview,daqqaqinStreet,merchantsBoard]],
      ['الصلات مع سائر البيوت', 'يذكر محمد أكرم الحلاق أيضًا بدايته في تجارة المواد الغذائية في البزورية. ويؤيد ذلك اجتماع الشهادتين في موضع النشاط ونوعه. تبقى صلة القرابة بينهما وتسمية أصحاب معمل صابون النجاح قيد التحقق من سجل صناعي أو إعلان معاصر.', [merchantsPrint,akramInterview,industryDirectory,industryMedical]]
    ]),
  profile(industry, 'عبد القادر الحلاق وأولاده في صناعة الصابون والمنظفات',
    'يجمع الملف اسم المنشأة العائلية في بيت سحم، والأسماء التي وردت في الدلائل المهنية لمنشأة الصابون والمنظفات.',
    ['عبد القادر الحلاق وأولاده','الشركة المتحدة للصابون والمنظفات','محمد أكرم الحلاق','خالد عبد القادر الحلاق','محمود عبد القادر الحلاق','Abdul Qader Al Barber & Sons'],
    [baytSahm,'damascus','ghouta'], [], [
      ['اسم المنشأة وموضعها', 'تذكر بطاقتان مهنيتان منشأة عبد القادر الحلاق وأولاده في بيت سحم. وتورد الصفحات الطبية اسم الشركة المتحدة وعملها في المعقمات والمنظفات.', [industryDirectory,industryMedical]],
      ['محمد أكرم بن عبد القادر', 'يسمّي الدليل المهني محمد أكرم بن عبد القادر الحلاق ويذكر صلته بالشركة المتحدة للصابون والمنظفات. وتسمّيه غرفة صناعة دمشق وريفها في خبر مشاركته بصفته أمينًا للسر.', [industryAkram,industryChamber,industryMedical]],
      ['خالد ومحمود', 'تضم البطاقات المهنية اسمي خالد عبد القادر ومحمود عبد القادر الحلاق، وتصفهما بمؤسسين في الشركة المتحدة للصابون والمنظفات. وتؤيد تسمية الشركة بأولاد عبد القادر قراءة الاسم الأوسط على أنه اسم الأب. ما زالت الصلتان بحاجة إلى قيد يسمّي الأشخاص وصلتهم صراحة.', [industryKhalid,industryMahmoud,industryDirectory]],
      ['مقابلة الأسماء الصناعية', 'تذكر شهادة محمد الحلاق في الدقاقين معمل صابون النجاح، ويظهر اسم الشركة المتحدة في دلائل بيت سحم. ولدى محمد أكرم الحلاق مؤسسة تجارية باسم المشكاة في سجل المنتجات. تبقى القرابة وتاريخ ارتباط المنشآت، إن وجد، قيد البحث.', [merchantsPrint,industryMedical,akramGs1,lexterAssignment]]
    ]),
  profile(akram, 'محمد أكرم الحلاق والمشكاة من البزورية إلى صناعة الصابون',
    'يتتبّع الملف بداياته في تجارة البزورية، ويقابل قيد مؤسسة المشكاة بإعلاني تسجيل علامة لكستر وانتقال ملكيتها.',
    ['محمد أكرم الحلاق','محمد أكرم بن عبد القادر الحلاق','محمد اكرم الحلاق','مؤسسة محمد أكرم الحلاق','المشكاة','لكستر','LEXTER','Mohammad Akram Al Halaq'],
    [daqqaqin,'bazuriyya',baytSahm,'damascus'], [], [
      ['تجارة المواد الغذائية في البزورية', 'يذكر محمد أكرم في تصريح منشور بدايته في تجارة المواد الغذائية في البزورية، وانتسابه إلى غرفة التجارة قبل دخول الصناعة. وتوثّق غرفة صناعة دمشق وريفها مشاركته في مجلسها باسمه الكامل.', [akramInterview,industryChamber]],
      ['المشكاة في دليل المنتجات', 'تسمي بطاقة شامبو زيت الزيتون والصابونة الطبيعية في سجل GS1 Syria مؤسسة محمد أكرم الحلاق التجارية باسم المشكاة. وتضع القيد في منطقة القزّاز في ريف دمشق.', [akramGs1]],
      ['تعيين علامة لكستر ونقلها', 'يظهر اسم لكستر بجانب الرقم ١٣١٣٤٢ في طلب شركة الشاعر المؤرخ في ٢ نيسان ٢٠١٣. ويظهر الرقم نفسه في الإعلان الأردني عن نقل الملكية إلى مؤسسة محمد أكرم الحلاق بموجب تنازل مؤرخ في ٢١ أيلول ٢٠٢٢، ونُشر الإعلان في كانون الثاني ٢٠٢٤.', [lexterApplication,lexterAssignment]],
      ['تعيين الأب وصلة بيت سحم', 'تسمّيه بطاقة مهنية محمد أكرم بن عبد القادر وتذكر صلته بالشركة المتحدة للصابون والمنظفات. تعيّن الدلائل منشأة عبد القادر وأولاده في بيت سحم. صلة الأبوة متوسطة الثقة، وتبقى قرابة تجار الدقّاقين والارتباط بمعمل صابون النجاح قيد التحقق.', [industryAkram,industryDirectory,industryMedical,merchantsPrint,akramInterview]]
    ]),
  profile(muhammad, 'محمد ومصطفى وخالد الحلاق في ورشة الزجاج',
    'تتتبّع البطاقة محمد الحلاق أبا نعيم وإخوته وابنه في ورشة باب شرقي، وتقارن شهاداتهم عن توارث الحرفة.',
    ['محمد الحلاق الزجاج','محمد محمود الحلاق','محمد الحلاق أبو نعيم','أبو نعيم الحلاق','نعيم الحلاق الزجاج','مصطفى الحلاق الزجاج','خالد الحلاق الزجاج','محمد ومصطفى وخالد الحلاق','Muhammad Mahmoud al-Hallaq'],
    [babSharqi, 'damascus'], [], [
      ['الأخوّة والتلمذة', 'في مقابلة ٢٠٢٠ يسمّي محمد مصطفى وخالدًا شقيقيه. ويذكر أن الأب علّم الثلاثة وأنه أخذ الحرفة عن أبيه. وتدعم الزيارة الميدانية للورشة اشتراك الإخوة في العمل.', [glassAFP]],
      ['الاسم والكنية | ثقة متوسطة للاسم الثلاثي', 'تسمّي مقابلة الأخبار محمدًا أبا نعيم وتضعه في خان الزجاج. وتوافقها بطاقة مشغل، ويضيف دليل Østerland اسم محمود في الصيغة الثلاثية للحرفي نفسه.', [glassAkhbar2019, glassMuhammadWorkshop, glassNaeem]],
      ['نعيم ابن محمد | ثقة متوسطة', 'يسمّي دليل Østerland نعيمًا ابن محمد أبي نعيم ويذكر أنه يعمل معه. وذكر محمد في مقابلة شينخوا سنة ٢٠٢٣ أنه علّم ابنه وأن حفيده يرغب في التعلّم. وفي مقابلتي ٢٠١٩ و٢٠٢٠ تحدّث عن تعثر نقل الحرفة إلى أولاده. ويحتاج تعيين الابن المذكور في المقابلات والحفيد إلى شهادة تسمّيهما.', [glassNaeem, glassXinhua, glassAkhbar2019, glassAFP]],
      ['صلة محمد بأحمد | ثقة متوسطة', 'يصف تحقيق الميادين محمدًا أخًا لأحمد في سياق استئناف العمل. وتربط بطاقات الورشة أبا نعيم بمعمل أبو أحمد مقابل باب شرقي. ويبقى جمع أحمد ومصطفى وخالد في سلسلة أبوّة واحدة رهن تصريح بأسمائهم.', [glassSharedWorkshop, glassMuhammadWorkshop, glassWorkshopVisit, glassAFP]]
    ])
];

export const hallaqFamilyGroup = ['آل الحلاق في دمشق والبيوت المرتبطة بهم',
  [hub, sanjari, aliBakri, qasim, qasimiAncestors, mustafa, aliMustafa, aisha, hasan, ahmadJubayna, fatimaDasuqi, muhammadDasuqi, salihDasuqi, saidiyya, qasimChildren, ahmadQasimi, said, saidChildren, fatimaQasimi, khalilAzm, jamal, khayr, salah, zafir,
    jamalChildren, fatimaAbuQura, abdAlGhaniAbuQura, munira, ghabbra, budayri, budayriFamily, jibawiBrothers, ibnHashish, sulaymanHashish, glass, ahmad, muhammad, rashid, merchants, industry, akram, tawfiq, habib, khidr, yahyaKashk, moubayed]];
export const hallaqTrack = ['hallaq','آل الحلاق في دمشق والبيوت المرتبطة بهم',hub];

export const hallaqFamilyRelations = [
  [hub,sanjari,'أورد ابن طولون صيغة محمد شاه بن قاسم الحلاق وشهرته ببيت السنجاري في ميدان الحصى سنة ٩١٠ هـ.',[sanjariIbnTulun,sanjariIbnTulunEdition]],
  [hub,aliBakri,'يظهر اللقب في ثلاثة أوصاف لعمل علي بن بكري الدمشقي في القرن الثامن عشر.',[scribeAzhar,scribeCambridge,scribeQuran]],
  [hub,qasim,'تعيين قاسم بن صالح الحلاق في بيت القاسمي في شهادة حفيده.',[qasimScan,asbatAisha]],
  [qasim,qasimiAncestors,'يسمّي محمد سعيد آباء قاسم حتى أبي بكر، وتمتد السلسلة المتأخرة إلى أبي بكر قاسم في دير عطية بدرجة ثقة محدودة.',[qasimSonBiography,ahmadAncestry,qasimiAncestryArticle]],
  [ahmadQasimi,qasimiAncestors,'ينقل العجمي رواية أحمد عن بيت بكر وأبي بكر قاسم بن عمر من إفادة كتبها سنة ١٤٠٧ هـ.',[ahmadAncestry,ahmadAncestryAttribution]],
  [hub,mustafa,'ترجمة جمال الدين لمصطفى الحلاق وأسرته، ومجلسهما في جامع العنابة.',[mustafaTabaqat,mustafaMeeting]],
  [mustafa,aliMustafa,'تسمية علي أبًا لمصطفى وذكر حرفته في الترجمة المعاصرة.',[mustafaTabaqat]],
  [hub,glass,'صلة الحلاق والقزّاز في شهادة أحمد المنشورة عن والدته.',[maternalGlass,glassAP]],
  [hub,rashid,'يصرّح شادي بأنه ابن الحكواتي رشيد الحلاق في رسالته إلى اليونسكو.',[shadiConsent,rashidAP,shadiInterview]],
  [hub,merchants,'شهادة محمد الحلاق عن عمل أربعة أجيال من أسرته في الدقاقين.',[merchantsInterview,merchantsPrint]],
  [hub,industry,'منشأة عبد القادر الحلاق وأولاده في بيت سحم في دليلين مهنيين.',[industryDirectory,industryMedical]],
  [hub,akram,'شهادة محمد أكرم عن البزورية وقيد مؤسسته التجارية في دليل المنتجات ونشرة العلامات.',[akramInterview,akramGs1,lexterAssignment]],
  [hub,tawfiq,'يوثّق الملف بيت توفيق الحلاق وإقامته بين دير عطية وباب توما بحسب روايته المنشورة.',[tawfiqInterview,tawfiqCv]],
  [hub,habib,'تسمّي ترجمة حبيب الحلاق في داريا والده عمر وجدّه يوسف وجدّ أبيه محمد.',[habibBiography,habibIndex]],
  [hub,khidr,'تسمّي ثلاثة قيود من محاكم دمشق أربعة أجيال في بيت خضر الحلاق بمحلة اليهود.',[khidrLease,ishaqCourt,yahyaAgency]],
  [khidr,yahyaKashk,'مقارنة اسم والد خضر في قيد ١٨٩٣ بيحيى بن إسحاق الكشك الحلاق في قيد ١٨٣١.',[kashkSale,khidrLease]],
  [industry,akram,'التعريف المهني يسمّيه ابن عبد القادر ويذكر صلته بالشركة المتحدة.',[industryAkram,industryDirectory]],
  [hub,saidiyya,'يخصّ جمال الدين اسم القاسمية السعيدية بذرّية والده محمد سعيد.',[asbatBranches,asbatSaid]],
  [aisha,hasan,'يذكر جمال الدين أن حسنًا زوّج شقيقته عائشة للشيخ قاسم الحلاق.',[asbatSaid,asbatHasan]],
  [ahmadJubayna,hasan,'يسمّي حسن أباه أحمد بن عبد القادر جبينة في مطلع رسالته وخاتمة الإجازة.',[jubaynaSelfName,jubaynaIjaza,jubaynaBitar]],
  [ahmadJubayna,aisha,'تسمّي مقدمة محاسن التأويل عائشة بنت أحمد جبينة، ويذكر القاسمي أنها شقيقة حسن.',[jamalAutobiography,asbatHasan]],
  [ahmadJubayna,fatimaDasuqi,'تصف ترجمة حسن مصاهرة أبيه أحمد لمحمد الدسوقي، ويعيّن شرف الأسباط فاطمة ابنة محمد أمًّا لحسن.',[jubaynaMigration,asbatSaid]],
  [hasan,jamal,'أجاز حسن جبينة جمال الدين القاسمي في ١٨ محرم ١٣٠٠ هـ بعد مقابلة النسخة عليه.',[jubaynaIjazaImage,jubaynaIjaza,jubaynaIjazaDate]],
  [aisha,fatimaDasuqi,'يسمّي جمال الدين فاطمة بنت محمد الدسوقي أمًّا لجدّته عائشة.',[asbatAisha,asbatSaid,asbatAttestation]],
  [hasan,fatimaDasuqi,'يسمّي جمال الدين حسنًا ابن فاطمة بنت محمد الدسوقي.',[asbatSaid]],
  [fatimaDasuqi,muhammadDasuqi,'فاطمة ابنة محمد الدسوقي، جدّ عائشة وحسن من جهة الأم.',[asbatAisha,asbatSaid,asbatMuhammad]],
  [muhammadDasuqi,salihDasuqi,'محمد بن محمد بن يحيى والد صالح، بحسب ترجمتي القاسمي والدهلوي.',[asbatSalih,dahlawiSalih]],
  [qasim,salihDasuqi,'صلة التلمذة التي يذكرها جمال الدين في ترجمة صالح وفي سند الرواية.',[asbatAisha,asbatDasuqiChain]],
  [saidiyya,said,'صيغة الفرع من اسم محمد سعيد في حاشية شرف الأسباط.',[asbatBranches]],
  [qasim,aisha,'زواج قاسم الحلاق من عائشة سنة ١٢٥٨ هـ بحسب شهادة حفيدهما جمال الدين.',[asbatAisha,asbatSaid]],
  [qasim,said,'يسمي جمال الدين محمد سعيد ابنًا لقاسم، وتوافقه صيغة الاسم في الأعلام.',[asbatSaid,saidAlam]],
  [aisha,said,'يسمي جمال الدين عائشة أمًّا لأبيه محمد سعيد.',[asbatSaid,asbatAttestation]],
  [said,jamal,'يسمي جمال الدين محمد سعيد أباه، ويجمعهما قاموس الصناعات الشامية.',[asbatSaid,dictionary]],
  [jamal,zafir,'ظافر ابن جمال الدين ومؤلف سيرته بحسب ترجمته وفهرس نتاجه.',[zafirBio,zafirEntry]],
  [qasim,qasimChildren,'تفصّل قائمة العجمي أسماء أربعة أبناء وثلاث بنات لقاسم الحلاق.',[ajmiQasimChildren,ajmiAbdRahman]],
  [qasimChildren,ahmadQasimi,'أحمد ابن محمد بن قاسم الحلاق، وخلف أباه في إمامة جامع حسّان وخطابته.',[qasimShattiChildren,ajmiAhmad184,ahmadTatimma]],
  [jamal,ahmadQasimi,'أبوا أحمد وجمال الدين أخوان من جهة أبيهما قاسم الحلاق.',[qasimShattiChildren,ajmiAbdRahman,ahmadTatimma]],
  [ahmadQasimi,'muhammad-bahja-al-baytar-midan','يذكر العجمي زمالة أحمد وبهجة البيطار في المعارف.',[ajmiAhmad183]],
  [said,saidChildren,'يسمّي قيد الأسرة وإجازة الغزّي أولاد محمد سعيد بن قاسم.',[ajmiSaidChildren,ghazziIjaza]],
  [said,fatimaQasimi,'تسمّي قائمة العجمي فاطمة بنتًا لمحمد سعيد القاسمي.',[ajmiSaidChildren]],
  [fatimaQasimi,khalilAzm,'مصاهرة ثابتة بين البيتين، وتعيين اسم الزوجة بفاطمة بدرجة متوسطة بعد مقابلة مصدرين.',[azmCraftBiography,azmJourney,ajmiSaidChildren]],
  [jamal,khalilAzm,'يسمّيه جمال الدين صهرًا ورفيق سفر، ويعيّنه شريكًا في استكمال قاموس الصناعات.',[azmJourney,azmCraftPreface]],
  [khalilAzm,'al-azm','يثبت اسم الأب والجد في مقدمة القاموس، وترد أسماء الفرع في كتاب الأسرة العظمية.',[azmCraftPreface,azmBrothersRegister]],
  [saidChildren,khayr,'محمد قاسم خير الدين ابن محمد سعيد وأخو جمال الدين في قيد المولد والإجازة والمراسلات.',[ajmiKhayr,ghazziIjaza,jamalKhayrLetter]],
  [saidChildren,salah,'صلاح الدين يوسف ابن محمد سعيد وأخو جمال الدين الذي كفله بعد وفاة الأب بحسب ظافر.',[ghazziIjaza,jamalSalahLetter,ajmiSalah]],
  [jamal,jamalChildren,'تسمّي الإجازة والتقييدات والتراجم ضياء الدين ومسلّمًا وظافر أبناء لجمال الدين.',[ghazziIjaza,ajmiMuslim,ajmiZafir]],
  [jamal,fatimaAbuQura,'سمّى ظافر فاطمة بنت محمد أبو قورة زوجةً لوالده وأرّخ الزواج.',[zafirFatima,zafirFatimaMemory]],
  [fatimaAbuQura,abdAlGhaniAbuQura,'مقارنة فرع فاطمة بقيد أبو قورة في السنانية، مع بقاء الصلة قيد التحقق.',[zafirFatima,abuQuraCourt]],
  [hub,moubayed,'رواية منشورة عن تغيّر اللقب، وإعلان مؤرخ لبيت مفروشات عربي مبيّض.',[moubayedAccount,moubayedAdvertisement]],
  [jamal,munira,'يعيّن قيد جمال الدين منيرة ابنته الكبرى ويسمّي زوجها حسن بركات الرفاعي.',[zafirMuniraDiary,rifaiJourney]],
  [zafir,munira,'يصف ظافر كبرى بنات والده بأنها شقيقته ويسمّيها نقل قيد العقد.',[zafirChildren,zafirMuniraDiary]],
  [jamal,ghabbra,'نظمية ابنة جمال الدين وأم سميح الغبرة بحسب شهادة سميح وبطاقة إهدائه.',[ghabbraTestimony,ghabbraDedication]],
  [hub,budayri,'ذكر أقدم للحلاقة في اليوميات، وخبر صالحة وبيت محلة التعديل.',[budayriHousehold,budayriBeatty]],
  [budayri,budayriFamily,'قيد تملّك باسم أحمد بن بدير، وأخبار والدته ومصطفى ومحمد وصالحة في قراءة اليوميات.',[budayriOwnership,budayriMother,budayriMustafa,budayriSajdiChildren]],
  [budayriFamily,jibawiBrothers,'وصف ابن بدير يحيى الجباوي بلفظ «نسيبنا» في خبر وصوله إلى دمشق. وجه الصلة قيد البحث.',[jibawiArrival,jibawiCourt]],
  [jibawiBrothers,jibawiFamily,'يجمع الأرشيف قيودًا من بيوت الجباوي في دمشق. ويحتاج تعيين صلة الأخوين بأبي جبر المذكور في جرد التركات إلى قيد يسمّيها.',[jibawiCourt,'ifpoMobility']],
  [budayri,ibnHashish,'أحمد ابن حشيش معلّم ابن بدير في الحلاقة بحسب شهادة ابن بدير في اليوميات.',[budayriHousehold,budayriApprenticeship]],
  [budayri,sulaymanHashish,'يدعو ابن بدير سليمان الحكواتي أستاذًا ومربّيًا في خبر وفاته.',['hallaqSulaymanHashishObituary',budayriHashishReading]],
  [ibnHashish,sulaymanHashish,'يرثي ابن بدير أحمد الحلاق وسليمان الحكواتي في موضعين من سنة ١١٥٥ هـ. تبقى صلة النسب بينهما قيد البحث.',[budayriHousehold,'hallaqSulaymanHashishObituary']],
  [budayri,said,'صلة نصية بين مؤلف حوادث دمشق اليومية ومنقّحها تثبتها صفحة عنوان طبعة ١٩٥٩.',[daily,dailyEdition]],
  [glass,ahmad,'شهادة أحمد عن القرابة من جهة والدته وانتقال معرفة الزجاج بين البيتين.',[maternalGlass,glassAP]],
  [ahmad,muhammad,'يذكر تحقيق الميادين عمل أحمد مع أخيه محمد عند استئناف نشاط ورشة باب شرقي. ثقة متوسطة.',[glassSharedWorkshop,glassMuhammadWorkshop,glassWorkshopVisit]]
];

const review = (id, title, type, grade, profiles, evidence, reading, missing = '') =>
  ({id, track:hallaqTrack[0], title, type, grade, profiles, evidence, reading, missing});

export const hallaqReview = [
  review('hallaq-sanjari-muhammad-shah-qasim','قاسم الحلاق وابنه محمد شاه المعروف ببيت السنجاري','أبوّة','medium',[sanjari],
    [[sanjariIbnTulun,'يصرّح باسم الأب ويعين شهرة البيت'],[sanjariIbnTulunEdition,'تحفظ طبعة أخرى صيغة الاسم والنسبة في الخبر نفسه']],
    'يسمّي مؤرخ دمشقي معاصر محمد شاه بن قاسم الحلاق في أخبار ميدان الحصى. الطبعتان شاهدان نصيان على خبر واحد.',
    'قيد عائلي أو وقفي أو ترجمة معاصرة مستقلة تكرر علاقة الأب بالابن.'),
  review('hallaq-sanjari-qasimi-connection','صلة بيت السنجاري في الميدان ببيت الحلاق القاسمي','تعيين فرع','open',[hub,sanjari,qasim],
    [[sanjariIbnTulun,'تعيين محمد شاه بن قاسم وبيت السنجاري سنة ٩١٠ هـ'],[qasimAlam,'تعيين قاسم بن صالح بن إسماعيل الحلاق في القرن الثالث عشر الهجري']],
    'يفصل بين الشاهدين أكثر من ثلاثة قرون. تبقى أي صلة بين البيتين قيد التحقق.',
    'قيود متتابعة تسمي ذرية البيت السنجاري وتربطها بجيل معلوم من أسلاف القاسميين.'),
  review('hallaq-scribe-bakri-ali','بكري الحلاق وابنه علي الناسخ','أبوّة','high',[aliBakri],
    [[scribeAzhar,'يسمي وصف الحاشية علي بن بكري في ١١٧٦ هـ'],[scribeCambridge,'يعيد وصف قيد آخر الجلد الثاني الاسم نفسه في ١١٨٣ هـ'],[scribeBrowne,'يعيّن رقم حفظ هذا الجلد وموضع القيد نفسه الذي وصفه المنجّد'],[scribeQuran,'تتكرر صيغة اسم الأب في فهرس مصحف ١١٩١ هـ']],
    'تتطابق صيغة علي بن بكري الحلاق الدمشقي في أوصاف ثلاث نسخ مختلفة ومتقاربة زمنيًا.'),
  review('hallaq-scribe-hajj-bakri-poetry','مطابقة علي بن الحاج بكري في مخطوط الظاهرية بعلي الحلاق','مطابقة هوية','limited',[aliBakri],
    [[scribePoetryColophon,'تسمّي صورة خاتمة المنتقى الناسخ علي بن الحاج بكري سنة ١١٦٠ هـ'],[scribeAzhar,'وصف حاشية ١١٧٦ هـ يسمي علي بن بكري الحلاق الدمشقي'],[scribeBrowne,'يحيل إلى الرقم Add. 2927 للمقارنة بخاتمة أخرى تسمّي علي بن بكري سنة ١١٨٣ هـ']],
    'يتوافق الاسم واسم الأب وصنعة النسخ في القرن نفسه، وتخلو صيغة الاسم في خاتمة المنتقى من لقب الحلاق. المطابقة قرينة محدودة. لقب الحاج ثابت في صورة هذا القيد لوالد ناسخ المنتقى.',
    'صورة خاتمة نسخة الأزهر أو خاتمة الجلد الثاني في كامبريدج لمقارنة رسم الاسم والخط، أو شاهد مستقل يجمع صيغتي الاسم.'),
  review('hallaq-scribe-darwish-bakri','درويش في سلسلة بكري الحلاق وابنه علي','أبوّة','medium',[aliBakri],
    [[scribeQuran,'تظهر الصيغة المطوّلة بعد لقب الحلاق في صورة الفهرس'],[scribeKhaymi,'يورد فهرس المصحف نفسه الصيغة المختصرة']],
    'تدعم عبارة علي بن بكري الحلاق بن درويش قراءة درويش أبًا لبكري وجدًّا لعلي. وردت زيادة درويش في وصف مطبوع واحد للمصحف.',
    'صورة خاتمة المصحف رقم ٢٧٢ أو وثيقة مستقلة تسمّي درويش في سلسلة الناسخ.'),
  review('hallaq-scribe-qasimi-budayri-connection','صلة بيت علي الناسخ بالقاسميين أو بابن بدير','تعيين فرع','open',[hub,aliBakri,qasim,budayri],
    [[scribeQuran,'صيغة اسم الناسخ وأبيه ودرويش'],[qasimAlam,'سلسلة قاسم بن صالح بن إسماعيل الحلاق'],[budayriApprenticeship,'تعيين أحمد بن بدير واسم أستاذه في الحلاقة']],
    'تحفظ الشواهد أسماء متمايزة في بيوت أو سياقات متفرقة من تاريخ دمشق. تبقى القرابة والمصاهرة بينها قيد التحقق.',
    'قيد تركة أو زواج أو إجازة عائلية يعيّن طرفي الصلة أو يصل أحد البيوت بالآخر عبر جيل معلوم.'),
  review('hallaq-darayya-umar-habib','عمر الحلاق وابنه حبيب في داريا','أبوّة','medium',[habib],
    [[habibBiography,'تسمي الترجمة عمر أبًا لحبيب وتذكر مولده في دار والده'],[habibSupplement,'ينقل الاسم المختصر عن الترجمة']],
    'نسبت الطبعة الترجمة إلى تلميذ حبيب، ويوافق مختصرها على اسم الأب. يعتمد المختصر على الترجمة المطبوعة.',
    'قيد عائلي أو وثيقة من داريا تسمّي عمر وحبيبًا معًا.'),
  review('hallaq-darayya-yusuf-umar','يوسف الحلاق وابنه عمر في داريا','أبوّة','medium',[habib],
    [[habibBiography,'صيغة النسب تورد عمر بن يوسف']],
    'تعيّن الترجمة يوسف أبًا لعمر وجدًّا لحبيب في سلسلة مكتوبة من أربعة أجيال.',
    'قيد مستقل يسمّي عمر ووالده يوسف.'),
  review('hallaq-darayya-muhammad-yusuf','محمد الحلاق وابنه يوسف في سلسلة حبيب','أبوّة','medium',[habib],
    [[habibBiography,'صيغة النسب تورد يوسف بن محمد']],
    'تعيّن الترجمة محمدًا أبًا ليوسف. ويظل موطن محمد وتاريخ حياته قيد التحقق.',
    'قيد يسمّي محمدًا ويوسف ويعيّن مكان الأسرة في ذلك الجيل.'),
  review('hallaq-darayya-qasimi-tawfiq-connection','صلة بيت الحلاق في داريا بالقاسميين أو ببيت توفيق الحلاق','تعيين فرع','open',[hub,habib,qasim,tawfiq],
    [[habibBiography,'تسلسل بيت حبيب وولادته في داريا'],[asbatBranches,'فروع بيت قاسم الحلاق في شهادة حفيده'],[tawfiqCv,'ذكر دير عطية في سيرة توفيق']],
    'تتعيّن ثلاثة بيوت بمصادرها. يبقى احتمال القرابة أو المصاهرة بينها قيد التحقق.',
    'وثيقة أو شهادة مسماة تصل فردين محددين عبر جيل معلوم أو عقد مصاهرة.'),
  review('hallaq-ishaq-yahya-elder','إسحاق الحلاق وابنه يحيى جدّ الصائغ','أبوّة','high',[khidr],
    [[khidrLease,'يسمي المستأجر خضر بن يحيى بن إسحاق الحلاق'],[yahyaAgency,'تتكرر سلسلة الاسم في وكالة بمحكمة البزورية الكبرى']],
    'يتفق عقد الإجارة والوكالة على تسمية إسحاق أبا يحيى وجدّ خضر.'),
  review('hallaq-yahya-khidr','يحيى بن إسحاق الحلاق وابنه خضر','أبوّة','high',[khidr],
    [[khidrLease,'يسمي خضرًا ابن يحيى بن إسحاق'],[yahyaAgency,'يكرر اسم أبي خضر في وكالة سنة ١٩٠٢'],[ishaqCourt,'يسمي يحيى والد خضر في سلسلة اسم الصائغ']],
    'تلتقي صيغة الاسم في ثلاثة قيود على أن يحيى والد خضر، وتعيّن معاملتان اسم أبيه إسحاق.'),
  review('hallaq-khidr-ishaq-goldsmith','خضر الحلاق وابنه إسحاق الصائغ','أبوّة','high',[khidr],
    [[ishaqCourt,'يسمي إسحاق بن خضر بن يحيى ويذكر الصياغة'],[khidrLease,'يوافق قيد من السنة نفسها على اسم خضر وأبيه يحيى في دمشق']],
    'يصرح قيد الوكالة بأبوّة خضر لإسحاق الصائغ، ويدعم تطابق اسم خضر وأبيه والمدينة تعيينه في عقد الإيجار.'),
  review('hallaq-khidr-yahya-younger','خضر الحلاق وابنه يحيى','أبوّة','high',[khidr],
    [[yahyaAgency,'ينص القيد على مبلغ مرصود لولده يحيى ويسمي في صدره أبا خضر باسم يحيى أيضًا']],
    'يميّز القيد بين يحيى والد خضر ويحيى ابنه، ويعيّن الابن طرفًا مستفيدًا في الوكالة.'),
  review('hallaq-yahya-kashk-identity','هل يحيى بن إسحاق الكشك هو والد خضر الحلاق؟','مطابقة هوية','limited',[khidr,yahyaKashk],
    [[kashkSale,'تسمّي صورة القيد المنشور يحيى بن إسحاق الكشك وتصفه بالحلاق في محلة اليهود سنة ١٨٣١'],[khidrLease,'يذكر القيد اسم يحيى وإسحاق في سلسلة خضر الحلاق في المحلة نفسها سنة ١٨٩٣'],[yahyaAgency,'تكرر الوكالة السلسلة وتسمّي يحيى الأصغر ابنًا لخضر']],
    'توافق الاسمين وموضع المعاملتين يجعل المطابقة جديرة بالبحث. تتفرد معاملة ١٨٣١ بلفظ الكشك، وتتباعد المعاملتان ٦٢ سنة.',
    'حجة تركة أو وكالة أو وقف تسمّي صلة خضر بيحيى الكشك، أو وثيقة تُثبت استعمال الاسمين للشخص نفسه.'),
  review('hallaq-khidr-older-name-appearances','صلة بيت خضر بالحلاق في قيود الحوش وغسّالي القماش وقسمة الدار','تعيين فرع','open',[hub,khidr],
    [[hasanCourtyard,'يذكر حسن الحلاق في تحديد جار للعقار'],[sulaymanCloth,'يسمي سليمان بن روفائيل الحلاق في اتفاق ١٨٢٢'],[abdAlQadirExpert,'يسمي عبد القادر بن محمد بن حسين الحلاق في قسمة ١٩٠٨'],[khidrLease,'يسمي خضر بسلسلة تبدأ بيحيى وإسحاق']],
    'تثبت المعاملات ظهور هذه الأسماء في دمشق وتعرّف أصحابها بأدوار مختلفة. وتبقى المطابقة بينها وبين بيت خضر مفتوحة.',
    'تركة أو حجة وقف أو زواج تذكر صلة صريحة وتسمّي الأطراف بأسماء آبائهم.'),
  review('hallaq-tawfiq-orwa','توفيق الحلاق وابنه عروة','أبوّة','medium',[tawfiq],
    [[orwaPress,'يسمي التقرير المخرج عروة ابنًا لتوفيق'],[tawfiqPublisher,'يذكر الناشر أن لتوفيق ابنًا']],
    'تستند تسمية عروة إلى خبر صحفي صريح، وتؤيد بطاقة الناشر وجود ابن لتوفيق.',
    'شهادة مباشرة من أحد الطرفين أو سجل مستقل يذكر الاسمين وعلاقتهما.'),
  review('hallaq-tawfiq-maryam-grandmother','مريام مندس جدّة توفيق الحلاق لأبيه','قرابة عائلية','medium',[tawfiq],
    [[tawfiqChile,'ينقل الكاتب كلام توفيق عن ولادة والده من أم تشيلية يسمّيها مريام مندس']],
    'حديث الحفيد شاهد مباشر على الرواية العائلية. تبقى الصيغة الإسبانية للاسم وبيانات ولادة الوالد بحاجة إلى توثيق مستقل.',
    'قيد ولادة أو زواج في تشيلي يجمع اسم الجدّة واسم أحد طرفي الصلة.'),
  review('hallaq-tawfiq-qasimi-deir-atiyah','صلة بيت توفيق الحلاق ببيت الحلاق القاسمي في دير عطية','تعيين فرع','open',[hub,tawfiq,qasim],
    [[tawfiqInterview,'يسمّي توفيق دير عطية في ذكريات طفولته وباب توما في دمشق'],[tawfiqChile,'يذكر توفيق ولادة والده في تشيلي وجدّته مريام مندس'],[tawfiqCv,'تحدد سيرته دير عطية مسقطًا لرأسه'],[qasimScan,'يروي الصوّاف وصول أسلاف بيت القاسمي إلى دير عطية'],[ghurarFamily,'يذكر الخطيب بيت بكر في دير عطية في ترجمة أحمد القاسمي']],
    'تثبت الشهادات حضور البلدة في روايتي البيتين، ويبقى رابط النسب بينهما قيد التحقق.',
    'أسماء جيل والد توفيق وجدّه في دير عطية، وقيد عائلي أو مدني يربطهما بسلسلة نسب بيت قاسم الحلاق.'),
  review('hallaq-daqqaqin-four-generations','أجيال بيت محمد الحلاق في الدقّاقين','قرابة عائلية','medium',[hub,merchants],
    [[merchantsInterview,'محمد يعدّ نفسه من الجيل الرابع وينسب فتح الدكان إلى والد جدّه'],[merchantsPrint,'النسخة الورقية تجمع شهادة المتحدث وما نقلته الصحفية عن الأب والجد']],
    'تعتمد سلسلة الأجيال الأربعة على شهادة أحد أفراد البيت. وتخص المقدمة سنة ١٩٤٠ بالأب والجد، فيما يرجع المتحدث بداية التجارة إلى جيل أسبق.',
    'أسماء الأب والجد وأبي الجد في سجل تجاري أو وثيقة أسرية تحدد الجيل وتاريخ عمله.'),
  review('hallaq-abd-al-qadir-muhammad-akram','عبد القادر الحلاق ومحمد أكرم','أبوّة','medium',[industry,akram],
    [[industryAkram,'المدخل المهني يصرّح بأن محمد أكرم بن عبد القادر ويربطه بالشركة المتحدة'],[industryDirectory,'اسم المنشأة يربط عبد القادر بأولاده في بيت سحم'],[industryChamber,'خبر الغرفة يعيّن محمد أكرم بصفته المهنية'],[lexterAssignment,'نشرة العلامات تعيّن مؤسسته باسمه الكامل']],
    'يصرّح الدليل المهني باسم الأب، وتسانده تسمية المنشأة وتعيين الابن في خبر الغرفة.',
    'قيد تأسيس يعيّن أسماء الشركاء كاملة أو وثيقة عائلية تصرّح بالصلة.'),
  review('hallaq-abd-al-qadir-khalid','عبد القادر الحلاق وخالد','أبوّة','limited',[industry],
    [[industryKhalid,'صيغة خالد عبد القادر الحلاق مع تسمية المنشأة التي شارك في تأسيسها'],[industryMedical,'دليل الشركة المتحدة باسم عبد القادر الحلاق وأولاده']],
    'تشير صيغة الاسم واسم المنشأة إلى صلة الأبوة. يبقى الربط مستندًا إلى جمع الصيغ المنشورة.',
    'سجل يسمّي خالدًا ابنًا لعبد القادر صاحب المنشأة.'),
  review('hallaq-abd-al-qadir-mahmoud','عبد القادر الحلاق ومحمود','أبوّة','limited',[industry],
    [[industryMahmoud,'صيغة محمود عبد القادر الحلاق مع تأسيس الشركة المتحدة للصابون والمنظفات'],[industryMedical,'دليل الشركة المتحدة باسم عبد القادر الحلاق وأولاده']],
    'تشير صيغة الاسم واسم المنشأة إلى صلة الأبوة. يبقى الربط مستندًا إلى جمع الصيغ المنشورة.',
    'سجل يسمّي محمودًا ابنًا لعبد القادر صاحب المنشأة.'),
  review('hallaq-daqqaqin-bayt-sahm-connection','صلة تجّار الدقّاقين ببيت عبد القادر الحلاق في بيت سحم','تعيين فرع','open',[hub,merchants,industry,akram],
    [[merchantsPrint,'رواية بيت محمد الحلاق عن معمل النجاح وتجارة الغذاء في الدقّاقين'],[akramInterview,'محمد أكرم يذكر عمله في تجارة الغذاء في البزورية'],[industryDirectory,'دليل منشأة عبد القادر الحلاق وأولاده في بيت سحم'],[lexterAssignment,'قيد مؤسسة محمد أكرم في نشرة العلامات']],
    'تُثبت الشهادتان نشاطًا غذائيًا في الدقّاقين والبزورية. وتعين المصادر أسماء صابون النجاح والشركة المتحدة والمشكاة في سياقاتها. تظل درجة القرابة وربط معمل النجاح بالأشخاص المسمّين قيد البحث.',
    'قيد يذكر اسم والد محمد صاحب مقابلة ٢٠٢٠ أو سجل تأسيس يسمي أصحاب معمل صابون النجاح.'),

  review('hallaq-mustafa-ali','علي الحلاق وابنه مصطفى','أبوّة','high',[mustafa,aliMustafa],
    [[mustafaTabaqat,'معاصر مصطفى يسمّي أباه عليًا ويصف عمله وحال ابنه عند وفاته'],[mustafaLetter,'حاشية تحقيق الرسالة تضبط اسم الأب وتحيل إلى القاسمي']],
    'يسمّي جمال الدين القاسمي مصطفى بن علي ويصرّح في متن الترجمة بأخبار أبيه. وتورد حاشية رسالة الآلوسي الاسم نفسه اعتمادًا على ترجمة القاسمي.'),
  review('hallaq-ali-qasim-grandfather','قاسم الحلاق جدّ مصطفى وابنه علي','أبوّة','medium',[mustafa,aliMustafa],
    [[mustafaTabaqat,'اسم الجد في عنوان الترجمة، وصلة الجد والأب في متنها']],
    'يسمي المصدر المعاصر مصطفى بن علي بن قاسم، ويصف انتقال الحرفة من الجد إلى الأب. ويبقى الاسم الكامل لقاسم جدّ مصطفى غير معيّن.','قيد حمّام أو وثيقة تركة تسمّي عليًا وقاسمًا باسمَيهما الكاملين.'),
  review('hallaq-mustafa-jamal-cousin','قرابة مصطفى الحلاق وجمال الدين القاسمي','قرابة عائلية','open',[hub,mustafa,aliMustafa,jamal,qasimChildren],
    [[mustafaCousinReport,'المقال يصف مصطفى بابن عم القاسمي'],[mustafaMeeting,'مذكرات جمال الدين تعيّن حضورهما في المجلس'],[mustafaTabaqat,'اسم أبي مصطفى علي واسم جدّه قاسم'],[ajmiQasimChildren,'قائمة أبناء قاسم بن صالح لا تذكر عليًا']],
    'تثبت المذكرات اللقاء والصحبة. وتبقى صيغة ابن العم الواردة في المقال غير محسومة، لأن أبا مصطفى لا يرد بين أبناء قاسم بن صالح في القائمة المقروءة.',
    'شاهد عائلي معاصر أو سجل يسمّي أبا علي كاملًا ويبيّن صلته بمحمد سعيد والقاسميين.'),
  review('hallaq-moubayed-surname','رواية تسمية بيت المبيض من الحلاق','تعيين فرع','limited',[hub,moubayed],
    [[moubayedAccount,'رواية سامي مبيّض عن تغيّر اللقب إثر تغيّر المهنة'],[moubayedAdvertisement,'ظهور لقب مبيّض في الإعلان التجاري المؤرخ في ١٩٣٧'],[moubayedTinning,'تعدد بيوت لقب مبيّض في وصف الحرفة بدمشق']],
    'يروي سامي مبيض أن تبييض الأواني أعطى فرعًا من الحلاق اسم المبيض. تحدد الرواية المهنة وسبب التسمية بحسب صاحبها، ويبقى الفرع الأصلي والأشخاص المعنيون غير معيّنين.',
    'قيد تجاري أو سجل أسرة يسمّي الشخص باللقبين ويحدد الجيل والفرع.'),
  review('hallaq-moubayed-arabi-marwan','عربي مبيّض وابنه مروان','أبوّة','high',[moubayed],
    [[moubayedFather,'سامي يعيّن والده ويصف انتقال صالة المفروشات إليه من جدّه'],[moubayedMarwanBiography,'الترجمة تصرّح باسم الأب'],[moubayedAdvertisement,'إعلان يعيّن عربي مبيّض في سوق الخجا وتذكر بطاقته انتقال العمل إلى نجله مروان']],
    'يتفق تصريح الحفيد وترجمة مروان على صلته بأبيه عربي وانتقال العمل التجاري إليه في ١٩٥٦.'),
  review('hallaq-moubayed-arabi-adib','عربي مبيّض وأبوه محمد أديب في بطاقة الأرشيف','أبوّة','medium',[moubayed],
    [[moubayedAdvertisement,'بطاقة الإعلان تسمّي محمد أديب أبًا لعربي'],[moubayedMarwanBiography,'رواية مختصرة عن أجيال العمل في المفروشات']],
    'تعيّن بطاقة الأرشيف محمد أديب أبًا لعربي. ويخص الاسم تعليق البطاقة على الإعلان. تختلف رواية البطاقة والترجمة في تعيين موضع محيي الدين من سلسلة الأجيال.',
    'إعلان مبكر أو قيد سجل تجاري أو أسري يذكر عربيًا وأباه محمد أديب وأبويهما.'),
  review('hallaq-moubayed-marwan-rabbat','مروان مبيّض وآل الربّاط من جهة الأم','قرابة من جهة الأم','medium',[moubayed],
    [[moubayedMarwanBiography,'الترجمة تنسب أم مروان إلى بيت الربّاط']],
    'تصرّح ترجمة مروان بانتساب والدته إلى آل الربّاط. يبقى اسمها الشخصي وفرعها قيد التحقق.',
    'وثيقة عائلية تسمّي الأم وأباها وتعيّن صلتها ببيت الربّاط.'),
  review('hallaq-qasim-aisha','قاسم الحلاق وعائشة بنت فاطمة الدسوقية','زواج','high',[qasim,aisha],
    [[asbatAisha,'حفيد الزوجين يسمّيهما ويؤرّخ الزواج'],[asbatSaid,'تتمة اسم عائشة وصلتها بابنها']],
    'يسمي جمال الدين جدته عائشة بنت فاطمة ويؤرخ زواجها من قاسم بسنة ١٢٥٨ هـ. وتتم الصفحة التالية اسم جدّها محمد الدسوقي.'),
  review('hallaq-aisha-fatima','عائشة الدسوقية وأمها فاطمة','أمومة','high',[aisha,fatimaDasuqi],
    [[asbatAisha,'تصريح الحفيد باسم أم جدته'],[asbatAttestation,'ذكر السلسلة في نسخة إثبات النسب المنشورة']],
    'تعطي شهادة جمال الدين عائشة بنت فاطمة، وتوافقها صيغة الإثبات المطبوع في نهاية الكتاب.'),
  review('hallaq-fatima-muhammad-dasuqi','فاطمة وأبوها محمد الدسوقي','أبوّة','high',[fatimaDasuqi,muhammadDasuqi,aisha,jamal],
    [[asbatAisha,'بداية تسمية سلسلة أم عائشة'],[asbatSaid,'تتمة اسم والد فاطمة في أول الصفحة التالية'],[asbatAttestation,'السلسلة المنشورة في وثيقة الإثبات']],
    'يسمّي المؤلف فاطمة بنت محمد الدسوقي، ويعيّن بهذا الاسم جدّ عائشة من جهة أمها. تكرر الصيغة نسخة الإثبات التي أوردها في كتابه.'),
  review('hallaq-hasan-fatima-dasuqi','حسن بن أحمد جبينة وأمّه فاطمة الدسوقية','أمومة','high',[hasan,fatimaDasuqi],
    [[asbatSaid,'تسمية حسن ابنًا لفاطمة بنت محمد الدسوقي في ترجمته'],[asbatHasan,'تعيين عائشة شقيقة حسن في تتمة الترجمة'],[jubaynaIjaza,'حسن يصف نفسه بسبط محمد الدسوقي في خاتمة إجازته']],
    'يصرّح جمال الدين بأن حسنًا سبط محمد الدسوقي وابن ابنته فاطمة، ويصفه بخال والده محمد سعيد. ويؤيد توقيع حسن صلة الجد من جهة الأم.'),
  review('hallaq-hasan-ahmad-jubayna','حسن جبينة وأبوه أحمد آغا','أبوّة','high',[hasan,ahmadJubayna],
    [[jubaynaSelfName,'تسمية حسن أباه في مطلع رسالته'],[jubaynaIjazaImage,'صورة خاتمة الرسالة وفيها توقيع الإجازة'],[jubaynaIjaza,'قراءة اسم الأب في آخر ص ٥٠'],[jubaynaBitar,'ترجمة البيطار تعيّن الأب أحمد آغا']],
    'يسمّي حسن أباه أحمد جبينة في نصّين كتبهما بنفسه، ويوافقه عبد الرزاق البيطار في ترجمته.'),
  review('hallaq-ahmad-abd-al-qadir-jubayna','أحمد جبينة وأبوه عبد القادر آغا','أبوّة','high',[ahmadJubayna,hasan],
    [[jubaynaSelfName,'حسن يذكر أباه أحمد وجدّه عبد القادر في مطلع الرسالة'],[jubaynaMigration,'نقل القاسمي يصف أحمد بابن عبد القادر آغا'],[jubaynaBitar,'البيطار يسوق الأسماء إلى عبد القادر']],
    'يورد حسن الاسمين في نسبه المباشر، ويصرّح القاسمي بأن أحمد آغا ابن عبد القادر القادم من حلب. ويوافق البيطار ترتيب الأسماء.'),
  review('hallaq-ahmad-jubayna-fatima-dasuqi-marriage','أحمد جبينة وفاطمة بنت محمد الدسوقي','زواج','medium',[ahmadJubayna,fatimaDasuqi,hasan,aisha],
    [[jubaynaMigration,'نقل تعطير المشام يذكر مصاهرة أحمد لبنت محمد الدسوقي'],[asbatSaid,'تسمية فاطمة بنت محمد أمًّا لحسن'],[asbatAisha,'تسمية فاطمة أمًّا لعائشة'],[jubaynaIjaza,'توقيع حسن يذكر أباه أحمد وجدّه لأمه محمد الدسوقي']],
    'تتفق رواية المصاهرة مع تسمية القاسمي فاطمة أمًّا لحسن وعائشة، ومع تعيين حسن لأبيه وجدّه لأمّه. وتحتاج صيغة العقد وتاريخه إلى قيد معاصر.',
    'عقد زواج أو قيد محكمة يسمّي الزوجين ويؤرخ العقد.'),
  review('hallaq-salih-muhammad-dasuqi','صالح الدسوقي وأبوه محمد بن محمد بن يحيى','أبوّة','high',[salihDasuqi,muhammadDasuqi],
    [[asbatSalih,'اسم صالح وأبيه وجدّه مع إحالة صريحة إلى ترجمة الأب'],[asbatDasuqiChain,'تعاقب الأسماء في سند الرواية'],[dahlawiSalih,'الصيغة نفسها في رأس الترجمة ٦٦٨']],
    'تتفق ترجمتا القاسمي والدهلوي في أسماء صالح وأبيه وجدّه. وتصف ترجمة القاسمي دراسته على أبيه في جامع حسان.'),
  review('hallaq-muhammad-dasuqi-two-generations','محمد الدسوقي المتوفى سنة ١٢٤١ هـ وأبوه محمد بن يحيى','أبوّة','high',[muhammadDasuqi,salihDasuqi],
    [[asbatMuhammad,'عنوان الترجمة يبدأ بمحمد بن محمد'],[asbatMuhammadMemoir,'رواية الابن عن القراءة على أبيه المسمّى محمد بن يحيى'],[asbatDasuqiChain,'تسمية محمدين متعاقبين قبل يحيى'],[dahlawiMuhammad,'ترجمة محمد بن محمد بن يحيى وذكر موضع وفاته']],
    'يميّز النقل من مجموعة محمد وسند الرواية بين جيلين متتابعين من بيت واحد، ويؤيد الدهلوي صيغة الاسم الثلاثي للابن.'),
  review('hallaq-fatima-salih-dasuqi-siblings','فاطمة وصالح ابنا محمد الدسوقي','أخوّة من جهة الأب','medium',[fatimaDasuqi,salihDasuqi,muhammadDasuqi,aisha],
    [[asbatSalih,'جمال الدين يصف صالحًا بخال جدته لأبيه ويسمّي أباه'],[asbatAisha,'تعيين عائشة حفيدة محمد الدسوقي'],[asbatSaid,'تعيين فاطمة بنت محمد أم عائشة'],[jamalKattaniIjaza,'جمال الدين يكرر في إجازة مؤرخة أن صالحًا خال جدّته وأن أباه محمد جدّها']],
    'النص العائلي يصرّح بخؤولة صالح لعائشة ويعيّن محمدًا أبًا لصالح وفاطمة في موضعين. اتجاه القرابة واضح في القراءة العائلية، ودرجة الأخوّة من جهة الأم مفتوحة.',
    'قيد وقف أو تركة يجمع فاطمة وصالحًا باسميهما ويعيّن أمّ كلّ منهما.'),
  review('hallaq-tallo-dasuqi-affinity','رواية مصاهرة أرسلان التلّو لبيت الدسوقي','مصاهرة','open',[aisha,qasim,fatimaDasuqi,salihDasuqi],
    [[talloScan,'الصوّاف يروي المصاهرة ويجعل الزوجتين حفيدتي صالح'],[asbatAisha,'شهادة جمال الدين تسمي عائشة حفيدة محمد الدسوقي'],[asbatSaid,'تعيّن فاطمة بنت محمد أمًّا لعائشة'],[asbatSalih,'صالح خال عائشة في ترجمة القاسمي']],
    'تضبط شهادة الحفيد طرف المصاهرة في بيت قاسم الحلاق. ويبقى اسم زوجة أرسلان التلّو وطريق قرابتها بآل الدسوقي بحاجة إلى شاهد يسمّيها.',
    'عقد زواج أو قيد تركة أو ترجمة مبكرة من بيت التلّو أو الدسوقي تسمي زوجة أرسلان ووالديها.'),
  review('hallaq-said-muhammad-kuhayla','محمد سعيد القاسمي وخاله حسن بن أحمد جبينة الدسوقي','خؤولة','high',[hasan,aisha,said],
    [[asbatSaid,'الاسم المطبوع حسن الدسوقي، والتصريح بأنه خال والد المؤلف'],[asbatHasan,'يصف حسنًا بالشقيق لجدّته عائشة'],[hasanTabaqat,'التصريح باسم حسن وبخؤولته لمحمد سعيد في الطبقات'],[jamalAutobiography,'تسمّي مقدمة محاسن التأويل حسن جبينة خالًا لمحمد سعيد']],
    'تتفق صورة شرف الأسباط والرواية في محاسن التأويل على حسن بن أحمد بن عبد القادر جبينة الدسوقي خالًا لمحمد سعيد. وفاطمة بنت محمد الدسوقي أمّ حسن وعائشة.'),
  review('hallaq-hasan-aisha-jubayna','حسن جبينة وشقيقته عائشة زوجة قاسم الحلاق','أخوّة','high',[hasan,aisha,qasim],
    [[asbatHasan,'الحفيد يصف عائشة صراحة بشقيقة حسن'],[asbatSaid,'فاطمة أم حسن ومحمد سعيد ابن أخت حسن'],[jamalAutobiography,'يعيّن الأب أحمد جبينة في الاسمين']],
    'يذكر جمال الدين أن حسن جبينة زوّج شقيقته عائشة للشيخ قاسم الحلاق. وتذكر الصفحات السابقة سنة الزواج واسم أمها فاطمة.'),
  review('hallaq-aisha-ahmad-jubayna','عائشة زوجة قاسم الحلاق وأبوها أحمد جبينة','أبوّة','medium',[ahmadJubayna,hasan,aisha],
    [[jamalAutobiography,'التصريح باسم أبي عائشة في مقدمة محاسن التأويل'],[asbatHasan,'عائشة شقيقة حسن بحسب الحفيد'],[asbatSaid,'تسمية أب الشقيق أحمد بن عبد القادر جبينة'],[jubaynaSelfName,'حسن يسمّي أباه في رسالته']],
    'تسمي المقدمة عائشة بنت أحمد جبينة. ويصفها شرف الأسباط بشقيقة حسن بن أحمد. تسمّي وثيقة النقابة فاطمة أمًّا لعائشة في سياق السلسلة التي يسوقها المؤلف.',
    'قيد أقدم يسمّي عائشة وأباها وأمها معًا.'),
  review('hallaq-qasim-other-wives','زوجات قاسم الحلاق الأخريات وفروع الذرية','زواج','medium',[saidiyya,qasim],
    [[asbatBranches,'حاشية الحفيد عن عدد الزوجات وتوزّع الذرية'],[asbatSaid,'عائشة لم تعقب من قاسم غير محمد سعيد'],[ajmiQasimChildren,'أسماء الأبناء الأربعة والبنات الثلاث في كتاب العجمي']],
    'يروي جمال الدين أن قاسمًا تزوّج أربع نساء، وأن ثلاثًا منهن أعقبن، ومنهن عائشة. ويعيّن العجمي أسماء أولاده السبعة في قائمة، ويبقى تعيين ثلاث زوجات وتوزيع ستة أولاد على أمهاتهم قيد البحث.',
    'عقود أو قيود تركة تسمّي الزوجات والأولاد في جهة الأم.'),
  review('hallaq-qasim-salih','قاسم الحلاق وأبوه صالح','أبوّة','high',[qasim],
    [[qasimKuzbariIjaza,'الكزبري يسمّي قاسمًا ابن الشيخ صالح ويصف الأب بالمرحوم'],[qasimKuzbariDate,'تؤرّخ الخاتمة الإجازة في ١٢ شوال ١٢٥٢ هـ'],[qasimBajuriIjaza,'إجازة ثانية من شيخ الأزهر تسمّي الأب صالحًا'],[qasimMuballatIjaza,'مصطفى المبلّط يذكر الأب في إجازته'],[qasimSonBiography,'محمد سعيد يذكر صالحًا في ترجمة أبيه']],
    'تتفق نصوص إجازات معاصرة لقاسم على تعيين أبيه صالحًا. وتبيّن إجازة الكزبري أن صالحًا كان قد توفي بحلول ١٢ شوال ١٢٥٢ هـ. تبقى سنة وفاته الدقيقة بحاجة إلى قيد.'),
  review('hallaq-salih-ismail','صالح والد قاسم الحلاق وأبوه إسماعيل','أبوّة','medium',[qasim,saidiyya,qasimiAncestors],
    [[qasimSonBiography,'يسمّي محمد سعيد إسماعيل في ترجمة أبيه'],[zafirAncestry,'ترجمة جمال الدين لنفسه تنقل سلسلة الأسماء'],[bitarSaid,'البيطار يورد السلسلة في ترجمة محمد سعيد']],
    'تضع التراجم صالحًا ابنًا لإسماعيل في عمود نسب قاسم. ترد الصلة ضمن سلسلة التعريف بقاسم وذريته.',
    'قيد يؤرخ جيل صالح وأبيه إسماعيل ويسميهما معًا.'),
  review('hallaq-ismail-abu-bakr','إسماعيل جدّ قاسم الحلاق وأبوه أبو بكر','أبوّة','medium',[qasim,saidiyya,qasimiAncestors],
    [[qasimSonBiography,'محمد سعيد يصرّح باسم إسماعيل بن أبي بكر'],[zafirAncestry,'النص الذي ساقه جمال الدين في ترجمته لنفسه'],[bitarSaid,'اسم أبي بكر في ترجمة سعيد بن قاسم'],[qasimShattiBirth,'الشطي ينقل سلسلة الاسم عن تعطير المشام']],
    'يذكر جمال الدين في ترجمته لنفسه إسماعيل بن أبي بكر في سلسلة آبائه، ويوافقه البيطار في ترجمة محمد سعيد. وينقل الشطي الصيغة نفسها عن جمال الدين.',
    'وثيقة للجيل الأقدم تعيّن إسماعيل وأباه أبا بكر.'),
  review('hallaq-said-qasim','محمد سعيد القاسمي وأبوه قاسم الحلاق','أبوّة','high',[said,qasim],
    [[jubaynaIjaza,'حسن جبينة يذكر محمد سعيد ابنًا لشيخه قاسم الشهير بالحلاق سنة ١٣٠٠ هـ'],[asbatSaid,'تصريح الابن جمال الدين باسم جدّه وأبيه'],[ajmiBaytQasid,'ترجمة الابن تسوق الاسم إلى أبي بكر'],[jamalKattaniIjaza,'الإجازة المؤرخة سنة ١٣٢٢ هـ تعيّن محمد سعيد ابنًا لقاسم بن صالح الحلاق'],[kattaniWitness,'المعاصر عبد الحي الكتاني يكرر حلقة الأب والابن'],[saidAlam,'سلسلة الاسم في الأعلام']],
    'يذكر حسن جبينة اسم شيخِه قاسم الحلاق أبًا لمحمد سعيد في إجازة ١٣٠٠ هـ. ويوافقه جمال الدين في شهاداته وعبد الحي الكتاني في ترجمته.'),
  review('hallaq-said-muhammad-qasim-paternal-brothers','محمد سعيد ومحمد ابنا قاسم الحلاق','أخوّة لأب','high',[said,qasimChildren],
    [['hallaqBaytQasidHassan201','ينص جمال الدين على أن محمد القاسمي أخو والده لأبيه وعمّه'],['hallaqBaytQasidSinaniyya200','سياق انتقال خطابة جامع حسان'],[ajmiMuhammad,'ترجمة محمد بن قاسم وتولّيه الخطابة في حسان']],
    'يصرّح جمال الدين بالأخوّة من جهة قاسم عند ذكر تسليم والده محمد سعيد خطابة جامع حسان إلى عمّه محمد بن قاسم.',
    'شاهد يعيّن والدة محمد بن قاسم.'),
  review('hallaq-said-aisha','محمد سعيد القاسمي وأمه عائشة','أمومة','high',[said,aisha],
    [[asbatSaid,'قول جمال الدين في نسب أبيه إلى عائشة'],[asbatAttestation,'تسمية عائشة في النسخة التي أثبتها الكتاب']],
    'يعيّن كلام جمال الدين والده محمد سعيد ابنًا لقاسم وعائشة بالاسم.'),
  review('hallaq-jamal-said','جمال الدين القاسمي وأبوه محمد سعيد','أبوّة','high',[jamal,said],
    [[jubaynaIjaza,'حسن جبينة يسمّي محمد جمال ابن محمد سعيد في إجازة ١٣٠٠ هـ'],[asbatSaid,'تصريح جمال الدين باسم والده'],[jamalKattaniIjaza,'يصرح المؤلف في إجازة الكتاني بأن والده محمد سعيد أبو الخير'],[kattaniWitness,'يسمّي مؤلف فهرس الفهارس الأب بعد لقائه جمال الدين في دمشق'],[kattaniIjazaCatalog,'وصف النسخة الخطية للإجازة يورد الاسم العائلي حتى الجد'],[dictionary,'اسما الأب والابن في بيانات القاموس'],[saidAlam,'الزركلي يذكر جمال الدين ابنًا لمحمد سعيد']],
    'يسمّي حسن جبينة محمد سعيد أبًا لجمال الدين في إجازة ١٣٠٠ هـ. ويصرّح جمال الدين باسم أبيه في شرف الأسباط وإجازته المؤرخة، ويوافقه عبد الحي الكتاني الذي عرفه في دمشق.'),
  review('hallaq-zafir-jamal','ظافر القاسمي وأبوه جمال الدين','أبوّة','high',[zafir,jamal],
    [[ajmiZafir,'نقل تقييد جمال الدين لمولد ابنه محمد ظافر'],[zafirBio,'ضبط الأب والجد في الموسوعة العربية'],[zafirEntry,'تسمية الأب وذكر كتاب ظافر في سيرته']],
    'تتفق ترجمتا ظافر على أنه ابن جمال الدين، وتذكران عمله على حفظ سيرة والده ونتاج عائلته.'),
  review('hallaq-arslan-tallo-dasuqi','أرسلان التلو وبيت الدسوقي المرتبط بقاسم','مصاهرة','limited',[aisha,qasim],
    [[talloScan,'رواية الصوّاف عن مصاهرة أرسلان وقاسم'],[asbatAisha,'تعيين الحفيد لجدته وبيان صلتها بمحمد الدسوقي']],
    'يذكر الصوّاف أرسلان وقاسمًا صهرين في بيت الدسوقي. يذكر الحفيد عائشة بالاسم من طريق فاطمة بنت محمد، وتبقى زوجة أرسلان ووجه صلتها بالبيت مفتوحين.',
    'عقد أو ترجمة أسرية تسمّي زوجة أرسلان وتوضح الصلة بصالح ومحمد الدسوقيين.'),
  review('hallaq-qasim-abd-al-rahman','قاسم الحلاق وابنه عبد الرحمن','أبوّة','high',[qasim,qasimChildren],
    [[ajmiQasimChildren,'الاسم في قائمة الأولاد'],[ajmiAbdRahman,'جمال الدين يسمّي عمه ويصفه أخًا لأبيه من جهة الأب']],
    'تسمي القائمة عبد الرحمن ابنًا لقاسم، ويؤيدها كلام ابن أخيه جمال الدين المنقول من مسودة تعطير المشام.'),
  review('hallaq-qasim-muhammad','قاسم الحلاق وابنه محمد','أبوّة','high',[qasim,qasimChildren],
    [[ajmiQasimChildren,'محمد في قائمة أولاد قاسم'],[ajmiMuhammad,'ترجمته ونقل شهادة جمال الدين عن عمه'],[qasimShattiChildren,'محمد بين أبناء قاسم الذين أعقبوا عند الشطي']],
    'يعين العجمي محمدًا ابنًا لقاسم، وتنقل ترجمته خبر نشأته بعد وفاة أبيه وإمامته بجامع حسان.'),
  review('hallaq-qasim-abd-al-ghani','قاسم الحلاق وابنه عبد الغني','أبوّة','high',[qasim,qasimChildren],
    [[ajmiAbdRahman,'النص عن أعمام جمال الدين'],[ajmiAbdGhani,'نقل جمال الدين عن عمه وشهادة محمد بن عبد الغني'],[ajmiQasimChildren,'الاسم في قائمة أبناء قاسم'],[qasimShattiChildren,'عبد الغني بين أبناء قاسم الذين أعقبوا عند الشطي']],
    'يضع نقل جمال الدين عبد الغني في جيل أعمامه، ويطابقه اسم عبد الغني في قائمة أبناء قاسم.'),
  review('hallaq-qasim-asiya','قاسم الحلاق وابنته آسية','أبوّة','medium',[qasim,qasimChildren],
    [[ajmiQasimChildren,'آسية في القائمة المسماة لبنات قاسم']],
    'يسمّي العجمي آسية بنتًا لقاسم. وتحتاج تسمية أمها إلى شاهد.','قيد أو ترجمة أسرية مستقلة تسمّيها مع والديها.'),
  review('hallaq-qasim-maymuna','قاسم الحلاق وابنته ميمونة','أبوّة','medium',[qasim,qasimChildren],
    [[ajmiQasimChildren,'ميمونة في القائمة المسماة لبنات قاسم']],
    'يسمّي العجمي ميمونة بنتًا لقاسم. وتحتاج تسمية أمها إلى شاهد.','قيد أو ترجمة أسرية مستقلة تسمّيها مع والديها.'),
  review('hallaq-qasim-aisha-daughter','قاسم الحلاق وابنته عائشة','أبوّة','medium',[qasim,qasimChildren],
    [[ajmiQasimChildren,'عائشة في قائمة بنات قاسم'],[asbatSaid,'تعيين عائشة بنت فاطمة زوجةً لقاسم وأمًّا لمحمد سعيد']],
    'يسمّي العجمي عائشة بين بنات قاسم. وترد عائشة بنت فاطمة في شهادة جمال الدين بصفتها زوجة قاسم.','قيد يسمّي عائشة البنت وأمها.'),
  review('hallaq-said-paternal-brothers','محمد سعيد وإخوته لأبيه عبد الرحمن ومحمد وعبد الغني','أخوّة','high',[said,qasimChildren],
    [[ajmiAbdRahman,'نص جمال الدين يصف أعمامه الثلاثة بإخوة أبيه لأبيه'],[ajmiQasimChildren,'قائمة الأسماء الأربعة في جيل أبناء قاسم'],[asbatSaid,'محمد سعيد ابن عائشة الوحيد من قاسم']],
    'ترد جهة الأخوّة صراحةً في نقل كلام جمال الدين، وتضبط القائمة أسماء أبناء قاسم.','قيد يسمّي أمهات عبد الرحمن ومحمد وعبد الغني.'),
  review('hallaq-muhammad-qasim-ahmad','محمد بن قاسم الحلاق وابنه أحمد القاسمي','أبوّة','high',[qasimChildren,qasim,ahmadQasimi],
    [[qasimShattiChildren,'الشطي يعيّن أحمد ابن محمد ويذكر عمله في أوقاف دمشق'],[ajmiMuhammadChildren,'أحمد في قائمة أبناء محمد بن قاسم'],['hallaqAjmiAhmad182','ترجمة أحمد وتعلّمه على أبيه'],[ahmadTatimma,'صيغة الاسم التي تعيّن الأب والجد والجد الأعلى']],
    'يتفق نص الشطي المعاصر لأحمد مع ترجمتَيه في تعيين محمد بن قاسم الحلاق أبًا له.'),
  review('hallaq-ahmad-and-jamal-paternal-cousins','أحمد وجمال الدين القاسمي ابنا عم','قرابة عائلية','high',[ahmadQasimi,jamal,qasimChildren],
    [[qasimShattiChildren,'أحمد ابن محمد وأبوه أخو محمد سعيد من جهة قاسم'],[ajmiAbdRahman,'جمال الدين يعيّن محمدًا عمّه وأخا أبيه لأبيه'],[asbatSaid,'محمد سعيد والد جمال الدين وابن قاسم']],
    'تلتقي السلسلتان عند قاسم الحلاق، جدّ أحمد من ابنه محمد وجدّ جمال الدين من ابنه محمد سعيد.'),
  review('hallaq-ahmad-qasimi-children','أحمد بن محمد الحلاق القاسمي وأبناؤه الأربعة','أبوّة','high',[ahmadQasimi],
    [[ajmiAhmad186,'يسمّي محمد كمال الدين وماجدًا وصالحًا وحامدًا'],[ghurarSons,'تتفق معه قائمة الخطيب في الأسماء وتضيف سنوات الميلاد']],
    'تؤيد الترجمتان علاقة الأب بالأبناء الأربعة. سنوات المواليد من الخطيب ودرجتها متوسطة حتى المقابلة بسجل أو تقييد عائلي.',
    'قيد أو نعي عائلي يسمّي أمّ الأبناء أو أمّهاتهم ويؤيد سنوات الميلاد.'),
  review('hallaq-ahmad-qasimi-daughters','أحمد بن محمد الحلاق القاسمي وبناته','أبوّة','medium',[ahmadQasimi],
    [[ajmiAhmad186,'يذكر العجمي ثلاث بنات دون أسماء'],[ghurarSons,'يسمّي الخطيب الأبناء الأربعة في قائمته']],
    'يعتمد عدد البنات على رواية العجمي. وتبقى أسماؤهن وأسماء أمهاتهن قيد التحقق.',
    'نعي عائلي أو قيد تركة أو زواج يسمّي البنات ويعيّن أمهن أو أمهاتهن.'),
  review('hallaq-muhammad-qasim-badi-nur','محمد بن قاسم الحلاق وابناه بديع ومحمد نور الدين','أبوّة','high',[qasimChildren,ahmadQasimi],
    [[ajmiMuhammadChildren,'يسمّي العجمي الولدين ضمن قائمة أبناء محمد'],[ghurarSons,'يعيّنهما الخطيب أخوين لأحمد بصيغتي بديع ونور الدين'],[ghurarFamily,'تعيين أحمد ابنًا لمحمد بن قاسم']],
    'تتوافق ترجمتا العجمي والخطيب على علاقة الأخوّة، وتعيّن قائمة العجمي محمدًا أبًا للثلاثة. تبقى الأم أو الأمهات قيد التوثيق.'),
  review('hallaq-qasimi-bakr-deir-atiyah','رواية قرابة بيت الحلاق القاسمي ببيت بكر في دير عطية','قرابة عائلية','limited',[ahmadQasimi,qasim,qasimiAncestors],
    [[ahmadAncestry,'تسمي إفادة أحمد أبا بكر قاسم بن عمر وتربط به بيت بكر وموضع الدفن'],[ahmadAncestryAttribution,'يوثق العجمي زمن كتابة الإفادة في ١٤٠٧ هـ'],[ghurarFamily,'تذكر حاشية الخطيب القرابة من جهة العمومة وبكرًا دفين البلدة'],[qasimScan,'يروي الصوّاف إقامة أسلاف القاسميين في دير عطية']],
    'تعيّن الإفادة العائلية اسم الجد وصلته بالبلدة وتستند في خبر الدفن إلى شجرة الأسرة. وتورد حاشية الخطيب القرابة بصيغة عامة.',
    'صورة شاهد القبر أو قيد وقف أو تركة في دير عطية يذكر أبا بكر قاسم بن عمر وذرّيته.'),
  review('hallaq-abu-bakr-muhammad-amin','أبو بكر والد إسماعيل وأبوه محمد أمين','أبوّة','limited',[qasimiAncestors,qasim],
    [[qasimSonBiography,'ينتهي سرد الآباء في ترجمة قاسم إلى أبي بكر والد إسماعيل'],[qasimiAncestryArticle,'تسمّي الدراسة محمد أمين أبًا لأبي بكر والد إسماعيل'],[qasimHajjEdition,'تورد النبذة التسلسل نفسه حتى محمد أمين']],
    'تظهر الصلة في سلسلة متأخرة تمتد وراء الأسماء التي يوردها محمد سعيد عن أبيه.',
    'قيد وقف أو تركة أو تملّك يسمّي أبا بكر بن محمد أمين ويصل اسمه بإسماعيل.'),
  review('hallaq-muhammad-amin-abu-bakr-qasim','محمد أمين وأبوه أبو بكر قاسم دفين دير عطية في الرواية','أبوّة','limited',[qasimiAncestors],
    [[qasimiAncestryArticle,'تجعل الدراسة محمد أمين ابن أبي بكر قاسم'],[qasimHajjEdition,'تسمي النبذة الأب أبا قاسم وتربطه بدير عطية'],[ahmadAncestry,'تسمّي إفادة أحمد الجدّ أبا بكر قاسم بن عمر وتذكر خبر الدفن']],
    'تتوافق الروايات على تعيين الجد الأقدم في دير عطية، وتختلف في اختصار اسمه. تربطه النقول المتأخرة بابنه محمد أمين.',
    'وثيقة محلية من زمن محمد أمين وأبيه تحفظ ضبط الاسمين وصلة الأبوة.'),
  review('hallaq-abu-bakr-qasim-umar','أبو بكر قاسم دفين دير عطية وأبوه عمر','أبوّة','limited',[qasimiAncestors],
    [[ahmadAncestry,'الإفادة العائلية تصرّح باسم عمر والدًا لأبي بكر قاسم'],[qasimiAncestryArticle,'تتفق السلسلة المتأخرة على اسم عمر'],[qasimHajjEdition,'تذكر النبذة عمر في الموضع نفسه']],
    'يظهر اسم عمر في إفادة أحمد وفي الصيغ المتأخرة لسلسلة البيت.',
    'قيد معاصر لأبي بكر قاسم أو لأبيه يحمل الاسمين وتاريخًا أو موضعًا معلومًا.'),
  review('hallaq-umar-yasin-qasimi','عمر في سلسلة بيت الحلاق القاسمي وأبوه ياسين','أبوّة','limited',[qasimiAncestors],
    [[qasimiAncestryArticle,'تضع الدراسة عمر ابنًا لياسين'],[qasimHajjEdition,'تورد نبذة الطبعة الصيغة نفسها']],
    'تذكر الصلة صيغتان متأخرتان وتحتاج إلى شاهد مستقل عن رواية البيت.',
    'نسخة مؤرخة من شجرة الأسرة مع قيد يعيّن عمر بن ياسين أو يذكر أولاده.'),
  review('hallaq-abu-bakr-qasim-muhammad-kilani','أبو بكر قاسم وأخوه محمد الكيلاني في الرواية العائلية','أخوّة','limited',[qasimiAncestors],
    [[ahmadAncestry,'تصف إفادة أحمد الرجلين بالأخوين وتذكر مساري إقامتهما'],[ahmadAncestryAttribution,'تعيّن الحاشية كاتب الإفادة وتاريخها']],
    'تنسب الرواية إلى الأخوين قدومهما من بغداد، وإقامة أبي بكر قاسم في دير عطية ومحمد في حُلى. وتربط محمدًا بفرع من آل الخطيب.',
    'قيد مؤرخ يسمّي الأخوين، ووثيقة محلية تعيّن محمدًا وذريته والقرية التي أقام فيها.'),
  review('hallaq-qasimi-jilani-claimed-line','رواية اتصال الحلاق القاسمي بعبد القادر الجيلاني','نسب بعيد','open',[qasimiAncestors],
    [[ahmadAncestry,'ينسب أحمد البيت إلى عبد القادر الجيلاني في رواية الأسرة'],[qasimiAncestryArticle,'تسوق الدراسة أسماء الوسطاء'],[qasimHajjEdition,'تختصر النبذة الحلقات بين ياسين والنسب الجيلاني']],
    'تتداول مصادر الفرع انتسابًا إلى عبد القادر الجيلاني. تحتاج الحلقات بين ياسين والجد البعيد إلى مقابلة بوثائق تؤرخ كل جيل.',
    'صورة الشجرة مع طبقاتها وتاريخ تصديقها، وقيود أصلية متتابعة تقرأ فيها أسماء الوسطاء وصلاتهم.'),
  review('hallaq-abd-al-ghani-munir-muhammad','عبد الغني بن قاسم وابناه منير ومحمد','أبوّة','medium',[qasimChildren],
    [[ajmiAbdGhani,'يسمي العجمي منيرًا ومحمدًا ويشير إلى لقاء محمد'],['hallaqAjmiMuhammadAbdAlGhani191','ترجمة مستقلة لمحمد بن عبد الغني داخل الكتاب']],
    'تذكر ترجمة عبد الغني ابنيه منيرًا ومحمدًا، وفيها شهادة محمد عن أبيه. وتعقّبها ترجمة لمحمد بن عبد الغني.','وثيقة مستقلة تسمّي منيرًا وأباه، وشاهد يعيّن أسماء البنات.'),
  review('hallaq-said-eid','محمد سعيد بن قاسم وابنه محمد عيد','أبوّة','high',[said,saidChildren],
    [[ajmiEid,'قيد مولد محمد عيد بقلم أبيه كما نقله العجمي'],[ghazziIjaza,'الإجازة تسمي محمد عيد ابنًا لمحمد سعيد']],
    'يعيّن تقييد المولد والإجازة الأب والابن، ويضيف كلام جمال الدين كنية أخيه أبي السرور.'),
  review('hallaq-said-fatima','محمد سعيد بن قاسم وابنته فاطمة','أبوّة','medium',[said,saidChildren,fatimaQasimi],
    [[ajmiSaidChildren,'فاطمة في القائمة الصريحة لأولاد محمد سعيد'],[azmCraftBiography,'ظافر يذكر ابنة وحيدة لمحمد سعيد في خبر مصاهرتها']],
    'يسمّي العجمي فاطمة بنت محمد سعيد في قائمة الأولاد. ويؤيد ظافر وجود ابنة وحيدة لمحمد سعيد في ترجمته لخليل العظم.','قيد يسمّي فاطمة ووالديها أو يذكرها بالاسم في عقد الزواج.'),
  review('hallaq-azm-qasimi-alliance','خليل العظم وزواجه من ابنة محمد سعيد القاسمي','زواج','high',[hub,said,jamal,fatimaQasimi,khalilAzm,'al-azm'],
    [[azmCraftBiography,'يذكر ظافر زواج خليل من ابنة جدّه محمد سعيد الوحيدة'],[azmJourney,'يصفه جمال الدين بصهره في مفكرة ١٣٢٨ هـ'],[azmCraftPreface,'يعين المؤلف الاسم الكامل لخليل العظم']],
    'يتفق خبر الزواج في ترجمة ظافر ووصف جمال الدين لصهره في مفكرة الرحلة. وتضبط مقدمة القاموس اسم الزوج واسم أبيه وجدّه. كانت المصاهرة قائمة بحلول ٢٤ ربيع الأول ١٣٢٨ هـ.'),
  review('hallaq-azm-fatima-wife-identity','تعيين فاطمة بنت محمد سعيد زوجةً لخليل العظم','مطابقة هوية','medium',[fatimaQasimi,khalilAzm,saidChildren],
    [[azmCraftBiography,'الزوجة ابنة محمد سعيد الوحيدة في شهادة ظافر'],[ajmiSaidChildren,'فاطمة هي البنت المسماة في قائمة الأولاد'],[azmJourney,'خبر المصاهرة من جمال الدين نفسه']],
    'يعتمد تعيين اسم الزوجة فاطمة على الجمع بين شهادة ظافر وقائمة العجمي.','عقد زواج أو حجة تركة تسمّي فاطمة وخليلًا معًا.'),
  review('hallaq-azm-asad-khalil','أسعد باشا الصغير وابنه خليل العظم','أبوّة','high',[khalilAzm,'al-azm'],
    [[azmCraftPreface,'يسمّي جمال الدين خليلًا ابن أسعد باشا'],[azmBrothersRegister,'خليل رقم ٦١٣ من أولاد أسعد رقم ٣٣٩']],
    'تتفق مقدمة الكتاب الذي شارك فيه خليل مع سجل الأسرة العظمية في تسمية أسعد باشا أبًا له.'),
  review('hallaq-azm-abdullah-asad','عبد الله بك العظم وابنه أسعد باشا الصغير','أبوّة','high',[khalilAzm,'al-azm'],
    [[azmCraftPreface,'الاسم في سلسلة خليل بن أسعد باشا بن عبد الله بك'],[azmBrothersRegister,'عبد القادر العظم يسمّي أباه أسعد بن عبد الله بك']],
    'تطابق صيغة النسب في مقدمة جمال الدين شهادة عبد القادر العظم عن أبيه، فتعيّن عبد الله بك جدًّا لخليل.'),
  review('hallaq-azm-khalil-abdullah-brothers','خليل وعبد الله ابنا أسعد باشا العظم','أخوّة','high',[khalilAzm,'al-azm'],
    [[azmJourney,'عبد الله شقيق خليل في كلام رفيقهما جمال الدين'],[azmBrothersRegister,'قيدا ٦١٣ و٦١٤ تحت الأب نفسه'],[rifaiJourney,'الحاشية تحيل إلى ترجمة رئيس البلدية'],[azmMayorRegister,'رئيس البلدية عبد الله بن أحمد مؤيد تحت رقم ٥٤']],
    'يشهد نص جمال الدين وسجل العظم لأخوّة رفيقي الرحلة. وتخص ترجمة رئيس البلدية المحال إليها في الحاشية عبد الله بن أحمد مؤيد، صاحب القيد رقم ٥٤. يقع رفيق الرحلة عبد الله بن أسعد في القيد رقم ٦١٤.'),
  review('hallaq-azm-khalil-children','خليل العظم والأسماء السبعة في قيد ذريته','قرابة عائلية','medium',[khalilAzm,'al-azm'],
    [[azmChildrenRegister,'أسماء الذرية تحت رقم خليل ٦١٣'],[azmBrothersRegister,'موضع خليل في سجل أبناء أسعد']],
    'يورد كتاب الأسرة العظمية سبعة أسماء تحت قيد خليل.','وثائق مستقلة لتأكيد أسماء الذرية، مع بيان أم كل واحد منهم.'),
  review('hallaq-azm-qasimi-children-mother','تعيين ذرية ابنة محمد سعيد القاسمي من خليل العظم','أمومة','open',[fatimaQasimi,khalilAzm],
    [[azmChildrenRegister,'يعين القيد أسماء ذرية خليل'],[azmCraftBiography,'تعين ترجمة ظافر زواجه من ابنة محمد سعيد'],[ajmiSaidChildren,'اسم فاطمة في قائمة أولاد محمد سعيد']],
    'يتيح قيد خليل تتبع الذرية من جهته، ويبقى نسب المذكورين من جهة أمهم مفتوحًا.', 'قيد ولادة أو حجة تركة تسمّي الأم والأولاد.'),
  review('hallaq-said-khayr','محمد سعيد بن قاسم وابنه محمد قاسم خير الدين','أبوّة','high',[said,khayr,saidChildren],
    [[ajmiKhayr,'نقل قيد الأب لمولد ابنه وتسميته'],[ghazziIjaza,'قاسم في الإجازة ضمن أبناء محمد سعيد'],[khayrEdition,'ضبط صيغة قاسم خير الدين في طبعة دمشق']],
    'تعيّن إجازة الغزّي الأب، ويفصّل قيد محمد سعيد اسم الابن وسبب تسميته على اسم جده قاسم.'),
  review('hallaq-said-salah','محمد سعيد بن قاسم وابنه صلاح الدين يوسف','أبوّة','high',[said,salah,saidChildren],
    [[ghazziIjaza,'الإجازة تسمي صلاح الدين ابن محمد سعيد'],[ajmiSalah,'قيد المولد كما نقله العجمي'],[salahAlam,'الاسم وصيغة يوسف المنقولة عن ظافر']],
    'يتفق نص الإجازة والتقييد المنقول على الأب، وتضبط قائمة العجمي والترجمة اسم صلاح الدين يوسف.'),
  review('hallaq-jamal-khayr','جمال الدين ومحمد قاسم خير الدين القاسمي','أخوّة','high',[jamal,khayr,saidChildren],
    [[jamalKhayrLetter,'جمال الدين يسمّي قاسم خير الدين شقيقه في رسالة مؤرخة'],[khayrEdition,'صفحة عنوان طبعة ١٣٣٢ هـ تسميه شقيق المؤلف'],[ghazziIjaza,'الاسمان في إجازة إخوة جمال الدين'],[ajmiKhayr,'تقييد محمد قاسم عن القراءة على أخيه']],
    'يصرّح الأخوان بالصلة في المراسلة وتقييد القراءة، وتوافقهما صفحة عنوان الكتاب وإجازة الغزّي.'),
  review('hallaq-jamal-salah','جمال الدين وشقيقه صلاح الدين يوسف وكفالته','أخوّة','high',[jamal,salah,saidChildren],
    [[jamalSalahLetter,'جمال الدين يسمّي صلاح الدين أخاه في حديث عن مجلة لغة العرب'],[jamalHouseLetter,'يتكرر وصف صلاح الدين بالأخ في رسالة لاحقة'],[ghazziIjaza,'نص الإجازة يعيّن الأخوّة'],[ajmiSalah,'ظافر يذكر كفالة عمه صلاح الدين على يد أبيه بعد وفاة الجد'],[salahHanna,'سياق الكفالة في دراسة عبد الله حنا']],
    'يصرّح جمال الدين بالأخوّة في رسالتين، وتعيّن الإجازة الأخوين في بيت محمد سعيد. وشهادة ظافر هي مستند خبر الكفالة.'),
  review('hallaq-jamal-diya','جمال الدين القاسمي وابنه محمد ضياء الدين','أبوّة','high',[jamal,jamalChildren],
    [[ghazziIjaza,'يسمي الغزّي ضياء الدين ابن جمال الدين'],[ajmiDiya,'نقل تقييد الجد للمولد'],['hallaqAjmiDiyaTafsir129','صورة العنوان بخط ضياء الدين']],
    'يرد التعيين في الإجازة وتقييد الجد، وتؤيده صيغة ضياء الدين في صفحة التفسير التي هيأها للطبع.'),
  review('hallaq-jamal-muslim','جمال الدين القاسمي وابنه محمد مسلّم','أبوّة','high',[jamal,jamalChildren],
    [[zafirMuslim,'شهادة ظافر تسمّي أخاه مسلّمًا ضمن أبناء والده'],[ajmiMuslim,'ترجمة العجمي تضبط اسم محمد مسلّم وتعيّن أباه']],
    'تتفق شهادة أخيه ظافر وترجمة العجمي على أن الطبيب محمد مسلّم ابن جمال الدين.'),
  review('hallaq-jamal-fatima-abu-qura','جمال الدين القاسمي وفاطمة بنت محمد أبو قورة','زواج','medium',[jamal,fatimaAbuQura],
    [[zafirFatima,'يسمّي ظافر الزوجة ويؤرخ زواجها من والده'],[zafirFatimaMemory,'ذكريات الزوجة كما نقلها ظافر']],
    'تعيّن السيرة العائلية اسم الزوجة وتاريخ الزواج بليلة الجمعة ١٥ ذي الحجة ١٣٠٧ هـ. نقل ظافر عنها أخبار حياتها مع أبيه.','قيد العقد أو تقييد معاصر لتأكيد ما أورده ظافر.'),
  review('hallaq-fatima-muhammad-abu-qura','محمد أبو قورة وابنته فاطمة','أبوّة','medium',[fatimaAbuQura],
    [[zafirFatima,'ظافر يسمّي فاطمة بنت محمد أبو قورة ويصف عمل أبيها']],
    'يورد ظافر اسم الأب في فقرة الزواج ويذكر عمله في التجارة.','سجل أسرة أو حجة شرعية تؤيد اسم الأب وتعيّن فرع التجار من آل أبو قورة.'),
  review('hallaq-abu-qura-abd-al-ghani-muhammad','الحاج محمد أبو قورة المسالخي وابنه عبد الغني','أبوّة','medium',[abdAlGhaniAbuQura],
    [[abuQuraCourt,'نقل المعاملة رقم ١١٣ من السجل ٢٦٦ يسمّي الأب والابن']],
    'يحفظ نشر القيد صيغة عبد الغني بن الحاج محمد أبو قورة المسالخي. ينسب حق الكدك إلى الابن في معاملة سنة ١٢٢٤ هـ.',
    'صورة صفحة السجل لمقابلة ضبط الاسم وحدود الدكان.'),
  review('hallaq-abu-qura-sinaniyya-fatima','صلة بيت عبد الغني أبو قورة ببيت فاطمة أبو قورة','تعيين فرع','open',[abdAlGhaniAbuQura,fatimaAbuQura],
    [[abuQuraCourt,'الحاج محمد أبو قورة المسالخي أب لعبد الغني في ١٨٠٩'],[zafirFatima,'محمد أبو قورة أب لفاطمة في خبر زواجها سنة ١٨٩٠']],
    'تظهر صيغة محمد أبو قورة في المصدرين المتباعدين بنحو ثمانية عقود. يبقى تعيين فرع فاطمة أو أي قرابة بين البيتين رهن توثيق الأجيال الوسيطة.',
    'تركة أو حجة وقف أو عقد زواج يربط أجيال سنة ١٨٠٩ ببيت التاجر والد فاطمة.'),
  review('hallaq-jamal-munira','جمال الدين القاسمي وابنته الكبرى منيرة','أبوّة','high',[jamal,munira,jamalChildren],
    [[zafirMuniraDiary,'قيد الأب يسمّي منيرة ابنته الكبرى'],[zafirChildren,'ظافر يصف تعليم شقيقته الكبرى']],
    'تعيّن مفكرة جمال الدين اسم منيرة وصلتها به، ويذكر ظافر شهادتها الابتدائية ضمن تربية أولاد أبيه.'),
  review('hallaq-munira-hasan-barakat-rifai','منيرة القاسمي وحسن بركات الرفاعي','زواج','high',[munira,jamal],
    [[zafirMuniraDiary,'قيد العقد يسمّي طرفيه، وقيد الزفاف مؤرخ في مفكرة الأب'],[rifaiJourney,'الأب يصف حسن أفندي بركات بصهره في قيد ١٣٢٨ هـ']],
    'يسمّي الأب الزوجين في قيد العقد المؤرخ في ٢٧ ربيع الآخر ١٣٢٦ هـ. ونقل ظافر قيدًا منفصلًا للزفاف في ٢٣ جمادى الآخرة.','نسخة العقد الشرعي أو سجل مدني يتيح استكمال فرع الزوج وأسماء الذرية.'),
  review('hallaq-munira-zafir-siblings','منيرة وظافر القاسمي','أخوّة','high',[munira,zafir,jamalChildren],
    [[zafirChildren,'ظافر يذكر شقيقته الكبرى وتعليمها'],[zafirMuniraDiary,'قيد الأب يسمّي البنت الكبرى منيرة'],[ajmiZafir,'تقييد جمال الدين لمولد ظافر']],
    'يصف ظافر كبرى البنات بأنها شقيقته، ويعيّن نص الأب اسمها منيرة، ويضبط تقييد المولد اسم أخيها محمد ظافر.'),
  review('hallaq-diya-said-grandson','محمد ضياء الدين القاسمي وابنه محمد سعيد الحفيد','أبوّة','high',[jamalChildren,jamal],
    [[ajmiDiyaSon,'العجمي يسمّي محمد سعيد وينقل عنه تاريخ وفاة أبيه'],[grandsonBio,'ترجمة الحفيد باسمه واسم أبيه وجدّه']],
    'تتفق الترجمتان على أن محمد سعيد الحفيد ابن محمد ضياء الدين بن جمال الدين. ويعيّن هذا التسلسل جيله بالنسبة لمحمد سعيد بن قاسم.'),
  review('hallaq-jamal-nazmiyya','جمال الدين القاسمي وابنته نظمية','أبوّة','high',[jamal,ghabbra],
    [[ghabbraTestimony,'الحفيد يذكر اسم أمه ويعين أباها'],[ghabbraDedication,'بطاقة الإهداء تعيّن نظمية بنتًا للمؤلف']],
    'تتفق شهادة سميح الغبرة وبطاقة إهداء كتاب جدّه على أن نظمية ابنة جمال الدين.'),
  review('hallaq-nazmiyya-samih-ghabbra','نظمية القاسمي وابنها سميح بن شفيق الغبرة','أمومة','high',[ghabbra,jamal],
    [[ghabbraTestimony,'سميح يصرح باسم والدته نظمية'],[ghabbraDedication,'فهرس الإهداء يجمع اسم المهدي وأمه وجده']],
    'يسمي سميح أمه في شهادته للعجمي، وتؤيد بطاقة الإهداء صلة الأمومة بين بيتي القاسمي والغبرة.'),
  review('hallaq-qazzaz-maternal','أحمد الحلاق وبيت القزّاز من جهة الأم','قرابة من جهة الأم','high',[glass,ahmad],
    [[maternalGlass,'تصريح أحمد بأن القزّاز عائلة والدته.'],[glassAP,'شهادة أخرى عن انتقال التلمذة من جيل القزّاز إلى الأب']],
    'ينسب أحمد والدته إلى بيت القزّاز في مقابلته المنشورة. يثبت الشاهد جهة القرابة في شهادته المباشرة، ويبقى الاسم الكامل للوالدة غير معيّن فيها.'),
  review('hallaq-ahmad-mahmoud','أحمد الحلاق ووالده محمود في روايات الزجاج','أبوّة','medium',[ahmad,glass],
    [[glassName,'صيغة أحمد محمود الحلاق مع كنية أبي محمود'],[maternalGlass,'تصريح عن التعلّم من الأب والعمل بكنية أبي محمود'],[glassPhoto,'تعيين صورة الحرفي باسمه']],
    'تسمي مادة الحرف أحمد محمود الحلاق. ويعين التصريح وملف الترشيح الحرفي بشخصه، وتوثق المقابلة انتقال المهنة عن أبيه.',
    'شهادة يصرّح فيها أحمد باسم والده كاملًا أو قيد مهني يذكر الاثنين.'),
  review('hallaq-ahmad-son-mahmoud','أحمد الحلاق وابنه محمود في ورشة باب شرقي','أبوّة','high',[ahmad,glass],
    [[glassMahmoudInterview,'يسمّي محمود والده أحمد ويتحدث عن تعلّمه منه'],[maternalGlass,'تعيين الحرفي أحمد وكنيته وموضع معمله']],
    'ينسب محمود أحمد أبا محمود إلى نفسه أبًا في المقابلة المنشورة. وتعطي المقابلة اسم محمود في جيل تلاميذ أحمد وأبنائه.'),
  review('hallaq-ahmad-son-muayyad','أحمد الحلاق وابنه مؤيد في خبر سنة ٢٠١٠','أبوّة','limited',[ahmad,glass],
    [[glassMuayyad2010,'الفقرة المفهرسة تسمّي مؤيدًا ابن أحمد وتنقل حديثه عن المهنة']],
    'يضع التقرير أحمد ومؤيد في مشهد تعليم مباشر ويسمّي أحمد أبًا له. وقُرئت الفقرة من النص المفهرس.','نسخة كاملة من التقرير أو شهادة أخرى تسمّي مؤيدًا وتعين اسم والده.'),
  review('hallaq-muhammad-mustafa-khalid','محمد الحلاق وشقيقاه مصطفى وخالد','أخوّة','high',[muhammad,glass],
    [[glassAFP,'محمد يسمي الأخوين في سياق وصف تعلمهم المشترك'],[glassXinhua,'تصريح محمد عن دور الإخوة في المهنة']],
    'تسمي مقابلة ٢٠٢٠ شقيقي محمد بالاسم وتذكر تلقيهم الصنعة عن أبيهم. وتتابع مقابلة ٢٠٢٣ ذكر عمل الإخوة في الحرفة.'),
  review('hallaq-glass-muhammad-mahmoud-abu-naeem','محمد محمود الحلاق وكنيته أبو نعيم','مطابقة هوية','medium',[muhammad,glass],
    [[glassNaeem,'يورد الدليل الاسم الثلاثي والكنية'],[glassAkhbar2019,'تسمّي المقابلة محمدًا أبا نعيم في خان الزجاج'],[glassMuhammadWorkshop,'يوافق دليل مشغل الكنية والمعمل والحي']],
    'تتطابق الكنية والحرفة والموضع في المصادر الثلاثة. وتأتي صيغة محمد محمود الحلاق من دليل الجهة المتعاملة مع الحرفي.','قيد حرفي أو شهادة مباشرة تضبط الاسم الثلاثي بالعربية.'),
  review('hallaq-glass-muhammad-son-naeem','محمد الحلاق أبو نعيم وابنه نعيم','أبوّة','medium',[muhammad,glass],
    [[glassNaeem,'يسمي الدليل نعيمًا ابن محمد ويذكر عملهما معًا'],[glassXinhua,'محمد يذكر تعليمه ابنه في مقابلة ٢٠٢٣'],[glassAkhbar2019,'محمد يتحدث عن ابنه ويذكر تعثّر نقل الحرفة عند إجراء المقابلة']],
    'يصرح دليل الحرفيين بالاسم والأبوّة، وتؤيد المقابلات وجود ابن لمحمد وتصف انتقال الحرفة في أزمنة مختلفة.','مقابلة مع نعيم أو محمد تسمّي الأب والابن معًا.'),
  review('hallaq-rashid-shadi','رشيد الحلاق وابنه شادي','أبوّة','high',[rashid],
    [[shadiConsent,'شادي يسمّي الحكواتي رشيد الحلاق أبًا له في رسالته المؤرخة سنة ٢٠١٦'],[rashidAP,'يعد شادي ابن رشيد'],[shadiInterview,'شادي يتحدث مباشرة عن أبيه وعملهما'],[rashidIfpo,'تعيين اسم رشيد وكنيته في مطبوع المعهد الفرنسي']],
    'تصرّح رسالة شادي بأبوّة رشيد له وتطابق المقابلتين. ويوثّق المعهد الفرنسي اسم الأب وكنيته في مشروع سيرة بيبرس.'),
  review('hallaq-rashid-saeed-father','سعيد في اسم الحكواتي رشيد الحلاق','أبوّة','limited',[rashid],
    [[rashidName,'يرد الاسم الثلاثي رشيد سعيد الحلاق في حاشية الهيئة العامة السورية للكتاب'],[rashidEarlyInterview,'تحدث رشيد عن وفاة أبيه في طفولته من غير أن يسمّيه'],[shadiConsent,'يسمّي شادي والده رشيدًا ويقف عند هذا الجيل']],
    'يرجّح الاسم الثلاثي أن سعيدًا اسم الأب. يبقى ضبط اسم والد رشيد وأسرته مفتوحًا حتى يظهر نص يصرّح بالأبوّة.',
    'شاهد عائلي أو سجل مدني أو نعي يذكر الاسم بصيغة رشيد بن سعيد ويعيّن جيل الأب.'),
  review('hallaq-budayri-budayr-ahmad','بُدير وابنه أحمد الحلاق صاحب اليوميات','أبوّة','high',[budayri,budayriFamily],
    [[budayriOwnership,'تقرأ دراسة قيد تملّك برلين صيغة أحمد الحلاق ابن بدير'],[budayriHousehold,'يسمي صدر التنقيح صاحب اليوميات شهاب الدين أحمد بن بدير'],[budayriBeatty,'يفهرس نسخة دبلن باسم شهاب الدين أحمد بن بدير الحلاق']],
    'يحفظ القيد في مخطوط برلين صيغة الاسم في وثيقة تملّك مستقلة عن رواية اليوميات. وتوافقها نسختا اليوميات في تعيين اسم الأب.'),
  review('hallaq-budayri-mother','أحمد بن بدير الحلاق ووالدته','أمومة','high',[budayri,budayriFamily],
    [[budayriMother,'يقول أحمد إن والدته توفيت ليلة السبت حادي عشر شوال ١١٥٥ هـ'],[budayriBirthReading,'تحدد الدراسة خبر وفاة أمه في طبعة اليوميات']],
    'يصرّح المؤرخ بالأمومة عند تدوين الوفاة. يبقى اسم الوالدة قيد البحث.'),
  review('hallaq-budayri-mustafa','أحمد بن بدير الحلاق وابنه مصطفى','أبوّة','high',[budayri,budayriFamily],
    [[budayriMustafa,'يسمّي أحمد مصطفى ابنه في خبر زيارتهما مقام السيدة زينب'],[budayriSajdiChildren,'تذكر دراسة مخطوط دبلن زيارتين لمصطفى مع والده']],
    'لغة المؤلف صريحة في الأبوّة، وتوافق قراءةُ المخطوط الاسمَ الذي بقي في رواية التنقيح.'),
  review('hallaq-budayri-muhammad-mahdi','أحمد بن بدير الحلاق وابنه محمد المهدي','أبوّة','medium',[budayri,budayriFamily],
    [[budayriSajdiChildren,'تسمّي سجدي محمدًا ابنًا لأحمد وتذكر رثاءه فيما غاب في التنقيح'],[budayriMuhammad,'يقرأ بانتيتش الاسم بصيغة محمد المهدي في خبر وفاته']],
    'تتفق دراستان على صلة الأب بالابن، وترجعان إلى مخطوطة واحدة من اليوميات. يصف بانتيتش ورود لقب السيّد في خبر التسمية.',
    'مقابلة صورة ورقتَي الخبر في مخطوط دبلن لتدقيق صيغ الاسم والتاريخ ووجه ورود اللقب.'),
  review('hallaq-budayri-saliha','أحمد بن بدير الحلاق والمولودة صالحة','أبوّة','medium',[budayri,budayriFamily],
    [[budayriHousehold,'ذكر ابن بدير مولودة في بيته في غرة رجب ١١٥٥ هـ وذكر تسميتها صالحة'],[budayriBirthReading,'تقرأ بوعلوان خبر صالحة بوصفها ابنةً للمؤرخ']],
    'يرجّح سياق الخبر بصيغة المتكلم وصلة المولودة ببيته أنها ابنته. تتناول الدراسة نص التنقيح نفسه.',
    'لفظ صريح في المخطوط أو قيد عائلي يسمّي صالحة ابنةً لأحمد بن بدير ويعيّن أمّها.'),
  review('hallaq-jibawi-yahya-ibrahim-brothers','يحيى الجباوي وإبراهيم الجباوي الشاغوري','أخوّة من جهة الأب','high',[jibawiBrothers,jibawiFamily],
    [[jibawiArrival,'يصف ابن بدير يحيى بأنه أخو إبراهيم من أبيه'],[jibawiCourt,'ينقل سكرية أن يحيى أقام دعوى على شقيقه إبراهيم في وقف بالشاغور']],
    'تتفق اليوميات ونقل القيد على الأخوّة من جهة الأب. ويبقى تعيين الأم المشتركة قيد التحقق لاختلاف صيغة الوصف.',
    'صورة قيد المحكمة أو وثيقة تسمي والدتي يحيى وإبراهيم.'),
  review('hallaq-jibawi-yusuf-yahya-ibrahim','يوسف بن عبد الباقي السعدي وابناه يحيى وإبراهيم','أبوّة','high',[jibawiBrothers,jibawiFamily],
    [[jibawiCourt,'يسمّي نقل القيد يحيى بن يوسف بن عبد الباقي'],[jibawiMuradi,'يسمي المرادي إبراهيم بن يوسف بن عبد الباقي الشاغوري'],[jibawiArrival,'يربط ابن بدير الرجلين صراحة بالأخوّة من الأب']],
    'تعيّن المصادر يوسف بن عبد الباقي أبًا للأخوين المعروفين في دمشق وضمن الشبكة السعدية.'),
  review('hallaq-budayri-jibawi-affinity','وصف يحيى الجباوي بالنسيب في يوميات أحمد بن بدير','قرابة أو مصاهرة','limited',[budayri,budayriFamily,jibawiBrothers],
    [[jibawiArrival,'يقول أحمد «نسيبنا» عند ذكر وصول يحيى الجباوي من مصر'],[jibawiCourt,'يعيّن القيد فرع يحيى وإبراهيم في الشاغور من جهة الأب'],[jibawiObituary,'يرد وصف شيخنا في نعي إبراهيم أخي يحيى']],
    'ورد وصف النسيب على لسان ابن بدير. وتعيّن المقابلة هوية يحيى، وتظل طريقة اتصال البيتين غير محسومة.',
    'عقد زواج أو حجة عائلية أو نص آخر من يوميات ابن بدير يصرّح بوجه الصلة بين البيتين.'),
  review('hallaq-ahmad-hashish-barber-apprenticeship','أحمد الحلاق ابن حشيش وتعليم ابن بدير صنعة الحلاقة','تلمذة','high',[budayri,ibnHashish],
    [[budayriHousehold,'يصرّح ابن بدير بتعلّمه الحلاقة من أحمد في رثائه'],[budayriApprenticeship,'تعيّن ترجمة مؤرخي الدولة العثمانية دكان المعلّم في باب البريد']],
    'يورد ابن بدير شهادته عن التلمذة في خبر وفاة معلّمه المؤرخ في ٢٣ رمضان ١١٥٥ هـ.'),
  review('hallaq-sulayman-hashish-budayri-mentorship','سليمان بن الحشيش الحكواتي وتعليم ابن بدير','تلمذة وتربية','high',[budayri,sulaymanHashish],
    [['hallaqSulaymanHashishObituary','يصف ابن بدير سليمان بالمعلّم والمربّي في خبر ١٥ ذي الحجة ١١٥٥ هـ'],[budayriHashishReading,'تنقل دراسة المخطوط وصف صلته بابن بدير وروايته السير بالعربية والتركية']],
    'تدل ألفاظ الرثاء مباشرةً على صلة التعليم والتربية. ويبقى تفسير ألفاظ الأبوة في ضوء سجل عائلي قيد البحث.'),
  review('hallaq-ibn-hashish-budayri-kinship','صلة بيت ابن حشيش ببيت أحمد بن بدير','قرابة عائلية','open',[budayri,ibnHashish,sulaymanHashish],
    [[budayriHousehold,'يصف ابن بدير أحمد ابن حشيش بمعلّمه في الحلاقة'],['hallaqSulaymanHashishObituary','رثاء منفصل لسليمان الحكواتي يصفه بالأب والمربّي'],[budayriOwnership,'قيد التملّك المطبوع يسمّي المؤلف أحمد الحلاق ابن بدير']],
    'تثبت الشهادة صلة التلمذة، وتحتمل ألفاظ رثاء سليمان معنى الرعاية والتربية. تبقى قرابة أحمد وسليمان وصلتهما الأسرية بابن بدير قيد التحقق.',
    'تركة أو حجة عائلية تسمي أحمد وسليمان أو تعيّن أحدهما قريبًا لابن بدير.'),
  review('hallaq-budayri-qasimi-origin','صلة أحمد البديري الحلاق ببيت الحلاق القاسمي','تعيين فرع','open',[hub,budayri,said],
    [[dailyEdition,'البديري جامع النص والقاسمي منقحه'],[budayriBio,'مهنة البديري وموضعه'],[budayriApprenticeship,'تسمية معلمه في الحلاقة ودكانه في باب البريد'],[qasimAlam,'صيغة اسم قاسم وأبيه وجدّه']],
    'تصرّح صفحة العنوان بصلة التأليف والتنقيح. ويبقى وجود قرابة بين بيت البديري وبيت القاسمي غير محسوم.',
    'وثيقة تسمّي أسرة البديري وأحد أجداد قاسم في سلسلة مشتركة أو تصرّح بمصاهرة.'),
  review('hallaq-same-name-damascus','صلة الحلاق الزجّاجين ببيت رشيد الحلاق أو بالقاسميين','تعيين فرع','open',[hub,glass,rashid,qasim],
    [[maternalGlass,'اسم أحمد الحلاق وبيت القزّاز'],[rashidAP,'بيت رشيد وابنه شادي'],[asbatAisha,'بيت قاسم وعائشة في مطبوع قديم']],
    'تفيد الشواهد في تعيين البيوت ومهنها كلًّا في زمنه. ويظل إلحاق هذه البيوت بسلسلة واحدة قيد البحث.',
    'قيد أو مشجر أو شهادة تسمي أفرادًا بعينهم وتحدد درجة القرابة.'),
  review('hallaq-glass-ahmad-muhammad-connection','أحمد الحلاق ومحمد أبو نعيم في ورشة باب شرقي','أخوّة','medium',[glass,ahmad,muhammad],
    [[glassSharedWorkshop,'تحقيق الميادين يصف محمدًا بأخ أحمد'],[glassMuhammadWorkshop,'بطاقة محمد تعيّن معمل أبو أحمد الحلاق وأولاده'],[glassWorkshopVisit,'مقابلة أحمد في معمل أبو أحمد'],[glassAkhbar2019,'محمد أبو نعيم يعمل مع أخ له في خان الزجاج']],
    'يسمي التحقيق الإسباني محمدًا أخًا لأحمد. ويؤيد تعيينه بمحمد أبي نعيم اتفاق المعمل والحي والصفة.','مقابلة مباشرة تجمع الأخوين باسميهما الكاملين أو قيد يصرح باسم أبيهما.'),
  review('hallaq-glass-ahmad-mustafa-khalid','صلة أحمد الحلاق الزجّاج بمصطفى وخالد','تعيين فرع','open',[glass,ahmad,muhammad],
    [[glassSharedWorkshop,'يسمي التحقيق محمدًا أخًا لأحمد'],[glassAFP,'يذكر محمد أن مصطفى وخالدًا شقيقاه']],
    'تسمّي الروايتان صلات عن طريق محمد. ويبقى تعيين صلة أحمد بمصطفى وخالد ودرجة القرابة بين الثلاثة قيد التحقق.',
    'شهادة عائلية أو سجل ورشة يجمع أحمد ومصطفى وخالدًا ويذكر اسم الأب.')
];

export const hallaqEvents = [
  {year:'أواخر صفر ٩١٠ هـ', label:'ذكر محمد شاه بن قاسم الحلاق المعروف ببيت السنجاري في ميدان الحصى', range:[1504,1504], refs:[sanjariIbnTulun,sanjariIbnTulunEdition], family:sanjari},
  {year:'٢٢ ربيع الثاني ١٢٧٩ هـ', label:'تاريخ حجة السناجقية عن وقف القطان كما تحيل إليها وكالة خضر الحلاق المؤرخة سنة ١٩٠٢', range:[1862,1862], refs:[yahyaAgency], family:khidr},
  {year:'٣ ربيع الأول ١٣٢٢ هـ', label:'تأريخ جمال الدين القاسمي إجازته لمحمد بن جعفر الكتاني التي يسمّي فيها والده محمد سعيد وجدّه قاسم الحلاق', range:[1904,1904], refs:[jamalKattaniIjaza,jamalKattaniDate,kattaniWitness], family:jamal},
  {year:'١٣٥٩ هـ / ١٩٤٠م بحسب الشهابي', label:'تجديد مسجد الجديد في محلة الأقصاب في عهد إدارة أحمد القاسمي لأوقاف دمشق', range:[1940,1941], refs:[newAqsabAwqaf,newAqsabShihabi], family:ahmadQasimi},
  {year:'١٠ أيلول ١٩٤٧م', label:'تقديم أحمد القاسمي لمجموعة أنظمة الأوقاف بصفته مدير أوقاف حلب', range:[1947,1947], refs:[halabAwqafPreface,ghurarOffice], family:ahmadQasimi},
  {year:'٦ نيسان ١٩٤٩م', label:'تعيين أحمد القاسمي مديرًا عامًا للأوقاف بحسب ملخص المرسوم ٤٣', range:[1949,1949], refs:[ahmadDecree,ahmadTatimma], family:ahmadQasimi},
  {year:'٣١ تموز ١٩٩٣م', label:'وفاة أحمد بن محمد الحلاق القاسمي ودفنه في مقبرة الباب الصغير', range:[1993,1993], refs:[ajmiAhmad186,ahmadTatimma], family:ahmadQasimi},
  {year:'١١٦٠ هـ', label:'علي بن الحاج بكري في خاتمة منتقى شعر أبي تمام، الظاهرية ٦٦٥٤', range:[1747,1748], refs:[scribePoetryColophon,scribePoetryDescription], family:aliBakri},
  {year:'١١٧٦ هـ', label:'نسخ علي بن بكري الحلاق حاشية الشيراني بحسب فهرس مخطوطات الأزهر', range:[1762,1763], refs:[scribeAzhar], family:aliBakri},
  {year:'١١٨٣ هـ', label:'فراغ علي الحلاق من نسخ الجلد الثاني من تاريخ دمشق المحفوظ برقم Add. 2927', range:[1769,1770], refs:[scribeBrowne,scribeCambridge], family:aliBakri},
  {year:'١١٩١ هـ', label:'نسخ علي الحلاق مصحف الظاهرية رقم ٢٧٢', range:[1777,1778], refs:[scribeQuran,scribeKhaymi], family:aliBakri},
  {year:'١١٣٦ هـ', label:'دعوى يحيى الجباوي على أخيه إبراهيم بشأن وقف في الشاغور البراني بحسب نقل القيد', range:[1723,1724], refs:[jibawiCourt], family:jibawiBrothers},
  {year:'غرة رجب ١١٥٥ هـ', label:'ذكر المولودة صالحة في يوميات أحمد بن بدير بعد شراء البيت في محلة التعديل', range:[1742,1742], refs:[budayriHousehold,budayriBirthReading], family:budayriFamily},
  {year:'١١ شوال ١١٥٥ هـ', label:'وفاة والدة أحمد بن بدير بحسب شهادته في اليوميات', range:[1742,1742], refs:[budayriMother], family:budayriFamily},
  {year:'١٧٤٤م بحسب قراءة المخطوط', label:'وفاة محمد المهدي ابن أحمد بن بدير في طاعون دمشق', range:[1744,1744], refs:[budayriMuhammad,budayriSajdiChildren], family:budayriFamily},
  {year:'٢٣ محرم ١١٦٥ هـ بحسب سياق اليوميات', label:'وصول يحيى الجباوي شيخ السعدية في مصر إلى دمشق', range:[1751,1751], refs:[jibawiArrival], family:jibawiBrothers},
  {year:'١١٦٥ هـ', label:'زيارة أحمد بن بدير مقام السيدة زينب برفقة ابنه مصطفى', range:[1752,1752], refs:[budayriMustafa,budayriSajdiChildren], family:budayriFamily},
  {year:'١١٧٠ هـ', label:'نعي إبراهيم الجباوي الشاغوري متولي الجامع الأموي في يوميات ابن بدير', range:[1756,1757], refs:[jibawiObituary,jibawiMuradi], family:jibawiBrothers},
  {year:'٢٣ رمضان ١١٥٥ هـ بحسب موضع الخبر في التنقيح', label:'وفاة أحمد ابن حشيش معلّم ابن بدير في الحلاقة', range:[1742,1742], refs:[budayriHousehold,budayriApprenticeship], family:ibnHashish},
  {year:'١٥ ذو الحجة ١١٥٥ هـ', label:'وفاة سليمان بن الحشيش الحكواتي بحسب يوميات ابن بدير', range:[1743,1743], refs:['hallaqSulaymanHashishObituary',budayriHashishReading], family:sulaymanHashish},
  {year:'١٣٣٢ هـ', label:'ولادة حبيب بن عمر الحلاق في دار والده بداريا بحسب ترجمة تلميذه', range:[1913,1914], refs:[habibBiography], family:habib},
  {year:'١٢ ربيع الأول ١٤٠٧ هـ بحسب متن الترجمة', label:'وفاة حبيب الحلاق في داريا ودفنه في المقبرة الشمالية', range:[1986,1986], refs:[habibBiography,habibCalendar,habibSupplement], family:habib},
  {year:'٥ رجب ١٢٢٧ هـ', label:'ذكر حوش الحلاق ودار حسن الحلاق في عقد بيع داخل محلة اليهود', range:[1812,1812], refs:[hasanCourtyard,courtyardCalendar], family:hub},
  {year:'١٨ محرم ١٢٣٨ هـ', label:'ورود سليمان بن روفائيل الحلاق في اتفاق غسّالي القماش بدمشق', range:[1822,1822], refs:[sulaymanCloth], family:hub},
  {year:'٢٣ ذي القعدة ١٢٤٦ هـ', label:'ذكر يحيى بن إسحاق الكشك الحلاق في قيد بيع دار بمحلة اليهود', range:[1831,1831], refs:[kashkSale], family:yahyaKashk},
  {year:'١٨٩٣م', label:'ورود إسحاق الحلاق الصائغ وإجارة خضر دارين في قيدين بدمشق', range:[1893,1893], refs:[ishaqCourt,khidrLease], family:khidr},
  {year:'١٩٠٢م', label:'تسجيل وكالة خضر الحلاق على مبلغ مرصود لابنه يحيى', range:[1902,1902], refs:[yahyaAgency], family:khidr},
  {year:'١٩٠٨م', label:'ذكر عبد القادر الحلاق ضمن أهل الخبرة في قسمة دار بدمشق', range:[1908,1908], refs:[abdAlQadirExpert], family:hub},
  {year:'١٢٢١ هـ بحسب نقل القاسمي', label:'إجازة محمد الكزبري لصالح الدسوقي في دمشق', range:[1806,1807], refs:[asbatSalih], family:salihDasuqi},
  {year:'١٢٣٩ هـ', label:'تولّي صالح الدسوقي الإمامة في دمشق، مع اختلاف الروايتين في اسم الجامع', range:[1823,1824], refs:[asbatSalihMosques,dahlawiSalihMosques], family:salihDasuqi},
  {year:'١٢٤١ هـ', label:'وفاة محمد بن محمد الدسوقي بمنزلة هديّة على طريق الحج', range:[1825,1826], refs:[asbatMuhammadLife,dahlawiMuhammad], family:muhammadDasuqi},
  {year:'١٢٤٦ هـ', label:'وفاة صالح بن محمد الدسوقي في مكة ودفنه بالمعلاة بحسب القاسمي والدهلوي', range:[1830,1831], refs:[asbatAisha,dahlawiSalihMosques], family:salihDasuqi},
  {year:'١٢ شوال ١٢٥٢ هـ', label:'إجازة عبد الرحمن الكزبري لقاسم الحلاق في دمشق وذكر والده صالح بصفة المرحوم', range:[1837,1837], refs:[qasimKuzbariIjaza,qasimKuzbariDate], family:qasim},
  {year:'١٢٥٨ هـ', label:'زواج قاسم الحلاق من عائشة بنت فاطمة الدسوقية بحسب شهادة حفيدهما', range:[1842,1843], refs:[asbatAisha,asbatSaid], family:aisha},
  {year:'أوائل محرّم ١٢٥٩ هـ بحسب جمال الدين', label:'مولد محمد سعيد بن قاسم الحلاق في دمشق', range:[1843,1843], refs:[ajmiBaytQasid,bitarSaid,'hallaqSaidAlamEarlierEdition'], family:said},
  {year:'٢٨ ذي القعدة ١٢٦٦ هـ', label:'إجازة يوسف الصاوي لقاسم الحلاق في المدينة المنوّرة', range:[1850,1850], refs:[qasimSawiIjaza], family:qasim},
  {year:'ذو الحجة ١٢٧٠ هـ', label:'إجازة مصطفى المبلّط لقاسم الحلاق في الأزهر، ملحقة بإجازة إبراهيم الباجوري', range:[1854,1854], refs:[qasimBajuriIjaza,qasimMuballatIjaza], family:qasim},
  {year:'١٢٧٩ هـ', label:'تولّي قاسم الحلاق إمامة السنانية وانتقال حسن جبينة إلى جامع حسان بحسب شرف الأسباط', range:[1862,1863], refs:[asbatHasan], family:hasan},
  {year:'٨ جمادى الأولى ١٢٨٣ هـ', label:'مولد جمال الدين القاسمي في دار أبيه بزقاق المكتبي في القنوات', range:[1866,1866], refs:[zafirBirthHouse,jamalAutobiography], family:jamal},
  {year:'١٢٨٤ هـ بحسب جمال الدين', label:'تولّي محمد سعيد إمامة جامع السنانية بعد وفاة والده قاسم الحلاق', range:[1867,1868], refs:['hallaqBaytQasidSinaniyya200',bitarSaid], family:said},
  {year:'١٨ محرم ١٣٠٠ هـ', label:'إجازة حسن جبينة لجمال الدين القاسمي وذكر أبيه محمد سعيد وجدّه قاسم الحلاق', range:[1882,1882], refs:[jubaynaIjazaImage,jubaynaIjaza,jubaynaIjazaDate], family:hasan},
  {year:'١٢ محرم ١٣٠٦ هـ بحسب القاسمي', label:'وفاة حسن جبينة والصلاة عليه في جامع السنانية، ويؤرّخ البيطار الوفاة في ١٣٠٥ هـ', range:[1888,1888], refs:[jubaynaMigration,jubaynaBitar], family:hasan},
  {year:'١٣٠٧ هـ', label:'زواج جمال الدين القاسمي من فاطمة بنت محمد أبو قورة كما أرّخه ظافر', range:[1890,1890], refs:[zafirFatima], family:fatimaAbuQura},
  {year:'١٢٢٤ هـ / ١٨٠٩م بحسب نشر القيد', label:'شراء عبد الغني بن الحاج محمد أبو قورة كدك دكان قبالة جامع السنانية', range:[1809,1809], refs:[abuQuraCourt], family:abdAlGhaniAbuQura},
  {year:'١٩٣٦–١٩٣٧م', label:'إعلان مفروشات عربي مبيّض في سوق الخجا', range:[1936,1937], refs:[moubayedAdvertisement], family:moubayed},
  {year:'١٩٤٦م', label:'تسجيل عربي مبيّض في سوق الخجا وطريق الصالحية في الدليل العربي', range:[1946,1946], refs:[moubayedDirectory], family:moubayed},
  {year:'١٩٥٦م', label:'انتقال صالة المفروشات إلى مروان مبيّض بعد وفاة والده عربي', range:[1956,1956], refs:[moubayedFather,moubayedMarwanBiography], family:moubayed},
  {year:'٢ رجب ١٣١٣ هـ', label:'اجتماع جمال الدين القاسمي ومصطفى الحلاق في جامع العنابة بباب السريجة بحسب مذكرات القاسمي', range:[1895,1895], refs:[mustafaMeeting], family:mustafa},
  {year:'١٣١٨ هـ', label:'إجازة حسين الغزّي لجمال الدين وإخوته محمد عيد وقاسم وصلاح الدين وابنه ضياء الدين', range:[1901,1901], refs:[ghazziIjaza], family:saidChildren},
  {year:'١٣١٩ هـ', label:'شروع جمال الدين القاسمي في استكمال قاموس الصناعات مع خليل بك العظم', range:[1901,1902], refs:[azmCraftPreface], family:khalilAzm},
  {year:'١٩٠٨م', label:'عقد منيرة القاسمي على حسن بركات الرفاعي في أيار وزفافهما في تموز في مفكرة والدها', range:[1908,1908], refs:[zafirMuniraDiary], family:munira},
  {year:'١١ محرّم ١٣٢٨ هـ', label:'رسالة جمال الدين القاسمي عن شقيقه قاسم خير الدين وتعيينه مدرّسًا لبعلبك', range:[1910,1910], refs:[jamalKhayrLetter], family:khayr},
  {year:'٢٤ ربيع الأول ١٣٢٨ هـ / ١٩١٠م', label:'خروج جمال الدين القاسمي بالقطار الحجازي في صحبة صهريه خليل العظم وحسن بركات، وعبد الله أخي خليل', range:[1910,1910], refs:[azmJourney,rifaiJourney], family:khalilAzm},
  {year:'٢٦ ربيع الأول ١٣٢٨ هـ / ١٩١٠م', label:'ذكر جمال الدين جدّه محمد الدسوقي في قيد عبور محطة هديّة', range:[1910,1910], refs:[dasuqiJourney,asbatMuhammadLife], family:muhammadDasuqi},
  {year:'١ رجب ١٣٢٩ هـ', label:'وفاة مصطفى الحلاق ودفنه بمقبرة باب الصغير بحسب ترجمة القاسمي', range:[1911,1911], refs:[mustafaDeath,mustafaMuqtabas,mustafaLetter], family:mustafa},
  {year:'٢٣ شوّال ١٣٣١ هـ', label:'ذكر جمال الدين القاسمي إقامته مع أشقائه في دار أبيهم في رسالة إلى الألوسي', range:[1913,1913], refs:[jamalHouseLetter], family:saidChildren},
  {year:'١٣٣٢ هـ', label:'طبعة مطبعة الترقي للمسح على الجوربين بتصحيح قاسم خير الدين شقيق المؤلف', range:[1913,1914], refs:[khayrEdition], family:khayr},
  {year:'١٩١٤م', label:'تخرّج صلاح الدين يوسف القاسمي من مدرسة الطب في دمشق', range:[1914,1914], refs:[salahAlam,salahHanna], family:salah},
  {year:'١٩٤٠م بحسب مقدمة المقابلة', label:'عمل أب محمد الحلاق وجدّه في تجارة الغذاء في الدقّاقين', range:[1940,1940], refs:[merchantsPrint], family:merchants},
  {year:'١٩٥٠م بحسب مقدمة المقابلة', label:'افتتاح معمل صابون النجاح في رواية بيت محمد الحلاق', range:[1950,1950], refs:[merchantsPrint], family:merchants},
  {year:'١ آذار ١٩٥٠م بحسب السيرة الذاتية', label:'ولادة توفيق الحلاق في دير عطية في سيرته المنشورة', range:[1950,1950], refs:[tawfiqCv,tawfiqInterview], family:tawfiq},
  {year:'نحو ١٩٥٩م بحسب شهادة توفيق الحلاق', label:'انتقال بيت توفيق الحلاق من دير عطية إلى باب توما وهو في التاسعة تقريبًا', range:[1959,1960], refs:[tawfiqChile,tawfiqCv,tawfiqInterview], family:tawfiq},
  {year:'١٩٥٩م', label:'صدور طبعة حوادث دمشق اليومية التي سمّت البديري جامعًا ومحمد سعيد القاسمي منقّحًا', range:[1959,1959], refs:[daily,dailyEdition], family:said},
  {year:'١٩٦٩م بحسب الشهادتين', label:'افتتاح معمل الحلاق بخان الزجاج قرب باب شرقي في روايتي أحمد ومحمد الحلاق', range:[1969,1969], refs:[glass1969,glassMuhammad1969], family:glass},
  {year:'١٤٠٧ هـ', label:'تدوين أحمد بن محمد القاسمي روايته عن نسب الأسرة ودير عطية في ثلاث ورقات', range:[1986,1987], refs:[ahmadAncestry,ahmadAncestryAttribution], family:qasimiAncestors},
  {year:'١٩٩٠م بحسب المقابلة', label:'توجّه محمد الحلاق إلى تجارة الاستيراد بعد عمله في صناعة الصابون', range:[1990,1990], refs:[merchantsInterview], family:merchants},
  {year:'أيلول ٢٠١٤', label:'وفاة الحكواتي رشيد الحلاق وفق تقديم المعهد الفرنسي لسيرة بيبرس', range:[2014,2014], refs:[rashidIfpo,rashidName], family:rashid},
  {year:'١٧ شباط ٢٠١٦', label:'رسالة شادي الحلاق عن والده رشيد وعمله في خيال الظل، المحفوظة في ملف الترشيح لدى اليونسكو', range:[2016,2016], refs:[shadiConsent], family:rashid},
  {year:'٢٨ حزيران ٢٠١٩', label:'نشر مقابلة محمد الحلاق أبي نعيم عن عمله مع أخيه في خان الزجاج', range:[2019,2019], refs:[glassAkhbar2019], family:muhammad},
  {year:'٢١ أيلول ٢٠٢٢', label:'تاريخ وثيقة التنازل عن علامة لكستر لمؤسسة محمد أكرم الحلاق، وفق إعلان نقل الملكية', range:[2022,2022], refs:[lexterApplication,lexterAssignment], family:akram},
  {year:'١٦ كانون الثاني ٢٠٢٤', label:'نشر إعلان انتقال علامة لكستر إلى مؤسسة محمد أكرم الحلاق في نشرة العلامات الأردنية', range:[2024,2024], refs:[lexterAssignment], family:akram},
  {year:'١٨–١٩ نيسان ٢٠٢٤', label:'نشر شهادتَي توفيق الحلاق الشفويتين عن الانتقال إلى دمشق والبيت الدمشقي', range:[2024,2024], refs:[tawfiqMove,tawfiqHouse], family:tawfiq},
  {year:'٨ شباط ٢٠٢٦', label:'نشر تغطية ورشة إيمان الحلاق ورغداء أحمد ذو الغنى في كفرسوسة', range:[2026,2026], refs:[dhulGhinaWorkshop], family:hub},
  {year:'٢٧ تشرين الثاني ٢٠٢٦', label:'نشر مقابلة أحمد الحلاق وابنه محمود عن انتقال نفخ الزجاج من الشاغور إلى باب شرقي', range:[2026,2026], refs:[glassMahmoudInterview], family:ahmad},
  {year:'١٢ كانون الأول ٢٠٢٦', label:'حديث أحمد الحلاق عن تعلّمه نفخ الزجاج من والده وأفران الشاغور', range:[2026,2026], refs:[glassSana2026], family:ahmad}
];
