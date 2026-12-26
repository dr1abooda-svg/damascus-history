(() => {
  'use strict';
  const config=window.DAMASCUS_METRICS;
  if (!config || (!config.ga4 && !config.cloudflare)) return;
  const base=new URL(config.base);
  if (location.origin!==base.origin || !location.pathname.startsWith(base.pathname)) return;
  const allowed=new Set(['','index.html','archive.html','families.html','atlas.html','sources.html','library.html','timeline.html','program.html','about.html']);
  const path=location.pathname.slice(base.pathname.length);
  if (!allowed.has(path)) return;
  const dialog=document.getElementById('privacy');
  const key='damascus-metrics-v1';
  const button=document.querySelector('[data-privacy]');
  let started=false;
  let cfLoaded=false;
  let choice;
  function read(){
    try{return localStorage.getItem(key)}catch{return null}
  }
  function save(v){
    choice=v;
    try{localStorage.setItem(key,v)}catch{}
  }
  function script(url){
    const t=document.createElement('script');t.async=true;t.src=url;t.referrerPolicy='no-referrer';return t;
  }
  function start(){
    if(started||choice!=='yes') return;
    started=true;
    if(config.ga4){
      window['ga-disable-'+config.ga4]=false;
      window.dataLayer=window.dataLayer||[];
      function gtag(){window.dataLayer.push(arguments);}
      window.gtag=gtag;
      gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
      gtag('js',new Date());
      const page={page_location:location.origin+location.pathname,page_referrer:'',page_title:'أرشيف دمشق'};
      gtag('config',config.ga4,{...page,send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_path:base.pathname});
      gtag('event','page_view',page);
      document.head.append(script('https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(config.ga4)));
    }
    if (config.cloudflare && !location.search && !location.hash && !document.querySelector('[data-filter]')) {
      const s=script('https://static.cloudflareinsights.com/beacon.min.js');
      s.type='module';
      s.dataset.cfBeacon=JSON.stringify({token:config.cloudflare,spa:false});
      cfLoaded=true;
      document.head.append(s);
    }
  }
  function stop(){
    if(config.ga4) {
      window['ga-disable-'+config.ga4]=true;
      window.gtag?.('consent','update',{analytics_storage:'denied'});
    }
    if(cfLoaded) location.reload();
    started=false;
  }
  choice=read();
  button.hidden=false;
  button.addEventListener('click',()=>dialog.showModal());
  for(const answer of dialog.querySelectorAll('button[value]')) answer.addEventListener('click',()=>{
    save(answer.value);dialog.close();
    if(choice==='yes')start();else stop();
  });
  if(choice==='yes')start();
})();
