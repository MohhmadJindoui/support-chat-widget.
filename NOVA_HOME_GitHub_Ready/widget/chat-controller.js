/* NOVA HOME: Roborock QA / multilingual answers / callback form.
   The chat UI is provided by widget.js based on the uploaded embed script.
   Frontend demo only: leads are stored locally, not submitted to a real agent. */
(()=>{'use strict';
const boot=window.__NOVA_CHAT_BOOT__;
if(!boot)return;
const {shadow,host}=boot;
const configStore=window.NovaConfigStore;
let adminConfig=configStore?.load()||null;
let importedDocuments=[];
const originWidgetId=boot.cfg.id;
const translations={
 he:{announcement:'חוויית מוצר חכמה, עם תמיכה בשלוש שפות',navHome:'בית',navFeatures:'תכונות',navExperience:'איך זה עובד',navFaq:'שאלות נפוצות',navHelp:'דברו איתנו',eyebrow:'הכירו את הדור הבא של הבית החכם',heroTitle:'יותר <em>חיים.</em><br/>פחות ניקיון.',heroDesc:'Qrevo S של Roborock דואג לרצפות שלכם — כדי שאתם תוכלו להתפנות לדברים שבאמת חשובים.',discover:'לגלות את המוצר <span class="btn-arrow">↗</span>',askAssistant:'שאלו את העוזר שלנו',builtFor:'נוצר כדי לפשט את היום־יום',available3:'תמיכה בעברית, العربية, English',statPowerLabel:'עוצמת שאיבה',statAuto:'ניקוי אוטומטי',statAutoSub:'פחות התעסקות. יותר זמן.',visualCaption:'המחשה גרפית · לא צילום מוצר',scrollDown:'גללו כדי לגלות עוד',mini1Title:'פשוט יותר',mini1Desc:'ניקוי חכם בלחיצה אחת',mini2Title:'חכם יותר',mini2Desc:'התאמה לחללי הבית',mini3Title:'נקי יותר',mini3Desc:'שאיבה ושטיפה יחד',featuresKicker:'בדיוק מה שהבית צריך',featuresTitle:'טכנולוגיה שעובדת.<br/><span>בשבילכם.</span>',featuresDesc:'עוצמה, דיוק וטיפול חכם בניקיון — הכל במכשיר אחד שנבנה לשגרת חיים נוחה.',feature1Title:'שאיבה חזקה באמת',feature1Desc:'עוצמת שאיבה גבוהה לטיפול בלכלוך, באבק ובשיער.',feature2Title:'שואב. שוטף. חוזר.',feature2Desc:'שתי מטליות מסתובבות לניקוי יומיומי של רצפות.',feature3Title:'תחנת עגינה חכמה',feature3Desc:'שטיפת מטליות וריקון אבק אוטומטיים להפחתת התחזוקה היומיומית.',experienceKicker:'כל כך פשוט להתחיל',experienceTitle:'פחות שלבים.<br/><span>יותר שקט נפשי.</span>',expNote:'הבית שלכם. הקצב שלכם.',step1Title:'מחברים לאפליקציה',step1Text:'מורידים את אפליקציית Roborock ומחברים את המכשיר.',step2Title:'מגדירים את הבית',step2Text:'יוצרים מפה, אזורים ושגרת ניקוי נוחה.',step3Title:'נותנים לו לעבוד',step3Text:'מפעילים את הניקוי ונהנים מזמן פנוי.',faqKicker:'אנחנו כאן לעזור',faqTitle:'שאלות טובות.<br/><span>תשובות ברורות.</span>',faqDesc:'מחפשים מידע על הפעלה, תחזוקה או חיבור? העוזר שלנו כאן כדי לעזור לכם להתחיל.',askNow:'שאלו את העוזר <span class="btn-arrow">↗</span>',faq1Q:'איך מחברים את הרובוט לאפליקציה?',faq1A:'מורידים את אפליקציית Roborock, מוסיפים מכשיר ועוקבים אחר הוראות ההגדרה באפליקציה.',faq2Q:'האם הרובוט גם שוטף רצפות?',faq2A:'כן. ל־Qrevo S שתי מטליות מסתובבות לשטיפת הרצפה לצד פעולת השאיבה.',faq3Q:'מה עושים כשהרובוט לא נטען?',faq3A:'בדקו שהתחנה מחוברת לחשמל, שהרובוט ממוקם בה נכון ושהמגעים נקיים ויבשים.',faq4Q:'באילו שפות אפשר לפנות אליכם?',faq4A:'הדגמת הצ׳אט תומכת בעברית, בערבית ובאנגלית, עם מאגר תשובות מקומי.',ctaKicker:'יש לכם שאלה?',ctaTitle:'העוזר החכם שלנו מחכה לכם.',ctaDesc:'תשובות מהירות על Qrevo S — בשלוש שפות, ישירות מהאתר.',ctaButton:'פתיחת הצ׳אט ↗',footerText:'אתר הדגמה להצגת Chat Widget · אינו חנות רשמית',launcherLabel:'צריכים עזרה?',agentTitle:'Nova AI Assistant',agentSubtitle:'עוזר וירטואלי · דמו פעיל',clearTitle:'נקה שיחה',modeLabel:'DEMO · מאגר ידע מקומי',chatLangLabel:'שפה',chatToday:'היום',chatPlaceholder:'הקלידו הודעה...',powered:'מאגר מקומי · ללא חיבור ל־AI חי',welcome:'שלום! 👋 אני העוזר של NOVA HOME. אוכל לעזור בשאלות על Roborock Qrevo S — התקנה, חיבור לאפליקציה, ניקוי ותחזוקה. במה אפשר לעזור?',suggestions:['חיבור ל־Wi-Fi','הרובוט לא נטען','ניקוי מטליות','יצירת לוח זמנים'],fallback:'לא מצאתי תשובה מבוססת לשאלה הזאת במאגר שלנו. רוצה שנציג שירות יחזור אליך? אפשר להשאיר פרטים כאן בצ׳אט.',unknownSrc:'אין התאמה במאגר',fromDb:'מתוך מאגר הידע',fromFaq:'מידע עזרה לדוגמה',justNow:'עכשיו',greet:'שלום! 👋 אני כאן כדי לעזור בשאלות על Roborock Qrevo S. מה תרצו לדעת?',thanks:'בשמחה! יש עוד משהו שתרצו לדעת על Qrevo S?',outOfScope:'הדמו הזה מיועד לשאלות על Roborock Qrevo S בלבד. אין לי גישה להזמנות, לתשלומים או למלאי בזמן אמת.',leadCta:"השארת פרטים לנציג",leadHeading:"נשמח לחזור אליך",leadIntro:"השאירו פרטים ותקציר הפנייה. בגרסה המלאה נציג יוכל לחזור אליכם.",leadName:"שם מלא *",leadPhone:"טלפון",leadEmail:"אימייל",leadIssue:"מה השאלה או הבעיה?",leadNamePlaceholder:"איך קוראים לך?",leadPhonePlaceholder:"050-0000000",leadEmailPlaceholder:"name@example.com",leadIssuePlaceholder:"תיאור קצר של הפנייה",leadConsent:"אני מסכים/ה לשמור את הפנייה בדפדפן לצורך הדגמה.",leadPrivacy:"דמו Frontend בלבד: הפרטים נשמרים רק בדפדפן הזה ואינם נשלחים לנציג. מומלץ להזין פרטי דוגמה בלבד.",leadSave:"שמירת פנייה (דמו)",leadCancel:"ביטול",leadError:"יש להזין שם ולפחות מספר טלפון או כתובת אימייל.",leadInvalidPhone:"יש להזין מספר טלפון תקין (לפחות 7 ספרות).",leadInvalidEmail:"יש להזין כתובת אימייל תקינה.",leadSuccess:"הפנייה נשמרה בדפדפן הזה לצורך הדגמה בלבד. עדיין אין חיבור למערכת שירות לקוחות, ולכן לא נשלחה בקשה לנציג ולא תתבצע חזרה אוטומטית.",leadDownload:"הורדת הפניות כ־CSV",leadSrc:"פניית דמו נשמרה",leadAskHuman:"אפשר להשאיר פרטים כדי שנציג יחזור אליכם. בדמו הזה הם נשמרים בדפדפן בלבד.",leadExportEmpty:"אין פניות שמורות לייצוא."},
 ar:{announcement:'منزل أذكى، مع دعم بثلاث لغات',navHome:'الرئيسية',navFeatures:'المميزات',navExperience:'كيف يعمل',navFaq:'الأسئلة الشائعة',navHelp:'تحدث معنا',eyebrow:'تعرّف على الجيل الجديد من المنازل الذكية',heroTitle:'وقت أكثر <em>للحياة.</em><br/>وقت أقل للتنظيف.',heroDesc:'روبوت Roborock Qrevo S يعتني بأرضيات منزلك، لتستمتع بالأشياء التي تهمّك فعلًا.',discover:'اكتشف المنتج <span class="btn-arrow">↗</span>',askAssistant:'اسأل مساعدنا الذكي',builtFor:'صُمّم ليجعل يومك أسهل',available3:'الدعم بالعربية، עברית، English',statPowerLabel:'قوة الشفط',statAuto:'تنظيف تلقائي',statAutoSub:'مجهود أقل، وقت أكثر.',visualCaption:'رسم توضيحي · ليس صورة فعلية للمنتج',scrollDown:'مرّر لاكتشاف المزيد',mini1Title:'أسهل',mini1Desc:'تنظيف ذكي بضغطة زر',mini2Title:'أذكى',mini2Desc:'يتكيّف مع غرف منزلك',mini3Title:'أنظف',mini3Desc:'شفط ومسح في جهاز واحد',featuresKicker:'كل ما يحتاجه منزلك',featuresTitle:'تقنية تعمل.<br/><span>من أجلك.</span>',featuresDesc:'قوة ودقة وعناية ذكية بالتنظيف، في جهاز واحد يجعل الحياة اليومية أكثر راحة.',feature1Title:'شفط قوي حقًا',feature1Desc:'قوة شفط عالية للأوساخ والغبار والشعر.',feature2Title:'يشفط. يمسح. ويعود.',feature2Desc:'ممسحتان دوّارتان لتنظيف الأرضيات يوميًا.',feature3Title:'قاعدة متعددة الوظائف',feature3Desc:'غسل المماسح وتفريغ الغبار تلقائيًا لتقليل الصيانة اليومية.',experienceKicker:'البدء أسهل مما تتخيّل',experienceTitle:'خطوات أقل.<br/><span>راحة أكبر.</span>',expNote:'بيتك، على إيقاعك.',step1Title:'وصّل الجهاز بالتطبيق',step1Text:'نزّل تطبيق Roborock وأضف جهازك.',step2Title:'اضبط خريطة المنزل',step2Text:'أنشئ خريطة وحدّد المناطق وجدول التنظيف.',step3Title:'دعه يقوم بالمهمة',step3Text:'ابدأ التنظيف واستمتع بوقتك.',faqKicker:'نحن هنا للمساعدة',faqTitle:'أسئلة مهمة.<br/><span>إجابات واضحة.</span>',faqDesc:'هل تحتاج للمساعدة في الإعداد أو الصيانة أو الاتصال؟ المساعد التجريبي هنا لمساعدتك.',askNow:'اسأل المساعد <span class="btn-arrow">↗</span>',faq1Q:'كيف أوصل الروبوت بالتطبيق؟',faq1A:'نزّل تطبيق Roborock، ثم اختر إضافة جهاز واتبع خطوات الإعداد التي تظهر في التطبيق.',faq2Q:'هل يستطيع الروبوت مسح الأرضيات؟',faq2A:'نعم. يحتوي Qrevo S على ممسحتين دوّارتين إلى جانب وظيفة الشفط.',faq3Q:'ماذا أفعل إذا لم يشحن الروبوت؟',faq3A:'تأكد من اتصال القاعدة بالكهرباء، ومن وضع الروبوت عليها بشكل صحيح، ومن نظافة وجفاف نقاط الشحن.',faq4Q:'ما اللغات المتاحة في المحادثة؟',faq4A:'تدعم هذه النسخة التجريبية العربية والعبرية والإنجليزية باستخدام قاعدة معرفة محلية.',ctaKicker:'هل لديك سؤال؟',ctaTitle:'مساعدنا الذكي بانتظارك.',ctaDesc:'إجابات سريعة عن Qrevo S بثلاث لغات، مباشرة من الموقع.',ctaButton:'افتح المحادثة ↗',footerText:'موقع تجريبي لعرض أداة المحادثة · ليس متجرًا رسميًا',launcherLabel:'تحتاج مساعدة؟',agentTitle:'Nova AI Assistant',agentSubtitle:'مساعد افتراضي · نسخة تجريبية',clearTitle:'مسح المحادثة',modeLabel:'DEMO · قاعدة معرفة محلية',chatLangLabel:'اللغة',chatToday:'اليوم',chatPlaceholder:'اكتب رسالتك هنا...',powered:'قاعدة معرفة محلية · بدون AI مباشر',welcome:'أهلًا بك! 👋 أنا مساعد NOVA HOME. يمكنني الإجابة عن أسئلتك حول Roborock Qrevo S: الإعداد، الاتصال، التنظيف والصيانة. كيف أساعدك؟',suggestions:['الاتصال بالواي فاي','الروبوت لا يشحن','تنظيف المماسح','جدولة التنظيف'],fallback:'لم أجد إجابة موثوقة لسؤالك في قاعدة المعرفة. هل ترغب بأن يتواصل معك موظف خدمة العملاء لاحقًا؟ يمكنك ترك تفاصيلك هنا في المحادثة.',unknownSrc:'لا توجد إجابة مطابقة',fromDb:'من قاعدة المعرفة',fromFaq:'معلومات مساعدة تجريبية',justNow:'الآن',greet:'أهلًا! 👋 يسعدني مساعدتك بأسئلة Roborock Qrevo S. ماذا تريد أن تعرف؟',thanks:'على الرحب والسعة! هل لديك سؤال آخر حول Qrevo S؟',outOfScope:'هذه النسخة مخصّصة للأسئلة عن Roborock Qrevo S فقط، ولا يمكنها الوصول إلى الطلبات أو المدفوعات أو المخزون الفعلي.',leadCta:"اترك بياناتك لموظف الدعم",leadHeading:"يسعدنا التواصل معك",leadIntro:"اترك تفاصيل الاتصال وملخص السؤال. في النسخة الكاملة يستطيع الموظف متابعة الطلب.",leadName:"الاسم الكامل *",leadPhone:"رقم الهاتف",leadEmail:"البريد الإلكتروني",leadIssue:"ما السؤال أو المشكلة؟",leadNamePlaceholder:"ما اسمك؟",leadPhonePlaceholder:"050-0000000",leadEmailPlaceholder:"name@example.com",leadIssuePlaceholder:"وصف مختصر لطلبك",leadConsent:"أوافق على حفظ بيانات الطلب في هذا المتصفح لغرض العرض التجريبي.",leadPrivacy:"نسخة تجريبية للواجهة فقط: تُحفظ البيانات في هذا المتصفح ولا تُرسل لموظف. يُفضّل استخدام بيانات تجريبية.",leadSave:"حفظ الطلب (تجريبي)",leadCancel:"إلغاء",leadError:"أدخل الاسم ورقم هاتف أو بريدًا إلكترونيًا واحدًا على الأقل.",leadInvalidPhone:"أدخل رقم هاتف صحيحًا (7 أرقام على الأقل).",leadInvalidEmail:"أدخل عنوان بريد إلكتروني صحيحًا.",leadSuccess:"تم حفظ الطلب في هذا المتصفح للتجربة فقط. لا يوجد ربط حاليًا بخدمة العملاء، لذا لم يُرسل الطلب ولن يتواصل معك موظف تلقائيًا.",leadDownload:"تنزيل الطلبات CSV",leadSrc:"تم حفظ طلب تجريبي",leadAskHuman:"يمكنك ترك بياناتك ليتابعها الموظف لاحقًا. في هذه النسخة تُحفظ محليًا فقط.",leadExportEmpty:"لا توجد طلبات محفوظة للتصدير."},
 en:{announcement:'Smart living, with support in three languages',navHome:'Home',navFeatures:'Features',navExperience:'How it works',navFaq:'FAQ',navHelp:'Chat with us',eyebrow:'MEET THE NEXT GENERATION OF SMART LIVING',heroTitle:'More <em>living.</em><br/>Less cleaning.',heroDesc:'Let the Roborock Qrevo S take care of your floors, so you can make time for the things that matter.',discover:'Explore the product <span class="btn-arrow">↗</span>',askAssistant:'Ask our assistant',builtFor:'Made to simplify your everyday',available3:'Support in English, العربية, עברית',statPowerLabel:'Suction power',statAuto:'Automatic cleaning',statAutoSub:'Less maintenance. More living.',visualCaption:'Illustration · Not an actual product photo',scrollDown:'Scroll to discover',mini1Title:'Simpler',mini1Desc:'Smart cleaning, one tap away',mini2Title:'Smarter',mini2Desc:'Adapts to your home',mini3Title:'Cleaner',mini3Desc:'Vacuuming and mopping',featuresKicker:'MADE FOR MODERN HOMES',featuresTitle:'Technology that works.<br/><span>For you.</span>',featuresDesc:'Power, precision and intelligent floor care in one device, made for everyday comfort.',feature1Title:'Seriously powerful suction',feature1Desc:'High suction power for dirt, dust and hair.',feature2Title:'Vacuum. Mop. Repeat.',feature2Desc:'Dual spinning mop pads for everyday floor cleaning.',feature3Title:'A smarter cleaning dock',feature3Desc:'Automatic mop washing and dust emptying to reduce daily upkeep.',experienceKicker:'SIMPLE TO GET STARTED',experienceTitle:'Fewer steps.<br/><span>More peace of mind.</span>',expNote:'Your home. Your rhythm.',step1Title:'Connect the app',step1Text:'Download the Roborock app and add your device.',step2Title:'Map your home',step2Text:'Set up a map, cleaning zones and your schedule.',step3Title:'Let it get to work',step3Text:'Start cleaning and enjoy more free time.',faqKicker:'WE ARE HERE TO HELP',faqTitle:'Good questions.<br/><span>Clear answers.</span>',faqDesc:'Need help with setup, maintenance or connectivity? Our demo assistant can help you get started.',askNow:'Ask the assistant <span class="btn-arrow">↗</span>',faq1Q:'How do I connect the robot to the app?',faq1A:'Download the Roborock app, add a device and follow the on-screen setup instructions.',faq2Q:'Can the robot mop floors?',faq2A:'Yes. The Qrevo S has two rotating mop pads in addition to vacuuming.',faq3Q:'What if the robot is not charging?',faq3A:'Check that the dock has power, the robot is properly seated, and charging contacts are clean and dry.',faq4Q:'Which chat languages are supported?',faq4A:'This demo supports English, Arabic and Hebrew through a local knowledge base.',ctaKicker:'GOT A QUESTION?',ctaTitle:'Your support assistant is ready.',ctaDesc:'Quick Qrevo S answers in three languages, right here on the website.',ctaButton:'Open the chat ↗',footerText:'Chat Widget demo concept · Not an official store',launcherLabel:'Need a hand?',agentTitle:'Nova AI Assistant',agentSubtitle:'Virtual assistant · Demo',clearTitle:'Clear conversation',modeLabel:'DEMO · LOCAL KNOWLEDGE',chatLangLabel:'Language',chatToday:'Today',chatPlaceholder:'Type your message...',powered:'Local knowledge only · No live AI',welcome:'Hi there! 👋 I’m your NOVA HOME assistant. I can help with Roborock Qrevo S setup, connectivity, cleaning and maintenance. What would you like to know?',suggestions:['Connect to Wi-Fi','Robot not charging','Wash the mop pads','Set a cleaning schedule'],fallback:"I couldn't find a reliable answer in our demo knowledge base. Would you like a support representative to contact you later? You can leave your details right here.",unknownSrc:'No matching knowledge entry',fromDb:'From knowledge base',fromFaq:'Demo support information',justNow:'Now',greet:'Hi! 👋 I’m happy to help with Roborock Qrevo S questions. What would you like to know?',thanks:'You’re welcome! Is there anything else about Qrevo S I can help with?',outOfScope:'This demo only answers questions about the Roborock Qrevo S. It cannot check orders, payments or live inventory.',leadCta:"Request a callback",leadHeading:"Let us get back to you",leadIntro:"Leave your contact details and a short description. A representative could follow up once the live support system is connected.",leadName:"Full name *",leadPhone:"Phone number",leadEmail:"Email address",leadIssue:"How can we help?",leadNamePlaceholder:"Your name",leadPhonePlaceholder:"050-0000000",leadEmailPlaceholder:"name@example.com",leadIssuePlaceholder:"Briefly describe your question",leadConsent:"I agree to store this request in this browser for demo purposes.",leadPrivacy:"Frontend demo only: details are stored in this browser and are NOT sent to a support agent. Please use sample details.",leadSave:"Save request (demo)",leadCancel:"Cancel",leadError:"Please enter your name and at least a phone number or email address.",leadInvalidPhone:"Please provide a valid phone number (at least 7 digits).",leadInvalidEmail:"Please provide a valid email address.",leadSuccess:"Your request was saved in this browser for demonstration only. No support system is connected yet, so no agent has been notified and no callback will happen automatically.",leadDownload:"Export saved requests (CSV)",leadSrc:"Demo request saved",leadAskHuman:"You can leave your details for a future support representative. This demo saves them in your browser only.",leadExportEmpty:"There are no saved requests to export."}
};
// A compact, source-informed support knowledge set translated for the 3 languages.
// Responses are deliberately conservative. The complete 3,358-record Hebrew set is searched separately.
const faq=[
 {id:'wifi',q:{he:['איך מחברים את הרובוט לוויפיי','חיבור ל wi-fi','הרובוט לא מתחבר לאינטרנט','איך מחברים לאפליקציה','בעיה בחיבור לרשת'],ar:['كيف اشبك الروبوت بالواي فاي','الاتصال بالواي فاي','الروبوت لا يتصل بالانترنت','كيف اربط الروبوت بالتطبيق','مشكلة اتصال بالشبكة'],en:['How do I connect the robot to WiFi','Connect to Wi-Fi','Robot wont connect to internet','How to pair with the app','WiFi connection problem']},a:{he:'כדי להתחבר, התקינו את אפליקציית Roborock, בחרו בהוספת מכשיר והמשיכו לפי ההוראות. אם החיבור נכשל, ודאו שהטלפון קרוב לרובוט ולנתב ובדקו את הוראות איפוס ה־Wi-Fi במדריך.',ar:'للاتصال، نزّل تطبيق Roborock واختر إضافة جهاز واتبع الخطوات. إذا فشل الاتصال، قرّب الهاتف والروبوت من الموجّه وراجع خطوات إعادة ضبط Wi-Fi في دليل المستخدم.',en:'Install the Roborock app, select Add Device, and follow the setup prompts. If pairing fails, move the phone and robot closer to the router and check the manual for Wi-Fi reset instructions.'}},
 {id:'charging',q:{he:['הרובוט לא נטען','בעיה בטעינה','איך טוענים את הרובוט','הרובוט לא מטעין','תחנת טעינה לא עובדת'],ar:['الروبوت لا يشحن','مشكلة في الشحن','كيف اشحن الروبوت','قاعدة الشحن لا تعمل','الجهاز لا يشحن'],en:['Robot not charging','Charging problem','How do I charge my robot','Dock not charging','Vacuum will not charge']},a:{he:'בדקו שתחנת העגינה מחוברת לחשמל, שהרובוט מונח בה כראוי ושמגעי הטעינה נקיים ויבשים. אם הבעיה נמשכת, פנו לתמיכת Roborock.',ar:'تأكد من توصيل قاعدة الشحن بالكهرباء، ووضع الروبوت بشكل صحيح، ونظافة وجفاف نقاط الشحن. إذا استمرت المشكلة، تواصل مع دعم Roborock.',en:'Check that the dock is connected to power, the robot is seated correctly, and the charging contacts are clean and dry. If the issue continues, contact Roborock support.'}},
 {id:'mopclean',q:{he:['איך מנקים את מטליות השטיפה','ניקוי מטליות','שטיפת מטליות אוטומטית','האם התחנה שוטפת את המטליות'],ar:['كيف انظف المماسح','تنظيف المماسح','غسل المماسح تلقائيا','هل القاعدة تغسل الممسحة'],en:['How to clean mop pads','Wash the mop pads','Automatic mop washing','Does the dock wash mops']},a:{he:'תחנת העגינה של Qrevo S יכולה לשטוף את המטליות אוטומטית. אפשר לנהל את פעולות השטיפה דרך אפליקציית Roborock. הקפידו גם לנקות מעת לעת את מגש השטיפה.',ar:'يمكن لقاعدة Qrevo S غسل المماسح تلقائيًا. يمكنك إدارة إعدادات الغسل من تطبيق Roborock. احرص أيضًا على تنظيف صينية الغسل بشكل دوري.',en:'The Qrevo S dock can wash the mop pads automatically. You can manage washing settings in the Roborock app. Remember to clean the washing tray regularly too.'}},
 {id:'schedule',q:{he:['איך מגדירים לוח זמנים לניקוי','ניקוי אוטומטי כל יום','תזמון ניקוי','איך קובעים שעה לניקוי'],ar:['كيف احدد جدول تنظيف','جدولة التنظيف','تنظيف تلقائي كل يوم','متى ينظف الروبوت'],en:['Set a cleaning schedule','Schedule cleaning','Automatic cleaning every day','How to schedule a cleaning time']},a:{he:'פתחו את אפליקציית Roborock, בחרו ברובוט וחפשו את אפשרות תזמון הניקוי. בחרו ימים, שעות ואזורים בהתאם לצורך.',ar:'افتح تطبيق Roborock، واختر الروبوت، ثم افتح إعدادات جدولة التنظيف. حدّد الأيام والساعات والمناطق المطلوبة.',en:'Open the Roborock app, select your robot, and find the cleaning schedule option. Choose the days, times and cleaning areas you prefer.'}},
 {id:'app',q:{he:['מה שם האפליקציה','איזו אפליקציה להוריד','איך מתקינים את האפליקציה','אפליקציה של רובורוק'],ar:['ما اسم التطبيق','اي تطبيق احمل','كيف اثبت تطبيق روبوروك','تطبيق roborock'],en:['What app do I need','Which app to download','Install Roborock app','Name of the app']},a:{he:'האפליקציה נקראת Roborock. אפשר למצוא אותה ב־App Store או ב־Google Play ולהוסיף את Qrevo S לפי ההוראות באפליקציה.',ar:'اسم التطبيق هو Roborock. يمكنك تنزيله من App Store أو Google Play ثم إضافة جهاز Qrevo S حسب التعليمات.',en:'The app is called Roborock. Download it from the App Store or Google Play, then add your Qrevo S using the on-screen instructions.'}},
 {id:'maps',q:{he:['איך יוצרים מפה של הבית','מיפוי חדרים','איך מחלקים לחדרים','איך הרובוט ממפה'],ar:['كيف انشئ خريطة المنزل','خريطة الغرف','تقسيم الغرف في التطبيق','رسم خريطة البيت'],en:['How to create a map','Map my house','Divide rooms','Robot mapping setup']},a:{he:'אפשר ליצור מפה דרך אפליקציית Roborock לאחר חיבור הרובוט. כאשר המפה מוכנה, ניתן להגדיר חדרים ואזורי ניקוי לפי אפשרויות האפליקציה.',ar:'يمكنك إنشاء خريطة من تطبيق Roborock بعد توصيل الروبوت. بعد حفظ الخريطة، يمكنك ضبط الغرف ومناطق التنظيف بحسب الخيارات المتاحة.',en:'Create a map from the Roborock app after connecting your robot. Once the map is saved, you can set rooms and cleaning zones using the app options.'}},
 {id:'nogo',q:{he:['איך מגדירים אזור אסור','אזור ללא ניקוי','האם אפשר למנוע מעבר לחדר','no go zone'],ar:['كيف احدد منطقة ممنوعة','منع الروبوت من دخول غرفة','منطقة لا تنظف','مناطق محظورة'],en:['Set a no go zone','Keep robot out of a room','Restricted area','Virtual wall setup']},a:{he:'באפליקציית Roborock ניתן להגדיר במפה אזורים שהרובוט לא ייכנס אליהם. חפשו את אפשרויות עריכת המפה והאזורים האסורים.',ar:'في تطبيق Roborock يمكنك تحديد مناطق لا يدخلها الروبوت. افتح تحرير الخريطة وابحث عن المناطق المحظورة.',en:'In the Roborock app, edit the map and define restricted areas that the robot should avoid. Look for No-Go Zones or map editing options.'}},
 {id:'carpet',q:{he:['האם הרובוט מתאים לשטיחים','האם הוא מרים מטליות על שטיח','שטיפת שטיחים','שאיבה על שטיח'],ar:['هل يعمل على السجاد','هل يرفع المماسح فوق السجاد','تنظيف السجاد','مسح السجاد'],en:['Does it work on carpets','Does it lift mop pads','Clean carpets','Mopping on rugs']},a:{he:'Qrevo S מסוגל לזהות שטיחים ולהרים את מודולי השטיפה כדי להפחית הרטבה. אם רוצים להימנע לחלוטין ממעבר על שטיח מסוים, אפשר להגדיר אזור אסור באפליקציה.',ar:'يستطيع Qrevo S اكتشاف السجاد ورفع وحدات المسح لتقليل تبليله. وإذا رغبت بتجنّب سجادة تمامًا، حدّد منطقة محظورة في التطبيق.',en:'The Qrevo S can detect carpets and lift its mop modules to reduce wetting. To avoid a particular rug altogether, set a No-Go Zone in the app.'}},
 {id:'empty',q:{he:['האם התחנה מרוקנת אבק לבד','ריקון אבק אוטומטי','איך מרוקנים מיכל אבק','מתי לרוקן שקית אבק'],ar:['هل يفرغ الغبار تلقائيا','تفريغ الغبار','كيف افرغ حاوية الغبار','متى اغير كيس الغبار'],en:['Does the dock empty dust','Automatic dust emptying','How to empty dustbin','When to change the dust bag']},a:{he:'תחנת העגינה של Qrevo S תומכת בריקון אבק אוטומטי. עקבו אחר מצב שקית האבק והחליפו אותה בעת הצורך, בהתאם להוראות היצרן.',ar:'تدعم قاعدة Qrevo S تفريغ الغبار تلقائيًا. افحص كيس الغبار واستبدله عند الحاجة وفق تعليمات الشركة.',en:'The Qrevo S dock supports automatic dust emptying. Check the dust bag and replace it when needed, following the manufacturer’s instructions.'}},
 {id:'water',q:{he:['איך ממלאים מים','מיכל מים נקיים','האם התחנה ממלאת מים','אין מים לשטיפה'],ar:['كيف املأ خزان الماء','خزان المياه النظيفة','هل تعبئ القاعدة الماء','الماء لا يصل للممسحة'],en:['How to refill water','Clean water tank','Does the dock refill water','No water for mopping']},a:{he:'מלאו מים נקיים במיכל המתאים בתחנת העגינה לפי הסימונים והוראות המדריך. התחנה יכולה למלא את מיכל הרובוט כחלק מפעולות השטיפה.',ar:'املأ خزان المياه النظيفة في القاعدة حسب العلامات وتعليمات الدليل. تستطيع القاعدة إعادة تزويد الروبوت بالماء كجزء من عملية المسح.',en:'Fill the dock’s clean-water tank according to its markings and the manual. The dock can refill the robot’s water tank as part of the mopping process.'}},
 {id:'filter',q:{he:['איך מנקים מסנן','ניקוי פילטר','האם אפשר לשטוף מסנן','מתי מחליפים פילטר'],ar:['كيف انظف الفلتر','تنظيف المرشح','هل يمكن غسل الفلتر','متى اغير الفلتر'],en:['How to clean filter','Wash the filter','When to replace filter','Cleaning vacuum filter']},a:{he:'הוציאו את המסנן בהתאם למדריך, שטפו במים נקיים אם הוא מיועד לשטיפה, ותנו לו להתייבש לחלוטין לפני החזרתו. אין להחזיר מסנן לח.',ar:'أخرج الفلتر وفق الدليل، واشطفه بالماء النظيف إذا كان قابلًا للغسل، ثم اتركه يجف تمامًا قبل إعادته. لا تُعد تركيب فلتر رطب.',en:'Remove the filter according to the manual, rinse it with clean water if it is washable, and let it dry completely before reinstalling. Do not reinstall a damp filter.'}},
 {id:'brush',q:{he:['איך מנקים מברשת','שיער נתפס במברשת','ניקוי המברשת הראשית','איך מוציאים שיער מהמברשת'],ar:['كيف انظف الفرشاة','الشعر عالق في الفرشاة','تنظيف الفرشاة الرئيسية','ازالة الشعر من الفرشاة'],en:['How to clean the brush','Hair stuck in brush','Clean main brush','Remove tangled hair']},a:{he:'כבו את הרובוט לפני ניקוי. הוציאו את המברשת לפי ההוראות, הסירו בזהירות שיער ולכלוך והחזירו אותה למקומה בצורה נכונה.',ar:'أوقف تشغيل الروبوت قبل التنظيف. أخرج الفرشاة حسب الدليل، وأزل الشعر والأوساخ بحذر، ثم أعد تركيبها بشكل صحيح.',en:'Turn the robot off before cleaning. Remove the brush as described in the manual, carefully clear hair and debris, then reinstall it properly.'}},
 {id:'dock',q:{he:['הרובוט לא חוזר לתחנה','לא מוצא עמדת עגינה','למה הרובוט לא חוזר לבסיס','חזרה לתחנת טעינה'],ar:['الروبوت لا يعود الى القاعدة','لا يجد قاعدة الشحن','كيف يعود الى المحطة','العودة للشاحن'],en:['Robot cannot find dock','Robot not returning to station','Return to charging base','Cannot go home']},a:{he:'ודאו שהתחנה מחוברת לחשמל, ממוקמת במקום נגיש ואינה חסומה. מומלץ להתחיל ניקוי כשהרובוט נמצא בתחנה ולא להזיז אותה בזמן הפעולה.',ar:'تأكد من أن القاعدة موصولة بالكهرباء وفي مكان يسهل الوصول إليه وغير محجوب. يُفضّل بدء التنظيف والروبوت داخل القاعدة وعدم تحريكها أثناء العمل.',en:'Make sure the dock has power, is accessible and is not blocked. Start cleaning with the robot in the dock and avoid moving the dock during operation.'}},
 {id:'power',q:{he:['כמה עוצמת שאיבה','7000 פסקל','כוח שאיבה','עוצמת שאיבה של qrevo s'],ar:['كم قوة الشفط','قوة الشفط 7000','كم باسكال','قدرة الشفط'],en:['How strong is suction','Suction power','7000 pa suction','How many pascals']},a:{he:'ל־Roborock Qrevo S עוצמת שאיבה מרבית מוצהרת של 7,000Pa, לפי נתוני Roborock.',ar:'تبلغ قوة الشفط القصوى المُعلنة لجهاز Roborock Qrevo S مقدار 7,000 باسكال وفق بيانات الشركة.',en:'Roborock lists the Qrevo S with a maximum suction power of 7,000 Pa.'}},
 {id:'mopping',q:{he:['האם הוא שוטף רצפה','האם יש גם שטיפה','הוא שואב ושוטף','כמה מטליות יש'],ar:['هل يمسح الارض','هل يشفط ويمسح','كم ممسحة يوجد','تنظيف الارضيات'],en:['Does it mop floors','Can it vacuum and mop','How many mop pads','Mopping function']},a:{he:'כן. Qrevo S משלב שאיבה עם שתי מטליות שטיפה מסתובבות, ואפשר לקבוע פעולות ניקוי דרך אפליקציית Roborock.',ar:'نعم. يجمع Qrevo S بين الشفط وممسحتين دوارتين، ويمكن ضبط التنظيف عبر تطبيق Roborock.',en:'Yes. The Qrevo S combines vacuuming with two rotating mop pads, and cleaning tasks can be configured in the Roborock app.'}},
 {id:'dry',q:{he:['האם התחנה מייבשת מטליות','איך מפעילים ייבוש','ייבוש מטליות','מטליות רטובות אחרי ניקוי'],ar:['هل تجفف القاعدة المماسح','تجفيف المماسح','كيف اشغل التجفيف','الممسحة تبقى مبللة'],en:['Does the dock dry mops','Mop drying','How to start drying','Mops stay wet']},a:{he:'התחנה תומכת בייבוש מטליות. בדקו באפליקציית Roborock את אפשרויות ההפעלה ומשך הייבוש.',ar:'تدعم القاعدة تجفيف المماسح. يمكنك مراجعة خيارات التشغيل ومدة التجفيف في تطبيق Roborock.',en:'The dock supports mop drying. Check the Roborock app for options to start drying and adjust the drying duration.'}},
 {id:'update',q:{he:['איך מעדכנים תוכנה','עדכון קושחה','עדכון גרסה לרובוט','firmware update'],ar:['كيف احدث الروبوت','تحديث البرنامج','تحديث النظام','firmware update'],en:['How to update firmware','Software update','Update robot','Firmware version']},a:{he:'חברו את הרובוט לאפליקציית Roborock, חפשו עדכוני קושחה בהגדרות המכשיר ופעלו לפי ההנחיות. ודאו שיש מספיק סוללה במהלך העדכון.',ar:'وصّل الروبوت بتطبيق Roborock، وافتح إعدادات الجهاز وابحث عن تحديثات البرنامج واتبع التعليمات. تأكد من وجود شحن كافٍ أثناء التحديث.',en:'Connect the robot to the Roborock app, check device settings for firmware updates and follow the prompts. Keep enough battery charge during the update.'}},
 {id:'noise',q:{he:['למה הרובוט מרעיש','רעש חזק בזמן ניקוי','השואב עושה רעש','רובורוק מרעיש'],ar:['لماذا الروبوت يصدر صوت','الروبوت مزعج','صوت عالي عند التنظيف','ضجيج المكنسة'],en:['Why is robot noisy','Loud sound while cleaning','Vacuum makes noise','Unusual noise']},a:{he:'רעש חריג יכול להיגרם מלכלוך או מחפץ שנתקע במברשת או בגלגלים. עצרו את הרובוט, כבו אותו ובדקו לפי המדריך. אם הרעש ממשיך, פנו לתמיכה.',ar:'قد ينتج الصوت غير المعتاد عن أوساخ أو جسم عالق في الفرشاة أو العجلات. أوقف الروبوت وافحصه وفق الدليل. إذا استمر الصوت، تواصل مع الدعم.',en:'An unusual noise may come from debris caught in a brush or wheel. Stop and turn off the robot, then inspect it using the manual. Contact support if the issue continues.'}},
 {id:'obstacles',q:{he:['האם מזהה מכשולים','נתקע ברהיטים','איך נמנע ממכשולים','הרובוט מתנגש בחפצים'],ar:['هل يتجنب العوائق','يصطدم بالأثاث','تجنب العقبات','الروبوت عالق'],en:['Does it avoid obstacles','Bumping into furniture','Obstacle avoidance','Robot gets stuck']},a:{he:'Qrevo S כולל יכולות זיהוי מכשולים, אך לא כל חפץ יזוהה תמיד. מומלץ לפנות חפצים קטנים וכבלים מהרצפה לפני הניקוי.',ar:'يتضمن Qrevo S نظامًا لتجنّب العوائق، لكنه قد لا يكتشف كل جسم دائمًا. من الأفضل إزالة الأسلاك والأغراض الصغيرة من الأرض قبل التنظيف.',en:'The Qrevo S has obstacle-avoidance features, but it may not detect every object. Clear small items and cables from the floor before cleaning.'}},
 {id:'battery',q:{he:['כמה זמן סוללה מחזיקה','זמן עבודה של הרובוט','כמה זמן הוא עובד','סוללה נגמרת מהר'],ar:['كم تدوم البطارية','وقت تشغيل الروبوت','البطارية تنتهي بسرعة','مدة عمل الشحنة'],en:['How long does battery last','Battery runtime','Robot running time','Battery drains quickly']},a:{he:'משך העבודה בפועל תלוי במצב הניקוי, במשטח ובגודל האזור. אפשר לעקוב אחר מצב הסוללה דרך אפליקציית Roborock.',ar:'تختلف مدة التشغيل حسب وضع التنظيف ونوع الأرضية ومساحة المنزل. يمكنك متابعة مستوى البطارية في تطبيق Roborock.',en:'Actual runtime depends on cleaning mode, surface type and area size. You can monitor battery status in the Roborock app.'}},
 {id:'sleep',q:{he:['מה זה מצב שינה','הרובוט נכנס לשינה','איך מעירים את הרובוט','נורת הפעלה מהבהבת'],ar:['ما هو وضع السكون','الروبوت في وضع النوم','كيف ايقظ الروبوت','ضوء التشغيل يومض'],en:['What is sleep mode','Robot went to sleep','How to wake the robot','Power light blinking']},a:{he:'לאחר השהיה ממושכת הרובוט עשוי להיכנס למצב שינה. לחצו על אחד הכפתורים כדי להעיר אותו, או עיינו במדריך אם אינו מגיב.',ar:'بعد فترة من التوقف قد يدخل الروبوت في وضع السكون. اضغط على أحد الأزرار لإيقاظه، وراجع الدليل إذا لم يستجب.',en:'The robot may enter sleep mode after being paused for a while. Press a button to wake it, or consult the manual if it does not respond.'}},
 {id:'buy',q:{he:['כמה עולה המוצר','מה המחיר','אפשר להזמין','יש מלאי','איך קונים'],ar:['كم السعر','ما ثمن الجهاز','كيف اشتري','هل يوجد مخزون','اريد الطلب'],en:['How much does it cost','What is the price','Can I buy','Is it in stock','Place an order']},a:{he:'זהו אתר הדגמה בלבד ואין לנו מידע על מחיר, מלאי או הזמנות בזמן אמת. למידע עדכני בדקו אצל משווק מורשה.',ar:'هذا موقع تجريبي فقط ولا نملك معلومات فورية عن السعر أو المخزون أو الطلبات. راجع بائعًا معتمدًا للحصول على التفاصيل الحالية.',en:'This is only a demo website. We do not have live pricing, inventory or order information. Please check with an authorized retailer.'}},
 {id:'language',q:{he:['איזה שפות יש בצאט','אפשר לדבר בערבית','האם תומך באנגלית','שפה'],ar:['ما اللغات المدعومة','هل تتحدث العبرية','هل تتحدث الانجليزية','اللغة'],en:['What languages do you support','Can you speak Arabic','Do you speak Hebrew','Chat languages']},a:{he:'אפשר לשוחח איתי בעברית, בערבית ובאנגלית. בחרו שפה בתפריט הצ׳אט, או פשוט הקלידו בשפה הרצויה.',ar:'يمكنك التحدث معي بالعربية والعبرية والإنجليزية. اختر اللغة من قائمة المحادثة أو اكتب مباشرة باللغة التي تفضّلها.',en:'You can chat with me in English, Hebrew or Arabic. Choose a language in the chat menu, or simply type in your preferred language.'}},
 {id:'support',q:{he:['רוצה נציג אנושי','אפשר לדבר עם נציג','שירות לקוחות טלפוני','דבר עם בנאדם'],ar:['اريد موظف','التحدث مع ممثل خدمة','خدمة العملاء البشرية','تحويل لموظف'],en:['Talk to a human agent','Can I speak to support','Customer service representative','Transfer to agent']},a:{he:'בדמו הזה אין חיבור לנציג אנושי או למערכת שירות לקוחות אמיתית. זו תצוגת Frontend להדגמת ה־Widget בלבד.',ar:'هذه النسخة التجريبية لا تتصل بممثل دعم بشري أو بنظام خدمة عملاء حقيقي. إنها واجهة أمامية لعرض أداة المحادثة.',en:'This demo is not connected to a human support agent or real support system. It demonstrates the frontend chat widget only.'}}
];
const $=selector=>shadow.querySelector(selector);
let locale='he';
const readStorage=(k,fallback)=>{try{return JSON.parse(localStorage.getItem(k))??fallback}catch{return fallback}};
const writeStorage=(k,value)=>{try{localStorage.setItem(k,JSON.stringify(value))}catch{}};
const storedLang=readStorage('nova-lang',boot.cfg.initialLanguage);
locale=translations[storedLang]?storedLang:'he';
const historyKey=boot.cfg.id==='nova-roborock-qrevo-s'?'nova-chat-history':('nova-chat-history:'+boot.cfg.id);
let history=readStorage(historyKey,[]);
if(!Array.isArray(history)) history=[];
history=history.filter(m=>m&&typeof m.text==='string'&&['bot','user'].includes(m.who)).slice(-100);
const clean=(s)=>String(s).toLowerCase().normalize('NFKD').replace(/[\u0591-\u05c7\u064b-\u065f\u0670\u06d6-\u06ed]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ـ/g,'').replace(/wi[\s\-]?fi|וויפ[יי]|ווי\s?פיי|واي[\s\-]?فاي|وايفاي/g,' wifi ').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const stops=new Set('איך אני לי על יש אתה את עם למה של האם מה אפשר בבקשה היי שלום רוצה צריך צריכה שלחו תוכל אתה זה הוא היא גם אשר המוצר רובוט שואב מכשיר שלנו roborock qrevo s the a an is are can do does how i you my to of for in on it and your robot vacuum please what why want help me about with hi hello this that هل كيف من في على ما هو هي انا انت اريد ممكن لماذا اذا هل يمكن عن هذا جهاز روبوت عندي عندك اي شيء مرحبا شكرا'.split(' '));
const normToken=t=>{if(t==='wifi')return 'wifi';if(t.length<3)return t;if(/^[\u0590-\u05ff]+$/u.test(t)){if(t.startsWith('וה')&&t.length>5)t=t.slice(2);else if(/^[בלכהומש]/.test(t)&&t.length>4)t=t.slice(1);}if(/^[\u0600-\u06ff]+$/u.test(t)){if(t.startsWith('ال')&&t.length>4)t=t.slice(2);else if(/^[وبفل]/.test(t)&&t.length>5)t=t.slice(1);}return t;};
const tokens=(s)=>clean(s).split(/\s+/).filter(Boolean).map(normToken).filter(t=>t.length>1&&!stops.has(t));
const guessLang=(s)=>/[\u0600-\u06ff]/.test(s)?'ar':/[\u0590-\u05ff]/.test(s)?'he':/[a-z]/i.test(s)?'en':locale;
const tokenizeSet=(s)=>new Set(tokens(s));
const documents=(window.ROBOROCK_HE_QA||[]).map(({q,a})=>({q,a,ts:tokenizeSet(q)}));
const df=new Map();documents.forEach(x=>x.ts.forEach(t=>df.set(t,(df.get(t)||0)+1)));
function scoreSimilarity(querySet,docSet){if(!querySet.size||!docSet.size)return 0;let common=0,total=0;querySet.forEach(t=>{const idf=Math.log(1+(documents.length+1)/(1+(df.get(t)||80)));const weight=1+Math.min(2,idf/2);total+=weight;if(docSet.has(t))common+=weight;});const precision=common/total;const recall=common/(common+Math.max(1,docSet.size-querySet.size)*.25);return .75*precision+.25*Math.min(1,recall);}
function localMatch(query,lang){const querySet=tokenizeSet(query);const normalized=clean(query);if(!querySet.size&&normalized.length<2)return null;let best=null;let bestScore=0;for(const rec of faq){const examples=rec.q[lang]||rec.q.he;for(const p of examples){const pSet=tokenizeSet(p);const common=[...querySet].filter(t=>pSet.has(t)).length;const precision=common/Math.max(1,querySet.size);const recall=common/Math.max(1,pSet.size);let score=.74*precision+.26*recall;if(normalized===clean(p))score+=1;if(clean(p).length>=7&&normalized.includes(clean(p)))score+=.35;if(score>bestScore){bestScore=score;best=rec;}}}return bestScore>=.44?{answer:best.a[lang],src:'faq',score:bestScore}:null;}
function hebrewMatch(query){const qSet=tokenizeSet(query);if(!qSet.size)return null;let bestScore=0,best=null;for(const d of documents){const score=scoreSimilarity(qSet,d.ts);if(score>bestScore){bestScore=score;best=d;}}const threshold=qSet.size===1?.83:qSet.size===2?.71:.65;return bestScore>=threshold?{answer:best.a,src:'db',score:bestScore}:null;}
function refreshImported(){
 importedDocuments=(adminConfig?.knowledge||[]).map(x=>({q:x.title,a:x.description,lang:x.lang,ts:tokenizeSet(x.title)}));
}
function importedMatch(question,lang){
 const q=tokenizeSet(question);if(!q.size)return null;
 const normalized=clean(question);let best=null,high=0;
 for(const d of importedDocuments){if(d.lang!==lang)continue;
  const intersection=[...q].filter(w=>d.ts.has(w)).length;
  const precision=intersection/q.size;
  const recall=intersection/Math.max(1,d.ts.size);
  let score=.78*precision+.22*recall;
  if(normalized===clean(d.q))score=2;
  if(score>high){high=score;best=d;}
 }
 const cutoff=q.size===1?.95:q.size===2?.82:.73;
 return best&&high>=cutoff?{answer:best.a,src:'db',score:high}:null;
}
function activeRule(){return adminConfig&&configStore?.matchedRule(adminConfig,location);}
function applyAdminTheme(){
 if(!adminConfig)return;
 const d=adminConfig.design;
 const root=$('#chatRoot');if(!root)return;
 root.style.setProperty('--nova-admin-accent',d.color);
 root.style.insetInlineEnd='auto';root.style.insetInlineStart='auto';
 root.style.right=d.position==='right'?'27px':'auto';
 root.style.left=d.position==='left'?'27px':'auto';
 const panel=$('#chatPanel');
 if(panel){panel.style.insetInlineEnd='auto';panel.style.insetInlineStart='auto';
  panel.style.right=d.position==='right'?'0':'auto';panel.style.left=d.position==='left'?'0':'auto';}
 let theme=shadow.getElementById('novaAdminStyle');
 if(!theme){theme=document.createElement('style');theme.id='novaAdminStyle';theme.textContent=`
  .chat-launcher,.chat-composer button,.lead-trigger,.lead-submit{background:var(--nova-admin-accent)!important;border-color:var(--nova-admin-accent)!important}
  .chat-header{background:linear-gradient(120deg,var(--nova-admin-accent),color-mix(in srgb,var(--nova-admin-accent),white 18%))!important}
  .chat-item.user .bubble{background:var(--nova-admin-accent)!important}
  .suggestion{color:var(--nova-admin-accent)!important}
  .chat-root input:focus,.chat-root textarea:focus{border-color:var(--nova-admin-accent)!important}
  `;shadow.appendChild(theme);}
 const title=shadow.querySelector('[data-i18n="agentTitle"]');if(title)title.textContent=d.name;
 const launcher=shadow.querySelector('[data-i18n="launcherLabel"]');if(launcher)launcher.textContent=d.launcher[locale]||translations[locale].launcherLabel;
 const avatar=shadow.querySelector('.chat-avatar');
 if(avatar){let logo=avatar.querySelector('.admin-logo');
  if(d.logo){if(!logo){logo=document.createElement('img');logo.className='admin-logo';logo.style.cssText='width:100%;height:100%;object-fit:contain;border-radius:12px;padding:4px';avatar.append(logo);}logo.src=d.logo;
   const svg=avatar.querySelector('svg');if(svg)svg.style.display='none';
  }else{logo?.remove();const svg=avatar.querySelector('svg');if(svg)svg.style.display='';}
 }
 const rule=activeRule();root.style.display=(d.visible&&(!rule||rule.visible))?'':'none';
 if(history.length&&history[0].welcome){
   const text=d.welcome[history[0].lang]||translations[history[0].lang]?.welcome;
   if(text&&history[0].text!==text){history[0].text=text;save();renderHistory();}
 }
}
function syncConfig(cfg){adminConfig=configStore?configStore.normalize(cfg):null;refreshImported();applyAdminTheme();renderSuggestions();}
refreshImported();
window.addEventListener('hashchange',()=>{applyAdminTheme();renderSuggestions();});
window.addEventListener('storage',e=>{if(e.key===configStore?.KEY)syncConfig(configStore.load());});
window.addEventListener('nova-admin-config-changed',e=>syncConfig(e.detail));
window.addEventListener('message',e=>{if(e.source!==window.parent||!e.data||e.data.type!=='nova-widget-preview')return;
  if(e.origin!==location.origin&&e.origin!=='null')return;
  syncConfig(e.data.state);
});
function answerQuestion(raw,lang){const s=clean(raw);if(!s)return {answer:translations[lang].fallback,src:'unknown'};
if(/^(שלום|היי|הי|בוקר טוב|ערב טוב|مرحبا|اهلا|السلام عليكم|hello|hi|hey)[ !?]*$/i.test(s))return {answer:translations[lang].greet,src:'faq'};
if(/^(תודה|תודה רבה|شكرا|شكرا جزيلا|thanks|thank you)[ !?]*$/i.test(s))return {answer:translations[lang].thanks,src:'faq'};
if(/(?:נציג|אדם אמיתי|לחזור אלי|يحكي معي موظف|موظف|ممثل خدمة|اتصلوا بي|agent|human support|representative|callback|call me back)/i.test(raw))return {answer:translations[lang].leadAskHuman,src:'request'};
 const custom=importedMatch(raw,lang);if(custom)return custom;
 const local=localMatch(raw,lang);if(local&&(local.score>=.7||lang!=='he'))return local;
if(lang==='he'){const db=hebrewMatch(raw);if(db)return db;}
if(local)return local;
return {answer:translations[lang].fallback,src:'unknown'};
}
function setLocale(next, fromSite=false){
 if(!translations[next])return;
 locale=next;
 host.lang=next;
 const chatRoot=$('#chatRoot'); chatRoot.dir=next==='en'?'ltr':'rtl';
 $('#chatLanguage').value=next;
 for(const node of shadow.querySelectorAll('[data-i18n]')){
  const key=node.dataset.i18n;if(translations[next][key]!==undefined)node.textContent=translations[next][key];
 }
 for(const node of shadow.querySelectorAll('[data-i18n-html]')){
  const key=node.dataset.i18nHtml;if(translations[next][key]!==undefined)node.innerHTML=translations[next][key];
 }
 for(const node of shadow.querySelectorAll('[data-i18n-title]')){
  const key=node.dataset.i18nTitle;if(translations[next][key])node.title=translations[next][key];
 }
 $('#chatInput').placeholder=translations[next].chatPlaceholder;
 $('#chatInput').dir=next==='en'?'ltr':'rtl';
 writeStorage('nova-lang',next);
 if(!fromSite)window.NovaSite?.setLanguage(next,true);
 renderSuggestions();
 if(!history.length||(history.length===1&&history[0].welcome)){history=[welcomeMessage()];save();}
 renderHistory();
 applyAdminTheme();
}
const welcomeMessage=()=>({who:'bot',lang:locale,text:adminConfig?.design?.welcome?.[locale]||translations[locale].welcome,time:Date.now(),welcome:true,src:'faq'});
function save(){writeStorage(historyKey,history.slice(-90));}
function renderSuggestions(){const node=$('#chatSuggestions');node.replaceChildren();const rule=activeRule();const proposed=rule?.suggestions?.[locale];const chips=Array.isArray(proposed)&&proposed.length?proposed:translations[locale].suggestions;chips.forEach(text=>{const btn=document.createElement('button');btn.type='button';btn.className='suggestion';btn.textContent=text;btn.addEventListener('click',()=>sendMessage(text));node.appendChild(btn);});}
function messageNode(m){const item=document.createElement('div');item.className='chat-item '+m.who;const avatar=document.createElement('span');avatar.className='msg-avatar';avatar.textContent='✦';const body=document.createElement('div');body.className='msg-body';const b=document.createElement('div');b.className='bubble';b.dir=m.lang==='en'?'ltr':'rtl';b.textContent=m.text;const meta=document.createElement('div');meta.className='msg-meta';const time=document.createElement('span');try{time.textContent=new Date(m.time).toLocaleTimeString(m.lang==='en'?'en-US':m.lang==='ar'?'ar':'he-IL',{hour:'2-digit',minute:'2-digit'});}catch{time.textContent='';}meta.append(time);if(m.who==='bot'&&m.src&&m.src!=='welcome'){const source=document.createElement('span');source.className='msg-src';source.textContent=(translations[m.lang]||translations[locale])[m.src==='db'?'fromDb':m.src==='unknown'?'unknownSrc':m.src==='leadSaved'?'leadSrc':'fromFaq'];meta.appendChild(source);}body.append(b,meta);
 if(m.who==='bot' && (m.src==='unknown'||m.src==='request') && !m.leadCaptured){
   const contactBtn=document.createElement('button');contactBtn.type='button';contactBtn.className='lead-trigger';
   contactBtn.textContent='☎  '+(translations[m.lang]||translations[locale]).leadCta;
   contactBtn.addEventListener('click',()=>openLeadForm(m));body.appendChild(contactBtn);
 }
 if(m.who==='bot' && m.src==='leadSaved'){
   const downloadBtn=document.createElement('button');downloadBtn.type='button';downloadBtn.className='lead-export-btn';
   downloadBtn.textContent='↓  '+(translations[m.lang]||translations[locale]).leadDownload;
   downloadBtn.addEventListener('click',exportLeads);body.appendChild(downloadBtn);
 }
 item.append(avatar,body);return item;}
function renderHistory(){const parent=$('#chatMessages');parent.replaceChildren();const date=document.createElement('div');date.className='chat-date';date.textContent=translations[locale].chatToday;parent.appendChild(date);history.forEach(x=>parent.appendChild(messageNode(x)));scrollBottom();}
// Frontend demonstration: requests are stored locally only; never submit to a remote server.
const leadKey=boot.cfg.id==='nova-roborock-qrevo-s'?'nova-demo-callbacks-v1':('nova-demo-callbacks-v1:'+boot.cfg.id);
function fieldNode(label,placeholder,type,name,required=false){
 const wrapper=document.createElement('label');wrapper.className='lead-field';
 const caption=document.createElement('span');caption.textContent=label;
 const control=(name==='issue'?document.createElement('textarea'):document.createElement('input'));
 if(name!=='issue')control.type=type;
 control.name=name;control.placeholder=placeholder;control.autocomplete='off';
 if(name==='name')control.maxLength=80;
 if(name==='phone')control.maxLength=30;
 if(name==='email')control.maxLength=120;
 if(name==='issue')control.maxLength=500;
 control.required=required;
 wrapper.append(caption,control);
 return wrapper;
}
function openLeadForm(message){
 const t=translations[message.lang]||translations[locale];
 const parent=$('#chatMessages');
 const old=parent.querySelector('#leadCard');if(old)old.remove();
 const card=document.createElement('section');card.id='leadCard';card.className='lead-card';
 card.dir=message.lang==='en'?'ltr':'rtl';card.lang=message.lang;
 const title=document.createElement('h3');title.textContent=t.leadHeading;
 const intro=document.createElement('p');intro.textContent=t.leadIntro;
 const form=document.createElement('form');form.id='leadForm';form.noValidate=true;
 const name=fieldNode(t.leadName,t.leadNamePlaceholder,'text','name',true);
 const row=document.createElement('div');row.className='lead-field-row';
 const phone=fieldNode(t.leadPhone,t.leadPhonePlaceholder,'tel','phone');
 const email=fieldNode(t.leadEmail,t.leadEmailPlaceholder,'email','email');
 row.append(phone,email);
 const issue=fieldNode(t.leadIssue,t.leadIssuePlaceholder,'text','issue');
 let question='';
 const msgIndex=history.indexOf(message);
 for(let i=msgIndex-1;i>=0;i--){if(history[i].who==='user'){question=history[i].text;break;}}
 issue.querySelector('textarea').value=question;
 const privacy=document.createElement('p');privacy.className='lead-privacy';privacy.textContent=t.leadPrivacy;
 const consent=document.createElement('label');consent.className='lead-consent';
 const ck=document.createElement('input');ck.type='checkbox';ck.name='consent';ck.required=true;
 const agree=document.createElement('span');agree.textContent=t.leadConsent;consent.append(ck,agree);
 const error=document.createElement('p');error.className='lead-error';error.setAttribute('role','alert');error.hidden=true;
 const actions=document.createElement('div');actions.className='lead-actions';
 const submit=document.createElement('button');submit.type='submit';submit.className='lead-submit';submit.textContent=t.leadSave;
 const cancel=document.createElement('button');cancel.type='button';cancel.className='lead-cancel';cancel.textContent=t.leadCancel;
 cancel.addEventListener('click',()=>{card.remove();});actions.append(submit,cancel);
 form.append(name,row,issue,consent,privacy,error,actions);
 form.addEventListener('submit',(e)=>{
   e.preventDefault();
   const data=new FormData(form);
   const customer=String(data.get('name')||'').trim();
   const phoneNumber=String(data.get('phone')||'').trim();
   const emailAddress=String(data.get('email')||'').trim();
   const issueText=String(data.get('issue')||'').trim();
   const fail=(str)=>{error.hidden=false;error.textContent=str;scrollBottom();};
   if(!customer||(!phoneNumber&&!emailAddress)||!ck.checked){fail(t.leadError);return;}
   if(phoneNumber&&phoneNumber.replace(/\D/g,'').length<7){fail(t.leadInvalidPhone);return;}
   if(emailAddress&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress)){fail(t.leadInvalidEmail);return;}
   const leads=readStorage(leadKey,[]);const saved=Array.isArray(leads)?leads:[];
   saved.push({id:'DEMO-'+Date.now().toString(36).toUpperCase(),created_at:new Date().toISOString(),language:message.lang,customer,phone:phoneNumber,email:emailAddress,question:issueText,status:'local-demo-only'});
   try{localStorage.setItem(leadKey,JSON.stringify(saved.slice(-100)));}
   catch{fail(t.leadExportEmpty);return;}
   message.leadCaptured=true;
   history.push({who:'bot',lang:message.lang,text:t.leadSuccess,time:Date.now(),src:'leadSaved'});
   save();renderHistory();
 });
 card.append(title,intro,form);parent.appendChild(card);
 scrollBottom();
 card.querySelector('[name=name]').focus({preventScroll:true});
}
function exportLeads(){
 const leads=readStorage(leadKey,[]);
 if(!Array.isArray(leads)||!leads.length){alert(translations[locale].leadExportEmpty);return;}
 const headers=['id','created_at','language','customer','phone','email','question','status'];
 const csv=[headers.join(','),...leads.map(lead=>headers.map(k=>{
   const value=String(lead[k]??'');
   // Prevent spreadsheet formula injection when exported values start with a formula sigil.
   const safe=/^[\s]*[=+\-@]/.test(value)?"'"+value:value;
   return '"'+safe.replace(/"/g,'""')+'"';
 }).join(','))].join('\r\n');
 const blob=new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'});
 const url=URL.createObjectURL(blob);const link=document.createElement('a');
 link.href=url;link.download='NOVA_HOME_demo_callback_requests.csv';
 document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1200);
}
function scrollBottom(){const container=$('#chatMessages');requestAnimationFrame(()=>container.scrollTop=container.scrollHeight);}
function showTyping(){const row=document.createElement('div');row.id='typingIndicator';row.className='chat-item bot';const avatar=document.createElement('span');avatar.className='msg-avatar';avatar.textContent='✦';const bubble=document.createElement('div');bubble.className='bubble';for(let i=0;i<3;i++){const dot=document.createElement('span');dot.className='typing-dot';bubble.append(dot);}row.append(avatar,bubble);$('#chatMessages').append(row);scrollBottom();}
let isAnswering=false;
function sendMessage(raw){const text=String(raw||'').trim().slice(0,500);if(!text||isAnswering)return;$('#chatInput').value='';const detected=guessLang(text);history.push({who:'user',lang:detected,text,time:Date.now()});save();renderHistory();isAnswering=true;showTyping();const result=answerQuestion(text,detected);setTimeout(()=>{shadow.getElementById('typingIndicator')?.remove();history.push({who:'bot',lang:detected,text:result.answer,time:Date.now(),src:result.src});save();renderHistory();isAnswering=false;},420+Math.min(280,text.length*8));}
function openChat(){const panel=$('#chatPanel');panel.hidden=false;$('#chatLauncher').hidden=true;$('#chatLauncher').setAttribute('aria-expanded','true');host.classList.add('chat-is-open');setTimeout(()=>$('#chatInput').focus(),60);scrollBottom();}
function closeChat(){const panel=$('#chatPanel');panel.hidden=true;$('#chatLauncher').hidden=false;$('#chatLauncher').setAttribute('aria-expanded','false');host.classList.remove('chat-is-open');$('#chatLauncher').focus();}
if(!history.length)history=[welcomeMessage()];
$('#chatLanguage').addEventListener('change',e=>setLocale(e.target.value));
$('#chatLauncher').addEventListener('click',openChat);
$('#closeChatBtn').addEventListener('click',closeChat);
$('#clearChatBtn').addEventListener('click',()=>{history=[welcomeMessage()];save();renderHistory();});
$('#chatForm').addEventListener('submit',e=>{e.preventDefault();sendMessage($('#chatInput').value);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#chatPanel').hidden)closeChat();});
window.SupportChat={
 open:openChat,
 close:closeChat,
 setLanguage:(value,fromSite=false)=>setLocale(value,fromSite),
 ask:(question)=>{openChat();sendMessage(question);},
 clear:()=>{$('#clearChatBtn').click();}
};
let initialLocale=window.NovaSite?.getLanguage()||locale;
setLocale(['he','ar','en'].includes(initialLocale)?initialLocale:locale,true);
syncConfig(adminConfig);

})();
