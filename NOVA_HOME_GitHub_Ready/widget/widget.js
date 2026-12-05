/* Embeddable widget loader, adapted from the submitted chat-support-widget/widget.js.
 * Injects the same NOVA HOME chat markup and isolated CSS into a Shadow DOM.
 * All support answers are Roborock Qrevo S specific. No live backend or agent.
 */
(()=>{'use strict';
 const entry=document.currentScript;
 if(!entry || document.querySelector('[data-nova-support-widget]'))return;
 const widgetURL=new URL(entry.src, document.baseURI);
 const cfg={
  id:entry.dataset.widgetId||'roborock-qrevo-s',
  initialLanguage:entry.dataset.language||document.documentElement.lang||'he',
  brand:entry.dataset.brand||'Roborock Qrevo S'
 };
 const host=document.createElement('div');
 host.setAttribute('data-nova-support-widget', cfg.id);
 host.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:2147483000;';
 const shadow=host.attachShadow({mode:'open'});
 const stylesheet=document.createElement('link');
 stylesheet.rel='stylesheet';
 stylesheet.href=new URL('./widget.css',widgetURL).href;
 shadow.append(stylesheet);
 const wrapper=document.createElement('div');
 wrapper.innerHTML="<div class=\"chat-root\" id=\"chatRoot\"><button class=\"chat-launcher\" id=\"chatLauncher\" type=\"button\" aria-haspopup=\"dialog\" aria-expanded=\"false\" aria-controls=\"chatPanel\"><span class=\"launcher-ring\"></span><span class=\"launcher-icon\"><svg viewBox=\"0 0 24 24\"><path d=\"M20.5 11.3a8.5 8.5 0 0 1-8.5 8.5H4l1.5-4A8.5 8.5 0 1 1 20.5 11.3Z\"/><path d=\"M8 11h8M8 14h5\"/></svg></span><span class=\"launcher-label\" data-i18n=\"launcherLabel\">צריכים עזרה?</span><span class=\"launcher-online\"></span></button>\n  <section class=\"chat-panel\" id=\"chatPanel\" role=\"dialog\" aria-label=\"Customer support chat\" aria-modal=\"false\" hidden>\n    <div class=\"chat-header\"><div class=\"chat-header-main\"><div class=\"chat-avatar\"><svg viewBox=\"0 0 24 24\"><rect x=\"4\" y=\"6\" width=\"16\" height=\"14\" rx=\"5\"/><path d=\"M12 3v3M9 12h.01M15 12h.01M9 16c2 1.5 4 1.5 6 0\"/></svg><i></i></div><div class=\"chat-agent\"><strong data-i18n=\"agentTitle\">Nova AI Assistant</strong><small><i class=\"status-dot\"></i><span data-i18n=\"agentSubtitle\">עוזר וירטואלי · דמו פעיל</span></small></div></div><div class=\"chat-head-actions\"><button type=\"button\" id=\"clearChatBtn\" class=\"icon-btn\" data-i18n-title=\"clearTitle\" title=\"נקה שיחה\" aria-label=\"Clear conversation\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 10v6M14 10v6\"/></svg></button><button type=\"button\" id=\"closeChatBtn\" class=\"icon-btn\" aria-label=\"Close chat\" title=\"Close chat\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 5l14 14M19 5 5 19\"/></svg></button></div></div>\n    <div class=\"chat-intro\"><div class=\"chat-intro-top\"><span class=\"chat-mode\"><span class=\"mode-dot\"></span><span data-i18n=\"modeLabel\">DEMO · מאגר ידע מקומי</span></span><div class=\"chat-lang\"><span data-i18n=\"chatLangLabel\">שפה</span><select id=\"chatLanguage\" aria-label=\"Chat language\"><option value=\"he\">עברית</option><option value=\"ar\">العربية</option><option value=\"en\">English</option></select></div></div></div>\n    <div class=\"chat-messages\" id=\"chatMessages\" role=\"log\" aria-live=\"polite\" aria-relevant=\"additions\"><div class=\"chat-date\" data-i18n=\"chatToday\">היום</div></div>\n    <div class=\"chat-bottom\"><div class=\"chat-suggestions\" id=\"chatSuggestions\"></div><form id=\"chatForm\" class=\"chat-composer\"><input id=\"chatInput\" type=\"text\" autocomplete=\"off\" enterkeyhint=\"send\" maxlength=\"500\" placeholder=\"הקלידו הודעה...\" aria-label=\"Chat message\" /><button id=\"sendBtn\" type=\"submit\" aria-label=\"Send message\"><svg viewBox=\"0 0 24 24\"><path d=\"m4 12 16-8-5 16-3.5-7.5L4 12Z\"/><path d=\"m11.5 12.5 4-4\"/></svg></button></form><div class=\"chat-powered\"><svg viewBox=\"0 0 24 24\"><path d=\"m12 2 8.5 5v10L12 22l-8.5-5V7Z\"/><path d=\"m12 6 5 3v6l-5 3-5-3V9Z\"/></svg><span data-i18n=\"powered\">Powered by local knowledge · No live AI</span></div></div>\n  </section></div>";
 while(wrapper.firstChild)shadow.append(wrapper.firstChild);
 document.body.append(host);
 window.__NOVA_CHAT_BOOT__={shadow,host,cfg};
 function loadScript(src,onReady){
  const s=document.createElement('script');s.src=src;s.onload=onReady;
  s.onerror=()=>{console.warn('NOVA Chat: Could not load '+src);onReady?.()};
  document.head.append(s);
 }
 const controller=new URL('./chat-controller.js',widgetURL).href;
 const initController=()=>{ if(Array.isArray(window.ROBOROCK_HE_QA)) loadScript(controller);
 else loadScript(new URL('../data/qa-data.js',widgetURL).href,()=>loadScript(controller)); };
 if(window.NovaConfigStore) initController();
 else loadScript(new URL('./config-store.js',widgetURL).href,initController);
})();
