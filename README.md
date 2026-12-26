# أرشيف مدينة دمشق

موقع عربي ثابت يضم دراسات وأسرًا وشواهد وأطلسًا عن دمشق، من المدينة القديمة إلى الأحياء الحديثة وصلاتها بالغوطة والريف.

الموقع العام هو [أرشيف دمشق](https://dr1abooda-svg.github.io/damascus-history/). يسجّل [برنامج الدفعات](program.html) الحصيلة المنشورة من أصل ١٥٠٠ دراسة موزعة على ٣٠ دفعة.

## البناء

يتطلب البناء Node.js 22 فأحدث. لا يحتاج إلى تثبيت تبعيات أو خدمة بناء مدفوعة.

```text
npm run build
npm test
```

تحرّر الدراسات وبطاقات المصادر والأسر والأماكن والأحداث في `content/archive.mjs`. يحدد `content/program.json` خطة الثلاثين دفعة. يعيد البناء إنشاء صفحات HTML وفهرس البحث وخريطتي الموقع، ويتحقق من الإحالات والروابط الداخلية وعدد الدراسات.

يُحتسب البحث عند اكتمال الخلاصة وثلاث فقرات مستقلة على الأقل مع إحالات دقيقة. تبقى بطاقات المصادر والعائلات والأماكن مستقلة عن العدد. يغطي سجل المراجعة الحقوق وخصوصية الأحياء ودقة المواقع ووحدات التاريخ. تحفظ الأصول الخاصة خارج المجلد المنشور.

## الأصول

- اللقطة الجوية وصورة بردى من مجموعة ماتسون في مكتبة الكونغرس. تسجّل كل مادة في دليل المصادر مع معرّف الحفظ وبيان الحقوق.
- مخطط ١٩٠٣ من الموسوعة البيبلية. تصف بطاقة ويكيميديا كومنز المصدر بأنه ضمن الملك العام في الولايات المتحدة.
- مرجع دوما الحديث من أرشيف دوما وفق نسبته المعلنة إلى OpenStreetMap ‏(ODbL) وGeoNames ‏(CC BY 4.0). [بيانات مرجع الطرق](https://dr1abooda-svg.github.io/douma-history/assets/map-data.js) و[الخريطة التي توضح الإسناد](https://dr1abooda-svg.github.io/douma-history/memory-compare.html).
- يضم العرض المكبّر للمدينة القديمة ثماني علامات من OpenStreetMap وGeoNames، ولكل علامة مرجع في دليل مواضع الأطلس. تشير العلامات إلى مواضع البوابات في سجل حديث.
- تبرز طبقة بردى والغوطة الأجزاء الموسومة باسم بردى في البيانات الحديثة. ويعرض دليل الفروع الضفة والوجهة في الشواهد التاريخية مع روابط إلى المواضع والدراسات.
- تعرض طبقة التجارة مقاطع حديثة من الحميدية والبزورية والعصرونية ومدحت باشا وفق OpenStreetMap ‏(ODbL). تُحفظ الإحداثيات ومعرّفات المسارات في `content/fifth-batch-markets.mjs`، ويعرض دليل الأطلس الروابط إلى مصادر المقاطع ودراسة مخطط عام ١٩١٨.
- تربط طبقة التعليم بين مدارس الصالحية والجامع المظفري. تستند علامتا الجامع والركنية إلى OpenStreetMap ‏(ODbL)، وعلامة العمرية إلى معجم المعهد الألماني للآثار ‏(CC BY). يشمل دليل الطبقة مواضع إضافية يُرجع لتعيينها إلى الدراسات ونصوص الوقف.
- يتضمن فهرس المخطوطات في مكتبة الوثائق روابط إلى أرقام الحفظ والنسخ المرقمنة وأوصاف المصادر. تُذكر مؤسسة الحفظ الحالية أو المزوّدة للنسخة الرقمية عند توافرها.

- يعرض الأطلس خريطتي آذار ١٩٣٩ وأيار ١٩٤٢ بمقياس ١:١٠٬٠٠٠. أصول معهد الشرق الأدنى الفرنسي بين نسخ المكتبة الوطنية الفرنسية، وقد صنفت ويكيميديا كومنز الورقتين ضمن الملك العام في فرنسا. تقع العلامات على النسختين المطبوعتين. [نسخة ١٩٣٩](https://commons.wikimedia.org/wiki/File:Damas_-_Dress%C3%A9%2C_dessin%C3%A9_et_publi%C3%A9_par_le_Service_G%C3%A9ographique_des_FFLL%2C_mars_1939_-_bpt6k1290543m_%281_of_2%29.jpg) · [نسخة ١٩٤٢](https://commons.wikimedia.org/wiki/File:Damas_-_Dress%C3%A9%2C_dessin%C3%A9_et_publi%C3%A9_par_le_Service_G%C3%A9ographique_des_FFLL_d'apr%C3%A8s_r%C3%A9duction_des_plans_cadastraux._Edition_de_mai_1942_-_bpt6k12905441_%281_of_2%29.jpg)

- يعرض قسم الصالحية لوحي المستعمرة الأميركية في القدس من مجموعة ماتسون بأرقام LC-DIG-matpc-07041 وLC-DIG-matpc-07042. حفظت الصورتان كما وردتا من ويكيميديا كومنز. تقتصر المحاذاة على العرض، وتُبيّن المقارنة العلامات المرجعية وأكبر فرق عندها. لوحة والتر تيرويت من TIMEA ‏(10209) وفق CC BY-SA 2.5. [بطاقة مكتبة الكونغرس](https://www.loc.gov/pictures/item/2019698766/) · [بطاقة اللوح الثاني](https://commons.wikimedia.org/wiki/File:Damascus_%28Esh-Sham%29._View_of_Damascus_from_Es-Salahiyeh_LOC_matpc.07042.jpg) · [ترخيص لوحة تيرويت](https://creativecommons.org/licenses/by-sa/2.5/)

- تعرض [مختارات الصور والوثائق](library.html#family-photo-gallery) طبعتين من متحف ريكز في الملك العام وطبعة من برنامج الإتاحة المفتوحة في متحف كليفلاند. نسخة عقد الزواج الدمشقي لعام ١٨٨٣ من مجموعة المكتبة الوطنية الإسرائيلية، محفوظة كما نُشرت برخصة [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). [بطاقة النسخة](https://commons.wikimedia.org/wiki/File:Ketubah_from_Damascus_1883.jpg)

- يعرض [أطلس امتداد العمران](atlas.html?layer=urban-growth#urban-settlement-growth) اشتقاقًا من بلاطة DLR رقم `WSFevolution_v1_36_32` برخصة CC BY 4.0. لإعادة إنتاج الصورتين وجدول المساحات، مرّر البلاطة الأصلية إلى `python scripts/prepare-settlement-grid.py WSFevolution_v1_36_32.tif` في بيئة تتضمن Pillow وNumPy. يحفظ `content/twenty-first-batch-settlement-grid.json` حدود القص ونوافذ القياس وبصمة الأصل. [البيانات والترخيص](https://catalogue.geoservice.dlr.de/web/datasets/wsf_evo)

- تقص [خرائط المياه السطحية](atlas.html#surface-water-atlas) ثلاث طبقات من بلاطة `30E_40N`، الإصدار ١٫٥. مصدر البيانات EC JRC/Google. أُعيد تلوين الفئات للعرض، وتُبيّن الجداول مساحة الخلايا بحسب خطوط العرض، مع حدود كل نافذة. لإعادة توليد الملفات من البلاطات الأصلية، شغّل `python scripts/prepare-surface-water.py path/to/tiles` في بيئة تضم Rasterio وNumPy وPillow. يتحقق البرنامج من بصمات الملفات قبل القص. [بيانات التنزيل](https://global-surface-water.appspot.com/download) · [الرخصة CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- تعرض [سلسلة التغذية الجوفية](library.html#groundwater-recharge-series) القيم التي نشرها خالد حيدر في الشكلين 9.16 و9.17، وتبيّن وحدة القياس وفترة النموذج. وانضمت إلى سجل المياه صورة بردى من يوميات أندرو إدوارد برين، المنشورة سنة ١٩٠٦ والمصنّفة ضمن الملك العام. [بطاقة الصورة](https://commons.wikimedia.org/wiki/File:Damascus_barada_1906.jpg)
- تضم [صور المعالم المتغيرة](library.html#changed-landmark-photos) لقطة يلبغا أثناء الإنشاء من upyernoz برخصة CC BY 2.0، وصورة الواجهة لعمر الحافظ برخصة CC BY-SA 3.0، وصورتَي تنكز وبوابة قصر الحير الغربي في المتحف الوطني لديك أوسمان برخصة CC BY-SA 4.0. حُفظت النسخ المحجمة كما وفرتها ويكيميديا، دون قصّ. وتُعرض صورة الجسر بحسب بيان الملك العام في بطاقتها مع التنبيه إلى عدم حسم تاريخ اللقطة. [بطاقة الجسر](https://commons.wikimedia.org/wiki/File:VictoriaBridgeHotelDamascus.jpg) · [بطاقة بوابة قصر الحير الغربي](https://commons.wikimedia.org/wiki/File:Damascus_National_Museum_Qasr_al-Heir_al-Gharbi_%28gateway%29_7762.jpg)

- تعرض [خريطة وصلات التجارة](atlas.html#outside-trade-geographic) مراكز المدن من GeoNames وفق CC BY 4.0، مع خلفية يابسة من Natural Earth ‏(الملك العام). تصل الخطوط بين المواضع الواردة في الدراسات. لإعادة تجهيز الخلفية من إصدار ٥٫١٫٢، شغّل `node scripts/prepare-trade-coast.mjs path/to/ne_50m_land.geojson`. يتحقق البرنامج من بصمة الأصل. وتعرض [صور السكة](library.html#outside-trade-rail-photos) لوحة جسر الجلالة المنسوبة إلى أدريان بونفيس، ضمن الملك العام بحسب بطاقة الصورة. [بيانات Natural Earth](https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-land/) · [بطاقة الصورة](https://commons.wikimedia.org/wiki/File:Viaduc_du_Djellala_(Beyrouth-Damas).jpeg)

- يبيّن [أطلس المؤسسات الدينية](atlas.html#worship-region-atlas) مواضع بعض المباني ومراكز البلدات، ويصل كل موضع إلى مصدر إحداثياته. تضم [صور الأديرة](library.html#worship-restoration-photos) أصل صورة صيدنايا من Jerzy Strzelecki وفق [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) وأصل صورة مار تقلا من Bernard Gagnon وفق [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). تحفظ المكتبة الملفين كما نُشرا، وتورد تاريخ اللقطة والموضع والمصدر في كل بطاقة.

## النشر والقياس

يبني المحرر الموقع محليًا، ثم ينشر فرع main في GitHub Pages من جذر المستودع. تبقى أصول العمل الخاصة والنسخ الاحتياطية خارج المستودع العام.

يحتوي `content/public.json` على معرّف القياس العام للخاصية القياسية في Google Analytics، ومعرّف Cloudflare Web Analytics لنطاق GitHub Pages المشترك، ووسم إثبات ملكية المسار في Search Console. يحمل تقرير Cloudflare زيارات الأرشيف تحت المسار `/damascus-history/`. يبدأ قياس الزيارات العامة بعد موافقة القارئ، ويمكنه سحبها من إعدادات الخصوصية. تظل رموز دخول الحساب والمفاتيح والأسرار خارج المشروع.

يُنشأ لكل إصدار ملف ZIP وحزمة Git خارج النشر، ويُسجّل معرّف الالتزام وبصمات SHA-256 وتُجرّب الاستعادة في مجلد مستقل.
