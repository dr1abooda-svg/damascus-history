export const manuscriptProvenanceKinds = [
  ['copy','صنع النسخة'],
  ['reading','السماع والقراءة'],
  ['transfer','الحفظ والتداول'],
  ['catalogue','الفهرسة والمطابقة']
];

export const manuscriptProvenanceRows = [
  {kind:'copy',article:'qaylawi-suleymaniye-1008-royal-copy-609',title:'نسخة الحسن القيلوي لخزانة الملك الأشرف',locator:'Süleymaniye 1008، الورقة 1أ',detail:'٦٠٩هـ، قيد صنع النسخة لخزانة الملك الأشرف. يعيّن القيد الخزانة، ويبقى موضع النسخ غير معين.',refs:['ashBooksIdentification','ashBooksIdentificationNotes']},
  {kind:'reading',article:'mudarat-al-nas-laleli-3664-umayyad-hearings',title:'مداراة الناس لابن أبي الدنيا',locator:'Laleli 3664، الورقة 121أ والورقة 120ب',detail:'قيدا سماع مؤرخان بسنتي ٦٣٤هـ و٦٦٧هـ. يورد هيرشلر الجامع الأموي موضعًا لقراءة العمل.',place:'ummayad-mosque',refs:['ashBooksIdentifiers','ashBooksKallasaTrading']},
  {kind:'transfer',article:'mudarat-al-nas-laleli-3664-umayyad-hearings',title:'حفظ نسخة مداراة الناس',locator:'Laleli 3664، الأوراق 110أ–121ب',detail:'المخطوط في مجموعة لاله لي بالسليمانية. ارتبطت النسخة تاريخيًا بخزانة الأشرفية في دمشق.',place:'istanbul-suleymaniye-ashrafiyya-books',refs:['ashBooksIdentifiers','ashBooksKallasaTrading']},
  {kind:'transfer',article:'kallasa-purchase-besir-aga-194-1',title:'مجلد يحمل خبر شراء في الكلّاسة',locator:'Beşir Ağa (Eyüp) 194/1، الأوراق 1أ–28ب',detail:'يذكر قيد الشراء الكلّاسة. سنة ٦١٩هـ تاريخ إنتاج المخطوط في وصف هيرشلر، وتاريخ الشراء يحتاج إلى قراءة القيد.',place:'kallasa-book-purchase-and-auction',refs:['ashBooksKallasaTrading','ashBooksIdentifiers']},
  {kind:'transfer',article:'kallasa-ashrafiyya-book-auction-699',title:'المزاد قبالة تربة الأشرف',locator:'خبر اليونيني كما نقله هيرشلر، ص ٩٥',detail:'رواية تاريخية عن واقعة بيع في الكلّاسة سنة ٦٩٩هـ. أسماء المخطوطات المبيعة غير معيّنة في الخبر المعروض.',place:'kallasa-book-purchase-and-auction',refs:['ashBooksKallasaTrading']},
  {kind:'transfer',article:'darwishiyya-library-1917-sukkari-house-and-counts',title:'كتب جامع الدرويشية في عهدة منزلية',locator:'مسح ١٩١٧ كما نقله إيلات، ص ٥٩٣',detail:'يضع المسح مجموعة الجامع في منزل أسرة السكري ويذكر ٤٠٠ مخطوط من ١٢٠٠ كتاب. عنوان المنزل غير معيّن في الشاهد.',place:'darwishiyya-books-sukkari-custody',refs:['eilatDarwishiyyaSurvey']},
  {kind:'catalogue',article:'ashrafiyya-catalogue-safina-folio-246a-253a',title:'تصحيح ترتيب نسخة فهرس الأشرفية',locator:'Fatih 5433، الورقتان 246أ و253أ',detail:'تقابل قراءة المحقّق الموضعين لتفسير شطب قسم ثم إعادة إدراجه.',place:'istanbul-suleymaniye-ashrafiyya-books',refs:['ashBooksCatalogueForm','ashBooksCatalogueFatih']},
  {kind:'catalogue',article:'ashrafiyya-incomplete-books-seven-day-prayers',title:'ذيل النسخ الناقصة',locator:'Fatih 5433، الأوراق 266ب–270أ',detail:'يضم الذيل نسخة رابعة لعمل في أدعية أيام الأسبوع في قراءة التحقيق، وهي منفصلة عن النسخ الثلاث في متن الفهرس.',place:'istanbul-suleymaniye-ashrafiyya-books',refs:['ashBooksIncomplete']},
  {kind:'catalogue',article:'fatih-5300-4-ashrafiyya-word-puzzles-and-five-entries',title:'مخطوط الألغاز ومجموع نصوصه',locator:'Fatih 5300/4، الأوراق 89أ–118ب، الإدخال ١١١٥',detail:'تتضافر قرائن العنوان والإهداء والمجاميع في ترجيح المطابقة. محل التجليد غير معيّن.',place:'istanbul-suleymaniye-ashrafiyya-books',refs:['ashBooksIdentification','ashBooksIdentificationNotes']},
  {kind:'catalogue',article:'oriental-library-damascus-five-catalogue-sections',title:'فهرس مكتبة دمشق المقترحة',locator:'مخطط ١٩١٧ كما نقله إيلات، ص ٥٩٢–٥٩٣',detail:'خمسة أبواب في وثيقة إعداد المشروع. مراجعة قيد النسخة ضرورية لمعرفة ما دخل كل باب فعليًا.',place:'damascus-oriental-library-proposal-1917',refs:['eilatLibraryCatalogue']},
  {kind:'transfer',article:'damascus-alf-baa-al-balawi-manuscript-exhibit-2026',title:'عرض كتاب ألف باء للبلوي',locator:'تقرير ١٧ كانون الأول ٢٠٢٦، رقم الحفظ غير متاح في التقرير',detail:'المكتبة الوطنية السورية موضع العرض. يذكر التقرير العنوان والخط والألوان.',place:'asad-national-library',refs:['nationalArabicManuscriptExhibit2026']}
];
