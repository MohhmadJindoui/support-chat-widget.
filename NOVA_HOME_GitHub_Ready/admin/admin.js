/* NOVA HOME Widget Studio — frontend Admin demo. No server, accounts or live AI. */
(()=>{'use strict';
const store=window.NovaConfigStore;
let state=store.load(),dirty=false,view='overview',selectedRule=state.rules[0]?.id||null,designLang='he',ruleLang='he',query='',filterLang='all';
const $=sel=>document.querySelector(sel);
const $$=sel=>[...document.querySelectorAll(sel)];
const short=(v,n=100)=>String(v||'').slice(0,n);
const detectedLang=s=>/[\u0600-\u06ff]/.test(s)?'ar':/[\u0590-\u05ff]/.test(s)?'he':'en';
const cleanTitle=s=>String(s||'').trim().replace(/^\uFEFF/,'');
function notice(str,isError=false){const t=$('#toast');t.textContent=str;t.style.background=isError?'#932d50':'#252841';t.classList.add('show');clearTimeout(notice.timer);notice.timer=setTimeout(()=>t.classList.remove('show'),3900);}
function markDirty(){dirty=true;$('#saveIndicator').textContent='● שינויים שלא נשמרו';$('#saveIndicator').classList.add('dirty');updateStats();sendPreview();}
function markSaved(){dirty=false;$('#saveIndicator').textContent='● כל השינויים שמורים';$('#saveIndicator').classList.remove('dirty');}
function saveAll(){try{state=store.save(state);markSaved();sendPreview();notice('ההגדרות נשמרו בדפדפן, וה־Widget עודכן.');}catch(e){notice('לא ניתן לשמור: האחסון המקומי מלא או חסום. נסו לצמצם את מספר הרשומות.',true);}}
function changeView(name){if(!['overview','knowledge','design','rules','leads'].includes(name))return;view=name;
 $$('.view').forEach(v=>v.classList.toggle('active',v.id==='view-'+name));
 $$('.nav-item').forEach(n=>n.classList.toggle('active',n.dataset.view===name));
 $('#currentPage').textContent={overview:'סקירה כללית',knowledge:'מאגר ידע',design:'עיצוב ה־Widget',rules:'חוקים לפי עמוד',leads:'פניות לקוחות'}[name];
 $('#sidebar').classList.remove('open');window.scrollTo(0,0);
 if(name==='design'){renderDesign();setTimeout(()=>sendPreview(true),550);}
 if(name==='knowledge')renderKnowledge();if(name==='rules')renderRuleEditor();if(name==='leads')renderLeads();
}
$$('.nav-item').forEach(btn=>btn.addEventListener('click',()=>changeView(btn.dataset.view)));
$$('[data-go]').forEach(btn=>btn.addEventListener('click',()=>changeView(btn.dataset.go)));
$('#menuToggle').onclick=()=>$('#sidebar').classList.toggle('open');
$('#saveAll').onclick=saveAll;
function updateStats(){const total=3358+state.knowledge.length;
 $('#statsImported').textContent=state.knowledge.length.toLocaleString('en-US');
 $('#statsRules').textContent=state.rules.filter(r=>r.enabled).length;
 $('#navKnowledgeCount').textContent=total.toLocaleString('en-US');
 $('#statsLeads').textContent=readLeads().length;
 $('#knowledgeBadge').textContent=state.knowledge.length.toLocaleString('en-US');
}
function renderMock(){
 const d=state.design;const mock=$('#previewMock');if(!mock)return;
 mock.style.setProperty('--sample-color',d.color);
 mock.classList.toggle('mock-left',d.position==='left');mock.classList.toggle('mock-hidden',!d.visible);
 $('#mockName').textContent=d.name;
 $('#mockWelcome').textContent=d.welcome[designLang]||'';
 $('#mockWelcome').dir=designLang==='en'?'ltr':'rtl';
 $('#mockLauncherText').textContent=d.launcher[designLang]||'';
 $('#mockChip').textContent=state.rules[0]?.suggestions?.[designLang]?.[0]||'';
 if(d.logo){$('#mockAvatar').textContent='';let img=$('#mockAvatar img');if(!img){img=document.createElement('img');img.style.cssText='width:100%;height:100%;object-fit:contain;border-radius:10px';$('#mockAvatar').append(img)}img.src=d.logo;}
 else{$('#mockAvatar').replaceChildren();$('#mockAvatar').textContent='✦';}
}
function sendPreview(open=false){renderMock();const frame=$('#sitePreview');const win=frame?.contentWindow;if(!win)return;
 try{win.postMessage({type:'nova-widget-preview',state},'*');if(open)win.SupportChat?.open();}catch{}
}
$('#sitePreview').addEventListener('load',()=>setTimeout(()=>sendPreview(true),700));
$('#reopenPreview').onclick=()=>{const box=$('.preview-browser');const showing=box.classList.toggle('show-site');$('#reopenPreview').textContent=showing?'◉ חזרה לתצוגה המהירה':'◉ מעבר לתצוגת האתר האמיתי';if(showing)sendPreview(true);};
/* Appearance */
function renderDesign(){const d=state.design;$('#designName').value=d.name;$('#designColor').value=d.color;$('#designColorText').value=d.color;$('#designVisible').checked=d.visible;
 $$('.position-choice').forEach(b=>b.classList.toggle('active',b.dataset.position===d.position));renderDesignLang();}
function renderDesignLang(){const d=state.design;$('#designLauncher').value=d.launcher[designLang]||'';$('#designWelcome').value=d.welcome[designLang]||'';renderMock();$$('#designLangTabs .tab').forEach(b=>b.classList.toggle('active',b.dataset.lang===designLang));
 $('#designLauncher').dir=designLang==='en'?'ltr':'rtl';$('#designWelcome').dir=designLang==='en'?'ltr':'rtl';}
function newColor(c){if(!/^#[0-9a-f]{6}$/i.test(c))return;state.design.color=c;$('#designColor').value=c;$('#designColorText').value=c;markDirty();}
$('#designColor').addEventListener('input',e=>newColor(e.target.value));
$('#designColorText').addEventListener('change',e=>{if(/^#[0-9a-f]{6}$/i.test(e.target.value))newColor(e.target.value);else renderDesign();});
$$('.swatch').forEach(b=>b.onclick=()=>newColor(b.dataset.color));
$('#designName').addEventListener('input',e=>{state.design.name=short(e.target.value,60);markDirty();});
$('#designVisible').addEventListener('change',e=>{state.design.visible=e.target.checked;markDirty();});
$$('.position-choice').forEach(b=>b.onclick=()=>{state.design.position=b.dataset.position;renderDesign();markDirty();});
$$('#designLangTabs .tab').forEach(b=>b.onclick=()=>{designLang=b.dataset.lang;renderDesignLang();});
$('#designLauncher').addEventListener('input',e=>{state.design.launcher[designLang]=short(e.target.value,65);markDirty();});
$('#designWelcome').addEventListener('input',e=>{state.design.welcome[designLang]=short(e.target.value,500);markDirty();});
$('#designLogo').addEventListener('change',async e=>{
 const f=e.target.files[0];if(!f)return;
 if(f.size>150000||!['image/png','image/jpeg','image/webp'].includes(f.type)){notice('יש לבחור תמונת PNG/JPEG/WebP שגודלה עד 150KB.',true);e.target.value='';return;}
 const r=new FileReader();r.onload=()=>{state.design.logo=r.result;markDirty();notice('הלוגו נוסף לתצוגה. שמרו כדי לפרסם אותו.');};r.readAsDataURL(f);
});
$('#removeLogo').onclick=()=>{state.design.logo='';$('#designLogo').value='';markDirty();notice('הלוגו המותאם הוסר מהתצוגה.');};
/* page rules */
function getRule(){return state.rules.find(x=>x.id===selectedRule)||null;}
function renderRuleList(){const list=$('#rulesList');list.replaceChildren();state.rules.forEach(r=>{
 const b=document.createElement('button');b.className='rule-list-item'+(r.id===selectedRule?' active':'');b.type='button';
 const icon=document.createElement('span');icon.className='rule-icon';icon.textContent='⌗';
 const info=document.createElement('span');const strong=document.createElement('strong');strong.textContent=r.name;const small=document.createElement('small');small.textContent=r.pattern;info.append(strong,small);
 const status=document.createElement('span');status.className=r.enabled?'':'inactive';status.textContent=r.enabled?'פעיל':'כבוי';
 b.append(icon,info,status);b.onclick=()=>{selectedRule=r.id;ruleLang='he';renderRuleEditor();};list.append(b);
 });}
function renderRuleEditor(){renderRuleList();const r=getRule();if(!r)return;$('#ruleName').value=r.name;
 const preset=$('#rulePreset');const listed=[...preset.options].some(o=>o.value===r.pattern&&o.value!=='custom');preset.value=listed?r.pattern:'custom';
 $('#customPatternRow').hidden=listed;$('#rulePattern').value=r.pattern;$('#ruleEnabled').checked=r.enabled;$('#ruleVisible').checked=r.visible;renderRuleLang();}
function renderRuleLang(){const r=getRule();if(!r)return;$('#ruleSuggestions').value=(r.suggestions[ruleLang]||[]).join('\n');
 $('#ruleSuggestions').dir=ruleLang==='en'?'ltr':'rtl';$$('#ruleLangTabs .tab').forEach(x=>x.classList.toggle('active',x.dataset.lang===ruleLang));}
function flushRuleText(){const r=getRule();if(!r)return;r.suggestions[ruleLang]=$('#ruleSuggestions').value.split(/\r?\n/).map(x=>short(x.trim(),130)).filter(Boolean).slice(0,8);}
$$('#ruleLangTabs .tab').forEach(b=>b.onclick=()=>{flushRuleText();ruleLang=b.dataset.lang;renderRuleLang();markDirty();});
$('#rulePreset').onchange=e=>{const custom=e.target.value==='custom';$('#customPatternRow').hidden=!custom;if(!custom)$('#rulePattern').value=e.target.value;};
$('#addRule').onclick=()=>{flushRuleText();const id='rule-'+Date.now().toString(36);state.rules.unshift({id,name:'חוק חדש',pattern:'*',enabled:true,visible:true,suggestions:{he:[],ar:[],en:[]}});selectedRule=id;ruleLang='he';renderRuleEditor();markDirty();changeView('rules');};
$('#saveRule').onclick=()=>{flushRuleText();const r=getRule();if(!r)return;r.name=short($('#ruleName').value.trim(),90)||'חוק חדש';r.pattern=short($('#rulePreset').value==='custom'?$('#rulePattern').value.trim():$('#rulePreset').value,180)||'*';r.enabled=$('#ruleEnabled').checked;r.visible=$('#ruleVisible').checked;renderRuleEditor();markDirty();notice('החוק עודכן בטיוטה. לחצו על שמור שינויים לפרסום.');};
$('#deleteRule').onclick=()=>{if(!getRule()||!confirm('למחוק את החוק שנבחר?'))return;state.rules=state.rules.filter(r=>r.id!==selectedRule);selectedRule=state.rules[0]?.id||null;renderRuleEditor();markDirty();};
/* files + Q&A */
function qrecord(title,description,source,lang){title=cleanTitle(title);description=cleanTitle(description);
 if(!title||!description)return null;
 return {id:'q-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8),title:short(title,320),description:short(description,2400),lang:lang||detectedLang(title),source:short(source||'ייבוא',150)};
}
function normalizeHeaders(row){return row.map(c=>String(c||'').trim().toLowerCase().replace(/[\s_\-]/g,''));}
function rowsToQA(table,filename){if(!table.length)return[];const headers=normalizeHeaders(table[0]);
 const ti=headers.findIndex(x=>['title','question','שאלה','عنوان','السؤال'].includes(x));const di=headers.findIndex(x=>['description','answer','תשובה','الإجابة','جواب'].includes(x));
 const titleIndex=ti>=0?ti:0,descIndex=di>=0?di:1;const hasHeader=ti>=0&&di>=0;
 if(!hasHeader&&table[0].length<2)return[];
 return table.slice(hasHeader?1:0).map(row=>qrecord(row[titleIndex],row[descIndex],filename)).filter(Boolean);
}
function parseCSV(text){const first=text.replace(/^\uFEFF/,'').split(/\r?\n/)[0];const delim=['\t',';',','].sort((a,b)=>first.split(b).length-first.split(a).length)[0];let rows=[],row=[],cell='',quote=false;
 text=text.replace(/^\uFEFF/,'');for(let i=0;i<text.length;i++){const c=text[i];if(quote){if(c==='"'&&text[i+1]==='"'){cell+='"';i++;}else if(c==='"')quote=false;else cell+=c;}
 else if(c==='"')quote=true;else if(c===delim){row.push(cell);cell='';}else if(c==='\n'){row.push(cell.replace(/\r$/,''));if(row.some(v=>v.trim()))rows.push(row);row=[];cell='';}else cell+=c;
 }row.push(cell.replace(/\r$/,''));if(row.some(v=>v.trim()))rows.push(row);return rows;}
async function unzipEntries(buffer,names){const dv=new DataView(buffer),len=buffer.byteLength;let end=-1;
 for(let p=len-22;p>=Math.max(0,len-65557);p--){if(dv.getUint32(p,true)===0x06054b50){end=p;break;}}
 if(end<0)throw Error('קובץ ZIP/XLSX לא תקין.');
 const count=dv.getUint16(end+10,true),central=dv.getUint32(end+16,true);
 if(count>5000)throw Error('מספר קבצים חריג.');let pos=central,found=new Map(),decoder=new TextDecoder();
 for(let i=0;i<count;i++){
  if(dv.getUint32(pos,true)!==0x02014b50)break;
  const method=dv.getUint16(pos+10,true),compressed=dv.getUint32(pos+20,true),uncompressed=dv.getUint32(pos+24,true),nameLen=dv.getUint16(pos+28,true),extra=dv.getUint16(pos+30,true),comment=dv.getUint16(pos+32,true),off=dv.getUint32(pos+42,true),name=decoder.decode(new Uint8Array(buffer,pos+46,nameLen));
  if(names.some(n=>n===name)||(name.startsWith('xl/worksheets/')&&name.endsWith('.xml'))){
   if(uncompressed>12000000)throw Error('הקובץ גדול מדי לעיבוד בדפדפן.');
   if(dv.getUint32(off,true)!==0x04034b50)throw Error('שגיאה בכותרת ZIP.');
   const start=off+30+dv.getUint16(off+26,true)+dv.getUint16(off+28,true);
   const bytes=new Uint8Array(buffer,start,compressed),raw=new Uint8Array(bytes);
   let result;if(method===0)result=raw;else if(method===8){
    if(!('DecompressionStream' in window))throw Error('הדפדפן אינו תומך בפתיחת XLSX; ניתן לשמור CSV.');
    const stream=new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    result=new Uint8Array(await new Response(stream).arrayBuffer());
   }else throw Error('שיטת הדחיסה של הקובץ אינה נתמכת.');
   found.set(name,decoder.decode(result));
  }
  pos+=46+nameLen+extra+comment;
 }return found;
}
function xmlDoc(txt){const doc=new DOMParser().parseFromString(txt,'application/xml');if(doc.querySelector('parsererror'))throw Error('נתוני XML אינם תקינים.');return doc;}
async function parseXLSX(file){const entries=await unzipEntries(await file.arrayBuffer(),['xl/sharedStrings.xml','xl/workbook.xml','xl/_rels/workbook.xml.rels']);
 let sheet=entries.get('xl/worksheets/sheet1.xml');if(!sheet){const key=[...entries.keys()].find(x=>x.startsWith('xl/worksheets/'));sheet=entries.get(key);}if(!sheet)throw Error('לא נמצא גיליון נתונים בקובץ.');
 const shared=[];if(entries.has('xl/sharedStrings.xml')){const doc=xmlDoc(entries.get('xl/sharedStrings.xml'));for(const si of doc.getElementsByTagNameNS('*','si'))shared.push(si.textContent||'');}
 const xml=xmlDoc(sheet),table=[];
 for(const r of xml.getElementsByTagNameNS('*','row')){const arr=[];
  for(const c of r.getElementsByTagNameNS('*','c')){
   const ref=c.getAttribute('r')||'';const letters=ref.match(/^[A-Z]+/i)?.[0]||'A';let ci=0;for(const letter of letters.toUpperCase())ci=ci*26+letter.charCodeAt(0)-64;ci--;
   if(ci>100)continue;const ty=c.getAttribute('t');let val='';
   if(ty==='inlineStr')val=c.getElementsByTagNameNS('*','is')[0]?.textContent||'';
   else{const v=c.getElementsByTagNameNS('*','v')[0]?.textContent||'';val=ty==='s'?shared[Number(v)]??'':v;}
   arr[ci]=val;
  }if(arr.some(v=>String(v||'').trim()))table.push(arr.map(x=>x||''));
 }return table;
}
function fromText(text,filename){let lines=text.replace(/\r/g,'').split('\n').map(x=>x.trim()).filter(Boolean),qas=[];
 for(let i=0;i<lines.length-1;i++){
  const q=lines[i].match(/^(?:Q|Question|שאלה|سؤال)\s*[:：]\s*(.+)$/i);
  const a=lines[i+1].match(/^(?:A|Answer|תשובה|جواب)\s*[:：]\s*(.+)$/i);
  if(q&&a){qas.push(qrecord(q[1],a[1],filename));i++;}
 }
 if(qas.length)return qas;
 const paragraphs=text.replace(/\r/g,'').split(/\n\s*\n/).map(x=>x.trim().replace(/\s+/g,' ')).filter(x=>x.length>=35);
 return paragraphs.slice(0,500).map(p=>qrecord(p.slice(0,Math.min(130,p.indexOf('.')>15?p.indexOf('.')+1:110)),p,filename)).filter(Boolean);
}
async function parseDOCX(file){const entries=await unzipEntries(await file.arrayBuffer(),['word/document.xml']);
 if(!entries.get('word/document.xml'))throw Error('לא נמצא תוכן DOCX תקין.');const doc=xmlDoc(entries.get('word/document.xml'));const ps=[...doc.getElementsByTagNameNS('*','p')];
 return ps.map(p=>[...p.getElementsByTagNameNS('*','t')].map(x=>x.textContent||'').join('')).join('\n\n');
}
async function readImport(file){if(file.size>10000000)throw Error('קובץ גדול מדי (מעל 10MB).');const ext=file.name.split('.').pop().toLowerCase();
 if(ext==='xlsx')return rowsToQA(await parseXLSX(file),file.name);
 if(ext==='csv')return rowsToQA(parseCSV(await file.text()),file.name);
 if(ext==='json'){const x=JSON.parse(await file.text());const rows=Array.isArray(x)?x:(x.rows||x.qa||[]);
  return rows.map(v=>{if(Array.isArray(v))return qrecord(v[0],v[1],file.name);
   return qrecord(v.Title||v.title||v.q||v.question,v.Description||v.description||v.a||v.answer,file.name,v.lang||v.language);
  }).filter(Boolean);
 }
 if(ext==='txt')return fromText(await file.text(),file.name);
 if(ext==='docx')return fromText(await parseDOCX(file),file.name);
 throw Error('פורמט לא נתמך.');
}
$('#knowledgeFile').addEventListener('change',async e=>{
 const file=e.target.files?.[0];if(!file)return;
 const msg=$('#importMessage');msg.className='import-note';msg.textContent='קורא את הקובץ '+file.name+'…';
 try{const rows=await readImport(file);if(!rows.length)throw Error('לא נמצאו זוגות Title/Description או פסקאות מתאימות.');
  const existing=new Set(state.knowledge.map(x=>x.lang+'|'+x.title.trim().toLowerCase()));
  let added=0;for(const r of rows){const key=r.lang+'|'+r.title.trim().toLowerCase();if(existing.has(key))continue;
    if(state.knowledge.length>=8500)break;state.knowledge.push(r);added++;existing.add(key);
  }
  state.sources.push({name:file.name,count:added,date:new Date().toLocaleDateString('he-IL')});
  markDirty();renderKnowledge();msg.className='import-note ok';msg.textContent=`נמצאו ${rows.length.toLocaleString()} רשומות. נוספו ${added.toLocaleString()} רשומות חדשות. לחצו על “שמור שינויים” כדי לפרסם בצ'אט.`;
  notice(`הייבוא הושלם: ${added} רשומות נוספו.`);
 }catch(err){msg.className='import-note error';msg.textContent='הייבוא נכשל: '+err.message;notice('הייבוא נכשל: '+err.message,true);}
 finally{e.target.value='';}
});
$('#addQuestionForm').addEventListener('submit',e=>{
 e.preventDefault();const row=qrecord($('#newTitle').value,$('#newAnswer').value,'הזנה ידנית',$('#newLang').value);
 if(!row)return;state.knowledge.unshift(row);$('#newTitle').value='';$('#newAnswer').value='';markDirty();renderKnowledge();notice('השאלה והתשובה נוספו לטיוטה.');
});
function renderKnowledge(){updateStats();query=$('#searchKnowledge').value.trim().toLowerCase();filterLang=$('#filterKnowledgeLang').value;
 const items=state.knowledge.filter(x=>(filterLang==='all'||x.lang===filterLang)&&(!query||(x.title+' '+x.description).toLowerCase().includes(query)));
 const tbody=$('#knowledgeRows');tbody.replaceChildren();const sample=items.slice(0,45);
 for(const x of sample){const tr=document.createElement('tr');const title=document.createElement('td');const b=document.createElement('strong');b.textContent=x.title;const sub=document.createElement('small');sub.textContent=x.source;title.append(b,sub);const desc=document.createElement('td');const d=document.createElement('div');d.className='answer-cut';d.textContent=x.description;desc.append(d);
  const lang=document.createElement('td');lang.textContent={he:'עברית',ar:'العربية',en:'English'}[x.lang]||x.lang;
  const ops=document.createElement('td');const edit=document.createElement('button');edit.className='table-action';edit.textContent='ערוך';edit.onclick=()=>{
   const q=prompt('עריכת השאלה:',x.title);if(q===null)return;const a=prompt('עריכת התשובה:',x.description);if(a===null)return;if(!q.trim()||!a.trim())return notice('נדרש למלא גם שאלה וגם תשובה.',true);
   x.title=short(q.trim(),320);x.description=short(a.trim(),2400);markDirty();renderKnowledge();
  };const del=document.createElement('button');del.className='table-action danger';del.textContent='מחק';del.onclick=()=>{state.knowledge=state.knowledge.filter(row=>row.id!==x.id);markDirty();renderKnowledge();};ops.append(edit,del);tr.append(title,desc,lang,ops);tbody.append(tr);
 }
 if(!sample.length){const tr=document.createElement('tr');const td=document.createElement('td');td.colSpan=4;td.textContent='אין רשומות להצגה. הוסיפו שאלות באמצעות קובץ או הטופס למעלה.';td.style.padding='25px';tr.append(td);tbody.append(tr);}
 $('#knowledgePagination').textContent=`מציג ${sample.length.toLocaleString()} מתוך ${items.length.toLocaleString()} רשומות תואמות · מאגר המקור (3,358) זמין בצ'אט ואינו ניתן לעריכה במסך זה.`;
}
$('#searchKnowledge').addEventListener('input',renderKnowledge);$('#filterKnowledgeLang').onchange=renderKnowledge;
$('#removeAllKnowledge').onclick=()=>{if(!state.knowledge.length)return;if(!confirm('למחוק את כל הרשומות שהעליתם? מאגר המקור יישאר ללא שינוי.'))return;state.knowledge=[];state.sources=[];markDirty();renderKnowledge();};
function csvCell(v){let val=String(v??'');if(/^[\s]*[=+\-@]/.test(val))val="'"+val;return '"'+val.replace(/"/g,'""')+'"';}
function download(name,text,type='text/csv;charset=utf-8'){const url=URL.createObjectURL(new Blob(['\ufeff'+text],{type}));const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1200);}
$('#exportKnowledge').onclick=()=>{if(!state.knowledge.length)return notice('אין רשומות מיובאות לייצוא.');const rows=[['Title','Description','Language','Source'].join(',')];for(const x of state.knowledge)rows.push([x.title,x.description,x.lang,x.source].map(csvCell).join(','));download('roborock_custom_qa.csv',rows.join('\r\n'));};
/* locally saved callback requests */
function readLeads(){try{const x=JSON.parse(localStorage.getItem('nova-demo-callbacks-v1')||'[]');return Array.isArray(x)?x:[]}catch{return[]}}
function renderLeads(){updateStats();const rows=$('#leadRows');rows.replaceChildren();const leads=readLeads();for(const lead of [...leads].reverse()){
 const tr=document.createElement('tr');for(const v of [lead.created_at?new Date(lead.created_at).toLocaleString('he-IL'):'',lead.customer||'',(lead.phone||'')+' '+(lead.email||''),lead.question||'']){const td=document.createElement('td');td.textContent=v;tr.append(td);}rows.append(tr);
 }if(!leads.length){const tr=document.createElement('tr'),td=document.createElement('td');td.colSpan=4;td.textContent='אין פניות שמורות. נסו שאלה לא מוכרת בצ׳אט והשאירו פרטי הדגמה.';td.style.padding='24px';tr.append(td);rows.append(tr);}}
$('#exportLeadsAdmin').onclick=()=>{const leads=readLeads();if(!leads.length)return notice('אין פניות לייצוא.');const keys=['id','created_at','language','customer','phone','email','question','status'];download('nova_callback_requests_demo.csv',[keys.join(','),...leads.map(x=>keys.map(k=>csvCell(x[k])).join(','))].join('\r\n'));};
window.addEventListener('storage',e=>{if(e.key==='nova-demo-callbacks-v1')updateStats();});
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue='';}});
updateStats();renderDesign();renderKnowledge();renderRuleEditor();renderLeads();
})();
