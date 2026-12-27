import { expandedArticles, expandedSources, additionalPlaces } from './first-batch.mjs';
import { daoudiJerusalemFamilies } from './daoudi-jerusalem-records.mjs';
import { completionStudies, completionSources, completionPlaces, completionFamilies, completionEvents } from './first-batch-completion.mjs';
import { secondStudies, secondSources, secondPlaces, secondFamilies, secondEvents } from './second-batch.mjs';
import { streetsStudies, streetsSources, streetsPlaces, streetsFamilies, streetsEvents } from './second-batch-streets.mjs';
import { documentaryStudies, documentarySources, documentaryPlaces, documentaryEvents } from './second-batch-documents.mjs';
import { civicStudies, civicSources, civicPlaces, civicEvents } from './second-batch-civic.mjs';
import { wallStudies, wallSources, wallPlaces, wallEvents } from './third-batch-walls.mjs';
import { wallPeopleStudies, wallPeopleSources, wallPeoplePlaces, wallPeopleFamilies } from './third-batch-people.mjs';
import { stonesStudies, stonesSources, stonesPlaces, stonesEvents } from './third-batch-stones.mjs';
import { deedStudies, deedSources, deedPlaces, deedFamilies } from './third-batch-deeds.mjs';
import { workshopStudies, workshopSources, workshopPlaces, workshopFamilies, workshopEvents } from './third-batch-workshops.mjs';
import { riverStudies, riverSources, riverPlaces, riverEvents } from './fourth-batch-rivers.mjs';
import { waterRightsStudies, waterRightsSources, waterRightsPlaces, waterRightsFamilies, waterRightsEvents } from './fourth-batch-water-rights.mjs';
import { gardenStudies, gardenSources, gardenPlaces, gardenFamilies } from './fourth-batch-gardens.mjs';
import { cityWaterStudies, cityWaterSources, cityWaterPlaces, cityWaterFamilies, cityWaterEvents } from './fourth-batch-city-water.mjs';
import { basinStudies, basinSources, basinPlaces, basinFamilies, basinEvents } from './fourth-batch-basin.mjs';
import { marketStudies, marketSources, marketPlaces, marketFamilies, marketEvents } from './fifth-batch-markets.mjs';
import { khanMarketStudies, khanMarketSources, khanMarketPlaces, khanMarketFamilies } from './fifth-batch-khans.mjs';
import { agencyStudies, agencySources, agencyPlaces, agencyFamilies, agencyEvents } from './fifth-batch-agencies.mjs';
import { marketMemoryStudies, marketMemorySources, marketMemoryPlaces, marketMemoryFamilies, marketMemoryEvents } from './fifth-batch-market-memory.mjs';
import { salihiyyaSchoolStudies, salihiyyaSchoolSources, salihiyyaSchoolPlaces, salihiyyaSchoolFamilies, salihiyyaSchoolEvents } from './sixth-batch-salihiyya.mjs';
import { manuscriptStudies, manuscriptSources, manuscriptPlaces, manuscriptFamilies, manuscriptEvents } from './sixth-batch-manuscripts.mjs';

import { endowmentStudies, endowmentSources, endowmentPlaces, endowmentEvents } from './sixth-batch-endowments.mjs';
import { bookHistoryStudies, bookHistorySources, bookHistoryPlaces, bookHistoryFamilies, bookHistoryEvents } from './sixth-batch-book-history.mjs';

import { capitalCoinSources, capitalCoinStudies, capitalCoinEvents } from './seventh-batch-coins.mjs';
import { provincialDirectorySources, provincialDirectoryPlaces, provincialDirectoryFamilies, provincialDirectoryStudies, provincialDirectoryEvents } from './seventh-batch-provincial-directory.mjs';
import { provincialRuralPlaces, provincialRuralStudies } from './seventh-batch-provincial-rural.mjs';
import { provincialPressSources, provincialPressStudies, provincialPressEvents } from './seventh-batch-provincial-press.mjs';

import { comparativeDirectorySources, comparativeDirectoryPlaces, comparativeDirectoryStudies, comparativeDirectoryEvents } from './seventh-batch-directory-comparison.mjs';
import { capitalTransitionSources, capitalTransitionPlaces, capitalTransitionFamilies, capitalTransitionStudies, capitalTransitionEvents } from './seventh-batch-capital-transitions.mjs';

import { receptionRoomSources, receptionRoomPlaces, receptionRoomStudies, receptionRoomEvents } from './eighth-batch-reception-rooms.mjs';
import { roomCollectionSources, roomCollectionPlaces, roomCollectionStudies, roomCollectionEvents } from './eighth-batch-room-collections.mjs';
import { domesticCraftSources, domesticCraftPlaces, domesticCraftStudies, domesticCraftFamilies, domesticCraftEvents } from './eighth-batch-domestic-craft.mjs';

import { olderHouseSources, olderHousePlaces, olderHouseFamilies, olderHouseStudies, olderHouseEvents } from './eighth-batch-older-houses.mjs';
import { courtyardHouseSources, courtyardHouseFamilies, courtyardHouseStudies, courtyardHouseEvents } from './eighth-batch-courtyard-houses.mjs';
import { houseRecordsSources, houseRecordsPlaces, houseRecordsStudies, houseRecordsEvents } from './eighth-batch-house-records.mjs';

import { hejazStationSources, hejazStationPlaces, hejazStationStudies, hejazStationFamilies, hejazStationEvents } from './ninth-batch-hejaz-stations.mjs';
import { westernRailSources, westernRailPlaces, westernRailStudies, westernRailEvents } from './ninth-batch-western-rail.mjs';
import { transportServiceSources, transportServicePlaces, transportServiceStudies, transportServiceEvents } from './ninth-batch-transport-services.mjs';
import { mandateMapSources, mandateMapPlaces, mandateMapStudies, mandateMapEvents } from './ninth-batch-mandate-maps.mjs';
import { railRecoverySources, railRecoveryPlaces, railRecoveryStudies, railRecoveryEvents } from './ninth-batch-rail-recovery.mjs';
import { censusSources, censusPlacesIndex, censusStudies, censusEvents } from './tenth-batch-census.mjs';
import { populationMobilitySources, populationMobilityPlaces, populationMobilityStudies, populationMobilityEvents } from './tenth-batch-mobility.mjs';
import { neighborhoodMigrationSources, neighborhoodMigrationPlaces, neighborhoodMigrationFamilies, neighborhoodMigrationStudies, neighborhoodMigrationEvents } from './tenth-batch-neighborhood-migration.mjs';
import { settlementRecordSources, settlementRecordPlaces, settlementRecordStudies, settlementRecordEvents } from './tenth-batch-settlement-records.mjs';
import { hillsideViewSources, hillsideViewPlaces, hillsideViewStudies, hillsideViewEvents } from './eleventh-batch-hillside-views.mjs';
import { salihiyyaQuarterSources, salihiyyaQuarterPlaces, salihiyyaQuarterFamilies, salihiyyaQuarterStudies, salihiyyaQuarterEvents } from './eleventh-batch-salihiyya-quarter.mjs';
import { outerDistrictSources, outerDistrictPlaces, outerDistrictFamilies, outerDistrictStudies, outerDistrictEvents } from './eleventh-batch-outer-districts.mjs';
import { courtNameSources, courtNamePlaces, courtNameFamilies, courtNameStudies } from './twelfth-batch-court-names.mjs';
import { biographicalNameSources, biographicalNamePlaces, biographicalNameFamilies, biographicalNameStudies, nameEvidenceEvents } from './twelfth-batch-biographical-names.mjs';
import { register56Sources, register56Places, register56Families, register56Studies, register56Events } from './twelfth-batch-register-56.mjs';
import { branchSources, branchPlaces, branchFamilies, branchStudies } from './twelfth-batch-family-branches.mjs';
import { buildingUseSources, buildingUsePlaces, buildingUseStudies, buildingUseEvents } from './thirteenth-batch-building-uses.mjs';
import { bathHistorySources, bathHistoryPlaces, bathHistoryFamilies, bathHistoryStudies, bathHistoryEvents } from './thirteenth-batch-baths.mjs';
import { bathRestorationSources, bathRestorationPlaces, bathRestorationFamilies, bathRestorationStudies, bathRestorationEvents } from './thirteenth-batch-bath-restoration.mjs';
import { conservationSources, conservationPlaces, conservationFamilies, conservationStudies, conservationEvents } from './thirteenth-batch-conservation.mjs';
import { millSources, millPlaces, millFamilies, millStudies } from './fourteenth-batch-watermills.mjs';
import { orchardSources, orchardPlaces, orchardFamilies, orchardStudies } from './fourteenth-batch-orchards.mjs';
import { millSiteSources, millSitePlaces, millSiteFamilies, millSiteStudies } from './fourteenth-batch-mill-sites.mjs';
import { ghoutaEstateSources, ghoutaEstatePlaces, ghoutaEstateStudies } from './fourteenth-batch-ghouta-estates.mjs';
import { aghabaniSources, aghabaniPlaces, aghabaniFamilies, aghabaniStudies } from './fifteenth-batch-aghabani.mjs';
import { silkSupplySources, silkSupplyPlaces, silkSupplyStudies } from './fifteenth-batch-silk-supplies.mjs';
import { metalworkSources, metalworkPlaces, metalworkFamilies, metalworkStudies } from './fifteenth-batch-metalwork.mjs';
import { glassWoodSources, glassWoodPlaces, glassWoodFamilies, glassWoodStudies } from './fifteenth-batch-glass-and-wood.mjs';
import { craftWorkshopSources, craftWorkshopPlaces, craftWorkshopFamilies, craftWorkshopStudies } from './fifteenth-batch-craft-workshops.mjs';
import { ashrafiyyaBookSources, ashrafiyyaBookPlaces, ashrafiyyaBookFamilies, ashrafiyyaBookStudies } from './sixteenth-batch-ashrafiyya.mjs';
import { libraryInstitutionSources, libraryInstitutionPlaces, libraryInstitutionStudies } from './sixteenth-batch-library-institutions.mjs';
import { qubbaCirculationSources, qubbaCirculationPlaces, qubbaCirculationStudies } from './sixteenth-batch-qubba-circulation.mjs';
import { mibradCirculationSources, mibradCirculationPlaces, mibradCirculationStudies } from './sixteenth-batch-mibrad-circulation.mjs';
import { rifaiyaCirculationSources, rifaiyaCirculationFamilies, rifaiyaCirculationStudies } from './sixteenth-batch-rifaiya-circulation.mjs';
import { commerceCourtSources, commerceCourtPlaces, commerceCourtStudies } from './seventeenth-batch-commercial-court.mjs';
import { municipalityCouncilSources, municipalityCouncilPlaces, municipalityCouncilFamilies, municipalityCouncilStudies } from './seventeenth-batch-municipal-council.mjs';
import { civicJurisdictionSources, civicJurisdictionPlaces, civicJurisdictionFamilies, civicJurisdictionStudies } from './seventeenth-batch-civic-jurisdiction.mjs';
import { judicialRecoverySources, judicialRecoveryPlaces, judicialRecoveryFamilies, judicialRecoveryStudies } from './seventeenth-batch-judicial-recovery.mjs';
import { damascusSulhSources, damascusSulhPlaces, damascusSulhFamilies, damascusSulhStudies } from './seventeenth-batch-sulh-and-waqf.mjs';
import { mandateCadastreSources, mandateCadastrePlaces, mandateCadastreStudies } from './seventeenth-batch-mandate-cadastre.mjs';

import { coffeeSources, coffeePlaces, coffeeStudies } from './eighteenth-batch-coffeehouses.mjs';
import { performanceSources, performancePlaces, performanceFamilies, performanceStudies } from './eighteenth-batch-performance.mjs';
import { foodSources, foodPlaces, foodFamilies, foodStudies } from './eighteenth-batch-pantry.mjs';

import { exhibitSources, exhibitPlaces, exhibitFamilies, exhibitStudies } from './eighteenth-batch-food-and-museum.mjs';
import { householdFoodSources, householdFoodPlaces, householdFoodFamilies, householdFoodStudies } from './eighteenth-batch-household-food.mjs';
import { seasonSources, seasonPlaces, seasonFamilies, seasonStudies } from './eighteenth-batch-ramadan-season.mjs';

import { tramEvidenceSources, tramEvidencePlaces, tramEvidenceStudies } from './nineteenth-batch-tram-records.mjs';
import { medicalSchoolSources, medicalSchoolPlaces, medicalSchoolFamilies, medicalSchoolStudies } from './nineteenth-batch-medical-school.mjs';

import { tramTraceSources, tramTracePlaces, tramTraceStudies } from './nineteenth-batch-tram-traces.mjs';
import { hospitalHistorySources, hospitalHistoryPlaces, hospitalHistoryFamilies, hospitalHistoryStudies } from './nineteenth-batch-hospital-history.mjs';
import { hospitalServiceSources, hospitalServicePlaces, hospitalServiceStudies } from './nineteenth-batch-hospital-services.mjs';

import { familyPhotographySources, familyPhotographyPlaces, familyPhotographyFamilies, familyPhotographyStudies, familyPhotographyEvents } from './twentieth-batch-photographic-memory.mjs';

import { migrationAlbumSources, migrationAlbumPlaces, migrationAlbumFamilies, migrationAlbumStudies, migrationAlbumEvents } from './twentieth-batch-migration-albums.mjs';
import { photoAndOralSources, photoAndOralPlaces, photoAndOralFamilies, photoAndOralStudies, photoAndOralEvents } from './twentieth-batch-photo-oral-collections.mjs';

import { photoClosingSources, photoClosingPlaces, photoClosingFamilies, photoClosingStudies, photoClosingEvents } from './twentieth-batch-photo-memory-completion.mjs';

import { planningEdgeSources, planningEdgePlaces, planningEdgeStudies, planningEdgeEvents } from './twenty-first-batch-planning-edge.mjs';

import { edgeNeighborhoodSources, edgeNeighborhoodPlaces, edgeNeighborhoodStudies, edgeNeighborhoodEvents } from './twenty-first-batch-neighborhoods.mjs';

import { edgeCompletingSources, edgeCompletingPlaces, edgeCompletingFamilies, edgeCompletingStudies, edgeCompletingEvents } from './twenty-first-batch-edge-completion.mjs';

import { householdWaqfSources, householdWaqfPlaces, householdWaqfFamilies, householdWaqfStudies, householdWaqfEvents } from './twenty-second-batch-household-waqf.mjs';

import { craftFamilySources, craftFamilyPlaces, craftFamilyFamilies, craftFamilyStudies, craftFamilyEvents } from './twenty-second-batch-craft-families.mjs';

import { vanishedLandmarkSources, vanishedLandmarkPlaces, vanishedLandmarkStudies, vanishedLandmarkEvents } from './twenty-third-batch-vanished-landmarks.mjs';

import { landmarkTransferSources, landmarkTransferPlaces, landmarkTransferStudies, landmarkTransferFamilies, landmarkTransferEvents } from './twenty-third-batch-landmark-transfers.mjs';

import { waterChangeSources, waterChangePlaces, waterChangeStudies, waterChangeEvents } from './twenty-fourth-batch-water-change.mjs';

import { priorityFamilySources, priorityFamilyPlaces, priorityFamilyProfiles, priorityFamilyStudies, priorityFamilyEvents } from './priority-damascus-families.mjs';

import { surfaceWaterSources, surfaceWaterPlaces, surfaceWaterStudies, surfaceWaterEvents } from './twenty-fourth-batch-surface-water.mjs';

import { outsideTradeSources, outsideTradePlaces, outsideTradeFamilyProfiles, outsideTradeStudies, outsideTradeEvents } from './twenty-fifth-batch-outside-trade.mjs';
import { tradeCompletionSources, tradeCompletionPlaces, tradeCompletionFamilies, tradeCompletionStudies, tradeCompletionEvents } from './twenty-fifth-batch-trade-rail-and-customs.mjs';
import { worshipSchoolSources, worshipSchoolPlaces, worshipSchoolFamilies, worshipSchoolStudies, worshipSchoolEvents } from './twenty-sixth-batch-worship-and-schools.mjs';
import { worshipRestorationSources, worshipRestorationPlaces, worshipRestorationFamilies, worshipRestorationStudies, worshipRestorationEvents } from './twenty-sixth-batch-worship-and-restoration.mjs';

import { politicalTransitionSources, politicalTransitionPlaces, politicalTransitionFamilies, politicalTransitionStudies, politicalTransitionEvents } from './twenty-seventh-batch-political-transitions.mjs';

import { civicCompletionSources, civicCompletionPlaces, civicCompletionFamilies, civicCompletionStudies, civicCompletionEvents } from './twenty-seventh-batch-civic-completion.mjs';

import { mediaCultureSources, mediaCulturePlaces, mediaCultureFamilies, mediaCultureStudies, mediaCultureEvents } from './twenty-eighth-batch-media-culture.mjs';

import { cultureCompletionSources, cultureCompletionPlaces, cultureCompletionFamilies, cultureCompletionStudies, cultureCompletionEvents } from './twenty-eighth-batch-cultural-circulation.mjs';

import { streetServiceSources, streetServicePlaces, streetServiceFamilies, streetServiceStudies, streetServiceEvents } from './twenty-ninth-batch-street-services.mjs';

import { returnSources, returnPlaces, returnFamilies, returnStudies, returnEvents } from './thirtieth-batch-return-and-diaspora.mjs';

export const sources = {
  ...streetServiceSources,
  ...cultureCompletionSources,
  ...mediaCultureSources,
  ...civicCompletionSources,
  ...politicalTransitionSources,
  ...vanishedLandmarkSources,
  ...landmarkTransferSources,
  ...waterChangeSources,
  ...surfaceWaterSources,
  ...outsideTradeSources,
  ...tradeCompletionSources,
  ...worshipSchoolSources,
  ...worshipRestorationSources,
  ...priorityFamilySources,
  ...returnSources,
  ...craftFamilySources,
  ...householdWaqfSources,
  ...planningEdgeSources,
  ...edgeNeighborhoodSources,
  ...edgeCompletingSources,
  ...photoClosingSources,
  ...migrationAlbumSources,
  ...photoAndOralSources,
  ...familyPhotographySources,
  ...tramTraceSources,
  ...hospitalHistorySources,
  ...hospitalServiceSources,
  ...tramEvidenceSources,
  ...medicalSchoolSources,
  ...exhibitSources,
  ...householdFoodSources,
  ...seasonSources,
  ...coffeeSources,
  ...performanceSources,
  ...foodSources,
  ...hejazStationSources,
  ...westernRailSources,
  ...transportServiceSources,
  ...mandateMapSources,
  ...railRecoverySources,
  ...censusSources,
  ...populationMobilitySources,
  ...neighborhoodMigrationSources,
  ...settlementRecordSources,
  ...hillsideViewSources,
  ...salihiyyaQuarterSources,
  ...outerDistrictSources,
  ...courtNameSources,
  ...biographicalNameSources,
  ...register56Sources,
  ...branchSources,
  ...buildingUseSources,
  ...bathHistorySources,
  ...bathRestorationSources,
  ...conservationSources,
  ...millSources,
  ...orchardSources,
  ...millSiteSources,
  ...ghoutaEstateSources,
  ...aghabaniSources,
  ...silkSupplySources,
  ...metalworkSources,
  ...glassWoodSources,
  ...craftWorkshopSources,
  ...ashrafiyyaBookSources,
  ...libraryInstitutionSources,
  ...qubbaCirculationSources,
  ...mibradCirculationSources,
  ...rifaiyaCirculationSources,
  ...commerceCourtSources,
  ...municipalityCouncilSources,
  ...civicJurisdictionSources,
  ...judicialRecoverySources,
  ...damascusSulhSources,
  ...mandateCadastreSources,
  ...olderHouseSources,
  ...courtyardHouseSources,
  ...houseRecordsSources,
  ...receptionRoomSources,
  ...roomCollectionSources,
  ...domesticCraftSources,
  ...expandedSources,
  ...completionSources,
  ...secondSources,
  ...streetsSources,
  ...documentarySources,
  ...civicSources,
  ...wallSources,
  ...wallPeopleSources,
  ...stonesSources,
  ...deedSources,
  ...workshopSources,
  ...riverSources,
  ...waterRightsSources,
  ...gardenSources,
  ...cityWaterSources,
  ...basinSources,
  ...marketSources,
  ...khanMarketSources,
  ...agencySources,
  ...marketMemorySources,
  ...salihiyyaSchoolSources,
  ...manuscriptSources,
  ...endowmentSources,
  ...bookHistorySources,
  ...capitalCoinSources,
  ...provincialDirectorySources,
  ...provincialPressSources,
  ...comparativeDirectorySources,
  ...capitalTransitionSources,
  unesco: ['اليونسكو، مدينة دمشق القديمة', 'https://whc.unesco.org/en/list/20/', 'الوصف ومعايير القيمة العالمية، والخرائط الملحقة'],
  heritage: ['لجنة التراث العالمي، قرار ٤٨ COM 7A.15 بشأن دمشق القديمة', 'https://whc.unesco.org/en/decisions/9006', 'قرار سنة ٢٠٢٦ عن نتائج بعثة ٢٠٢٥، والتوثيق والترميم والارتباط بالريف.'],
  mosque: ['آرك نت، الجامع الأموي الكبير', 'https://www.archnet.org/sites/31', 'وصف الموضع ومراحل البناء والزخرفة'],
  azm: ['آرك نت، قصر العظم في دمشق', 'https://www.archnet.org/sites/3074', 'وصف المنشأة وحقل الأحداث'],
  restoration: ['جائزة الآغا خان للعمارة، ترميم قصر العظم', 'https://the.akdn/en/how-we-work/our-agencies/aga-khan-trust-culture/akaa/azem-palace', 'وصف أضرار ١٩٢٥، وتحويل القصر إلى متحف، وأدلة الترميم'],
  room: ['متحف المتروبوليتان، القاعة الدمشقية', 'https://www.metmuseum.org/art/collection/search/452102', 'سجل القطعة 1970.170 وتاريخ النقش ووصف القاعة'],
  hospital: ['آرك نت، بيمارستان نور الدين', 'https://www.archnet.org/sites/3548', 'وصف البناء ومرحلتي ١١٥٤ و١٢٤٢'],
  citadel: ['آرك نت، قلعة دمشق', 'https://next.archnet.org/sites/6853', 'مراحل التحصين وإعادة البناء الأيوبية'],
  school: ['آرك نت، ترميم مكتب عنبر', 'https://next.archnet.org/sites/203', 'وصف استعمالات العقار وأعمال الترميم'],
  takiyya: ['آرك نت، التكية السليمانية', 'https://next.archnet.org/sites/3079', 'مراحل المجموعة المعمارية ونسبتها'],
  anbar: ['آرك نت، مكتب عنبر', 'https://next.archnet.org/sites/20468', 'وصف الموقع وتاريخ الدار'],
  map: ['الموسوعة البيبلية، مخطط دمشق ومحيطها', 'https://commons.wikimedia.org/wiki/File:C%2BB-Damascus-Map.PNG', 'خريطة ضمن مادة دمشق، نشرت سنة ١٩٠٣، نسخة في الملك العام'],
  map19: ['موسوعة ونستون، خريطة محيط دمشق', 'https://etc.usf.edu/maps/pages/2700/2758/2758.htm', 'تاريخ نشر ١٩١٩، وصف المواصلات والمياه، ويُراجع حق عرض النسخة الرقمية'],
  aerial: ['مكتبة الكونغرس، صورة جوية لدمشق من مجموعة ماتسون', 'https://www.loc.gov/item/2019695526/', 'السجل LC-DIG-matpc-05599، تنبيه الحقوق يشير إلى عدم وجود قيود نشر معروفة'],
  river: ['مكتبة الكونغرس، بردى في دمشق', 'https://www.loc.gov/pictures/item/2019698079/', 'الصورة المجسمة LC-DIG-matpc-07620 من مجموعة ماتسون'],
  atlas: ['أرشيف دوما، مقارنة الخرائط', 'https://dr1abooda-svg.github.io/douma-history/memory-compare.html', 'مرجع طرق ومياه من OpenStreetMap ومواضع من GeoNames'],
  water: ['أرشيف دوما، محضر قسمة مياه تورا', 'https://dr1abooda-svg.github.io/douma-history/articles/douma-tura-court.html#passage-2', 'موضع قراءة المحضر والإحالات إلى نسخته'],
  harasta: ['أرشيف دوما، تراجم حرستا ومسرابا', 'https://dr1abooda-svg.github.io/douma-history/articles/harasta-misraba-families.html#passage-5', 'نقل عن ابن كثير في خبر والد القاضي، ج ١٧، ص ٦٦، وإحالات التراجم'],
  records: ['المكتبة الوطنية اليابانية، فهرس دليل سجلات محاكم دمشق', 'https://ndlsearch.ndl.go.jp/en/books/R100000002-Ia1000030847', 'بطاقة الدليل المطبوع سنة ١٩٩٩، معرّف a1000030847'],
  annual: ['مركز إسام، سالنامات ولاية سورية', 'https://isamveri.org/salname/sayilar.php?sidno=D02452', 'قائمة مجلدات D02452 وتواريخها الهجرية والميلادية']
};

export const eras = [
  ['ancient','العصور القديمة والكلاسيكية'], ['early','العصور الإسلامية الأولى'],
  ['medieval','العصور الوسطى'], ['ottoman','العهد العثماني'],
  ['modern','القرن العشرون ومطلع الحادي والعشرين'], ['current','من ٢٠١١ حتى اليوم']
];

export const places = [
  ...vanishedLandmarkPlaces,
  ...landmarkTransferPlaces,
  ...waterChangePlaces,
  ...surfaceWaterPlaces,
  ...outsideTradePlaces,
  ...tradeCompletionPlaces,
  ...worshipSchoolPlaces,
  ...worshipRestorationPlaces,
  ...politicalTransitionPlaces,
  ...mediaCulturePlaces,
  ...streetServicePlaces,
  ...cultureCompletionPlaces,
  ...civicCompletionPlaces,
  ...priorityFamilyPlaces,
  ...returnPlaces,
  ...householdWaqfPlaces,
  ...craftFamilyPlaces,
  ...coffeePlaces,
  ...performancePlaces,
  ...foodPlaces,
  ...exhibitPlaces,
  ...householdFoodPlaces,
  ...seasonPlaces,
  ...tramEvidencePlaces,
  ...medicalSchoolPlaces,
  ...tramTracePlaces,
  ...hospitalHistoryPlaces,
  ...hospitalServicePlaces,
  ...familyPhotographyPlaces,
  ...migrationAlbumPlaces,
  ...photoAndOralPlaces,
  ...photoClosingPlaces,
  ...planningEdgePlaces,
  ...edgeNeighborhoodPlaces,
  ...edgeCompletingPlaces,
  ...additionalPlaces,
  ...completionPlaces,
  ...secondPlaces,
  ...streetsPlaces,
  ...documentaryPlaces,
  ...civicPlaces,
  ...wallPlaces,
  ...wallPeoplePlaces,
  ...stonesPlaces,
  ...deedPlaces,
  ...workshopPlaces,
  ...riverPlaces,
  ...waterRightsPlaces,
  ...gardenPlaces,
  ...cityWaterPlaces,
  ...basinPlaces,
  ...marketPlaces,
  ...khanMarketPlaces,
  ...agencyPlaces,
  ...marketMemoryPlaces,
  ...salihiyyaSchoolPlaces,
  ...manuscriptPlaces,
  ...endowmentPlaces,
  ...bookHistoryPlaces,
  ...provincialDirectoryPlaces,
  ...provincialRuralPlaces,
  ...comparativeDirectoryPlaces,
  ...capitalTransitionPlaces,
  ...receptionRoomPlaces,
  ...roomCollectionPlaces,
  ...domesticCraftPlaces,
  ...olderHousePlaces,
  ...houseRecordsPlaces,
  ...hejazStationPlaces,
  ...westernRailPlaces,
  ...transportServicePlaces,
  ...mandateMapPlaces,
  ...railRecoveryPlaces,
  ...censusPlacesIndex,
  ...populationMobilityPlaces,
  ...neighborhoodMigrationPlaces,
  ...settlementRecordPlaces,
  ...hillsideViewPlaces,
  ...salihiyyaQuarterPlaces,
  ...outerDistrictPlaces,
  ...courtNamePlaces,
  ...biographicalNamePlaces,
  ...register56Places,
  ...branchPlaces,
  ...buildingUsePlaces,
  ...bathHistoryPlaces,
  ...bathRestorationPlaces,
  ...conservationPlaces,
  ...millPlaces,
  ...orchardPlaces,
  ...millSitePlaces,
  ...ghoutaEstatePlaces,
  ...aghabaniPlaces,
  ...silkSupplyPlaces,
  ...metalworkPlaces,
  ...glassWoodPlaces,
  ...craftWorkshopPlaces,
  ...ashrafiyyaBookPlaces,
  ...libraryInstitutionPlaces,
  ...qubbaCirculationPlaces,
  ...mibradCirculationPlaces,
  ...commerceCourtPlaces,
  ...municipalityCouncilPlaces,
  ...civicJurisdictionPlaces,
  ...judicialRecoveryPlaces,
  ...damascusSulhPlaces,
  ...mandateCadastrePlaces,
  {id:'damascus',title:'دمشق',description:'نقطة مرجعية على رسم حديث. يتغيّر نطاق المدينة بحسب الفترة والشاهد.',point:[18.9,71.1],refs:['atlas','unesco']},
  {id:'douma',title:'دوما',description:'موضع حديث يتيح قراءة صلات الغوطة بدمشق وإحالة تفاصيلها إلى أرشيفها المستقل.',point:[49.3,38.7],refs:['atlas','water']},
  {id:'harasta',title:'حرستا',description:'من مواضع الغوطة التي تربطها تراجم أشخاص بمواقع داخل دمشق.',point:[39.1,45.5],refs:['atlas','harasta']},
  {id:'barada',title:'بردى',aliases:['نهر بردى','أبانا','Barada','Abana'],description:'المجرى الرئيس لشبكة من القنوات التي تتفرع عند مدخل دمشق وتروي أجزاء من المدينة والغوطة.',refs:['map','river','bianquisBranches','baradaOsmWays']},
  {id:'old-city',title:'المدينة القديمة',description:'تُراجع حدود موقع التراث العالمي في خرائط اليونسكو، وتُفصل عن نطاقات الأحياء الإدارية.',refs:['unesco','heritage']},
  {id:'bab-tuma',title:'باب توما',description:'الباب الشمالي الشرقي، ويستعمل الاسم أيضًا في وصف الحي وراء المدخل. تمثل العلامة مبنى الباب.',refs:['tumaArchitecture','tumaCoordinate','harasta']},
  {id:'bazuriyya',title:'سوق البزورية',aliases:['البزورية','سوق البهارات','Bzouriah Street','Buzuriyya'],description:'ممر تجاري يصل سوق السلاح بسوق مدحت باشا، وتنتظم على جانبيه متاجر البهارات وخانات وعمائر تاريخية. تعيّن العلامة نقطة على شارع البزورية في الخريطة الحديثة.',refs:['azm','bazuriyyaShihabi','bazuriyyaCoordinate']},
  {id:'al-midan',title:'الميدان',description:'يظهر الاسم في مخطط منشور عام ١٩٠٣. يخضع تحديد نطاق الحي التاريخي لمراجعة مستقلة.',refs:['map']}
];

export const families = [
  ...priorityFamilyProfiles,
  ...returnFamilies,
  ...outsideTradeFamilyProfiles,
  ...tradeCompletionFamilies,
  ...worshipSchoolFamilies,
  ...worshipRestorationFamilies,
  ...politicalTransitionFamilies,
  ...mediaCultureFamilies,
  ...streetServiceFamilies,
  ...cultureCompletionFamilies,
  ...civicCompletionFamilies,
  ...landmarkTransferFamilies,
  ...householdWaqfFamilies,
  ...craftFamilyFamilies,
  ...edgeCompletingFamilies,
  ...performanceFamilies,
  ...foodFamilies,
  ...exhibitFamilies,
  ...householdFoodFamilies,
  ...seasonFamilies,
  ...medicalSchoolFamilies,
  ...hospitalHistoryFamilies,
  ...familyPhotographyFamilies,
  ...migrationAlbumFamilies,
  ...photoAndOralFamilies,
  ...photoClosingFamilies,
  ...neighborhoodMigrationFamilies,
  ...salihiyyaQuarterFamilies,
  ...outerDistrictFamilies,
  ...courtNameFamilies,
  ...biographicalNameFamilies,
  ...register56Families,
  ...branchFamilies,
  ...bathHistoryFamilies,
  ...bathRestorationFamilies,
  ...conservationFamilies,
  ...millFamilies,
  ...orchardFamilies,
  ...millSiteFamilies,
  ...aghabaniFamilies,
  ...metalworkFamilies,
  ...glassWoodFamilies,
  ...craftWorkshopFamilies,
  ...ashrafiyyaBookFamilies,
  ...rifaiyaCirculationFamilies,
  ...municipalityCouncilFamilies,
  ...civicJurisdictionFamilies,
  ...judicialRecoveryFamilies,
  ...damascusSulhFamilies,
  ...completionFamilies,
  ...secondFamilies,
  ...streetsFamilies,
  ...wallPeopleFamilies,
  ...deedFamilies,
  ...workshopFamilies,
  ...waterRightsFamilies,
  ...gardenFamilies,
  ...cityWaterFamilies,
  ...basinFamilies,
  ...marketFamilies,
  ...khanMarketFamilies,
  ...agencyFamilies,
  ...marketMemoryFamilies,
  ...salihiyyaSchoolFamilies,
  ...manuscriptFamilies,
  ...bookHistoryFamilies,
  ...provincialDirectoryFamilies,
  ...capitalTransitionFamilies,
  ...domesticCraftFamilies,
  ...olderHouseFamilies,
  ...courtyardHouseFamilies,
  ...hejazStationFamilies,
  {id:'al-azm',title:'آل العظم',aliases:['العظم','العزم','Al-Azm','Azem','خالد العظم','محمد فوزي العظم'],summary:'صلات آل العظم بقصر البزورية والخانات والبيوت في المدينة، وبدار خالد العظم في ساروجة.',places:['azm-palace-damascus','bazuriyya','old-city','suq-midhat','bab-jabiya','shaghur','syria-vilayet-seat-damascus','khaled-al-azm-house-sarouja','khan-asad-pasha','khan-sulayman-pasha-midhat','nafisa-azm-mezzeh-waqf-orchards'],articles:['azm-palace','khan-asad','khan-sulayman-midhat','sulayman-azm-inventory','azm-palace-reused-materials','shaghur-water-outage-1752','vilayet-council-members-1316','khaled-azm-house-document-centre-timing','azm-palace-institute-1922-1946','azm-palace-salamlik-restoration-shafiq-imam','asad-khan-october-2026-cultural-reopening','sulayman-khan-2026-hotel-opening','damascus-fawzi-al-azm-municipal-appointment-1910','damascus-marjeh-city-hall-1896-servet-picture','ismail-al-azm-waqf-agricultural-leases-market-rent','azm-palace-two-kitchens-stores-and-guests','azm-museum-coffeehouse-hakawati-shadow-wonder-box','azm-museum-salamlik-copper-tableware-display','azm-museum-visitor-announcement-january-2025','azm-family-portraits-1919-and-1925-caption-comparison','nafisa-azm-founder-line-and-first-supervision','nafisa-azm-four-irrigated-mezzeh-parcels','nafisa-azm-umayyad-reciters-and-fallback-charity','khaled-azm-barada-cup-damascus-1956'],claims:[
    ['مصرّح به في الحجة المنقولة','تسمي حجة ١١٩٠هـ نفيسة بنت سليمان العظم وتربطها ببساتين المزة، وتذكر تعيين ابنها خليل للنظر بعد وفاتها.',['deguilhemNafisa1776','deguilhemWaqfSuccessions']],
    ['منسوب في فهرس الصور','تعين بطاقتا ١٩١٩ و١٩٢٥ أسماء عدد من أفراد العائلة ضمن صورتين جماعيتين. يستند كل تعيين إلى ترتيب صفه في التعليق المنشور.', ['azmFamilyPhoto1919','azmFamilyPhoto1925']],
    ['موثّق في وصف معماري','يضع مشروع عنقاء بيع جناح الحرملك في ١٩٢٢، وشراء الحكومة السورية باقي القصر في ١٩٥١. ويفرد ملف الترميم بدء أعمال السلاملك في الستينيات.',['azmAnqaResearch','azmMitConservation']],
    ['موثّق في السالنامة','تسمي طبعة ١٣١٦هـ محمد فوزي باشا عظم زاده من أعضاء مجلس ولاية سورية المنتخبين. يثبت السجل الوظيفة في زمن الطبعة.', ['annual1316ProvincialCouncil']],
    ['موثّق في مسح أثري','تسمي بطاقة البيت في ساروجة محمد فوزي باشا والد خالد العظم، وتصف مراحل توسعة الدار واتصالها بسوق ساروجة.', ['saroujaAzmHouseSurvey']],
    ['موثّق','ينسب آرك نت بناء القصر إلى أسعد باشا العظم عند تولّيه الحكم العثماني في دمشق. تفيد البطاقة في إثبات الصلة بالمنشأة.', ['azm']],
    ['موثّق','يذكر ملف جائزة الآغا خان أن مرممي القصر رجعوا إلى أوصاف من أفراد الأسرة إلى جانب المخططات. يثبت ذلك دور الروايات في أعمال الترميم.', ['restoration']],
    ['موثّق في السجل المعماري','تنقل بطاقة خان سليمان باشا عن نقش المدخل نسبة إنشاء الخان إلى سليمان باشا العظم وتذكر موضعه على محور الشارع المستقيم.', ['khanSulayman']],
    ['موثّق بطريق النقل','تربط دراسة بريجيت مارينو بين أملاك سليمان باشا العظم في دمشق وقيود الإدارة والأوقاف عند تتبع خان ومدرسة وحمّامين.', ['azmInvestment']],
    ['موثّق بطريق النقل','تنقل دراسة مارينو وماير خبر تدخّل أسعد باشا العظم لإعادة ماء الشاغور سنة ١٧٥٢م بعد شكوى أهل الحي.', ['marinoMeierFullCopy']],
    ['قيد التحقيق','يحتاج تعيين الفروع ومواعيد الإقامة وانتقال الملكية إلى حجج أو شهادات تخصّ كل صلة.', ['azm','restoration']]
  ]},
  {id:'al-harastani',title:'أسرة ابن الحرستاني',aliases:['ابن الحرستاني','بنو الحرستاني','Al-Harastani'],summary:'صلات تاريخية بين حرستا وباب توما، مع حضور بعض أفراد الأسرة في قضاء دمشق.',places:['bab-tuma','harasta'],articles:['harastani-bab-tuma'],claims:[
    ['موثّق بطريق النقل','يورد تحقيق أرشيف دوما عن ابن كثير أن والد القاضي عبد الصمد كان من أهل حرستا ثم نزل داخل باب توما. تثبت الإحالة سياق الانتقال كما تنقله الترجمة.', ['harasta']],
    ['قيد التحقيق','تحتاج إقامة الأجيال اللاحقة وتحديد موضع الدار إلى قرائن تخصها. تحمل النسبة دلالات متعددة عند ورودها مع أشخاص آخرين.', ['harasta']]
  ]}
];

const article = (id,title,era,axis,summary,places,paragraphs,extra={}) =>
  ({id,title,era,axis,summary,places,paragraphs,batch:1,...extra});

export const articles = [
  article('azm-palace','قصر العظم بين دار الحكم ومتحف التقاليد','ottoman','الآثار والعمارة','يربط القصر تاريخ العمارة المنزلية بذاكرة الأسرة وتوثيق الترميم بعد ١٩٢٥. نقرأ تواريخ البناء والتحول في مواضعها المختلفة.',['azm-palace-damascus','bazuriyya','old-city'],[
    ['يضع وصف آرك نت القصر قرب البزورية وجنوب الجامع الأموي، ويربط إنشاءه بأسعد باشا العظم. يورد الوصف ١٧٥٠، فيما يظهر في حقل الأحداث ١٧٤٩ / ١١٦٣هـ. يظل تعيين بداية العمل وتاريخ اكتماله بحاجة إلى شاهد أكثر تحديدًا.', ['azm']],
    ['تتوزع مساحات القصر بين استقبال الضيوف والحياة المنزلية والخدمة. تساعد هذه الوظائف في قراءة علاقة الأفنية والغرف، ويحدد الملف المعماري مواضع المرافق على مستوى جناح المبنى.', ['azm']],
    ['تضرّر المبنى سنة ١٩٢٥، ثم صار متحفًا للتقاليد الشعبية سنة ١٩٥٤. استعان المرممون بمخططات وأوصاف نقلها أفراد الأسرة. تكشف وثائق الإصلاح نفسها طبقة من تاريخ الدار تختلف عن تاريخ إنشائها.', ['restoration']]
  ],{families:['al-azm'],featured:true}),
  article('damascus-1903','أسماء دمشق والغوطة في مخطط سنة ١٩٠٣','modern','الأحياء والعمران','قراءة لخريطة مطبوعة تعين صيغ الأسماء ومجاورة المواضع في زمن النشر.',['damascus','douma','al-midan','barada'],[
    ['ظهر مخطط محيط دمشق ضمن مادة دمشق في الموسوعة البيبلية سنة ١٩٠٣. تعطي بطاقة النسخة الرقمية تاريخ النشر. ويبقى تعيين زمن مسح كل مسار بحاجة إلى شرح المصدر.', ['map']],
    ['تظهر دمشق قرب شبكة المياه ويظهر اسم الميدان إلى الجنوب ودوما في الجهة الشمالية الشرقية من رسم المدينة. تُحفظ كتابة الاسم على الخريطة إلى جانب صيغته العربية لتسهيل البحث في مطبوعات أخرى.', ['map']],
    ['تفيد المقارنة مع طبقة الطرق الحديثة في اختبار موقع الاسم بصورة تقريبية. تحتاج مقارنة المسافات وتغيّر البساتين إلى تحديد إسقاط الخريطة ومقياسها ونقاط مشتركة مستقرة.', ['map','atlas']]
  ],{featured:true}),
  article('harastani-bab-tuma','من حرستا إلى داخل باب توما','medieval','العائلات والأعلام','يتيح خبر والد القاضي ابن الحرستاني قراءة صلة محددة بين الغوطة وأحد أبواب المدينة القديمة.',['bab-tuma','harasta'],[
    ['يحيل أرشيف دوما إلى الجزء السابع عشر من ابن كثير في خبر والد القاضي عبد الصمد. يضع الخبر بداية الصلة في حرستا ثم يذكر نزوله داخل باب توما. ويستند العرض هنا إلى القراءة المنشورة في أرشيف دوما.', ['harasta']],
    ['تفيد ترجمة القاضي، كما يقابلها البحث مع ترجمة والده، في فصل المكان الذي ارتبط به الأب عن الوظيفة التي عُرف بها الابن. يُسجّل كل منهما بوصفه شخصًا مستقلًا داخل سجل الأسرة.', ['harasta']],
    ['يحدد الخبر الباب والمنطقة المحيطة به على وجه عام، ويذكر صلة الأب بالإمامة. يتطلب تعيين الدار أو تتبّع فروع لاحقة إحالات إضافية. خريطة المواضع الحديثة تعطي مرجعًا مكانيًا للمقارنة.', ['harasta','atlas']]
  ],{families:['al-harastani'],featured:true}),
  article('old-city-boundary','حدود دمشق القديمة في سجل التراث العالمي','ancient','الأحياء والعمران','توضح خرائط اليونسكو نطاقًا تراثيًا محددًا عبر مدينة تراكمت فيها معالم من عصور مختلفة.',['old-city','damascus'],[
    ['تصف اليونسكو دمشق بوصفها مدينة قديمة ذات تاريخ استيطان طويل، وتسند قيمة المدينة القديمة إلى معالم من فترات مختلفة. يشكل ذلك مدخلًا عامًا للبحث الأثري ومقارنة النسيج العمراني.', ['unesco']],
    ['تتعلق خريطة الموقع المدرج بملكية تراثية محددة، وترافقها مواد عن نطاق الحماية. يُقرأ الحد بما توضحه الجهة المصدرة وتاريخ الخريطة، وتحتاج مقارنة الحدود الإدارية إلى خرائط تخص تلك الوحدات.', ['unesco','heritage']],
    ['تتبع لجنة التراث أعمال التوثيق وخطط إدارة الموقع وربطه بمحيطه. يفيد هذا التسجيل في فهم متى يظهر أثر على مستوى حي، ومتى تتناول الوثيقة موقع التراث العالمي كوحدة إدارية للحفظ.', ['heritage']]
  ]),
  article('umayyad-mosque','الجامع الأموي وأثره في نسيج المدينة','early','الآثار والعمارة','تحفظ بنية الجامع شواهد على تحوّل الموضع واستمرار استعماله في قلب المدينة.',['old-city','damascus'],[
    ['يحدد آرك نت المنشأة الأموية في موضع حمل استعمالات دينية سابقة. تفيد قراءة سجل البناء في تعيين طبقات معمارية مختلفة بدل وضع تاريخ واحد لجميع بقايا الموضع.', ['mosque']],
    ['تجعل مساحة الصحن وقاعة الصلاة والزخارف موقع المبنى ذا أثر يتجاوز حدود العقار. يساعد الوصف المعماري في فهم العناصر التي تعود إلى البناء الإسلامي المبكر ومواضع الشواهد الباقية.', ['mosque']],
    ['تضع اليونسكو الجامع في قلب القيمة التراثية لدمشق القديمة. وعند تتبع أثره في الجوار تُراجع الشواهد التي تخص الأسواق والأوقاف ومداخل المبنى في كل فترة على حدة.', ['unesco','mosque']],
    ['يحفظ المحبي تقييدًا عن خط محمد بن داود الداودي القدسي لختم السيرة بالجامع الأموي في ٢٧ رمضان ١٠٠٢ هـ. ويربط تقييد المجلس بين تاريخ حلقات القراءة في الجامع وحضور هذا المدرّس في دمشق.', ['daoudiShamsMuhibbiUmayyad','daoudiShamsMuhibbiAtabakiyya']]
  ],{families:[daoudiJerusalemFamilies.shams]}),
  article('nuri-hospital','البيمارستان النوري ومراحل توسّعه','medieval','النقل والخدمات والصحة','يمكن قراءة البيمارستان من خلال مرحلتي إنشاء وتوسعة ووظيفته الطبية والتعليمية.',['old-city'],[
    ['تضع بطاقة آرك نت البيمارستان إلى الجنوب الغربي من الجامع الأموي، وتنسب البناء الأساس إلى نور الدين محمود بن زنكي سنة ٥٤٨هـ / ١١٥٤م.', ['hospital']],
    ['تذكر البطاقة توسعة سنة ١٢٤٢ مرتبطة بطبيب. تسجّل هذه التوسعة حدثًا مستقلًا لأن المبنى استمر في أداء وظائفه خلال أكثر من مرحلة تاريخية.', ['hospital']],
    ['يكشف الجمع بين العلاج والتعليم أهمية سجل البيمارستان في تاريخ مؤسسات المدينة. وتحتاج تفاصيل عدد المرضى أو طرائق تعليمهم إلى نصوص مؤسسة أو شهادات تخص الممارسة اليومية.', ['hospital']]
  ]),
  article('damascus-citadel','قلعة دمشق وإعادة البناء الأيوبية','medieval','الآثار والعمارة','يربط البحث بين موقع القلعة داخل المستوى العمراني للمدينة وإعادة بنائها في مطلع القرن الثالث عشر.',['old-city','damascus','damascus-citadel'],[
    ['تقع القلعة في النسيج العمراني عند طرف المدينة القديمة. وتلفت بطاقة آرك نت إلى أن تحصينها شُيّد على مستوى المدينة، وهي خاصية تُقرأ مع شكل الأسوار والأبراج.', ['citadel','unesco']],
    ['تُرجع البطاقة إعادة التشييد الرئيسة إلى عهد العادل الأيوبي بين ١٢٠٣ و١٢١٦. يفصل هذا التأريخ بين تحصينات سابقة والهيئة التي صارت مرجعًا لوصف القلعة.', ['citadel']],
    ['تظهر القلعة أيضًا في متابعة الترميم المعاصر. وتدوّن دراسة الموقع مراحل البناء المبكر والخطط الحديثة في مواضع مختلفة من الخط الزمني، مع بيان نوع الدليل على كل مرحلة.', ['citadel','heritage']]
  ],{families:['ayyubids']}),
  article('damascus-room','ما الذي يؤرّخه نقش القاعة الدمشقية؟','ottoman','الفنون والحياة اليومية','يؤرّخ النقش معظم العناصر الخشبية في مثال محفوظ من القاعات الدمشقية، مع دلائل على تعديلات لاحقة.',['damascus'],[
    ['يخصص سجل المتروبوليتان القطعة لقاعة استقبال شتوية دمشقيّة. يبيّن الوصف اختلاف منسوب الجزء المعد للجلوس عن المساحة القريبة من مدخل الفناء.', ['room']],
    ['يضع النقش معظم الخشب المزخرف في ١١١٩هـ / ١٧٠٧م. يميّز المتحف بين هذا التاريخ والتعديلات التي أجريت خلال القرون التالية، وهو فرق يفيد في تأريخ مكونات الدور ذات الطبقات المتعددة.', ['room']],
    ['تعكس الزخرفة تقنية العجمي فوق الخشب. وتتطلب نسبة القاعة إلى أسرة محددة أو تعيين موضع البيت داخل دمشق دليلًا مستقلًا، لذلك ترتبط القطعة بالمدينة على مستوى عام.', ['room']]
  ]),
  article('anbar-house','مكتب عنبر وتحول الدار إلى مؤسسة','modern','التعليم والأديان والأوقاف','تكشف وثائق المبنى عن تغير استعمال دار قرب الشارع المستقيم وعن انتقالها إلى مشروع ترميم في القرن العشرين.',['old-city'],[
    ['تضع بطاقة آرك نت الدار قرب الجامع الأموي والشارع المستقيم وتربط بداية تشييدها بعنبر في القرن التاسع عشر. يقدّم موضعها نقطة دخول إلى تاريخ الدور الكبيرة داخل السور.', ['school','anbar']],
    ['تقرأ سجلات المبنى مراحل تتصل بالاستعمال التعليمي إلى جانب وظيفته الأصلية دارًا. يَصلح كل سجل لتأريخ وظيفة معيّنة عند إسنادها إلى شاهدها.', ['school','anbar']],
    ['يشير تقرير الترميم إلى شراء وزارة الثقافة المبنى سنة ١٩٧٦ وبدء معالجة الضرر. تتطلب المقارنة المعمارية فصل العناصر التي وصفها التقرير قبل الترميم عما نراه في البناء اليوم.', ['school']]
  ]),
  article('sulaymaniyya','التكية السليمانية وعلاقة المجموعة بمحيطها','ottoman','التعليم والأديان والأوقاف','تضم المجموعة منشآت متجاورة يمكن تتبع تاريخها ووظائفها على مستوى كل عنصر.',['damascus','takiyya-sulaymaniyya'],[
    ['تربط بطاقة آرك نت التكية بالسلطان سليمان الأول وتسمي سنان معماريًا رئيسًا. وتعرض مواد الرسم والتوثيق إلى جانب السجل المكاني.', ['takiyya']],
    ['يتيح المخطط قراءة صلة المسجد بالفناء والمنشآت المجاورة، وفهم توزيع الوظائف ضمن مجموعة تتجاوز مبنى العبادة وحده.', ['takiyya']],
    ['تُسجّل مرحلة كل جزء عند مقارنتها بمصادر الترميم، ويُربط المخطط بسجله بدل تعميم التاريخ الواحد على عناصر المجموعة المختلفة.', ['takiyya']]
  ]),
  article('barada-stereo','بردى في صورة مجسّمة من مجموعة ماتسون','modern','المياه والغوطة والبيئة','تتيح صورتان متجاورتان قراءة علاقة الضفتين بالعمران ومراجعة حدود تحديد المكان.',['barada','damascus'],[
    ['تحفظ مكتبة الكونغرس صورة ثنائية للمجرى ضمن مجموعة ماتسون. عنوان الفهرس ومعرّف النسخة وسيلة للعودة إلى المادة عند مطابقة نسخ متداولة منها.', ['river']],
    ['يمكن رؤية العلاقة بين الماء والضفتين المبنيتين والأشجار والجسر البعيد. ويحتاج إسناد الصورة إلى معبر مسمى إلى مقارنة مع صور مؤرخة وخرائط تظهر مواضع الجسور.', ['river','map']],
    ['تتيح خريطة ١٩٠٣ تتبع مجرى بردى في محيط أوسع. تجيب الصورة عن هيئة موضع محدود، فيما تؤدي الخريطة وظيفة بيان توزيع أسماء ومجارٍ ضمن مجالها.', ['river','map']]
  ]),
  article('aerial-damascus','ماذا تكشف لقطة دمشق الجوية؟','modern','السكان والهجرات والذاكرة','تظهر الكتلة العمرانية وبساتينها في لقطة من مجموعة ماتسون، مع حدود واضحة لما يمكن استنتاجه من صورة منفردة.',['damascus','old-city'],[
    ['تفهرس مكتبة الكونغرس الصورة ضمن مجموعة اللقطات الجوية لفلسطين وسورية وتعطيها المعرّف LC-DIG-matpc-05599. يسهّل ذلك الوصول إلى الأصل الرقمي وفحص بيانات إعادة الاستخدام.', ['aerial']],
    ['ترسم اللقطة فرقًا ظاهرًا في الكثافة بين الأبنية وقطع الأرض المزروعة في المحيط. تحتاج قراءة حدود الأحياء من الصورة إلى صور إضافية ومواضع مرجعية معروفة، وتكتفي هذه القراءة بالمشهد العام.', ['aerial']],
    ['يساعد مخطط المنطقة المنشور في وقت قريب على مقارنة أسماء المواضع. ويظل التاريخ المدوّن في فهرس الصورة منفصلًا عن تاريخ رسم الطرق ونشر الخريطة.', ['aerial','map']]
  ]),
  article('tura-water','قسمة مياه تورا في صلات الغوطة','medieval','المياه والغوطة والبيئة','يُظهر المحضر أهمية تتبع حق الماء مستقلًا عن حدود البلدة كما تظهر على خريطة اليوم.',['harasta','douma','misraba','nahr-tora','barada'],[
    ['يُحيل أرشيف دوما إلى محضر في مسألة قسمة مياه تورا. وتؤرخ طبعة المنجد الشهادة في ٦٤٧هـ والثبوت عند قاضي دمشق في ٦٤٨هـ. وترد دوما وحرستا ومسرابا في سجل الانتفاع بالمجرى.', ['water','turaDeedEdition']],
    ['يصف النص حصة مشتركة مناصفة لأهل دوما وحرستا على ثمانية أيام متتالية ويذكر وحدة العداد في تقديرها. أما تحديد مقدار الماء بوحدة حديثة أو موقع بستان يملك حصة فتحتاج إلى شاهد إضافي.', ['water','turaDeedEdition']],
    ['تُفيد مقابلة الاسم بخرائط دمشق ومحيطها في ربط الأشكال الإملائية. تُسجّل الصلة الوثائقية أولًا ويظهر موقع المجرى التاريخي بحسب قوة الشاهد وإمكان مطابقته.', ['water','map']]
  ]),
  article('conservation-followup','حفظ دمشق القديمة في تقارير التراث المعاصرة','current','الحكم والإدارة والسياسة','تميّز قرارات لجنة التراث بين تقدم الأعمال المبلّغ عنه وطلبات الفحص والإدارة المستقبلية.',['old-city','damascus'],[
    ['تناقش لجنة التراث العالمي توثيق معالم دمشق القديمة ووضع تصور لإدارتها. وتُقرأ قراراتها بوصفها وثائق دورية تعكس ما كان متاحًا من تقارير ومتابعة عند كل جلسة.', ['heritage']],
    ['يتناول أحد القرارات تقدم التوثيق الرقمي المبلّغ عنه وخطط ترميم معالم بينها القلعة وإيجاد صلات مع المحيط الريفي. تُحفظ صفة كل نشاط بوصفه مسحًا أو خطة أو متابعة.', ['heritage']],
    ['تُربط المتابعة بموقع التراث كما تعيّنه خرائط اليونسكو. وتحتاج دراسة أحياء دمشق الحديثة وأضرارها وتحولاتها إلى مصادر تتناولها بأسمائها ونطاقاتها.', ['unesco','heritage']]
  ]),
  ...expandedArticles,
  ...completionStudies,
  ...secondStudies,
  ...streetsStudies,
  ...documentaryStudies,
  ...civicStudies,
  ...wallStudies,
  ...wallPeopleStudies,
  ...stonesStudies,
  ...deedStudies,
  ...workshopStudies,
  ...riverStudies,
  ...waterRightsStudies,
  ...gardenStudies,
  ...cityWaterStudies,
  ...basinStudies,
  ...marketStudies,
  ...khanMarketStudies,
  ...agencyStudies,
  ...marketMemoryStudies,
  ...salihiyyaSchoolStudies,
  ...manuscriptStudies,
  ...endowmentStudies,
  ...bookHistoryStudies,
  ...capitalCoinStudies,
  ...provincialDirectoryStudies,
  ...provincialRuralStudies,
  ...provincialPressStudies,
  ...comparativeDirectoryStudies,
  ...capitalTransitionStudies,
  ...receptionRoomStudies,
  ...roomCollectionStudies,
  ...domesticCraftStudies,
  ...olderHouseStudies,
  ...courtyardHouseStudies,
  ...houseRecordsStudies,
  ...hejazStationStudies,
  ...westernRailStudies,
  ...transportServiceStudies,
  ...mandateMapStudies,
  ...railRecoveryStudies,
  ...censusStudies,
  ...populationMobilityStudies,
  ...neighborhoodMigrationStudies,
  ...settlementRecordStudies,
  ...hillsideViewStudies,
  ...salihiyyaQuarterStudies,
  ...outerDistrictStudies,
  ...courtNameStudies,
  ...biographicalNameStudies,
  ...register56Studies,
  ...branchStudies,
  ...buildingUseStudies,
  ...bathHistoryStudies,
  ...bathRestorationStudies,
  ...conservationStudies,
  ...millStudies,
  ...orchardStudies,
  ...millSiteStudies,
  ...ghoutaEstateStudies,
  ...aghabaniStudies,
  ...silkSupplyStudies,
  ...metalworkStudies,
  ...glassWoodStudies,
  ...craftWorkshopStudies,
  ...ashrafiyyaBookStudies,
  ...libraryInstitutionStudies,
  ...qubbaCirculationStudies,
  ...mibradCirculationStudies,
  ...rifaiyaCirculationStudies,
  ...commerceCourtStudies,
  ...municipalityCouncilStudies,
  ...civicJurisdictionStudies,
  ...judicialRecoveryStudies,
  ...damascusSulhStudies,
  ...mandateCadastreStudies,
  ...coffeeStudies,
  ...performanceStudies,
  ...foodStudies,
  ...exhibitStudies,
  ...householdFoodStudies,
  ...seasonStudies,
  ...tramEvidenceStudies,
  ...medicalSchoolStudies,
  ...tramTraceStudies,
  ...hospitalHistoryStudies,
  ...hospitalServiceStudies,
  ...familyPhotographyStudies,
  ...migrationAlbumStudies,
  ...photoAndOralStudies,
  ...photoClosingStudies,
  ...planningEdgeStudies,
  ...edgeNeighborhoodStudies,
  ...edgeCompletingStudies,
  ...householdWaqfStudies,
  ...craftFamilyStudies,
  ...vanishedLandmarkStudies,
  ...landmarkTransferStudies,
  ...waterChangeStudies,
  ...surfaceWaterStudies,
  ...outsideTradeStudies,
  ...tradeCompletionStudies,
  ...worshipSchoolStudies,
  ...worshipRestorationStudies,
  ...politicalTransitionStudies,
  ...mediaCultureStudies,
  ...streetServiceStudies,
  ...cultureCompletionStudies,
  ...civicCompletionStudies,
  ...priorityFamilyStudies,
  ...returnStudies
];

export const events = [
  ...vanishedLandmarkEvents,
  ...landmarkTransferEvents,
  ...waterChangeEvents,
  ...surfaceWaterEvents,
  ...outsideTradeEvents,
  ...tradeCompletionEvents,
  ...worshipSchoolEvents,
  ...worshipRestorationEvents,
  ...politicalTransitionEvents,
  ...mediaCultureEvents,
  ...streetServiceEvents,
  ...cultureCompletionEvents,
  ...civicCompletionEvents,
  ...priorityFamilyEvents,
  ...returnEvents,
  ...householdWaqfEvents,
  ...craftFamilyEvents,
  ...familyPhotographyEvents,
  ...migrationAlbumEvents,
  ...photoAndOralEvents,
  ...photoClosingEvents,
  ...planningEdgeEvents,
  ...edgeNeighborhoodEvents,
  ...edgeCompletingEvents,
  {year:'١٨٩٦',label:'افتتاح مشفى فيكتوريا بحسب فهرس فيبر',range:[1896,1896],refs:['weberVictoria173'],article:'victoria-zahrawi-hospital-1889-permit-and-1896-opening'},
  {year:'١٩٠٢–١٩٠٤',label:'إنشاء مستشفى القديس لويس كما يؤرخه نقش البناء',range:[1902,1904],refs:['weberSaintLouis170'],article:'saint-louis-qassaa-hospital-1902-1904-foundation-inscription'},
  {year:'٧ شباط ١٩٠٧',label:'مراسم تدشين الترام بحسب تعريف الصورة 3033',range:[1907,1907],refs:['tramCeremonyPhoto3033'],article:'damascus-tram-1907-ceremony-photo-and-route-openings'},
  {year:'١٠ نيسان ١٩٤٧',label:'وضع حجر أساس مستشفى دمشق في شارع المجتهد',range:[1947,1947],refs:['mujFoundationQabas1947'],article:'damascus-mujtahid-hospital-foundation-stone-1947'},
  {year:'٩ أيار ١٩٥٦',label:'صدور القانون ٢٥١ لإحداث مؤسسة المواساة',range:[1956,1956],refs:['mouwasatLaw2511956'],article:'mouwasat-university-hospital-law-251-1956'},
  {year:'١٩٦٢–١٩٦٧',label:'السحب التدريجي للترام حتى إلغاء خط القصاع بحسب الروايات المنشورة',range:[1962,1967],refs:['tramWithdrawalSequence','tramQassaaLastLine1967'],article:'damascus-tram-withdrawal-1962-1967-staged-closure'},
  {year:'٣ آذار ٢٠٢٦',label:'إعلان عودة قسم إسعاف المجتهد إلى الخدمة بعد التأهيل',range:[2026,2026],refs:['mujEmergencyMarch2026'],article:'mujtahid-emergency-reopened-march-2026'},
  {year:'٣ آب ٢٠٢٦',label:'إعادة افتتاح مشفى دوما الوطني بعد التأهيل',range:[2026,2026],refs:['doumaHospitalReopenAugust2026'],article:'douma-national-hospital-reopens-3-august-2026'},
  {year:'٢٣ كانون الأول ٢٠٢٦',label:'نشر حصيلة مشفى المواساة عن الزيارات والتدريب',range:[2026,2026],refs:['mouwasatDecember2026Activity'],article:'mouwasat-december-2026-visits-and-medical-training'},
  {year:'١٨٩٩',label:'تأريخ صورة المشفى الحميدي أو مشفى الغرباء في دمشق',range:[1899,1899],refs:['hamidiHospitalPhoto7384'],article:'hamidi-ghuraba-hospital-1899-photo-identification'},
  {year:'٣١ آب–٥ تشرين الأول ١٩٠٣',label:'حفل المدرسة الطبية وبدء التعليم بحسب دراسة طوبجو وكاتش',range:[1903,1903],refs:['topcuDamascusOpening1903','ghurabaBuramkehWeber'],article:'ziver-pasha-mansion-medical-school-1903-opening-and-lessons'},
  {year:'١٦ كانون الأول ١٩٠٤',label:'تأسيس الشركة العثمانية للترام والإنارة',range:[1904,1904],refs:['ottomanTramCharter1904'],article:'damascus-tram-firman-and-ottoman-company-1904'},
  {year:'١٩٠٦',label:'تخرّج أول دفعة من صيادلة المدرسة الطبية',range:[1906,1906],refs:['topcuPharmacyDiploma1906'],article:'damascus-pharmacy-first-graduates-1906-diplomas'},
  {year:'٢١ آذار ١٩١٤',label:'بدء التدريس في مبنى المدرسة الطبية الجديد عند المشفى الحميدي',range:[1914,1914],refs:['kaadanMedicalOpening','medicalSchool1914CeremonyPhoto'],article:'baramkeh-medical-school-1914-building-and-teaching-floors'},
  {year:'٢٣ كانون الثاني ١٩١٩',label:'افتتاح المدرسة الطبية العربية في ساحة الحميدي',range:[1919,1919],refs:['arabInstitute1919Kaadan'],article:'damascus-arab-medical-school-inauguration-23-january-1919'},
  {year:'شباط ١٩٣١',label:'خبر افتتاح ترام المرجة–باب توما والقصاع',range:[1931,1931],refs:['tramFebruary1931Notice'],article:'marjeh-bab-tuma-qassaa-tram-inauguration-1931'},
  {year:'٢٧ آذار ١٩٣٣',label:'صدور المرسوم ١٠٧٥ لاستثمار مقطع حرستا على خط ترام دوما',range:[1933,1933],refs:['harastaTramDecree1075'],article:'harasta-tram-acceptance-281-1233-and-decree-1075'},
  {year:'١٩٥١',label:'تأميم شركة ترام وكهرباء دمشق',range:[1951,1951],refs:['tram1951Nationalization'],article:'damascus-tram-electricity-nationalization-1951-1953'},
  {year:'رمضان ٧٢٦هـ / ١٣٢٦م',label:'وصف ابن بطوطة الإفطار في دور دمشق ومساجدها',range:[1326,1326],refs:['ibnBattutaIftar726'],article:'damascus-iftar-house-and-mosque-ibn-battuta-726'},
  {year:'١٩٣٧',label:'نشر كتاب الطباخة لابن المبرد في مجلة المشرق',range:[1937,1937],refs:['mibradTabakhaMashriq1937'],article:'ibn-mibrad-tabakha-damascus-book-and-edition'},
  {year:'١٣ أيلول ١٩٥٤',label:'افتتاح متحف التقاليد الشعبية الذي ضم مشهد المقهى',range:[1954,1954],refs:['azmMuseumDisplayArabic'],article:'azm-museum-coffeehouse-hakawati-shadow-wonder-box'},
  {year:'١ نيسان ١٩٨٨',label:'نشر شاكر مصطفى شهادته عن تقاليد رمضان الدمشقية',range:[1988,1988],refs:['shakirMustafaArabi353'],article:'damascus-musaharati-matafat-and-guild-memory'},
  {year:'١١ نيسان ٢٠٢٢',label:'توثيق جولة من جولات المسحراتي في دمشق',range:[2022,2022],refs:['sharjahMusaharati2022'],article:'damascus-musaharati-rushu-rounds-2022'},
  {year:'٧ كانون الثاني ٢٠٢٥',label:'إعلان استئناف استقبال الزوار في قصر العظم',range:[2025,2025],refs:['azmVisitorsJanuary2025'],article:'azm-museum-visitor-announcement-january-2025'},
  {year:'١٠ تموز ٢٠٢٥',label:'نشر شهادة عاطف سكر عن مصنع قمر الدين وعودته المرتقبة إلى عربين',range:[2025,2025],refs:['sukkarArbin2025'],article:'atif-sukkar-arbin-qamar-workshop-return-plan-2025'},
  {year:'٢١ أيار ٢٠٢٦',label:'تغطية بدء قطاف الوردة الدمشقية في المراح والنبك',range:[2026,2026],refs:['roseMrahHarvestMay2026'],article:'mrah-nabk-damask-rose-harvest-2026-rif-estimate'},
  {year:'١٩٣٧–١٩٣٨',label:'افتتاح مقهى الروضة بحسب تاريخَي الصحافة',range:[1937,1938],refs:['rawdaEnab2025','rawdaLeMonde2025'],article:'rawda-cafe-cinema-and-opening-dates'},
  {year:'١٩٦٤',label:'صدور طبعة كتاب الطبيخ وذيل المآكل الدمشقية',range:[1964,1964],refs:['barudiHindawi1964'],article:'baghdadi-cookbook-damascus-lexicon-edition-1964'},
  {year:'حوالي ١٩٩٠',label:'استعادة الحكواتي في النوفرة مع رشيد الحلاق',range:[1990,1990],refs:['hallaqAlBayan2008','hallaqAlBayan2012'],article:'rashid-hallaq-nawfara-revival-1990'},
  {year:'٢٠١٨',label:'إدراج خيال الظل السوري على قائمة الصون العاجل',range:[2018,2018],refs:['unescoShadow2018'],article:'syria-shadow-play-national-inventory-2017-unesco-2018'},
  {year:'٤ حزيران ٢٠٢٦',label:'عرض خيال الظل وصندوق العجايب في ثقافي الميدان',range:[2026,2026],refs:['midanShadowJune2026'],article:'midan-shadow-wonder-box-anwar-bakir-2026'},
  {year:'٤ حزيران ٢٠٢٦',label:'عرض خيال الظل وفقرة للحكواتي في ثقافي برزة',range:[2026,2026],refs:['barzehShadowJune2026'],article:'barzeh-shadow-karakoz-children-2026'},
  {year:548,calendar:'هـ',label:'إنشاء البيمارستان النوري',range:[1154,1154],refs:['hospital'],article:'nuri-hospital'},
  {year:'١٢٠٣–١٢١٦',label:'إعادة تشييد قلعة دمشق',range:[1203,1216],refs:['citadel'],article:'damascus-citadel'},
  {year:'١١١٩هـ / ١٧٠٧م',label:'تأريخ خشب القاعة الدمشقية',range:[1707,1707],refs:['room'],article:'damascus-room'},
  {year:'١٧٤٩ أو ١٧٥٠',label:'تأريخ إنشاء قصر العظم في بطاقة آرك نت',range:[1749,1750],refs:['azm'],article:'azm-palace'},
  {year:'١٩٠٣',label:'نشر مخطط دمشق ومحيطها',range:[1903,1903],refs:['map'],article:'damascus-1903'},
  {year:'١٩٢٥',label:'أضرار أصابت قصر العظم',range:[1925,1925],refs:['restoration'],article:'azm-palace'},
  {year:'١٩٥٤',label:'استخدام قصر العظم متحفًا',range:[1954,1954],refs:['restoration'],article:'azm-palace'},
  {year:'١٩٧٦',label:'اقتناء مكتب عنبر للترميم',range:[1976,1976],refs:['school'],article:'anbar-house'},
  ...completionEvents,
  ...secondEvents,
  ...streetsEvents,
  ...documentaryEvents,
  ...civicEvents,
  ...wallEvents,
  ...stonesEvents,
  ...workshopEvents,
  ...riverEvents,
  ...waterRightsEvents,
  ...cityWaterEvents,
  ...basinEvents,
  ...marketEvents,
  ...agencyEvents,
  ...marketMemoryEvents,
  ...salihiyyaSchoolEvents,
  ...manuscriptEvents,
  ...endowmentEvents,
  ...bookHistoryEvents,
  ...capitalCoinEvents,
  ...provincialDirectoryEvents,
  ...provincialPressEvents,
  ...comparativeDirectoryEvents,
  ...capitalTransitionEvents,
  ...receptionRoomEvents,
  ...roomCollectionEvents,
  ...domesticCraftEvents,
  ...olderHouseEvents,
  ...courtyardHouseEvents,
  ...houseRecordsEvents,
  ...hejazStationEvents,
  ...westernRailEvents,
  ...transportServiceEvents,
  ...mandateMapEvents,
  ...railRecoveryEvents,
  ...censusEvents,
  ...populationMobilityEvents,
  ...neighborhoodMigrationEvents,
  ...settlementRecordEvents,
  ...hillsideViewEvents,
  ...salihiyyaQuarterEvents,
  ...outerDistrictEvents,
  ...nameEvidenceEvents,
  ...register56Events,
  ...buildingUseEvents,
  ...bathHistoryEvents,
  ...bathRestorationEvents,
  ...conservationEvents,
  {year:'٩٧٧هـ / ١٥٦٩م',label:'قيد مقاطعتي طواحين دمشق والصالحية في دفتر طابو ٤٧٤',range:[1569,1569],refs:['mills1569Damascus','mills1569Salihiyya'],article:'damascus-tax-mills-1569-one-hundred-and-fifteen'},
  {year:'٩٩١هـ / ١٥٨٣م',label:'بدء إجارة بستان صدقة قرب الأحد عشرية',range:[1583,1583],refs:['orchardsSadaqaLease'],article:'sadaqa-orchard-aqraba-lease-991'},
  {year:'١٩٣٣م',label:'نشر وصف ريشار تومَن لبساتين وكروم طريق عدرا',range:[1933,1933],refs:['ghoutaAdraThoumin'],article:'ghouta-douma-misraba-vineyards-road-adra-1933'},
  {year:'١٩٣٩م',label:'إيداع دراسة أنماط الزراعة في الغوطة بالجامعة الأميركية في بيروت',range:[1939,1939],refs:['ghoutaDalati1939'],article:'ghouta-mixed-orchard-and-ground-crops-1939'},
  {year:'٣٠ تشرين الأول ٢٠١٠',label:'نشر خبر اكتشاف طاحونة دير العصافير',range:[2010,2010],refs:['dayrAsafirMillSana'],article:'dayr-asafir-haroush-mill-discovery-2010'},
  {year:'٢٧ تشرين الثاني ٢٠٢٥',label:'افتتاح محطة زبدين ضمن مشروع تحسين مياه الري',range:[2025,2025],refs:['ghoutaZabdinPlant2025'],article:'zabdin-wastewater-irrigation-network-2025-2026'},
  {year:'١٢ تشرين الثاني ٢٠٢٦',label:'إعلان إنجاز مشروع الغوطة الشرقية وذكر تأهيل مشتل خرابو',range:[2026,2026],refs:['ghoutaNurseryCompletion2026'],article:'kharabo-nursery-fruit-tree-recovery-ghouta-2026'},
  {year:'٦٣٩هـ / ١٢٤١–١٢٤٢م',label:'تأريخ آلة محمد بن ختلخ الموصلي في المتحف البريطاني',range:[1241,1242],refs:['metalKhutlukhBritishMuseum'],article:'khutlukh-dated-instrument-attribution'},
  {year:'٦٥٧هـ / ١٢٥٨–١٢٥٩م',label:'توقيع النقّاش بدمشق على إبريق الناصر يوسف',range:[1258,1259],refs:['metalNasirEwerLouvre'],article:'nasir-yusuf-ewer-louvre-maker-record-and-signature'},
  {year:'١٧ نيسان ١٩٢٨',label:'مشاهدة فريا ستارك لتلميع النحاس في دمشق',range:[1928,1928],refs:['metalDamascusTinStark'],article:'damascus-tinsmith-polishing-stark-1928'},
  {year:'٢٧ حزيران ٢٠٢٦',label:'نشر تقرير محاضرة أحمد برهوم عن أغباني دوما وأسواقه',range:[2026,2026],refs:['aghabaniBarhoum2026'],article:'aghabani-douma-hamidiyya-and-harir-deliveries'},
  {year:'٦٩٧هـ',label:'تأريخ شمعدان علي بن كسيرات المصنوع في دمشق من أجل جامع ابن طولون',range:[1297,1298],refs:['craftKasiratCandlestick','craftKasiratLajinCommission'],article:'damascus-kasirat-lajin-candlestick-cairo-128'},
  {year:'١٩٢٧م',label:'ظهور صنّاع الأنوال الدمشقيين في جرد مهن لويس ماسينيون',range:[1927,1927],refs:['craftLoomMakers1927'],article:'damascus-loom-makers-and-spinners-massignon-1927'},
  {year:'١٩٣٨م',label:'توثيق نقل جرار زجاجية إلى السوق في يوميات جون وايتنغ المصورة',range:[1938,1938],refs:['glassCraftsDamascus','glassMatsonJars'],article:'damascus-glass-jars-to-market-matson-1938'},
  {year:'٢٠ تشرين الأول ٢٠٢٦',label:'بداية المدة المعلنة لمشروع صون مهارات نفخ الزجاج في دمشق',range:[2026,2026],refs:['glassProjectUnesco'],article:'damascus-glass-unesco-training-project-02475'},
  {year:'١٢ كانون الأول ٢٠٢٦',label:'نشر شهادة أحمد الحلّاق عن معامل الزجاج في الشاغور',range:[2026,2026],refs:['glassHallaqShaghur2026'],article:'shaghur-glass-factories-hallaq-memory-2026'},
  {year:'٦٩٩هـ',label:'بيع كتب بالمزاد قبالة تربة الأشرف في الكلّاسة',range:[1299,1300],refs:['ashBooksKallasaTrading'],article:'kallasa-ashrafiyya-book-auction-699'},
  {year:'حزيران ١٩١٧',label:'عمل فريق حصر الكتب للمكتبة المقترحة في دمشق',range:[1917,1917],refs:['eilatLibraryMandate'],article:'oriental-library-damascus-june-1917-selection-mandate'},
  {year:'١٧ كانون الأول ٢٠٢٦',label:'عرض مخطوط ألف باء في المكتبة الوطنية السورية',range:[2026,2026],refs:['nationalArabicManuscriptExhibit2026'],article:'damascus-alf-baa-al-balawi-manuscript-exhibit-2026'},
  {year:'٦٢١هـ / ١٢٢٤م',label:'تأريخ وثيقة الخلع التي استعملت غلافًا للجزء 3822/1',range:[1224,1224],refs:['qubbaDivorceBooklet'],article:'divorce-parchment-621-diya-booklet-3822'},
  {year:'نحو ٨٩٧هـ / ١٤٩٢م',label:'التأريخ المرجّح لكتابة فهرس ابن المبرد 3190',range:[1492,1492],refs:['mibradAutograph3190'],article:'ibn-mibrad-ms-3190-autograph-ink-foliation'},
  {year:'١١٤٥هـ / ١٧٣٢–١٧٣٣م',label:'إضافة الفلاقنسي قائمة المحتويات إلى Vollers 458',range:[1732,1733],refs:['rifaiyaFalaqinsi458'],article:'rifaiya-vollers-458-falaqinsi-commission-and-index'},
  {year:'١٢٨٥هـ / ١٨٦٨–١٨٦٩م',label:'ظهور مجلس بلدية دمشق في أول سالنامة للولاية',range:[1868,1869],refs:['weberMunicipalFoundation'],article:'damascus-municipal-council-first-salname-1285'},
  {year:'٧ تموز ١٨٧٨',label:'المطالبة باستعمال مقبرة الميدان في جنازة مخائيل الصباغ',range:[1878,1878],refs:['grallertSabbaghCemetery1878'],article:'damascus-midan-sabbagh-cemetery-jurisdiction-1878'},
  {year:'٢٤ كانون الأول ١٨٩٦',label:'نشر صورة دار بلدية دمشق في ثروت فنون',range:[1896,1896],refs:['servetMunicipalPhoto1896'],article:'damascus-marjeh-city-hall-1896-servet-picture'},
  {year:'٦ أيار ١٩٢٣',label:'توقيع اتفاق المسح مع دولة دمشق بحسب صندوق دورافور',range:[1923,1923],refs:['duraDamascusCadastreConvention'],article:'damascus-cadastre-convention-may-1923-1929-addendum'},
  {year:'١٩ صفر ١١٤٨هـ',label:'قيد صلح حسن ومحمد بشه في أراضي حرستا القنطرة',range:[1735,1735],refs:['marinoHarastaQantaraSulh'],article:'harasta-qantara-74-42-83-beshe-brothers-sulh'},
  {year:'٣١ كانون الأول ١٩٤٢',label:'جرد قوائم القرى والمخططات والصور الجوية للسجل العقاري',range:[1942,1942],refs:['duraCadastreInventory448451'],article:'syrian-cadastre-inventories-448-451-villages-plans-and-aerial-photos'},
  {year:'٧ تشرين الأول ٢٠٢٥',label:'إعادة افتتاح المجمع القضائي في دوما',range:[2025,2025],refs:['doumaCourtOpeningOctober2025'],article:'douma-court-2025-works-opening-and-appeal-plan'},
  {year:'٩ تموز ٢٠٢٦',label:'توسيع خدمة القيد العقاري الإلكتروني لتشمل ريف دمشق',range:[2026,2026],refs:['rifElectronicExtractJuly2026'],article:'damascus-rif-electronic-land-extract-july-2026'},
  {year:'٢٨ أيلول ٢٠٢٦',label:'افتتاح المجمع القضائي في عدرا البلد بعد التأهيل',range:[2026,2026],refs:['adraCourtOpeningSeptember2026'],article:'adra-al-balad-court-services-transfer-2026'}
].sort((a,b)=>a.range[0]-b.range[0]);
