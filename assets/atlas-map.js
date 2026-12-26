(() => {
  'use strict';
  const viewport = document.querySelector('[data-modern-atlas]');
  if (!viewport) return;
  const canvas = viewport.querySelector('canvas');
  const preview = viewport.querySelector('img');
  const controls = document.querySelector('[data-map-actions]');
  const description = document.querySelector('[data-map-scale]');
  const focusButtons = [...controls.querySelectorAll('[data-focus-layer]')];
  const focusLegends = [...document.querySelectorAll('[data-legend-layer]')];
  const layer = document.querySelector('select[name="layer"]');
  const place = layer.form.elements.place;
  const pins = [...viewport.querySelectorAll('button[data-lon][data-lat]')];
  const gatePins = pins.filter(pin=>pin.hasAttribute('data-gate'));
  const pinPoint = pin=>[Number(pin.dataset.lon),Number(pin.dataset.lat)];
  const baradaWays = new Set(canvas.dataset.baradaWays.split(',').map(Number));
  const marketPaths = JSON.parse(canvas.dataset.marketWalkways).map(([,points])=>points);
  const marketPoints = marketPaths.flatMap(path=>{
    const points=[];
    for(let i=0;i<path.length;i+=2)points.push([path[i],path[i+1]]);
    return points;
  });
  const clusterPoints = {
    water:pins.filter(pin=>pin.dataset.detailLayer==='water').map(pinPoint),
    trade:marketPoints,
    learning:pins.filter(pin=>pin.dataset.detailLayer==='learning').map(pinPoint),
    homes:pins.filter(pin=>pin.dataset.detailLayer==='homes').map(pinPoint),
    transport:pins.filter(pin=>pin.dataset.detailLayer==='transport').map(pinPoint),
    'tram-medicine':pins.filter(pin=>pin.dataset.detailLayer==='tram-medicine').map(pinPoint),
    'food-performance':pins.filter(pin=>pin.dataset.detailLayer==='food-performance').map(pinPoint),
    'building-history':pins.filter(pin=>pin.dataset.detailLayer==='building-history').map(pinPoint)
  };
  const maxZoom = 24;
  const detailZoom = 8;
  const detailZoomFor = group=>['transport','tram-medicine'].includes(group)?2:detailZoom;
  const memory = 'damascus-map-camera-v1';
  const coordScale = Math.cos(33.55 * Math.PI / 180);
  const root = document.body.dataset.root;
  let view;
  let frame;
  let bounds;
  let lines;
  let ctx;
  let camera;
  let drag;
  let ready = false;

  const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
  function middle() {
    const [west,south,east,north] = bounds;
    return {lon:(west+east)/2,lat:(south+north)/2,zoom:1};
  }
  function readCamera() {
    try {
      const item = JSON.parse(sessionStorage.getItem(memory));
      if(item && [item.lon,item.lat,item.zoom].every(Number.isFinite)) {
        const [west,south,east,north] = bounds;
        return {lon:clamp(item.lon,west,east),lat:clamp(item.lat,south,north),zoom:clamp(item.zoom,1,maxZoom)};
      }
    } catch {}
    return middle();
  }
  function keep() {
    try { sessionStorage.setItem(memory,JSON.stringify(camera)); } catch {}
  }
  function saveAndDraw() {
    keep();
    requestDraw();
  }
  function requestDraw() {
    if(!ready)return;
    if(!frame) frame=requestAnimationFrame(()=>{
      frame=0;
      draw();
    });
  }
  function scaleText(){
    const format = new Intl.NumberFormat('ar-SY',{maximumFractionDigits:1});
    description.textContent='التكبير '+format.format(camera.zoom)+'×';
    controls.querySelector('[data-zoom="down"]').disabled=camera.zoom<=1;
    controls.querySelector('[data-zoom="up"]').disabled=camera.zoom>=maxZoom;
  }
  function baseScale(width,height) {
    const [west,south,east,north]=bounds;
    return Math.min(width/((east-west)*coordScale),height/(north-south));
  }
  function zoomToPoints(points,minimumZoom=detailZoom) {
    const {width,height}=viewport.getBoundingClientRect();
    const lons=points.map(([lon])=>lon);
    const lats=points.map(([,lat])=>lat);
    const west=Math.min(...lons),east=Math.max(...lons);
    const south=Math.min(...lats),north=Math.max(...lats);
    const scale=Math.min((width-76)/((east-west)*coordScale),(height-64)/(north-south));
    return {lon:(east+west)/2,lat:(north+south)/2,zoom:clamp(scale/baseScale(width,height),minimumZoom,maxZoom)};
  }
  function zoomToPins(group) {
    return zoomToPoints(group.map(pinPoint));
  }
  function centerOnSite(pin) {
    const {width,height}=viewport.getBoundingClientRect();
    const scale=baseScale(width,height)*camera.zoom;
    const lon=Number(pin.dataset.lon),lat=Number(pin.dataset.lat);
    const group=pin.dataset.detailLayer;
    const minimumZoom=detailZoomFor(group);
    if(camera.zoom>=minimumZoom&&
      Math.abs(lon-camera.lon)*coordScale*scale<=width/2-15&&
      Math.abs(lat-camera.lat)*scale<=height/2-15)return;
    const detail=zoomToPoints(clusterPoints[group],minimumZoom);
    camera={lon,lat,zoom:Math.max(camera.zoom,detail.zoom)};
  }
  function draw() {
    const {width,height}=viewport.getBoundingClientRect();
    if(!width || !height) return;
    const density=Math.min(window.devicePixelRatio||1,2);
    if(canvas.width!==Math.ceil(width*density)||canvas.height!==Math.ceil(height*density)){
      canvas.width=Math.ceil(width*density);
      canvas.height=Math.ceil(height*density);
    }
    const [w,s,e,n]=bounds;
    const scale=baseScale(width,height)*camera.zoom;
    view={scale,width,height};
    const x=lon=>(lon-camera.lon)*coordScale*scale+width/2;
    const y=lat=>(camera.lat-lat)*scale+height/2;
    ctx.setTransform(density,0,0,density,0,0);
    ctx.fillStyle='#e9e8db';
    ctx.fillRect(0,0,width,height);
    ctx.fillStyle='#f5f2e4';
    ctx.fillRect(x(w),y(n),Math.max(0,x(e)-x(w)),Math.max(0,y(s)-y(n)));

    const showWater=layer.value==='water';
    const showMarkets=layer.value==='trade';
    for(const button of focusButtons)button.hidden=button.dataset.focusLayer!==layer.value;
    for(const legend of focusLegends)legend.hidden=legend.dataset.legendLayer!==layer.value;
    for(const [kind,path,id] of lines){
      const isWater=kind==='river';
      const highPriority=kind==='primary'||kind==='trunk'||kind==='motorway';
      const markedBarada=showWater&&baradaWays.has(id);
      const fade=(showWater&&!isWater)||(layer.value==='transport'&&isWater);
      ctx.beginPath();
      ctx.moveTo(x(path[0]),y(path[1]));
      for(let i=2;i<path.length;i+=2) ctx.lineTo(x(path[i]),y(path[i+1]));
      ctx.strokeStyle=markedBarada?'#16567d':isWater?'#337b91':highPriority?'#9a7454':'#ac9c87';
      ctx.globalAlpha=markedBarada?1:fade?0.22:isWater?0.88:highPriority?0.8:0.61;
      ctx.lineWidth=markedBarada?2.6:isWater?1.35:highPriority?1:0.64;
      ctx.stroke();
    }
    ctx.globalAlpha=1;
    if(showMarkets){
      ctx.strokeStyle='#704479';
      ctx.lineWidth=3.3;
      ctx.lineCap='round';
      for(const path of marketPaths){
        ctx.beginPath();
        ctx.moveTo(x(path[0]),y(path[1]));
        for(let i=2;i<path.length;i+=2)ctx.lineTo(x(path[i]),y(path[i+1]));
        ctx.stroke();
      }
      ctx.lineCap='butt';
    }
    const detailed=camera.zoom>=detailZoom;
    const showGeneral=layer.value==='tram-medicine'||!Object.hasOwn(clusterPoints,layer.value);
    for(const pin of pins){
      const ox=x(Number(pin.dataset.lon)),oy=y(Number(pin.dataset.lat));
      const selected=pin.dataset.place===place.value;
      const gate=pin.hasAttribute('data-gate');
      const group=pin.dataset.detailLayer;
      const showPin=group?camera.zoom>=detailZoomFor(group)&&(group===layer.value||selected):
        gate?detailed&&(showGeneral||selected):!detailed||showGeneral||selected;
      const outside=ox<15||ox>width-15||oy<15||oy>height-15||!showPin;
      pin.style.left=ox+'px';
      pin.style.top=oy+'px';
      pin.style.visibility=outside?'hidden':'visible';
    }
    canvas.dataset.zoom=String(camera.zoom);
    scaleText();
  }
  function zoom(delta) {
    if(!ready) return;
    camera.zoom=clamp(camera.zoom*delta,1,maxZoom);
    if(camera.zoom===1)camera=middle();
    saveAndDraw();
  }
  function pan(px,py){
    if(!view) return;
    const [west,south,east,north]=bounds;
    camera.lon=clamp(camera.lon-px/(view.scale*coordScale),west,east);
    camera.lat=clamp(camera.lat+py/view.scale,south,north);
    saveAndDraw();
  }
  async function load(){
    try {
      const response=await fetch(root+'assets/basemap.json');
      if(!response.ok) return;
      const data=await response.json();
      const target=canvas.getContext('2d',{alpha:false});
      if(!target||!Array.isArray(data.bound)||data.bound.length!==4||
         !data.bound.every(Number.isFinite)||!Number.isFinite(data.precision)||
         data.precision<=0||!Array.isArray(data.features))return;
      bounds=data.bound;
      const projects=[];
      for(const [id,kind,coords] of data.features) {
        if(!['river','primary','secondary','trunk','motorway'].includes(kind)||
           !Array.isArray(coords)||coords.length<4||coords.length%2)continue;
        projects.push([kind,coords.map(n=>n/data.precision),id]);
      }
      lines=projects;
      ctx=target;
      camera=readCamera();
      const selected=pins.find(pin=>pin.dataset.place===place.value);
      if(selected?.dataset.detailLayer){
        centerOnSite(selected);
        keep();
      } else if(camera.zoom<detailZoom&&(selected?.hasAttribute('data-gate')||layer.value==='walls')) {
        camera=zoomToPins(gatePins);
        keep();
      }
      preview.hidden=true;
      canvas.hidden=false;
      controls.hidden=false;
      viewport.dataset.mapReady='';
      ready=true;
      draw();
      if('ResizeObserver' in window) new ResizeObserver(requestDraw).observe(viewport);
      else window.addEventListener('resize',requestDraw);
    } catch { /* Keep the static map and directory available when the layer cannot load. */ }
  }

  controls.addEventListener('click',event=>{
    const button=event.target.closest('button');
    const action=button?.dataset.zoom;
    if(action==='up')zoom(1.4);
    else if(action==='down')zoom(1/1.4);
    else if(action==='old-city'&&ready){camera=zoomToPins(gatePins);saveAndDraw();}
    else if(ready&&button?.dataset.focusLayer){
      const group=button.dataset.focusLayer;
      if(['building-history','food-performance','tram-medicine'].includes(group)){
        place.value='';
        layer.form.elements.era.value='';
        place.dispatchEvent(new Event('change'));
      }
      camera=zoomToPoints(clusterPoints[group],detailZoomFor(group));
      saveAndDraw();
    }
    else if(action==='reset'&&ready){camera=middle();saveAndDraw();}
  });
  layer.addEventListener('change',()=>{
    if(ready&&layer.value==='walls'&&camera.zoom<detailZoom){
      camera=zoomToPins(gatePins);
      saveAndDraw();
    } else requestDraw();
  });
  place.addEventListener('change',()=>{
    if(!ready)return;
    const pin=pins.find(p=>p.dataset.place===place.value);
    if(!pin)return;
    if(pin.dataset.detailLayer){
      centerOnSite(pin);
      saveAndDraw();
      return;
    }
    if(pin.hasAttribute('data-gate')&&camera.zoom<detailZoom){
      camera=zoomToPins(gatePins);
      saveAndDraw();
      return;
    }
    if(camera.zoom===1)return;
    camera.lon=Number(pin.dataset.lon);
    camera.lat=Number(pin.dataset.lat);
    saveAndDraw();
  });
  layer.form.addEventListener('reset',()=>setTimeout(requestDraw,0));
  canvas.addEventListener('keydown',event=>{
    const arrows={ArrowLeft:[45,0],ArrowRight:[-45,0],ArrowUp:[0,45],ArrowDown:[0,-45]};
    if(arrows[event.key]){event.preventDefault();pan(...arrows[event.key]);}
    else if(event.key==='+'||event.key==='='){event.preventDefault();zoom(1.4);}
    else if(event.key==='-'){event.preventDefault();zoom(1/1.4);}
  });
  canvas.addEventListener('pointerdown',event=>{
    if(event.button!==0 || !ready) return;
    if(event.pointerType==='touch' && camera.zoom===1)return;
    drag={id:event.pointerId,x:event.clientX,y:event.clientY};
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove',event=>{
    if(drag?.id!==event.pointerId) return;
    pan(event.clientX-drag.x,event.clientY-drag.y);
    drag.x=event.clientX;drag.y=event.clientY;
  });
  canvas.addEventListener('lostpointercapture',()=>drag=null);
  if('IntersectionObserver' in window) {
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){observer.disconnect();load();}
    },{rootMargin:'200px'});
    observer.observe(viewport);
  } else load();
})();
