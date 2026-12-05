/* NOVA HOME — frontend-only Admin ↔ Widget configuration, shared across pages. */
(function(){'use strict';
 if(window.NovaConfigStore)return;
 const KEY='nova-widget-admin-state-v1';
 const langs=['he','ar','en'];
 const defaultSuggestions={
  he:['חיבור ל־Wi-Fi','הרובוט לא נטען','ניקוי מטליות','יצירת לוח זמנים'],
  ar:['الاتصال بالواي فاي','الروبوت لا يشحن','تنظيف المماسح','جدولة التنظيف'],
  en:['Connect to Wi-Fi','Robot not charging','Wash the mop pads','Set a cleaning schedule']
 };
 const DEFAULT={
  version:1,
  design:{color:'#6d68e9',name:'Nova AI Assistant',position:'right',visible:true,logo:'',launcher:{he:'צריכים עזרה?',ar:'تحتاج مساعدة؟',en:'Need a hand?'},welcome:{he:'שלום! 👋 אני העוזר של NOVA HOME. אשמח לעזור בשאלות על Roborock Qrevo S.',ar:'أهلًا بك! 👋 أنا مساعد NOVA HOME. كيف يمكنني مساعدتك بخصوص Roborock Qrevo S؟',en:'Hi! 👋 I’m the NOVA HOME assistant. Ask me about your Roborock Qrevo S.'}},
  rules:[
   {id:'home',name:'עמוד הבית',pattern:'#home',enabled:true,visible:true,suggestions:{he:['מה כולל ה־Qrevo S?','איך מחברים ל־Wi-Fi?','מהי עוצמת השאיבה?'],ar:['ما هي ميزات Qrevo S؟','كيف أوصله بالواي فاي؟','ما قوة الشفط؟'],en:['What can the Qrevo S do?','How do I connect Wi-Fi?','What is its suction power?']}},
   {id:'features',name:'תכונות המוצר',pattern:'#features',enabled:true,visible:true,suggestions:{he:['כמה עוצמת שאיבה?','האם הרובוט שוטף?','האם מתאים לשטיחים?'],ar:['كم قوة الشفط؟','هل يمسح الأرضيات؟','هل يناسب السجاد؟'],en:['How strong is suction?','Can it mop floors?','Does it work on carpets?']}},
   {id:'faq',name:'שאלות נפוצות',pattern:'#faq',enabled:true,visible:true,suggestions:{he:['הרובוט לא נטען','איך מנקים את המסנן?','איך מעדכנים תוכנה?'],ar:['الروبوت لا يشحن','كيف أنظف الفلتر؟','كيف أحدث البرنامج؟'],en:['Robot not charging','How to clean the filter?','How to update firmware?']}}
  ],
  knowledge:[],sources:[],
  savedAt:null
 };
 const clone=v=>JSON.parse(JSON.stringify(v));
 const saneText=(x,n=100)=>String(x??'').trim().slice(0,n);
 const validColor=c=>/^#[0-9a-f]{6}$/i.test(c);
 function normalize(raw){
  const d=clone(DEFAULT);if(!raw||typeof raw!=='object'||Array.isArray(raw))return d;
  if(raw.design&&typeof raw.design==='object'){
   const x=raw.design;
   if(validColor(x.color))d.design.color=x.color;
   if(x.name)d.design.name=saneText(x.name,60);
   if(['left','right'].includes(x.position))d.design.position=x.position;
   if(typeof x.visible==='boolean')d.design.visible=x.visible;
   if(typeof x.logo==='string'&&/^data:image\/(png|jpeg|webp);base64,/i.test(x.logo)&&x.logo.length<400000)d.design.logo=x.logo;
   for(const l of langs){
    if(x.launcher&&typeof x.launcher[l]==='string')d.design.launcher[l]=saneText(x.launcher[l],65);
    if(x.welcome&&typeof x.welcome[l]==='string')d.design.welcome[l]=saneText(x.welcome[l],500);
   }
  }
  if(Array.isArray(raw.rules))d.rules=raw.rules.slice(0,40).filter(x=>x&&typeof x==='object').map((x,i)=>({
    id:saneText(x.id||('rule-'+i),70),name:saneText(x.name||'חוק חדש',90),pattern:saneText(x.pattern||'*',180),
    enabled:x.enabled!==false,visible:x.visible!==false,
    suggestions:Object.fromEntries(langs.map(l=>[l,Array.isArray(x.suggestions?.[l])?x.suggestions[l].slice(0,8).map(v=>saneText(v,130)).filter(Boolean):[]]))
   }));
  if(Array.isArray(raw.knowledge))d.knowledge=raw.knowledge.slice(0,8500).filter(x=>x&&x.title&&x.description).map((x,i)=>({
    id:saneText(x.id||('qa-'+i),80),title:saneText(x.title,320),description:saneText(x.description,2400),lang:langs.includes(x.lang)?x.lang:'he',source:saneText(x.source||'הזנה ידנית',150)
  }));
  if(Array.isArray(raw.sources))d.sources=raw.sources.slice(-100).filter(x=>x&&typeof x==='object').map(x=>({name:saneText(x.name,180),count:Number(x.count)||0,date:saneText(x.date,60)}));
  d.savedAt=saneText(raw.savedAt||'',50)||null;
  return d;
 }
 function load(){try{return normalize(JSON.parse(localStorage.getItem(KEY)))}catch{return clone(DEFAULT)}}
 function save(value){const normalized=normalize(value);normalized.savedAt=new Date().toISOString();localStorage.setItem(KEY,JSON.stringify(normalized));window.dispatchEvent(new CustomEvent('nova-admin-config-changed',{detail:normalized}));return normalized;}
 function reset(){localStorage.removeItem(KEY);window.dispatchEvent(new CustomEvent('nova-admin-config-changed',{detail:clone(DEFAULT)}));}
 function match(pattern,loc){if(!pattern)return false;const hash=loc.hash||'#home';const pathname=loc.pathname||'/';if(pattern==='*')return true;if(pattern.startsWith('#'))return pattern.toLowerCase()===hash.toLowerCase();if(pattern.endsWith('*'))return pathname.toLowerCase().startsWith(pattern.slice(0,-1).toLowerCase());return pathname.toLowerCase()===pattern.toLowerCase();}
 function matchedRule(cfg,loc){return (cfg.rules||[]).find(r=>r.enabled&&match(r.pattern,loc))||null;}
 window.NovaConfigStore={KEY,DEFAULT,langs,load,save,reset,normalize,matchedRule,clone,defaultSuggestions};
})();
