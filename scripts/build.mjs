import { readFile, mkdir, writeFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';
import { articles, sources, places, events, eras, families } from '../content/archive.mjs';
import { gateCoordinates } from '../content/third-batch-walls.mjs';
import { baradaWayIds, riverBranches } from '../content/fourth-batch-rivers.mjs';
import { cityWaterCoordinates } from '../content/fourth-batch-city-water.mjs';
import { marketCoordinates, marketWalkways } from '../content/fifth-batch-markets.mjs';
import { domesticHouseCoordinates } from '../content/eighth-batch-domestic-craft.mjs';
import { hejazStationCoordinates } from '../content/ninth-batch-hejaz-stations.mjs';
import { westernRailPhotos } from '../content/ninth-batch-western-rail.mjs';
import { mandateMapSheets } from '../content/ninth-batch-mandate-maps.mjs';
import { railRecoveryRows } from '../content/ninth-batch-rail-recovery.mjs';
import { censusComparisons } from '../content/tenth-batch-census.mjs';
import { mobilityComparisons } from '../content/tenth-batch-mobility.mjs';
import { settlementRegister } from '../content/tenth-batch-settlement-records.mjs';
import { hillsideViewPlates, hillsideViewControls, hillsideRegistration } from '../content/eleventh-batch-hillside-views.mjs';
import { courtNamePlaces, courtNameStudies } from '../content/twelfth-batch-court-names.mjs';
import { register56Cases, register56Places, register56Studies } from '../content/twelfth-batch-register-56.mjs';
import { buildingUsePlaces, buildingUseStudies } from '../content/thirteenth-batch-building-uses.mjs';
import { bathHistoryCoordinates, bathHistoryPlaces, bathHistoryStudies } from '../content/thirteenth-batch-baths.mjs';
import { bathRestorationPlaces, bathRestorationStudies } from '../content/thirteenth-batch-bath-restoration.mjs';
import { conservationCoordinates, conservationStudies } from '../content/thirteenth-batch-conservation.mjs';
import { millPlaces, millStudies } from '../content/fourteenth-batch-watermills.mjs';
import { orchardPlaces, orchardStudies, waterEstateRows as damascusEstateRows } from '../content/fourteenth-batch-orchards.mjs';
import { millSitePlaces, millSiteStudies } from '../content/fourteenth-batch-mill-sites.mjs';
import { ghoutaEstatePlaces, ghoutaEstateStudies, ghoutaEstateRows } from '../content/fourteenth-batch-ghouta-estates.mjs';
import { aghabaniPlaces, aghabaniStudies } from '../content/fifteenth-batch-aghabani.mjs';
import { silkSupplyPlaces, silkSupplyStudies } from '../content/fifteenth-batch-silk-supplies.mjs';
import { metalworkPlaces, metalworkStudies } from '../content/fifteenth-batch-metalwork.mjs';
import { glassWoodPlaces, glassWoodStudies } from '../content/fifteenth-batch-glass-and-wood.mjs';
import { craftWorkshopPlaces, craftWorkshopStudies } from '../content/fifteenth-batch-craft-workshops.mjs';
import { craftSupplyKinds, craftSupplyRows } from '../content/fifteenth-batch-craft-register.mjs';
import { ashrafiyyaBookPlaces, ashrafiyyaBookStudies } from '../content/sixteenth-batch-ashrafiyya.mjs';
import { libraryInstitutionPlaces, libraryInstitutionStudies } from '../content/sixteenth-batch-library-institutions.mjs';
import { qubbaCirculationPlaces, qubbaCirculationStudies } from '../content/sixteenth-batch-qubba-circulation.mjs';
import { mibradCirculationPlaces, mibradCirculationStudies } from '../content/sixteenth-batch-mibrad-circulation.mjs';
import { rifaiyaCirculationStudies } from '../content/sixteenth-batch-rifaiya-circulation.mjs';
import { commerceCourtPlaces, commerceCourtStudies } from '../content/seventeenth-batch-commercial-court.mjs';
import { municipalityCouncilPlaces, municipalityCouncilStudies } from '../content/seventeenth-batch-municipal-council.mjs';
import { civicJurisdictionPlaces, civicJurisdictionStudies } from '../content/seventeenth-batch-civic-jurisdiction.mjs';
import { judicialRecoveryPlaces, judicialRecoveryStudies } from '../content/seventeenth-batch-judicial-recovery.mjs';
import { damascusSulhPlaces, damascusSulhStudies } from '../content/seventeenth-batch-sulh-and-waqf.mjs';
import { mandateCadastrePlaces, mandateCadastreStudies } from '../content/seventeenth-batch-mandate-cadastre.mjs';
import { municipalCourtKinds, municipalCourtRows } from '../content/seventeenth-batch-municipal-court-register.mjs';
import { manuscriptProvenanceKinds, manuscriptProvenanceRows } from '../content/sixteenth-batch-manuscript-register.mjs';
import { coffeePlaces, coffeeStudies, coffeeCoordinates } from '../content/eighteenth-batch-coffeehouses.mjs';
import { performancePlaces, performanceStudies } from '../content/eighteenth-batch-performance.mjs';
import { foodPlaces, foodStudies } from '../content/eighteenth-batch-pantry.mjs';
import { exhibitPlaces, exhibitStudies } from '../content/eighteenth-batch-food-and-museum.mjs';
import { householdFoodPlaces, householdFoodStudies, householdFoodCoordinates } from '../content/eighteenth-batch-household-food.mjs';
import { seasonPlaces, seasonStudies } from '../content/eighteenth-batch-ramadan-season.mjs';
import { tramEvidenceStudies } from '../content/nineteenth-batch-tram-records.mjs';
import { medicalSchoolStudies } from '../content/nineteenth-batch-medical-school.mjs';
import { tramTraceStudies } from '../content/nineteenth-batch-tram-traces.mjs';
import { hospitalHistoryStudies, hospitalHistoryCoordinates } from '../content/nineteenth-batch-hospital-history.mjs';
import { hospitalServiceStudies } from '../content/nineteenth-batch-hospital-services.mjs';
import { tramMedicalKinds, tramMedicalRows, tramMedicalAtlasGroups } from '../content/nineteenth-batch-evidence-register.mjs';
import { familyPhotographyStudies } from '../content/twentieth-batch-photographic-memory.mjs';
import { migrationAlbumStudies } from '../content/twentieth-batch-migration-albums.mjs';
import { photoAndOralStudies, photoMemoryGallery } from '../content/twentieth-batch-photo-oral-collections.mjs';
import { photoClosingStudies } from '../content/twentieth-batch-photo-memory-completion.mjs';
import { planningEdgeStudies, planningEdgeCoordinates, settlementYears } from '../content/twenty-first-batch-planning-edge.mjs';
import { edgeNeighborhoodStudies } from '../content/twenty-first-batch-neighborhoods.mjs';
import { urbanEdgeKinds, urbanEdgeRows } from '../content/twenty-first-batch-evidence-register.mjs';
import { edgeCompletingStudies, edgeCompletingEvidence } from '../content/twenty-first-batch-edge-completion.mjs';
import { householdWaqfStudies, householdWaqfEvidence, householdWaqfKinds, householdWaqfStatuses } from '../content/twenty-second-batch-household-waqf.mjs';
import { craftFamilyStudies, craftFamilyEvidence, craftFamilyKinds } from '../content/twenty-second-batch-craft-families.mjs';
import { vanishedLandmarkStudies, vanishedLandmarkEvidence, vanishedLandmarkKinds, vanishedLandmarkStatuses, vanishedLandmarkCoordinates, vanishedLandmarkPhotos } from '../content/twenty-third-batch-vanished-landmarks.mjs';
import { landmarkTransferStudies, landmarkTransferEvidence, landmarkTransferCoordinates, landmarkTransferPhotos } from '../content/twenty-third-batch-landmark-transfers.mjs';

import { waterChangeStudies, waterChangeEvidence, waterChangeKinds, waterChangeScopes, waterChangeCoordinates, waterChangeAtlasGroups, waterChangePhotos, modelRecharge } from '../content/twenty-fourth-batch-water-change.mjs';

import { priorityFamilyGroups, priorityFamilyRelations } from '../content/priority-damascus-families.mjs';
import { kinshipTracks, kinshipGrades, kinshipReview } from '../content/priority-kinship-review.mjs';
import { surfaceWaterStudies, surfaceWaterEvidence, surfaceWaterLayers, surfaceWaterWindows, surfaceAtlas } from '../content/twenty-fourth-batch-surface-water.mjs';

import { outsideTradeStudies, outsideTradeEvidence, outsideTradeKinds, outsideTradeScopes, outsideTradePaths, outsideTradeGrain1910, outsideTradeFamilyLinks } from '../content/twenty-fifth-batch-outside-trade.mjs';

import { tradeCompletionStudies, tradeCompletionEvidence, tradeCompletionPhotos, tradeMapCenters, tradeMapConnections } from '../content/twenty-fifth-batch-trade-rail-and-customs.mjs';

import { worshipSchoolStudies, worshipSchoolEvidence, worshipSchoolKinds, worshipSchoolAtlasGroups } from '../content/twenty-sixth-batch-worship-and-schools.mjs';

import { worshipRestorationStudies, worshipRestorationEvidence, worshipRestorationAtlasGroups, worshipRegionalMarkers, worshipRestorationPhotos } from '../content/twenty-sixth-batch-worship-and-restoration.mjs';

import { politicalTransitionStudies, politicalTransitionEvidence, politicalTransitionKinds, politicalTransitionScopes, politicalAtlasGroups, politicalTransitionPhotos } from '../content/twenty-seventh-batch-political-transitions.mjs';

import { civicCompletionStudies, civicCompletionEvidence, civicCompletionAtlasGroups, civicFamilyRelations } from '../content/twenty-seventh-batch-civic-completion.mjs';

import { mediaCultureStudies, mediaCultureEvidence, mediaCultureKinds, mediaCultureAtlasGroups, mediaCultureCoordinates, mediaCultureFamilyRelations } from '../content/twenty-eighth-batch-media-culture.mjs';

import { cultureCompletionStudies, cultureCompletionEvidence, cultureCompletionAtlasGroups, cultureCompletionCoordinates, cultureCompletionPhotos } from '../content/twenty-eighth-batch-cultural-circulation.mjs';

import { streetServiceStudies, streetServiceEvidence, streetServiceKinds, streetServiceStages, streetServiceAtlasGroups, streetServiceCoordinates, streetServiceAliases, streetServiceRoutes, streetServicePhotos } from '../content/twenty-ninth-batch-street-services.mjs';

const allMediaCultureStudies=[...mediaCultureStudies,...cultureCompletionStudies];
const allMediaCultureEvidence=[...mediaCultureEvidence,...cultureCompletionEvidence];
const allMediaCultureAtlasGroups=[...mediaCultureAtlasGroups,...cultureCompletionAtlasGroups];
const allMediaCultureCoordinates={...mediaCultureCoordinates,...cultureCompletionCoordinates};
const allPoliticalStudies=[...politicalTransitionStudies,...civicCompletionStudies];
const allPoliticalEvidence=[...politicalTransitionEvidence,...civicCompletionEvidence];
const allPoliticalAtlasGroups=[...politicalAtlasGroups,...civicCompletionAtlasGroups];
const allWorshipStudies=[...worshipSchoolStudies,...worshipRestorationStudies];
const allWorshipEvidence=[...worshipSchoolEvidence,...worshipRestorationEvidence];
const allWorshipAtlasGroups=[...worshipSchoolAtlasGroups,...worshipRestorationAtlasGroups];
const fullOutsideTradeEvidence=[...outsideTradeEvidence,...tradeCompletionEvidence];
import { returnStudies, returnEvidence, returnKinds, returnCoordinates, returnAtlasGroups } from '../content/thirtieth-batch-return-and-diaspora.mjs';

const archiveFamilyRelations=[...priorityFamilyRelations,...outsideTradeFamilyLinks,...civicFamilyRelations,...mediaCultureFamilyRelations];
const fullWaterChangeEvidence = [...waterChangeEvidence,...surfaceWaterEvidence];
const changedLandmarkEvidence = [...vanishedLandmarkEvidence,...landmarkTransferEvidence];
const changedLandmarkCoordinates = {...vanishedLandmarkCoordinates,...landmarkTransferCoordinates};
const changedLandmarkPhotos = [...vanishedLandmarkPhotos,...landmarkTransferPhotos];
import { photoEvidenceKinds, photoEvidenceRows, photoEvidenceAtlasGroups } from '../content/twentieth-batch-evidence-register.mjs';
import { foodAndPerformanceKinds, foodAndPerformanceRows } from '../content/eighteenth-batch-evidence-register.mjs';
import { receptionRoomPhotos } from '../content/eighth-batch-reception-rooms.mjs';
import { salihiyyaSchoolCoordinates } from '../content/sixth-batch-salihiyya.mjs';
import { provincialDistanceRows } from '../content/seventh-batch-provincial-directory.mjs';
import { changedProvincialHours, comparativeLocalHours } from '../content/seventh-batch-directory-comparison.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const plan = JSON.parse(await readFile(join(root,'content/program.json'),'utf8'));
const config = JSON.parse(await readFile(join(root,'content/public.json'),'utf8'));
const base = new URL(config.base);
const by = (items,id) => items.find(item => item.id === id);
const ar = n => new Intl.NumberFormat('ar-SY',{useGrouping:false}).format(n);
const safe = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const known = new Map(eras);
const link = (href,title) => '<a href="'+safe(href)+'">'+safe(title)+'</a>';
const pArticle = id => 'studies/'+id+'.html';
const pFamily = id => 'families/'+id+'.html';
const nav = [['index.html','الرئيسية'],['archive.html','الموسوعة'],['families.html','العائلات'],['atlas.html','الأطلس'],['sources.html','المصادر'],['search.html','البحث']];
const output = new Map();

function shell(path,title,main,{description='دراسات وخرائط ومصادر عن مدينة دمشق وأحيائها وعائلاتها.',indexable=true,bodyClass=''}={}) {
  const prefix = path.includes('/') ? '../' : './';
  const headTitle = path === 'index.html' ? 'أرشيف مدينة دمشق' : title+' | أرشيف مدينة دمشق';
  const canon = new URL(path === 'index.html' ? '' : path,base);
  const verify = config.searchConsole && path === 'index.html' ? '<meta name="google-site-verification" content="'+safe(config.searchConsole)+'">' : '';
  return '<!doctype html>\n<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+safe(headTitle)+'</title><meta name="description" content="'+safe(description)+'"><meta name="referrer" content="strict-origin-when-cross-origin">'+verify+(indexable?'':'<meta name="robots" content="noindex,follow">')+'<link rel="canonical" href="'+safe(canon)+'"><link rel="stylesheet" href="'+prefix+'assets/site.css"><script src="'+prefix+'assets/site.js" defer></script><script src="'+prefix+'assets/metrics-config.js" defer></script><script src="'+prefix+'assets/metrics.js" defer></script></head><body class="'+safe(bodyClass)+'" data-root="'+prefix+'" data-page="'+safe(path)+'"><a class="skip" href="#content">انتقل إلى المحتوى</a><header class="top"><div class="wrap"><a class="brand" href="'+prefix+'index.html">أرشيف دمشق</a><nav aria-label="التنقل الرئيسي">'+nav.map(([href,label])=>'<a href="'+prefix+href+'"'+(path===href?' aria-current="page"':'')+'>'+label+'</a>').join('')+'</nav></div></header><main id="content">'+main+'</main><footer><div class="wrap">'+[['timeline.html','الخط الزمني'],['library.html','مكتبة الوثائق'],['program.html','سجل الدفعات'],['about.html','المنهجية والخصوصية'],['corrections.html','التصحيحات'],['saved.html','المحفوظات']].map(([h,t])=>link(prefix+h,t)).join('')+'<button data-privacy hidden type="button">خيارات القياس</button></div></footer><dialog id="privacy"><h2>خيارات قياس الزيارات</h2><p>يمكن السماح بقياس استخدام الموقع أو رفضه. تستطيع تغيير الاختيار من أسفل الصفحة.</p><div class="actions"><button class="button" value="yes">أوافق</button><button class="action" value="no">أرفض</button></div></dialog></body></html>\n';
}
function page(file,title,body,opts={}) {
  const main = opts.landing ? body : '<div class="wrap page"><h1>'+safe(title)+'</h1>'+body+'</div>';
  output.set(file,{html:shell(file,title,main,opts),indexable:opts.indexable!==false});
}
function paragraph(str){return '<p>'+safe(str)+'</p>'}
function searchBox(cls='search-inline'){return '<form class="'+cls+'" action="search.html" method="get" role="search"><label class="skip" for="search-home">ابحث في الأرشيف</label><input type="search" id="search-home" name="q" placeholder="اسم حارة أو عائلة أو وثيقة" required><button type="submit">بحث</button></form>'}
function listing(title, url, text, metadata='') {
  return '<article class="listing">'+(metadata?'<span class="kicker">'+safe(metadata)+'</span>':'')+'<h3>'+link(url,title)+'</h3>'+paragraph(text)+'</article>';
}
function selection(name,label,values,allowAll=true) {
  const all = allowAll?'<option value="">الكل</option>':'';
  return '<label>'+safe(label)+'<select name="'+name+'">'+all+values.map(([v,t])=>'<option value="'+safe(v)+'">'+safe(t)+'</option>').join('')+'</select></label>';
}
function refLinks(ids,prefix=''){
  return ids.map(id=>'<a class="citation" href="'+prefix+'sources.html#'+safe(id)+'">'+safe(sources[id][0])+'</a>').join('');
}
function paragraphRefs(item){return '<p>'+safe(item[0])+' '+refLinks(item[1],'../')+'</p>'}
function galleryPicture(img,alt,cap,ref){
  return '<figure><img loading="lazy" src="assets/'+safe(img)+'" alt="'+safe(alt)+'"><figcaption>'+safe(cap)+' '+link('sources.html#'+ref,'بطاقة المصدر')+'</figcaption></figure>';
}
function recordingActions(title){
  return '<div class="actions"><button class="action" data-save="'+safe(title)+'">احفظ هذه الصفحة</button><button class="action" data-cite="'+safe(title)+'">انسخ الاستشهاد</button></div><p aria-live="polite" data-message></p>';
}

page('index.html','أرشيف مدينة دمشق','<section class="hero"><div class="wrap hero-grid"><div class="hero-text"><h1>أرشيف مدينة<br>دمشق</h1><p>تاريخ المدينة من الحارة والبيت إلى الغوطة، في دراسات وخرائط ووثائق يمكن الرجوع إلى شواهدها.</p>'+searchBox()+'</div><figure><img src="assets/damascus-aerial.jpg" width="1024" height="757" alt="صورة جوية تاريخية تظهر أبنية دمشق الكثيفة والأراضي الزراعية المحيطة بها"><figcaption>'+link('sources.html#aerial','دمشق من الجو، مجموعة ماتسون في مكتبة الكونغرس')+'</figcaption></figure></div></section><div class="wrap section"><div class="channels"><a href="archive.html"><h2>الموسوعة</h2><span>الدراسات والأحياء والحقب</span></a><a href="families.html"><h2>العائلات</h2><span>الأسماء والفروع وشواهد الصلة بالمدينة</span></a><a href="atlas.html"><h2>الأطلس</h2><span>مواضع دمشق وخرائط الغوطة</span></a></div></div><section class="band"><div class="wrap section"><h2>من دراسات الأرشيف</h2><div class="listings">'+articles.filter(a=>a.featured).map(a=>listing(a.title,pArticle(a.id),a.summary,known.get(a.era))).join('')+'</div><a href="archive.html">جميع الدراسات المنشورة</a></div></section><section class="wrap section"><h2>سجل النشر</h2><p class="lead">يضم الأرشيف '+ar(articles.length)+' دراسة منشورة و'+ar(families.length)+' ملفّات عائلية. يسجل برنامج النشر الموضوعات المقترحة وحصيلة كل دفعة.</p><a href="program.html">افتح سجل الدفعات</a></section>',{landing:true});

page('archive.html','الموسوعة','<p class="lead">اقرأ خلاصة الدراسة أو تابع البحث وإحالاته، وصفِّ النتائج بالحقبة والموضوع.</p><form data-filter="articles" class="toolbar">'+selection('era','الحقبة',eras)+selection('axis','المحور',plan.subjects.map(([t])=>[t,t]))+'<button type="reset" class="action">مسح المرشّحات</button></form><p data-filter-status aria-live="polite"></p><div class="listings" data-results>'+articles.map(a=>'<div data-era="'+safe(a.era)+'" data-axis="'+safe(a.axis)+'">'+listing(a.title,pArticle(a.id),a.summary,known.get(a.era))+'</div>').join('')+'</div>');

for (const a of articles) {
  const featuredPhoto=[...photoMemoryGallery,...changedLandmarkPhotos,...waterChangePhotos,...tradeCompletionPhotos,...worshipRestorationPhotos,...politicalTransitionPhotos,...cultureCompletionPhotos,...streetServicePhotos].find(photo=>photo.article===a.id);
  const rechargeLink=[modelRecharge.monthlyStudy,modelRecharge.annualStudy].includes(a.id)?'<p>'+link('../library.html#groundwater-recharge-series','قارن القيم في الجدولين')+'</p>':'';
  const waterMapLink=a.batch===24&&a.paragraphs.some(([,refs])=>refs.some(ref=>ref.startsWith('jrcDamascus')))?'<p>'+link('../atlas.html#surface-water-atlas','خرائط رصد المياه السطحية')+'</p>':'';
  const tradeMapLink=a.batch===25?'<p>'+link('../atlas.html#outside-trade-geographic','خريطة وصلات دمشق التجارية')+'</p>':'';
  const worshipSchoolLink=a.batch===26?'<p>'+link('../atlas.html#worship-school-atlas','دليل مؤسسات العبادة والتعليم')+'</p>':'';
  const politicalRegisterLink=a.batch===27?'<p>'+link('../library.html#political-transitions-register','سجل شواهد التحولات السياسية')+' · '+link('../atlas.html#political-transitions-atlas','المواضع العامة في الأطلس')+'</p>':'';
  const mediaCultureLink=a.batch===28?'<p>'+link('../library.html#media-culture-register','سجل الصحافة والفنون والرياضة')+' · '+link('../atlas.html#media-culture-atlas','مواضع الفنون والرياضة')+'</p>':'';
  const returnLink=a.batch===30?'<p>'+link('../library.html#return-diaspora-register','سجل العودة والشتات')+' · '+link('../program.html#batch-30','دراسات الدفعة الثلاثين')+'</p>':'';
  const streetServiceLink=a.batch===29?'<p>'+link('../library.html#street-service-register','سجل المرافق وأسماء الشوارع')+' · '+link('../atlas.html#street-service-atlas','محاور الشارع في الأطلس')+'</p>':'';
  const grainTableLink=a.id===outsideTradeGrain1910.article?'<p>'+link('../library.html#grain-estimates-1910','قارن تقديرات الحبوب في الجدول')+'</p>':'';
  const assoc = (label,items,find,href)=>items?.length?'<h3>'+label+'</h3><ul>'+items.map(id=>'<li>'+link('../'+href(id),find(id).title)+'</li>').join('')+'</ul>':'';
  page(pArticle(a.id),a.title,'<div class="study"><div class="meta"><span>'+safe(known.get(a.era))+'</span><span>'+safe(a.axis)+'</span><span>الدفعة '+ar(a.batch)+'</span></div>'+recordingActions(a.title)+'<section id="reading"><h2>خلاصة الدراسة</h2>'+paragraph(a.summary)+(featuredPhoto?'<p>'+link('../library.html#photo-'+a.id,'شاهد النسخة المصورة')+'</p>':'')  +rechargeLink+waterMapLink+grainTableLink+tradeMapLink+worshipSchoolLink+politicalRegisterLink+mediaCultureLink +streetServiceLink+returnLink+'</section><section id="study"><h2>الدراسة والشواهد</h2>'+a.paragraphs.map((r,i)=>'<div id="p-'+(i+1)+'">'+paragraphRefs(r)+'</div>').join('')+'</section><section><h2>مواد متصلة</h2>'+assoc('العائلات',a.families,id=>by(families,id),pFamily)+assoc('الأماكن',a.places,id=>by(places,id),id=>'atlas.html?place='+id+'#place-'+id)+'<a href="../corrections.html">إعداد تصحيح</a></section></div>',{description:a.summary});
}

const familyGuideGroups=[...priorityFamilyGroups,['الهجرة وتداول المعرفة في دمشق وعمّان',['shuayb-arnawut-damascus-amman','abd-al-qadir-arnawut-damascus']],['التجارة وملفات الأسماء في مجلس الغرفة',['salim-badr-ratib-shallah-damascus','iqbal-amin-tinawi-sarouja-household','muhammad-said-hunaydi-chamber-1935','muhammad-said-zaim-chamber-1935']],
  ['أسماء ذو الغنى في التجارة والهجرة',['khalil-said-dhul-ghina-argentina','omar-muhyi-al-din-dhul-ghina-fair-2019']],
  ['أسماء من أسواق دمشق عبر العصور',['ibrahim-al-isirdi-white-bridge','muhammad-aqqad-hall-committees-2026']],
  ['أسماء في سجلات المدارس ودور العبادة',['hasan-sadiq-habannaka-midan','mahmud-al-rankusi-ashrafiyya','yousef-muhanna-haddad-asia','isaac-aboulafia-and-damascus-education','shlomo-sukkari-damascus-school-review','rachel-hasson-damascus-aiu-file']],
  ['أسماء في أوقاف دمشق وريفها',['bakri-abd-al-majid-tarabishi','ali-al-muradi-saydnaya-1762','marta-hajji-saad-saydnaya','pelagia-sayyaf-maaloula-convent']]];
const priorityFamilyGuide = '<section class="section" id="damascus-family-profiles"><h2>ملفات الأسر الدمشقية</h2>'+
  '<p>تضم الملفات الموسعة آل ذو الغنى، وآل سعيد الإيتوني، وآل العرقسوسي في الشاغور وساروجا، وآل الوتار وآل الحلاق في دمشق وريفها. تصل كل بطاقة إلى الدراسات والمصادر، وتبين طبيعة الصلة بالأسر الأخرى حين يسميها الشاهد.</p>'+
  '<div class="channels">'+familyGuideGroups.map(([label,ids])=>'<section><h3>'+safe(label)+'</h3><ul>'+ids.map(id=>
    '<li>'+link(pFamily(id),by(families,id).title)+'</li>').join('')+'</ul></section>').join('')+'</div></section>';
const kinshipGrade = new Map(kinshipGrades.map(([key,label])=>[key,label]));
const kinshipAnchor = id=>'kinship-'+id;
const kinshipRegister = '<section class="section" id="kinship-review" data-name-evidence><h2>سجل مراجعة النسب والمصاهرة</h2>'+
  '<p>تخص درجة الثقة الصلة المسماة. تبيّن كل بطاقة ما يقوله الشاهد وما يلزم للتحقق مما بقي مفتوحًا.</p>'+
  '<details><summary>معنى درجات الثقة</summary><dl>'+kinshipGrades.map(([,label,description])=>
    '<dt><strong>'+safe(label)+'</strong></dt><dd>'+safe(description)+'</dd>').join('')+'</dl></details>'+
  '<div class="toolbar" data-name-evidence-controls hidden>'+selection('kinship-family','الأسرة',kinshipTracks)+
  selection('evidence-confidence','درجة الثقة',kinshipGrades)+
  '<label>الاسم أو نوع الصلة<input type="search" data-evidence-search></label><span data-name-evidence-count role="status"></span></div>'+
  '<div class="listings">'+kinshipReview.map(record=>
    '<article class="listing" id="'+safe(kinshipAnchor(record.id))+'" data-name-evidence-kind="'+safe(record.track)+
    '" data-evidence-confidence="'+safe(record.grade)+'"><h3>'+safe(record.title)+'</h3><p class="meta">'+
    safe(record.type)+' · <strong>'+safe(kinshipGrade.get(record.grade))+'</strong></p>'+paragraph(record.reading)+
    '<ul>'+record.evidence.map(([ref,role])=>'<li>'+safe(role)+' '+refLinks([ref])+'</li>').join('')+'</ul>'+
    (record.missing?'<p><strong>ما يحتاج إلى شاهد</strong> '+safe(record.missing)+'</p>':'')+
    '<p>'+record.profiles.map(id=>link(pFamily(id),by(families,id).title)).join(' · ')+'</p></article>'
  ).join('')+'</div></section>';

page('families.html','موسوعة العائلات','<p class="lead">صفحات مستقلة للعائلات التي صرّح شاهد موثوق بصلتها بدمشق. يجمع كل ملف صيغ الاسم والوقائع المسندة والمسائل التي بقيت قيد التحقيق.</p>'+priorityFamilyGuide+'<p>'+link('#kinship-review','راجع صلات النسب والمصاهرة ودرجات الثقة')+' · '+link('library.html#name-evidence','قارن الأسماء المتشابهة وشواهدها')+' · '+link('library.html#household-waqf-register','سجل النساء وأصحاب الحرف في الوقف والعقود')+'</p><form class="toolbar" data-filter="families"><label>الاسم أو إحدى صيغه<input type="search" name="name"></label><button class="action" type="reset">مسح البحث</button></form><p data-filter-status aria-live="polite"></p><div class="listings" data-results>'+families.map(f=>'<div data-name="'+safe([f.title,...f.aliases].join(' '))+'">'+listing(f.title,pFamily(f.id),f.summary)+'</div>').join('')+'</div>'+kinshipRegister);

for(const f of families) {
  const relations=archiveFamilyRelations.filter(([first,second])=>first===f.id||second===f.id);
  const relationSection=relations.length?'<section><h2>الأسر المرتبطة بحسب الشواهد</h2><ul>'+relations.map(([first,second,detail,refs])=>{
    const related=by(families,first===f.id?second:first);
    return '<li>'+link('../'+pFamily(related.id),related.title)+paragraph(detail)+'<p>'+refLinks(refs,'../')+'</p></li>';
  }).join('')+'</ul></section>':'';
  const reviews=kinshipReview.filter(record=>record.profiles.includes(f.id) ||
    kinshipTracks.some(([track,,hub])=>record.track===track && hub===f.id));
  const relatedProfiles=[...new Set(reviews.flatMap(record=>record.profiles))].filter(id=>id!==f.id);
  const kinshipSection=reviews.length?'<section id="kinship-evidence"><h2>صلات النسب والمصاهرة</h2><ul>'+
    reviews.map(record=>'<li>'+link('../families.html#'+kinshipAnchor(record.id),record.title)+
      ' · <strong>'+safe(kinshipGrade.get(record.grade))+'</strong></li>').join('')+'</ul>'+
    (relatedProfiles.length?'<h3>ملفات للمتابعة</h3><ul>'+relatedProfiles.map(id=>
      '<li>'+link('../'+pFamily(id),by(families,id).title)+'</li>').join('')+'</ul>':'')+'</section>':'';
  const familyMaterials=f.articles.length||f.places.length?'<section><h2>الدراسات والأماكن</h2><ul>'+
    f.articles.map(id=>'<li>'+link('../'+pArticle(id),by(articles,id).title)+'</li>').join('')+
    f.places.map(id=>'<li>'+link('../atlas.html?place='+id+'#place-'+id,by(places,id).title)+'</li>').join('')+
    '</ul></section>':'';
  page(pFamily(f.id),f.title,'<div class="study"><p class="lead">'+safe(f.summary)+'</p><p class="meta">صيغ الاسم '+safe(f.aliases.join('، '))+'</p>'+recordingActions(f.title)+'<section><h2>ما تقوله الشواهد</h2>'+f.claims.map(([confidence,t,refs])=>'<div><strong>'+safe(confidence)+'</strong><p>'+safe(t)+' '+refLinks(refs,'../')+'</p></div>').join('')+'</section>'+relationSection+kinshipSection+familyMaterials+'</div>',{description:f.summary});
}

page('sources.html','دليل المصادر','<p class="lead">تُعرّف كل بطاقة بالشاهد الذي استُخدم، وتذكر نطاقه وطريقة الرجوع إليه. فهرس الوثيقة يعين موضعها ويظل منفصلًا عن قراءة نصها.</p><ol class="refs">'+Object.entries(sources).map(([id,[t,url,loc]])=>'<li id="'+id+'"><strong>'+link(url,t)+'</strong>'+paragraph(loc)+'</li>').join('')+'</ol>');

const mapLayers = [
  ['neighborhoods','الأحياء والحارات','الأحياء والعمران'],
  ['walls','الأسوار والأبواب','الآثار والعمارة'],
  ['water','بردى والغوطة','المياه والغوطة والبيئة'],
  ['mills-gardens','البساتين والطواحين','المياه والغوطة والبيئة'],
  ['families','العائلات والأعلام','العائلات والأعلام'],
  ['homes','دور دمشق وقاعاتها','الآثار والعمارة'],
  ['trade','الأسواق والحرف','الحرف والأسواق والتجارة'],
  ['craft-supply','الحرف وسلاسل التوريد','الحرف والأسواق والتجارة'],
  ['library-history','المكتبات وتداول الكتب','التعليم والأديان والأوقاف'],
  ['buildings','العمارة','الآثار والعمارة'],
  ['building-history','القصور والخانات والحمّامات','الآثار والعمارة'],
  ['worship','دور العبادة','التعليم والأديان والأوقاف'],
  ['learning','التعليم والثقافة','التعليم والأديان والأوقاف'],
  ['transport','النقل والمواصلات','النقل والخدمات والصحة'],
  ['archaeology','الآثار','الآثار والعمارة'],
  ['change','التحولات التاريخية','الحكم والإدارة والسياسة'],
  ['population','السكان والهجرة','السكان والهجرات والذاكرة'],
  ['hillside','الأحياء خارج السور','الأحياء والعمران'],
  ['courts','المحاكم والسجلات','الحكم والإدارة والسياسة'],
  ['municipal-justice','البلدية والقضاء','الحكم والإدارة والسياسة'],
  ['tram-medicine','الترام والطبابة','النقل والخدمات والصحة'],
  ['food-performance','الصوت والمطبخ والمشهد','السكان والهجرات والذاكرة'],
  ['family-photography','الصور العائلية والاستوديوهات','السكان والهجرات والذاكرة'],
  ['household-waqf','أوقاف النساء وعقود الحرف','العائلات والأعلام'],
  ['changed-landmarks','المعالم المتغيرة والمفقودة','الآثار والعمارة'],
  ['water-change','المياه وتغيّر البيئة','المياه والغوطة والبيئة'],
  ['outside-trade','التجارة خارج دمشق','الحرف والأسواق والتجارة'],
  ['worship-schools','المدارس ودور العبادة والمجموعات','التعليم والأديان والأوقاف'],
  ['political-transitions','الجلاء وتحولات الحياة السياسية','الحكم والإدارة والسياسة'],
  ['media-culture','الصحافة والفنون والرياضة','الفنون والحياة اليومية'],
  ['street-services','المرافق وتحولات الشارع','النقل والخدمات والصحة'],
  ['return-diaspora','العودة والشتات','السكان والهجرات والذاكرة'],
  ['urban-growth','امتداد العمران بحسب لاندسات','الأحياء والعمران'],
  ['memory','الذاكرة المصوّرة','السكان والهجرات والذاكرة']
];
const layerMembership = {
  'changed-landmarks':[...vanishedLandmarkStudies,...landmarkTransferStudies].map(study=>study.id),
  'water-change':[...waterChangeStudies,...surfaceWaterStudies].map(study=>study.id),
  'outside-trade':[...outsideTradeStudies,...tradeCompletionStudies].map(study=>study.id),
  'worship-schools':allWorshipStudies.map(study=>study.id),
  'political-transitions':allPoliticalStudies.map(study=>study.id),
  'media-culture':allMediaCultureStudies.map(study=>study.id),
  'street-services':streetServiceStudies.map(study=>study.id),
  'return-diaspora':returnStudies.map(study=>study.id),
  'household-waqf':[...householdWaqfStudies,...craftFamilyStudies].map(study=>study.id),
  'urban-growth':[...planningEdgeStudies,...edgeNeighborhoodStudies,...edgeCompletingStudies].map(study=>study.id),
  'family-photography':[...familyPhotographyStudies,...migrationAlbumStudies,...photoAndOralStudies,...photoClosingStudies].map(study=>study.id),
  'tram-medicine':[...tramEvidenceStudies,...medicalSchoolStudies,...tramTraceStudies,...hospitalHistoryStudies,...hospitalServiceStudies].map(study=>study.id),
  'library-history':[...ashrafiyyaBookStudies,...libraryInstitutionStudies,...qubbaCirculationStudies,...mibradCirculationStudies,...rifaiyaCirculationStudies].map(study=>study.id),
  'craft-supply':[...aghabaniStudies,...silkSupplyStudies,...metalworkStudies,...glassWoodStudies,...craftWorkshopStudies].map(study=>study.id),
  'mills-gardens':[...millStudies,...orchardStudies,...millSiteStudies,...ghoutaEstateStudies].map(study=>study.id),
  'building-history':[...buildingUseStudies,...bathHistoryStudies,...bathRestorationStudies,...conservationStudies].map(study=>study.id),
  'food-performance':[...coffeeStudies,...performanceStudies,...foodStudies,...exhibitStudies,...householdFoodStudies,...seasonStudies].map(study=>study.id),
  'municipal-justice':[...commerceCourtStudies,...municipalityCouncilStudies,...civicJurisdictionStudies,
    ...judicialRecoveryStudies,...damascusSulhStudies,...mandateCadastreStudies].map(study=>study.id),
  courts:[...courtNameStudies,...register56Studies].map(study=>study.id),
  hillside:['salihiyya-photo-view','rukniyya-salihiyya','muhajirin-rumelia-and-crete-settlement-dates','muhajirin-yazid-water-tank-and-housing','nazim-pasha-house-and-western-muhajirin-settlement'],
  population:['parish-city','yarmouk-population-baselines','sham-city-versus-sanjak-population-1316','syria-vilayet-births-fiscal-year-1313'],
  homes:['azm-palace','damascus-room','anbar-house','roman-walls-farhi','farhi-family-damascus','quwatli-house-phases','sibai-repair-after-earthquake','nizam-house-adaptation','aqqad-conservation-work','aqqad-roman-theatre','azm-palace-reused-materials'],
  walls:['east-gate','damascus-citadel','salam-gate-matson','st-paul-wall-memory','damascus-wall-material-evidence','northwall-between-two-walls','tuma-gate-building','damascus-jabiya-axis','kisan-chapel-material','faradis-inner-gate','faraj-citadel-neighbour','saghir-gate-cemetery','wall-farayyin-2019','citadel-gates-building-stages','watzinger-wulzinger-survey','unesco-map-editions-1979-2011','old-quarters-gate-connectivity','sharqi-1998-viewpoint','burton-gate-itinerary','damascus-aman-baladhuri','muazzam-isa-sharqi-inscription','nurid-wall-inscriptions','jabiya-pilgrimage-market','wall-neighbourhood-conservation-survey'],
  archaeology:['east-gate','ramad-excavations','aswad-fieldwork','old-city-boundary','roman-walls-farhi','aqqad-roman-theatre','hadad-orthostat-urban-layer','damascus-wall-material-evidence','1929-mosaic-uncovering','western-temple-approach','fatima-al-sibti-epitaph','badr-al-sharafi-surviving-drawing','saghir-epitaph-catalogue-plan','damascus-southwest-hypogeum','damascus-severus-city-legend','damascus-philip-coin-berlin'],
  buildings:['azm-palace','umayyad-mosque','damascus-citadel','zahiriyya-school','roman-walls-farhi','rukniyya-salihiyya','salimiyya-and-takkiya','farhi-family-damascus','antun-shamiyya','quwatli-house-phases','sibai-repair-after-earthquake','nizam-house-adaptation','aqqad-conservation-work','qaymari-hospital-patronage','darwishiyya-inscription','azm-palace-reused-materials','ecochard-album-photography','western-temple-approach','bab-al-barid-bronze-door-photo','khan-jaqmaq-market-corner','asruniyeh-ottoman-bank-restoration'],
  worship:['umayyad-mosque','sulaymaniyya','zahiriyya-school','hanania-photo-register','rabia-khatun-waqf','sinaniyya-sukariyya','darwishiyya-inscription','umayyad-mosaic-fragments','umayyad-courtyard-public-assembly','pilgrimage-old-city-district-links','damascus-pilgrimage-proxy-estates','umayyad-waqf-inventory-copy'],
  learning:['nuriyya-teaching','house-hadith','zahiriyya-school','adiliyya-school','anbar-house','rukniyya-salihiyya','rabia-khatun-waqf','salimiyya-and-takkiya','mujahidiyya-bab-faradis','aqqad-conservation-work','yarmouk-institutions-recovery','abbasid-folio-attribution','zabdin-field-schools-market','saghir-epitaph-catalogue-plan','shuhba-family-study-migration'],
  transport:['maps-1919','nuri-hospital','midan-hajj-route','damascus-tram-electricity','tura-tram-supplies','yarmouk-institutions-recovery','hejaz-ahmad-izzet','hejaz-first-section-1903','hauran-competing-rails','beirut-damascus-rail-schedule-1317','midan-muzayrib-hauran-rail-schedule-1317','damascus-plan-1968-mezzeh','fijeh-first-pipeline-fountains'],
  trade:['khan-asad','trade-khans','damascene-glass','hamidiyya-phases','midan-hajj-route','abu-jabr-farwa','khan-sulayman-midhat','sinaniyya-sukariyya','damascene-tiles-regional-attribution','sulayman-azm-inventory','damascus-mint-dirham','damask-name-versus-production','jabiya-pilgrimage-market','khan-jaqmaq-market-corner','damascus-philip-coin-berlin','maronite-alley-butcher-sale','tabbaa-dikkeh-block-printing','jowhar-douma-aghabani-memory','mezannar-bab-sharqi-silk','bazuriyya-rose-perfume-trade-memory','damascus-glassblowing-safeguarding-2023'],
  memory:['aerial-damascus','meidan-photo','barada-stereo','salihiyya-photo-view','salam-gate-matson','hanania-photo-register','straight-street-photo-series','anonymous-street-archive','st-paul-wall-memory','sanjakdar-named-photo','abana-photo-cataloguing','azm-palace-reused-materials','ecochard-album-photography','sharqi-1998-viewpoint','burton-gate-itinerary','damascus-1950-panorama-card','bab-al-barid-bronze-door-photo','badr-al-sharafi-surviving-drawing','jowhar-douma-aghabani-memory']
};
const waterPlaceIds = new Set([
  'barada','ayn-al-fijeh','al-rabweh','suq-qatn','suq-suf','sabil-khazna',
  'sabil-nuriyya-bimaristan','saba-tawali','al-zablatani','adra-wastewater','dummar',
  ...riverBranches.map(branch=>branch.id),...Object.keys(cityWaterCoordinates)
]);
const layersFor = a => mapLayers.filter(([key,,axis]) =>
  layerMembership[key]?.includes(a.id) || (!Object.hasOwn(layerMembership,key) && axis===a.axis) ||
  (key==='families' && a.families?.length) || (key==='water' && a.batch===4 && a.places.some(id=>waterPlaceIds.has(id))) ||
  (key==='trade' && a.batch===5) || (key==='learning' && a.batch===6) || (key==='homes' && a.batch===8) || (key==='transport' && a.batch===9) || (key==='population' && a.batch===10) || (key==='hillside' && a.batch===11)
).map(([key])=>key);
const atlasFilters = '<form class="toolbar" data-filter="atlas">'+selection('place','الموضع',places.map(p=>[p.id,p.title]))+selection('era','الحقبة',eras)+selection('layer','الطبقة',mapLayers.map(([k,n])=>[k,n]))+'<button class="action" type="reset">إعادة الضبط</button></form>';
const picture = galleryPicture('damascus-map-1903.png','مخطط مطبوع لمحيط دمشق من عام ١٩٠٣','مخطط دمشق ومحيطها، نُشر عام ١٩٠٣.','map');
const foodPerformanceCoordinates={...coffeeCoordinates,...householdFoodCoordinates};
const politicalMapCoordinates={
  'umayyad-square-damascus-2024':[36.27658,33.5138],
  'damascus-university-december-2024':[36.26897,33.50745]
};
const mapCoordinates={
  damascus:[36.29128,33.5102],
  douma:[36.4027,33.57175],
  harasta:[36.36515,33.55869],
  ...gateCoordinates,
  ...cityWaterCoordinates,
  ...marketCoordinates,
  ...salihiyyaSchoolCoordinates,
  ...domesticHouseCoordinates,
  ...hejazStationCoordinates,
  ...bathHistoryCoordinates,
  ...conservationCoordinates,
  ...foodPerformanceCoordinates,
  ...hospitalHistoryCoordinates,
  ...planningEdgeCoordinates,
  ...changedLandmarkCoordinates,
  ...waterChangeCoordinates,
  ...politicalMapCoordinates,
  ...allMediaCultureCoordinates,
  ...streetServiceCoordinates,
  ...returnCoordinates
};
const mapPins = Object.entries(mapCoordinates).map(([id,[lon,lat]],i)=>{
  const p=by(places,id);
  const fallback=p.point?' style="left:'+p.point[0]+'%;top:'+p.point[1]+'%"':
    Object.hasOwn(cityWaterCoordinates,id)?' data-water-site data-detail-layer="water"':
    Object.hasOwn(marketCoordinates,id)?' data-market-site data-detail-layer="trade"':
    Object.hasOwn(salihiyyaSchoolCoordinates,id)?' data-school-site data-detail-layer="learning"':
    Object.hasOwn(planningEdgeCoordinates,id)?' data-detail-layer="urban-growth"':
    Object.hasOwn(changedLandmarkCoordinates,id)?' data-detail-layer="changed-landmarks"':
    Object.hasOwn(waterChangeCoordinates,id)?' data-detail-layer="water-change"':
    Object.hasOwn(politicalMapCoordinates,id)?' data-detail-layer="political-transitions"':
    Object.hasOwn(allMediaCultureCoordinates,id)?' data-detail-layer="media-culture"':
    Object.hasOwn(returnCoordinates,id)?' data-detail-layer="return-diaspora"':
    Object.hasOwn(streetServiceCoordinates,id)?' data-detail-layer="street-services"':
    Object.hasOwn(hospitalHistoryCoordinates,id)?' data-detail-layer="tram-medicine"':
    Object.hasOwn(foodPerformanceCoordinates,id)?' data-detail-layer="food-performance"':
    Object.hasOwn(domesticHouseCoordinates,id)?' data-home-site data-detail-layer="homes"':
    Object.hasOwn(hejazStationCoordinates,id)?' data-rail-station data-detail-layer="transport"':
    Object.hasOwn(bathHistoryCoordinates,id)||Object.hasOwn(conservationCoordinates,id)?' data-building-site data-detail-layer="building-history"':' data-gate';
  return '<button class="pin"'+fallback+' data-place="'+id+'" data-lon="'+lon+'" data-lat="'+lat+'" aria-label="'+safe(p.title)+'" title="'+safe(p.title)+'" aria-pressed="false">'+ar(i+1)+'</button>';
}).join('');
const settlementBounds=settlementYears.full.bounds;
const settlementControls='<div class="atlas-actions settlement-controls" data-settlement-controls hidden><label for="settlement-year">سنة الرصد التراكمي</label>'+
  '<input type="range" id="settlement-year" dir="ltr" min="1985" max="2015" step="1" value="2015" disabled><output for="settlement-year" data-settlement-year aria-live="polite"></output>'+
  '<label><input type="checkbox" data-settlement-windows checked> نوافذ المقارنة</label></div>';
const currentMap = '<figure id="atlas-map"><div class="atlas atlas-modern" data-modern-atlas dir="ltr"><img src="assets/douma-map-reference.png" width="768" height="481" alt="مرجع حديث يعرض دمشق وحرستا ودوما ومجرى بردى"><canvas hidden tabindex="0" data-barada-ways="'+baradaWayIds.join(',')+'" data-market-walkways="'+safe(JSON.stringify(marketWalkways))+'" data-settlement="'+safe(JSON.stringify({bounds:settlementBounds,areas:settlementYears.full.km2,windows:Object.values(settlementYears.windows).map(w=>w.bounds),shape:settlementYears.shape}))+'" aria-label="مرجع حديث للطرق والمياه. حرّك الخريطة بالأسهم واستعمل زائد أو ناقص لتغيير التكبير."></canvas>'+mapPins+'</div><div class="atlas-actions" data-map-actions hidden><button class="action" type="button" data-zoom="up">تكبير</button><button class="action" type="button" data-zoom="down">تصغير</button><button class="action" type="button" data-zoom="old-city">تكبير المدينة القديمة</button><button class="action" type="button" data-zoom="water-sites" data-focus-layer="water" hidden>معالم المياه في دمشق</button><button class="action" type="button" data-zoom="market-sites" data-focus-layer="trade" hidden>تكبير ممرات الأسواق</button><button class="action" type="button" data-zoom="school-sites" data-focus-layer="learning" hidden>تكبير مدارس الصالحية</button><button class="action" type="button" data-zoom="home-sites" data-focus-layer="homes" hidden>تكبير مواضع الدور</button><button class="action" type="button" data-zoom="rail-sites" data-focus-layer="transport" hidden>عرض محطّتَي الحجاز والقدم</button><button class="action" type="button" data-zoom="building-sites" data-focus-layer="building-history" hidden>عرض علامات المنشآت</button><button class="action" type="button" data-zoom="food-performance-sites" data-focus-layer="food-performance" hidden>تكبير موضعَي النوفرة والتنابل</button><button class="action" type="button" data-zoom="hospital-sites" data-focus-layer="tram-medicine" hidden>تكبير مواضع المستشفيات</button><button class="action" type="button" data-zoom="landmark-sites" data-focus-layer="changed-landmarks" hidden>تكبير مواضع يلبغا وتنْكِز والمتحف</button><button class="action" type="button" data-zoom="water-change-sites" data-focus-layer="water-change" hidden>عرض علامتَي المليحة ودير العصافير</button><button class="action" type="button" data-zoom="political-sites" data-focus-layer="political-transitions" hidden>عرض الساحة ومجمع الطب والآداب</button><button class="action" type="button" data-zoom="media-sites" data-focus-layer="media-culture" hidden>عرض المسارح والملاعب</button><button class="action" type="button" data-zoom="street-service-sites" data-focus-layer="street-services" hidden>عرض علامات الساحات والمرافق</button><button class="action" type="button" data-focus-layer="return-diaspora" hidden>عرض علامات مواضع العودة</button><button class="action" type="button" data-zoom="reset">المنظر العام</button><span data-map-scale aria-live="polite"></span></div>'+settlementControls+'<figcaption><span data-water-legend data-legend-layer="water" hidden>الخط الأزرق الأثخن يشير إلى مقاطع بردى المسماة. وتظهر في العرض المكبّر علامات الساحات والجامع التي ترد في دراسات الماء.</span><span data-market-legend data-legend-layer="trade" hidden>تظهر مقاطع من الحميدية والبزورية والعصرونية ومدحت باشا بالبنفسجي وفق الخريطة الحديثة.</span><span data-school-legend data-legend-layer="learning" hidden>تظهر علامتا العمرية والركنية وعلامة الجامع المظفري في العرض المكبّر.</span><span data-legend-layer="homes" hidden>تمثل العلامات قصر العظم وبيوت نظام والعقاد والسباعي وفق إحداثياتها الحديثة.</span><span data-legend-layer="transport" hidden>تمثّل العلامتان محطّتَي الحجاز والقدم. تظهر المواضع الأخرى بأسمائها في الدليل وفق دقة مصادرها.</span><span data-legend-layer="building-history" hidden>تظهر علامات خان أسعد باشا وحمّامَي البكري والتيروزي بحسب مواضعها الحديثة. وتُقرأ بقية المنشآت من الدليل.</span><span data-legend-layer="food-performance" hidden>تعيّن العلامتان موضعَي مقهى النوفرة وسوق التنابل اليوم. وتبيّن بطاقات الدليل مدى دقة مواضع المقاهي والعروض والمطابخ الأخرى.</span><span data-legend-layer="tram-medicine" hidden>تعرض العلامات الحديثة مواضع القديس لويس والمجتهد والمواساة. وتوثق بطاقات الأطلس مواضع الترام والمرافق التاريخية بحسب شواهدها.</span><span data-legend-layer="changed-landmarks" hidden>تعيّن العلامات مواضع جامعَي يلبغا وتنْكِز والمتحف الوطني اليوم. تُقرأ مواضع العناصر المنقولة والفنادق القديمة في الدليل.</span><span data-legend-layer="water-change" hidden>تعيّن العلامتان المليحة ودير العصافير. يبيّن الدليل مواضع القياسات والنماذج على قدر تعيينها في المصادر.</span><span data-legend-layer="political-transitions" hidden>تظهر علامتان لساحة الأمويين ومجمّع كليتي الطب والآداب. تعرض البطاقات الأخرى المواضع بالدقة المتاحة في مصادرها.</span><span data-legend-layer="media-culture" hidden>تعيّن العلامات الحديثة دار الأوبرا ومسرح الحمراء وملعب العباسيين ومجمع الفيحاء. تعرض بطاقات المطابع والصالات القديمة دقة التعيين التي يتيحها الشاهد.</span><span data-legend-layer="street-services" hidden>تعيّن العلامات المعالم التي أمكن مطابقتها بمواضعها الحديثة. تعرض بطاقات الأطلس مدى التعيين لكل مرفق ومحور.</span><span data-legend-layer="urban-growth" hidden>تبيّن الألوان مراحل تراكم الامتداد المصنّف من لاندسات. تغطي مرجعية الطرق والمياه الحديثة جزءًا من نافذة الرصد. '+link('atlas.html#urban-settlement-growth','فترات الألوان ونطاق الرصد')+'</span> مرجع حديث للطرق والمياه والمواضع من <a href="https://www.openstreetmap.org/copyright">© مساهمي OpenStreetMap</a> ‏(ODbL) وGeoNames ‏(CC BY 4.0) ومعجم المعهد الألماني للآثار ‏(CC BY). تظهر علامات الأبواب عند تكبير المدينة القديمة، وتجد مصدر كل علامة في دليل المواضع. '+link('sources.html#atlas','الإسناد')+'، '+link('assets/basemap.json','بيانات الطرق والمياه')+'</figcaption></figure><script src="assets/atlas-map.js" defer></script>';
const riverGuide = '<details class="section" id="barada-network"><summary>مجرى بردى والفروع الستة</summary>'+
  '<p>الضفة في هذا الجدول تُقرأ باتجاه جريان الماء. تستند الأسماء إلى وصف ١٩٠٣، وتستند وجهات الري إلى المسح المنشور عام ١٩٧٧. '+refLinks(['damascusCanals1903','bianquisBranches'])+'</p>'+
  '<p>'+link('atlas.html?place=barada&layer=water#place-barada','المجرى الرئيس لبردى')+' · '+link('atlas.html?place=al-rabweh&layer=water#place-al-rabweh','الربوة عند مدخل الوادي')+' · '+link(pArticle('barada-six-canal-banks'),'دراسة الفروع')+'</p>'+
  '<div class="table-scroll"><table><thead><tr><th scope="col">المجرى</th><th scope="col">الضفة</th><th scope="col">الوجهة في الشواهد</th></tr></thead><tbody>'+
  riverBranches.map(({id,bank,use})=>'<tr><th scope="row">'+link('atlas.html?place='+id+'&layer=water#place-'+id,by(places,id).title)+'</th><td>'+safe(bank)+'</td><td>'+safe(use)+'</td></tr>').join('')+
  '</tbody></table></div><p>معالم المياه في دمشق · '+Object.keys(cityWaterCoordinates).map(id=>
    link('atlas.html?place='+id+'&layer=water#place-'+id,by(places,id).title)
  ).join(' · ')+'</p></details>';
const marketGuide = '<details class="section" id="market-walkways"><summary>أسواق دمشق وخاناتها</summary>'+
  '<p>تشير الخطوط إلى مقاطع من الممرات الحديثة كما تسميها بيانات OpenStreetMap. '+refLinks(marketWalkways.map(([, ,ref])=>ref))+'</p>'+
  '<ul>'+['suq-hamidiyya','bazuriyya','al-asruniyeh','suq-midhat','suq-al-meskiyeh','khan-asad-pasha','khan-al-harir','khan-al-jumruk-damascus','khan-sidraniyya','wakalat-mardam-bek','wakalat-al-muradi'].map(id=>
    '<li>'+link('atlas.html?place='+id+'&layer=trade#place-'+id,by(places,id).title)+'</li>'
  ).join('')+'</ul><p>'+link(pArticle('asruniyeh-market-1918-plan'),'قراءة مخطط أسواق ١٩١٨')+' · '+link(pArticle('sidi-amud-hariqa-market-photographs-1925'),'صور سيدي عامود بعد قصف ١٩٢٥')+'</p></details>';
const mapSourcesGuide = '<details class="section" id="map-sources"><summary>الخرائط المرجعية وحدود دقّتها</summary><ul>'+
  '<li>مخطط ١٩٠٣ لأسماء المدينة والبلدات والمياه عند نشره. '+refLinks(['map'])+'</li>'+
  '<li>خطط مسح ١٩١٧ و١٩١٨ لقراءة مواضع الأبواب وأجزاء السور في وصف فريق المسح. '+link(pArticle('watzinger-wulzinger-survey'),'دراسة المسح')+'</li>'+
  '<li>خريطة ١٩٤٢ المرفقة عند الإدراج سنة ١٩٧٩، وتوضيح حدود موقع التراث والمنطقة العازلة في ٢٠١١. '+refLinks(['damascusProtectedMaps','damascusBoundary2011'])+'</li>'+
  '<li>يورد فهرس الخرائط مساحة ٤٢٫٦٠١٣ هكتارًا للمنطقة العازلة، ويورد نص بعثة ٢٠٢٥ مساحة ٤٢٫٠٦ هكتار. يبيّن كل سجل مصدر رقمه. '+link(pArticle('unesco-map-editions-1979-2011'),'دراسة الحدود')+'</li>'+
  '</ul></details>';
const schoolGuide = '<details class="section" id="salihiyya-schools"><summary>مدارس الصالحية وأوقافها</summary>'+
  '<p>تُعرض العمرية والركنية والجامع المظفري بعلامات على الخريطة. توثّق بطاقات المواضع المجاورة مثل المرشدية أعيان الوقف ومصادر تعيينها. '+refLinks(['umariyyaCoordinate','rukniyyaCoordinate','muzaffariCoordinate'])+'</p>'+
  '<ul>'+['umariyya-madrasa','rukniyya-madrasa','muzaffari-mosque','sahibiyya-madrasa','atabakiyya-madrasa','murshidiyya-madrasa','diya-madrasa','ashrafiyya-barraniyya','mardaniyya-madrasa','amat-al-latif-tomb','jaharkasiyya-madrasa'].map(id=>
    '<li>'+link('atlas.html?place='+id+'&layer=learning#place-'+id,by(places,id).title)+'</li>'
  ).join('')+'</ul></details>';
const endowmentGuide = '<details class="section" id="school-endowments"><summary>أوقاف المدارس وصلاتها بالريف</summary>'+
  '<div class="table-scroll" tabindex="0" role="region" aria-label="المدارس والأعيان الموقوفة"><table><thead><tr><th scope="col">المدرسة أو الدار</th><th scope="col">العين الموقوفة</th><th scope="col">الدراسة</th></tr></thead><tbody>'+
  [
    ['ashrafiyya-barraniyya','dayr-arghi-biqaa','نصف دير أرغي بالبقاع مع الريع والمزارع','ashrafiyya-barraniyya-dayr-arghi-inscription'],
    ['murshidiyya-madrasa','jubbat-assal-maaloula','أعيان قرب معلولا مع أملاك في الصالحية','murshidiyya-waqf-urban-and-rural-properties'],
    ['shamiyya-juwwaniyya-madrasa','jubbat-assal-maaloula','حصة في التينة من جبّة عسّال ضمن وقف أوسع','shamiyya-juwwaniyya-inheritance-and-waqf'],
    ['amat-al-latif-tomb',null,'بستان صدقة وقاعة في دمشق','amat-al-latif-inscribed-endowment-640']
  ].map(([id,estate,description,studyId])=>{
    const placeLink=(placeId,title)=>link('atlas.html?place='+placeId+'&layer=learning#place-'+placeId,title);
    return '<tr><th scope="row">'+placeLink(id,by(places,id).title)+'</th><td>'+(estate?placeLink(estate,description):safe(description))+'</td><td>'+link(pArticle(studyId),by(articles,studyId).title)+'</td></tr>';
  }).join('')+'</tbody></table></div><p>داخل السور '+['ashrafiyya-juwwaniyya','shamiyya-juwwaniyya-madrasa','tankiziyya-damascus'].map(id=>
    link('atlas.html?place='+id+'&layer=learning#place-'+id,by(places,id).title)
  ).join(' · ')+'، وخارجه '+link('atlas.html?place=shamiyya-barraniyya-madrasa&layer=learning#place-shamiyya-barraniyya-madrasa','الشامية البرّانية عند العقيبة')+'.</p></details>';
const provincialDistanceGuide = '<details class="section" id="vilayet-distances"><summary>المسافات إلى دمشق ومراكز الألوية في طبعتَي ١٣١٦ و١٣١٧هـ</summary>'+
  '<p>تعرض الأرقام صيغة السالنامة بالساعات. مركز الولاية دمشق، ويبيّن عمود اللواء مرجعًا ثانيًا يختلف بحسب القضاء. '+refLinks(['annual1316Distances','annual1317Distances'])+'</p>'+
  '<form class="toolbar" id="vilayet-distance-filter" hidden>'+selection('district','اللواء',[['الشام','الشام'],['حماة','حماة']])+'</form>'+
  '<div class="table-scroll" tabindex="0" role="region" aria-label="جدول المسافات التاريخية بالساعات"><table><thead><tr><th scope="col" rowspan="2">الموضع</th><th scope="col" rowspan="2">اللواء</th><th scope="colgroup" colspan="2">١٣١٦هـ</th><th scope="colgroup" colspan="2">١٣١٧هـ</th></tr>'+
  '<tr><th scope="col">إلى مركز الولاية</th><th scope="col">إلى مركز اللواء</th><th scope="col">إلى مركز الولاية</th><th scope="col">إلى مركز اللواء</th></tr></thead><tbody>'+
  provincialDistanceRows.map(({place,district,provinceHours,districtHours})=>{
    const secondEdition=changedProvincialHours[place] ?? [provinceHours,districtHours];
    return '<tr data-district="'+safe(district)+'"><th scope="row">'+
      link('atlas.html?place='+place+'&layer=change#place-'+place,by(places,place).title)+'</th><td>'+safe(district)+'</td>'+
      [provinceHours,districtHours,...secondEdition].map(n=>'<td class="inline-number">'+ar(n)+'</td>').join('')+'</tr>';
  }).join('')+'</tbody></table></div><p>'+link(pArticle('sham-sanjak-distance-hours-1316'),'قراءة جدول الشام')+' · '+link(pArticle('hama-sanjak-vilayet-distance-columns-1316'),'قراءة جدول حماة')+' · '+link(pArticle('vilayet-distance-editions-1316-1317-collation'),'قراءة اختلاف الطبعتين')+'</p></details>';
const localDistanceGuide = '<details class="section" id="qada-distances"><summary>مسافات القرى من دوما وقطنا والنبك سنة ١٣١٧هـ</summary>'+
  '<p>المدد من مركز القضاء المذكور في كل جدول. يحفظ الدليل الساعات والدقائق كما طُبعت في السالنامة.</p>'+
  comparativeLocalHours.map(({center,origin,study,ref,entries})=>'<section><h3>'+link('atlas.html?place='+origin+'&era=ottoman#place-'+origin,center)+'</h3><div class="table-scroll" tabindex="0" role="region" aria-label="المسافات من '+safe(center)+'">'+
    '<table><thead><tr><th scope="col">الموضع في الدليل</th><th scope="col">الساعات</th><th scope="col">الدقائق</th></tr></thead><tbody>'+
    entries.map(([id,hour,minute])=>'<tr><th scope="row">'+link('atlas.html?place='+id+'&era=ottoman#place-'+id,by(places,id).title)+'</th><td class="inline-number">'+ar(hour)+'</td><td class="inline-number">'+ar(minute)+'</td></tr>').join('')+
    '</tbody></table></div><p>'+link(pArticle(study),'قراءة الجدول')+' · '+refLinks([ref])+'</p></section>'
  ).join('')+'</details>';
const homeGuide = '<details class="section" id="damascene-homes"><summary>دور دمشق ومصادر مواضعها</summary>'+
  '<p>تظهر أربع علامات عند اختيار طبقة الدور وتكبير الخريطة. ويصل كل اسم في القائمة إلى دراسات الموضع وإسناده.</p><ul>'+
  [...Object.keys(domesticHouseCoordinates),'bayt-quwatli','bayt-al-kawa','bayt-al-ajlani','bayt-al-tawil','bayt-al-hakim','haret-al-yahud-damascus','bayt-farhi','bayt-farhi-dahdah','bayt-lisbona','bayt-nabulusi-ajami','qaboun-damascus'].map(id=>
    '<li>'+link('atlas.html?place='+id+'&layer=homes#place-'+id,by(places,id).title)+'</li>'
  ).join('')+'</ul><p>'+link('library.html#damascus-rooms','سجلات القاعات المحفوظة في المتاحف وصورها')+' · '+link('library.html#house-records','مخططات الدور وقيود المتاع')+'</p></details>';
const hillsideMapMarks = {
  1939:[
    ['المهاجرون',22.4,33.0,'tcherkassiye-and-muhajirin-map-labels'],
    ['الشركسية',33.6,27.2,'tcherkassiye-and-muhajirin-map-labels'],
    ['عرنوس',39.6,35.7,'arnous-and-jisr-mandate-map-neighbors']
  ],
  1942:[
    ['المهاجرون',32.6,27.4,'tcherkassiye-and-muhajirin-map-labels'],
    ['الشركسية',40.2,23.2,'tcherkassiye-and-muhajirin-map-labels'],
    ['عرنوس',44.8,33.0,'arnous-and-jisr-mandate-map-neighbors'],
    ['الجسر',45.6,28.4,'arnous-and-jisr-mandate-map-neighbors']
  ]
};
const outerDistrictMapMarks = {
  1939:[
    ['الميدان التحتاني',58.6,68.0,'midan-tahtani-fawqani-on-1939-and-1942-plans'],
    ['الميدان الفوقاني',58.0,81.0,'midan-tahtani-fawqani-on-1939-and-1942-plans'],
    ['مز القصب',77.5,38.6,'manjak-midan-and-aqsab-two-mosques']
  ],
  1942:[
    ['الميدان التحتاني',56.5,66.1,'midan-tahtani-fawqani-on-1939-and-1942-plans'],
    ['الميدان الفوقاني',56.2,79.6,'midan-tahtani-fawqani-on-1939-and-1942-plans'],
    ['مز القصب',80.9,40.0,'manjak-midan-and-aqsab-two-mosques'],
    ['سوق ساروجة',58.3,41.8,'sarouja-1942-map-and-thawra-street']
  ]
};
const changedLandmarkMapMarks = {
  1939:[['كتابة فيكتوريا ودوريان',52.7,44.3,'victoria-and-orient-labels-on-1939-marjeh-map']],
  1942:[
    ['جامع يلبغا على الخريطة',59.3,43.1,'yalbugha-name-on-1942-map-yelborha'],
    ['شارع النصر على الخريطة',60.4,46.25,'nasr-avenue-victoire-1942-city-plan']
  ]
};
const historicMapGuide = '<section class="section" id="damascus-historic-plans" aria-labelledby="historic-plans-title">'+
  '<h2 id="historic-plans-title">قارن خريطتي دمشق في ١٩٣٩ و١٩٤٢</h2>'+
  '<p>الورقتان بمقياس ١:١٠٬٠٠٠. اختر علامة مرقمة لقراءة دراستها، أو كبّر الورقة وحرّكها داخل الإطار. تتبع العلامات مواضع الرسم في كل ورقة.</p>'+
  '<div class="historic-sheets">'+mandateMapSheets.map(sheet=>({...sheet,marks:[...sheet.marks,...hillsideMapMarks[sheet.id],...outerDistrictMapMarks[sheet.id],...changedLandmarkMapMarks[sheet.id]]})).map(sheet=>
    '<figure class="historic-sheet" data-sheet><figcaption id="historic-sheet-'+sheet.id+'">'+safe(sheet.label)+'</figcaption>'+
    '<div class="atlas-actions" data-sheet-controls hidden><button class="action" type="button" data-sheet-step="1" aria-controls="historic-frame-'+sheet.id+'" aria-label="تكبير خريطة '+safe(sheet.label)+'">تكبير</button>'+
    '<button class="action" type="button" data-sheet-step="-1" aria-controls="historic-frame-'+sheet.id+'" aria-label="تصغير خريطة '+safe(sheet.label)+'">تصغير</button>'+
    '<output data-sheet-level aria-live="polite"></output></div>'+
    '<div class="historic-sheet-frame" id="historic-frame-'+sheet.id+'" dir="ltr" tabindex="0" role="region" aria-labelledby="historic-sheet-'+sheet.id+'">'+
    '<div class="historic-sheet-paper" data-sheet-paper><img src="assets/'+safe(sheet.file)+'" width="'+sheet.width+'" height="'+sheet.height+'" alt="'+safe(sheet.alt)+'" loading="lazy">'+
    sheet.marks.map(([label,x,y,id],index)=>'<a class="historic-marker" style="left:'+x+'%;top:'+y+'%" href="'+pArticle(id)+'" aria-label="'+safe(label)+'">'+ar(index+1)+'</a>').join('')+
    '</div></div><ol>'+sheet.marks.map(([label,,,id])=>'<li>'+link(pArticle(id),label)+'</li>').join('')+
    '</ol><p>'+link(sheet.scan,'الأصل المصور في غاليكا')+' '+refLinks([sheet.source])+'</p></figure>'
  ).join('')+'</div><p>'+link(pArticle('damascus-cadastre-city-and-qaymariyya-plans-1929'),'مخططا دمشق والقيمرية في فهرس ١٩٢٩')+' · '+
  link('library.html#damascus-rail-status','سجل أعمال السكك وتجاربها')+'</p></section>';
const railwayGuide = '<details class="section" id="railway-stations"><summary>محطات دمشق وخطوطها نحو حوران ووادي بردى</summary>'+
  '<p>تُظهر الخريطة الحديثة محطّتَي الحجاز والقدم بالإحداثيات المسندة. تُعرض المحطات والمواضع الأخرى في الدليل بحسب ما تثبته الخرائط والجداول.</p><ul>'+
  [...Object.keys(hejazStationCoordinates),'damascus-hauran-rail-midan','damascus-wheel-coach-terminal','nasr-street-damascus',
    'baramke-historic-rail-station','qadam-historic-rail-depot','qadam-hejaz-railway-museum','beirut-damascus-road-corridor','suq-wadi-barada-rail-tunnel','rayak-railway-junction','muzayrib-rail-endpoint','sarghaya-rail-picnic-terminus'].map(id=>
    '<li>'+link('atlas.html?place='+id+'&layer=transport#place-'+id,by(places,id).title)+'</li>'
  ).join('')+'</ul><p>'+link('library.html#transport-documents','صور خط بيروت ودمشق وجداول السكك والترام')+'</p></details>';
const populationAtlasPlaces = [
  'damascus-governorate-population','rural-damascus-governorate-population','yarmouk','old-city',
  'barzeh-damascus','jobar-damascus','arbin-zamalka-rural','tabbaleh-damascus','qasiyun-slopes-damascus',
  'dummar','qudsaya-suburban-rail-proposal','darayya','douma-modern-census-district','jaramana-rural','sayyida-zaynab-rural',
  'muhajirin-tram-district','rukn-al-din-damascus','marj-al-sultan-ghouta','shaalan-district','husseiniyeh-rif-damascus',
  ...settlementRegister.map(row=>row.place)
];
const populationAtlasGuide = '<details class="section" id="population-places"><summary>أسماء المواضع ووحدات عدّ السكان</summary>'+
  '<p>تصل البطاقات إلى دراسات المنطقة أو الحي كما سمّاه المصدر. ترد الحدود التي يتعذر رسمها من التعداد في الدليل النصي.</p>'+
  '<ul>'+populationAtlasPlaces.map(id=>'<li>'+
    link('atlas.html?place='+id+'&layer=population#place-'+id,by(places,id).title)+'</li>').join('')+'</ul>'+
  '<p>'+link('library.html#population-index','قارن الأرقام وفق نطاقها ومصدرها')+' · '+link('library.html#damascus-settlement-register','سجلات المخيمات')+'</p></details>';
const hillsidePlaceLinks = [
  'salihiyya-historic-view','qasiyun-slopes-damascus','muhajirin-tram-district','salihiyya-tcherkassiye-grid','salihiyya-jisr-mandate-map','arnous-damascus','afif-road-salihiyya','suq-al-jumaa-salihiyya',
  'bir-al-sharkasiyya-salihiyya','bir-ashrafiyya-barraniyya','isirdiyya-white-bridge','jdid-mosque-salihiyya','ismat-khatun-tomb-salihiyya',
  'bazna-mosque-abu-jarsh','takritiyya-tomb-salihiyya','asadiyya-tomb-salihiyya','muqaddamiyya-barraniyya-salihiyya','al-sharafayn-damascus'
];
const hillsideAtlasGuide = '<details class="section" id="salihiyya-hillside"><summary>الصالحية وقاسيون والأحياء خارج السور</summary>'+
  '<p>'+link('library.html#hillside-panorama','قارن لوحَي ماتسون')+' · '+link('atlas.html#damascus-historic-plans','اقرأ أسماء السفح في خريطتي ١٩٣٩ و١٩٤٢')+'</p><ul>'+
  hillsidePlaceLinks.map(id=>'<li>'+link('atlas.html?place='+id+'&layer=hillside#place-'+id,by(places,id).title)+'</li>').join('')+
  '</ul></details>';
const outerDistrictRoutes = [
  ['المهاجرون والعفيف',['muhajirin-tram-district','nazim-pasha-muhajirin-villa','mustafa-abed-muhajirin-palace','faysal-afif-residence','nayrabayn-garden-muhajirin','dakk-al-bab-mosque-sites']],
  ['ركن الدين وأبو جرش',['rukn-al-din-damascus','rukniyya-madrasa','nahhas-bridge-rukn-al-din','dubajiyya-tomb-abu-jarash','ibn-najda-tomb-abu-jarash']],
  ['الميدان',['bab-al-musalla-midan','midan-tahtani-map-sector','midan-fawqani-map-sector','araq-silahdar-tomb-midan','tanbak-mosque-haqla','daqqaq-mosque-qubaybat','manjak-mosque-midan']],
  ['باب الجابية',['bab-jabiya','hassan-mosque-qasr-al-hajjaj']],
  ['ساروجة والأقصاب',['souk-sarouja-damascus','aqsab-mosque-north-of-walls','jdid-mosque-aqsab','hammam-jowzeh-sarouja','khaled-al-azm-house-sarouja','abd-al-rahman-yusuf-house-sarouja']]
];
const outerDistrictGuide = '<details class="section" id="outside-walls-places"><summary>دليل الأحياء خارج السور</summary>'+
  '<p>'+link('atlas.html#damascus-historic-plans','أسماء الأحياء على خريطتي ١٩٣٩ و١٩٤٢')+' · '+link('library.html#outside-walls-documents','سجلات الدور والطرق خارج السور')+'</p>'+
  outerDistrictRoutes.map(([title,ids])=>'<section><h3>'+safe(title)+'</h3><ul>'+ids.map(id=>
    '<li>'+link('atlas.html?place='+id+'&layer=hillside#place-'+id,by(places,id).title)+'</li>'
  ).join('')+'</ul></section>').join('')+'</details>';
const courtPlaceGuide = '<details class="section" id="court-register-places"><summary>مواضع المحاكم والعقارات في السجلات</summary>'+
  '<p>تتبع الأسماء وصف المحكمة أو العقار في الوثيقة. تعرض البطاقات مواضع الجوار حين تعذّر تحديد نقطة على الخريطة.</p><ul>'+
  [...courtNamePlaces,...register56Places].map(({id,title})=>'<li>'+link('atlas.html?place='+id+'&layer=courts#place-'+id,title)+'</li>').join('')+
  '</ul><p>'+link('library.html#name-evidence','قارن الأسماء المتشابهة')+' · '+link('library.html#register-250-56','ابحث عن رقم القضية في سجل العدلية')+
  '</p><p>'+refLinks(['damascusCourtCatalogRecord','damascusCourtCatalogBuildings','register56Marmara'])+'</p></details>';
const vanishedAtlasLink = id=>'atlas.html?layer=changed-landmarks&place='+id+'#place-'+id;
const vanishedAtlasGroups = [
  ['المرجة وبردى',['yalbugha-mamluk-site','yalbugha-mosque-reopened-2014','yalbugha-commercial-complex','victoria-bridge-barada','sahat-al-marjeh']],
  ['الفنادق في جرد المباني',['victoria-first-hotel-amerika','victoria-grand-hayek-parcel','victoria-hotel-263-west','attar-waqf-hotel-233','jundi-hotel-234','sihha-central-hotel-khuja','qasr-aden-hotel-259','qasr-hamra-hotel-260','ali-pasha-hotel-237','abidiyya-hotel-236']],
  ['باب النصر وساروجة ومحاور تأهيل المدينة',['bab-al-nasr-lost-gate','al-nasr-avenue-victoire','tankiz-mosque-al-nasr','tankiziyya-damascus','sanjakdar','souk-sarouja-damascus','king-faisal-street-heritage-corridor','via-recta-medhat-pasha-works']],
  ['المتحف الوطني والعناصر المعاد عرضها',['damascus-national-museum','national-museum-damascus-garden','yalbugha-east-portal-museum','qasr-hayr-west-gateway-national-museum','dura-synagogue-reconstructed-damascus-hall','yarhai-tomb-damascus-gallery','jamil-mardam-facade-museum-garden']],
  ['مواضع أثرية أصلية خارج دمشق',['qasr-hayr-west-excavation-site','dura-europos-synagogue-original-site']]
];
const vanishedAtlasGuide = '<details class="section" id="changed-landmark-places"><summary>معالم دمشق المتغيرة والمفقودة</summary>'+
  '<p>تعيّن الخريطة الحديثة جامعَي تنكز ويلبغا والمتحف الوطني. ويجمع الدليل مواضع الفنادق المندثرة وباب النصر والعناصر المنقولة إلى المتحف، مع بطاقات لمواقعها الأصلية.</p>'+
  vanishedAtlasGroups.map(([label,ids])=>'<section><h3>'+safe(label)+'</h3><ul>'+ids.map(id=>
    '<li>'+link(vanishedAtlasLink(id),by(places,id).title)+'</li>'
  ).join('')+'</ul></section>').join('')+'<p>'+link('atlas.html?layer=changed-landmarks#atlas-map','اعرض علامات المعالم')+
  ' · '+link('atlas.html#damascus-historic-plans','المواضع على خريطتي ١٩٣٩ و١٩٤٢')+
  ' · '+link('library.html#changed-landmark-register','سجل التحولات والصور')+'</p></details>';
const waterChangeAtlasLink = id=>'atlas.html?layer=water-change&place='+id+'#place-'+id;
const waterAtlasGroups=[...waterChangeAtlasGroups,['منابع الأعوج والبلدات والنوافذ المدروسة',['awaj-river-southern-basin','bayt-jinn-awaj-headwaters','arnah-awaj-headwaters','awaj-sasaa-confluence-zone','utaybah-village-water-works','damascus-thermal-landsat-study-area','barada-riverbank-radon-study-area']]];
const waterChangeAtlasGuide = '<details class="section" id="water-change-places"><summary>مواضع المياه وتغيّر البيئة</summary>'+
  '<p>يلخّص الدليل مواضع الفيضانات والعينات والمرئيات وشبكات الخدمة. تعرض الخريطة مركزي بلدتين من الغوطة بحسب مرجع كل علامة.</p>'+
  waterAtlasGroups.map(([label,ids])=>'<section><h3>'+safe(label)+'</h3><ul>'+ids.map(id=>
    '<li>'+link(waterChangeAtlasLink(id),by(places,id).title)+'</li>'
  ).join('')+'</ul></section>').join('')+
  '<p>'+link('atlas.html?layer=water-change#atlas-map','اعرض العلامتين')+' · '+link('atlas.html#surface-water-atlas','خرائط المياه السطحية')+' · '+link('library.html#groundwater-recharge-series','جدولا التغذية الشهرية والسنوية')+
  ' · '+link('library.html#water-change-register','سجل الشواهد')+'</p></details>';
const householdWaqfAtlasLink = id=>'atlas.html?layer=household-waqf&place='+id+'#place-'+id;
const householdWaqfAtlasGroups = [
  ['المزة والقنوات والأسواق',['nafisa-azm-mezzeh-waqf-orchards','mezzeh','ummayad-mosque','hafiza-murahli-qanawat-household','hafiza-murahli-damascus-waqf-shops','suq-suf','qanawat']],
  ['العقيبة والقيمرية وساروجة',['uqayba-oil-khan-weaving-neighbors','al-uqayba-damascus','qaymariyya','sarouja-house-khadija-himsi-1828','souk-sarouja-damascus']],
  ['باب توما والغوطة ومحكمة الباب',['kharij-bab-tuma-ibn-al-qamar-orchard','bab-tuma','ghouta','bab-court-nuriyya-damascus']],
  ['بيوت وأعيان وقفية في القدم والبحصة والأسواق',['muradi-qadam-orchards-waqf-lease','aisha-kurdi-bahsa-waqf-house','kayyal-tanning-shop-taht-al-qalaa','suq-al-niswan-near-al-arwam']],
  ['الحرف في المقابلات والمعارض',['shaqqaqi-loom-handicrafts-market','derki-sulaymaniyya-brocade-shop','abu-rummaneh-handmade-exhibition','damascus-exhibition-city-book-fair','dummar-craft-incubator']]
];
const householdWaqfAtlas = '<details class="section" id="household-waqf-places"><summary>مواضع أوقاف النساء وعقود الحرف</summary>'+
  '<p>اتبع مواضع الأعيان في المزة والأسواق، ثم مواضع الصرف أو الإدارة التي تذكرها الحجج. بطاقات الدليل تبيّن دقة التعيين المتاحة لكل موضع.</p>'+
  householdWaqfAtlasGroups.map(([label,ids])=>'<section><h3>'+safe(label)+'</h3><ul>'+ids.map(id=>
    '<li>'+link(householdWaqfAtlasLink(id),by(places,id).title)+'</li>'
  ).join('')+'</ul></section>').join('')+'<p>'+link('library.html#household-waqf-register','ابحث في سجل الأوقاف والعقود')+'</p></details>';
const buildingAtlasGroups = [
  ['القصور والدور',['azm-palace-damascus','ablaq-palace-sharaf-qibli','nazim-pasha-muhajirin-villa','damascus-palace-hotel-jawzat']],
  ['الخانات',['khan-asad-pasha','khan-sulayman-pasha-midhat','khan-muqaddam-bab-faradis','khan-jaqmaq','khan-dikkeh','khan-sidraniyya','safarjalani-khan-site','khan-al-tutun','khan-al-rizz',...buildingUsePlaces.map(({id})=>id)]],
  ['الحمّامات',['hammam-jowzeh-sarouja',...[...bathHistoryPlaces,...bathRestorationPlaces].map(({id})=>id)]]
];
const buildingPhaseAtlas = '<details class="section" id="building-history-places"><summary>مواضع القصور والخانات والحمّامات</summary>'+
  '<p>تعين الخريطة الحديثة مواضع خان أسعد باشا وحمّامَي البكري والتيروزي. ويقود اسم كل منشأة إلى وصف موضعها ودراساتها وشواهدها.</p>'+
  buildingAtlasGroups.map(([label,ids])=>'<h3>'+safe(label)+'</h3><ul>'+ids.map(id=>
    '<li>'+link('atlas.html?place='+id+'&layer=building-history#place-'+id,by(places,id).title)+'</li>'
  ).join('')+'</ul>').join('')+'<p>'+link('library.html#building-phases','قارن تواريخ الإنشاء والترميم والاستعمال')+'</p></details>';
const waterEstateAtlas = '<details class="section" id="mills-gardens-places"><summary>دليل البساتين والطواحين</summary>'+
  '<p>اضغط على اسم الموضع لقراءة وصفه وشواهده. وتظهر المعالم المرجعية المعيّنة في الخريطة الحديثة.</p>'+
  [['الطواحين',[...millPlaces,...millSitePlaces]],['البساتين والأراضي',[...orchardPlaces,...ghoutaEstatePlaces]]].map(([label,items])=>'<h3>'+safe(label)+'</h3><ul>'+
    items.map(({id,title})=>'<li>'+link('atlas.html?place='+id+'&layer=mills-gardens#place-'+id,title)+'</li>').join('')+'</ul>'
  ).join('')+'<p>'+link('library.html#mill-and-orchard-registers','قارن قيود الإيراد ووحدات الحساب')+'</p></details>';
const craftAtlasLink = id => 'atlas.html?place='+encodeURIComponent(id)+'&layer=craft-supply#place-'+id;
const craftSupplyAtlas = '<details class="section" id="craft-supply-places"><summary>مواضع الحرف وسلاسل التوريد</summary>'+
  '<p>يفتح كل رابط بطاقة موضع العمل أو التداول. ويستند تعيين مواقع الورش التاريخية إلى دقة الوصف في الشاهد.</p>'+
  [
    ['الأغباني',aghabaniPlaces],
    ['الحرير والنسيج',silkSupplyPlaces],
    ['النحاس والمعادن',metalworkPlaces],
    ['الزجاج والصدف',glassWoodPlaces],
    ['ورش ومصادر الخامات',craftWorkshopPlaces]
  ].map(([title,items])=>
    '<h3>'+safe(title)+'</h3><ul>'+items.map(({id,title})=>'<li>'+link(craftAtlasLink(id),title)+'</li>').join('')+'</ul>'
  ).join('')+'<p>'+link('library.html#craft-supply-register','تتبّع مراحل الخامة والعمل والتداول')+'</p></details>';
const libraryAtlasLink = id => 'atlas.html?place='+encodeURIComponent(id)+'&layer=library-history#place-'+id;
const libraryPlaces = [
  ...ashrafiyyaBookPlaces,...libraryInstitutionPlaces,...qubbaCirculationPlaces,...mibradCirculationPlaces,
  ...['ummayad-mosque','zahiriyya-library','asad-national-library','qubbat-al-khazna','umariyya-madrasa','rifaiya-damascus-library','leipzig-university-library-rifaiya'].map(id=>by(places,id))
];
const libraryHistoryAtlas = '<details class="section" id="library-history-places"><summary>مواضع المكتبات وتداول الكتب</summary>'+
  '<p>تعيّن البطاقات موضع الخزانة أو القراءة أو العرض بحسب الشاهد. وترتبط بطاقات الحفظ بالسليمانية ولايبزيغ وباريس وصور مختارات القبة في برلين.</p><ul>'+
  libraryPlaces.map(({id,title})=>'<li>'+link(libraryAtlasLink(id),title)+'</li>').join('')+
  '</ul><p>'+link('library.html#manuscript-provenance-register','اقرأ سجل تداول المخطوطات')+'</p></details>';
const municipalAtlasLink = id => 'atlas.html?place='+encodeURIComponent(id)+'&layer=municipal-justice#place-'+id;
const municipalPlaces = [
  ...commerceCourtPlaces,...municipalityCouncilPlaces,...civicJurisdictionPlaces,
  ...judicialRecoveryPlaces,...damascusSulhPlaces,...mandateCadastrePlaces,
  ...['damascus-ottoman-municipality','sahat-al-marjeh','syria-vilayet-seat-damascus','khaled-al-azm-house-sarouja','al-midan','bab-tuma','suq-suf','qaymariyya','suq-midhat','bab-court-nuriyya-damascus','souk-sarouja-damascus'].map(id=>by(places,id))
];
const municipalAtlas = '<details class="section" id="municipal-justice-places"><summary>مواضع البلدية والقضاء</summary>'+
  '<p>تربط البطاقات مقر الجهة ومحل المعاملة وموضع حفظ سجلها بحسب ما يعيّنه كل شاهد.</p><ul>'+
  municipalPlaces.map(({id,title})=>'<li>'+link(municipalAtlasLink(id),title)+'</li>').join('')+
  '</ul><p>'+link('library.html#municipal-court-registers','افتح دليل القيود البلدية والقضائية')+'</p></details>';
const foodPerformanceAtlasLink = id => 'atlas.html?place='+encodeURIComponent(id)+'&layer=food-performance#place-'+id;
const foodPerformancePlaces = [
  ...coffeePlaces,...performancePlaces,...foodPlaces,...exhibitPlaces,...householdFoodPlaces,...seasonPlaces,
  ...['bab-jayrun','bab-al-barid','darwishiyya','bab-salam','azm-palace-damascus','takiyya-sulaymaniyya','al-midan','shaghur','ghouta','al-mrah','nabk-ottoman-qada',
    'shaalan-district','muhajirin-tram-district','damascus-citadel','bazuriyya','ibn-mibrad-study-house-salihiyya',
    'yabrud-nabk-1317','arbin-zamalka-rural','bab-jabiya'].map(id=>by(places,id))
];
const foodPerformanceAtlas = '<details class="section" id="food-performance-places"><summary>مواضع المقاهي والعروض والمطابخ والمؤونة</summary>'+
  '<p>تربط البطاقات مكان العرض أو المطبخ أو نطاق التوريد بمصدره. يعرض زر التكبير علامتَي النوفرة عند باب جيرون وسوق التنابل في الشعلان.</p><ul>'+
  foodPerformancePlaces.map(({id,title})=>'<li>'+link(foodPerformanceAtlasLink(id),title)+'</li>').join('')+
  '</ul><p>'+link('library.html#food-performance-register','افتح دليل الشواهد')+'</p></details>';
const tramMedicalAtlasLink = id => 'atlas.html?place='+encodeURIComponent(id)+'&layer=tram-medicine#place-'+id;
const tramMedicalAtlas = '<details class="section" id="tram-medicine-places"><summary>مواضع الترام والتعليم الطبي والمستشفيات</summary>'+
  '<p>تعرض القائمة الأحياء والمواضع التي تسميها الوثائق. تعيّن كل بطاقة نوع الشاهد ومدى دقة الموضع.</p>'+
  tramMedicalAtlasGroups.map(([label,ids])=>'<h3>'+safe(label)+'</h3><ul>'+
    ids.map(id=>'<li>'+link(tramMedicalAtlasLink(id),by(places,id).title)+'</li>').join('')+'</ul>'
  ).join('')+'<p>'+link('atlas.html#damascus-historic-plans','قارن خريطتي ١٩٣٩ و١٩٤٢')+
  ' · '+link('library.html#tram-medicine-register','افتح سجل الترام والطبابة')+'</p></details>';
const photoEvidenceAtlasLink = id => 'atlas.html?place='+encodeURIComponent(id)+'&layer=family-photography#place-'+id;
const photoEvidenceAtlas = '<details class="section" id="family-photo-places"><summary>مواضع الصور وإقامة الأسر</summary>'+
  '<p>ترد مواضع الاستوديوهات والسكن على قدر ما عينته البطاقات والدراسات. وتضاف الإحداثيات عند وجود شاهد يحدد موضعها بدقة.</p>'+
  photoEvidenceAtlasGroups.map(([label,ids])=>'<h3>'+safe(label)+'</h3><ul>'+
    ids.map(id=>'<li>'+link(photoEvidenceAtlasLink(id),by(places,id).title)+'</li>').join('')+'</ul>'
  ).join('')+'<p>'+link('library.html#family-photo-evidence','افتح سجل الذاكرة والصور العائلية')+'</p></details>';
const settlementAreaFormat = new Intl.NumberFormat('ar-SY',{minimumFractionDigits:2,maximumFractionDigits:2});
const settlementAtlasLink = id=>'atlas.html?layer=urban-growth&place='+id+'#place-'+id;
const settlementGuide = '<details class="section" id="urban-settlement-growth"><summary>امتداد العمران حول دمشق ١٩٨٥–٢٠١٥</summary>'+
  '<p>تتبّع الخريطة سنة ظهور الخلايا المصنفة عمرانًا في بيانات لاندسات. تعرض نسخة الأطلس نافذة ثابتة تضم دمشق وطرفًا من الغوطة. وتوضح خريطة الطرق والمياه الحديثة أجزاء من نطاق الرصد.</p>'+
  '<p>'+link('atlas.html?layer=urban-growth#atlas-map','قارن السنوات على الخريطة التفاعلية')+' · '+link('library.html#urban-edge-register','سجل المخططات والتعداد والرصد')+'</p>'+
  '<figure class="settlement-overview"><img loading="lazy" src="assets/damascus-settlement-overview.png" width="'+settlementYears.overviewShape[0]+'" height="'+settlementYears.overviewShape[1]+'" alt="خريطة بنافذة ثابتة تبين بصمة عمران دمشق والغوطة بأربعة ألوان وفق سنة الرصد الأولى حتى ٢٠١٥">'+
  '<figcaption><ul class="settlement-legend"><li>حتى ١٩٨٥</li><li>١٩٨٦–١٩٩٤</li><li>١٩٩٥–٢٠٠٤</li><li>٢٠٠٥–٢٠١٥</li></ul>'+
  'البيانات من '+link(settlementYears.source,'مركز الفضاء الألماني DLR، WSF Evolution')+' برخصة '+link(settlementYears.license,'CC BY 4.0')+'، وقصّها وأعاد تلوينها أرشيف دمشق.</figcaption></figure>'+
  '<div class="table-scroll" role="region" tabindex="0" aria-label="جدول مساحات الرصد"><table><caption>المساحة المصنّفة عمرانًا بالكيلومتر المربع</caption><thead><tr><th scope="col">نافذة الرصد</th>'+
  [1985,1994,2004,2015].map(year=>'<th scope="col">'+ar(year)+'</th>').join('')+'</tr></thead><tbody>'+
  [[null,settlementYears.full],...Object.entries(settlementYears.windows)].map(([id,area])=>'<tr><th scope="row">'+
    (id?link(settlementAtlasLink(id),by(places,id).title):'دمشق وجزء من الغوطة')+'</th>'+
    [0,9,19,30].map(index=>'<td>'+settlementAreaFormat.format(area.km2[index])+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'+
  '<p>نوافذ الأحياء مستطيلات متساوية بالأبعاد الزاوية حول العلامات المرجعية. تتداخل نافذتا برزة والقابون، لذلك تظل المساحات مستقلة ويخص كل رقم نافذة الرصد ذاتها. التصنيف تراكمي وقد استُرجعت سنواته استنادًا إلى بصمة ٢٠١٥. يتطلب توثيق الهدم أو التعافي اللاحق أو تعيين المقاسم شواهد مناسبة لتلك الوقائع.</p></details>';
const surfaceWaterAtlasLink='atlas.html#surface-water-atlas';
const surfaceWindowNames=new Map(surfaceWaterWindows.map(([id,name])=>[id,name]));
const surfaceCoordinate = n=>new Intl.NumberFormat('ar-SY',{maximumFractionDigits:2,useGrouping:false}).format(n);
const surfaceArea = n=>n.toLocaleString('ar-SY',{minimumFractionDigits:0,maximumFractionDigits:4,useGrouping:false});
function surfaceRectangle(id,point){
  const [west,south,east,north]=surfaceAtlas.bounds;
  const x=lon=>(100*(lon-west)/(east-west)).toFixed(4)+'%';
  const y=lat=>(100*(north-lat)/(north-south)).toFixed(4)+'%';
  const [left,bottom,right,top]=surfaceAtlas.windows[id];
  return '<span class="surface-window" data-surface-box="'+id+'" style="left:'+x(left)+';top:'+y(top)+
    ';width:'+((right-left)*100/(east-west)).toFixed(4)+'%;height:'+((top-bottom)*100/(north-south)).toFixed(4)+'%"></span>'+
    '<span class="surface-map-label" style="left:'+x(point[0])+';top:'+y(top)+'">'+safe(surfaceWindowNames.get(id))+'</span>';
}
function surfaceTables(layer,labels){
  const rowsByWindow=surfaceAtlas.layers[layer].windows;
  return surfaceWaterWindows.map(([id,title, ,study])=>{
    const bounds=surfaceAtlas.windows[id].map(surfaceCoordinate);
    return '<section data-surface-window="'+safe(id)+'"><h4>'+safe(title)+'</h4>'+
      '<p>من '+bounds[0]+'° إلى '+bounds[2]+'° شرقًا ومن '+bounds[1]+'° إلى '+bounds[3]+'° شمالًا. '+link(pArticle(study),'قراءة النافذة')+'</p>'+
      '<div class="table-scroll" role="region" tabindex="0" aria-label="'+safe(title)+'"><table class="surface-table"><thead><tr>'+
      '<th scope="col">الفئة</th><th scope="col">عدد الخلايا</th><th scope="col">المساحة كم²</th></tr></thead><tbody>'+
      labels.map((label,i)=>{
        const [cells,area]=rowsByWindow[id][i];
        return '<tr><th scope="row">'+safe(label)+'</th><td><bdi>'+ar(cells)+'</bdi></td><td><bdi>'+surfaceArea(area)+'</bdi></td></tr>';
      }).join('')+'</tbody></table></div></section>';
  }).join('');
}
const surfaceAtlasGuide='<details class="section" id="surface-water-atlas" data-surface-water open><summary>خرائط رصد المياه السطحية في دمشق والعتيبة والهيجانة</summary>'+
  '<p>اختر طبقة ونافذة. الألوان على خلية المصدر تلخّص الماء المرئي من لاندسات، والمستطيلات تحدد حدود العدّ. قد تضم النافذة البحيرة ومواضع مائية مجاورة.</p>'+
  '<div class="toolbar" data-surface-controls hidden>'+selection('surface-layer','طبقة الرصد',surfaceWaterLayers.map(([id,title])=>[id,title]),false)+
  selection('surface-window','نافذة المقارنة',surfaceWaterWindows.map(([id,title])=>[id,title]),false)+'</div>'+
  surfaceWaterLayers.map(([id,title,tile,method,labels])=>{
    const layer=surfaceAtlas.layers[id];
    return '<section class="surface-layer" data-surface-layer="'+id+'"><h3>'+safe(title)+'</h3>'+
      '<figure><div class="surface-map" dir="ltr"><img loading="lazy" src="assets/'+safe(layer.file)+'" width="'+layer.imageSize[0]+'" height="'+layer.imageSize[1]+
      '" alt="خريطة '+safe(title)+' مع مستطيلات لدمشق في الوسط والعتيبة في الشرق والهيجانة في الجنوب الشرقي">'+
      surfaceWaterWindows.filter(([, ,point])=>point).map(([place, ,point])=>surfaceRectangle(place,point)).join('')+'</div>'+
      '<figcaption>الشمال إلى أعلى. حد الصورة '+surfaceCoordinate(surfaceAtlas.bounds[0])+'°–'+surfaceCoordinate(surfaceAtlas.bounds[2])+'° شرقًا، و'+
      surfaceCoordinate(surfaceAtlas.bounds[1])+'°–'+surfaceCoordinate(surfaceAtlas.bounds[3])+'° شمالًا. <bdi lang="en">Source: EC JRC/Google</bdi>. '+refLinks([method,tile])+'</figcaption></figure>'+
      '<ul class="surface-legend">'+labels.map((label,i)=>'<li><span aria-hidden="true" style="background:'+safe(layer.groups[i][2])+'"></span>'+safe(label)+'</li>').join('')+'</ul>'+
      surfaceTables(id,labels)+'</section>';
  }).join('')+
  '<p>حُسبت المساحة من أبعاد خلايا <bdi>0.00025°</bdi> على سطح الأرض حسب خط العرض، وتعرض الجداول أعداد الخلايا ومساحات الفئات في كل نافذة. مصدر البيانات EC JRC/Google، تحت '+link('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')+
  '، وقصّها ولونها أرشيف دمشق. '+refLinks(['jrcSurfaceWaterAccess','jrcSurfaceWaterRelease'])+'</p></details>';
const outsideTradeAtlasLink=id=>'atlas.html?layer=outside-trade&place='+id+'#place-'+id;
const tradeCoast=JSON.parse(await readFile(join(root,'content/outside-trade-coast.json'),'utf8'));
const [tradeWest,tradeSouth,tradeEast,tradeNorth]=tradeCoast.bounds;
const tradeMapWidth=480;
const tradeMapHeight=740;
const projectTradePoint=([longitude,latitude])=>[
  ((longitude-tradeWest)/(tradeEast-tradeWest)*tradeMapWidth).toFixed(2),
  ((tradeNorth-latitude)/(tradeNorth-tradeSouth)*tradeMapHeight).toFixed(2)
];
const tradeMapPoints=new Map(tradeMapCenters.map(([id, ,coordinates])=>[id,projectTradePoint(coordinates)]));
const tradeLandPath=tradeCoast.land.flatMap(polygon=>polygon.map(ring=>
  'M'+ring.map(point=>projectTradePoint(point).join(',')).join('L')+'Z'
)).join(' ');
const tradeMapGraphic='<svg class="trade-geography-map" viewBox="0 0 '+tradeMapWidth+' '+tradeMapHeight+
  '" role="group" aria-labelledby="trade-map-title trade-map-description">'+
  '<title id="trade-map-title">خريطة مواضع تجارة دمشق ومدن الشام</title>'+
  '<desc id="trade-map-description">تقع دمشق شرق بيروت ورياق. إلى شمالها حلب وطرطوس واللاذقية، وإلى جنوبها درعا وبصرى وحيفا. العلامات المرقمة تفتح بطاقات الأماكن.</desc>'+
  '<path class="trade-geography-land" fill-rule="evenodd" d="'+tradeLandPath+'"/>'+
  '<text class="trade-geography-sea" x="75" y="250" text-anchor="middle">البحر المتوسط</text>'+
  '<g aria-hidden="true">'+tradeMapConnections.map(([kind, ,paths])=>paths.map(stops=>
    '<polyline class="trade-geography-line trade-geography-'+kind+'" points="'+stops.map(id=>tradeMapPoints.get(id).join(',')).join(' ')+'"/>'
  ).join('')).join('')+'</g>'+
  tradeMapCenters.map(([id,label],index)=>{
    const [x,y]=tradeMapPoints.get(id);
    return '<a href="'+safe(outsideTradeAtlasLink(id))+'" aria-label="'+safe(label)+'">'+
      '<circle cx="'+x+'" cy="'+y+'" r="17"/><text x="'+x+'" y="'+y+
      '" text-anchor="middle" dominant-baseline="central" aria-hidden="true">'+ar(index+1)+'</text></a>';
  }).join('')+'</svg>';
const tradeGeographyAtlas='<section class="section" id="outside-trade-geographic"><h2>خريطة وصلات دمشق التجارية</h2>'+
  '<p>تحدد العلامات مراكز المدن على خريطة حديثة. تصل الخطوط بين مواضع ذكرتها الشواهد وتتيح مقارنة جهاتها، بينما يعود تعيين مسار سكة أو طريق تاريخي إلى الوثائق الخاصة به.</p>'+
  '<div class="trade-geography-grid"><figure>'+tradeMapGraphic+
  '<figcaption>اليابسة من '+link(sources.naturalEarthTradeCoast[1],'ناتشورال إيرث')+' · المراكز من '+link(sources.geoNamesTradeCenters[1],'جيونيمز')+'</figcaption></figure>'+
  '<div><h3>المواضع</h3><ol class="trade-geography-places">'+tradeMapCenters.map(([id,label])=>
    '<li>'+link(outsideTradeAtlasLink(id),label)+'</li>').join('')+'</ol>'+
  '<h3>الوصلات ودراساتها</h3><ul class="trade-geography-legend">'+tradeMapConnections.map(([kind,label, ,study])=>
    '<li><span class="trade-geography-swatch trade-geography-'+kind+'" aria-hidden="true"></span>'+link(pArticle(study),label)+'</li>'
  ).join('')+'</ul><p>'+link('library.html#outside-trade-register','راجع سجل التجارة الكامل')+'</p></div></div></section>';
const outsideTradeAtlasPaths='<section class="section" id="outside-trade-atlas"><h2>طرق التجارة بين دمشق ومدن الشام</h2>'+
  '<p>تبيّن المسارات ترتيب المواضع التي يذكرها الشاهد. اضغط على الموضع لقراءة بطاقته، أو افتح الدراسة لمعرفة زمن الرحلة ومسار السلع.</p>'+
  '<div class="trade-paths">'+outsideTradePaths.map(([id,title,description,stops,study,refs])=>
    '<figure id="trade-path-'+safe(id)+'"><figcaption><h3>'+safe(title)+'</h3><p>'+safe(description)+'</p></figcaption>'+
    '<ol class="trade-stops">'+stops.map(place=>'<li>'+link(outsideTradeAtlasLink(place),by(places,place).title)+'</li>').join('')+'</ol>'+
    '<p>'+link(pArticle(study),'قراءة المسار')+' · '+refLinks(refs)+'</p></figure>'
  ).join('')+'</div><p>تتبع الأسهم ترتيب المواضع في الشاهد، وتُعطى المسافات من مصدرها حين تتوفر. '+
  link('library.html#outside-trade-register','سجل التجارة')+' · '+link(sources.aleppoArchiveCaravanLink[1],'قافلة حلب في أرشيف حلب')+'</p></section>';
const worshipSchoolAtlasLink=id=>'atlas.html?layer=worship-schools&place='+encodeURIComponent(id)+'#place-'+id;
const worshipRegionWidth=500;
const worshipRegionHeight=530;
const worshipRegionBounds=[36.14,33.4,36.64,33.91];
const [worshipWest,worshipSouth,worshipEast,worshipNorth]=worshipRegionBounds;
const projectWorshipPoint=([longitude,latitude])=>[
  Math.round((longitude-worshipWest)/(worshipEast-worshipWest)*worshipRegionWidth),
  Math.round((worshipNorth-latitude)/(worshipNorth-worshipSouth)*worshipRegionHeight)
];
const longitudeGrid=[36.2,36.3,36.4,36.5,36.6].map(longitude=>{
  const [x]=projectWorshipPoint([longitude,worshipSouth]);
  return '<path d="M'+x+' 0V'+worshipRegionHeight+'"/><text x="'+x+'" y="516" text-anchor="middle">'+longitude.toFixed(1)+'</text>';
}).join('');
const latitudeGrid=[33.5,33.6,33.7,33.8,33.9].map(latitude=>{
  const [,y]=projectWorshipPoint([worshipWest,latitude]);
  return '<path d="M0 '+y+'H'+worshipRegionWidth+'"/><text x="12" y="'+(y+16)+'">'+latitude.toFixed(1)+'</text>';
}).join('');
const worshipRegionPlot='<svg class="worship-region-map" viewBox="0 0 '+worshipRegionWidth+' '+worshipRegionHeight+
  '" role="group" aria-labelledby="worship-region-title worship-region-description">'+
  '<title id="worship-region-title">مؤسسات من دمشق إلى القلمون</title>'+
  '<desc id="worship-region-description">معلولا وصيدنايا في الشمال، والهامة غرب دمشق، وحرستا وعربين وحمورية إلى الشرق، والسيدة زينب جنوبًا. العلامات المرقمة تفتح بطاقات الدليل.</desc>'+
  '<g class="worship-region-gridlines" aria-hidden="true">'+longitudeGrid+latitudeGrid+'</g>'+
  '<g class="worship-region-north" aria-hidden="true"><path d="M465 61V34M458 41L465 34L472 41"/>'+
  '<text x="465" y="84" text-anchor="middle">شمال</text></g>'+
  worshipRegionalMarkers.map(([id,label,coordinates,[dx,dy]],index)=>{
    const [x,y]=projectWorshipPoint(coordinates);
    const labelX=x+dx;
    const labelY=y+dy;
    return '<a href="'+safe(worshipSchoolAtlasLink(id))+'" aria-label="'+safe(label)+'">'+
      (dx||dy?'<path d="M'+x+' '+y+'L'+labelX+' '+labelY+'"/><circle class="worship-region-origin" cx="'+x+'" cy="'+y+'" r="3.5"/>':'')+
      '<circle cx="'+labelX+'" cy="'+labelY+'" r="17"/><text x="'+labelX+'" y="'+labelY+
      '" text-anchor="middle" dominant-baseline="central" aria-hidden="true">'+ar(index+1)+'</text></a>';
  }).join('')+'</svg>';
const worshipRegionalAtlas='<section class="section" id="worship-region-atlas"><h2>المدارس ودور العبادة في دمشق وريفها</h2>'+
  '<p>تحدد الخريطة بعض المباني المؤرخة بالدراسات، وتستعمل مراكز البلدات عندما يحدد الخبر البلدة وحدها. الأرقام مكتوبة أيضًا في دليل المواضع.</p>'+
  '<div class="worship-region-layout"><figure>'+worshipRegionPlot+
  '<figcaption>شبكة خطوط الطول والعرض بالدرجات. مواقع الإحالات من المصادر الجغرافية بجوار أسماء المواضع.</figcaption></figure>'+
  '<div><ol class="worship-region-key">'+worshipRegionalMarkers.map(([id,label, , ,precision,ref])=>
    '<li>'+link(worshipSchoolAtlasLink(id),label)+' <small>'+safe(precision)+' · '+link(sources[ref][1],'مرجع الموقع')+'</small></li>'
  ).join('')+'</ol><p>'+link('library.html#worship-restoration-photos','صور صيدنايا ومعلولا')+' · '+
  link('library.html#worship-school-register','سجل الشواهد')+'</p></div></div></section>';
const worshipSchoolAtlas='<section class="section" id="worship-school-atlas"><h2>دليل مؤسسات العبادة والتعليم</h2>'+
  '<p>تُعرض المدارس ودور العبادة والمكتبات في المواضع التي تسمّيها المصادر. وتشرح بطاقات المكان ما حُدّد بمستوى البناء أو الحي أو المدينة.</p>'+
  '<div class="channels">'+allWorshipAtlasGroups.map(([title,ids])=>
    '<section><h3>'+safe(title)+'</h3><ul>'+ids.map(id=>'<li>'+link(worshipSchoolAtlasLink(id),by(places,id).title)+'</li>').join('')+'</ul></section>'
  ).join('')+'</div><p>'+link('library.html#worship-school-register','سجل الشواهد')+' · '+link('atlas.html#worship-region-atlas','خريطة المؤسسات من دمشق إلى القلمون')+'</p>'+
  '<details><summary>شواهد مقابلة في أرشيفي حلب والتل</summary><ul>'+
  '<li>'+link('https://dr1abooda-svg.github.io/aleppo-history/article-jdayde-church-common-courtyard.html','الرحبة والطرق المشتركة بين كنائس الجديدة في حلب')+'</li>'+
  '<li>'+link('https://dr1abooda-svg.github.io/aleppo-history/article-armenian-catholic-school-telal-teacher.html','تدريس الأرمنية في مدرسة بشارع التلل')+'</li>'+
  '<li>'+link('https://dr1abooda-svg.github.io/al-tal-minin-history/article-church-report.html','جدران الكنيسة في صحافة التل وتل منين، تشرين الأول ٢٠٠١')+'</li>'+
  '</ul></details></section>';
const politicalAtlasLink=id=>'atlas.html?layer=political-transitions&place='+encodeURIComponent(id)+'#place-'+id;
const politicalAtlas='<section class="section" id="political-transitions-atlas"><h2>مواضع الجلاء وتحولات الحياة السياسية</h2>'+
  '<p>تجمع الطبقة المواقع العامة التي تسميها المصادر. وتبيّن بطاقة الموضع إن كان التعيين على مستوى المبنى أو الساحة أو المدينة، أو بحسب اسم المكان في الوثيقة القديمة.</p>'+
  '<div class="channels">'+allPoliticalAtlasGroups.map(([title,ids])=>
    '<section><h3>'+safe(title)+'</h3><ul>'+ids.map(id=>'<li>'+link(politicalAtlasLink(id),by(places,id).title)+'</li>').join('')+'</ul></section>'
  ).join('')+'</div><p>'+link('atlas.html?layer=political-transitions#atlas-map','عرض العلامات على الخريطة')+' · '+link('library.html#political-transitions-register','البحث في سجل الوثائق والشهادات')+' · '+link('timeline.html','الخط الزمني للمدينة')+'</p><p>'+link('https://dr1abooda-svg.github.io/aleppo-history/article-aleppo-independence-diplomatic-record.html','من الانتداب إلى الاستقلال في سجلات حلب وسورية')+'</p></section>';
const mediaCultureAtlasLink=id=>'atlas.html?layer=media-culture&place='+encodeURIComponent(id)+'#place-'+id;
const mediaCultureAtlas='<section class="section" id="media-culture-atlas"><h2>المطابع والصالات والأندية في دمشق</h2>'+
  '<p>يعرض كل مدخل ما تسميه الشواهد من مبنى أو شارع أو مؤسسة. وتصل العلامات الحديثة إلى المواضع التي أمكن تعيينها على الخريطة.</p>'+
  '<div class="channels">'+allMediaCultureAtlasGroups.map(([title,ids])=>
    '<section><h3>'+safe(title)+'</h3><ul>'+ids.map(id=>'<li>'+link(mediaCultureAtlasLink(id),by(places,id).title)+'</li>').join('')+'</ul></section>'
  ).join('')+'</div><p>'+link('atlas.html?layer=media-culture#atlas-map','عرض العلامات على الخريطة')+' · '+link('library.html#media-culture-register','سجل الصحافة والفنون والرياضة')+'</p><details><summary>الطباعة والصحافة في أرشيف حلب</summary><ul><li>'+link('https://dr1abooda-svg.github.io/aleppo-history/article-maronite-press-aleppo-1857.html','المطبعة المارونية في حلب منذ سنة ١٨٥٧')+'</li><li>'+link('https://dr1abooda-svg.github.io/aleppo-history/article-taqaddum-knayder-newspaper-1909.html','الحوادث الداخلية والتقدّم في صحافة نجيب كنيدر')+'</li></ul></details></section>';
const returnAtlasLink=id=>'atlas.html?layer=return-diaspora&place='+encodeURIComponent(id)+'#place-'+id;
const returnAtlas='<section class="section" id="return-diaspora-atlas"><h2>مواضع العودة والشتات والخدمات</h2>'+
  '<p>تعيّن العلامات مراكز المدن والبلدات التي تسندها الإحداثيات المنشورة. ويصل الدليل إلى بقية المواضع على مستوى الحي أو المدينة. تغطي خطوط الطرق الخلفية رقعة الخريطة الأساسية.</p>'+
  '<div class="channels">'+returnAtlasGroups.map(([title,ids])=>
    '<section><h3>'+safe(title)+'</h3><ul>'+ids.map(id=>'<li>'+link(returnAtlasLink(id),by(places,id).title)+'</li>').join('')+'</ul></section>'
  ).join('')+'</div><p>'+link('atlas.html?layer=return-diaspora#atlas-map','عرض علامات مواضع العودة')+' · '+
  link('library.html#return-diaspora-register','سجل العودة والشتات')+'</p></section>';
const streetServiceAtlasLink=id=>'atlas.html?layer=street-services&place='+encodeURIComponent(id)+'#place-'+id;
const streetAliasMap=new Map(streetServiceAliases.map(([id,names])=>[id,names]));
const streetServiceAtlas='<section class="section" id="street-service-atlas"><h2>أسماء الشوارع ومحاور الخدمات</h2>'+
  '<p>تصل الأسماء التي ترد في الشواهد إلى بطاقة الموضع. وتبيّن الدراسة درجة التعيين وتاريخ الاسم أو خبر العمل.</p>'+
  '<div class="channels">'+streetServiceAtlasGroups.map(([title,ids])=>
    '<section><h3>'+safe(title)+'</h3><ul>'+ids.map(id=>'<li>'+link(streetServiceAtlasLink(id),by(places,id).title)+'</li>').join('')+'</ul></section>'
  ).join('')+'</div><p>'+link('atlas.html?layer=street-services#atlas-map','عرض علامات الساحات والمرافق')+' · '+
  link('library.html#street-service-register','البحث في سجل المرافق')+'</p></section>';
const streetAliasesGuide='<section class="section" id="street-place-aliases"><h2>أسماء قديمة ومتداولة للموضع نفسه</h2><ul class="refs">'+
  streetServiceAliases.map(([id,names,refs])=>'<li><strong>'+link(streetServiceAtlasLink(id),by(places,id).title)+'</strong><p>'+
    names.map(name=>'<bdi>'+safe(name)+'</bdi>').join(' · ')+' '+refLinks(refs)+'</p></li>').join('')+'</ul></section>';
const streetRoutesGuide='<section class="section" id="street-routes-register"><h2>محطات الخطوط المذكورة في الوثائق</h2>'+
  '<p>يعرض الدليل ترتيب الأسماء المنشور دون رسم مسارات في الشوارع الداخلية.</p><div class="channels">'+
  streetServiceRoutes.map(({label,date,segments,ref,article})=>'<section><h3>'+safe(label)+'</h3><p>'+safe(date)+'</p><ul>'+
    segments.map(stops=>'<li>'+stops.map(stop=>'<bdi>'+safe(stop)+'</bdi>').join(' ← ')+'</li>').join('')+
    '</ul><p>'+link(pArticle(article),'الدراسة')+' · '+refLinks([ref])+'</p></section>').join('')+
  '</div></section>';
page('atlas.html','الأطلس التاريخي','<p class="lead">قارن خرائط دمشق التاريخية بالمرجع الحديث. تُقرأ كل خريطة ضمن مقياسها ونطاقها، وتُعرض المواضع التي لم تُعيّن بدقة في الدليل النصي.</p>'+link('atlas.html#damascus-historic-plans','افتح مقارنة خريطتي ١٩٣٩ و١٩٤٢')+atlasFilters+'<div class="clips">'+picture+currentMap+'</div>'+riverGuide+waterEstateAtlas+marketGuide+craftSupplyAtlas+libraryHistoryAtlas+schoolGuide+homeGuide+railwayGuide+historicMapGuide+endowmentGuide+hillsideAtlasGuide+outerDistrictGuide+courtPlaceGuide+municipalAtlas+foodPerformanceAtlas+tramMedicalAtlas+photoEvidenceAtlas+settlementGuide+householdWaqfAtlas+vanishedAtlasGuide+waterChangeAtlasGuide+surfaceAtlasGuide+outsideTradeAtlasPaths+tradeGeographyAtlas+worshipSchoolAtlas+worshipRegionalAtlas+politicalAtlas+mediaCultureAtlas+streetServiceAtlas+returnAtlas+streetAliasesGuide+streetRoutesGuide+buildingPhaseAtlas+provincialDistanceGuide+localDistanceGuide+populationAtlasGuide+mapSourcesGuide+'<div class="section"><h2>دليل المواضع</h2><p aria-live="polite" data-filter-status></p><div class="listings" data-results>'+places.map(p=>{
  const matched = articles.filter(a=>a.places.includes(p.id));
  return '<article class="listing" id="place-'+p.id+'" data-item-place="'+p.id+'"><h3>'+safe(p.title)+'</h3>'+paragraph(p.description)+'<ul>'+matched.map(a=>'<li data-study-era="'+safe(a.era)+'" data-study-layers="'+layersFor(a).join(' ')+'">'+link(pArticle(a.id)+'?atlas='+encodeURIComponent(p.id),a.title)+'</li>').join('')+'</ul><p>'+refLinks(p.refs)+'</p></article>';
}).join('')+'</div></div>');

page('timeline.html','الخط الزمني','<p class="lead">محطات مؤرّخة في الشواهد المفحوصة، مع إبقاء التاريخ الهجري أو المدى كما ورد عندما يتاح. يمكن إدخال سنوات قبل الميلاد بإشارة السالب.</p><form data-filter="timeline" class="toolbar"><label>من سنة<input name="from" inputmode="text" size="9"></label><label>إلى سنة<input name="to" inputmode="text" size="9"></label><button type="reset" class="action">مسح الفترة</button></form><p data-filter-status aria-live="polite"></p><div class="table-scroll"><table><thead><tr><th>التاريخ</th><th>الشاهد أو الحدث</th><th>المصدر</th></tr></thead><tbody data-results>'+events.map(e=>'<tr data-start="'+e.range[0]+'" data-end="'+e.range[1]+'"><td class="inline-number">'+safe(e.year+(e.calendar?' '+e.calendar:''))+'</td><td>'+link(e.family?pFamily(e.family):pArticle(e.article),e.label)+'</td><td>'+refLinks(e.refs)+'</td></tr>').join('')+'</tbody></table></div>');

const manuscriptIndex = [
  ['damascus-psalm-greek-letter-arabic','برلين، مجموعة Sim. 6','damascusPsalmFragment'],
  ['umariyya-collection-transfer-signature-and-register','المكتبة الوطنية السورية، دفتر 4576','umariyyaTransferRegister'],
  ['umariyya-composite-3817-detached-texts','المكتبة الوطنية السورية، مجموع 3817','majmu3817Binding'],
  ['diya-booklet-3754-11-two-endowments','المكتبة الوطنية السورية، جزء 3754/11','diyaToUmariyya3754'],
  ['ibn-al-mibrad-house-samaa-897','المكتبة الوطنية السورية، مخطوط 3753/6، ورقة 79ب','ibnMibradHouseSama'],
  ['zahiriyya-shafii-catalogue-commission','المجموعات العربية على الإنترنت، النسخة columbia_aco002815','zahiriyyaShafiiPreface'],
  ['qubbat-al-khazna-aramaic-arabic-palimpsests','ترقيم شولتهس III وIV وXII في الملحق المنشور','qubbaPalimpsestsVollandt'],
  ['rifaiya-contents-vollers-825-and-758','مكتبة جامعة لايبزيغ، Vollers 825 وVollers 758','rifaiyaContentsWiesmuller'],
  ['rifaiya-ustuwani-ownership-records','مكتبة جامعة لايبزيغ، Vollers 283','rifaiyaLiebrenz']
];
const manuscriptGuide = '<section class="section" id="manuscripts"><h2>المخطوطات وقيودها</h2>'+
  '<p>تصل البطاقات إلى الدراسة التي قرأت المخطوط أو القيد، وإلى صورة أو فهرس أو وصف منشور بحسب المرجع المتاح.</p>'+
  '<div class="listings">'+manuscriptIndex.map(([id,identifier,ref])=>
    '<article class="listing"><h3>'+link(pArticle(id),by(articles,id).title)+'</h3>'+paragraph(identifier)+'<p>'+refLinks([ref])+'</p></article>'
  ).join('')+'</div></section>';
const coinShelf = '<section class="section" id="numismatics"><h2>المسكوكات ودار الضرب</h2>'+
  '<div class="table-scroll" tabindex="0" role="region" aria-label="المسكوكات وأرقام حفظها"><table><thead><tr><th scope="col">رقم الحفظ</th><th scope="col">التاريخ الهجري</th><th scope="col">إسناد دار الضرب</th><th scope="col">الدراسة</th></tr></thead><tbody>'+
  [
    ['HCR4814',79,'دمشق في فهرس أشموليان','damascus-dinar-79-mint-and-inscription','oxfordUmayyadDinar79'],
    ['NU 33665',89,'دمشق في قراءة النقش','damascus-dirham-89-named-mint','victoriaDimashqDirham89'],
    ['NU 33666',94,'دمشق في قراءة النقش مع اختلاف في عنوان الفهرس','damascus-wasit-dirhams-94-catalogue-check','victoriaDimashqDirham94'],
    ['NU 33668',94,'واسط في وصف الوجه وحقل الضرب','damascus-wasit-dirhams-94-catalogue-check','victoriaWasitDirham94'],
    ['NU 33669',106,'دمشق بالترجيح','hisham-dinars-106-110-damascus-attribution','victoriaHishamDinar106'],
    ['NU 33670',110,'دمشق بالترجيح','hisham-dinars-106-110-damascus-attribution','victoriaHishamDinar110'],
    ['NU 16171',138,'اختلاف بين ملخص الفهرس وحقل دار الضرب','abbasid-dinars-138-178-mint-discrepancy','victoriaMansurDinar138'],
    ['NU 16129',178,'اختلاف بين ملخص الفهرس وحقل دار الضرب','abbasid-dinars-138-178-mint-discrepancy','victoriaRashidDinar178']
  ].map(([inventory,year,mint,id,ref])=>'<tr><th scope="row">'+link('sources.html#'+ref,inventory)+'</th><td class="inline-number">'+ar(year)+'</td><td>'+safe(mint)+
    '</td><td>'+link(pArticle(id),by(articles,id).title)+'</td></tr>'
  ).join('')+'</tbody></table></div></section>';
const annualShelf = '<section class="section" id="provincial-yearbook"><h2>سالنامات ولاية سورية</h2>'+
  '<h3>١٢٨٥هـ، الطبعة الأولى</h3><ul>'+[
    ['annual1285Preface','syria-salname-1285-1317-editorial-structure'],
    ['annual1285LandRegister','damascus-defter-khakani-sanjak-registers-1285'],
    ['annual1285DamascusNahiyes','damascus-rural-nahiye-to-qada-1285-1317']
  ].map(([ref,id])=>'<li>'+link(pArticle(id),by(articles,id).title)+' · '+link(sources[ref][1],'صورة الصفحة')+'</li>').join('')+'</ul><h3>١٣١٦هـ، الطبعة الثلاثون</h3>'+
  '<p>الدفعة الثلاثون من سالنامات الولاية. يفتح رابط المصدر الصفحة المقصودة من النسخة المصورة. '+refLinks(['annual1316Edition'])+'</p><ul>'+
  [
    ['ص ٩٦–٩٨','annual1316ProvincialCouncil','vilayet-council-members-1316'],
    ['ص ١١٧','annual1316PrintHouse','syria-vilayet-press-type-and-lithography-1316'],
    ['ص ١٢٥','annual1316Municipality','damascus-municipal-office-staff-1316'],
    ['ص ١٧٩','annual1316DoumaSchools','douma-ghouta-primary-schools-1316'],
    ['ص ٣٣٢–٣٣٣','annual1316Population','sham-city-versus-sanjak-population-1316'],
    ['ص ٣٤٥','annual1316Distances','sham-sanjak-distance-hours-1316']
  ].map(([printed,ref,id])=>'<li>'+link(pArticle(id),by(articles,id).title)+' · '+link(sources[ref][1],printed+' في الأصل المطبوع')+'</li>').join('')+
  '</ul><h3>١٣١٧هـ، الطبعة الحادية والثلاثون</h3><ul>'+[
    ['annual1317Council','syria-vilayet-council-1285-and-1317'],
    ['annual1317RailBeirut','beirut-damascus-rail-schedule-1317'],
    ['annual1317Distances','vilayet-distance-editions-1316-1317-collation'],
    ['annual1317DoumaVillages','douma-village-hours-1317'],
    ['annual1317QatanaVillages','qatana-wadi-ajm-village-hours-1317'],
    ['annual1317NabkVillages','nabk-qalamun-village-hours-1317']
  ].map(([ref,id])=>'<li>'+link(pArticle(id),by(articles,id).title)+' · '+link(sources[ref][1],'صورة الصفحة')+'</li>').join('')+'</ul></section>';
const capitalDocumentShelf = '<section class="section" id="capital-documents"><h2>وثائق الحكم والمجلس في دمشق</h2><ul>'+
  [
    ['kingCraneCongressCable','damascus-congress-1919-resolutions'],
    ['bnfDamascusTreaty1936','franco-syrian-treaty-damascus-ratification-1936'],
    ['frusDamascusTransition1943','damascus-elections-bread-provisional-government-1943'],
    ['frusDamascusAddress1945','damascus-may-1945-letter-and-casualty-estimates'],
    ['frusDamascusCivilBuildings1945','damascus-serai-parliament-witness-1945'],
    ['unSyriaFoundingMembership','syria-un-membership-steps-1945'],
    ['parliamentRestoration2025','damascus-parliament-restoration-report-2025']
  ].map(([ref,id])=>'<li>'+link(pArticle(id),by(articles,id).title)+' '+refLinks([ref])+'</li>').join('')+'</ul></section>';
const roomShelf = '<section class="section" id="damascus-rooms"><h2>قاعات دمشق في مجموعات المتاحف</h2>'+
  '<div class="table-scroll" tabindex="0" role="region" aria-label="مقارنة سجلات القاعات"><table><thead><tr><th scope="col">المجموعة</th><th scope="col">التأريخ والنسبة في السجل</th><th scope="col">الدراسة</th></tr></thead><tbody>'+
  [
    ['المتروبوليتان، ١٩٧٠٫١٧٠','الخشب المنقوش مؤرخ في ١١١٩هـ. يظهر بعض الأجزاء ضمن مراحل تركيب لاحقة.','met-damascus-room-floor-fountain-provenance','room'],
    ['مركز كيفوركيان، جامعة نيويورك','مجموعة أخرى ضمن شحنة سنة ١٩٣٤، ترد فيها نسبة إلى القوتلي.','damascus-panels-shipped-1934-two-assemblies','metRoomSales'],
    ['متحف الآغا خان، AKM810','يسجل المتحف ١٢١٤هـ من حساب التاريخ في خاتمة القصيدة.','akm810-inscribed-date-al-burai','agaKhanRoom810'],
    ['القصر الياباني في درسدن','صناعة نحو ١٨١٠–١٨١١م، واقتناء سنة ١٨٩٩، وهبة للمتاحف سنة ١٩٣٠.','dresden-room-damascus-hagen-1930','dresdenRoomOpening'],
    ['شانغري لا، القاعة الدمشقية','ألواح من ١٧٥٠–١٨٠٠م، وأجزاء أضيفت في ١٩٥٣–١٩٥٤م.','shangri-la-damascus-room-panels-1953-54','shangriDamascusWalls'],
    ['شانغري لا، القاعة السورية','عناصر مؤرخة في ١٢٧١هـ، ورواية نسبة إلى دار للقوتلي، وأجزاء صنعت في هاواي.','shangri-syrian-room-quwatli-attribution','shangriSyrianRoom']
  ].map(([label,note,id,ref])=>'<tr><th scope="row">'+safe(label)+'</th><td>'+safe(note)+'</td><td>'+
    link(pArticle(id),by(articles,id).title)+' '+refLinks([ref])+'</td></tr>').join('')+
  '</tbody></table></div><h3>صور القاعة ١٩٧٠٫١٧٠</h3><p>المتروبوليتان، صور متاحة بموجب CC0. يظهر مع كل صورة رقمها والدراسة المرتبطة بها.</p><div class="clips">'+
  receptionRoomPhotos.map(photo=>'<figure><img src="assets/'+photo.file+'" width="'+photo.width+'" height="'+photo.height+'" loading="lazy" alt="'+safe(photo.alt)+'"><figcaption>'+
    safe(photo.caption)+' <span dir="ltr">'+safe(photo.image)+'</span> '+link(pArticle(photo.study),'الدراسة')+' '+refLinks(['metRoomOpenImages'])+'</figcaption></figure>').join('')+
  '</div></section>';
const azmPhotoShelf = '<div id="azm-matson"><h3>صور قصر العظم في مجموعة ماتسون</h3><p>تؤرّخ مكتبة الكونغرس الأصول الزجاجية بين ١٩٤٠ و١٩٤٦.</p><div class="clips"><figure>'+
  '<img src="assets/matson-azm-dining-hall.jpg" width="640" height="833" loading="lazy" alt="زاوية قاعة الطعام وفي جدرانها خزائن زجاجية وكتابات زخرفية تحت السقف">'+
  '<figcaption>قاعة الطعام عند تصوير ماتسون. <span dir="ltr">LC-DIG-matpc-00633</span> '+refLinks(['azmMatsonDining'])+'</figcaption></figure></div><ul>'+
  [
    ['قاعة الطعام في الركن الشمالي الشرقي','LC-DIG-matpc-00633','azmMatsonDining','azm-palace-matson-dining-room-and-ceiling'],
    ['سقف قاعة الطعام','LC-DIG-matpc-00634','azmMatsonDiningCeiling','azm-palace-matson-dining-room-and-ceiling'],
    ['سقفا قاعة الاستقبال','LC-DIG-matpc-00631','azmMatsonTwinCeilings','azm-palace-matson-reception-twin-ceilings'],
    ['سقف منصة الجلوس','LC-DIG-matpc-00632','azmMatsonDaisCeiling','azm-palace-matson-reception-twin-ceilings']
  ].map(([label,code,ref,id])=>'<li>'+link(sources[ref][1],label)+' <span dir="ltr">'+safe(code)+'</span> · '+link(pArticle(id),'الدراسة')+'</li>').join('')+'</ul></div>';
const houseRecordShelf = '<section class="section" id="house-records"><h2>مخططات الدور وقيود المتاع</h2>'+
  '<div class="table-scroll" tabindex="0" role="region" aria-label="فهرس شواهد الدور وما فيها"><table><thead><tr><th scope="col">الشاهد</th><th scope="col">ما يثبته</th><th scope="col">الدراسة</th></tr></thead><tbody>'+
  [
    ['دار العجلاني وبيت الطويل','واجهات وأجزاء موثقة بالرسم والمسح، مع تأريخها بحسب عناصرها.','ajlani-house-north-portal-south-court',['fayyadAglaniFacade','fayyadTawilIwan']],
    ['مخطط بيت فرحي وصورته','الشكلان ٣ و٤، صورة ٢٠١١ ومخطط الصحن الشرقي والغربي والخدمة.','farhi-house-east-west-service-courtyard-plan',['farhiCourtyardSurvey']],
    ['مخططا بيت السباعي','الطابق الأرضي والأول ضمن ملف التأهيل، وموضع الدار في مئذنة الشحم.','sibai-house-three-courtyards-and-floor-plans',['sibaiWorks','sibaiThreeCourtyards']],
    ['تركات دمشق حول سنة ١٧٠٠','قيمة البيت أو الحصة حين يذكرها السجل، مع بيان حدود العينة.','damascus-house-values-1700-qirat-and-neighborhood',['houseValues1700']],
    ['كتب فاطمة بنت الشيخ أحمد الطالب','ثلاثة عشر مجلدًا في تركة مدنية وفق قراءة الباحثين.','damascus-household-books-fatima-and-inventory-lots',['householdBooks1700']],
    ['جرد دار أحمد آغا، ١٧٩٥','أسماء أجزاء الدار والمتاع في الغرف التي سجلها الكاتب.','ahmad-agha-house-barrani-and-juwwani-1795',['guenoInventory1795','guenoRooms1795']]
  ].map(([label,note,id,refs])=>'<tr><th scope="row">'+safe(label)+'</th><td>'+safe(note)+'</td><td>'+
    link(pArticle(id),by(articles,id).title)+' '+refLinks(refs)+'</td></tr>').join('')+
  '</tbody></table></div>'+azmPhotoShelf+'</section>';
const transportShelf = '<section class="section" id="transport-documents"><h2>وثائق السكك والترام</h2>'+
  '<h3>خط بيروت ودمشق في صور بونفيس</h3><p>صورتان من ألبوم أعمال السكة سنة ١٨٩٥، محفوظ في المكتبة الوطنية الفرنسية. نسختا العرض في الملك العام.</p><div class="clips">'+
  westernRailPhotos.map(photo=>'<figure><img src="assets/'+photo.file+'" width="'+photo.width+'" height="'+photo.height+'" loading="lazy" alt="'+safe(photo.alt)+'"><figcaption>'+
    safe(photo.caption)+' '+link(pArticle(photo.study),'الدراسة')+' '+refLinks([photo.ref])+'</figcaption></figure>').join('')+
  '</div><h3>دليل الجداول والملفات</h3>'+
  '<div class="table-scroll" tabindex="0" role="region" aria-label="وثائق السكك والترام"><table><thead><tr><th scope="col">الوثيقة</th><th scope="col">ما يمكن قراءته</th><th scope="col">الدراسة</th></tr></thead><tbody>'+
  [
    ['سالنامة سورية ١٣١٧هـ، ص ٣٧٤','محطات الميدان إلى المزيريب وأوقات السير المقررة.','midan-muzayrib-hauran-rail-schedule-1317',['annual1317RailHauran']],
    ['سالنامة سورية ١٣١٧هـ، ص ٣٧٥–٣٧٦','مواعيد بيروت والميدان ونقاط التوقف في وادي بردى والتعرفة المطبوعة.','beirut-damascus-rail-schedule-1317',['annual1317RailBeirut']],
    ['التقرير الهندسي، ١٨٩٨','رسم القاطرة على القطاعات المسننة وقراءة الانحدار في جبل لبنان.','beirut-damascus-abt-rack-rail-1898',['railwayAbt1898']],
    ['دليل سورية وفلسطين، ص ٦٩','أطوال مسارات منفصلة إلى المزيريب وحلب ومعان.','beirut-damascus-147-km-and-muzayrib-table',['railwayGazetteerNetworks']],
    ['ملف محطة الحجاز','مدى إنشاء مبنى الركاب في القنوات ومقارنته بتواريخ الخط.','hejaz-central-station-project-opening-date-records',['hejazStationArchitecture','cemalRailRouteQadam']],
    ['ملف عقد كهرباء ورش الحجاز','تزويد الورش بالكهرباء منذ حزيران ١٩٠٩ بحسب خلاصة ملف الشركة.','damascus-hejaz-workshops-electricity-contract-1909',['damascusTramWorkshopContract']]
  ].map(([label,note,id,refs])=>'<tr><th scope="row">'+safe(label)+'</th><td>'+safe(note)+'</td><td>'+link(pArticle(id),by(articles,id).title)+' '+refLinks(refs)+'</td></tr>').join('')+
  '</tbody></table></div><p>'+link('atlas.html?layer=transport#railway-stations','مواضع المحطات في الأطلس')+' · '+link('sources.html#railwayConsularInventory','فهرس مراسلات شركة السكك في قنصلية بيروت')+'</p></section>';
const railRecoveryShelf = '<section class="section" id="damascus-rail-status"><h2>حالة مشروعات السكة والقطع المتحفية</h2>'+
  '<div class="table-scroll" tabindex="0" role="region" aria-label="حالة مشروعات السكك"><table><thead><tr>'+
  '<th scope="col">الموضوع</th><th scope="col">تاريخ الشاهد</th><th scope="col">مرحلة العمل</th><th scope="col">الدراسة ومصدرها</th></tr></thead><tbody>'+
  railRecoveryRows.map(([label,date,status,id,ref])=>'<tr><th scope="row">'+safe(label)+'</th><td>'+safe(date)+'</td><td>'+safe(status)+'</td>'+
    '<td>'+link(pArticle(id),by(articles,id).title)+' '+refLinks([ref])+'</td></tr>').join('')+
  '</tbody></table></div><p>'+link('atlas.html#damascus-historic-plans','خرائط المحطات التاريخية')+'</p></section>';
const populationComparisons = [...censusComparisons,...mobilityComparisons];
const populationNumber = new Intl.NumberFormat('ar-SY');
const populationShelf = '<section class="section" id="population-index" data-population-index><h2>أعداد السكان ووحدات العد</h2>'+
  '<p>يُظهر كل جدول اسم الوحدة والتاريخ والمصدر. تتجاور تقديرات الجهات عند تعددها.</p>'+
  '<div class="toolbar" data-population-controls hidden>'+
  selection('population-series','اختر المقارنة',populationComparisons.map(({label},i)=>[String(i),label]))+
  '</div>'+populationComparisons.map(({label,note,unit,study,values},i)=>{
    const id='population-series-'+i;
    return '<section data-population-series="'+i+'" aria-labelledby="'+id+'"><h3 id="'+id+'">'+safe(label)+'</h3>'+
      '<p>'+safe(note)+' '+link(pArticle(study),'الدراسة')+'</p>'+
      '<div class="table-scroll" tabindex="0" role="region" aria-labelledby="'+id+'"><table><thead><tr>'+
      '<th scope="col">البيان</th><th scope="col">السنة</th><th scope="col">السكان</th><th scope="col">المصدر</th></tr></thead><tbody>'+
      values.map(([year,total,ref,term])=>'<tr><th scope="row">'+safe(term??unit)+'</th><td class="inline-number">'+ar(year)+
        '</td><td class="inline-number">'+populationNumber.format(total)+'</td><td>'+refLinks([ref])+'</td></tr>').join('')+
      '</tbody></table></div></section>';
  }).join('')+'<p>'+link('atlas.html?layer=population#population-places','مواضع التعداد في الأطلس')+'</p></section>';
const migrationFamilyIndex = [
  ['shamdin-rukn-al-din-family','سعيد باشا في دليل الآثار واسم الجامع والساحة.','said-pasha-shamdin-mosque-and-name'],
  ['abd-al-qadir-al-hasani-damascus-family','مسار الإقامة في مصدرين وخبر أسري وقيود إدارية وتراجم.','abd-al-qadir-bursa-beirut-damascus-dates'],
  ['nuri-shaalan-damascus-household','رواية عائلية منشورة عن شراء الدار والانتقال إليها.','nuri-shaalan-house-purchase-and-residence'],
  ['shanawani-shaalan-family','مقابلة عن السكن والإيجار ودراسة تأسيس الجامع وتقسيم الأراضي.','shanawani-mosque-and-apartment-plots'],
  ['sibki-shaalan-housing-family','وصف البيوت وشهادة عن ترقيم الشوارع من بحث الشعلان.','sibki-houses-rentals-and-street-numbers']
];
const migrationFamilyShelf = '<section class="section" id="migration-households"><h2>شواهد إقامة العائلات في دمشق</h2>'+
  '<ul>'+migrationFamilyIndex.map(([id,description,article])=>'<li>'+link(pFamily(id),by(families,id).title)+
    ' '+safe(description)+' '+link(pArticle(article),'الدراسة')+'</li>').join('')+'</ul>'+
  '<p>'+link(pArticle('marj-al-sultan-1878-settlers-and-2006-testimony'),'شهادة عن تأسيس مرج السلطان في الغوطة')+'</p></section>';
const settlementShelf = '<section class="section" id="damascus-settlement-register"><h2>سجلات الأونروا في مخيمات ريف دمشق</h2>'+
  '<p>الأعداد تقديرات للاجئي فلسطين المسجلين في نيسان ٢٠٢٤. توثق الدراسات تواريخ التأسيس والإقامة والعودة والخدمات.</p>'+
  '<div class="table-scroll" tabindex="0" role="region" aria-label="تسجيل اللاجئين في نيسان ٢٠٢٤"><table><thead><tr>'+
  '<th scope="col">المخيم</th><th scope="col">المسجلون تقريبًا</th><th scope="col">الدراسة والمصدر</th></tr></thead><tbody>'+
  settlementRegister.map(({place,number,study,ref})=>'<tr><th scope="row">'+
    link('atlas.html?place='+place+'&layer=population#place-'+place,by(places,place).title)+'</th>'+
    '<td class="inline-number">'+populationNumber.format(number)+'</td><td>'+link(pArticle(study),by(articles,study).title)+
    ' '+refLinks([ref])+'</td></tr>').join('')+'</tbody></table></div>'+
  '<p>'+link(pArticle('husseiniyeh-return-and-school-access-2015'),'العودة إلى الحسينية واستئناف التعليم')+' · '+
  link(pArticle('mics-2006-and-damascus-mezzeh-fieldwork-2026'),'المسوح العنقودية لسكان سورية')+'</p></section>';
const comparePlates = hillsideViewPlates.slice(0,2);
const paintedPlate = hillsideViewPlates[2];
const hillsideImg = ({file,width,height,alt})=>'<img src="assets/'+safe(file)+'" width="'+width+'" height="'+height+'" loading="lazy" alt="'+safe(alt)+'">';
const hillsideNumber = (x,y)=>ar(x)+'، '+ar(y);
const hillsidePhotoShelf = '<section class="section" id="hillside-panorama" data-hillside-comparison><h2>الصالحية في لوحَي ماتسون ولوحة تيرويت</h2>'+
  '<p>يتطابق المشهد في لوحَي ماتسون. قيس الفارق في العرض عند سبع علامات على الصورة، والطرف الظاهر من كل نسخة يتغير باستعمال المزلاق.</p>'+
  '<div class="hillside-controls" data-hillside-controls hidden><label for="hillside-reveal">إظهار اللوح الثاني</label>'+
  '<input id="hillside-reveal" type="range" dir="ltr" min="0" max="100" value="50" aria-controls="hillside-photo-view">'+
  '<output for="hillside-reveal" data-hillside-level></output></div>'+
  '<div class="hillside-photo-view" id="hillside-photo-view" dir="ltr" data-hillside-view>'+
    hillsideImg(comparePlates[0])+'<div class="hillside-photo-second" style="--plate-registration:'+safe(hillsideRegistration.transform)+'">'+hillsideImg(comparePlates[1])+'</div>'+
  '</div><ul class="hillside-credits">'+comparePlates.map(photo=>'<li>'+safe(photo.copy)+' <bdi dir="ltr">'+safe(photo.id)+'</bdi> '+refLinks([photo.ref])+'</li>').join('')+'</ul>'+
  '<details><summary>علامات المطابقة السبع</summary>'+
    '<p>الإحداثيان الأفقي والرأسي بالبكسل من طرف كل صورة بعد توحيد مساحة القياس إلى '+ar(hillsideRegistration.width)+' × '+ar(hillsideRegistration.height)+
    '. أكبر فارق متبقٍ عند هذه العلامات نحو ٠٫٨ بكسل. تصف الأرقام محاذاة الصورتين في العرض.</p>'+
    '<div class="table-scroll" tabindex="0" role="region" aria-label="قياسات مطابقة اللوحين"><table><thead><tr><th scope="col">العلامة</th>'+
    '<th scope="col">اللوح ٠٧٠٤١</th><th scope="col">اللوح ٠٧٠٤٢</th></tr></thead><tbody>'+
    hillsideViewControls.map(([label,x,y,u,v])=>'<tr><th scope="row">'+safe(label)+'</th><td class="inline-number">'+hillsideNumber(x,y)+
      '</td><td class="inline-number">'+hillsideNumber(u,v)+'</td></tr>').join('')+
    '</tbody></table></div></details>'+
  '<figure class="hillside-watercolor">'+hillsideImg(paintedPlate)+'<figcaption>'+safe(paintedPlate.copy)+'، '+safe(paintedPlate.artist)+
    ' <bdi dir="ltr">'+safe(paintedPlate.id)+'</bdi> '+link(paintedPlate.license,'CC BY-SA 2.5')+' '+refLinks([paintedPlate.ref])+'</figcaption></figure>'+
  '<p>'+link(pArticle('salihiyya-matson-plates-reading-the-versions'),'دراسة مطابقة اللوحين')+' · '+link(pArticle('salihiyya-tyrwhitt-1907-painted-city-and-orchards'),'قراءة لوحة تيرويت')+
    ' · '+link('atlas.html?layer=hillside#salihiyya-hillside','مواضع السفح في الأطلس')+'</p></section>';
const outerDistrictDocuments = [
  ['سكن دار ناظم باشا وتسلسل حصصها','رواية عن السكن في ١٩٠٥، ووصف سجل الحصص الذي لا يورد تاريخ كل بيع.','nazim-palace-ownership-shares-and-dates',['nazimHouseDesign','nazimHouseTransfers']],
  ['دار العفيف ومقر الأعمال','بيت سكنه فيصل، وقصر مارس فيه العمل زمن المملكة السورية.','faysal-afif-residence-and-muhajirin-offices',['faysalResidenceAndOffice','damascusSalhiyePropertyInventory']],
  ['قصر العابد في المهاجرين','تأريخ اكتمال البناء في الدراسة، وحساب أجرة مقر الرئاسة في ١٩٣٢.','mustafa-abed-palace-and-presidency-1932',['mustafaAbedPalaceDurham']],
  ['نقش تربة الركنية','دار وحوانيت وجنينة موقوفة لخدمة التربة في سفح قاسيون.','rukniyya-tomb-inscription-urban-endowment',['awqafRukniyyaSaha']],
  ['محكمة الميدان','قراءة معاملات العقار والتركات في دراسة تمتد من ١٧٤٢ إلى ١٨٣٠.','midan-marino-court-records-1742-1830',['midanMarinoBook','midanMarinoCourtReview']],
  ['أسماء قطاعات الميدان','الميدان التحتاني والفوقاني في خريطتي الانتداب، مع معالم تعيّنها بطاقات العمارة.','midan-tahtani-fawqani-on-1939-and-1942-plans',['damascusPlan1939','damascusPlan1942']],
  ['جامعان يحملان اسم منجك','أحدهما في سوق الجرمانية بالميدان والآخر خارج باب السلام.','manjak-midan-and-aqsab-two-mosques',['midanManjakSurvey','aqsabManjakEncyclopedia']],
  ['دارٌ ومركز للوثائق في ساروجة','تأريخ الدار وقرار تأسيس المركز ثم الاستملاك والترميم.','khaled-azm-house-document-centre-timing',['saroujaAzmHouseSurvey','saroujaHistoricalDocumentsCentre']],
  ['حادثتان في ساروجة','حريق قرب جامع الورد في ٢٠١٦، وحريق أصاب دارَي العظم واليوسف في ٢٠٢٣.','sarouja-fires-2016-2023-and-built-memory',['saroujaFire2016UNESCO','saroujaFire2023HLP']]
];
const outerDistrictShelf = '<section class="section" id="outside-walls-documents"><h2>شواهد العمران خارج السور</h2>'+
  '<div class="table-scroll" tabindex="0" role="region" aria-label="شواهد العمران خارج السور"><table><thead><tr>'+
  '<th scope="col">الشاهد</th><th scope="col">ماذا يثبت؟</th><th scope="col">المصدر</th></tr></thead><tbody>'+
  outerDistrictDocuments.map(([title,scope,id,refs])=>'<tr><th scope="row">'+link(pArticle(id),title)+
    '</th><td>'+safe(scope)+'</td><td>'+refLinks(refs)+'</td></tr>').join('')+
  '</tbody></table></div><p>'+link('atlas.html?layer=hillside#outside-walls-places','اعرض مواضع الأحياء في الأطلس')+'</p></section>';
const nameEvidenceKinds = [['fatima','فاطمة بنت محمد في السجل الأول'],['nisba','قراءات الاسم والنسبة'],['books','أسماء المؤلفين'],['courts','أصحاب الوظائف والمهن']];
const nameEvidenceRows = [
  ['fatima','فاطمة بنت محمد الشدّاد','رمضان ٩٩٢هـ، قيد D-1-74-2','وكيلة عن إخوتها في المطالبة بدين التاجر المتوفى، أبيها.','fatima-shaddad-1584-siblings-agency',['fatimaShaddadD1742']],
  ['fatima','فاطمة بنت محمد المعروفة ببنت العجمي','شوال ٩٩١هـ، قيد D-1-32-3','مطالبة بدين على رجل عُرف بالقارئ. ما زال أول اسمه غير مقروء.','fatima-bint-al-ajami-1583-loan',['fatimaAjamiD1323']],
  ['fatima','فاطمة بنت محمد الخيضري','رمضان ٩٩٢هـ، قيد D-1-67','طالبت عن طريق وكيل بكسوة ومتاع وحصة من مواشٍ.','fatima-khaydari-1584-property-and-deputy',['fatimaKhaydariD167']],
  ['nisba','فاطمة بنت أحمد، السبطي أو السبكي','شاهد باب الصغير، رجب ٤٣٩هـ','متحف بلا حدود يقرأ السبطي. ترى مولدر السبكي وتذكر وجه الاختلاف.','fatima-sibti-subki-competing-epitaph-readings',['saghirFatima','fatimaMulderInscription']],
  ['nisba','الحسن الصفّوري البوريني الدمشقي','القرنان العاشر والحادي عشر الهجريان','صفّورية جهة المولد والأم، وبورين نسبة الأب، ودمشق مكان التعلم والوفاة.','burini-saffuri-and-burini-damascus-nisbas',['buriniBiography','buriniDamascusEdition']],
  ['nisba','تقي الدين أبو بكر الحصني ومحمد أديب الحصني','زاوية مملوكية وترجمة انتهت بالوفاة في ١٩٤٠','أبو بكر واقف الزاوية. أديب صاحب منتخبات التواريخ.','two-taqi-al-din-al-husni-damascus',['husniZawiyaEndowment','adibHusniDamascusBiography']],
  ['books','محمد أمين وعلاء الدين ابن عابدين','رد المحتار وتكملته، بولاق ١٢٩٩هـ','الأب صاحب الردّ، والابن صاحب قرة عيون الأخيار.','ibn-abidin-father-son-radd-takmila',['abidinFatherTextBibliography','abidinSonBulaq1299']],
  ['books','نجم الدين وكمال الدين الغزّي','تراجم القرن العاشر وفهرس النعت الأكمل','يفصل اسم الأب واللقب وزمن التأليف بين صاحبَي العملين.','najm-and-kamal-ghazzi-separate-works',['najmGhazziThreeMuhammads','kamalGhazziCatalogue']],
  ['books','علي والقاسم ابن عساكر','فهرس مخطوط تاريخ دمشق وترجمة القاسم','علي مؤلف التاريخ وأبو القاسم كنيته. القاسم ابنه الراوي وصاحب الذيل.','ali-qasim-ibn-asakir-authorship-hearing',['ibnAsakirManuscriptEntry964','qasimIbnAsakirKahhala']],
  ['books','زكي الدين وعلم الدين البرزالي','خط قطعة سنة ٦١٤هـ والمقتفي','الناسخ في سلسلة زكي الدين؛ مولد علم الدين في ٦٦٥هـ.','birzali-scribe-614-and-alam-aldin-historian',['ibnAsakirManuscriptEntry964','birzaliFamilyChronicle']],
  ['courts','محمد راغب المكي','سجل الصالحية ٦٩١، ١٢٩٤هـ','قاضٍ في الصالحية. يميّزه الجدول عن أحمد والمكي الشريف.','makki-three-judges-and-salihiyya-register-691',['damascusJudgesCircuits','damascusJudgesTableMakki']],
  ['courts','سليم النحلاوي الطيبي','متن دراسة القضاة وجدولها','تختلف زيادة محمد والنحلاوي بين الموضعين. المطابقة مرجّحة.','nahlawi-tibi-judge-and-title-variant',['damascusJudgesCircuits','damascusJudgesTableMakki']],
  ['courts','محمد حسن الشطي في فهرس العدلية','القيود ٨٨٢ و٩٠٣ و٩١٤','عنوان الترجمة يورد محمد حسن، والمتن يبدأ بحسن بن محمد بن حسن.','muhammad-hasan-shatti-and-minutes-title',['register56Staff','register56Names']],
  ['books','محمد خليل بن علي المرادي','سلك الدرر في أعيان القرن الثاني عشر','يعين الفهرس عليًّا والدًا للمؤلف، ويذكر سلك الدرر توليه إفتاء الحنفية.','khalil-muradi-printed-and-manuscript-signature',['khalilMuradiAuthority','muradiSulkText']],
  ['courts','محيي الدين الإدلبي وحمدي الإدلبي','١٨٦١ و١٩٢٩','الأول قاضٍ في القرن التاسع عشر، والثاني طبيب تذكره شواهد المهاجرين.','idlibi-muhyi-al-din-and-hamdi-explicit-dates',['damascusJudgesTableIdlibi','idlibiPublicReading']],
  ['courts','عبد المحسن الأسطواني','ترجمة سجل العدلية ١٩٣٣–١٩٣٤','ترد صيغة عبد الحسن في مطلع ترجمة صاحب السجل، ويثبت الفهرس والمعجم عبد المحسن بن عبد القادر.','abd-muhsin-ustuwani-and-abd-qadir-book-owner',['abdMuhsinUstuwaniMarmara','abdMuhsinUstuwaniDictionary']]
];
const nameEvidenceShelf = '<section class="section" id="name-evidence" data-name-evidence><h2>مقارنة الأسماء المتشابهة</h2>'+
  '<p>ابدأ برقم القيد أو اسم الأب أو دور الشخص في الشاهد. يبيّن كل صف درجة المطابقة عندما تختلف القراءات.</p>'+
  '<div class="toolbar" data-name-evidence-controls hidden>'+selection('name-evidence-kind','اعرض',nameEvidenceKinds)+
  '<span data-name-evidence-count role="status"></span></div>'+
  '<div class="table-scroll" tabindex="0" role="region" aria-label="جدول الأسماء وشواهدها"><table role="table"><thead role="rowgroup"><tr role="row">'+
  '<th scope="col" role="columnheader">الاسم كما ورد</th><th scope="col" role="columnheader">الزمن أو رقم القيد</th>'+
  '<th scope="col" role="columnheader">قرينة التعيين</th><th scope="col" role="columnheader">الشواهد</th></tr></thead><tbody role="rowgroup">'+
  nameEvidenceRows.map(([kind,who,locator,detail,id,refs])=>'<tr role="row" data-name-evidence-kind="'+kind+'"><th scope="row" role="rowheader">'+
    link(pArticle(id),who)+'</th><td role="cell">'+safe(locator).replace(/D-1-\d+(?:-\d+)?/g,'<bdi dir="ltr">$&</bdi>')+
    '</td><td role="cell">'+safe(detail)+'</td><td role="cell">'+refLinks(refs)+'</td></tr>'
  ).join('')+'</tbody></table></div><p>'+link('atlas.html?layer=courts#court-register-places','افتح دليل مواضع المحاكم')+'</p></section>';
const register56Shelf = '<section class="section" id="register-250-56" data-court-case-index><h2>دليل قضايا سجل العدلية ٢٥٠/٥٦</h2>'+
  '<p id="register-250-56-description">قضايا مختارة من ١٩٣٣–١٩٣٤. يحيل كل رقم إلى الدراسة وصفحات الفهارس التي ورد فيها. قد تُذكر عدة مواضع ضمن قضية واحدة.</p>'+
  '<p>'+link(pArticle('court-book-250-56-and-internal-register-14'),'كيف عُيّن الدفتر؟')+' · '+link('atlas.html?layer=courts#court-register-places','مواضع السجل في الأطلس')+'</p>'+
  '<form class="toolbar" hidden><label>رقم القضية<input type="search" name="case" inputmode="numeric" autocomplete="off" aria-describedby="register-250-56-description"></label>'+
  '<button class="action" type="reset">مسح البحث</button></form><p data-case-status role="status" hidden></p>'+
  '<div class="table-scroll" role="region" aria-label="جدول قضايا العدلية"><table role="table"><thead role="rowgroup"><tr role="row">'+
  '<th scope="col" role="columnheader">رقم القضية والدراسة</th><th scope="col" role="columnheader">مدخل الفهرس</th>'+
  '<th scope="col" role="columnheader">إحالات موازية</th><th scope="col" role="columnheader">الشواهد</th></tr></thead><tbody role="rowgroup">'+
  register56Cases.map(([number,kind,localities,id,refs])=>'<tr role="row" data-case-number="'+number+'"><th scope="row" role="rowheader">'+
    link(pArticle(id),ar(number))+'</th><td role="cell">'+safe(kind)+'</td><td role="cell">'+safe(localities)+'</td><td role="cell">'+refLinks(refs)+'</td></tr>'
  ).join('')+'</tbody></table></div></section>';
const buildingPhaseKinds = [['palace','القصور والدور'],['khan','الخانات'],['bath','الحمّامات']];
const buildingPhaseStages = [['build','الإنشاء'],['repair','الترميم والتأهيل'],['use','الاستعمال والإتاحة'],['survey','المسح والتوثيق']];
const buildingPhaseRows = [
  ['palace','build','ablaq-palace-sharaf-qibli','٦٦٥–٦٦٨هـ','عمارة القصر في الميدان القبلي.','ablaq-palace-ibn-khaldun-and-takiyya-site',['ablaqPalaceIbnKhaldun','ablaqPalaceShihabi']],
  ['palace','use','nazim-pasha-muhajirin-villa','آب ١٩٢٠','زيارة غورو والمأدبة في قصر المهاجرين.','nazim-palace-gouraud-dinner-1920',['nazimPalaceGouraudDinner','nazimPalaceMemoir1920']],
  ['palace','use','azm-palace-damascus','١٩٢٢–١٩٤٦','استعمال القصر معهدًا في وثائق البحث.','azm-palace-institute-1922-1946',['azmIfpoCatalog']],
  ['palace','use','azm-palace-damascus','١٣ أيلول ١٩٥٤','افتتاح متحف التقاليد الشعبية في الحرملك.','azm-palace-museum-1954-textile-displays',['azmMuseumEncyclopedia','azmMitConservation']],
  ['palace','survey','damascus-palace-hotel-jawzat','١٩٥٨–١٩٥٩ أو ١٩٦١','روايتان عن تاريخ حريق الفندق.','damascus-palace-hotel-house-and-fire',['damascusPalaceHotelArmashi','damascusPalaceHotelFolk']],
  ['palace','repair','azm-palace-damascus','أوائل الستينيات','بدء ترميم جناح الاستقبال.','azm-palace-salamlik-restoration-shafiq-imam',['azmMitConservation','azmProjectBrief']],
  ['palace','survey','azm-palace-damascus','٢٠١٧','عرض سحابة النقاط في محاضر إيكوموس.','azm-palace-anqa-point-cloud-record',['azmAnqaPointCloud']],
  ['khan','repair','khan-asad-pasha','آذار ١٩٨٦','معاينة الركائز وأعمال التدعيم.','asad-khan-piers-conservation-review-1986',['asadKhanPierSequence','asadKhanReviewVisit']],
  ['khan','survey','khan-dikkeh','١٩٨١ و٢٠٠٨','مخطط وصورة ثم وصف المحال والمكاتب والمخازن.','dikka-khan-1981-plan-and-2008-storage',['khansGtzDikka']],
  ['khan','repair','khan-al-muradiyya-khayyatin','٢٠٠٤ و٢٠٠٨','تجديد الصحن على يد المستأجرين كما رصده الجرد.','muradiyya-khan-courtyard-tenant-works-2004',['khansGtzMuradiyya']],
  ['khan','repair','khan-al-tutun','٢٠٠٨','مقترحات الصيانة وتجربة لجنة التأهيل.','tutun-khan-participatory-rehabilitation-2008',['khansGtzTutunPilot']],
  ['khan','survey','khan-al-sanubar','٢٠٠٨','توثيق البقايا والمحلات والمخازن في المعاينة.','sanubar-khan-2008-surviving-building',['khansGtzSanubar']],
  ['khan','survey','khan-al-rizz','٢٠٠٨','صور المخازن ومقترحات تحسين الصحن.','rizz-khan-storage-and-repair-proposals-2008',['khansGtzRizz']],
  ['khan','use','khan-sulayman-pasha-midhat','٥ كانون الثاني ٢٠٢٦','افتتاح استعمال الخان فندقًا.','sulayman-khan-2026-hotel-opening',['sulaymanKhanOpeningArabic','sulaymanKhanOpeningEnglish']],
  ['khan','use','khan-asad-pasha','٧ تشرين الأول ٢٠٢٦','إعادة فتح الخان للزوار والفعاليات.','asad-khan-october-2026-cultural-reopening',['asadKhanOpened2026','asadKhanClosureReview2026']],
  ['bath','build','hammam-jarrah-qasr-al-hujjaj','٧٩٩هـ','خبر افتتاح حمّام النشو ومطابقته بالجرّاح.','jarrah-bath-nashu-opening-and-repair-inscription',['jarrahBathEncyclopedia']],
  ['bath','build','hammam-tayruzi-bab-sreija','٨٢٣ و٨٤٨هـ','نقش تأسيس الجامع وخبر افتتاح الحمّام.','tayruzi-bath-848-and-mosque-inscriptions',['mosqueTawriziSurvey','bathTayruziSurvey']],
  ['bath','build','hammam-bakri-bab-tuma','١٠٢٦هـ','قراءة تأريخ الحمّام لأبي المواهب.','bakri-bath-abu-al-mawahib-inscription-and-plan',['munajjidBaths19','bathBakriInscription']],
  ['bath','build','hammam-fathi-midan','١١٥٦ و١١٥٨هـ','تاريخان للعمارة والكتابة في المصادر.','fathi-midan-bath-inscription-1156-1158',['bathFathiInscription','munajjidBathsMidan']],
  ['bath','repair','hammam-malika-darwishiyya','١٩٢٥ ثم مطلع الخمسينيات','حريق ثم إصلاح وإزالة في أعمال التنظيم.','malika-bath-fire-and-postwar-removal',['bathAqiqiShihabi']],
  ['bath','use','hammam-jowzeh-sarouja','١٩٤١ و١٩٦٩','انتقال الملكية إلى آل الموصلّي ثم المحافظة.','jowzeh-bath-ownership-and-repairs-1701-1969',['jowzehPropertySurvey']],
  ['bath','survey','hammam-ammuna-uqayba','١٩٤٢ و٢٠٠٦','مقارنة مخططَي الحمّام قبل التأهيل.','ammuna-1942-2006-plans-and-2007-materials',['ammunaMeasuredPlans']],
  ['bath','repair','hammam-tayruzi-bab-sreija','٢٠٠٥','تجديد المضاوي والقباب والأرضيات.','tayruzi-bath-2005-dome-and-compartments',['bathTayruziSurvey']],
  ['bath','repair','hammam-ammuna-uqayba','٢٠٠٨–٢٠١٠','أعمال التأهيل وتعديل توزيع الخدمات.','ammuna-2008-2016-rehabilitation-and-use',['ammunaAdaptations','ammuna2010Evaluation']],
  ['bath','use','hammam-nawfra-jayrun','صيف ٢٠٢٢','استعمال متأخر لحمّام النوفرة كما وصفته الدورية.','nawfra-bath-darb-al-ajam-2022-use',['nawfraFolkUse']]
];
const buildingPhaseShelf = '<section class="section" id="building-phases" data-building-phases><h2>القصور والخانات والحمّامات عبر مراحلها</h2>'+
  '<p>يعرض كل صف المنشأة وتاريخ الشاهد وما سجّله من بناء أو ترميم أو استعمال. تظهر الأعمال المقترحة بصفتها في وثيقة المشروع.</p>'+
  '<div class="toolbar" data-name-evidence-controls hidden>'+selection('building-kind','نوع المنشأة',buildingPhaseKinds)+
  selection('building-stage','المرحلة',buildingPhaseStages)+
  '<span data-name-evidence-count role="status"></span></div>'+
  '<div class="table-scroll" role="region" aria-label="جدول مراحل المنشآت"><table role="table"><thead role="rowgroup"><tr role="row">'+
  '<th scope="col" role="columnheader">المنشأة</th><th scope="col" role="columnheader">التاريخ</th>'+
  '<th scope="col" role="columnheader">المرحلة والدراسة</th><th scope="col" role="columnheader">الشواهد</th></tr></thead><tbody role="rowgroup">'+
  buildingPhaseRows.map(([kind,stage,place,date,description,id,refs])=>'<tr role="row" data-name-evidence-kind="'+kind+'" data-building-stage="'+stage+'"><th scope="row" role="rowheader">'+
    link('atlas.html?place='+place+'&layer=building-history#place-'+place,by(places,place).title)+'</th><td role="cell">'+safe(date)+
    '</td><td role="cell">'+link(pArticle(id),description)+'</td><td role="cell">'+refLinks(refs)+'</td></tr>'
  ).join('')+'</tbody></table></div></section>';
const waterEstateColumns = ['الموضع والدراسة','البند','العدد والتعرفة','المبلغ المدوّن','الحاصل الحسابي','الشاهد'];
const waterEstateKinds = [['mill','الطواحين'],['orchard','البساتين والأراضي']];
const waterEstateRows = [...damascusEstateRows,...ghoutaEstateRows].sort((a,b)=>a[1].localeCompare(b[1],'ar',{numeric:true}));
const waterEstateShelf = '<section class="section" id="mill-and-orchard-registers" data-water-estates><h2>إيراد البساتين والطواحين في دفتر سنة ٩٧٧هـ</h2>'+
  '<p>التعرفة والمبالغ بالآقجة. الحاصل الحسابي يطبّق التعرفة المذكورة على الوحدات كما وردت في كل بند. ويتطلب تعيين المقبوض الفعلي سندًا ماليًا إضافيًا.</p>'+
  '<div class="toolbar" data-name-evidence-controls hidden>'+selection('water-estate-kind','نوع القيد',waterEstateKinds)+
  '<span data-name-evidence-count role="status"></span></div>'+
  '<div class="table-scroll" role="region" aria-label="جدول إيراد البساتين والطواحين"><table role="table"><thead role="rowgroup"><tr role="row">'+
  waterEstateColumns.map(title=>'<th scope="col" role="columnheader">'+safe(title)+'</th>').join('')+'</tr></thead><tbody role="rowgroup">'+
  waterEstateRows.map(([kind,number,id,title,calculation,recorded,computed,ref])=>
    '<tr role="row" data-name-evidence-kind="'+kind+'"><th scope="row" role="rowheader">'+link(pArticle(id),title)+'</th>'+
    [safe(number),safe(calculation),safe(recorded),safe(computed),refLinks([ref])].map((value,index)=>
      '<td role="cell"><span class="table-cell-label" aria-hidden="true">'+safe(waterEstateColumns[index+1])+'</span>'+value+'</td>'
    ).join('')+'</tr>'
  ).join('')+'</tbody></table></div><p>'+link('atlas.html?layer=mills-gardens#mills-gardens-places','مواضع البساتين والطواحين في الأطلس')+'</p></section>';
const craftRegisterColumns = ['الحرفة والدراسة','تاريخ الشاهد أو سياقه','المراحل أو جهات التداول','الشاهد'];
const craftSupplyShelf = '<section class="section" id="craft-supply-register" data-name-evidence><h2>مراحل العمل والتوريد في الحرف الدمشقية</h2>'+
  '<p>تعرض الصفوف ما سمّاه كل شاهد من أدوار ومواضع، من المواد والخيوط إلى تصنيع القطعة وبيعها أو عرضها.</p>'+
  '<div class="toolbar" data-name-evidence-controls hidden>'+selection('craft-supply-kind','مرحلة العمل',craftSupplyKinds)+
  '<span data-name-evidence-count role="status"></span></div>'+
  '<div class="table-scroll" role="region" aria-label="جدول الحرف والتوريد"><table role="table"><thead role="rowgroup"><tr role="row">'+
  craftRegisterColumns.map(title=>'<th scope="col" role="columnheader">'+safe(title)+'</th>').join('')+'</tr></thead><tbody role="rowgroup">'+
  craftSupplyRows.map(({kind,article,title,year,stages,ref})=>
    '<tr role="row" data-name-evidence-kind="'+kind+'"><th role="rowheader" scope="row">'+link(pArticle(article),title)+'</th>'+
    [safe(year),'<ul>'+stages.map(({label,place})=>'<li>'+(place ? link(craftAtlasLink(place),label) : safe(label))+'</li>').join('')+'</ul>',refLinks([ref])].map((value,index)=>
      '<td role="cell"><span class="table-cell-label" aria-hidden="true">'+safe(craftRegisterColumns[index+1])+'</span>'+value+'</td>'
    ).join('')+'</tr>'
  ).join('')+'</tbody></table></div><p>'+link('atlas.html?layer=craft-supply#craft-supply-places','مواضع الحرف وسلاسل التوريد في الأطلس')+'</p></section>';
const provenanceColumns = ['المخطوط أو المجموعة','نوع القيد','رقم الحفظ أو موضع القيد','الواقعة والموضع','الشواهد'];
const provenanceKindLabels = new Map(manuscriptProvenanceKinds);
const manuscriptProvenanceShelf = '<section class="section" id="manuscript-provenance-register" data-name-evidence><h2>سجل تداول المخطوطات</h2>'+
  '<p>تظهر النسخة في أكثر من صف حين تدل شواهدها على وقائع متباينة. اختر نوع القيد لتتبع صنع النسخة أو القراءة أو الحفظ أو المطابقة.</p>'+
  '<div class="toolbar" data-name-evidence-controls hidden>'+selection('provenance-kind','نوع القيد',manuscriptProvenanceKinds)+
  '<span data-name-evidence-count role="status"></span></div>'+
  '<div class="table-scroll" role="region" aria-label="جدول تداول المخطوطات"><table role="table"><thead role="rowgroup"><tr role="row">'+
  provenanceColumns.map(title=>'<th scope="col" role="columnheader">'+safe(title)+'</th>').join('')+'</tr></thead><tbody role="rowgroup">'+
  manuscriptProvenanceRows.map(({kind,article,title,locator,detail,place,refs})=>
    '<tr role="row" data-name-evidence-kind="'+kind+'"><th scope="row" role="rowheader">'+link(pArticle(article),title)+'</th>'+
    [safe(provenanceKindLabels.get(kind)),'<bdi>'+safe(locator)+'</bdi>',safe(detail)+(place ? ' '+link(libraryAtlasLink(place),'الموضع في الأطلس') : ''),refLinks(refs)].map((value,index)=>
      '<td role="cell"><span class="table-cell-label" aria-hidden="true">'+safe(provenanceColumns[index+1])+'</span>'+value+'</td>'
    ).join('')+'</tr>'
  ).join('')+'</tbody></table></div><p>'+link('atlas.html?layer=library-history#library-history-places','مواضع المكتبات وتداول الكتب في الأطلس')+'</p></section>';
const municipalColumns = ['القيد والدراسة','رقم السجل أو التاريخ','ما يثبته الشاهد','المصدر'];
const municipalShelf = '<section class="section" id="municipal-court-registers" data-name-evidence><h2>دليل القيود البلدية والقضائية</h2>'+
  '<p>يمكن البحث بالاسم أو برقم القيد. وتبيّن الصفوف ما يثبته كل مصدر من وقائع الإجراء أو الصلح أو افتتاح الخدمة.</p>'+
  '<div class="toolbar" data-name-evidence-controls hidden>'+selection('municipal-court-kind','نوع السجل',municipalCourtKinds)+
  '<label>رقم القيد أو كلمة منه <input type="search" data-evidence-search autocomplete="off"></label>'+
  '<span data-name-evidence-count role="status"></span></div>'+
  '<div class="table-scroll" role="region" aria-label="جدول القيود البلدية والقضائية"><table role="table"><thead role="rowgroup"><tr role="row">'+
  municipalColumns.map(title=>'<th scope="col" role="columnheader">'+safe(title)+'</th>').join('')+'</tr></thead><tbody role="rowgroup">'+
  municipalCourtRows.map(({kind,article,title,locator,detail,place,refs})=>
    '<tr role="row" data-name-evidence-kind="'+kind+'"><th scope="row" role="rowheader">'+link(pArticle(article),title)+'</th>'+
    ['<bdi>'+safe(locator)+'</bdi>',safe(detail)+' '+link(municipalAtlasLink(place),'الموضع في الأطلس'),refLinks(refs)].map((value,index)=>
      '<td role="cell"><span class="table-cell-label" aria-hidden="true">'+safe(municipalColumns[index+1])+'</span>'+value+'</td>'
    ).join('')+'</tr>'
  ).join('')+'</tbody></table></div><p>'+link('atlas.html?layer=municipal-justice#municipal-justice-places','مواضع البلدية والقضاء في الأطلس')+'</p></section>';
const foodPerformanceColumns = ['الدراسة','التاريخ أو موضع الإحالة','ما يثبته الشاهد','المصادر'];
const foodPerformanceShelf = '<section class="section" id="food-performance-register" data-name-evidence><h2>شواهد المقاهي والعروض والمطابخ والمؤونة</h2>'+
  '<p>تصف الإحالة تاريخ الشاهد أو موضعه في المصدر. وتُذكر سنة العادة أو واقعة العرض حين يعيّنها الشاهد.</p>'+
  '<div class="toolbar" data-name-evidence-controls hidden>'+selection('food-performance-kind','نوع الشاهد',foodAndPerformanceKinds)+
  '<label>اسم أو تاريخ <input type="search" data-evidence-search autocomplete="off"></label><span data-name-evidence-count role="status"></span></div>'+
  '<div class="table-scroll" role="region" aria-label="جدول شواهد المقاهي والعروض والمطابخ والمؤونة"><table role="table"><thead role="rowgroup"><tr role="row">'+
  foodPerformanceColumns.map(title=>'<th scope="col" role="columnheader">'+safe(title)+'</th>').join('')+'</tr></thead><tbody role="rowgroup">'+
  foodAndPerformanceRows.map(([kind,article,locator,detail,place,refs])=>
    '<tr role="row" data-name-evidence-kind="'+kind+'"><th scope="row" role="rowheader">'+link(pArticle(article),by(articles,article).title)+'</th>'+
    ['<bdi>'+safe(locator)+'</bdi>',safe(detail)+' '+link(foodPerformanceAtlasLink(place),'الموضع في الأطلس'),refLinks(refs)].map((value,index)=>
      '<td role="cell"><span class="table-cell-label" aria-hidden="true">'+safe(foodPerformanceColumns[index+1])+'</span>'+value+'</td>'
    ).join('')+'</tr>'
  ).join('')+'</tbody></table></div><p>'+link('atlas.html?layer=food-performance#food-performance-places','مواضع الشواهد في الأطلس')+'</p></section>';
const tramMedicalColumns = ['الدراسة','رقم الوثيقة أو التاريخ','ما يثبته الشاهد','المصادر'];
const tramMedicalShelf = '<section class="section" id="tram-medicine-register" data-name-evidence><h2>سجل الترام والطبابة</h2>'+
  '<p>اختر نوع الشاهد لتتبع مرحلة بعينها، أو ابحث باسم المكان أو تاريخ السجل أو رقم المرسوم.</p>'+
  '<div class="toolbar" data-name-evidence-controls hidden>'+selection('tram-medicine-kind','نوع الشاهد',tramMedicalKinds)+
  '<label>اسم أو تاريخ أو رقم <input type="search" data-evidence-search autocomplete="off"></label><span data-name-evidence-count role="status"></span></div>'+
  '<div class="table-scroll" role="region" aria-label="جدول شواهد الترام والطبابة"><table role="table"><thead role="rowgroup"><tr role="row">'+
  tramMedicalColumns.map(title=>'<th scope="col" role="columnheader">'+safe(title)+'</th>').join('')+'</tr></thead><tbody role="rowgroup">'+
  tramMedicalRows.map(([kind,article,locator,detail,place,refs])=>
    '<tr role="row" data-name-evidence-kind="'+kind+'"><th scope="row" role="rowheader">'+link(pArticle(article),by(articles,article).title)+'</th>'+
    ['<bdi>'+safe(locator)+'</bdi>',safe(detail)+' '+link(tramMedicalAtlasLink(place),'الموضع في الأطلس'),refLinks(refs)].map((value,index)=>
      '<td role="cell"><span class="table-cell-label" aria-hidden="true">'+safe(tramMedicalColumns[index+1])+'</span>'+value+'</td>'
    ).join('')+'</tr>'
  ).join('')+'</tbody></table></div><p>'+link('atlas.html?layer=tram-medicine#tram-medicine-places','مواضع الترام والطبابة في الأطلس')+'</p></section>';
const familyPhotoGallery = '<section class="section" id="family-photo-gallery"><h2>مختارات من الصور والوثائق المتاحة</h2><div class="clips">'+
  photoMemoryGallery.map(({file,width,height,alt,caption,source,article,license})=>
    '<figure id="photo-'+safe(article)+'"><img loading="lazy" src="assets/'+safe(file)+'" width="'+width+'" height="'+height+'" alt="'+safe(alt)+'">'+
    '<figcaption>'+safe(caption)+' '+link('sources.html#'+source,'بطاقة المصدر')+' · '+link(pArticle(article),'اقرأ الدراسة')+
    (license?' · '+link(license[1],license[0]):'')+'</figcaption></figure>'
  ).join('')+'</div></section>';
const photoEvidenceColumns = ['الدراسة','المعرّف أو التأريخ','ما يثبته الشاهد ودرجة تعيينه','المصادر'];
const photoEvidenceShelf = '<section class="section" id="family-photo-evidence" data-name-evidence><h2>سجل الذاكرة والصور العائلية</h2>'+
  '<p>توضح كل بطاقة نوع الشاهد وحدود تأريخه ونسبة الأشخاص أو المكان. تفتح روابط الصور بطاقاتها لدى الجهات الحافظة، حيث تظهر شروط استعمالها. '+link('library.html#family-photo-gallery','شاهد مختارات من الصور والوثائق المتاحة')+'</p>'+
  '<div class="toolbar" data-name-evidence-controls hidden>'+selection('family-photo-kind','نوع الشاهد',photoEvidenceKinds)+
  '<label>اسم أو تاريخ أو معرّف <input type="search" data-evidence-search autocomplete="off"></label><span data-name-evidence-count role="status"></span></div>'+
  '<div class="table-scroll" role="region" aria-label="جدول شواهد الذاكرة والصور العائلية"><table role="table"><thead role="rowgroup"><tr role="row">'+
  photoEvidenceColumns.map(title=>'<th scope="col" role="columnheader">'+safe(title)+'</th>').join('')+'</tr></thead><tbody role="rowgroup">'+
  photoEvidenceRows.map(([kind,article,locator,detail,place,refs])=>
    '<tr role="row" data-name-evidence-kind="'+kind+'"><th scope="row" role="rowheader">'+link(pArticle(article),by(articles,article).title)+'</th>'+
    ['<bdi>'+safe(locator)+'</bdi>',safe(detail)+' '+link(photoEvidenceAtlasLink(place),'الموضع في الأطلس'),refLinks(refs)].map((value,index)=>
      '<td role="cell"><span class="table-cell-label" aria-hidden="true">'+safe(photoEvidenceColumns[index+1])+'</span>'+value+'</td>'
    ).join('')+'</tr>'
  ).join('')+'</tbody></table></div><p>'+link('atlas.html?layer=family-photography#family-photo-places','مواضع الصور وإقامة الأسر')+'</p></section>';
const allUrbanEdgeRows = [...urbanEdgeRows,...edgeCompletingEvidence];
const urbanEdgeColumns = ['الدراسة','نوع الشاهد','التاريخ أو موضع الإحالة','ما يثبته الشاهد','المصادر'];
const urbanEdgeKindLabels = new Map(urbanEdgeKinds);
const urbanEdgeShelf = '<section class="section" id="urban-edge-register" data-name-evidence><h2>سجل مخططات الأحياء والأطراف وشواهدها</h2>'+
  '<p>ابحث باسم الحي أو رقم المخطط. ويحدد كل صف نوع الإحالة والمرحلة التي يمكن توثيقها من المصدر.</p>'+
  '<div class="toolbar" data-name-evidence-controls hidden>'+selection('urban-edge-kind','نوع الشاهد',urbanEdgeKinds)+
  '<label>اسم أو رقم أو تاريخ <input type="search" data-evidence-search autocomplete="off"></label><span data-name-evidence-count role="status"></span></div>'+
  '<div class="table-scroll" role="region" aria-label="سجل شواهد الأحياء الحديثة والأطراف"><table role="table"><thead role="rowgroup"><tr role="row">'+
  urbanEdgeColumns.map(title=>'<th scope="col" role="columnheader">'+safe(title)+'</th>').join('')+'</tr></thead><tbody role="rowgroup">'+
  allUrbanEdgeRows.map(([kind,article,locator,detail,place,refs])=>
    '<tr role="row" data-name-evidence-kind="'+kind+'"><th scope="row" role="rowheader">'+link(pArticle(article),by(articles,article).title)+'</th>'+
    [safe(urbanEdgeKindLabels.get(kind)),'<bdi>'+safe(locator)+'</bdi>',safe(detail)+' '+link(settlementAtlasLink(place),'الموضع في الأطلس'),refLinks(refs)].map((value,index)=>
      '<td role="cell"><span class="table-cell-label" aria-hidden="true">'+safe(urbanEdgeColumns[index+1])+'</span>'+value+'</td>'
    ).join('')+'</tr>'
  ).join('')+'</tbody></table></div><p>'+link('atlas.html?layer=urban-growth#urban-settlement-growth','خريطة لاندسات وجدول مساحات الرصد')+'</p></section>';
const allHouseholdWaqfEvidence = [...householdWaqfEvidence,...craftFamilyEvidence];
const allHouseholdWaqfKinds = [...householdWaqfKinds,...craftFamilyKinds];
const householdWaqfColumns = ['الدراسة','نوع القيد','درجة الإثبات','رقم القيد أو تاريخه','صفة الأطراف','ما يثبته الشاهد','المصادر'];
const householdWaqfKindLabels = new Map(allHouseholdWaqfKinds);
const householdWaqfStatusLabels = new Map(householdWaqfStatuses);
const householdWaqfShelf = '<section class="section" id="household-waqf-register" data-name-evidence><h2>سجل النساء وأصحاب الحرف في الوقف والعقود</h2>'+
  '<p>ابحث بالاسم أو رقم القضية، واختر نوع القيد أو درجة إثباته. تعرض الصفوف صفة الواقفة والناظرة والوارثة وصاحب الحرفة كما وردت في قراءة الوثيقة أو المقابلة المنشورة.</p>'+
  '<div class="toolbar" data-name-evidence-controls hidden>'+selection('household-waqf-kind','نوع القيد',allHouseholdWaqfKinds)+
  selection('evidence-confidence','درجة الإثبات',householdWaqfStatuses)+
  '<label>اسم أو رقم أو تاريخ <input type="search" data-evidence-search autocomplete="off"></label><span data-name-evidence-count role="status"></span></div>'+
  '<div class="table-scroll" role="region" aria-label="سجل النساء وأصحاب الحرف"><table role="table"><thead role="rowgroup"><tr role="row">'+
  householdWaqfColumns.map(title=>'<th scope="col" role="columnheader">'+safe(title)+'</th>').join('')+'</tr></thead><tbody role="rowgroup">'+
  allHouseholdWaqfEvidence.map(([kind,status,article,locator,role,detail,place,refs])=>
    '<tr role="row" data-name-evidence-kind="'+kind+'" data-evidence-confidence="'+status+'"><th scope="row" role="rowheader">'+link(pArticle(article),by(articles,article).title)+'</th>'+
    [safe(householdWaqfKindLabels.get(kind)),safe(householdWaqfStatusLabels.get(status)),'<bdi>'+safe(locator)+'</bdi>',safe(role),
      safe(detail)+' '+link(householdWaqfAtlasLink(place),'الموضع في الأطلس'),refLinks(refs)].map((value,index)=>
        '<td role="cell"><span class="table-cell-label" aria-hidden="true">'+safe(householdWaqfColumns[index+1])+'</span>'+value+'</td>'
    ).join('')+'</tr>'
  ).join('')+'</tbody></table></div><p>'+link('atlas.html?layer=household-waqf#household-waqf-places','مواضع الأوقاف والعقود')+'</p></section>';
const vanishedKindLabels = new Map(vanishedLandmarkKinds);
const vanishedStatusLabels = new Map(vanishedLandmarkStatuses);
const vanishedColumns = ['الدراسة','نوع التحول','دقة التعيين','تاريخ الشاهد أو رقمه','ما يثبته الشاهد','المصادر'];
const vanishedRegister = '<section class="section" id="changed-landmark-register" data-name-evidence><h2>سجل المعالم المتغيرة والمفقودة</h2>'+
  '<p>ابحث باسم المعلم أو تاريخه، واختر نوع التحول ودقة تعيينه. يسجل الصف ما ظهر في كل شاهد، من بقاء عنصر في الموقع أو نقله إلى تغيّر الاستعمال أو قيام مبنى جديد.</p>'+
  '<div class="toolbar" data-name-evidence-controls hidden>'+selection('vanished-kind','نوع التحول',vanishedLandmarkKinds)+
  selection('evidence-confidence','دقة التعيين',vanishedLandmarkStatuses)+
  '<label>اسم أو رقم أو تاريخ <input type="search" data-evidence-search autocomplete="off"></label><span data-name-evidence-count role="status"></span></div>'+
  '<div class="table-scroll" role="region" aria-label="سجل المعالم المتغيرة والمفقودة"><table role="table"><thead role="rowgroup"><tr role="row">'+
  vanishedColumns.map(title=>'<th scope="col" role="columnheader">'+safe(title)+'</th>').join('')+'</tr></thead><tbody role="rowgroup">'+
  changedLandmarkEvidence.map(([kind,status,id,locator,detail,place,refs])=>
    '<tr role="row" data-name-evidence-kind="'+kind+'" data-evidence-confidence="'+status+'"><th scope="row" role="rowheader">'+link(pArticle(id),by(articles,id).title)+'</th>'+
    [safe(vanishedKindLabels.get(kind)),safe(vanishedStatusLabels.get(status)),'<bdi>'+safe(locator)+'</bdi>',
      safe(detail)+' '+link(vanishedAtlasLink(place),'الموضع في الأطلس'),refLinks(refs)].map((value,index)=>
        '<td role="cell"><span class="table-cell-label" aria-hidden="true">'+safe(vanishedColumns[index+1])+'</span>'+value+'</td>'
    ).join('')+'</tr>'
  ).join('')+'</tbody></table></div><p>'+link('atlas.html?layer=changed-landmarks#changed-landmark-places','أطلس المعالم المتغيرة')+'</p></section>';
const vanishedPhotoGallery = '<section class="section" id="changed-landmark-photos"><h2>صور المعالم والبوابات المنقولة</h2>'+
  '<p>تُظهر صورتا يلبغا هيئة الجامع أثناء البناء وبعد افتتاحه. وتُظهر صورة المتحف هيئة بوابة قصر الحير الغربي بعد تركيبها في دمشق. تحدد بطاقة كل صورة تاريخها والترخيص وما يظهر فيها.</p><div class="clips landmark-photos">'+
  changedLandmarkPhotos.map(({id,place,file,width,height,label,alt,ref,artist,license,licenseUrl,article})=>
    '<figure id="photo-'+safe(article)+'"><img loading="lazy" src="assets/'+safe(file)+'" width="'+width+'" height="'+height+'" alt="'+safe(alt)+'">'+
    '<figcaption><strong>'+safe(label)+'</strong><br>'+safe(artist)+' · '+link(licenseUrl,license)+' · '+link(sources[ref][1],'بطاقة المصدر')+
    '<br>'+link(pArticle(article),'الدراسة')+' · '+link(vanishedAtlasLink(place),'الموضع في الأطلس')+'</figcaption></figure>'
  ).join('')+'</div></section>';
const waterChangeKindLabels = new Map(waterChangeKinds);
const waterChangeScopeLabels = new Map(waterChangeScopes);
const waterChangeColumns = ['الدراسة','نوع الشاهد','النطاق','تاريخ الشاهد أو رقمه','موضوع الشاهد','المصادر'];
const waterChangeRegister = '<section class="section" id="water-change-register" data-name-evidence><h2>سجل المياه وتغيّر البيئة</h2>'+
  '<p>قارن شواهد الفيضانات وقياسات الآبار والمرئيات ونتائج النمذجة وأعمال الخدمة. يحدد كل صف نطاق الشاهد ومصدره.</p>'+
  '<div class="toolbar" data-name-evidence-controls hidden>'+selection('water-change-kind','نوع الشاهد',waterChangeKinds)+
  selection('building-stage','النطاق',waterChangeScopes)+
  '<label>اسم أو رقم أو تاريخ <input type="search" data-evidence-search autocomplete="off"></label><span data-name-evidence-count role="status"></span></div>'+
  '<div class="table-scroll" role="region" aria-label="سجل المياه وتغيّر البيئة"><table role="table"><thead role="rowgroup"><tr role="row">'+
  waterChangeColumns.map(title=>'<th scope="col" role="columnheader">'+safe(title)+'</th>').join('')+'</tr></thead><tbody role="rowgroup">'+
  fullWaterChangeEvidence.map(([kind,scope,id,locator,summary,place,refs])=>
    '<tr role="row" data-name-evidence-kind="'+kind+'" data-building-stage="'+scope+'"><th scope="row" role="rowheader">'+link(pArticle(id),by(articles,id).title)+'</th>'+
    [safe(waterChangeKindLabels.get(kind)),safe(waterChangeScopeLabels.get(scope)),'<bdi>'+safe(locator)+'</bdi>',
      safe(summary)+' '+link(waterChangeAtlasLink(place),'الموضع في الأطلس'),refLinks(refs)].map((value,index)=>
        '<td role="cell"><span class="table-cell-label" aria-hidden="true">'+safe(waterChangeColumns[index+1])+'</span>'+value+'</td>'
    ).join('')+'</tr>'
  ).join('')+'</tbody></table></div><p>'+link('atlas.html?layer=water-change#water-change-places','أطلس المياه وتغيّر البيئة')+' · '+link(surfaceWaterAtlasLink,'خرائط المياه السطحية')+'</p></section>';
const rechargeNumber = new Intl.NumberFormat('ar-SY',{maximumFractionDigits:1,useGrouping:false});
function rechargeTable(caption,timeHeader,labels,depth,volume){
  const max = Math.max(...depth);
  return '<div class="table-scroll" role="region" tabindex="0" aria-label="'+safe(caption)+'"><table class="recharge-table"><caption>'+safe(caption)+'</caption>'+
    '<thead><tr><th scope="col">'+safe(timeHeader)+'</th><th scope="col">العمق بالملليمتر</th><th scope="col">الحجم بملايين الأمتار المكعبة</th></tr></thead><tbody>'+
    labels.map((label,i)=>'<tr><th scope="row">'+safe(label)+'</th><td><span class="recharge-value"><bdi>'+rechargeNumber.format(depth[i])+'</bdi>'+
      '<span class="recharge-track" aria-hidden="true"><span style="width:'+(100*depth[i]/max).toFixed(1)+'%"></span></span></span></td>'+
      '<td><bdi>'+rechargeNumber.format(volume[i])+'</bdi></td></tr>').join('')+'</tbody></table></div>';
}
const rechargeSeries = '<section class="section" id="groundwater-recharge-series"><h2>التغذية الجوفية في نموذج حوض دمشق</h2>'+
  '<p>تعرض القيم تقديرات نموذج PROMET في مرجع خالد حيدر. يخصّ العمق مساحة نطاق الدراسة، ويبيّن الحجم ما يقابله على المساحة ذاتها. تُقارن أطوال الأشرطة داخل كل جدول.</p>'+
  rechargeTable('متوسطات الشهور المائية، ١٩٩١–٢٠٠٥','الشهر',modelRecharge.months,modelRecharge.monthlyMm,modelRecharge.monthlyVolume)+
  '<p>'+link(pArticle(modelRecharge.monthlyStudy),'قراءة السلسلة الشهرية')+'</p>'+
  rechargeTable('السنوات الهيدرولوجية من ١٩٩٢ إلى ٢٠٠٥','السنة',modelRecharge.years.map(year=>rechargeNumber.format(year)),modelRecharge.annualMm,modelRecharge.annualVolume)+
  '<p>'+link(pArticle(modelRecharge.annualStudy),'قراءة السلسلة السنوية')+' · '+refLinks([modelRecharge.source])+'</p></section>';
const waterChangePhotoGallery = '<section class="section" id="water-change-photos"><h2>صورة بردى في يوميات برين</h2><div class="clips landmark-photos">'+
  waterChangePhotos.map(({file,width,height,alt,label,artist,ref,licenseUrl,license,place,article})=>
    '<figure id="photo-'+safe(article)+'"><img loading="lazy" src="assets/'+safe(file)+'" width="'+width+'" height="'+height+'" alt="'+safe(alt)+'">'+
    '<figcaption><strong>'+safe(label)+'</strong><br>'+safe(artist)+' · '+link(licenseUrl,license)+' · '+link(sources[ref][1],'بطاقة المصدر')+
    '<br>'+link(pArticle(article),'الدراسة')+' · '+link(waterChangeAtlasLink(place),'الموضع في الأطلس')+'</figcaption></figure>'
  ).join('')+'</div></section>';
const tradeCompletionPhotoGallery='<section class="section" id="outside-trade-rail-photos"><h2>أشغال السكة في صور بونفيس</h2><div class="clips landmark-photos">'+
  tradeCompletionPhotos.map(({file,width,height,alt,label,artist,ref,licenseUrl,license,place,article})=>
    '<figure id="photo-'+safe(article)+'"><img loading="lazy" src="assets/'+safe(file)+'" width="'+width+'" height="'+height+'" alt="'+safe(alt)+'">'+
    '<figcaption><strong>'+safe(label)+'</strong><br>'+safe(artist)+' · '+link(licenseUrl,license)+' · '+link(sources[ref][1],'بطاقة الصورة')+
    '<br>'+link(pArticle(article),'الدراسة')+' · '+link(outsideTradeAtlasLink(place),'دليل الموضع')+'</figcaption></figure>'
  ).join('')+'</div><p>'+link(pArticle('damascus-last-rail-bonfils-june-1895'),'لوحة وضع آخر قضيب في دمشق')+' · '+
  link(pArticle('bonfils-suq-wadi-barada-tunnel-album'),'لوحة نفق سوق وادي بردى')+'</p></section>';
const outsideTradeKindLabels=new Map(outsideTradeKinds);
const outsideTradeScopeLabels=new Map(outsideTradeScopes);
const outsideTradeColumns=['الدراسة','نوع الشاهد','النطاق','مرجع أو تاريخ','موضوع الشاهد','المصادر'];
const outsideTradeRegister='<section class="section" id="outside-trade-register" data-name-evidence><h2>سجل التجارة خارج دمشق</h2>'+
  '<p>ابحث باسم تاجر أو سوق أو تاريخ، ثم اختر نوع الشاهد أو نطاقه. توضح بطاقات المصادر طريق الوصول إلى الشواهد وما نُقل منها.</p>'+
  '<div class="toolbar" data-name-evidence-controls hidden>'+selection('outside-trade-kind','نوع الشاهد',outsideTradeKinds)+
  selection('building-stage','النطاق',outsideTradeScopes)+
  '<label>اسم أو رقم أو تاريخ <input type="search" data-evidence-search autocomplete="off"></label><span data-name-evidence-count role="status"></span></div>'+
  '<div class="table-scroll" role="region" aria-label="سجل التجارة خارج دمشق"><table role="table"><thead role="rowgroup"><tr role="row">'+
  outsideTradeColumns.map(title=>'<th scope="col" role="columnheader">'+safe(title)+'</th>').join('')+'</tr></thead><tbody role="rowgroup">'+
  fullOutsideTradeEvidence.map(([kind,scope,id,locator,summary,place,refs])=>
    '<tr role="row" data-name-evidence-kind="'+kind+'" data-building-stage="'+scope+'"><th scope="row" role="rowheader">'+link(pArticle(id),by(articles,id).title)+'</th>'+
    [safe(outsideTradeKindLabels.get(kind)),safe(outsideTradeScopeLabels.get(scope)),'<bdi>'+safe(locator)+'</bdi>',
      safe(summary)+' '+link(outsideTradeAtlasLink(place),'الموضع في الأطلس'),refLinks(refs)].map((value,index)=>
      '<td role="cell"><span class="table-cell-label" aria-hidden="true">'+safe(outsideTradeColumns[index+1])+'</span>'+value+'</td>'
    ).join('')+'</tr>'
  ).join('')+'</tbody></table></div><p>'+link('atlas.html#outside-trade-atlas','مسارات التجارة في الأطلس')+' · '+link('atlas.html#outside-trade-geographic','خريطة الوصلات التجارية')+'</p></section>';
const outsideTradeGrainTable='<section class="section" id="grain-estimates-1910"><h2>تقديرات الحبوب في تقرير ويكلي حول سنة ١٩١٠</h2>'+
  '<p>يعرض الجدول أربع مناطق كما نقلها رجا أبو حسن من تقديرات ويكلي. الوحدة البوشل والمحصول سنوي تقريبي، وصفّ جنوب دمشق يخص عشر قرى.</p>'+
  '<div class="table-scroll" role="region" tabindex="0" aria-label="مقارنة تقديرات المحصول"><table><thead><tr><th scope="col">المنطقة</th>'+
  '<th scope="col">القمح</th><th scope="col">الشعير</th><th scope="col">حبوب أخرى</th></tr></thead><tbody>'+
  outsideTradeGrain1910.rows.map(([area,...values])=>'<tr><th scope="row">'+safe(area)+'</th>'+
    values.map(n=>'<td><bdi>'+n.toLocaleString('ar-SY')+'</bdi></td>').join('')+'</tr>'
  ).join('')+'</tbody></table></div><p>'+link(pArticle(outsideTradeGrain1910.article),'قراءة الجدول ونطاقه')+' · '+
  refLinks(outsideTradeGrain1910.refs)+'</p></section>';
const worshipSchoolKindLabels=new Map(worshipSchoolKinds);
const worshipSchoolColumns=['الدراسة','نوع الشاهد','مرجع أو تاريخ','الموضع والشاهد','المصادر'];
const worshipSchoolRegister='<section class="section" id="worship-school-register" data-name-evidence><h2>سجل المدارس ودور العبادة والمجموعات</h2>'+
  '<p>ابحث بالاسم أو رقم الحفظ أو التاريخ. تعرض الصفوف نوع المصدر وتصل إلى الدراسة وبطاقة الموضع.</p>'+
  '<div class="toolbar" data-name-evidence-controls hidden>'+selection('worship-school-kind','نوع الشاهد',worshipSchoolKinds)+
  '<label>اسم أو رقم أو تاريخ <input type="search" data-evidence-search autocomplete="off"></label><span data-name-evidence-count role="status"></span></div>'+
  '<div class="table-scroll" role="region" aria-label="سجل المدارس ودور العبادة والمجموعات"><table role="table"><thead role="rowgroup"><tr role="row">'+
  worshipSchoolColumns.map(title=>'<th scope="col" role="columnheader">'+safe(title)+'</th>').join('')+'</tr></thead><tbody role="rowgroup">'+
  allWorshipEvidence.map(([kind,id,locator,summary,place,refs])=>
    '<tr role="row" data-name-evidence-kind="'+safe(kind)+'"><th scope="row" role="rowheader">'+link(pArticle(id),by(articles,id).title)+'</th>'+
    [safe(worshipSchoolKindLabels.get(kind)),'<bdi>'+safe(locator)+'</bdi>',
      safe(summary)+' '+link(worshipSchoolAtlasLink(place),'الموضع في الأطلس'),refLinks(refs)].map((value,index)=>
      '<td role="cell"><span class="table-cell-label" aria-hidden="true">'+safe(worshipSchoolColumns[index+1])+'</span>'+value+'</td>'
    ).join('')+'</tr>'
  ).join('')+'</tbody></table></div><p>'+link('atlas.html#worship-school-atlas','دليل مؤسسات العبادة والتعليم في الأطلس')+'</p></section>';
const worshipRestorationGallery='<section class="section" id="worship-restoration-photos"><h2>أديرة القلمون في صور مؤرخة</h2>'+
  '<p>صور عامة تبين موضع أبنية الدير عند التكوين الصخري. حُفظ كل ملف بصورته الأصلية وفق الرخصة المذكورة في بطاقته.</p><div class="clips landmark-photos">'+
  worshipRestorationPhotos.map(({file,width,height,alt,label,artist,ref,license,licenseUrl,place,article})=>
    '<figure id="photo-'+safe(article)+'"><img loading="lazy" src="assets/'+safe(file)+'" width="'+width+'" height="'+height+'" alt="'+safe(alt)+'">'+
    '<figcaption><strong>'+safe(label)+'</strong><br><bdi>'+safe(artist)+'</bdi> · '+link(licenseUrl,license)+' · '+link(sources[ref][1],'بطاقة الصورة')+
    '<br>'+link(pArticle(article),'الدراسة المعمارية')+' · '+link(worshipSchoolAtlasLink(place),'الموضع في الأطلس')+'</figcaption></figure>'
  ).join('')+'</div></section>';
const politicalKindLabels=new Map(politicalTransitionKinds);
const politicalScopeLabels=new Map(politicalTransitionScopes);
const politicalColumns=['الدراسة','نوع الشاهد','المجموعة','مرجع أو تاريخ','الموضع والشاهد','المصادر'];
const politicalRegister='<section class="section" id="political-transitions-register" data-name-evidence><h2>سجل شواهد التحولات السياسية</h2>'+
  '<p>ابحث بالتاريخ أو برقم الوثيقة، وصفِّ الشواهد حسب مجموعتها ونوعها. تربط البطاقات بين زمن الحدث وزمن نشر وصفه حين يتوفر التاريخان.</p>'+
  '<div class="toolbar" data-name-evidence-controls hidden>'+selection('political-kind','نوع الشاهد',politicalTransitionKinds)+
  selection('building-stage','المجموعة',politicalTransitionScopes)+
  '<label>تاريخ أو رقم أو اسم <input type="search" data-evidence-search autocomplete="off"></label><span data-name-evidence-count role="status"></span></div>'+
  '<div class="table-scroll" role="region" aria-label="سجل شواهد التحولات السياسية"><table role="table"><thead role="rowgroup"><tr role="row">'+
  politicalColumns.map(title=>'<th scope="col" role="columnheader">'+safe(title)+'</th>').join('')+'</tr></thead><tbody role="rowgroup">'+
  allPoliticalEvidence.map(({kind,scope,id,locator,summary,place,refs})=>
    '<tr role="row" data-name-evidence-kind="'+safe(kind)+'" data-building-stage="'+safe(scope)+'"><th scope="row" role="rowheader">'+link(pArticle(id),by(articles,id).title)+'</th>'+
    [safe(politicalKindLabels.get(kind)),safe(politicalScopeLabels.get(scope)),'<bdi>'+safe(locator)+'</bdi>',
      safe(summary)+' '+link(politicalAtlasLink(place),'الموضع في الأطلس'),refLinks(refs)].map((value,index)=>
      '<td role="cell"><span class="table-cell-label" aria-hidden="true">'+safe(politicalColumns[index+1])+'</span>'+value+'</td>'
    ).join('')+'</tr>'
  ).join('')+'</tbody></table></div><p>'+link('atlas.html#political-transitions-atlas','المواضع العامة في الأطلس')+'</p></section>';
const politicalGallery='<section class="section" id="political-transition-photos"><h2>شاهد مصوّر من يوم الجلاء</h2><div class="clips landmark-photos">'+
  politicalTransitionPhotos.map(({file,width,height,alt,label,artist,ref,license,licenseUrl,place,article})=>
    '<figure id="photo-'+safe(article)+'"><img loading="lazy" src="assets/'+safe(file)+'" width="'+width+'" height="'+height+'" alt="'+safe(alt)+'">'+
    '<figcaption><strong>'+safe(label)+'</strong><br>'+safe(artist)+' · '+link(licenseUrl,license)+' · '+link(sources[ref][1],'بطاقة الصورة')+
    '<br>'+link(pArticle(article),'دراسة الخطاب')+' · '+link(politicalAtlasLink(place),'موضع الخطاب في الأطلس')+'</figcaption></figure>'
  ).join('')+'</div></section>';
const mediaCultureKindLabels=new Map(mediaCultureKinds);
const mediaCultureColumns=['الدراسة','المجال','تاريخ الشاهد أو مرجعه','الموضوع والموضع','المصادر'];
const mediaCultureRegister='<section class="section" id="media-culture-register" data-name-evidence><h2>سجل الصحافة والفنون والرياضة</h2>'+
  '<p>ابحث باسم الصحيفة أو النادي أو العرض، أو برقم الحفظ والتاريخ. تفرّق البطاقات بين الإعلان عن المناسبة والتغطية المؤرخة لها حين يردان في شاهدين.</p>'+
  '<div class="toolbar" data-name-evidence-controls hidden>'+selection('media-culture-kind','المجال',mediaCultureKinds)+
  '<label>اسم أو تاريخ أو رقم <input type="search" data-evidence-search autocomplete="off"></label><span data-name-evidence-count role="status"></span></div>'+
  '<div class="table-scroll" role="region" aria-label="سجل الصحافة والفنون والرياضة"><table role="table"><thead role="rowgroup"><tr role="row">'+
  mediaCultureColumns.map(title=>'<th scope="col" role="columnheader">'+safe(title)+'</th>').join('')+'</tr></thead><tbody role="rowgroup">'+
  allMediaCultureEvidence.map(({kind,id,locator,summary,place,refs})=>
    '<tr role="row" data-name-evidence-kind="'+safe(kind)+'"><th scope="row" role="rowheader">'+link(pArticle(id),by(articles,id).title)+'</th>'+
    [safe(mediaCultureKindLabels.get(kind)),'<bdi>'+safe(locator)+'</bdi>',
      safe(summary)+' '+link(mediaCultureAtlasLink(place),'الموضع في الأطلس'),refLinks(refs)].map((value,index)=>
      '<td role="cell"><span class="table-cell-label" aria-hidden="true">'+safe(mediaCultureColumns[index+1])+'</span>'+value+'</td>'
    ).join('')+'</tr>'
  ).join('')+'</tbody></table></div><p>'+link('atlas.html#media-culture-atlas','المطابع والصالات والأندية في الأطلس')+'</p></section>';
const mediaCultureGallery='<section class="section" id="media-culture-photos"><h2>دار الأوبرا في صورة مؤرخة</h2><div class="clips landmark-photos">'+
  cultureCompletionPhotos.map(({file,width,height,alt,label,artist,ref,license,licenseUrl,place,article})=>
    '<figure id="photo-'+safe(article)+'"><img loading="lazy" src="assets/'+safe(file)+'" width="'+width+'" height="'+height+'" alt="'+safe(alt)+'">'+
    '<figcaption><strong>'+safe(label)+'</strong><br><bdi>'+safe(artist)+'</bdi> · '+link(licenseUrl,license)+' · '+link(sources[ref][1],'بطاقة الصورة')+
    '<br>'+link(pArticle(article),'سجل العروض')+' · '+link(mediaCultureAtlasLink(place),'الموضع في الأطلس')+'</figcaption></figure>'
  ).join('')+'</div></section>';
const returnKindLabels=new Map(returnKinds);
const returnColumns=['الدراسة','نوع الشاهد','التاريخ','الموضوع والموضع','المصادر'];
const returnRegister='<section class="section" id="return-diaspora-register" data-name-evidence><h2>سجل العودة والشتات</h2>'+
  '<p>ابحث بالحي أو البلدة أو العائلة أو تاريخ الشاهد. يميز السجل خبر تأهيل مرفق من شهادة أسرة وتقدير سكاني.</p>'+
  '<div class="toolbar" data-name-evidence-controls hidden>'+selection('return-evidence-kind','نوع الشاهد',returnKinds)+
  '<label>اسم أو تاريخ <input type="search" data-evidence-search autocomplete="off"></label><span data-name-evidence-count role="status"></span></div>'+
  '<div class="table-scroll" role="region" aria-label="سجل العودة والشتات"><table role="table"><thead role="rowgroup"><tr role="row">'+
  returnColumns.map(title=>'<th scope="col" role="columnheader">'+safe(title)+'</th>').join('')+'</tr></thead><tbody role="rowgroup">'+
  returnEvidence.map(({kind,id,title,date,summary,place,refs})=>
    '<tr role="row" data-name-evidence-kind="'+safe(kind)+'"><th scope="row" role="rowheader">'+link(pArticle(id),title)+'</th>'+
    [safe(returnKindLabels.get(kind)),'<bdi>'+safe(date)+'</bdi>',safe(summary)+' '+link(returnAtlasLink(place),by(places,place).title),refLinks(refs)].map((value,index)=>
      '<td role="cell"><span class="table-cell-label" aria-hidden="true">'+safe(returnColumns[index+1])+'</span>'+value+'</td>'
    ).join('')+'</tr>'
  ).join('')+'</tbody></table></div><p>'+link('atlas.html#return-diaspora-atlas','دليل المواضع')+' · '+
  link('program.html#coverage-followup','مسائل التغطية المفتوحة')+'</p></section>';
const streetKindLabels=new Map(streetServiceKinds);
const streetStageLabels=new Map(streetServiceStages);
const streetColumns=['الدراسة','المجال','حالة الشاهد','التاريخ','الموضوع والموضع','المصادر'];
const streetServiceRegister='<section class="section" id="street-service-register" data-name-evidence><h2>سجل المرافق وأسماء الشوارع</h2>'+
  '<p>ابحث باسم الطريق القديم أو الجديد أو بمرجع الإجراء، وصفّ السجل بحسب المجال وما تثبته الوثيقة عن حالة المشروع.</p>'+
  '<div class="toolbar" data-name-evidence-controls hidden>'+selection('street-service-kind','المجال',streetServiceKinds)+
  selection('building-stage','حالة الشاهد',streetServiceStages)+
  '<label>اسم أو تاريخ <input type="search" data-evidence-search autocomplete="off"></label><span data-name-evidence-count role="status"></span></div>'+
  '<div class="table-scroll" role="region" aria-label="سجل المرافق وأسماء الشوارع"><table role="table"><thead role="rowgroup"><tr role="row">'+
  streetColumns.map(title=>'<th scope="col" role="columnheader">'+safe(title)+'</th>').join('')+'</tr></thead><tbody role="rowgroup">'+
  streetServiceEvidence.map(({kind,stage,id,locator,summary,place,refs})=>{
    const aliases=streetAliasMap.get(place);
    const names=aliases?'<br>'+aliases.map(name=>'<bdi>'+safe(name)+'</bdi>').join(' · '):'';
    return '<tr role="row" data-name-evidence-kind="'+safe(kind)+'" data-building-stage="'+safe(stage)+'"><th scope="row" role="rowheader">'+link(pArticle(id),by(articles,id).title)+'</th>'+
      [safe(streetKindLabels.get(kind)),safe(streetStageLabels.get(stage)),'<bdi>'+safe(locator)+'</bdi>',
        safe(summary)+' '+link(streetServiceAtlasLink(place),'الموضع في الأطلس')+names,refLinks(refs)].map((value,index)=>
        '<td role="cell"><span class="table-cell-label" aria-hidden="true">'+safe(streetColumns[index+1])+'</span>'+value+'</td>'
      ).join('')+'</tr>';
  }).join('')+'</tbody></table></div><p>'+link('atlas.html#street-place-aliases','الأسماء القديمة والمتداولة')+' · '+
  link('atlas.html#street-routes-register','محطات الخطوط المذكورة في الوثائق')+'</p></section>';
const streetServiceGallery='<section class="section" id="street-service-photos"><h2>صورة تاريخية من سجل الساحات</h2><div class="clips landmark-photos">'+
  streetServicePhotos.map(({file,width,height,alt,label,artist,ref,license,licenseUrl,place,article})=>
    '<figure id="photo-'+safe(article)+'"><img loading="lazy" src="assets/'+safe(file)+'" width="'+width+'" height="'+height+'" alt="'+safe(alt)+'">'+
    '<figcaption><strong>'+safe(label)+'</strong><br><bdi>'+safe(artist)+'</bdi> · '+link(licenseUrl,license)+' · '+link(sources[ref][1],'بطاقة الصورة')+
    '<br>'+link(pArticle(article),'قراءة الصورة')+' · '+link(streetServiceAtlasLink(place),'الموضع في الأطلس')+'</figcaption></figure>'
  ).join('')+'</div></section>';
page('library.html','مكتبة الوثائق والذاكرة','<p class="lead">ترافق الصورة أو الخريطة بطاقة تبيّن عنوان الأصل ومصدره ومدى دقة التاريخ أو الموضع.</p><div class="clips">'+picture+galleryPicture('damascus-barada.jpg','صورة مزدوجة لمجرى بردى بين ضفتين مبنيتين','بردى في صور مجموعة ماتسون.','river')+galleryPicture('damascus-aerial.jpg','صورة قديمة من الجو لدمشق والأراضي الزراعية المحيطة','دمشق من الجو، مجموعة ماتسون.','aerial')+'</div>'+manuscriptGuide+manuscriptProvenanceShelf+coinShelf+annualShelf+capitalDocumentShelf+roomShelf+houseRecordShelf+transportShelf+railRecoveryShelf+populationShelf+migrationFamilyShelf+settlementShelf+hillsidePhotoShelf+outerDistrictShelf+nameEvidenceShelf+register56Shelf+municipalShelf+buildingPhaseShelf+waterEstateShelf+craftSupplyShelf+foodPerformanceShelf+tramMedicalShelf+photoEvidenceShelf+familyPhotoGallery+urbanEdgeShelf+householdWaqfShelf+vanishedRegister+vanishedPhotoGallery+waterChangeRegister+rechargeSeries+waterChangePhotoGallery +outsideTradeRegister+outsideTradeGrainTable +tradeCompletionPhotoGallery+worshipSchoolRegister+worshipRestorationGallery+politicalRegister+politicalGallery+mediaCultureRegister+mediaCultureGallery+streetServiceRegister+returnRegister+streetServiceGallery+'<p class="section">'+link('sources.html','تصفّح دليل المصادر الكامل')+'</p>');

const studiesByBatch = new Map(plan.batches.map(b=>[b.id,[]]));
for(const a of articles) studiesByBatch.get(a.batch)?.push(a);
const countFor = id=>studiesByBatch.get(id).length;
const completedBatches = plan.batches.filter(b=>countFor(b.id)===plan.batchSize).length;
const corePerBatch = plan.subjects.reduce((sum,[,minimum])=>sum+minimum,0);
const expansionPerSubject = (plan.batchSize-corePerBatch)*plan.batches.length/plan.subjects.length;
const coverageRows = plan.subjects.map(([axis,minimum])=>{
  const counts = eras.map(([era])=>articles.filter(a=>a.axis===axis && a.era===era).length);
  return {axis,counts,target:minimum*plan.batches.length+expansionPerSubject,total:counts.reduce((sum,count)=>sum+count,0)};
});
const coverage = '<details class="section" id="study-coverage"><summary>توزيع الدراسات حسب الموضوع والحقبة</summary><p>يقارن الجدول المستهدف التحريري في الخطة بتوزيع الدراسات المنشورة وفق موضوعها الأساسي.</p>'+
  '<div class="table-scroll" tabindex="0" role="region" aria-label="توزيع الدراسات المنشورة"><table id="coverage-table"><thead><tr><th scope="col">الموضوع</th>'+
  eras.map(([,label])=>'<th scope="col">'+safe(label)+'</th>').join('')+'<th scope="col">هدف الخطة</th><th scope="col">المنشور</th></tr></thead><tbody>'+
  coverageRows.map(({axis,counts,target,total})=>'<tr><th scope="row">'+link('archive.html?axis='+encodeURIComponent(axis),axis)+'</th>'+
    counts.map(count=>'<td>'+ar(count)+'</td>').join('')+'<td>'+ar(target)+'</td><td>'+ar(total)+'</td></tr>'
  ).join('')+'</tbody><tfoot><tr><th scope="row">المجموع</th>'+
  eras.map((_,index)=>'<td>'+ar(coverageRows.reduce((sum,row)=>sum+row.counts[index],0))+'</td>').join('')+
  '<td>'+ar(plan.goal)+'</td><td>'+ar(articles.length)+'</td></tr></tfoot></table></div></details>';
const coverageFollowup='<section class="section" id="coverage-followup"><h2>مسائل التغطية المفتوحة</h2><ul>'+
  '<li>تُتابع عودة السكان بعد افتتاح المرافق ببيانات لاحقة، ويُرجع إلى نطاق كل دراسة عند مقارنة الحي والمحافظة. '+link('library.html#return-diaspora-register','سجل العودة والشتات')+'</li>'+
  '<li>تعيين الحدود التاريخية لبعض أحياء دمشق ومسارات فروع بردى يحتاج خرائط قابلة للمطابقة. '+link('atlas.html#map-sources','مصادر الأطلس')+'</li>'+
  '<li>تُستكمل صلات الأسر بالقيود التي تعيّن طرفي العلاقة، وتُثبت الروايات الجديدة بحسب نوع شاهدها. '+link('families.html#damascus-family-profiles','دليل الأسر')+'</li>'+
  '<li>يمكن توسيع تغطية الحقب والموضوعات الأقل حضورًا بالرجوع إلى توزيع الدراسات المنشورة. '+link('#study-coverage','جدول التغطية')+'</li></ul></section>';
function batchRow(batch){
  const studies = studiesByBatch.get(batch.id);
  const list = studies.length
    ? '<details><summary>الدراسات المنشورة ('+ar(studies.length)+')</summary><ol>'+studies.map(a=>'<li>'+link(pArticle(a.id),a.title)+'</li>').join('')+'</ol></details>'
    : '';
  const batchGuides = {
    6:[['atlas.html?layer=learning#school-endowments','خريطة المدارس والأوقاف'],['library.html#manuscripts','فهرس المخطوطات وقيودها']],
    7:[['atlas.html?layer=change#vilayet-distances','مسافات الولاية بالساعات'],['library.html#provincial-yearbook','دليل صفحات السالنامة'],['library.html#numismatics','المسكوكات ودار الضرب'],['library.html#capital-documents','وثائق الحكم والمجلس']],
    8:[['atlas.html?layer=homes#damascene-homes','مواضع الدور في الأطلس'],['library.html#damascus-rooms','سجلات القاعات وصورها'],['library.html#house-records','مخططات الدور وقيود المتاع']],
    9:[['atlas.html?layer=transport#railway-stations','محطات دمشق في الأطلس'],['atlas.html#damascus-historic-plans','قارن خريطتي ١٩٣٩ و١٩٤٢'],['library.html#transport-documents','صور السكة ووثائق النقل'],['library.html#damascus-rail-status','حالة الأعمال والتجارب']],
    10:[['library.html#population-index','مقارنة أرقام السكان'],['atlas.html?layer=population#population-places','مواضع التعداد في الأطلس'],['library.html#damascus-settlement-register','سجلات مخيمات ريف دمشق'],['library.html#migration-households','شواهد إقامة العائلات']],
    11:[['library.html#hillside-panorama','قارن صور الصالحية التاريخية'],['atlas.html?layer=hillside#salihiyya-hillside','مواضع الصالحية والسفح'],['atlas.html?layer=hillside#outside-walls-places','مواضع الأحياء خارج السور'],['library.html#outside-walls-documents','سجلات الدور والطرق']],
    12:[['library.html#name-evidence','قارن الأسماء والشواهد'],['atlas.html?layer=courts#court-register-places','مواضع المحاكم والعقارات'],['library.html#register-250-56','ابحث برقم القضية في سجل العدلية']],
    13:[['library.html#building-phases','قارن مراحل الإنشاء والترميم والاستعمال'],['atlas.html?layer=building-history#building-history-places','مواضع القصور والخانات والحمّامات']],
    14:[['library.html#mill-and-orchard-registers','قارن بنود الإيراد في دفتر طابو ٤٧٤'],['atlas.html?layer=mills-gardens#mills-gardens-places','مواضع البساتين والطواحين']],
    15:[['library.html#craft-supply-register','تتبّع مراحل العمل والتوريد'],['atlas.html?layer=craft-supply#craft-supply-places','مواضع الحرف والورش']],
    16:[['library.html#manuscript-provenance-register','سجل تداول المخطوطات'],['atlas.html?layer=library-history#library-history-places','مواضع المكتبات والقراءة']],
    17:[['library.html#municipal-court-registers','دليل القيود البلدية والقضائية'],['atlas.html?layer=municipal-justice#municipal-justice-places','مواضع البلدية والقضاء']],
    18:[['library.html#food-performance-register','دليل المقاهي والعروض والمطابخ والمؤونة'],['atlas.html?layer=food-performance#food-performance-places','مواضع الدفعة في الأطلس']],
    19:[['library.html#tram-medicine-register','سجل الترام والطبابة'],['atlas.html?layer=tram-medicine#tram-medicine-places','مواضع الترام والطبابة']],
    20:[['library.html#family-photo-evidence','سجل الذاكرة والصور العائلية'],['atlas.html?layer=family-photography#family-photo-places','مواضع الصور وإقامة الأسر'],['library.html#family-photo-gallery','مختارات من الصور والوثائق']],
    21:[['atlas.html?layer=urban-growth#urban-settlement-growth','أطلس امتداد العمران ١٩٨٥–٢٠١٥'],['library.html#urban-edge-register','سجل مخططات الأحياء والأطراف وشواهدها']],
    22:[['library.html#household-waqf-register','سجل النساء وأصحاب الحرف في الوقف والعقود'],['atlas.html?layer=household-waqf#household-waqf-places','مواضع الأوقاف والعقود']],
    23:[['library.html#changed-landmark-register','سجل المعالم المتغيرة والمفقودة'],['atlas.html?layer=changed-landmarks#changed-landmark-places','دليل مواضع المعالم'],['library.html#changed-landmark-photos','الصور المؤرّخة']],
    24:[['library.html#water-change-register','سجل المياه وتغيّر البيئة'],['atlas.html?layer=water-change#water-change-places','دليل مواضع المياه'],['library.html#groundwater-recharge-series','جدولا التغذية الجوفية'],['atlas.html#surface-water-atlas','خرائط المياه السطحية']],
    29:[['library.html#street-service-register','سجل المرافق وأسماء الشوارع'],['atlas.html?layer=street-services#street-service-atlas','محاور الشارع في الأطلس'],['atlas.html#street-place-aliases','الأسماء القديمة والمتداولة'],['atlas.html#street-routes-register','محطات خطوط النقل في الوثائق'],['library.html#street-service-photos','صورة ساحة يوسف العظمة']],
    28:[['library.html#media-culture-register','سجل الصحافة والفنون والرياضة'],['atlas.html?layer=media-culture#media-culture-atlas','المطابع والصالات والأندية في الأطلس'],['library.html#media-culture-photos','صورة دار الأوبرا وساحة الأمويين']],
    27:[['library.html#political-transitions-register','سجل الوثائق والشهادات السياسية'],['atlas.html?layer=political-transitions#political-transitions-atlas','مواضع الجلاء والتحولات السياسية'],['library.html#political-transition-photos','صورة شكري القوتلي يوم الجلاء']],
    26:[['library.html#worship-school-register','سجل المدارس ودور العبادة'],['atlas.html?layer=worship-schools#worship-school-atlas','دليل المؤسسات والمواضع'],['atlas.html#worship-region-atlas','خريطة دمشق والقلمون'],['library.html#worship-restoration-photos','صور صيدنايا ومعلولا']],
    25:[['library.html#outside-trade-register','سجل التجارة خارج دمشق'],['atlas.html#outside-trade-atlas','مسارات القوافل والشحن'],['library.html#grain-estimates-1910','تقديرات الحبوب سنة ١٩١٠'],['atlas.html#outside-trade-geographic','خريطة الوصلات التجارية'],['library.html#outside-trade-rail-photos','أشغال السكة في صور بونفيس']],
    30:[['families.html#damascus-family-profiles','ملفات الأسر الدمشقية وروابطها'],['library.html#return-diaspora-register','سجل العودة والشتات'],['atlas.html?layer=return-diaspora#return-diaspora-atlas','مواضع العودة والشتات في الأطلس'],['#coverage-followup','مسائل التغطية المفتوحة']]
  }[batch.id];
  const guides = batchGuides ? '<p>'+batchGuides.map(([path,title])=>link(path,title)).join(' · ')+'</p>' : '';
  const state = studies.length===plan.batchSize ? 'مكتملة' : studies.length>0 ? 'قيد الاستكمال' : 'مجدولة';
  return '<tr id="batch-'+batch.id+'"><td>'+ar(batch.id)+'</td><td><details><summary>'+safe(batch.title)+'</summary><p>'+safe(batch.topics)+'</p><p>'+safe(batch.source)+'</p><p>'+safe(batch.links)+'</p><p>'+safe(batch.review)+'</p></details>'+guides+list+'</td><td class="inline-number">'+ar(studies.length)+' / '+ar(plan.batchSize)+'<br>'+state+'</td></tr>';
}
page('program.html','سجل الدفعات','<p class="lead">نُشرت '+ar(articles.length)+' دراسة من أصل '+ar(plan.goal)+' دراسة مقررة. اكتملت '+ar(completedBatches)+' من الدفعات الـ'+ar(plan.batches.length)+'.</p>' +coverage+coverageFollowup+'<div class="table-scroll"><table><thead><tr><th>الدفعة</th><th>الموضوع والدراسات</th><th>الحصيلة</th></tr></thead><tbody>'+plan.batches.map(batchRow).join('')+'</tbody></table></div>');

page('search.html','البحث في الأرشيف','<form class="toolbar" id="search-form"><label>الكلمات أو الاسم<input type="search" name="q" placeholder="قصر العظم أو باب توما"></label>'+selection('type','نوع المادة',[['study','دراسة'],['family','عائلة'],['source','مصدر'],['place','موضع']])+'<button type="submit" class="button">بحث</button></form><p id="search-status" aria-live="polite"></p><div class="listings" id="hits"></div><noscript><p>يمكنك تصفح <a href="archive.html">الموسوعة</a> أو <a href="families.html">دليل العائلات</a> مباشرة.</p></noscript>',{indexable:false});
page('saved.html','المحفوظات','<p class="lead">تُحفظ الصفحات التي تختارها داخل هذا المتصفح.</p><ul id="saved-pages"></ul><p id="saved-status" aria-live="polite"></p>',{indexable:false});
page('about.html','المنهجية والخصوصية','<div class="study"><div class="lead">يوثّق الأرشيف أحياء دمشق عبر العصور وصلاتها بالغوطة والريف، ويُحيل إلى أرشيفات البلدات عند وجود شاهد مشترك.</div><section><h2>الشواهد والثقة</h2><p>يوضع مرجع بجوار كل فقرة. تُسند الرواية إلى مصدرها وتُعرض درجة الثقة على مستوى كل معلومة. تحتاج القرابة والأصول إلى شواهد تخصها. تُحجب البيانات الخاصة بالأحياء والمواقع الحساسة.</p></section><section><h2>حقوق الصور والخرائط</h2><p>يُذكر مصدر كل مادة وبيان حق العرض في بطاقتها. تعرض المقارنة طبقات ذات أزمنة ومقاييس مختلفة، ويظهر موضع المكان التقريبي بصفة واضحة.</p></section><section><h2>قياس الاستخدام</h2><p>عند تفعيل خدمة قياس، يعمل إعدادها ضمن النطاق العام للموقع وبحسب خيار الزائر. لا تتضمن المشاهدات المرسلة نص البحث أو مسودة التصحيح أو عناوين ملفات العائلات. يتم حفظ الاختيار في المتصفح.</p><p>المحفوظات والتصحيحات المعدة للنسخ محلية.</p></section><section><h2>سجل المشروع</h2><p>'+link('program.html','خطة الدفعات وحصيلة الدراسات')+'، '+link(config.repository,'المستودع العام')+'</p></section></div>');
page('corrections.html','تصحيح مادة أرشيفية','<div class="study"><p class="lead">أضف رابط الفقرة والبيان المقترح وموضع الشاهد. يهيئ الموقع مسودة للنسخ على جهازك.</p><form id="correction"><label>رابط الفقرة<input name="link" type="url" required></label><label>التصحيح والشاهد<textarea rows="5" name="details" required></textarea></label><button class="button" type="submit">جهّز المسودة</button></form><p aria-live="polite" data-message></p><textarea id="correction-draft" readonly hidden rows="6" aria-label="نص المسودة"></textarea></div>',{indexable:false});

const index = [
 ...articles.map(a=>({title:a.title,path:pArticle(a.id),summary:a.summary,type:'study',terms:[a.axis,known.get(a.era),...a.places.map(id=>by(places,id).title),...a.paragraphs.map(([p])=>p)].join(' ')})),
 ...families.map(f=>({title:f.title,path:pFamily(f.id),summary:f.summary,type:'family',terms:f.aliases.join(' ')})),
 ...places.map(p=>({title:p.title,path:'atlas.html?place='+p.id+'#place-'+p.id,summary:p.description,type:'place',terms:(p.aliases??[]).join(' ')})),
 ...Object.entries(sources).map(([id,[title,,summary]])=>({title,path:'sources.html#'+id,summary,type:'source',terms:''}))
];

function assert(ok,msg){if(!ok)throw new Error(msg)}
const ids = items=>new Set(items.map(x=>x.id));
assert(ids(articles).size===articles.length && new Set(articles.map(a=>a.title)).size===articles.length,'Duplicate study');
assert(ids(families).size===families.length && ids(places).size===places.length,'Duplicate family or place');
const baseMap=JSON.parse(await readFile(join(root,'assets/basemap.json'),'utf8'));
const riverWays=new Set(baseMap.features.filter(([,kind])=>kind==='river').map(([id])=>id));
assert(new Set(baradaWayIds).size===baradaWayIds.length && baradaWayIds.every(id=>riverWays.has(id)),'Barada labels must refer to distinct water lines in the base map');
assert(new Set(riverBranches.map(branch=>branch.id)).size===6 && riverBranches.length===6 &&
  riverBranches.every(({id,bank,use})=>by(places,id) && bank && use),'Incorrect Barada branch index');
assert(Object.entries({...gateCoordinates,...cityWaterCoordinates,...marketCoordinates,...salihiyyaSchoolCoordinates,...domesticHouseCoordinates,...hejazStationCoordinates,...foodPerformanceCoordinates,...hospitalHistoryCoordinates,...planningEdgeCoordinates,...changedLandmarkCoordinates,...waterChangeCoordinates,...politicalMapCoordinates,...allMediaCultureCoordinates,...streetServiceCoordinates,...returnCoordinates}).every(([id,coords])=>
  by(places,id)?.refs.some(ref=>ref.endsWith('Coordinate')) &&
  coords.length===2 && coords.every(Number.isFinite)
),'An atlas marker has invalid coordinates or lacks a source');
assert(new Set(marketWalkways.map(([id])=>id)).size===marketWalkways.length &&
  marketWalkways.every(([id,points,ref])=>points.length>=4 && points.length%2===0 && points.every(Number.isFinite) &&
    sources[ref] && new URL(sources[ref][1]).pathname==='/way/'+id
  ),'A market walkway lacks valid coordinates or OpenStreetMap attribution');
assert(plan.batches.length===30 && plan.batchSize*plan.batches.length===plan.goal,'Invalid plan totals');
assert(plan.batches.every((b,i)=>b.id===i+1 && countFor(b.id)<=plan.batchSize),'Batch sequence or count');
for (const [layer, listed] of Object.entries(layerMembership)) {
 assert(listed.every(id=>by(articles,id)),layer+' has an unknown study');
}
const refsOk=rs=>rs.length>0 && rs.every(id=>Object.hasOwn(sources,id));
assert(buildingPhaseRows.every(([kind,stage,place,date,description,id,refs])=>
  buildingPhaseKinds.some(([k])=>k===kind) && buildingPhaseStages.some(([s])=>s===stage) && date && description &&
  by(articles,id)?.batch===13 && by(articles,id).places.includes(place) && refsOk(refs)), 'Invalid building phase');
assert(new Set(waterEstateRows.map(([,number])=>number)).size===waterEstateRows.length &&
  waterEstateRows.every(([kind,number,id,title,calculation,recorded,computed,ref])=>
    waterEstateKinds.some(([key])=>key===kind) && number && title && calculation && recorded && computed &&
    refsOk([ref]) && by(articles,id)?.batch===14 && by(articles,id).paragraphs.some(([,refs])=>refs.includes(ref))
  ), 'Invalid mill or orchard register entry');
assert(craftSupplyRows.every(({kind,article,title,year,stages,ref})=>{
  const study=by(articles,article);
  return craftSupplyKinds.some(([key])=>key===kind) && title && year && stages.length>=2 &&
    study?.batch===15 && refsOk([ref]) && study.paragraphs.some(([,refs])=>refs.includes(ref)) &&
    stages.every(({label,place})=>label && (!place || study.places.includes(place)));
}), 'Invalid craft supply register entry');
assert(manuscriptProvenanceRows.every(({kind,article,title,locator,detail,place,refs})=>{
  const study=by(articles,article);
  return manuscriptProvenanceKinds.some(([key])=>key===kind) && title && locator && detail &&
    study?.batch===16 && (!place || study.places.includes(place)) && refsOk(refs) &&
    refs.every(ref=>study.paragraphs.some(([,citations])=>citations.includes(ref)));
}), 'Invalid manuscript provenance entry');
assert(municipalCourtRows.every(({kind,article,title,locator,detail,place,refs})=>{
  const study=by(articles,article);
  return municipalCourtKinds.some(([key])=>key===kind) && title && locator && detail &&
    study?.batch===17 && study.places.includes(place) && refsOk(refs) &&
    refs.every(ref=>study.paragraphs.some(([,citations])=>citations.includes(ref)));
}), 'Invalid municipal or judicial register entry');
assert(foodAndPerformanceRows.every(([kind,article,locator,detail,place,refs])=>{
  const study=by(articles,article);
  return foodAndPerformanceKinds.some(([key])=>key===kind) && locator && detail &&
    study?.batch===18 && study.places.includes(place) && refsOk(refs) &&
    refs.every(ref=>study.paragraphs.some(([,citations])=>citations.includes(ref)));
}), 'Invalid food or performance register entry');
assert(tramMedicalRows.every(([kind,article,locator,detail,place,refs])=>{
  const study=by(articles,article);
  return tramMedicalKinds.some(([key])=>key===kind) && locator && detail &&
    study?.batch===19 && study.places.includes(place) && refsOk(refs) &&
    refs.every(ref=>study.paragraphs.some(([,citations])=>citations.includes(ref)));
}), 'Invalid tram or medical evidence');
assert(new Set(photoEvidenceRows.map(([,article])=>article)).size===layerMembership['family-photography'].length && photoEvidenceRows.every(([kind,article,locator,detail,place,refs])=>{
  const study=by(articles,article);
  return photoEvidenceKinds.some(([key])=>key===kind) && locator && detail &&
    study?.batch===20 && study.places.includes(place) && refsOk(refs) &&
    refs.every(ref=>study.paragraphs.some(([,citations])=>citations.includes(ref)));
}) && photoEvidenceAtlasGroups.every(([,ids])=>ids.every(id=>by(places,id))), 'Invalid family photo evidence');
for(const {file,width,height,alt,caption,source,article,license} of photoMemoryGallery){
  assert(Number.isInteger(width) && width>0 && Number.isInteger(height) && height>0 && alt && caption &&
    refsOk([source]) && by(articles,article)?.paragraphs.some(([,refs])=>refs.includes(source)) &&
    (!license || (license[0] && new URL(license[1]).protocol==='https:')),file+' has invalid gallery metadata');
  const image=await readFile(join(root,'assets',file));
  assert(image[0]===0xff && image[1]===0xd8 || image.toString('ascii',8,12)==='WEBP',file+' is not a supported photo');
}
assert(new Set(register56Cases.map(([number])=>number)).size===register56Cases.length &&
  register56Cases.every(([number,kind,localities,id,refs])=>
    Number.isInteger(number) && number>=839 && number<=1208 && kind && localities &&
    register56Studies.some(study=>study.id===id) && refsOk(refs)), 'Invalid case in the register 56 index');
assert(hillsideViewPlates.length===3 && hillsideViewPlates.every(photo=>refsOk([photo.ref])) && hillsideViewControls.length===7 && hillsideViewControls.every(([,x,y,u,v])=>[x,u].every(c=>Number.isInteger(c)&&c>=0&&c<hillsideRegistration.width) && [y,v].every(c=>Number.isInteger(c)&&c>=0&&c<hillsideRegistration.height)),'Invalid records in the hillside photo comparison');
assert(changedLandmarkEvidence.length===layerMembership['changed-landmarks'].length && new Set(changedLandmarkEvidence.map(([, ,id])=>id)).size===changedLandmarkEvidence.length && changedLandmarkEvidence.every(([kind,status,id,locator,detail,place,refs])=>{
  const study=by(articles,id);
  return vanishedKindLabels.has(kind) && vanishedStatusLabels.has(status) && study?.batch===23 && locator && detail && study.places.includes(place) && refsOk(refs) && refs.every(ref=>study.paragraphs.some(([,citations])=>citations.includes(ref)));
}),'Invalid changed landmark evidence');
assert(fullOutsideTradeEvidence.length===layerMembership['outside-trade'].length &&
  new Set(fullOutsideTradeEvidence.map(([, ,id])=>id)).size===fullOutsideTradeEvidence.length &&
  fullOutsideTradeEvidence.every(([kind,scope,id,locator,summary,place,refs])=>{
    const study=by(articles,id);
    return outsideTradeKindLabels.has(kind) && outsideTradeScopeLabels.has(scope) && study?.batch===25 &&
      locator && summary && study.places.includes(place) && refsOk(refs) &&
      refs.every(ref=>study.paragraphs.some(([,citations])=>citations.includes(ref)));
  }),'Invalid outside trade evidence');
assert(allWorshipEvidence.length===layerMembership['worship-schools'].length &&
  new Set(allWorshipEvidence.map(([,id])=>id)).size===allWorshipEvidence.length &&
  allWorshipEvidence.every(([kind,id,locator,summary,place,refs])=>{
    const study=by(articles,id);
    return worshipSchoolKindLabels.has(kind) && study?.batch===26 && locator &&
      summary && study.places.includes(place) && refsOk(refs) &&
      refs.every(ref=>study.paragraphs.some(([,citations])=>citations.includes(ref)));
  }),'Invalid worship and school evidence');
assert(allWorshipAtlasGroups.every(([label,ids])=>label && ids.length &&
  ids.every(id=>allWorshipStudies.some(study=>study.places.includes(id)))),
  'Invalid worship and school atlas group');
assert(new Set(worshipRegionalMarkers.map(([id])=>id)).size===worshipRegionalMarkers.length &&
  worshipRegionalMarkers.every(([id,label,[longitude,latitude],offset,precision,ref])=>
    allWorshipStudies.some(study=>study.places.includes(id)) && label && precision && refsOk([ref]) &&
    longitude>worshipWest && longitude<worshipEast && latitude>worshipSouth && latitude<worshipNorth &&
    offset.length===2 && offset.every(Number.isFinite)), 'Invalid worship regional map markers');
assert(worshipRestorationPhotos.every(({article,place,ref,file,licenseUrl,width,height})=>
  by(articles,article)?.places.includes(place) && refsOk([ref]) && licenseUrl.startsWith('https://') &&
  file.endsWith('.jpg') && Number.isInteger(width) && Number.isInteger(height) && width>0 && height>0),
  'Invalid worship restoration photograph');
assert(returnEvidence.length===returnStudies.length && returnEvidence.every(({id,kind,date,place,refs})=>{
  const study=by(articles,id);
  return returnKindLabels.has(kind) && date && study?.batch===30 && study.places.includes(place) && refsOk(refs);
}),'Invalid return and diaspora evidence');
assert(returnAtlasGroups.every(([label,ids])=>label && ids.length && ids.every(id=>by(places,id))) &&
  Object.keys(returnCoordinates).every(id=>returnAtlasGroups.some(([,ids])=>ids.includes(id))),
  'Invalid return and diaspora atlas group');
assert(streetServiceEvidence.length===layerMembership['street-services'].length &&
  new Set(streetServiceEvidence.map(({id})=>id)).size===streetServiceEvidence.length &&
  streetServiceEvidence.every(({id,kind,stage,locator,summary,place,refs})=>{
    const study=by(articles,id);
    return streetKindLabels.has(kind) && streetStageLabels.has(stage) && study?.batch===29 &&
      locator && summary && study.places.includes(place) && refsOk(refs) &&
      refs.every(ref=>study.paragraphs.some(([,citations])=>citations.includes(ref)));
  }),'Invalid street service evidence');
assert(streetServiceAtlasGroups.every(([label,ids])=>label && ids.length &&
  ids.every(id=>streetServiceStudies.some(study=>study.places.includes(id)))) &&
  Object.keys(streetServiceCoordinates).every(id=>streetServiceAtlasGroups.some(([,ids])=>ids.includes(id))),
  'Invalid street service atlas group');
assert(streetServiceAliases.length===streetAliasMap.size &&
  streetServiceAliases.every(([id,names,refs])=>by(places,id) && names.length>=2 &&
    new Set(names).size===names.length && refsOk(refs)), 'Invalid street name evidence');
assert(streetServiceRoutes.every(({label,date,segments,ref,article})=>label && date &&
  refsOk([ref]) && by(articles,article)?.batch===29 && segments.length &&
  segments.every(stops=>stops.length>=2 && stops.every(Boolean))), 'Invalid transit route evidence');
assert(streetServicePhotos.every(({article,place,ref,file,licenseUrl,width,height})=>
  by(articles,article)?.places.includes(place) && refsOk([ref]) && licenseUrl.startsWith('https://') &&
  file.endsWith('.jpg') && Number.isInteger(width) && Number.isInteger(height) && width>0 && height>0),
  'Invalid street service photograph');
assert(allMediaCultureEvidence.length===layerMembership['media-culture'].length &&
  new Set(allMediaCultureEvidence.map(({id})=>id)).size===allMediaCultureEvidence.length &&
  allMediaCultureEvidence.every(({id,kind,locator,summary,place,refs})=>{
    const study=by(articles,id);
    return mediaCultureKindLabels.has(kind) && study?.batch===28 && locator && summary &&
      study.places.includes(place) && refsOk(refs) &&
      refs.every(ref=>study.paragraphs.some(([,citations])=>citations.includes(ref)));
  }),'Invalid media and culture evidence');
assert(allMediaCultureAtlasGroups.every(([label,ids])=>label && ids.length &&
  ids.every(id=>allMediaCultureStudies.some(study=>study.places.includes(id)))) &&
  Object.keys(allMediaCultureCoordinates).every(id=>allMediaCultureAtlasGroups.some(([,ids])=>ids.includes(id))),
  'Invalid media and culture atlas group');
assert(cultureCompletionPhotos.every(({article,place,ref,file,licenseUrl,width,height})=>
  by(articles,article)?.places.includes(place) && refsOk([ref]) && licenseUrl.startsWith('https://') &&
  file.endsWith('.jpg') && Number.isInteger(width) && Number.isInteger(height) && width>0 && height>0),
  'Invalid media and culture photograph');
assert(allPoliticalEvidence.length===layerMembership['political-transitions'].length &&
  new Set(allPoliticalEvidence.map(({id})=>id)).size===allPoliticalEvidence.length &&
  allPoliticalEvidence.every(({id,kind,scope,locator,summary,place,refs})=>{
    const study=by(articles,id);
    return politicalKindLabels.has(kind) && politicalScopeLabels.has(scope) && study?.batch===27 &&
      locator && summary && study.places.includes(place) && refsOk(refs) &&
      refs.every(ref=>study.paragraphs.some(([,citations])=>citations.includes(ref)));
  }),'Invalid political transition evidence');
assert(allPoliticalAtlasGroups.every(([label,ids])=>label && ids.length &&
  ids.every(id=>allPoliticalStudies.some(study=>study.places.includes(id)))),
  'Invalid political transition atlas group');
assert(politicalTransitionPhotos.every(({article,place,ref,file,licenseUrl,width,height})=>
  by(articles,article)?.places.includes(place) && refsOk([ref]) && licenseUrl.startsWith('https://') &&
  file.endsWith('.jpg') && Number.isInteger(width) && Number.isInteger(height) && width>0 && height>0),
  'Invalid political transition photograph');
assert(new Set(tradeMapCenters.map(([id])=>id)).size===tradeMapCenters.length &&
  tradeMapCenters.every(([id,label,[longitude,latitude]])=>label && by(places,id) &&
    longitude>tradeWest && longitude<tradeEast && latitude>tradeSouth && latitude<tradeNorth) &&
  tradeMapConnections.every(([kind,label,paths,id])=>/^[a-z]+$/.test(kind) && label && paths.length &&
    paths.every(stops=>stops.length>=2 && stops.every(place=>tradeMapPoints.has(place))) && by(articles,id)),
  'Invalid trade geography references');
assert(tradeCoast.land.length && tradeLandPath && /^[a-f0-9]{64}$/.test(tradeCoast.sha256),
  'Invalid Natural Earth trade coast');
assert(tradeCompletionPhotos.every(({article,place,ref,file,licenseUrl,width,height})=>by(articles,article)?.places.includes(place) &&
  refsOk([ref]) && licenseUrl.startsWith('https://') && file.endsWith('.jpg') && width>0 && height>0),
  'Invalid outside trade photograph');
assert(new Set(outsideTradePaths.map(([id])=>id)).size===outsideTradePaths.length &&
  outsideTradePaths.every(([id,title,description,stops,study,refs])=>id && title && description && stops.length>=2 &&
    new Set(stops).size===stops.length && stops.every(place=>by(places,place) && by(articles,study)?.places.includes(place)) &&
    refsOk(refs) && by(articles,study)?.batch===25),'Invalid outside trade route');
assert(outsideTradeGrain1910.rows.every(([area,...values])=>area && values.length===3 && values.every(n=>Number.isInteger(n) && n>=0)) &&
  by(articles,outsideTradeGrain1910.article)?.batch===25 && refsOk(outsideTradeGrain1910.refs),'Invalid 1910 grain estimates');
assert(fullWaterChangeEvidence.length===layerMembership['water-change'].length &&
  new Set(fullWaterChangeEvidence.map(([, ,id])=>id)).size===fullWaterChangeEvidence.length &&
  fullWaterChangeEvidence.every(([kind,scope,id,locator,summary,place,refs])=>{
    const study=by(articles,id);
    return waterChangeKindLabels.has(kind) && waterChangeScopeLabels.has(scope) && study?.batch===24 &&
      locator && summary && study.places.includes(place) && refsOk(refs) &&
      refs.every(ref=>study.paragraphs.some(([,citations])=>citations.includes(ref)));
  }),'Invalid water-change evidence');
assert(surfaceWaterLayers.every(([id,title,tile,method,labels])=>{
  const layer=surfaceAtlas.layers[id];
  return title && refsOk([tile,method]) && /^[a-f0-9]{64}$/.test(layer.sha256) && layer.groups.length===labels.length &&
    layer.groups.every(([min,max,color],i)=>Number.isInteger(min) && min<=max && /^#[a-f0-9]{6}$/.test(color) &&
      (i===0||min>layer.groups[i-1][1])) &&
    surfaceWaterWindows.every(([place, ,point,study])=>{
      const [left,bottom,right,top]=surfaceAtlas.windows[place];
      const [west,south,east,north]=surfaceAtlas.bounds;
      const rows=layer.windows[place];
      return west<=left && left<right && right<=east && south<=bottom && bottom<top && top<=north &&
        (!point||(left<point[0] && point[0]<right && bottom<point[1] && point[1]<top)) &&
        rows.length===labels.length && rows.every(([cells,area])=>Number.isInteger(cells) && cells>=0 && Number.isFinite(area) && area>=0) &&
        rows.reduce((sum,[cells])=>sum+cells,0)===Math.round((right-left)/0.00025)*Math.round((top-bottom)/0.00025) &&
        by(articles,study)?.batch===24;
    });
}),'Invalid data in surface water atlas');
assert(waterChangePhotos.every(({article,place,ref,file,licenseUrl,width,height})=>by(articles,article)?.places.includes(place) &&
  refsOk([ref]) && licenseUrl.startsWith('https://') && file.endsWith('.jpg') && width>0 && height>0),'Invalid water-change photograph');
assert(modelRecharge.months.length===12 && modelRecharge.period[0]===1991 &&
  modelRecharge.years.every((year,i)=>year===1992+i) && modelRecharge.years.at(-1)===modelRecharge.period[1] &&
  modelRecharge.monthlyMm.length===modelRecharge.months.length && modelRecharge.monthlyVolume.length===modelRecharge.months.length &&
  modelRecharge.annualMm.length===modelRecharge.years.length && modelRecharge.annualVolume.length===modelRecharge.years.length &&
  [...modelRecharge.monthlyMm,...modelRecharge.monthlyVolume,...modelRecharge.annualMm,...modelRecharge.annualVolume].every(n=>Number.isFinite(n) && n>=0) &&
  refsOk([modelRecharge.source]) && [modelRecharge.monthlyStudy,modelRecharge.annualStudy].every(id=>
    by(articles,id)?.paragraphs.some(([,refs])=>refs.includes(modelRecharge.source))),'Invalid recharge series');
assert(changedLandmarkPhotos.every(({article,place,ref,file,licenseUrl,width,height})=>by(articles,article)?.places.includes(place) && refsOk([ref]) && licenseUrl.startsWith('https://') && file.endsWith('.jpg') && width>0 && height>0),'Invalid landmark photograph');
assert(allHouseholdWaqfEvidence.length===layerMembership['household-waqf'].length && new Set(allHouseholdWaqfEvidence.map(([, ,id])=>id)).size===allHouseholdWaqfEvidence.length && allHouseholdWaqfEvidence.every(([kind,status,id,locator,role,detail,place,refs])=>{
  const study=by(articles,id);
  return householdWaqfKindLabels.has(kind) && householdWaqfStatusLabels.has(status) && study?.batch===22 && locator && role && detail && study.places.includes(place) && refsOk(refs) && refs.every(ref=>study.paragraphs.some(([,citations])=>citations.includes(ref)));
}),'Invalid household waqf evidence');
assert(allUrbanEdgeRows.length===layerMembership['urban-growth'].length && new Set(allUrbanEdgeRows.map(([,id])=>id)).size===allUrbanEdgeRows.length && allUrbanEdgeRows.every(([kind,id,locator,detail,place,refs])=>{
  const study=by(articles,id);
  return urbanEdgeKindLabels.has(kind) && study?.batch===21 && locator && detail && study.places.includes(place) && refsOk(refs) && refs.every(ref=>study.paragraphs.some(([,sources])=>sources.includes(ref)));
}),'Invalid urban edge evidence');
assert(settlementYears.years.length===31 && settlementYears.years.every((year,i)=>year===1985+i) &&
  [settlementYears.full,...Object.values(settlementYears.windows)].every(({bounds,cells,km2})=>
    bounds[0]<bounds[2] && bounds[1]<bounds[3] && cells.length===31 && km2.length===31 &&
    cells.every((value,i)=>Number.isInteger(value) && value>=0 && (!i || value>=cells[i-1])) &&
    km2.every((value,i)=>Number.isFinite(value) && value>=0 && (!i || value>=km2[i-1]))
  ),'Invalid settlement grid values');
assert(new Set(settlementRegister.map(({place})=>place)).size===settlementRegister.length && settlementRegister.every(({place,number,study,ref})=>by(places,place)?.refs.includes(ref) && Number.isInteger(number) && number>0 && by(articles,study)?.places.includes(place) && refsOk([ref])),'Invalid entry in the settlement register');
assert(populationComparisons.every(({study,unit,values})=>by(articles,study)?.batch===10 && unit && values.length>=2 && values.every(([year,n,ref])=>Number.isInteger(year) && Number.isInteger(n) && n>0 && refsOk([ref]))),'Invalid entry in the population index');
assert(new Set(kinshipReview.map(record=>record.id)).size===kinshipReview.length &&
  kinshipReview.every(record=>/^[a-z0-9-]+$/.test(record.id) && record.title && record.type && record.reading &&
    kinshipTracks.some(([track])=>track===record.track) && kinshipGrade.has(record.grade) &&
    (record.grade==='high' || record.missing) &&
    record.profiles.length>0 && record.profiles.every(id=>by(families,id)) &&
    record.evidence.every(([,role])=>role) && refsOk(record.evidence.map(([ref])=>ref))),
  'Invalid reviewed kinship claim');
assert(archiveFamilyRelations.every(([first,second,detail,refs])=>first!==second && by(families,first) && by(families,second) && detail && refsOk(refs)),'Invalid family relationship');
for(const a of articles) {
 assert(a.summary && a.paragraphs.length>=3 && a.paragraphs.every(([t,rs])=>t && refsOk(rs)),a.id+' lacks evidence or a summary');
 assert(known.has(a.era) && plan.subjects.some(([s])=>s===a.axis) && plan.batches.some(b=>b.id===a.batch),a.id+' has invalid classification');
 assert(a.places.every(id=>by(places,id)) && (a.families??[]).every(id=>by(families,id)?.articles.includes(a.id)),a.id+' has an unknown place or an unlinked family');
}
for(const f of families) {
 assert(f.claims.every(([,t,rs])=>t && refsOk(rs)) && f.articles.every(id=>by(articles,id)?.families?.includes(f.id)) && f.places.every(id=>by(places,id)),f.id);
}
for(const p of places) assert(refsOk(p.refs),p.id);
for(const e of events) assert(refsOk(e.refs) && (e.family ? !e.article && by(families,e.family) : by(articles,e.article)) && e.range[1]>=e.range[0],e.label);
for(const [,url] of Object.values(sources)) assert(new URL(url).protocol==='https:',url);
if(config.ga4) assert(/^G-[A-Z0-9]+$/.test(config.ga4),'Invalid public GA4 measurement ID');
if(config.cloudflare) assert(/^[a-f\d]{32}$/i.test(config.cloudflare),'Invalid public Cloudflare beacon ID');

for(const [path,{html}] of output) {
 const re=/<a [^>]*href="([^"]+)"/g;
 for(const m of html.matchAll(re)){
   const href=m[1].replaceAll('&amp;','&');
   const url=new URL(href,new URL(path,base));
   if(url.origin!==base.origin || !url.pathname.startsWith(base.pathname)) continue;
   const target=url.pathname.slice(base.pathname.length)||'index.html';
   assert(output.has(target)||target==='assets/basemap.json',path+' -> '+target);
   if(url.hash) assert(output.get(target).html.includes('id="'+decodeURIComponent(url.hash.slice(1))+'"'),path+' -> '+url.hash);
 }
 const local=join(root,path);
 await mkdir(dirname(local),{recursive:true});
 await writeFile(local,html);
}
const published=[...output.entries()].filter(([,v])=>v.indexable).map(([p])=>new URL(p==='index.html'?'':p,base).href);
await writeFile(join(root,'assets/search-index.json'),JSON.stringify(index));
await writeFile(join(root,'assets/metrics-config.js'),'window.DAMASCUS_METRICS = '+JSON.stringify(config)+';\n');
await writeFile(join(root,'sitemap.txt'),published.join('\n')+'\n');
await writeFile(join(root,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+published.map(url=>'<url><loc>'+safe(url)+'</loc></url>').join('\n')+'</urlset>\n');
await writeFile(join(root,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+new URL('sitemap.xml',base).href+'\n');
await writeFile(join(root,'.nojekyll'),'');
console.log(JSON.stringify({pages:output.size,studies:articles.length,families:families.length,places:places.length,sources:Object.keys(sources).length,batches:plan.batches.length,sitemap:published.length}));
