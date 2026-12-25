// The calendar's important days, worked out from the calendars themselves, so no year has to be written down.
// h: a Hebrew date [day, month]; g: a civil one [day, month]; eve: it begins the evening before; lead: how many days ahead a reminder is set at first.
const EVENTS=[
{k:'rosh',n:'ראש השנה',h:[1,'Tishri'],eve:1,lead:1,cat:'family',m:'שנה טובה! השנה זוכרים הכול. כמעט.'},
{k:'gedalia',n:'צום גדליה',h:[3,'Tishri'],sat:1,cat:'daily',m:'צום גדליה היום.'},
{k:'kippur',n:'יום כיפור',h:[10,'Tishri'],eve:1,lead:1,cat:'family',m:'גמר חתימה טובה.'},
{k:'sukkot',n:'סוכות',h:[15,'Tishri'],eve:1,lead:1,cat:'family',m:'חג שמח! לבדוק שהסוכה עדיין עומדת.'},
{k:'simchat',n:'שמחת תורה',h:[22,'Tishri'],eve:1,lead:1,cat:'family',m:'חג שמח! היום רוקדים.'},
{k:'hanukkah',n:'חנוכה',h:[25,'Kislev'],eve:1,lead:1,cat:'family',m:'חג אורים שמח! סופגנייה אחת לא נחשבת.'},
{k:'tevet',n:'עשרה בטבת',h:[10,'Tevet'],cat:'daily',m:'צום עשרה בטבת היום.'},
{k:'tubishvat',n:'ט״ו בשבט',h:[15,'Shevat'],cat:'home',m:'יום טוב לשתול משהו. או לפחות להשקות.'},
{k:'family',n:'יום המשפחה',h:[30,'Shevat'],cat:'family',m:'להגיד למשפחה משהו יפה. היום זה חובה.'},
{k:'esther',n:'תענית אסתר',h:[13,'Adar'],sat:-2,cat:'daily',m:'תענית אסתר היום.'},
{k:'purim',n:'פורים',h:[14,'Adar'],lead:7,cat:'fun',m:'חג פורים שמח! מי זה פה מתחת לתחפושת?'},
{k:'pesach',n:'פסח',h:[15,'Nisan'],eve:1,lead:7,cat:'family',m:'חג שמח! שבוע בלי לחם מתחיל עכשיו.'},
{k:'pesach7',n:'שביעי של פסח',h:[21,'Nisan'],eve:1,lead:1,cat:'family',m:'חג שמח! הפיתה כבר מעבר לפינה.'},
{k:'shoah',n:'יום השואה',h:[27,'Nisan'],eve:1,cat:'daily',m:'היום יום הזיכרון לשואה ולגבורה.'},
{k:'zikaron',n:'יום הזיכרון',h:[5,'Iyar'],eve:1,cat:'daily',m:'היום יום הזיכרון לחללי מערכות ישראל.'},
{k:'atzmaut',n:'יום העצמאות',h:[5,'Iyar'],eve:1,lead:1,cat:'friends',m:'חג עצמאות שמח! מישהו כבר הדליק את המנגל.'},
{k:'lag',n:'ל״ג בעומר',h:[18,'Iyar'],eve:1,lead:1,cat:'friends',m:'ל״ג בעומר שמח! כביסה מהחבל, מהר.'},
{k:'jerusalem',n:'יום ירושלים',h:[28,'Iyar'],cat:'daily',m:'היום יום ירושלים.'},
{k:'shavuot',n:'שבועות',h:[6,'Sivan'],eve:1,lead:1,cat:'family',m:'חג שמח! עוגת גבינה זאת ארוחה.'},
{k:'tammuz',n:'י״ז בתמוז',h:[17,'Tamuz'],sat:1,cat:'daily',m:'צום י״ז בתמוז היום.'},
{k:'av9',n:'תשעה באב',h:[9,'Av'],sat:1,eve:1,cat:'daily',m:'צום תשעה באב היום.'},
{k:'av15',n:'ט״ו באב',h:[15,'Av'],lead:1,cat:'love',m:'חג האהבה. עכשיו זה הזמן להגיד את זה.'},
{k:'newyear',n:'השנה האזרחית החדשה',g:[1,1],lead:1,cat:'fun',m:'שנה חדשה! לזכור לכתוב את המספר הנכון.'},
{k:'valentine',n:'ולנטיין',g:[14,2],lead:1,cat:'love',m:'יום האהבה היום. פרחים, שוקולד או סתם מילה טובה.'},
{k:'women',n:'יום האישה',g:[8,3],cat:'love',m:'יום האישה הבינלאומי היום.'},
{k:'april',n:'אחד באפריל',g:[1,4],cat:'fun',m:'היום לא מאמינים לאף אחד. גם לא לי.'},
{k:'school',n:'פתיחת שנת הלימודים',g:[1,9],lead:7,cat:'study',m:'שנת לימודים טובה! התיק כבר ארוז, נכון?'},
{k:'black',n:'בלאק פריידי',g:'black',lead:1,cat:'home',m:'מבצעים בכל מקום. לקנות רק מה שצריך.'},
{k:'summer',n:'מעבר לשעון קיץ',g:'summer',lead:1,cat:'daily',m:'הזיזו את השעון שעה קדימה. ישנו פחות, לא באשמתך.'},
{k:'winter',n:'מעבר לשעון חורף',g:'winter',lead:1,cat:'daily',m:'הזיזו את השעון שעה אחורה. שעת שינה במתנה.'}];
const evYears={};
// Every important day of one civil year, in order: [{e, d}], where d is the date it falls on.
function eventsOf(y){if(evYears[y])return evYears[y];const out=[];let f=null;try{f=new Intl.DateTimeFormat('en-u-ca-hebrew',{day:'numeric',month:'long'});if(!f.formatToParts(new Date(y,0,1)).some(p=>p.type=='month'&&/[A-Z][a-z]+/.test(p.value)&&p.value!='January'))f=null}catch(e){}
 const put=(k,d)=>{if(d.getFullYear()==y)out.push({e:EVENTS.find(e=>e.k==k),d:ymd(d)})};
 for(let i=-4;i<370;i++){const d=new Date(y,0,1+i),off=d.getTimezoneOffset(),nx=new Date(y,0,2+i).getTimezoneOffset();
  if(nx<off)put('summer',d);if(nx>off)put('winter',d);
  if(f){const p=f.formatToParts(d),v=t=>(p.find(x=>x.type==t)||{}).value;
   for(const e of EVENTS)if(e.h&&e.h[0]==+v('day')&&e.h[1]==(v('month')=='Adar II'?'Adar':v('month'))){let m=0;const w=d.getDay();
    if(w==6&&e.sat)m=e.sat;if(e.k=='shoah')m=w==5?-1:w==0?1:0;if(e.k=='atzmaut'||e.k=='zikaron')m=(w==5?-1:w==6?-2:w==1?1:0)-(e.k=='zikaron'?1:0);put(e.k,plusDays(d,m))}}}
 for(const e of EVENTS)if(Array.isArray(e.g))put(e.k,new Date(y,e.g[1]-1,e.g[0]));
 const n=new Date(y,10,1);put('black',new Date(y,10,1+(11-n.getDay())%7+22));
 return evYears[y]=out.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0)}
