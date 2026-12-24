/* Consent-gated analytics; site-specific only. */
(function () {
  'use strict';
  if (!location.pathname.startsWith('/zamer-nn/')) return;
  const ID=115585398, KEY='zamer-nn.analytics-consent.v1';
  let active=false, tag=null, choice=null;
  try { choice=localStorage.getItem(KEY); } catch (_) {}
  const panel=document.createElement('section');
  panel.id='zamer-analytics-privacy'; panel.hidden=true;
  panel.setAttribute('aria-label','Настройки аналитики');
  panel.style.cssText='max-width:980px;margin:12px auto;padding:12px 16px;border:1px solid #cbd5e1;border-radius:10px;background:#fff;color:#17233c;font:14px/1.5 system-ui,sans-serif;box-sizing:border-box;text-align:left;';
  panel.innerHTML='<p style="margin:0 0 8px">С вашего согласия Яндекс Метрика учитывает посещения сайта и нажатия кнопок связи, чтобы оценивать рекламу. Используются cookies; записи действий на экране и формы отключены. Нажатие контакта не означает отправку заявки. <a style="color:#174c95;text-decoration:underline" href="https://yandex.ru/legal/confidential/ru/" target="_blank" rel="noopener noreferrer">Политика Яндекса</a>.</p><div style="display:flex;flex-wrap:wrap;gap:8px"><button type="button" data-choice="yes" style="padding:8px 12px;border:1px solid #64748b;border-radius:6px;color:#17233c;background:#fff;cursor:pointer;font:inherit">Разрешить аналитику</button><button type="button" data-choice="no" style="padding:8px 12px;border:1px solid #64748b;border-radius:6px;color:#17233c;background:#fff;cursor:pointer;font:inherit">Без аналитики</button></div>';
  document.body.prepend(panel);
  const control=document.createElement('button'); control.type='button'; control.textContent='Настройки аналитики'; control.style.cssText='background:none;border:0;text-decoration:underline;cursor:pointer;font:inherit;color:inherit;padding:4px 8px;';
  (document.querySelector('footer')||document.body).appendChild(control);
  control.addEventListener('click',()=>{panel.hidden=false;panel.scrollIntoView({block:'nearest'});panel.querySelector('button').focus();});
  function start() {
    if(active||choice!=='yes')return;
    active=true;
    window.ym=window.ym||function(){(window.ym.a=window.ym.a||[]).push(arguments);};
    window.ym.l=1*new Date();
    const clean=new URL(location.origin+location.pathname);
    const input=new URLSearchParams(location.search);
    for(const k of ['utm_source','utm_medium','utm_campaign','yclid']) {
      const v=input.get(k); if(v&&/^[a-zA-Z0-9_-]{1,128}$/.test(v))clean.searchParams.set(k,v);
    }
    window.ym(ID,'init',{ssr:true,clickmap:false,trackLinks:false,webvisor:false,accurateTrackBounce:true,ecommerce:false,url:clean.href,referrer:''});
    tag=document.createElement('script');tag.async=true;tag.src='https://mc.yandex.ru/metrika/tag.js?id='+ID;tag.referrerPolicy='no-referrer';document.head.appendChild(tag);
  }
  function save(next){
    const wasActive=active;
    choice=next;
    let persisted=false; try{localStorage.setItem(KEY,next);persisted=localStorage.getItem(KEY)===next;}catch(_){}
    panel.hidden=true;
    if(next==='yes')start();
    else if(wasActive){active=false;try{window.ym(ID,'destruct');}catch(_){}if(tag)tag.remove();if(persisted)location.reload();}
  }
  panel.querySelector('[data-choice="yes"]').addEventListener('click',()=>save('yes'));
  panel.querySelector('[data-choice="no"]').addEventListener('click',()=>save('no'));
  document.addEventListener('click',function(e){
    if(!active||choice!=='yes')return;
    const el=e.target&&e.target.closest&&e.target.closest('a,button');
    if(!el)return;
    const href=el.getAttribute('href')||'';
    const contact=href.toLowerCase().startsWith('tel:')||/^https:\/\/(?:wa\.me|t\.me|max\.ru)(?:\/|$)/i.test(href)||el.id==='max-copy'||el.id==='online-max-copy';
    if(contact&&typeof window.ym==='function')window.ym(ID,'reachGoal','contact_click');
  },true);
  if(choice==='yes')start();else if(choice!=='no')panel.hidden=false;
})();
