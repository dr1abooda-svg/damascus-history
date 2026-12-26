(() => {
  'use strict';
  const root = document.body.dataset.root;
  const localKey = 'damascus-saved-v1';
  const params = new URLSearchParams(location.search);
  const numbers = value => value.replace(/[٠-٩۰-۹]/g, c => String(c.charCodeAt(0) - (c.charCodeAt(0) < 1776 ? 1632 : 1776)));
  const normalize = text => numbers(text.toLowerCase().normalize('NFKD'))
    .replace(/[\u0640\p{M}]/gu,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').trim();
  const el = (tag,text) => {
    const e = document.createElement(tag);
    if (text) e.textContent = text;
    return e;
  };
  function saved() {
    try {
      const list = JSON.parse(localStorage.getItem(localKey) ?? '[]');
      return Array.isArray(list) ? list.filter(item => typeof item?.title==='string' && /^(studies|families)\/[a-z0-9-]+\.html$/.test(item.path)) : [];
    } catch { return []; }
  }
  function storeSaved(next){ localStorage.setItem(localKey,JSON.stringify(next)); }
  async function copy(value) {
    if (!navigator.clipboard) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(value);
  }
  const message=document.querySelector('[data-message]');
  const saveButton=document.querySelector('[data-save]');
  if(saveButton) {
    const path=document.body.dataset.page;
    const update=()=>{
      const active=saved().some(record=>record.path===path);
      saveButton.textContent=active?'أزل من المحفوظات':'احفظ هذه الصفحة';
      saveButton.setAttribute('aria-pressed',String(active));
    };
    update();
    saveButton.addEventListener('click',()=>{
      const list=saved();
      try {
        const next=list.some(item=>item.path===path)
          ? list.filter(item=>item.path!==path)
          : list.concat({path,title:saveButton.dataset.save});
        storeSaved(next);
        update();
        message.textContent='حُدّثت المحفوظات.';
      } catch { message.textContent='تعذّر الحفظ في هذا المتصفح.'; }
    });
  }
  const citation=document.querySelector('[data-cite]');
  if(citation) citation.addEventListener('click',async()=>{
    const value='أرشيف مدينة دمشق، «'+citation.dataset.cite+'». '+document.querySelector('[rel=canonical]').href;
    try { await copy(value); message.textContent='نُسخ الاستشهاد.'; }
    catch { message.textContent=value; }
  });
  const savedList=document.getElementById('saved-pages');
  if(savedList) {
    const refresh=()=>{
      const list=saved();
      savedList.replaceChildren();
      document.getElementById('saved-status').textContent=list.length?'':'لم تحفظ أي صفحة بعد.';
      for(const item of list){
        const row=el('li'),a=el('a',item.title),b=el('button','إزالة');
        a.href=root+item.path;b.className='action';b.type='button';
        b.addEventListener('click',()=>{ try{storeSaved(list.filter(r=>r.path!==item.path));refresh();}catch{document.getElementById('saved-status').textContent='تعذّرت إزالة الصفحة.';} });
        row.append(a,document.createTextNode(' '),b);savedList.append(row);
      }
    };
    refresh();
  }
  const types={study:'دراسة',family:'عائلة',source:'مصدر',place:'موضع'};
  const search=document.getElementById('search-form');
  if(search) {
    let timer;
    let loadIndex;
    const input=search.elements.q;
    const type=search.elements.type;
    const hits=document.getElementById('hits');
    const status=document.getElementById('search-status');
    input.value=params.get('q')??'';
    if(Object.hasOwn(types,params.get('type'))) type.value=params.get('type');
    let request=0;
    async function show(){
      const serial=++request;
      const q=normalize(input.value);
      const filter=type.value;
      hits.replaceChildren();
      if(!q&&!filter){status.textContent='أدخل كلمة للبحث أو اختر نوع المادة.';return;}
      status.textContent='جارٍ البحث…';
      try {
        loadIndex??=fetch(root+'assets/search-index.json').then(res=>{
          if(!res.ok) throw new Error('Search unavailable');
          return res.json();
        }).catch(err=>{loadIndex=null;throw err;});
        const data=await loadIndex;
        if(serial!==request) return;
        const words=q.split(/\s+/).filter(Boolean);
        const ranked=data.filter(item=>!filter||item.type===filter).map(item=>{
          const title=normalize(item.title);
          const corpus=normalize([item.title,item.summary,item.terms].join(' '));
          if(!words.every(word=>corpus.includes(word)))return null;
          const score=q && title===q?100:q && title.includes(q)?70:words.filter(word=>title.includes(word)).length*8;
          return {item,score};
        }).filter(Boolean).sort((a,b)=>b.score-a.score);
        status.textContent=ranked.length?'النتائج '+new Intl.NumberFormat('ar-SY').format(ranked.length):'لم تظهر نتائج. جرّب صيغة أخرى للاسم أو غيّر نوع المادة.';
        for(const {item} of ranked){
          const result=el('article');result.className='listing';
          const caption=el('span',types[item.type]);caption.className='kicker';
          const h=el('h3'),a=el('a',item.title);a.href=root+item.path;h.append(a);
          result.append(caption,h,el('p',item.summary));hits.append(result);
        }
      } catch {
        if(serial===request) status.textContent='تعذّر تحميل فهرس البحث. يمكنك تصفّح الموسوعة أو دليل العائلات.';
      }
    }
    input.addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(show,150)});
    type.addEventListener('change',show);
    search.addEventListener('submit',e=>{e.preventDefault();show()});
    show();
  }
  const localDistances=document.getElementById('qada-distances');
  if(localDistances && location.hash==='#qada-distances')localDistances.open=true;
  const distanceFilter=document.getElementById('vilayet-distance-filter');
  if(distanceFilter){
    const guide=document.getElementById('vilayet-distances');
    if(location.hash==='#vilayet-distances')guide.open=true;
    distanceFilter.hidden=false;
    const rows=guide.querySelectorAll('[data-district]');
    distanceFilter.elements.district.addEventListener('change',event=>{
      const district=event.target.value;
      for(const row of rows)row.hidden=Boolean(district && row.dataset.district!==district);
    });
  }
  const filter=document.querySelector('[data-filter]');
  if(filter) {
    const riverInfo=document.getElementById('barada-network');
    if(riverInfo && (params.get('layer')==='water'||location.hash==='#barada-network'))riverInfo.open=true;
    const marketInfo=document.getElementById('market-walkways');
    if(marketInfo && (params.get('layer')==='trade'||location.hash==='#market-walkways'))marketInfo.open=true;
    const railInfo=document.getElementById('railway-stations');
    if(railInfo && (params.get('layer')==='transport'||location.hash==='#railway-stations'))railInfo.open=true;
    const homeInfo=document.getElementById('damascene-homes');
    if(homeInfo && (params.get('layer')==='homes'||location.hash==='#damascene-homes'))homeInfo.open=true;
    const hillsideInfo=document.getElementById('salihiyya-hillside');
    if(hillsideInfo && (params.get('layer')==='hillside'||location.hash==='#salihiyya-hillside'))hillsideInfo.open=true;
    const outsideWallsInfo=document.getElementById('outside-walls-places');
    if(outsideWallsInfo && location.hash==='#outside-walls-places')outsideWallsInfo.open=true;
    const courtInfo=document.getElementById('court-register-places');
    if(courtInfo && (params.get('layer')==='courts'||location.hash==='#court-register-places'))courtInfo.open=true;
    const municipalInfo=document.getElementById('municipal-justice-places');
    if(municipalInfo && (params.get('layer')==='municipal-justice'||location.hash==='#municipal-justice-places'))municipalInfo.open=true;
    const foodPerformanceInfo=document.getElementById('food-performance-places');
    if(foodPerformanceInfo && (params.get('layer')==='food-performance'||location.hash==='#food-performance-places'))foodPerformanceInfo.open=true;
    const tramMedicalInfo=document.getElementById('tram-medicine-places');
    if(tramMedicalInfo && (params.get('layer')==='tram-medicine'||location.hash==='#tram-medicine-places'))tramMedicalInfo.open=true;
    const photoEvidenceInfo=document.getElementById('family-photo-places');
    if(photoEvidenceInfo && (params.get('layer')==='family-photography'||location.hash==='#family-photo-places'))photoEvidenceInfo.open=true;
    const waterChangeInfo=document.getElementById('water-change-places');
    if(waterChangeInfo && (params.get('layer')==='water-change'||location.hash==='#water-change-places'))waterChangeInfo.open=true;
    const vanishedLandmarkInfo=document.getElementById('changed-landmark-places');
    if(vanishedLandmarkInfo && (params.get('layer')==='changed-landmarks'||location.hash==='#changed-landmark-places'))vanishedLandmarkInfo.open=true;
    const householdWaqfInfo=document.getElementById('household-waqf-places');
    if(householdWaqfInfo && (params.get('layer')==='household-waqf'||location.hash==='#household-waqf-places'))householdWaqfInfo.open=true;
    const settlementInfo=document.getElementById('urban-settlement-growth');
    if(settlementInfo && (params.get('layer')==='urban-growth'||location.hash==='#urban-settlement-growth'))settlementInfo.open=true;
    const buildingInfo=document.getElementById('building-history-places');
    if(buildingInfo && (params.get('layer')==='building-history'||location.hash==='#building-history-places'))buildingInfo.open=true;
    const waterEstateInfo=document.querySelector('#mills-gardens-places');
    if(waterEstateInfo && (params.get('layer')==='mills-gardens'||location.hash==='#mills-gardens-places'))waterEstateInfo.open=true;
    const libraryHistoryInfo=document.querySelector('#library-history-places');
    if(libraryHistoryInfo && (params.get('layer')==='library-history'||location.hash==='#library-history-places'))libraryHistoryInfo.open=true;
    const craftSupplyInfo=document.querySelector('#craft-supply-places');
    if(craftSupplyInfo && (params.get('layer')==='craft-supply'||location.hash==='#craft-supply-places'))craftSupplyInfo.open=true;
    const populationInfo=document.getElementById('population-places');
    if(populationInfo && (params.get('layer')==='population'||location.hash==='#population-places'))populationInfo.open=true;
    const schoolInfo=document.getElementById('salihiyya-schools');
    if(schoolInfo && (params.get('layer')==='learning'||location.hash==='#salihiyya-schools'))schoolInfo.open=true;
    const endowmentInfo=document.getElementById('school-endowments');
    if(endowmentInfo && location.hash==='#school-endowments')endowmentInfo.open=true;
    const fields=[...filter.elements].filter(c=>c.name);
    const grid=document.querySelector('[data-results]');
    const status=document.querySelector('[data-filter-status]');
    const pins=[...document.querySelectorAll('.pin')];
    const value=()=>Object.fromEntries(fields.map(c=>[c.name,c.value.trim()]));
    function apply(){
      const v=value();
      const validYear=year=>/^-?[0-9]{1,4}$/.test(numbers(year)) && Number(numbers(year))!==0;
      const start=v.from?Number(numbers(v.from)):-Infinity;
      const end=v.to?Number(numbers(v.to)):Infinity;
      const invalid=filter.dataset.filter==='timeline' && ((v.from&&!validYear(v.from))||(v.to&&!validYear(v.to))||start>end);
      let count=0;
      for(const node of grid.children){
        const d=node.dataset;
        let match;
        switch(filter.dataset.filter){
          case 'articles':match=(!v.era||v.era===d.era)&&(!v.axis||v.axis===d.axis);break;
          case 'families':match=!v.name||normalize(d.name).includes(normalize(v.name));break;
          case 'atlas':{
            const studies=[...node.querySelectorAll('[data-study-era]')];
            for(const study of studies){
              study.hidden=(v.era&&study.dataset.studyEra!==v.era)||
                (v.layer&&!study.dataset.studyLayers.split(' ').includes(v.layer));
            }
            match=(!v.place||v.place===d.itemPlace)&&((!v.era&&!v.layer)||studies.some(study=>!study.hidden));
            if (match) for(const a of node.querySelectorAll('a[href*="?atlas="]')){
              const u=new URL(a.href);
              for(const field of ['era','layer']) {
                if(v[field])u.searchParams.set(field,v[field]);else u.searchParams.delete(field);
              }
              a.href=u;
            }
            break;
          }
          case 'timeline':match=!invalid&&Number(d.start)<=end&&Number(d.end)>=start;break;
        }
        node.hidden=!match;
        if(match) count++;
      }
      for(const pin of pins) {
        pin.setAttribute('aria-pressed',String(v.place===pin.dataset.place));
        const loc=document.getElementById('place-'+pin.dataset.place);
        pin.hidden=Boolean((v.era||v.layer)&&loc?.hidden&&v.place!==pin.dataset.place);
      }
      status.textContent=invalid?'أدخل سنوات صحيحة، مع بداية تسبق النهاية.':count===0?'لا توجد مواد مفهرسة بهذه المرشّحات.':'المواد المعروضة '+new Intl.NumberFormat('ar-SY').format(count);
    }
    function sync(){
      const url=new URL(location.href);
      for(const c of fields) {
        if (!['place','era','axis','layer','from','to'].includes(c.name)) continue;
        if(c.value) url.searchParams.set(c.name,c.value);
        else url.searchParams.delete(c.name);
      }
      if (filter.dataset.filter==='atlas') url.hash='';
      history.replaceState(null,'',url);
      apply();
    }
    for(const c of fields){
      if(params.has(c.name)&&c.name!=='name'){
        const val=params.get(c.name);
        if(c.tagName!=='SELECT'||[...c.options].some(o=>o.value===val)) c.value=val;
      }
      c.addEventListener(c.tagName==='SELECT'?'change':'input',sync);
    }
    for(const pin of pins) pin.addEventListener('click',()=>{
      const sel=filter.elements.place;
      sel.value=sel.value===pin.dataset.place?'':pin.dataset.place;sync();
    });
    filter.addEventListener('reset',()=>setTimeout(sync,0));
    filter.addEventListener('submit',e=>{e.preventDefault();sync()});
    apply();
  }
  const hillsideComparison=document.querySelector('[data-hillside-comparison]');
  if(hillsideComparison){
    const controls=hillsideComparison.querySelector('[data-hillside-controls]');
    const slider=controls.querySelector('input');
    const value=controls.querySelector('output');
    const view=hillsideComparison.querySelector('[data-hillside-view]');
    const percent=new Intl.NumberFormat('ar-SY',{style:'percent'});
    function showHillsidePlate(){
      view.style.setProperty('--plate-extent',slider.value+'%');
      value.value=percent.format(Number(slider.value)/100);
      slider.setAttribute('aria-valuetext',value.value);
    }
    slider.addEventListener('input',showHillsidePlate);
    showHillsidePlate();
    view.dataset.photoReady='';
    controls.hidden=false;
  }
  const populationIndex=document.querySelector('[data-population-index]');
  if(populationIndex){
    const controls=populationIndex.querySelector('[data-population-controls]');
    const seriesControl=controls.querySelector('select');
    const series=populationIndex.querySelectorAll('[data-population-series]');
    seriesControl.value='';
    seriesControl.addEventListener('change',()=>{
      for(const section of series){
        section.hidden=seriesControl.value!=='' && section.dataset.populationSeries!==seriesControl.value;
      }
    });
    controls.hidden=false;
  }
  for(const evidence of document.querySelectorAll('[data-name-evidence],[data-building-phases],[data-water-estates]')){
    const controls=evidence.querySelector('[data-name-evidence-controls]');
    const select=controls.querySelector('select');
    const stage=controls.querySelector('[name="building-stage"]');
    const confidence=controls.querySelector('[name="evidence-confidence"]');
    const evidenceSearch=controls.querySelector('[data-evidence-search]');
    const status=controls.querySelector('[data-name-evidence-count]');
    const rows=evidence.querySelectorAll('[data-name-evidence-kind]');
    const count=new Intl.NumberFormat('ar-SY');
    function applyNameEvidence(){
      const query=normalize(evidenceSearch?.value ?? '');
      let visible=0;
      for(const row of rows){
        row.hidden=Boolean((select.value && row.dataset.nameEvidenceKind!==select.value) ||
          (stage?.value && row.dataset.buildingStage!==stage.value) ||
          (confidence?.value && row.dataset.evidenceConfidence!==confidence.value) ||
          (query && !normalize(row.textContent).includes(query)));
        if(!row.hidden)visible++;
      }
      status.textContent='الشواهد المعروضة '+count.format(visible);
    }
    select.addEventListener('change',applyNameEvidence);
    stage?.addEventListener('change',applyNameEvidence);
    confidence?.addEventListener('change',applyNameEvidence);
    evidenceSearch?.addEventListener('input',applyNameEvidence);
    controls.hidden=false;
    applyNameEvidence();
  }
  const surfaceAtlas=document.querySelector('[data-surface-water]');
  if(surfaceAtlas){
    const controls=surfaceAtlas.querySelector('[data-surface-controls]');
    const layerSelect=controls.querySelector('[name="surface-layer"]');
    const windowSelect=controls.querySelector('[name="surface-window"]');
    const layers=surfaceAtlas.querySelectorAll('[data-surface-layer]');
    const windows=surfaceAtlas.querySelectorAll('[data-surface-window]');
    const boxes=surfaceAtlas.querySelectorAll('[data-surface-box]');
    function updateSurfaceAtlas(){
      for(const layer of layers)layer.hidden=layer.dataset.surfaceLayer!==layerSelect.value;
      for(const window of windows)window.hidden=window.dataset.surfaceWindow!==windowSelect.value;
      for(const box of boxes)box.classList.toggle('is-current',box.dataset.surfaceBox===windowSelect.value);
    }
    layerSelect.addEventListener('change',updateSurfaceAtlas);
    windowSelect.addEventListener('change',updateSurfaceAtlas);
    updateSurfaceAtlas();
    controls.hidden=false;
  }
  const courtCases=document.querySelector('[data-court-case-index]');
  if(courtCases){
    const form=courtCases.querySelector('form');
    const input=form.elements.namedItem('case');
    const status=courtCases.querySelector('[data-case-status]');
    const rows=courtCases.querySelectorAll('[data-case-number]');
    const count=new Intl.NumberFormat('ar-SY');
    function applyCourtCaseFilter(){
      const query=numbers(input.value.trim());
      let visible=0;
      for(const row of rows){
        row.hidden=Boolean(query && !row.dataset.caseNumber.startsWith(query));
        if(!row.hidden)visible++;
      }
      status.textContent=visible ? 'القضايا المعروضة '+count.format(visible) : 'لم يظهر رقم مطابق في هذه العينة.';
    }
    input.addEventListener('input',applyCourtCaseFilter);
    form.addEventListener('reset',()=>requestAnimationFrame(applyCourtCaseFilter));
    form.addEventListener('submit',event=>{
      event.preventDefault();
      applyCourtCaseFilter();
    });
    form.hidden=false;
    status.hidden=false;
    applyCourtCaseFilter();
  }
  for(const sheet of document.querySelectorAll('[data-sheet]')){
    const frame=sheet.querySelector('.historic-sheet-frame');
    const paper=sheet.querySelector('[data-sheet-paper]');
    const buttons=[...sheet.querySelectorAll('[data-sheet-step]')];
    const status=sheet.querySelector('[data-sheet-level]');
    const levels=[100,150,225,340];
    let level=0;
    function renderLevel(){
      paper.style.width=levels[level]+'%';
      status.value=new Intl.NumberFormat('ar-SY',{style:'percent'}).format(levels[level]/100);
      for(const button of buttons){
        button.disabled=!levels[level+Number(button.dataset.sheetStep)];
      }
    }
    for(const button of buttons){
      button.addEventListener('click',()=>{
        const next=level+Number(button.dataset.sheetStep);
        if(!levels[next]) return;
        const x=(frame.scrollLeft+frame.clientWidth/2)/paper.offsetWidth;
        const y=(frame.scrollTop+frame.clientHeight/2)/paper.offsetHeight;
        level=next;
        renderLevel();
        frame.scrollLeft=x*paper.offsetWidth-frame.clientWidth/2;
        frame.scrollTop=y*paper.offsetHeight-frame.clientHeight/2;
        if(button.disabled) buttons.find(control=>!control.disabled).focus({preventScroll:true});
      });
    }
    renderLevel();
    sheet.querySelector('[data-sheet-controls]').hidden=false;
  }
  const atlasContext=params.get('atlas');
  if(atlasContext&&/^[a-z0-9-]+$/.test(atlasContext)&&document.body.dataset.page.startsWith('studies/')){
    const a=el('a','العودة إلى الموضع في الأطلس');
    const back=new URLSearchParams({place:atlasContext});
    for(const field of ['era','layer']){
      const v=params.get(field);
      if(v&&/^[a-z]+(?:-[a-z]+)*$/.test(v)) back.set(field,v);
    }
    a.href=root+'atlas.html?'+back+'#place-'+atlasContext;
    document.querySelector('.actions')?.append(a);
  }
  const correction=document.getElementById('correction');
  if(correction) correction.addEventListener('submit',async e=>{
    e.preventDefault();
    const area=document.getElementById('correction-draft');
    const value='تصحيح لمادة في أرشيف مدينة دمشق\n'+correction.elements.link.value+'\n\n'+correction.elements.details.value;
    area.value=value;area.hidden=false;
    try{await copy(value);message.textContent='نُسخت المسودة. يمكنك مراجعتها أدناه.';}
    catch{area.focus();area.select();message.textContent='المسودة جاهزة للنسخ.';}
  });
})();
