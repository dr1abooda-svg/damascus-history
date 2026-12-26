export const craftSupplyKinds = [
  ['materials','الخامات والخيوط'],
  ['production','الطباعة والتطريز والنسج'],
  ['markets','البيع والعرض']
];

export const craftSupplyRows = [
  {kind:'materials',article:'aghabani-damascus-rose-silk-and-linen-bases',title:'قماش الروز للتطريز',year:'٢٠٠٢',stages:[
    {label:'نسيج قماش الروز من القز'},{label:'تطريزه في بيوت دوما',place:'douma-aghabani-households'}
  ],ref:'aghabaniSyria2002'},
  {kind:'materials',article:'brocade-thread-twisting-aleppo-to-ghouta',title:'خيط البروكار',year:'توثيق فلورانس أوليفري',stages:[
    {label:'فتل الخيط عند البرّام في حلب'},{label:'صباغته عند أبي العز في الغوطة',place:'abu-al-izz-brocade-dye-ghouta'}
  ],ref:'silkAleppoTwisting'},
  {kind:'materials',article:'damascus-ali-bey-textile-warehouses-and-origins',title:'الحرير الخام والقطن في وصف علي بك',year:'نحو ١٨٠٧',stages:[
    {label:'بعض الحرير من نواحي دمشق والقطن وارد من خارجها'},{label:'النسج والتخزين في دمشق',place:'damascus-silk-textile-warehouses-1807'}
  ],ref:'silkAliBeyWarehouses'},
  {kind:'production',article:'aghabani-blocks-and-motif-transfer-testimonies',title:'القالب الخشبي في عمل دبّانة',year:'٢٠٢٥',stages:[
    {label:'طباعة الرسم بالقالب',place:'damascus-aghabani-printing-and-finishing'},{label:'تسليم القماش المطبوع إلى المطرّزات'}
  ],ref:'aghabaniDabbane2025'},
  {kind:'production',article:'aghabani-finishing-blue-guide-wash-and-press',title:'تشطيب قطعة الأغباني',year:'وصف الأرشيف السوري للتراث',stages:[
    {label:'عودة القماش بعد التطريز'},{label:'إزالة الأثر الإرشادي بالغسل والتجفيف والكَي',place:'damascus-aghabani-printing-and-finishing'}
  ],ref:'aghabaniFinishing'},
  {kind:'production',article:'aghabani-hijazi-jeroudi-hope-threads',title:'عمل أسرة حجازي والجيرودي',year:'شهادة مشروع خيوط الأمل',stages:[
    {label:'طباعة التصاميم على القماش عند سامية الجيرودي'},{label:'التطريز عند سمية حجازي وسهام الجيرودي',place:'douma-aghabani-households'}
  ],ref:'aghabaniHijaziJeroudi'},
  {kind:'production',article:'damascus-silk-bobbins-warper-and-loom-setters',title:'الخيط المصبوغ والسدى',year:'توثيق فلورانس أوليفري',stages:[
    {label:'عودة الخيط المصبوغ إلى المعمل'},{label:'لفّه على البكرات وإعداده على المسدّاية وتركيبه على النول'}
  ],ref:'silkAleppoTwisting'},
  {kind:'production',article:'nseiri-khawsh-al-hakim-copper-and-inlay',title:'صفائح ورشة سيون نسيري',year:'شهادة موريس نسيري',stages:[
    {label:'إعداد صفائح النحاس في حوش الحكيم',place:'nseiri-khawsh-al-hakim-workshop'},{label:'تنزيل الفضة على الصفائح على أيدي عاملات في الورشة'}
  ],ref:'metalNseiriKataf'},
  {kind:'markets',article:'aghabani-douma-hamidiyya-and-harir-deliveries',title:'بيع مطرّزات دوما',year:'ذاكرة الحرفة في محاضرة ٢٠٢٦',stages:[
    {label:'المشغولات المطرزة في دوما',place:'douma-aghabani-households'},{label:'تجار سوق الحميدية',place:'suq-hamidiyya'},{label:'تجار سوق الحرير',place:'aghabani-silk-souq-sales'}
  ],ref:'aghabaniBarhoum2026'},
  {kind:'markets',article:'damascus-silk-souq-al-shamiyya-mecca',title:'الحرير في موسم الحج',year:'مطلع القرن التاسع عشر',stages:[
    {label:'منسوجات من دمشق',place:'damascus'},{label:'دكاكين سوق الشامية في مكة زمن الحج'}
  ],ref:'silkBurckhardtMecca'},
  {kind:'markets',article:'damascus-straight-street-storerooms-and-yarn-buyers',title:'مخازن الشارع المستقيم',year:'مشاهدة مطلع تسعينيات القرن التاسع عشر',stages:[
    {label:'الورش والمخازن على الشارع المستقيم',place:'straight-street-weaving-stores'},{label:'بيع بضائع المخازن في السوق'}
  ],ref:'silkTerhuneStores'},
  {kind:'markets',article:'aghabani-hama-printed-cloth-damascus-merchant',title:'القماش المطبوع من حماة',year:'شهادة التاجر حسن دهبي',stages:[
    {label:'نسيج مطبوع من حماة'},{label:'تداول الأقمشة في دمشق',place:'damascus'}
  ],ref:'textilePermanentDye'},
  {kind:'markets',article:'zarda-midhat-copper-workshop-and-azm-display',title:'عرض نقش أيمن زردة',year:'تموز ٢٠٢٦، عرض للحرفة',stages:[
    {label:'عمل الحرفي في سوق مدحت باشا',place:'zarda-copper-workshop-midhat'},{label:'عرض النقش في قصر العظم',place:'azm-palace-damascus'}
  ],ref:'metalZardaAzm2026'},
  {kind:'materials',article:'damascus-adra-sand-glass-makers-qasimi',title:'رمل أفران الزجاج',year:'أواخر العهد العثماني',stages:[
    {label:'الرمل من مغارات جبل عذرا',place:'jabal-adhra-glass-sand'},{label:'تجهيز مادة الأفران عند زجّاجي دمشق',place:'damascus'}
  ],ref:'glassCraftsDamascus'},
  {kind:'materials',article:'damascus-glass-cullet-from-bottlers-and-glaziers',title:'تجميع كِسَر الزجاج',year:'السبعينيات',stages:[
    {label:'مصانع المشروبات والزجّاجون وجامعو الكِسر'},{label:'توريد الزجاج لإعادة صهره في ورش دمشق',place:'damascus'}
  ],ref:'glassCulletShaddoud'},
  {kind:'materials',article:'ghouta-alaja-local-weft-and-imported-yarn',title:'خيط لُحمة العلاجة',year:'ثلاثينيات القرن التاسع عشر',stages:[
    {label:'الغزل المحلي في قرى الغوطة قبل دخول الخيط المستورد',place:'ghouta-alaja-yarn-supply'},{label:'النسج في دمشق بخيط محلي أو مستورد بحسب الفترة',place:'damascus'}
  ],ref:'craftAlajaOxford'},
  {kind:'materials',article:'qalamoun-madder-roots-damascus-dye-works',title:'الفوّة للصبغة الحمراء',year:'القرن التاسع عشر',stages:[
    {label:'زراعة الفوّة في القلمون، وطحن قسم من الجذور في الغوطة',place:'qalamoun-fuwa-damascus-dye-supply'},{label:'استعمال قسم من المحصول لدى صبّاغي دمشق',place:'damascus'}
  ],ref:'craftMadderOxford'},
  {kind:'materials',article:'damascus-oud-walnut-wood-east-ghouta-supply',title:'مورد الجوز لآلة العود',year:'شهادة علي خليفة سنة ٢٠١٧',stages:[
    {label:'خشب الجوز من الغوطة الشرقية',place:'ghouta'},{label:'تجهيزه لصناعة العود في دمشق',place:'damascus'}
  ],ref:'craftOudWalnut2017'},
  {kind:'production',article:'douma-aghabani-machine-repair-bunduqji',title:'صيانة ماكينات الأغباني',year:'رواية أحمد برهوم المنشورة في ٢٠٢٦',stages:[
    {label:'ورش البندقجي والماكنجي',place:'douma-aghabani-machine-repair'},{label:'دعم استعمال الماكينات في عمل الأغباني في دوما',place:'douma-aghabani-households'}
  ],ref:'aghabaniBarhoum2026'},
  {kind:'production',article:'damascus-qamarji-stucco-and-coloured-glass',title:'تصنيع القمرية',year:'قاموس الصناعات الشامية',stages:[
    {label:'تقطيع الزجاج الملون'},{label:'تركيبه في إطار جبسي في ورشة القمرجي',place:'damascus-qamarji-workshops'}
  ],ref:'glassQamarjiQasimi'},
  {kind:'production',article:'damascus-intarsia-wood-restoration-and-orders',title:'تطعيم الأثاث بحسب الطلب',year:'معاينة يوهانس كالتر',stages:[
    {label:'طلب صيانة الأثاث أو صنعه وفق رسم'},{label:'تشكيل وحدات التطعيم في ورشة دمشقية',place:'damascus'}
  ],ref:'woodIntarsiaKalter'},
  {kind:'markets',article:'damascus-glass-jars-to-market-matson-1938',title:'نقل جرار الزجاج',year:'يوميات مصورة سنة ١٩٣٨',stages:[
    {label:'صناعة الجرار في دمشق',place:'damascus'},{label:'نقلها إلى السوق كما يصف فهرس الصورة'}
  ],ref:'glassCraftsDamascus'},
  {kind:'markets',article:'damascus-candlesticks-1293-order-and-quantity',title:'طلب شمعدانات للقاهرة',year:'١٢٩٣م، طلب توريد',stages:[
    {label:'١٥٠ شمعدانًا من دمشق في نص الطلب',place:'damascus-medieval-signed-metalwork'},{label:'القاهرة، جهة الإرسال المطلوبة'}
  ],ref:'craftMamlukOrders1293'},
  {kind:'markets',article:'damascus-kasirat-lajin-candlestick-cairo-128',title:'شمعدان لاجين',year:'٦٩٧هـ، رقم الحفظ ١٢٨',stages:[
    {label:'صنع علي بن كسيرات الشمعدان في دمشق',place:'damascus-medieval-signed-metalwork'},{label:'تكليف يخص جامع ابن طولون في القاهرة'}
  ],ref:'craftKasiratLajinCommission'}
];
