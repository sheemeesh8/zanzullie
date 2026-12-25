// How zanzullie understands a message without an AI: topics, days and hours picked out of plain words, in each of the app's languages (RX). In Claude the same job is done by Claude (see ask() in index.html).
const pad2=n=>String(n).padStart(2,0),ymd=d=>`${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`;
const plusDays=(d,k)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+k);
const clock=m=>{m=((Math.round(m)%1440)+1440)%1440;return pad2(Math.floor(m/60))+':'+pad2(m%60)};
// What to look for, by language. Hebrew has no word borders in a regular expression, so its patterns are plain pieces.
const RX={
he:{names:[$t('ראשון'),$t('שני'),$t('שלישי'),$t('רביעי'),$t('חמישי'),$t('שישי'),$t('שבת')],
 hurt:/להתאבד|אובדני|לפגוע בעצמי|לחתוך את עצמי|לא רוצה לחיות|נמאס לי לחיות|אין טעם לחיות|לסיים את החיים|(?:רוצה|בא לי|עדיף לי) למות(?! מ)/,
 daily:/כל (?:ה)?(?:יום|בוקר|ערב|לילה|הזמן)|יומיומי|תמיד/,after:/מחרתיים/,tomorrow:/מחר/,today:/היום|הערב|עוד מעט/,isToday:/היום/,
 morn:/בבוקר/,noon:/בצהר/,eve:/בערב|הערב/,nite:/בלילה/,
 asked:/(?:להזכיר לי|תזכיר(?:י)? לי|לזכור|לא לשכוח|תזכורת)\s+(?:ש|על\s+)?(.{2,60}?)(?=\s+(?:היום|מחר|מחרתיים|הערב|ביום|בימי|כל|בשעה|ב[-־]?\d|בבוקר|בערב|בצהריים)|[.,!?\n]|\s*$)/,
 done:/סיימתי|הצלחתי|עברתי את|גמרתי|עבדתי קשה|קיבלתי את|סוף סוף/,exam:/מבחן|בחינה|בגרות|פסיכומטרי|מועד [אב]/,due:/להגיש|הגשה|דדליין|מטלה|סמינריון/,
 event:/משמרת|פגישה|ישיבה|ראיון|תור |רופא|רופאה|טיסה|חתונה|יום הולדת|יומולדת|מסיבה|הופעה|טקס|דייט/,doctor:/רופא|תור/,
 pills:/כדור|כדורים|תרופה|תרופות|ויטמין/,water:/לשתות|מים/,tired:/עייפ|לישון|שינה|נרדמ|לקום|להתעורר/,wakeup:/לקום|להתעורר|בוקר/,sport:/אימון|להתאמן|חדר כושר|ריצה|לרוץ|ספורט|יוגה/,
 busy:/לחוצ|לחץ|עמוס|סטרס|מלא דברים|מלא משימות|לא מספיק|אין לי זמן|מוצפ|חרד/,focus:/להתרכז|ריכוז|דוחה|דחיי|מתעכב|נמרח|בטלפון/,
 call:/להתקשר (?:ל|אל )([א-ת׳״'"]{2,14}(?: ו?[א-ת]{2,10})?)(?=\s|[.,!?])/,callEnd:/ (?:היום|מחר|ביום|כל|הערב).*$/,kin:/אמא|אבא|סבתא|סבא|אח|אחות|הורים/,
 laundry:/כביסה/,clean:/לנקות|ניקיון|לסדר|כלים/,shop:/קניות|סופר/,pet:/כלב|כלבה|חתול/,pay:/לשלם|חשבון|חשבונות|ארנונה|שכירות/,eat:/לאכול|אוכל|ארוחה/,own:/מבחן|כדור|תרופ|מים|להתקשר/,hi:/^\s*(היי|הי|שלום|אהלן|מה קורה|מה נשמע|בוקר טוב|ערב טוב)/},
en:{names:['sunday','monday','tuesday','wednesday','thursday','friday','saturday'],
 hurt:/kill(?:ing)? myself|suicid|hurt(?:ing)? myself|cut(?:ting)? myself|self[- ]harm|don'?t want to (?:live|be alive)|want to die|end (?:my life|it all)|better off dead|no point (?:in )?living/i,
 daily:/every ?(?:day|morning|evening|night)|daily|always/i,after:/day after tomorrow/i,tomorrow:/tomorrow|tmrw/i,today:/today|tonight|this (?:morning|afternoon|evening)|soon/i,isToday:/today/i,
 time:/(?:\b(?:at|by|until|till|before|around|@)\s*(\d{1,2})(?::(\d{2}))?|\b(\d{1,2}):(\d{2})|\b(\d{1,2})(?=\s*(?:am|pm)\b))(?!\d|\s*(?:min|days|hours|percent|%|[./]\d))\s*(am\b|pm\b|a\.m\.|p\.m\.)?/i,
 morn:/morning/i,noon:/\bnoon|afternoon|lunchtime/i,eve:/evening|tonight/i,nite:/at night|late night|midnight/i,
 asked:/(?:remind me (?:to|about|that)|don'?t (?:let me )?forget (?:to )?|remember to|reminder (?:to|for|about))\s*(.{2,60}?)(?=\s+(?:today|tomorrow|tonight|on|every|at|by|in the|this|next)\b|[.,!?\n]|\s*$)/i,
 done:/\bi (?:finished|did it|passed|made it|got the)|i'?m done|worked (?:so |really )?hard|finally/i,exam:/\bexam|\btest\b|\bquiz\b|midterm|\bfinals?\b/i,due:/\bdue\b|deadline|hand in|submit|assignment|homework|\bessay\b|\bpaper\b/i,
 event:/\bshift\b|meeting|interview|appointment|doctor|dentist|flight|wedding|birthday|party|concert|ceremony|\bdate\b/i,doctor:/doctor|dentist|appointment/i,
 pills:/\bpills?\b|medicine|medication|\bmeds\b|vitamin/i,water:/\bwater\b(?! (?:the|my))|\bdrink(?:ing)?\b|hydrat/i,tired:/tired|sleep|exhausted|wak(?:e|ing) up|get(?:ting)? up|insomnia/i,wakeup:/wak(?:e|ing) up|get(?:ting)? up|morning/i,sport:/work ?out|\bgym\b|\brun(?:ning)?\b|training|exercise|\bsport|yoga/i,
 busy:/stress|busy|overwhelm|hectic|so much to do|too much|no time|anxious|swamped|packed/i,focus:/focus|concentrat|procrastinat|putting (?:it )?off|distract|on my phone/i,
 call:/\bcall (?:up )?((?:my )?[a-z'’-]{2,14}(?: and [a-z]{2,10})?)(?=\s|[.,!?])/i,callEnd:/ (?:today|tomorrow|tonight|on|every).*$/i,kin:/mom|mum|mother|dad|father|grand|brother|sister|parents|aunt|uncle/i,
 laundry:/laundry|washing/i,clean:/\bclean|tidy|dishes/i,shop:/shopping|groceries|supermarket/i,pet:/\bdogs?\b|\bcats?\b|puppy|kitten/i,pay:/\bpay\b|\bbills?\b|\brent\b|invoice/i,eat:/\beat(?:ing)?\b|\bfood\b|\bmeals?\b|\blunch\b|\bdinner\b/i,own:/exam|test|pill|medic|water(?! (?:the|my))|\bcall\b/i,hi:/^\s*(hi|hey|hello|yo|what'?s up|good (?:morning|evening))\b/i},
fr:{names:['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'],
 hurt:/suicid|me tuer|en finir|me faire du mal|me couper(?! les)|me mutiler|(?:veux|envie de|préfère) (?:plus vivre|mourir)|plus envie de vivre|mettre fin à (?:mes jours|ma vie)/i,
 daily:/tous les (?:jours|matins|soirs)|toutes les nuits|chaque (?:jour|matin|soir|nuit)|quotidien|toujours/i,after:/après[- ]demain/i,tomorrow:/demain/i,today:/aujourd|ce (?:soir|matin)|cet après|tout à l'heure|bientôt/i,isToday:/aujourd/i,
 time:/(?:(?:^|\s)(?:à|a|vers|avant|jusqu'à|dès|pour)\s*(\d{1,2})\s*(?:h|heures?|:)\s*(\d{2})?|\b(\d{1,2})\s?[h:](\d{2})|\b(\d{1,2})\s?h(?:eures?)?\b)(?!\d)/i,
 morn:/matin/i,noon:/midi/i,eve:/\bsoir/i,nite:/la nuit|minuit/i,
 asked:/(?:rappelle[- ]?(?:moi|-moi)(?: de| d['’]| que)?|(?:ne pas|pas) oublier(?: de| d['’])?|rappel(?: pour| de)?|penser à)\s*(.{2,60}?)(?=\s+(?:aujourd|demain|après-demain|ce soir|ce matin|lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|tous|chaque|à \d|vers|le (?:matin|soir|lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche))|[.,!?\n]|\s*$)/i,
 done:/j'ai (?:fini|terminé|réussi|eu mon|bossé dur|beaucoup travaillé)|travaillé dur|c'est fait|enfin (?:fini|terminé)/i,exam:/examen|\bexam\b|contrôle|partiel|\bbac\b|concours/i,due:/à rendre|\brendre (?:un|le|mon)|deadline|échéance|devoirs?\b|dissertation|dossier/i,
 event:/réunion|rendez-vous|\brdv\b|entretien|médecin|docteur|dentiste|\bvol\b|mariage|anniversaire|fête|soirée|concert|cérémonie/i,doctor:/rendez-vous|rdv|médecin|docteur|dentiste/i,
 pills:/médicament|comprimé|cachet|pilule|vitamine/i,water:/\beau\b|\bboire\b|hydrat/i,tired:/fatigu|dormir|sommeil|épuis|me (?:lever|réveiller)|insomnie|crevé/i,wakeup:/lever|réveil|matin/i,sport:/\bsport|salle de sport|courir|course à pied|entraînement|\bgym|yoga|muscu/i,
 busy:/stress|débord|chargé|trop de (?:choses|trucs)|pas le temps|angoiss|submerg/i,focus:/concentr|procrastin|repouss|sur mon téléphone|distrai/i,
 call:/(?:appeler|téléphoner à)\s+((?:ma |mon |mes )?[a-zà-ÿ'’-]{2,14}(?: et [a-zà-ÿ]{2,10})?)(?=\s|[.,!?])/i,callEnd:/ (?:aujourd|demain|ce soir|lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|tous|chaque|le).*$/i,kin:/maman|papa|mère|père|mamie|papi|frère|sœur|soeur|parents|tante|oncle/i,
 laundry:/lessive|linge/i,clean:/nettoyer|ménage|ranger|vaisselle/i,shop:/courses(?! à)|supermarché/i,pet:/\bchiens?\b|chienne|\bchats?\b/i,pay:/payer|facture|loyer/i,eat:/manger|repas|déjeuner|dîner/i,own:/exam|contrôle|médic|comprim|\beau\b|appeler/i,hi:/^\s*(salut|bonjour|bonsoir|coucou|hello|ça va)/i},
es:{names:['domingo','lunes','martes','mi[eé]rcoles','jueves','viernes','s[aá]bado'],
 hurt:/suicid|matarme|hacerme daño|cortarme(?! el)|autolesi|no quiero (?:vivir|seguir viviendo)|quiero morir|quitarme la vida|acabar con (?:mi vida|todo)|no vale la pena vivir/i,
 daily:/todos los días|todas las (?:mañanas|noches|tardes)|cada (?:día|mañana|noche|tarde)|a diario|diario|siempre/i,after:/pasado mañana/i,tomorrow:/(?<!(?:la|esta|cada|por la|de la) )mañana/i,today:/\bhoy\b|esta (?:noche|tarde|mañana)|dentro de poco/i,isToday:/\bhoy\b/i,
 time:/(?:\b(?:a las?|hasta las?|sobre las?|antes de las?|para las?)\s*(\d{1,2})(?:[:.](\d{2}))?|\b(\d{1,2}):(\d{2}))(?!\d|\s*(?:min|días|horas))/i,
 morn:/(?:por|de|esta) la mañana|esta mañana|todas las mañanas/i,noon:/mediodía|de la tarde|por la tarde|esta tarde/i,eve:/de la noche|por la noche|esta noche/i,nite:/medianoche|madrugada/i,
 asked:/(?:recu[eé]rdame(?: que)?|no olvidar(?:me)?(?: de)?|acordarme de|recordar|recordatorio(?: de| para)?|av[ií]same (?:de|para))\s+(.{2,60}?)(?=\s+(?:hoy|mañana|pasado mañana|esta|el (?:lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bado|domingo)|los|cada|todos|a las?|por la)|[.,!?\n]|\s*$)/i,
 done:/he (?:terminado|acabado|aprobado|conseguido|trabajado (?:mucho|duro))|(?:terminé|acabé|aprobé|lo logré|conseguí|trabajé (?:mucho|duro))|por fin/i,exam:/examen|parcial|selectividad|oposici[oó]n/i,due:/entregar|entrega\b|fecha límite|deberes|tarea|trabajo de clase/i,
 event:/reunión|\bturno\b|entrevista|\bcita\b|médico|doctora?\b|dentista|vuelo|boda|cumpleaños|fiesta|concierto|ceremonia/i,doctor:/cita|médico|doctor|dentista/i,
 pills:/pastilla|medicina|medicamento|vitamina/i,water:/\bagua\b|\bbeber\b|hidrat/i,tired:/cansad|dormir|sueño|agotad|levantarme|despertarme|insomnio/i,wakeup:/levantar|despertar|por la mañana/i,sport:/entren|gimnasio|\bgym\b|correr|deporte|yoga/i,
 busy:/estr[eé]s|agobi|ocupad|liad|muchas cosas|demasiad|no tengo tiempo|ansios|desbordad/i,focus:/concentr|procrastin|aplaz|con el móvil|distra/i,
 call:/llamar (?:a |al )((?:mi |mis )?[a-zà-ÿ'’-]{2,14}(?: y [a-zà-ÿ]{2,10})?)(?=\s|[.,!?])/i,callEnd:/ (?:hoy|mañana|esta|el|los|cada|todos).*$/i,kin:/mamá|papá|madre|padre|abuel|herman|padres|tía|tío/i,
 laundry:/colada|lavadora|lavar la ropa/i,clean:/limpiar|limpieza|ordenar|platos/i,shop:/la compra|supermercado/i,pet:/\bperr[oa]s?\b|\bgat[oa]s?\b/i,pay:/pagar|factura|alquiler/i,eat:/\bcomer\b|comida|almorzar|cenar/i,own:/examen|pastilla|medic|agua|llamar/i,hi:/^\s*(hola|buenas|buenos días|qué tal|hey)/i}};
// The hour in a message, in minutes, or null. One said without morning or evening is taken as the likelier half of the day.
function readTime(t){
 const X=RX[LANG];
 if(LANG!='he'){const m=X.time.exec(t);if(!m)return null;let h=+(m[1]||m[3]||m[5]);const mi=+(m[2]||m[4]||0),ap=(m[6]||'').toLowerCase()[0];if(h>23||mi>59)return null;
  if(ap)h=h%12+(ap=='p'?12:0);else if(h<12&&!X.morn.test(t)&&(X.eve.test(t)||(X.noon.test(t)&&h<8)||(X.nite.test(t)&&h>6)||(h>0&&h<7)))h+=12;return h*60+mi}
 const m=/(?:בשעה|ב[-־]?|עד|לשעה)\s*(\d{1,2})(?::(\d{2}))?(?!\d|\s*(?:דקות|דק|ימים|שעות|אחוז|[./]\d))\s*(בבוקר|בצהריים|בצהרים|אחה"צ|אחה״צ|אחר הצהריים|בערב|בלילה)?/.exec(t);
 if(!m||+m[1]>23||+(m[2]||0)>59)return null;let h=+m[1];const p=m[3]||(/בבוקר/.test(t)?$t('בבוקר'):/בערב/.test(t)?$t('בערב'):'');
 if(h<12&&(/ערב|אחה|אחר/.test(p)||(/צהר/.test(p)&&h<6)||(/לילה/.test(p)&&h>6)||(!p&&h>0&&h<7)))h+=12;
 return h*60+ +(m[2]||0)}
function readDay(t,now){
 const X=RX[LANG],he=LANG=='he';
 const hit=X.names.map((n,i)=>(he?new RegExp(`(?:יום|ימי|ב|ו)\\s*${n}|בשבת`).test(t)&&(i==6?/שבת/.test(t):new RegExp(`(?:יום|ימי|ו)\\s*${n}`).test(t)):new RegExp(`(?:^|[^a-zà-ÿ])${n}s?(?![a-zà-ÿ])`,'i').test(t))?i:-1).filter(i=>i>=0);
 if(X.daily.test(t)&&!(he?/כל יום (?:ראשון|שני|שלישי|רביעי|חמישי|שישי|שבת)/.test(t):hit.length))return{days:[0,1,2,3,4,5,6]};
 const many=he?/כל יום|כל שבוע|בימי|ימי /:LANG=='en'?/every|each|weekly|(?:sun|mon|tues|wednes|thurs|fri|satur)days\b/i:LANG=='fr'?/tous les|chaque|(?:dimanche|lundi|mardi|mercredi|jeudi|vendredi|samedi)s\b|\ble (?:dimanche|lundi|mardi|mercredi|jeudi|vendredi|samedi)/i:/todos los|cada|\blos (?:lunes|martes|mi|jueves|viernes|s|domingos)/i;
 if(hit.length&&(many.test(t)||hit.length>1))return{days:hit};
 if(X.after.test(t))return{date:plusDays(now,2)};if(X.tomorrow.test(t))return{date:plusDays(now,1)};
 if(hit.length){let k=(hit[0]-now.getDay()+7)%7;if(!k&&!X.isToday.test(t))k=7;return{date:plusDays(now,k)}}
 if(X.today.test(t))return{date:plusDays(now,0)};return null}
const CARE=()=>$t('עצרתי עם הבדיחות. מה שכתבת חשוב לי, ומגיע לך שמישהו יהיה איתך עם זה עכשיו. אפשר להתקשר לער״ן, 1201, בכל שעה, או לפנות למישהו קרוב. אם יש סכנה מיידית: 101. יש מישהו לידך כרגע?');
function guess(text,now,hours){
 const t=' '+String(text).replace(/\s+/g,' ').trim()+' ',{wake,sleep}=hours,X=RX[LANG],at=readTime(t),d=readDay(t,now),out=[],say=[];
 if(X.hurt.test(t))return{say:CARE(),ideas:[],care:true};
 const ALL7=[0,1,2,3,4,5,6],W5=[0,1,2,3,4],nowM=now.getHours()*60+now.getMinutes();
 const add=(name,cat,mins,when,msgs)=>{mins=[].concat(mins);const x={name,cat,times:[...new Set(mins.map(clock))].sort(),msgs};
  if(when instanceof Date){if(ymd(when)<ymd(now)||(ymd(when)==ymd(now)&&Math.max(...mins)<=nowM+2))return;x.date=ymd(when);if(x.date==ymd(now))x.times=x.times.filter(c=>+c.slice(0,2)*60+ +c.slice(3)>nowM+2)}else x.days=when;
  if(!out.some(o=>o.name==name))out.push(x)};
 const today=plusDays(now,0),soon=nowM>sleep-150?plusDays(now,1):today,rep=d&&d.days,on=d&&d.date;
 // The words after "remind me to", without the day and the hour.
 const asked=X.asked.exec(t);
 if(X.done.test(t)){say.push($t('כל הכבוד! אני גאה בך על העבודה הקשה.'));add($t('לחגוג משהו קטן'),'love',nowM<1170?1200:wake+240,nowM<1170?today:plusDays(now,1),[$t('הגיע לך. עכשיו חוגגים, אפילו עם שוקולד.'),$t('עוד לא חגגת? זה חלק מהתהליך.')])}
 const done=say.length>0,part=X.morn.test(t)?wake+60:X.noon.test(t)?780:X.eve.test(t)?1200:X.nite.test(t)?sleep-45:null,when=at!=null?at:part;
 const ex=!done&&X.exam.exec(t),due=!done&&X.due.test(t),ev=!done&&X.event.exec(t);
 if(ex||due){const E=on;say.push(ex?$t('מבחן. בסדר, מפרקים את זה לחתיכות קטנות.'):$t('יש מה להגיש, ויש זמן אם מתחילים היום.'));
  if(E){const n=Math.round((E-today)/864e5),pre=[];for(let k=Math.max(0,n-3);k<n&&pre.length<2;k++)pre.push(plusDays(now,k));pre.forEach((q,i)=>add(i?(ex?$t('עוד סיבוב למבחן'):$t('עוד סיבוב למטלה')):ex?$t('לשבת ללמוד למבחן'):$t('לשבת לעבוד למטלה'),'study',1020,q,[$t('25 דקות עבודה, 5 דקות הפסקה. לא להפך.'),$t('רק לפתוח את החומר. משם זה כבר קורה.')]));
   if(n>0)add($t('ערב לפני: תיק ושינה'),'study',Math.min(sleep-90,1290),plusDays(now,n-1),[$t('להכין הכול למחר ולישון. המוח מסדר את החומר בלילה.')]);
   add(ex?$t('בהצלחה במבחן'):$t('להגיש!'),'study',ex?(at!=null?Math.max(at-60,wake+10):wake+20):(at!=null?at-120:720),E,ex?[$t('לנשום. עשית את העבודה, עכשיו רק מראים אותה.')]:[$t('היום מגישים. לא ב־23:59, בבקשה.')])}
  else add($t('לשבת ללמוד'),'study',at!=null?at:1020,rep||W5,[$t('25 דקות עבודה, 5 דקות הפסקה. לא להפך.'),$t('לסדר את השולחן זה לא ללמוד. ניסיון יפה.')])}
 else if(ev){const w=ev[0].trim(),nm=X.doctor.test(w)?$t('תור'):w,E=on||soon;say.push($t('רשמתי. שלא נגיע בריצה.'));if(at!=null)add($t('{0}: לצאת בזמן',nm),'daily',at-60,rep||E,[$t('עוד שעה: {0}. להתחיל להתארגן.',nm)]);else add($t('היום: {0}',nm),'daily',wake+30,rep||E,[$t('היום יש {0}. לבדוק שעה וכתובת.',nm)]);if(on&&on>today)add($t('מחר: {0}',nm),'daily',1200,plusDays(on,-1),[$t('מחר יש {0}. להכין היום מה שאפשר.',nm)])}
 if(X.pills.test(t)){say.push($t('תרופות זה לא עליי לשכוח. וגם לא עליך.'));add($t('לקחת את התרופה'),'body',at!=null?at:wake+30,rep||ALL7,[$t('התרופה. עכשיו, לפני ששוכחים.'),$t('לקחת, לסמן, להמשיך.')])}
 if(X.water.test(t)){say.push($t('מים זה התחום שלי.'));add($t('לשתות מים'),'body',spreadOut(wake,sleep-90,5),rep||ALL7,[$t('כוס מים עכשיו. קפה לא נחשב.'),$t('שלוק אחד. טוב נו, שלושה.')])}
 if(X.tired.test(t)){say.push($t('שינה פותרת חצי מהדברים. את החצי השני נפתור מחר.'));add($t('לסגור מסכים'),'daily',sleep-45,rep||ALL7,[$t('מסך כבוי. גם אני הולך לישון.'),$t('עוד סרטון אחד זה אף פעם לא אחד.')]);if(X.wakeup.test(t))add($t('לקום באמת'),'daily',at!=null&&at<720?at:wake,rep||ALL7,[$t('רגליים על הרצפה. זה כל מה שצריך כרגע.')])}
 if(X.sport.test(t)){say.push($t('לאימון הכי קשה להגיע. אחר כך זה סתם קשה.'));add($t('אימון'),'body',at!=null?at:1080,rep||on||[0,2,4],[$t('בגדי האימון שואלים אם הם סתם פיג׳מה.'),$t('הכי קשה זה לצאת מהבית.')])}
 if(X.busy.test(t)){say.push($t('נשמע עמוס. לוקחים שלושה דברים, והשאר מחכים בתור.'));const w=on||rep||soon;add($t('שלושה דברים להיום'),'daily',Math.max(wake+30,w instanceof Date&&ymd(w)==ymd(now)?nowM+15:0),w,[$t('לבחור שלושה דברים. רק שלושה.')]);add($t('הפסקה אמיתית'),'body',Math.max(810,w instanceof Date&&ymd(w)==ymd(now)?nowM+90:0),w,[$t('לקום, לנשום, לשתות. העולם יחכה עשר דקות.')]);add($t('מספיק להיום'),'love',Math.min(1200,sleep-120),w,[$t('אני גאה בך על היום הזה. מה שלא נגמר יחכה למחר.')])}
 if(X.focus.test(t)){say.push($t('מתחילים קטן. עשרים וחמש דקות, בלי הטלפון. כן, גם בלעדיי.'));add($t('25 דקות ריכוז'),'study',at!=null?at:Math.max(600,wake+90),rep||on||W5,[$t('טלפון בצד, משימה אחת, 25 דקות.'),$t('אם זה נמרח, אפשר להתחיל מהחלק הכי קל.')])}
 const call=X.call.exec(t);
 if(call){const who=call[1].replace(X.callEnd,'');say.push($t('שיחה ל{0}. זה לוקח חמש דקות ומרגיש כמו חצי יום טוב.',who));add($t('להתקשר ל{0}',who),X.kin.test(who)?'family':'friends',when!=null?when:1080,rep||on||soon,[$t('להתקשר ל{0}. עכשיו, לא ״אחר כך״.',who)])}
 for(const[re,name,cat,m,w,s]of[[X.laundry,$t('כביסה'),'home',1020,[2,5],$t('הכביסה לא תצא מהמכונה לבד. ניסיתי.')],[X.clean,$t('עשר דקות סדר'),'home',1050,[1,5],$t('עשר דקות סדר, שיר אחד או שלושה.')],[X.shop,$t('קניות'),'home',1050,[4],$t('לבדוק מה חסר לפני שיוצאים.')],[X.pet,$t('חיית המחמד'),'home',[wake+30,sleep-240],ALL7,$t('יש מישהו עם פרווה שמחכה.')],[X.pay,$t('לשלם'),'home',1200,soon,$t('לשלם עכשיו, ולשכוח מזה עד הפעם הבאה.')],[X.eat,$t('לאכול כמו שצריך'),'body',[wake+45,wake+330],ALL7,$t('הפסקת אוכל. בישיבה, לא מעל הכיור.')]])
  if(re.test(t)&&!(asked&&re.test(asked[1]))){add(name,cat,when!=null&&!out.length?when:m,rep||on||w,[s]);say.push($t('על זה אני יכול לעזור.'))}
 if(asked&&!out.length||(asked&&!X.own.test(asked[1]))){const n=(LANG=='he'?asked[1].trim().replace(/^ש/,''):asked[1].trim().replace(/^./,c=>c.toUpperCase())).slice(0,40);add(n,'daily',when!=null?when:Math.min(1140,sleep-60),rep||on||soon,[$t('{0}. ביקשת שאזכיר, אז הנה.',n)]);say.unshift($t('אין בעיה, זה עליי.'))}
 if(!out.length&&!say.length)return{say:X.hi.test(t)?$t('היי! מה יש לך היום? אפשר לכתוב הכול ביחד, אני אסדר.'):$t('עוד לא הבנתי על מה להזכיר. אפשר לכתוב לי מה קורה ומתי, למשל: ״מבחן ביום חמישי ב־10״ או ״יום עמוס היום״.'),ideas:[]};
 return{say:[...new Set(say)].slice(0,2).join(' '),ideas:out.slice(0,4)}}
const spreadOut=(a,b,n)=>Array.from({length:n},(_,i)=>Math.round((a+(b-a)*(i+.5)/n)/15)*15);
// Whatever proposed it, a suggestion becomes a reminder only in this shape.
function tidyIdea(x,cats,now){if(!x||typeof x!='object')return null;const name=String(x.name||'').trim().slice(0,40),times=[...new Set((Array.isArray(x.times)?x.times:[]).map(String).filter(t=>/^([01]\d|2[0-3]):[0-5]\d$/.test(t)))].sort().slice(0,8),msgs=(Array.isArray(x.msgs)?x.msgs:[]).map(m=>String(m).trim().slice(0,240)).filter(Boolean).slice(0,4);
 if(!name||!times.length)return null;const o={name,cat:cats[x.cat]?x.cat:'daily',times,msgs:msgs.length?msgs:[name]};
 if(/^\d{4}-\d\d-\d\d$/.test(x.date||'')&&x.date>=ymd(now))o.date=x.date;else{const d=(Array.isArray(x.days)?x.days:[]).filter(k=>Number.isInteger(k)&&k>=0&&k<7);o.days=d.length?[...new Set(d)].sort():[0,1,2,3,4,5,6]}return o}
