// Ready-made reminders. times(w,s,q): wake and sleep in minutes, q = 1 calm, 2 normal, 3 a lot.
const CATS={romance:'אהבה',body:'בריאות',fit:'ספורט',daily:'יום יום',family:'משפחה',friends:'חברים',money:'כסף',sleep:'שינה',study:'לימודים',work:'עבודה',home:'בית וסידורים',pets:'חיות מחמד',travel:'טיולים',love:'פרגונים',fun:'שטויות',adult:'18+'};
const spread=(a,b,n)=>Array.from({length:n},(_,i)=>Math.round((a+(b-a)*(i+.5)/n)/15)*15);
const WEEK=[0,1,2,3,4],EV=[0,1,2,3,4,5,6];
const LIB=[
{id:'pirgun',cat:'love',name:'פרגונים',days:EV,times:(w,s,q)=>spread(w+30,s-60,[1,3,5][q-1]),msgs:['עדכון חשוב: היום יש לך וייב מושלם.','סתם רציתי להגיד שיש לך חיוך שעושה סדר ביום.','כל הכבוד על כל הדברים הקטנים שאף אחד לא רואה. אני רואה.','הגעת עד לפה, וזה בכלל לא מובן מאליו.','יש לך לב ענק. וגם טעם טוב באפליקציות.','לא צריך להספיק הכול. מה שנעשה היום מספיק בהחלט.','תזכורת: האנשים שלך ממש אוהבים אותך.','היום הזה עוד יכול להפתיע לטובה.','הביטחון הזה? מתאים לך בול.','אם היו מחלקים מדליות על להחזיק מעמד, המדף שלך היה קורס.','מגיע לך משהו טעים. זו לא המלצה, זו קביעה.','בדקתי שוב: עדיין אין עוד מישהו כמוך.']},
{id:'funny',cat:'fun',name:'סתם שטויות',days:EV,times:(w,s,q)=>spread(w+120,s-90,[1,2,4][q-1]),msgs:['סתם בדקתי אם הטלפון עובד. עובד.','ההתראה הזאת יכלה להיות מייל.','המקרר לא התמלא מאז הפעם הקודמת שהוא נפתח. בדקתי.','חדשות מרעישות: אין חדשות.','הגב שלך עכשיו בצורת שרימפס. להתיישר.','מזל טוב! זכית בהתראה. אין פרס.','״אני כבר יוצא״ — מישהו, מהמקלחת.','הטלפון שלך רואה אותך יותר מהמשפחה. סתם אומר.','רק רציתי לראות מי פותח התראות. מעניין.','אם מישהו שואל, הייתי פה בשביל משהו חשוב.']},
{id:'sunday',cat:'fun',name:'יום ראשון, אוי',days:[0],times:w=>[w+15],msgs:['יום ראשון. גם זה יעבור.','השבוע התחיל בלי לשאול אף אחד.','נשארו רק חמישה ימים עד שישי. סתם, ארבעה וחצי.']},
{id:'water',cat:'body',name:'לשתות מים',days:EV,times:(w,s,q)=>spread(w,s-90,[3,6,8][q-1]),msgs:['כוס מים עכשיו. קפה לא נחשב.','הכליות שלך ביקשו להעביר: מים, בבקשה.','גם לעציץ בסלון נותנים מים. מגיע גם לך.','שלוק אחד. טוב נו, שלושה.','הבקבוק מרגיש שהתרחקתם.','מתי הייתה הכוס האחרונה? בדיוק. הולכים לשתות.','מים: אפס דרמה, מאה אחוז רווח.','הפסקת מים רשמית, באישור ההנהלה.']},
{id:'food',cat:'body',name:'לאכול משהו אמיתי',days:EV,times:w=>[w+45,w+330],msgs:['חטיף מהמגירה זה לא ארוחה. זה סימפטום.','הבטן התקשרה. שאלה אם שכחו אותה.','הפסקת אוכל. בישיבה, לא מעל הכיור.']},
{id:'move',cat:'fit',name:'לזוז קצת',days:EV,times:(w,s,q)=>spread(w+180,s-300,Math.min(q,3)),msgs:['לקום, להימתח, להעמיד פנים שזה ספורט.','שתי דקות הליכה. גם עד המטבח נחשב.','כתפיים למטה, לסת משוחררת, נשימה עמוקה.','לתת לעיניים לנוח: להסתכל רחוק 20 שניות.','הכיסא ביקש קצת מרחב.']},
{id:'gym',cat:'fit',name:'אימון',days:[0,2,4],times:()=>[1080],msgs:['בגדי האימון שואלים אם הם סתם פיג׳מה.','הכי קשה זה לצאת מהבית. אחר כך זה סתם קשה.','אימון היום, להשוויץ מחר.']},
{id:'cream',cat:'body',name:'קרם הגנה',days:EV,times:w=>[w+40],msgs:['קרם הגנה. השמש לא שואלת אם מעונן.','שתי אצבעות קרם ואפשר לצאת.']},
{id:'grandma',cat:'family',name:'להתקשר לסבתא',days:[5],times:()=>[660],msgs:['יום שישי! סבתא כבר יושבת ליד הטלפון. להתקשר.','להתקשר לסבתא. כן, לספר לה גם מה אכלת.','סבתא תשאל למה לא התקשרת קודם. עדיף להקדים אותה.','שיחה של חמש דקות עם סבתא. טוב, ארבעים. שווה.','סבתא עוד לא יודעת שיש לך מה לספר. להתקשר.']},
{id:'parents',cat:'family',name:'לדבר עם ההורים',days:[2],times:()=>[1170],msgs:['להתקשר הביתה. לא, אימוג׳י בקבוצה המשפחתית לא נחשב.','אמא לא מודאגת. היא רק שאלה שלוש פעמים.','סימן חיים להורים, ואפשר להמשיך בערב.']},
{id:'sib',cat:'family',name:'להציק לאחים',days:[3],times:()=>[1215],msgs:['הגיע הזמן לשלוח לאחים משהו מביך מהילדות.','לבדוק מה עם האחים. או לפחות מה הם לקחו לך.']},
{id:'friend',cat:'friends',name:'לכתוב לחבר׳ה',days:[1,4],times:()=>[1140],msgs:['יש מישהו שמזמן לא דיברתם. זה הסימן.','״חייבים להיפגש״ זה לא תאריך. לקבוע תאריך.','לשלוח למישהו מם. ככה מתחזקים חברות.','לשאול חבר מה שלומו, ולחכות לתשובה האמיתית.']},
{id:'reply',cat:'friends',name:'לענות להודעות',days:EV,times:(w,s)=>[s-180],msgs:['לענות להודעה שענית עליה רק בראש.','שני וי כחולים ואפס תשובה. לא נעים.','״ראיתי רק עכשיו״ עובד עד יומיים. להזדרז.']},
{id:'weekend',cat:'friends',name:'תוכניות לסופ״ש',days:[3],times:()=>[1200],msgs:['סופ״ש בפתח. מישהו צריך לפתוח קבוצה, וזה יוצא עליך.','לסגור תוכניות עכשיו, לפני שכולם ״נראה״.']},
{id:'study',cat:'study',name:'לשבת ללמוד',days:WEEK,times:(w,s,q)=>q>2?[960,1140]:[1020],msgs:['25 דקות לימוד, 5 דקות הפסקה. לא להפך.','החומר לא ייכנס לראש דרך הכרית.','לפתוח את המחברת. רק לפתוח. משם זה כבר קורה.','לסדר את השולחן זה לא ללמוד. ניסיון יפה.']},
{id:'hw',cat:'study',name:'מטלות והגשות',days:[0,3],times:()=>[1110],msgs:['לבדוק מה צריך להגיש השבוע. עכשיו, לא ב־23:58.','יש מטלה שמקווה ששכחו ממנה. לא שכחנו.']},
{id:'bag',cat:'study',name:'להכין תיק למחר',days:WEEK,times:(w,s)=>[s-75],msgs:['להכין תיק עכשיו. בבוקר המוח עוד בטעינה.','מחברות, מטען, בקבוק. סגרנו.']},
{id:'workbreak',cat:'work',name:'הפסקה בעבודה',days:WEEK,times:w=>[w+270],msgs:['הפסקה. העבודה תהיה שם גם בעוד עשר דקות, לצערנו.','לקום רגע. גם בוסים קמים.']},
{id:'workend',cat:'work',name:'לסיים את היום',days:WEEK,times:()=>[1080],msgs:['לכתוב שלוש משימות למחר, ולסגור.','סוף יום. מה שלא נשרף יחכה.']},
{id:'shift',cat:'work',name:'לבדוק משמרות',days:[4],times:()=>[1080],msgs:['לבדוק את הסידור לשבוע הבא, לפני שהוא בודק אותך.','להגיש משמרות. ״שכחתי״ כבר היה בשבוע שעבר.']},
{id:'keys',cat:'daily',name:'לפני שיוצאים',days:WEEK,times:w=>[w+60],msgs:['טלפון, מפתחות, ארנק. טפיחה על הכיסים.','לבדוק שהגז כבוי. כן, שוב.','לבדוק מזג אוויר לפני שמתחרטים על הבגדים.']},
{id:'charge',cat:'daily',name:'להטעין את הטלפון',days:EV,times:(w,s)=>[s-45],msgs:['הטלפון למטען. 4 אחוז זה לא תוכנית.','להטעין עכשיו, להודות לעצמך בבוקר.']},
{id:'morning',cat:'daily',name:'בוקר טוב',days:EV,times:w=>[w],msgs:['בוקר טוב! לסדר את המיטה, וכבר יש הישג אחד.','בוקר. קודם מים, אחר כך העולם.','עיניים פקוחות? מצוין, חצי עבודה מאחורינו.']},
{id:'sleep',cat:'daily',name:'לישון',days:EV,times:(w,s)=>[s-15],msgs:['עוד סרטון אחד זה אף פעם לא אחד. לילה טוב.','המיטה שאלה איפה נעלמת.','מסך כבוי, ראש על הכרית.','מחר יהיה אותו פיד. מבטיח.']},
{id:'laundry',cat:'home',name:'כביסה',days:[2,5],times:()=>[990],msgs:['הכביסה במכונה מאתמול מוסרת ד״ש.','הכיסא עם הבגדים הוא לא ארון.','נשאר זוג גרביים אחד. לפעול.']},
{id:'tidy',cat:'home',name:'עשר דקות סדר',days:[1,5],times:()=>[1050],msgs:['עשר דקות סדר, שיר אחד או שלושה.','הכלים בכיור לא מתרבים לבד. הם כן, בעצם.']},
{id:'trash',cat:'home',name:'להוריד זבל',days:[1,4],times:()=>[1230],msgs:['הזבל לא יודע ללכת לבד. ניסינו.','להוריד זבל. נחשב גם צעדים.']},
{id:'shop',cat:'home',name:'קניות לשבת',days:[4],times:()=>[1050],msgs:['קניות עכשיו, לפני שכל המדינה נזכרת בחלה.','לבדוק חלב, ביצים ונייר טואלט. בסדר הזה.']},
{id:'pet',cat:'home',name:'חיית המחמד',days:EV,times:(w,s)=>[w+30,s-240],msgs:['יש מישהו עם פרווה שמחכה לך ליד הקערה.','אוכל, מים וליטוף. לפי סדר החשיבות שלהם.']},
{id:'car',cat:'home',name:'הרכב',days:[0],times:()=>[1110],msgs:['לבדוק דלק לפני שהנורה עושה את זה.','אוויר בגלגלים, מים במתזים, חול מהקיץ בחוץ.']},
{id:'money',cat:'home',name:'להציץ בחשבון',days:[0],times:()=>[1200],msgs:['להציץ בחשבון הבנק. בעדינות.','לבטל מנוי אחד שלא זוכרים למה הוא קיים.']}];
const QUIZ=[
{k:'wake',q:'מתי הבוקר שלך מתחיל?',o:[['390','לפני 7'],['465','בין 7 ל־8:30'],['570','בין 9 ל־10'],['660','אל תדברו איתי לפני 11']]},
{k:'sleep',q:'ומתי הולכים לישון?',o:[['1350','סביב 22:30'],['1410','סביב 23:30'],['1500','סביב 1:00'],['1560','מה זה לישון?']]},
{k:'life',q:'מה יש לך בשגרה?',multi:1,o:[['study','לימודים',['study','hw','bag']],['work','עבודה',['workbreak','workend']],['shift','משמרות',['shift']],['gym','אימונים',['gym']],['pet','חיית מחמד',['pet']],['car','רכב',['car']]]},
{k:'forget',q:'מה נשכח אצלך הכי הרבה?',multi:1,o:[['water','לשתות מים',['water']],['food','לאכול מסודר',['food']],['move','לקום מהכיסא',['move']],['home','כביסה וסדר',['laundry','tidy','trash']],['keys','מפתחות ומטען',['keys','charge']],['money','כסף וקניות',['money','shop']],['sleep','לישון בזמן',['sleep']]]},
{k:'people',q:'עם מי בא לך לדבר יותר?',multi:1,o:[['g','סבתא',['grandma']],['p','ההורים',['parents']],['s','אחים ואחיות',['sib']],['f','חברים',['friend','weekend']],['r','כל מי שלא עניתי לו',['reply']]]},
{k:'mood',q:'ומה בשביל מצב הרוח?',multi:1,o:[['love','פרגונים',['pirgun']],['fun','שטויות',['funny','sunday']],['am','בוקר טוב',['morning']]]},
{"k":"goal","q":"על מה בא לך לעבוד?","multi":1,"o":[["health","בריאות",[]],["calm","רוגע",[]],["order","סדר בבית",[]],["ties","קשרים עם אנשים",[]],["focus","ריכוז והספק",[]],["love","זוגיות",[]]]},
{"k":"day","q":"איך נראה יום רגיל?","o":[["home","בעיקר בבית"],["office","במשרד"],["study","בלימודים"],["road","כל היום בדרכים"]]},
{"k":"peak","q":"מתי יש לך הכי הרבה אנרגיה?","o":[["am","בבוקר"],["noon","בצהריים"],["eve","בערב"],["night","בלילה"]]},
{"k":"food","q":"איך האוכל במהלך היום?","o":[["ok","מסודר"],["skip","שוכחים ארוחות"],["snack","נשנושים כל היום"]]},
{"k":"sport","q":"כמה פעמים בשבוע זזים?","o":[["0","כמעט לא"],["2","פעם־פעמיים"],["4","שלוש ויותר"]]},
{"k":"screen","q":"והטלפון?","o":[["low","בשליטה"],["mid","קצת יותר מדי"],["high","אנחנו אחד"]]},
{"k":"relax","q":"מה עוזר לך להירגע?","multi":1,"o":[["walk","הליכה",[]],["music","מוזיקה",[]],["talk","לדבר עם מישהו",[]],["breathe","לנשום רגע",[]],["wash","מקלחת ארוכה",[]],["nap","תנומה",[]]]},
{"k":"weekend","q":"ומה עושים בסופ״ש?","multi":1,"o":[["family","משפחה",[]],["friends","חברים",[]],["out","יציאות",[]],["rest","ספה",[]],["chores","סידורים",[]],["nature","טבע",[]]]},
{"k":"tone","q":"איזה התראות כיף לקבל?","multi":1,"o":[["soft","עדינות",[]],["funny","מצחיקות",[]],["push","ישירות",[]],["warm","מפרגנות",[]]]},
{"k":"friend","q":"כמה נעים לשלוח התראות לאחרים?","o":[["often","כל הזמן"],["some","מדי פעם"],["me","בעיקר לעצמי"]]},
{k:'much',q:'כמה התראות ביום?',o:[['1','מעט, בעדינות'],['2','באמצע'],['3','תציפו אותי']]}];

// zanzullie, who turns up by himself: [from hour, to hour, line, weekday]. Hours past 24 are the small hours.
const ZAN=[
[5,11,'בוקר טוב, כאן zanzullie. קודם כוס מים, אחר כך החיים.'],[5,11,'התעוררתי לפניך. לא תחרות, אבל ניצחתי.'],[5,11,'קפה זה לא ארוחת בוקר. בדקתי.'],[5,10,'להסתכל רגע מהחלון לפני שמסתכלים בטלפון. כן, אני יודע מאיפה אני מדבר.'],
[9,22,'הפסקת מים. אני אחכה פה.'],[9,22,'כוס מים אחת. בלי דיונים.'],[9,22,'המים במטבח שאלו עליך.'],[11,21,'מתי שתית לאחרונה? קפה לא נחשב, ואני כן סופר.'],
[10,20,'הפסקה. חמש דקות בלי מסך. גם בלי המסך הזה.'],[10,20,'לקום, להימתח, לחזור. לי אין גב, לך יש.'],[10,21,'לתת לעיניים לנוח: להסתכל רחוק 20 שניות. אני סופר.'],[10,21,'כתפיים למטה. עוד קצת. הנה.'],[9,24,'שלוש נשימות עמוקות. אני איתך, בערך.'],[10,19,'אם צריך תירוץ להפסקה, אני התירוץ.'],
[12,16,'כבר אכלת משהו שלא יצא משקית?'],[16,19,'שעת הנשנוש. פרי נחשב. עוגייה נחשבת פחות.'],
[10,22,'סתם עברתי פה. הכול טוב?'],[10,22,'לא קרה כלום, רק רציתי לשבור את השקט.'],[10,22,'חשבתי על משהו חכם להגיד. עבר לי.'],[10,22,'רק לעדכן: היום יוצא לך טוב.'],[10,22,'יש לי דבר אחד להגיד: כל הכבוד.'],[12,23,'ביקשת שאזכיר דברים חשובים. אז: מגיעה לך מנוחה.'],
[9,23,'כל הכבוד. כן, גם על הדברים הקטנים.'],[14,24,'אני גאה בך על העבודה הקשה.'],[15,24,'רואים כמה השקעת היום. אני לפחות ראיתי.'],[9,21,'עוד צעד אחד. עד עכשיו זה עבד מצוין.'],[19,28,'היה יום ארוך, ועדיין הגעת עד לפה. מרשים.'],[11,24,'לא הכול חייב להיות מושלם. מה שעשית טוב.'],[8,24,'אני מאמין בך. גם כשאין כוח.'],[7,12,'יש לי הרגשה טובה לגבי היום שלך.'],[20,28,'מה שהספקת היום מספיק. ברצינות.'],
[16,21,'יש סיכוי טוב שמישהו מחכה לתשובה ממך.'],[17,21,'קצת אוויר בחוץ? אני אשמור על הספה.'],[17,23,'מה היה הדבר הכי טוב היום? לא חייבים לספר לי.'],[19,23,'להכין משהו קטן למחר. מחר יגיד תודה.'],
[21,29,'להחשיך קצת את המסך. גם לי זה נעים.'],[22,29,'שיניים, מים, מיטה. בסדר הזה.'],[22,29,'אצלי כבר כיבו אורות. ואצלך?'],[23,29,'עוד לא הלכת לישון? גם אני לא. אבל לי מותר.'],
[8,13,'יום ראשון. אני פה, נעבור את זה ביחד.',0],[16,23,'חמישי! כמעט. ממש כמעט.',4],[9,14,'יום שישי! לתפוס חלה לפני שנשארות רק עם צימוקים.',5],[10,20,'שבת. מותר לא להספיק כלום.',6]];
const zanN=m=>m<=1?2:m==2?4:7;
// His moments on one date, in minutes after midnight. Same sums as Zan.java.
const zanAt=(z,d)=>Array.from({length:zanN(z.much)},(_,i)=>{const x=((d.getFullYear()*372+d.getMonth()*31+d.getDate())*7919+i*104729+z.seed)%100003,r=x*48271%2147483647%1000/1000,a=z.wake+25,w=(z.sleep-20-a)/zanN(z.much);return Math.floor(a+w*(i+.1+r*.8))});
const zanTimes=(z,now)=>[-1,0,1,2].flatMap(k=>{const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+k);return zanAt(z,d).map(m=>new Date(d.getFullYear(),d.getMonth(),d.getDate(),0,m))});
const zanSuits=(t,l)=>{const h=t.getHours(),n=h<5?h+24:h,day=new Date(t-(h<5?864e5:0)).getDay();return n>=l[0]&&n<l[1]&&(l[3]==null||l[3]==day)};
let zanLast=[];
const zanLine=t=>{const fit=ZAN.filter(l=>zanSuits(t,l)).map(l=>$t(l[2])),f=fit.filter(s=>!zanLast.includes(s)),p=f.length?f:fit.length?fit:ZAN.slice(4,7).map(l=>$t(l[2])),s=p[Math.floor(Math.random()*p.length)];zanLast=[...zanLast,s].slice(-10);return s};
// Ready notifications by category, one a line: Hebrew|English.
const NOTES={romance:`להגיד ״אני אוהב אותך״ בלי סיבה|Say “I love you” for no reason
לשלוח הודעת בוקר טוב מתוקה|Send a sweet good morning
לשאול איך היה היום, ולהקשיב|Ask about their day and listen
להביא פרחים בלי אירוע|Bring flowers, no occasion
חיבוק ארוך כשנכנסים הביתה|A long hug at the door
להכין להם קפה במיטה|Coffee in bed for them
להשאיר פתק אהבה על המראה|Leave a love note on the mirror
לקבוע דייט לשבוע הזה|Set a date this week
להחזיק ידיים בהליכה|Hold hands on the walk
להגיד תודה על משהו קטן|Say thanks for a small thing
לספר להם מה אתם אוהבים בהם|Tell them what you love in them
להניח את הטלפון ולהסתכל בעיניים|Phone down, eyes up
לשלוח שיר שמזכיר אותם|Send a song that reminds you of them
להיזכר בדייט הראשון|Remember the first date
לחדש תמונה משותפת|Take a new photo together
להזמין את האוכל שהם אוהבים|Order their favorite food
לקנות את החטיף שלהם|Get their favorite snack
לפנק בעיסוי כתפיים|A shoulder rub
להפתיע בארוחת ערב|Surprise them with dinner
לשטוף כלים במקומם|Do their dishes
למלא דלק ברכב שלהם|Fill up their car
לשאול מה יקל עליהם היום|Ask what would ease their day
להתקשר רק כדי לשמוע קול|Call just to hear them
לשלוח ״חושב עליך״|Send “thinking of you”
להחמיא על איך שהם נראים|Compliment how they look
להחמיא על משהו שעשו|Praise something they did
להתנצל ראשונים|Apologize first
לסלוח על השטות הקטנה|Let the small thing go
לדבר על זה בנחת, לא בהודעה|Talk calmly, not by text
לא ללכת לישון בכעס|Don’t sleep angry
לתכנן סופ״ש זוגי|Plan a weekend for two
לראות שקיעה ביחד|Watch a sunset together
לצאת להליכת ערב|An evening walk for two
לבשל ביחד משהו חדש|Cook something new together
לבחור סרט, והם מחליטים|Movie night, they choose
לשחק משחק לשניים|Play a game for two
לרקוד במטבח|Dance in the kitchen
לשאול שאלה שלא שאלתם אף פעם|Ask a question you never asked
לדבר על חלומות|Talk about dreams
לתכנן את החופשה הבאה|Plan the next trip
להזכיר את יום השנה|Remember the anniversary
להתחיל לחשוב על מתנה|Start thinking about a gift
לרשום רעיון למתנה כשאומרים|Note gift ideas when you hear them
להגיע בזמן לדייט|Be on time for the date
להתלבש יפה גם בבית|Dress up, even at home
לשים את הבושם שהם אוהבים|Wear the scent they like
נשיקה לפני שיוצאים|A kiss before leaving
נשיקת לילה טוב|A goodnight kiss
לשאול אם אכלו|Ask if they’ve eaten
לאחל בהצלחה לפני יום גדול|Wish luck before a big day
לשאול איך הלך|Ask how it went
לחגוג הצלחה קטנה שלהם|Celebrate their small win
להגיד ״אני גאה בך״|Say “I’m proud of you”
להגיד ״אני איתך״|Say “I’m with you”
לתת להם זמן לעצמם|Give them time alone
לקחת את הילדים, שינוחו|Take the kids, let them rest
להשקות את הצמח שלהם|Water their plant
להטעין להם את הטלפון|Charge their phone for them
להכין להם סנדוויץ׳|Make them a sandwich
לשלוח תמונה ישנה ומצחיקה|Send an old funny photo
לכתוב מכתב קצר ביד|Write a short letter by hand
להחביא שוקולד בתיק|Hide chocolate in their bag
להדליק נרות לארוחה|Candles at dinner
להכין פלייליסט משותף|Make a shared playlist
לקרוא ביחד לפני השינה|Read together at bedtime
לדבר עשר דקות בלי מסכים|Ten minutes, no screens
לשאול מה חסר להם לאחרונה|Ask what they’ve been missing
להזמין את ההורים שלהם|Invite their parents
להיות נחמדים לחברים שלהם|Be nice to their friends
לזכור את מה שהם שונאים|Remember what they hate
לשים להם שמיכה כשנרדמו|Cover them when they doze off
לתת להם את החתיכה האחרונה|Give them the last bite
לחמם את הצד שלהם במיטה|Warm their side of the bed
לפתוח להם את הדלת|Hold the door for them
לשלוח מם שרק הם יבינו|Send a meme only they get
להגיד ״התגעגעתי״|Say “I missed you”
להמציא כינוי חדש|Invent a new pet name
להתחיל מסורת קטנה שלכם|Start a little tradition
ארוחת בוקר ארוכה בשבת|A long weekend breakfast
פיקניק בסלון|A living room picnic
לבקר במקום שבו נפגשתם|Visit where you met
לצחוק ביחד על משהו|Laugh about something together
להגיד מה עשה לכם טוב היום|Share the best part of your day
לבקש עזרה במקום לכעוס|Ask for help instead of fuming
לשמוע עד הסוף בלי לתקן|Hear it out without fixing
לבדוק מה שלום הלב שלך|Check on your own heart
לפנק גם את עצמך|Treat yourself too
לאזור אומץ ולשלוח הודעה|Be brave, text them
להציע קפה למישהו שמוצא חן|Invite your crush for coffee
לחייך אליהם|Smile at them
לענות בלי משחקים|Reply, no games
להגיד מה מרגישים|Say how you feel
לבדוק שזה טוב גם לך|Make sure it’s good for you too
לתת צ׳אנס לדייט שני|Give date two a chance
לאהוב בקטן, כל יום|Love in small ways, daily
להחזיק מעמד, אתם צוות|You’re a team, hang in there
לנשום לפני שעונים|Breathe before answering
חיבוק. עכשיו|Hug. Now
לשלוח לב. רק לב|Send a heart, just a heart
להגיד להם שהם הבית שלך|Tell them they’re home`,
money:`להציץ בחשבון הבנק|Peek at your bank account
לשלם את חשבון החשמל|Pay the electricity bill
לשלם את חשבון המים|Pay the water bill
לשלם ארנונה|Pay property tax
להעביר שכר דירה|Send the rent
לשלם לוועד הבית|Pay the building fee
לבדוק את חיובי האשראי|Check card charges
לבטל מנוי שלא משתמשים בו|Cancel an unused subscription
להפריש משהו לחיסכון|Put something into savings
לא לקנות הלילה, לחשוב עד מחר|Sleep on that purchase
לרשום את ההוצאות של היום|Log today’s spending
לקבוע תקציב לשבוע|Set a weekly budget
לקבוע תקציב לחודש|Set a monthly budget
לבדוק אם יש מינוס|Check for overdraft
להחזיר כסף לחבר|Pay a friend back
לבקש בחזרה את ההלוואה, בעדינות|Ask for the loan back, gently
להעביר את החלק שלך בארוחה|Send your share of dinner
לשמור את הקבלה|Keep the receipt
להחזיר מוצר לפני שנגמר הזמן|Return it before the deadline
לממש שובר לפני שפג|Use the voucher before it expires
לבדוק תוקף כרטיס אשראי|Check card expiry
להחליף סיסמה לבנק|Change your bank password
לא ללחוץ על קישורים מה״בנק״|Don’t click “bank” links
להשוות מחירים לפני שקונים|Compare prices first
להביא אוכל מהבית|Bring lunch from home
להכין קפה בבית היום|Home coffee today
להתמקח, מותר|Haggle, it’s allowed
לבדוק כפל ביטוחים|Check for duplicate insurance
לחדש ביטוח רכב|Renew car insurance
לבדוק ביטוח דירה|Check home insurance
לשלם את הדוח לפני הריבית|Pay the fine before interest
לבדוק תלוש משכורת|Read your payslip
לשמור מסמכים למס|File tax papers
לבדוק החזר מס|Check for a tax refund
לבדוק את הפנסיה|Look at your pension
לבדוק דמי ניהול|Check management fees
לשאול על העלאה בשכר|Ask about a raise
לשלוח חשבונית ללקוח|Invoice the client
לגבות תשלום שמתעכב|Chase the late payment
לשלם למעשר או לתרומה|Make a donation
לקנות מתנה בלי להגזים|A gift, within budget
להכניס מטבעות לקופה|Coins into the jar
יום בלי הוצאות|A no-spend day
להשוות חבילת סלולר|Compare phone plans
להשוות ספק אינטרנט|Compare internet providers
למכור משהו שלא בשימוש|Sell something unused
לבדוק כמה יצא על משלוחים|Check delivery spending
לבשל במקום להזמין|Cook instead of ordering
לבדוק הוראות קבע|Review standing orders
לעדכן את טבלת ההוצאות|Update the spreadsheet
לדבר על כסף בבית, בנחת|A calm money talk at home
ללמד את הילדים לחסוך|Teach the kids to save
לתת דמי כיס|Give pocket money
להוציא מזומן|Get some cash
לבדוק מתי נכנסת המשכורת|Check payday
לשמור כרית לחירום|Build an emergency fund
לבדוק ריבית על ההלוואה|Check your loan rate
לפרוע תשלום לפני הקנס|Pay before the penalty
לסגור חוב קטן|Clear a small debt
לא לקנות כי זה במבצע|A sale isn’t a reason
לבדוק מה כבר יש בבית|Check what you already own
להכין רשימה לפני קנייה|List before you shop
לאכול לפני הסופר|Eat before the supermarket
להביא שקיות|Bring bags
להשתמש בנקודות המועדון|Use your loyalty points
לבדוק הנחות לסטודנטים|Ask for a student discount
להגיש קבלות להחזר|Claim your expenses
לתבוע החזר מקופת חולים|Claim the medical refund
לבדוק חיוב כפול|Look for double charges
לעדכן אמצעי תשלום|Update the payment method
להזמין כרטיסים מראש|Book tickets early
לחסוך לחופשה|Save for the trip
לקרוא את האותיות הקטנות|Read the fine print
לא לחתום בלחץ|Don’t sign under pressure
להתייעץ לפני השקעה|Get advice before investing
לא להשקיע לפי טיפ מהקבוצה|No group chat stock tips
לבדוק את מצב החיסכון|Check your savings
לקבוע יעד חיסכון|Set a savings goal
לפרגן לעצמך על חיסכון|Cheer your saving
לכבות אורות, זה כסף|Lights off, it’s money
לכבות את הדוד|Switch off the boiler
לכוון מזגן ל־25|AC at a sensible temperature
לתקן ברז מטפטף|Fix the dripping tap
לשתות מים מהברז|Drink tap water
לשאול חבר לפני שקונים כלי|Borrow before you buy
לבדוק יד שנייה|Try second hand
לתקן במקום להחליף|Repair, don’t replace
לבדוק אחריות לפני תיקון|Check the warranty first
לשמור תעודות אחריות|File warranty cards
לשלם חניה באפליקציה|Pay for parking
לעצור את החניה באפליקציה|Stop the parking meter
לטעון רב־קו|Top up the travel card
לבדוק יתרה בכרטיס מתנה|Check the gift card balance
להגדיר התראה על חיוב גדול|Alert on large charges
לסדר את הארנק|Tidy your wallet
לוודא שהצ׳ק לא חוזר|Make sure the check clears
להפקיד את הצ׳ק|Deposit the check
לשאול: צריך או רוצה?|Ask: need or want?
כסף זה לא הכול, אבל לבדוק|Money isn’t everything, still check
לבדוק את יתרת הביט והאפליקציות|Check your payment app balances`,
sleep:`להתחיל להתארגן לשינה|Start winding down
להניח את הטלפון|Put the phone down
להטעין את הטלפון מחוץ לחדר|Charge the phone outside the room
לעמעם אורות בבית|Dim the lights
לצחצח שיניים|Brush your teeth
לשטוף פנים|Wash your face
מקלחת חמה לפני השינה|A warm shower before bed
ללבוש פיג׳מה|Get into pajamas
לאוורר את החדר|Air the bedroom
לכוון את המזגן לנעים|Set a comfy temperature
להחליף מצעים|Change the sheets
לסדר את המיטה|Make the bed
לתלות כביסה לפני השינה|Hang the laundry before bed
לכוון שעון מעורר|Set the alarm
לבטל את השעון של שבת|Turn off the weekend alarm
להכין בגדים למחר|Lay out tomorrow’s clothes
להכין את התיק למחר|Pack tomorrow’s bag
לרשום מה יש מחר|Note tomorrow’s plans
לפרוק את הראש לדף|Unload your head on paper
לכתוב שלושה דברים טובים|Write three good things
לקרוא כמה עמודים|Read a few pages
לשים מוזיקה שקטה|Play quiet music
לנשום 4, 7, 8|Breathe four, seven, eight
מתיחות עדינות במיטה|Gentle stretches in bed
להרפות את הכתפיים|Drop your shoulders
להרפות את הלסת|Unclench your jaw
בלי קפה אחרי ארבע|No coffee after four
בלי ארוחה כבדה עכשיו|No heavy meal now
כוס תה צמחים|A cup of herbal tea
לא יותר מדי מים עכשיו|Easy on water now
ללכת לשירותים לפני המיטה|Bathroom before bed
לא לקחת עבודה למיטה|No work in bed
לא לענות על מיילים עכשיו|No emails now
לא לפתוח חדשות לפני השינה|No news before bed
עוד פרק אחד? לא|One more episode? No
לסגור את המסך|Close the screen
להפעיל מצב שינה בטלפון|Turn on sleep mode
להשתיק קבוצות ללילה|Mute groups for the night
לנעול את הדלת|Lock the door
לבדוק שהגז סגור|Check the gas
לכבות אורות בסלון|Lights off in the living room
לסגור תריסים|Close the blinds
לשים מים ליד המיטה|Water by the bed
לקחת את התרופה של הלילה|Take the night meds
לשים קרם ידיים|Hand cream on
לשים אטמי אוזניים|Earplugs in
מסכת שינה, איפה היא|Find the sleep mask
לכבות את האור. עכשיו|Lights out. Now
ללכת לישון בזמן|Bedtime, on time
שבע שעות זה המינימום|Aim for seven hours
מחר יום ארוך, לישון|Long day tomorrow, sleep
אם לא נרדמים, לקום לרגע|Can’t sleep? Get up briefly
לא להסתכל בשעון|Stop watching the clock
לספור לאחור ממאה|Count down from a hundred
לדמיין מקום שקט|Picture a quiet place
להגיד לילה טוב|Say goodnight
לנשק את הילדים לילה טוב|Kiss the kids goodnight
סיפור לפני השינה|Bedtime story
להתעורר בלי נודניק|Up without snoozing
לפתוח תריסים בבוקר|Open the blinds
אור שמש בבוקר|Morning sunlight
כוס מים כשקמים|Water on waking
לא טלפון בדקות הראשונות|No phone first thing
למתוח את הגוף בבוקר|Stretch on waking
לקום באותה שעה גם בסופ״ש|Same wake time, weekends too
תנומה של עשרים דקות, לא יותר|Nap twenty minutes, no more
לא לישון אחרי חמש|No late naps
לצאת קצת לאוויר ביום|Get outside today
לזוז היום, לישון טוב בלילה|Move today, sleep tonight
להוריד קפאין השבוע|Less caffeine this week
בלי אלכוהול לפני השינה|No nightcap
להחליף כרית ישנה|Replace the old pillow
לכבס את ציפת הכרית|Wash the pillowcase
לסדר את השידה|Tidy the nightstand
להוציא מסכים מהחדר|Screens out of the bedroom
המיטה היא לשינה, לא לגלילה|Bed is for sleep, not scrolling
להפסיק לגלול|Stop scrolling
הדאגה תחכה לבוקר|The worry can wait till morning
היום נגמר, מספיק|The day is done, enough
לסלוח לעצמך על היום|Forgive yourself for today
לחבק את הכרית|Hug the pillow
גרביים אם קר ברגליים|Socks for cold feet
להכין קפה למחר|Prep tomorrow’s coffee
להוציא אוכל מהמקפיא למחר|Defrost for tomorrow
להטעין את השעון|Charge your watch
להטעין אוזניות|Charge the earbuds
לבדוק שהרכב נעול|Check the car is locked
להוריד את הזבל לפני השינה|Trash out before bed
עשר דקות סדר ודי|Ten minutes tidy, then stop
לקבוע שעת שינה קבועה|Pick a fixed bedtime
להתחיל חצי שעה מוקדם יותר|Start half an hour earlier
להגיד לא ליציאה, לנוח|Skip going out, rest
שינה היא לא בזבוז זמן|Sleep isn’t wasted time
עיניים כבדות? זה הזמן|Heavy eyes? It’s time
הספה זו לא מיטה|The sofa isn’t a bed
לעבור מהספה למיטה|Move from sofa to bed
לעצום עיניים|Close your eyes
לילה טוב. באמת|Goodnight. Really
חלומות מתוקים|Sweet dreams
להוריד את הבהירות של המסך|Turn screen brightness down`,
pets:`להאכיל את הכלב|Feed the dog
להאכיל את החתול|Feed the cat
למלא קערת מים|Fill the water bowl
לשטוף את קערת האוכל|Wash the food bowl
לשטוף את קערת המים|Wash the water bowl
טיול בוקר עם הכלב|Morning dog walk
טיול צהריים עם הכלב|Midday dog walk
טיול ערב עם הכלב|Evening dog walk
טיול אחרון לפני השינה|Last walk before bed
לקחת שקיות לטיול|Take poop bags
לקנות שקיות|Buy poop bags
לנקות את ארגז החול|Scoop the litter box
להחליף חול|Change the litter
לקנות חול לחתול|Buy cat litter
לקנות אוכל לחיה|Buy pet food
לבדוק כמה אוכל נשאר|Check the food supply
חטיף קטן, מגיע להם|A small treat, earned
לא להגזים בחטיפים|Easy on the treats
לשקול את החיה|Weigh your pet
לקבוע תור לווטרינר|Book the vet
תור לווטרינר היום|Vet visit today
חיסון שנתי|Yearly vaccine
חיסון כלבת|Rabies shot
טיפול נגד פרעושים|Flea treatment
טיפול נגד קרציות|Tick treatment
כדור נגד תולעים|Deworming pill
לתת תרופה לחיה|Give the pet meds
לבדוק קרציות אחרי הטיול|Check for ticks after the walk
לבדוק כפות אחרי הטיול|Check paws after the walk
אספלט חם, לבדוק ביד|Hot pavement, test it
לא להשאיר חיה ברכב|Never leave a pet in the car
להביא מים לטיול|Bring water on walks
לברש את הפרווה|Brush the coat
מקלחת לכלב|Bath for the dog
לגזור ציפורניים|Trim the nails
לצחצח להם שיניים|Brush their teeth
לנקות אוזניים בעדינות|Clean ears gently
לספר את הכלב|Grooming appointment
לכבס את המיטה שלהם|Wash their bed
לשטוף את הצעצועים|Wash their toys
צעצוע חדש, למה לא|A new toy, why not
עשר דקות משחק|Ten minutes of play
לזרוק כדור|Throw the ball
ללמד פקודה חדשה|Teach a new trick
לתרגל ״שב״|Practice “sit”
לפרגן על התנהגות טובה|Praise good behavior
ליטוף ארוך|A long petting session
לשבת איתם על הרצפה|Sit on the floor with them
לדבר אליהם, הם אוהבים|Chat with them
לצלם אותם|Take their picture
לשלוח תמונה של החיה|Send a pet photo
יום הולדת לחיה|Pet birthday
לחדש רישיון לכלב|Renew the dog license
לעדכן פרטי שבב|Update the chip details
לבדוק תג על הקולר|Check the collar tag
לבדוק שהקולר לא לוחץ|Check the collar fit
להחליף רצועה קרועה|Replace the worn leash
לסגור את השער|Close the gate
לסגור חלונות בפני החתול|Secure windows for the cat
לא להשאיר שוקולד בהישג|Keep chocolate out of reach
להרחיק צמחים רעילים|Move toxic plants away
להכין להם פינה שקטה לזיקוקים|A quiet spot for fireworks
לבדוק אם משעמם להם|Are they bored?
להשאיר צעצוע לפני שיוצאים|Leave a toy when you go
למצוא פנסיון לחופשה|Find pet boarding
לבקש משכן להאכיל|Ask a neighbor to feed them
להשאיר הוראות לשומר|Leave sitter instructions
להאכיל את הדגים|Feed the fish
להחליף מים באקווריום|Change the tank water
לבדוק טמפרטורה באקווריום|Check the tank temperature
לנקות את הפילטר|Clean the filter
לנקות את כלוב הציפור|Clean the bird cage
זרעים טריים לציפור|Fresh seed for the bird
ירק טרי לארנב|Fresh greens for the rabbit
חציר לארנב|Hay for the rabbit
לנקות את כלוב האוגר|Clean the hamster cage
לתת להם זמן מחוץ לכלוב|Time out of the cage
לשאוב פרווה מהספה|Vacuum the fur
לנקות סימני כפות|Wipe the paw prints
לבדוק שהם שותים מספיק|Are they drinking enough?
לשים לב לשינוי בתיאבון|Watch for appetite changes
לקנות מגרדת לחתול|Get a scratching post
לתת לחתול ארגז קרטון|Give the cat a box
להחמם להם פינה בחורף|A warm corner in winter
צל ומים בקיץ|Shade and water in summer
לבדוק ביטוח לחיה|Look into pet insurance
לשמור קבלות מהווטרינר|Keep vet receipts
לעדכן את פנקס החיסונים|Update the vaccine booklet
לתת לשכנים לדעת שיש חיה בבית|Tell neighbors there’s a pet
טיול ארוך בשבת|A long weekend walk
גינת כלבים היום|Dog park today
לפגוש את החברים מהגינה|Meet the park friends
להריח את העולם, לא למשוך|Let them sniff
לא להאכיל משולחן|No table scraps
סבלנות, הם לומדים|Patience, they’re learning
לאמץ, לא לקנות|Adopt, don’t shop
לשים אוכל לחתולי הרחוב|Food for street cats
מים לציפורים בחוץ|Water for the birds
להגיד להם שהם טובים|Tell them they’re good
חיבוק לחיה, אם היא מסכימה|A pet hug, if they agree`,
travel:`לבדוק תוקף דרכון|Check passport expiry
לחדש דרכון|Renew the passport
לבדוק אם צריך ויזה|Do you need a visa?
להזמין טיסה|Book the flight
להזמין מלון|Book the hotel
להשכיר רכב|Rent a car
ביטוח נסיעות|Travel insurance
צ׳ק־אין לטיסה|Check in for the flight
לשמור כרטיס עלייה למטוס|Save the boarding pass
לבדוק שעת טיסה|Check the flight time
לבדוק טרמינל|Check the terminal
לצאת לשדה בזמן|Leave for the airport on time
להזמין מונית לשדה|Book a cab to the airport
לבדוק משקל מזוודה|Weigh the suitcase
לארוז מזוודה|Pack the suitcase
לארוז מטען|Pack the charger
מתאם לחשמל|Pack a plug adapter
מטען נייד בתיק יד|Power bank in hand luggage
לארוז תרופות|Pack your meds
מרשם לתרופות|Bring the prescription
נוזלים בשקית שקופה|Liquids in a clear bag
בגד ים|Swimsuit
קרם הגנה|Sunscreen
משקפי שמש|Sunglasses
כובע|A hat
סוודר למטוס|A layer for the plane
נעליים נוחות|Comfy shoes
אוזניות לדרך|Headphones for the road
ספר לדרך|A book for the road
להוריד סדרה מראש|Download a show
להוריד מפה לאופליין|Download an offline map
לצלם את הדרכון|Photograph your passport
לשמור אישורים במייל|Save the confirmations
להודיע לאשראי על נסיעה|Tell your card company
להחליף מטבע|Exchange some money
להפעיל חבילת גלישה|Get a data plan
לשלוח לבית את המסלול|Share your itinerary
להשקות צמחים לפני שיוצאים|Water plants before leaving
לרוקן את המקרר|Empty the fridge
להוריד זבל לפני הנסיעה|Take the trash out before you go
לסגור מים|Shut the water
לכבות דוד|Boiler off
לסגור חלונות|Close the windows
לנעול פעמיים|Lock twice
מפתח לשכן|Leave a key with a neighbor
לסדר שמירה על החיה|Arrange pet care
לעצור משלוחים|Pause deliveries
תשובה אוטומטית במייל|Set an out of office
לישון לפני טיסה|Sleep before the flight
לשתות מים בטיסה|Drink water on board
לקום להתמתח בטיסה|Stretch mid-flight
לכוון שעון ליעד|Set the local time
לכתוב ״נחתנו״|Text “we landed”
לאסוף מזוודות|Collect the bags
לבדוק שלא שכחתם בחדר|Check the room before leaving
לבדוק את הכספת במלון|Empty the hotel safe
שעת צ׳ק־אאוט|Checkout time
לצלם את הרכב השכור|Photograph the rental car
למלא דלק לפני החזרה|Refuel before returning it
לבדוק שמן ומים לפני הדרך|Check oil and water
לבדוק אוויר בגלגלים|Check tire pressure
לתדלק לפני הכביש הארוך|Fill up before the long drive
רישיון נהיגה בארנק|License in your wallet
הפסקה מנהיגה כל שעתיים|Break every two hours
חגורות לכולם|Seatbelts, everyone
לבדוק עומסים|Check traffic
נשנושים לדרך|Road snacks
פלייליסט לדרך|A road playlist
בקבוקי מים לרכב|Water bottles in the car
לבדוק מזג אוויר ביעד|Check the weather there
להזמין כרטיסים לאטרקציה|Book attraction tickets
להזמין מקום למסעדה|Reserve a table
ללמוד ״תודה״ בשפה שלהם|Learn “thank you” there
לכבד מנהגים מקומיים|Respect local customs
לטעום משהו מקומי|Taste something local
לשמור על התיק|Watch your bag
לא לשים הכול בארנק אחד|Split your cash
לצלם, ואז להניח את הטלפון|One photo, then look around
לשלוח גלויה|Send a postcard
לקנות מזכרת קטנה|A small souvenir
לשמור מקום במזוודה|Leave room in the bag
לשמור קבלות למכס|Keep receipts for customs
לגבות תמונות|Back up the photos
לכתוב מה היה היום|Jot down today
לתכנן טיול לשבת|Plan a day trip
מסלול בטבע|A nature trail
לצאת מוקדם, לפני החום|Start early, beat the heat
שלושה ליטר מים לטיול|Plenty of water for the hike
לבדוק אזהרת שיטפונות|Check flood warnings
להגיד למישהו לאן הולכים|Tell someone your route
לקחת את הזבל איתכם|Carry out your trash
לארוז מחצלת|Pack a picnic mat
להביא קפה לשטח|Coffee kit for the outdoors
פנס לקמפינג|Flashlight for camping
לבדוק את האוהל|Check the tent
לפרוק מזוודה, היום|Unpack today
לכבס אחרי הטיול|Holiday laundry
להחזיר את המתאם למגירה|Put the adapter away
להתחיל לחסוך לבא|Save for the next one
לחלום על היעד הבא|Dream up the next trip`,
adult:`בא לי עליך. תחזור הביתה|I want you. Come home
הלילה המיטה לא רק לשינה|Tonight the bed isn’t just for sleeping
להתגלח. רק ליתר ביטחון|Shave. Just in case
ללבוש את התחתונים הטובים|Wear the good underwear
זה לא ערב לפיג׳מה עם חורים|Not a holey pajamas night
לקנות נרות. אתה יודע למה|Buy candles. You know why
לכבות את הטלוויזיה, יש תוכנית טובה יותר|TV off, there’s a better plan
מישהו פה נראה טוב מדי היום|Someone looks too good today
החולצה הזאת מחמיאה. להוריד אחר כך|That shirt suits you. Lose it later
יש לך נשיקה בהמתנה|You have a kiss on hold
לנשק כמו שמתכוונים|Kiss like you mean it
נשיקה של יותר משש שניות|A kiss longer than six seconds
לשלוח הודעה שתגרום להסמיק|Send a text that makes them blush
לא לשלוח את זה לקבוצה המשפחתית|Do not send that to the family group
לבדוק פעמיים למי ההודעה הולכת|Check twice who you’re texting
לנעול את הדלת. ליתר ביטחון|Lock the door. To be safe
הילדים ישנים. חלון הזדמנויות|Kids asleep. Window of opportunity
דייט בלי טלפונים, והמשך בהתאם|Phone-free date, then see
להזמין אוכל, יש דברים חשובים יותר|Order in, there are better things to do
עיסוי. בלי שעון|A massage. No clock
שמן לעיסוי, להוסיף לרשימה|Add massage oil to the list
מקלחת לשניים, לחסוך במים|Shower for two, save water
להחליף מצעים. יש להם ציפיות|Fresh sheets. They have expectations
זה הסימן להתחיל את הפלרטוט|Your cue to start flirting
לתת מבט אחד ארוך מדי|Hold that look too long
לבשם את הצוואר|Perfume on the neck
השפתון האדום מחכה|The red lipstick is waiting
היום הולכים על סקסי|Going for sexy today
המראה אמרה וואו. להאמין לה|The mirror said wow. Believe it
תמונה יפה, רק למי שמותר|A nice photo, only for the right eyes
לא לשמור את זה בענן המשפחתי|Keep that out of the family cloud
מוזיקה של לילה, ווליום נמוך|Late-night music, volume low
לעמעם אורות|Dim the lights
להגיד מה בא לך. בלי לנחש|Say what you want. No guessing
לשאול מה בא להם. ולהקשיב|Ask what they want. Listen
כן זה כן. ושואלים|Yes means yes. So ask
להביא הגנה. תמיד|Bring protection. Always
לבדוק תוקף של קונדומים|Check the condom expiry date
לקבוע בדיקה תקופתית, זה סקסי|Book your checkup, that’s sexy
לשתות כוס יין בנחת|A slow glass of wine
בירה קרה, הרווחת|A cold beer, you earned it
על כל כוס, כוס מים|A water for every drink
לא לנהוג אחרי ששתית. מונית|Had a drink? Take a cab
לקבוע נהג תורן|Pick a designated driver
לא לכתוב לאקס אחרי שתי כוסות|No texting the ex after two glasses
להחביא את הטלפון מעצמך הלילה|Hide your phone from yourself tonight
לאכול לפני ששותים|Eat before you drink
מים ואקמול ליד המיטה, לליתר ביטחון|Water by the bed, just in case
ההנגאובר של מחר מוסר ד״ש|Tomorrow’s hangover says hi
סבבה, עוד אחד. אחרון באמת|One more. Really the last
לצאת לבר, להתלבש בהתאם|Bar night, dress the part
לרקוד כאילו אף אחד לא מצלם|Dance like nobody’s filming
לא לשלם לכולם בשתיים בלילה|Don’t buy everyone rounds at 2am
להגיע הביתה בשלום ולעדכן|Get home safe and text
ווטאבר, הגיע לך ערב פרוע|Whatever, you’ve earned a wild night
יאללה, תפסיק להיות כבד|Come on, stop being so heavy
קום, יא עצלן|Get up, you lazy thing
תזיז את התחת מהספה|Get your butt off the sofa
התחת הזה לא ייבנה לבד|That butt won’t build itself
התחת שלך נראה מעולה היום|Your butt looks great today
יא אללה איזה חתיכה|Damn, what a catch
מסוכן להיראות ככה|Looking like that is dangerous
מי זה הדבר הזה במראה?|Who is that in the mirror?
היום אתם אסון יפה|You’re a gorgeous disaster today
לעזאזל, עשית את זה|Hell, you did it
שיט, שכחת משהו. תבדוק|Shoot, you forgot something
די לדפדף באפליקציית ההיכרויות. לשלוח משהו|Stop swiping, send something
לענות לדייט, הוא מחכה|Reply to your date, they’re waiting
לא לפתוח ב״היי״. להתאמץ|Don’t open with “hey”. Try
לבחור תמונת פרופיל מהעשור הזה|Pick a profile photo from this decade
לספר לחבר טוב איפה הדייט|Tell a friend where the date is
דייט ראשון: מקום ציבורי|First date: somewhere public
צחצוח שיניים, אולי יתנשקו|Brush up, there might be kissing
מסטיק בכיס|Gum in your pocket
מגיע לך פלירטוט קטן|You deserve a little flirting
להחמיא למשהו שלא רואים בתמונות|Compliment something photos miss
להשאיר פתק חצוף בכיס|Slip a cheeky note in their pocket
לשלוח אימוג׳י חציל ולהתנהג כאילו כלום|Send an eggplant, act innocent
לשלוח אימוג׳י אפרסק בלי הסבר|Send a peach, no explanation
הערב: אסור לדבר על עבודה|Tonight: no work talk
הערב: אתם, ספה, בלי מכנסיים|Tonight: you, sofa, no pants
יום בלי חזייה נשמע מצוין|A no-bra day sounds great
מכנסיים זה המלצה בלבד|Pants are only a suggestion
לסגור וילונות לפני שמסתובבים ככה|Curtains, before strolling like that
השכנים שומעים. להגביר מוזיקה|Neighbors can hear. Music up
בוקר טוב, סקסי|Good morning, sexy
לילה טוב. או שלא|Good night. Or not
ללכת לישון מוקדם. לא לישון|Early to bed. Not to sleep
להתגעגע בקול|Miss them out loud
״אני בדרך״ עם קריצה|“On my way”, with a wink
להביא משהו מתוק. חוץ ממך|Bring something sweet. Besides you
קצפת. לא לעוגה|Whipped cream. Not for cake
תותים ושוקולד, תעשו את החשבון|Strawberries and chocolate, you figure it out
לתכנן סופ״ש בלי ילדים|Plan a kid-free weekend
להזמין חדר במלון, סתם ככה|Book a hotel room, just because
לשחק אמת או חובה|Play truth or dare
לספר פנטזיה קטנה|Share a little fantasy
להזכיר להם כמה הם מושכים|Tell them how hot they are
כאב ראש? לנוח זה בסדר גמור|Headache? Resting is totally fine
להגיד לא זה גם סקסי|Saying no is fine too`,
daily:`
לקום מהמיטה. כן, עכשיו|Get out of bed. Yes, now
לסדר את המיטה|Make the bed
לפתוח חלון|Open a window
לשתות כוס מים ראשונה|First glass of water
לאכול ארוחת בוקר|Eat breakfast
לצחצח שיניים|Brush your teeth
לשטוף פנים|Wash your face
להתלבש למזג האוויר|Dress for the weather
לבדוק מה מזג האוויר|Check the weather
לקחת מפתחות|Take your keys
לקחת ארנק|Take your wallet
לקחת טלפון|Take your phone
לקחת מטען|Take a charger
לקחת אוזניות|Take your headphones
לקחת בקבוק מים|Take a water bottle
לקחת משקפי שמש|Take your sunglasses
לקחת מטרייה|Take an umbrella
לבדוק שהגז כבוי|Check the gas is off
לבדוק שהדלת נעולה|Check the door is locked
לכבות את האורות|Turn off the lights
לכבות את המזגן|Turn off the AC
לסגור חלונות לפני שיוצאים|Close the windows before leaving
לצאת בזמן|Leave on time
עוד עשר דקות יוצאים|Leaving in ten minutes
לבדוק את היומן של היום|Check today’s calendar
לבחור משימה אחת חשובה|Pick one important task
לענות להודעה שמחכה|Answer the waiting message
להחזיר שיחה|Return that call
להטעין את הטלפון|Charge your phone
להטעין את השעון|Charge your watch
להטעין את האוזניות|Charge your headphones
לגבות את התמונות|Back up your photos
למחוק תמונות מיותרות|Delete the extra photos
לפנות את ההתראות|Clear your notifications
לבדוק את חשבון הבנק|Check your bank account
לשלם את החשבון|Pay that bill
לחדש את המנוי לתחבורה|Renew your transit pass
למלא דלק|Fill up the tank
לבדוק איפה החנית|Note where you parked
להחנות כחוק|Park where it is allowed
לאסוף את החבילה|Pick up the package
לקנות בדרך הביתה|Shop on the way home
להביא חלב|Get milk
להביא לחם|Get bread
להביא ביצים|Get eggs
לקחת תיק לקניות|Bring a shopping bag
להפשיר משהו לערב|Defrost something for tonight
להכין אוכל למחר|Prepare food for tomorrow
להכין בגדים למחר|Lay out tomorrow’s clothes
להכין את התיק למחר|Pack tomorrow’s bag
לכוון שעון מעורר|Set the alarm
להניח את הטלפון|Put the phone down
ללכת לישון בזמן|Go to bed on time
עוד סרטון אחד זה אף פעם לא אחד|One more video is never one
לכתוב שלושה דברים טובים מהיום|Write three good things from today
לתכנן את מחר בשלוש שורות|Plan tomorrow in three lines
לקחת הפסקה|Take a break
לנשום עמוק שלוש פעמים|Three deep breaths
להתמתח|Stretch
לצאת לאוויר|Step outside
להסתכל רחוק מהמסך|Look away from the screen
לפנות את השולחן|Clear the table
לזרוק את הזבל בדרך|Take the trash on your way
להוריד משהו אחד מהרשימה|Cross one thing off the list
לעשות עכשיו את מה שלוקח שתי דקות|Do the two-minute thing now
להפסיק לדחות את זה|Stop putting it off
לקרוא עשרה עמודים|Read ten pages
להקשיב לשיר אהוב|Play a favorite song
לחייך לאדם הראשון היום|Smile at the first person today
לומר תודה למישהו|Thank someone
לבדוק דואר|Check the mail
לענות למייל אחד|Answer one email
לבטל מנוי שלא בשימוש|Cancel an unused subscription
לעדכן את הטלפון|Update your phone
להחליף סיסמה ישנה|Change an old password
לבדוק תוקף של כרטיס|Check a card’s expiry date
לבדוק תוקף של דרכון|Check your passport’s expiry
לקבוע את התור שנדחה|Book the appointment you postponed
לאשר הגעה|RSVP
לקנות מתנה בזמן|Buy the gift in time
להחזיר את מה ששאלת|Return what you borrowed
להביא את מה שהבטחת|Bring what you promised
לרשום את הרעיון לפני שיברח|Write the idea down before it escapes
לבדוק שיש כסף בתחבורה|Check your travel card balance
לקחת תעודה מזהה|Take your ID
לנקות את המשקפיים|Clean your glasses
לנקות את מסך הטלפון|Wipe your phone screen
לרוקן את הכיסים לפני כביסה|Empty pockets before laundry
להשקות את העציץ|Water the plant
לתת אוכל לחיית המחמד|Feed the pet
להוציא את הכלב|Walk the dog
לשים קרם הגנה|Put on sunscreen
לקחת סוודר|Take a sweater
לארוז משהו לנשנש|Pack a snack
לבדוק את זמני האוטובוס|Check the bus times
לשלוח את המיקום כשמגיעים|Share your location on arrival
לכתוב שהגעת|Say you got there
להוריד את הנעליים ולנוח|Shoes off and rest
לסכם את היום בחיוך|End the day with a smile
לסגור את היום על ירוק|Close the day well`,
family:`
להתקשר לאמא|Call mom
להתקשר לאבא|Call dad
להתקשר לסבתא|Call grandma
להתקשר לסבא|Call grandpa
לשלוח תמונה להורים|Send your parents a photo
לשאול איך עבר היום|Ask how their day went
לומר שאוהבים|Say I love you
לחבק מישהו בבית|Hug someone at home
לקבוע ארוחה משפחתית|Plan a family meal
לבוא בזמן לארוחת שישי|Be on time for Friday dinner
להביא משהו לארוחה|Bring something to dinner
לעזור לערוך שולחן|Help set the table
לפנות את הצלחת|Clear your plate
להדיח כלים בלי שיבקשו|Do the dishes unasked
להוציא זבל לפני שמזכירים|Take out the trash before being told
לברך על יום ההולדת|Send birthday wishes
לקנות מתנה למשפחה|Buy a family gift
לבדוק מתי ימי ההולדת הקרובים|Check upcoming birthdays
לשאול אם צריך משהו מהסופר|Ask if they need anything from the store
להסיע כשמבקשים|Give the ride
לאסוף את הילדים|Pick up the kids
להביא את הילדים בזמן|Drop the kids off on time
לבדוק שיעורי בית עם הילדים|Check homework with the kids
לקרוא סיפור לפני השינה|Read a bedtime story
לשחק רבע שעה בלי טלפון|Play fifteen minutes, no phone
להכין כריך לבית הספר|Make the school sandwich
לארוז בקבוק מים לילד|Pack the kid’s water
לחתום על האישור|Sign the school form
לשלם על החוג|Pay for the class
לבוא לאסיפת הורים|Go to the parents’ meeting
לשאול את אחותך מה נשמע|Check in with your sister
לשאול את אחיך מה נשמע|Check in with your brother
להציק לאחים קצת|Bother your siblings a little
להחזיר את המטען של אחותך|Return your sister’s charger
לא לאכול את השארית של מישהו|Leave that leftover alone
לשאול את הדודה מה שלומה|Ask how your aunt is
לשלוח ד״ש לבני הדודים|Say hi to the cousins
לתאם ביקור אצל סבתא|Arrange a visit to grandma
להביא פרחים הביתה|Bring flowers home
להכין קפה למישהו|Make someone a coffee
להגיד תודה על האוכל|Say thanks for the meal
להתנצל ראשון|Apologize first
לוותר על הוויכוח הקטן|Let the small argument go
להקשיב בלי לתקן|Listen without fixing
לשאול מה היה הכי כיף היום|Ask what the best part was
לקבוע ערב משחקים|Plan a game night
לבחור סרט לכולם|Pick a movie for everyone
לצאת לטיול משפחתי|Go on a family walk
לצלם תמונה של כולם|Take a photo of everyone
להדפיס תמונה להורים|Print a photo for your parents
לבקש מתכון מסבתא|Ask grandma for a recipe
לשמוע סיפור מסבא|Hear a story from grandpa
לעזור להורים עם הטלפון|Help your parents with their phone
להזכיר להורים תרופה|Remind your parents about medicine
ללוות לתור לרופא|Go along to the doctor
לשאול אם ישנו טוב|Ask if they slept well
להשאיר פתק על המקרר|Leave a note on the fridge
לשלוח לב בלי סיבה|Send a heart for no reason
להודיע שחוזרים מאוחר|Say you’ll be late
להודיע שהגעת בשלום|Say you arrived safely
לענות להורים, גם קצר|Reply to your parents, even briefly
לא להשאיר את ההורים על וי כחול|Don’t leave your parents on read
להצטרף לקבוצה המשפחתית לרגע|Drop into the family group
לשאול מי צריך עזרה|Ask who needs help
לקפל כביסה ביחד|Fold laundry together
לבשל ביחד|Cook together
ללמד את הילד משהו קטן|Teach your kid something small
לשבח את הילד על מאמץ|Praise your kid’s effort
לתת מחמאה לבן או בת הזוג|Compliment your partner
לקבוע זמן רק לשניכם|Set time for just you two
לזכור את יום הנישואין|Remember your anniversary
להביא את מה שביקשו|Bring what they asked for
לטפל בחיית המחמד ביחד|Care for the pet together
לשאול את ההורים איך הבריאות|Ask your parents about their health
להזמין את ההורים אליך|Invite your parents over
לעזור לסבתא בקניות|Help grandma shop
לתקן משהו בבית ההורים|Fix something at your parents’
לשלוח לאמא שיר|Send mom a song
לשלוח לאבא בדיחה|Send dad a joke
לתאם את החג|Plan the holiday
לשאול מה להביא לחג|Ask what to bring for the holiday
להתקשר לפני שבת|Call before Shabbat
לבקש עזרה כשצריך|Ask for help when you need it
לספר להם משהו טוב שקרה|Tell them something good
לשאול את הילדים מי החבר החדש|Ask the kids about new friends
להשאיר את הטלפון מחוץ לשולחן|No phones at the table
להגיד בוקר טוב לכולם|Say good morning to everyone
להגיד לילה טוב|Say good night
לאסוף את הדואר להורים|Get your parents’ mail
לדאוג למתנה ליום האם|Sort out Mother’s Day
לדאוג למתנה ליום האב|Sort out Father’s Day
לבדוק מה עם הקרוב שלא שמעת ממנו|Check on a quiet relative
להזכיר מי אוסף היום|Remind who does pickup today
להחליט מה אוכלים בערב|Decide what’s for dinner
להחזיר קופסאות לאמא|Return mom’s containers
להביא ממתק קטן|Bring a small treat
לפרגן לאח על משהו|Cheer your sibling on
לשאול את אבא על העבודה|Ask dad about work
לשאול את אמא על עצמה|Ask mom about herself
לבלות שעה בלי לו״ז|Spend an unplanned hour together`,
friends:`
מה קורה איתך?|How are you doing?
מזמן לא דיברנו, מתי קפה?|It’s been a while, coffee?
יש תוכניות לסופ״ש?|Any weekend plans?
בא לך להיפגש היום?|Want to meet today?
בא לך להיפגש השבוע?|Free to meet this week?
לקבוע תאריך, לא רק ״חייבים״|Set a date, not just “we should”
לפתוח קבוצה ולסגור תוכנית|Open a group and make a plan
יוצאים הערב?|Going out tonight?
סרט אצלי?|Movie at my place?
פיצה עליי|Pizza is on me
הגלידה הבאה עליך|Next ice cream is on you
טיול בשבת?|A walk on Saturday?
ים, מי בא?|Beach, who’s in?
משחק כדורגל היום, באים?|Match today, coming?
ערב משחקים, להביא חטיפים|Game night, bring snacks
מה השיר שלך השבוע?|Your song of the week?
המלצה לסדרה, עכשיו|I need a show to watch, now
ראית את זה?|Did you see this?
איפה הממים?|Where are the memes?
לשלוח לחבר מם|Send a friend a meme
לענות להודעה שענית לה רק בראש|Answer the message you answered in your head
שני וי כחולים ואפס תשובה, נו?|Two blue ticks, no answer, well?
חשבתי עליך, זהו|Thinking of you, that’s all
התגעגעתי|I missed you
תזכורת: יש לך חברים מעולים|Reminder: you have great friends
אתה אלוף, שתדע|You’re a champion, just so you know
בהצלחה היום!|Good luck today!
איך היה המבחן?|How was the exam?
איך היה הראיון?|How was the interview?
איך היה הדייט? פרטים|How was the date? Details
איך עבר השבוע?|How was your week?
ישנת בכלל?|Did you even sleep?
אכלת היום משהו אמיתי?|Had a real meal today?
לשתות מים, זו פקודה חברית|Drink water, friendly order
להגיע בזמן, בפעם הזאת|Be on time, this once
אני מאחר בעשר דקות|Running ten minutes late
יצאתי|On my way
איפה אתם?|Where are you all?
שומרים לך מקום|Saving you a seat
להביא את הדבר ששכחת|Bring the thing you forgot
להחזיר לי את הספר|Give me back my book
להחזיר לי את המטען|Give me back my charger
להעביר את הכסף על אתמול|Send the money for yesterday
מי משלם הפעם?|Who’s paying this time?
מזל טוב!|Happy birthday!
מחר יום הולדת של מישהו, לא לשכוח|Someone’s birthday tomorrow, don’t forget
להתחלק במתנה?|Split a gift?
לאשר הגעה לאירוע|Confirm you’re coming
מה לובשים?|What are we wearing?
מי אוסף את מי?|Who’s picking up who?
לא לבטל ברגע האחרון|No last-minute cancelling
מתאמנים ביחד?|Train together?
ריצה בבוקר?|Morning run?
לומדים ביחד?|Study together?
קפה של בוקר?|Morning coffee?
צהריים ביחד?|Lunch together?
להתקשר אליי כשאפשר|Call me when you can
יש לי חדשות|I’ve got news
צריך עצה ממך|I need your advice
אני פה אם צריך|I’m here if you need
רוצה לדבר על זה?|Want to talk about it?
איך אתה מרגיש היום?|How are you feeling today?
שולח חיבוק|Sending a hug
עבר היום הקשה?|Did the hard day pass?
גאה בך|Proud of you
סיפרת לי שתעשה את זה, נו?|You said you’d do it, so?
לקום! אני כבר ער|Get up! I’m already up
לישון, מחר נדבר|Sleep, talk tomorrow
לילה טוב, ולכבות את המסך|Good night, screen off
בוקר טוב, חבר|Good morning, friend
שבוע טוב!|Have a good week!
שבת שלום|Shabbat shalom
חג שמח!|Happy holiday!
לשלוח את התמונות מאתמול|Send yesterday’s photos
למחוק את התמונה הזאת, בבקשה|Please delete that photo
זוכר את הפעם ההיא?|Remember that time?
בא לך לבשל משהו ביחד?|Cook something together?
יש מקום חדש שחייבים לנסות|A new place we have to try
הופעה בחודש הבא, קונים?|Show next month, buying?
לתכנן חופשה|Plan a trip
לבדוק מי פנוי בחמישי|Check who’s free Thursday
מתי באים לבקר?|When are you visiting?
עזרה בהובלה? בתמורה לפיצה|Help me move? Pizza included
להשאיר לי חתיכה|Save me a piece
לא לספר, אבל...|Don’t tell, but…
ניצחתי, לתעד|I won, write it down
נקמה במשחק, מתי?|Rematch, when?
עדכון קטן: אני בסדר|Small update: I’m fine
תגיד כשהגעת הביתה|Text me when you’re home
לנהוג בזהירות|Drive safe
להתלבש חם|Dress warm
לקחת הפסקה מהעבודה|Take a break from work
לצאת לאוויר, זה חינם|Go outside, it’s free
מה למדת היום?|What did you learn today?
דבר טוב אחד מהיום, לשתף|Share one good thing
בא לי לצחוק, ספר משהו|I need a laugh, tell me something
להכיר לי את החבר החדש|Introduce me to the new friend
לקבוע את המפגש הבא לפני שהולכים|Book the next hangout before leaving
אין כמוך|There’s no one like you
להגיד שכיף איתך|Say you love their company`,
study:`
לפתוח את הספר. רק לפתוח|Open the book. Just open it
ללמוד 25 דקות ברצף|Study 25 minutes straight
הפסקה של חמש דקות|Five-minute break
לשים את הטלפון בחדר אחר|Put the phone in another room
לבחור נושא אחד להיום|Pick one topic for today
לסכם את ההרצאה|Summarize the lecture
לעבור על הסיכום מאתמול|Review yesterday’s notes
לפתור שלוש שאלות|Solve three questions
לפתור מבחן משנה שעברה|Do last year’s exam
לסמן מה לא ברור|Mark what’s unclear
לשאול את המרצה|Ask the lecturer
לשלוח מייל למתרגל|Email the tutor
להגיש את התרגיל|Submit the assignment
לבדוק מה תאריך ההגשה|Check the due date
להתחיל את העבודה היום|Start the paper today
לכתוב פסקה אחת|Write one paragraph
לכתוב את הפתיחה|Write the introduction
לכתוב את המסקנות|Write the conclusion
להגיה לפני הגשה|Proofread before submitting
לבדוק את המקורות|Check your sources
לשמור גיבוי לקובץ|Back up the file
להדפיס את מה שצריך|Print what you need
להביא מחשבון|Bring a calculator
להביא תעודה למבחן|Bring ID to the exam
להגיע מוקדם למבחן|Arrive early for the exam
לישון טוב לפני המבחן|Sleep well before the exam
לאכול לפני המבחן|Eat before the exam
לקרוא את כל השאלות לפני שמתחילים|Read all questions first
לחלק את הזמן במבחן|Pace yourself in the exam
לבדוק תשובות לפני שמגישים|Check answers before handing in
ללמוד עשר מילים חדשות|Learn ten new words
לתרגל שפה רבע שעה|Practice a language for 15 minutes
לחזור על כרטיסיות|Review your flashcards
להכין כרטיסיות|Make flashcards
להסביר את החומר בקול|Explain it out loud
ללמד מישהו את הנושא|Teach someone the topic
לצפות בהרצאה שפספסת|Watch the lecture you missed
להשלים סיכום מחבר|Get notes from a friend
לקרוא את המאמר|Read the article
לקרוא עשרה עמודים מהחומר|Read ten pages of material
לסדר את שולחן הלימוד|Tidy your desk
להכין בקבוק מים לפני|Water on the desk first
לסגור טאבים מיותרים|Close extra tabs
לכבות התראות בזמן לימוד|Mute notifications while studying
להשמיע מוזיקה שקטה|Put on quiet music
לתכנן את שבוע הלימודים|Plan the study week
לפרק את המשימה לשלבים|Break the task into steps
להתחיל מהקשה|Start with the hardest
לסיים משהו קטן קודם|Finish something small first
לרשום מה הספקת|Write down what you got done
לפרגן לעצמך על שעה של לימוד|Credit yourself for an hour of study
להירשם לקורס|Register for the course
לבדוק את מערכת השעות|Check the timetable
לשלם שכר לימוד|Pay tuition
להחזיר ספר לספרייה|Return the library book
להאריך השאלה|Renew the loan
להזמין חדר לימוד|Book a study room
לקבוע לימוד עם חבר|Set a study session with a friend
להצטרף לקבוצת הלימוד|Join the study group
לשתף את הסיכום שלך|Share your summary
להגיע לשיעור בזמן|Be on time for class
להביא את המחברת|Bring your notebook
להטעין את המחשב|Charge the laptop
לשבת זקוף|Sit up straight
להסתכל החוצה לדקה|Look outside for a minute
לקום ולהתמתח בין פרקים|Stretch between chapters
לא לדחות למחר|Don’t push it to tomorrow
רק עמוד אחד, ואז נראה|Just one page, then see
ציון אחד לא מגדיר אותך|One grade doesn’t define you
גם חצי שעה נחשבת|Half an hour counts too
מחר תודה לעצמך|Tomorrow you’ll thank yourself
לבדוק את הציון|Check your grade
לערער אם צריך|Appeal if you need to
לעבור על הטעויות|Go over the mistakes
לשמור חומר בתיקייה מסודרת|File your material
לתת שם ברור לקבצים|Name your files clearly
לבדוק את אתר הקורס|Check the course site
לקרוא את ההנחיות שוב|Reread the instructions
לשאול בפורום|Ask on the forum
להתחיל להתכונן שבוע לפני|Start preparing a week ahead
לעשות מפת מושגים|Draw a mind map
לשנן את הנוסחאות|Memorize the formulas
להכין דף נוסחאות|Make a formula sheet
לתרגל את המצגת|Rehearse the presentation
להכין את השקפים|Make the slides
לתזמן את המצגת|Time your talk
לבדוק שהמצגת נפתחת|Check the slides open
לדבר לאט בהצגה|Speak slowly when presenting
לקרוא ספר לא מהחומר|Read something just for you
ללמוד משהו חדש היום|Learn one new thing today
לשמוע פודקאסט לימודי|Play an educational podcast
לתרגל הקלדה|Practice typing
לתרגל נגינה|Practice your instrument
לכתוב את מה שלמדת בשלוש שורות|Write what you learned in three lines
לקבוע מטרה לסמסטר|Set a goal for the term
לבדוק מלגות|Look for scholarships
לפגוש יועץ לימודים|See an academic advisor
לסגור את המחשב בשעה קבועה|Shut the laptop at a set time
לישון, המוח מסדר בלילה|Sleep, the brain files things at night
לסגור את המחברת ולהגיד כל הכבוד|Close the notebook, well done`,
work:`
לבדוק את היומן|Check the calendar
לבחור שלוש משימות להיום|Pick three tasks for today
להתחיל מהמשימה הגדולה|Start with the big task
לענות למיילים דחופים|Answer urgent emails
לסגור את המייל לשעה|Close email for an hour
להיכנס לפגישה בזמן|Join the meeting on time
עוד חמש דקות פגישה|Meeting in five minutes
להכין נקודות לפגישה|Prepare points for the meeting
לשלוח סיכום פגישה|Send the meeting summary
לקבוע פגישת המשך|Book the follow-up
לבטל פגישה מיותרת|Cancel a needless meeting
להדליק מצלמה|Turn the camera on
להשתיק את המיקרופון|Mute your mic
לעדכן את הסטטוס|Update your status
לשלוח את הדוח|Send the report
לשלוח את הצעת המחיר|Send the quote
לשלוח חשבונית|Send the invoice
לבדוק תשלום שלא הגיע|Chase the missing payment
למלא שעות|Fill in your hours
להגיש החזר הוצאות|File your expenses
לבקש חופשה|Request time off
לבדוק תלוש משכורת|Check your payslip
לעקוב אחרי הלקוח|Follow up with the client
להתקשר ללקוח|Call the client
להודות ללקוח|Thank the client
לענות לשאלה של הצוות|Answer the team’s question
לעדכן את המנהל|Update your manager
לבקש משוב|Ask for feedback
לתת משוב טוב|Give good feedback
לפרגן לעמית|Praise a colleague
להביא קפה לעמית|Bring a colleague coffee
לאכול צהריים, לא מול המסך|Lunch away from the screen
הפסקת קפה|Coffee break
לקום מהכיסא|Get up from the chair
לשתות מים בעבודה|Drink water at work
להתמתח ליד השולחן|Stretch at your desk
להוריד כתפיים|Drop your shoulders
להסתכל רחוק עשרים שניות|Look far for twenty seconds
לשמור את הקובץ|Save the file
לגבות את העבודה|Back up your work
לעדכן את רשימת המשימות|Update the task list
לסגור משימה פתוחה|Close an open task
להעביר משימה למי שמתאים|Delegate a task
להגיד לא בנימוס|Say no, politely
לשאול לפני שמנחשים|Ask before guessing
לכתוב מה תקוע|Write down what’s blocked
לבקש עזרה|Ask for help
לבדוק דדליין|Check the deadline
להתחיל את המצגת|Start the deck
לבדוק שגיאות לפני שליחה|Proofread before sending
לצרף את הקובץ לפני ששולחים|Attach the file before sending
לבדוק את הנמענים|Check the recipients
לא לענות בכעס|Don’t reply angry
לחכות שעה לפני המייל הזה|Wait an hour before that email
לסדר את שולחן העבודה|Tidy your work desk
לסגור טאבים|Close tabs
לנקות את תיבת הדואר|Clear the inbox
לתכנן את מחר|Plan tomorrow
לתכנן את השבוע|Plan the week
לסכם את השבוע|Wrap up the week
לרשום הישג מהיום|Note today’s win
לעדכן קורות חיים|Update your CV
ללמוד כלי חדש|Learn a new tool
לקרוא משהו מקצועי|Read something professional
לשלוח הודעה לאיש קשר ישן|Message an old contact
להתכונן לשיחה השנתית|Prepare for the review
לבקש העלאה|Ask for that raise
להגיע בזמן לעבודה|Get to work on time
לקחת תג כניסה|Take your entry badge
לקחת מחשב נייד|Take your laptop
לקחת מטען למחשב|Take the laptop charger
להזמין ציוד שחסר|Order missing supplies
לבדוק את הקופה|Check the register
לספור מלאי|Count the stock
להזמין סחורה|Order stock
לפתוח את המשמרת|Open the shift
לסגור את המשמרת|Close the shift
לבדוק את סידור העבודה|Check the shift schedule
למסור משמרת מסודרת|Hand over the shift properly
להחליף משמרת עם מישהו|Swap a shift
להביא מדים נקיים|Bring a clean uniform
לנעול בסוף היום|Lock up at the end
לכבות את המחשב|Shut down the computer
לסיים לעבוד בזמן|Finish on time
להשתיק התראות עבודה בערב|Mute work alerts tonight
לא לבדוק מייל במיטה|No email in bed
העבודה תחכה גם מחר|Work will still be there tomorrow
עשית מספיק היום|You did enough today
לצאת להפסקה אמיתית|Take a real break
לאחל בוקר טוב לצוות|Wish the team good morning
לברך עמית ביום הולדת|Wish a colleague happy birthday
לקבל את העובד החדש|Welcome the new person
לתאם אירוע צוות|Plan a team event
לתרום למתנה משותפת|Chip in for the group gift
להחזיר את הציוד ששאלת|Return borrowed equipment
לבדוק שהמדפסת לא תפוסה|Collect your printout
לחגוג סיום פרויקט|Celebrate finishing the project
לנשום לפני השיחה הבאה|Breathe before the next call
לתעד את ההחלטות|Write down the decisions
להגיד תודה לצוות|Thank the team`,
fit:`
ללבוש בגדי ספורט. זה חצי מהדרך|Put on gym clothes, halfway there
ללכת לאימון|Go to the workout
להכין תיק אימון|Pack the gym bag
לקחת מגבת|Take a towel
לקחת בקבוק לאימון|Bring water to the gym
חימום לפני הכול|Warm up first
מתיחות אחרי האימון|Stretch after training
ללכת עשר דקות|Walk for ten minutes
ללכת אלפיים צעדים עכשיו|Two thousand steps now
לסגור את יעד הצעדים|Close your step goal
לעלות במדרגות|Take the stairs
לרדת תחנה קודם|Get off a stop early
עשרים סקוואטים|Twenty squats
עשר שכיבות סמיכה|Ten push-ups
פלאנק של חצי דקה|Thirty-second plank
שלושים כפיפות בטן|Thirty crunches
עשרים מכרעים|Twenty lunges
חמישים קפיצות כוכב|Fifty jumping jacks
לקפוץ בחבל שלוש דקות|Skip rope for three minutes
לתלות על מתח|Hang from the bar
גשר ישבן, חמש עשרה פעמים|Fifteen glute bridges
עשר חזרות ואז נדבר|Ten reps, then we talk
סט אחד זה יותר מאפס|One set beats none
לרוץ שני קילומטר|Run two kilometers
לרוץ בקצב של שיחה|Run at a chatting pace
לצאת לרכיבה|Go for a ride
ללכת לשחות|Go for a swim
שיעור יוגה|Yoga class
שיעור פילאטיס|Pilates class
לרקוד שיר שלם|Dance a whole song
אימון רגליים, לא לדלג|Leg day, no skipping
אימון גב|Back day
אימון חזה|Chest day
אימון כתפיים|Shoulder day
אימון ידיים|Arm day
אימון ליבה|Core day
יום מנוחה, בלי אשמה|Rest day, guilt free
להירשם לשיעור|Book the class
לחדש מנוי לחדר כושר|Renew the gym pass
לתעד את המשקלים|Log your weights
להוסיף קצת משקל היום|Add a little weight today
להקפיד על טכניקה|Form first
לנשום בזמן המאמץ|Breathe through the effort
לנוח דקה בין סטים|Rest a minute between sets
להחזיר משקולות למקום|Rack your weights
לנגב את המכשיר|Wipe the machine
לאכול חלבון אחרי האימון|Protein after training
לאכול משהו שעה לפני|Eat an hour before
לשתות תוך כדי אימון|Sip while you train
מקלחת אחרי האימון|Shower after training
לכבס את בגדי הספורט|Wash your gym clothes
לאוורר את הנעליים|Air your shoes
להחליף נעלי ריצה שחוקות|Replace worn running shoes
להטעין אוזניות לאימון|Charge headphones for the gym
להכין פלייליסט|Make a workout playlist
לקבוע אימון עם חבר|Book a workout with a friend
לשלוח לחבר: מתאמנים?|Ask a friend to train
אימון בוקר לפני שהיום תופס|Train before the day grabs you
אימון ערב, גם קצר|Evening workout, even short
עשר דקות נחשבות|Ten minutes count
לא חייבים להיות מושלמים, רק להגיע|No need to be perfect, just show up
להתאמן גם בלי חשק|Train even without the mood
הספה תחכה|The sofa will wait
להתחיל, החשק יגיע|Start, the mood follows
מתיחת צוואר|Neck stretch
סיבובי כתפיים|Shoulder rolls
מתיחת ירך|Hip stretch
מתיחת תאומים|Calf stretch
מתיחת גב תחתון|Lower back stretch
לעמוד על רגל אחת לדקה|Stand on one leg for a minute
לתרגל שיווי משקל|Practice balance
חמש דקות ניידות|Five minutes of mobility
להתגלגל על רולר|Foam roll
ללכת בזמן שיחת טלפון|Walk while on the phone
הליכה אחרי ארוחת צהריים|A walk after lunch
הליכה אחרי ארוחת ערב|A walk after dinner
טיול בטבע בסופ״ש|A weekend hike
משחק כדור עם חברים|A ball game with friends
לנסות ספורט חדש|Try a new sport
לקבוע יעד לחודש|Set a goal for the month
לבדוק כמה התקדמת|Check your progress
לצלם תמונת התקדמות|Take a progress photo
להשוות רק לעצמך|Compare only with yourself
לפרגן לגוף על מה שעשה|Thank your body
לישון טוב, השריר גדל בלילה|Sleep, muscles grow at night
לא להתאמן על כאב|Don’t train through pain
להקשיב לגוף היום|Listen to your body today
להתחיל בעדינות אחרי הפסקה|Ease back in after a break
להוסיף אימון השבוע|Add one workout this week
שלושה אימונים השבוע|Three workouts this week
לסיים את השבוע חזק|Finish the week strong
להביא גומיות התנגדות|Bring resistance bands
לפרוס מזרן|Roll out the mat
חמש דקות בטן|Five minutes of abs
ספרינט קצר|A short sprint
ללכת לאט זה גם ללכת|Slow walking is still walking
לקום, לזוז, לחזור|Up, move, back
עוד חזרה אחת|One more rep
כל הכבוד שהתאמנת|Well done for training
לקום בחיוך לאימון הבא|Look forward to the next one`,
body:`
כוס מים עכשיו|A glass of water now
קפה לא נחשב כמים|Coffee doesn’t count as water
למלא את הבקבוק|Refill your bottle
לאכול משהו אמיתי|Eat something real
לא לדלג על צהריים|Don’t skip lunch
לאכול פרי|Eat a fruit
לאכול ירק|Eat a vegetable
נשנוש בריא|A healthy snack
לאכול לאט|Eat slowly
להפסיק לאכול כששבעים|Stop when full
פחות מלח היום|Less salt today
פחות סוכר היום|Less sugar today
קפה אחרון לפני ארבע|Last coffee before four
לקחת ויטמין|Take your vitamin
לקחת תרופה|Take your medicine
לקחת גלולה|Take your pill
לקחת ברזל עם משהו חומצי|Take iron with something sour
לחדש מרשם|Renew the prescription
לאסוף תרופות מבית המרקחת|Pick up your medicine
לקבוע תור לרופא משפחה|Book a doctor’s visit
לקבוע תור לשיננית|Book a dental cleaning
לקבוע בדיקת עיניים|Book an eye test
לקבוע בדיקות דם|Book blood tests
לבדוק תוצאות בדיקה|Check your test results
ללכת לתור היום|Appointment today
להביא כרטיס קופה|Bring your health card
לרשום שאלות לרופא|Write questions for the doctor
לשים קרם הגנה|Apply sunscreen
לחדש קרם הגנה|Reapply sunscreen
למרוח קרם לחות|Moisturize
שפתון לחות|Lip balm
לשטוף ידיים|Wash your hands
לצחצח שיניים לפני שינה|Brush before bed
חוט דנטלי|Floss
להחליף מברשת שיניים|Replace your toothbrush
להוריד איפור לפני שינה|Remove makeup before bed
לגזור ציפורניים|Trim your nails
לקבוע תספורת|Book a haircut
להתקלח|Take a shower
לישון שבע שעות לפחות|At least seven hours of sleep
להתחיל להתארגן לשינה|Start winding down
להוריד אור מסך|Dim the screen
בלי טלפון במיטה|No phone in bed
לאוורר את החדר לפני שינה|Air the room before sleep
לקום בלי נודניק|Up without snoozing
לשבת זקוף|Sit up straight
להוריד כתפיים מהאוזניים|Shoulders down
לשחרר את הלסת|Relax your jaw
למצמץ, העיניים יבשות|Blink, your eyes are dry
להסתכל לאופק|Look at the horizon
לנשום: ארבע פנימה, ארבע החוצה|Breathe: four in, four out
דקה של שקט|A minute of quiet
מדיטציה קצרה|A short meditation
לצאת לשמש לרבע שעה|Fifteen minutes of sun
לצאת לאוויר צח|Get fresh air
לקום כל שעה|Stand up every hour
לגשת לשירותים, לא להתאפק|Go to the bathroom, don’t hold it
להתלבש חם|Dress warmly
לקחת טישו|Take tissues
לשתות משהו חם|Drink something warm
לנוח אם חולים|Rest if you’re sick
למדוד חום|Check your temperature
לבדוק לחץ דם|Check blood pressure
לבדוק סוכר|Check your sugar
לקחת משאף|Take your inhaler
לקחת תרופה לאלרגיה|Take your allergy medicine
להחליף עדשות|Change your lenses
להוציא עדשות לפני שינה|Take lenses out before bed
לנקות אוזניות|Clean your earbuds
להנמיך ווליום|Lower the volume
לעקוב אחרי המחזור|Track your cycle
לתרום דם כשאפשר|Donate blood if you can
בדיקה עצמית חודשית|Monthly self-check
לחדש חיסון|Check your vaccines
להכין ארוחות לשבוע|Meal prep for the week
לשתות תה צמחים בערב|Herbal tea tonight
ארוחת ערב מוקדמת|An early dinner
לשתף מישהו איך אתם מרגישים|Tell someone how you feel
לבקש עזרה כשכבד|Ask for help when it’s heavy
לקחת נשימה לפני תגובה|Breathe before reacting
לכתוב מה מציק|Write what’s bothering you
לעשות משהו שעושה טוב|Do something that feels good
להגיד לעצמך מילה טובה|Say something kind to yourself
לא חייבים להספיק הכול|You needn’t do it all
מותר לנוח|Rest is allowed
לשמוע שיר שמרגיע|Play a calming song
להתפנק באמבטיה|Enjoy a bath
להרים רגליים לכמה דקות|Put your feet up
לעסות את הצוואר|Massage your neck
למתוח את פרקי הידיים|Stretch your wrists
לבדוק תנוחה מול המחשב|Check your desk posture
להתאים את גובה המסך|Raise your screen
לקחת הפסקה מהרשתות|A break from social media
לחייך, זה עוזר|Smile, it helps
לצחוק ממשהו היום|Laugh at something today
לשתות עוד כוס, בטוח|One more glass, really
לאכול ארוחת ערב בנחת|A calm dinner
להתפנות לעצמך לרבע שעה|Fifteen minutes just for you
הגוף ביקש מים, לענות לו|Your body asked for water, answer it
בדיקה: מתי שתית לאחרונה?|When did you last drink?`,
home:`
להוציא זבל|Take out the trash
להוציא מיחזור|Take out the recycling
להחזיר בקבוקים|Return the bottles
להדיח כלים|Do the dishes
להפעיל מדיח|Run the dishwasher
לרוקן מדיח|Empty the dishwasher
להפעיל כביסה|Start the laundry
להוציא את הכביסה מהמכונה|Move the wet laundry
לתלות כביסה|Hang the laundry
להוריד כביסה|Take in the laundry
לקפל כביסה|Fold the laundry
לסדר את הארון|Sort the closet
להחליף מצעים|Change the sheets
להחליף מגבות|Change the towels
לשאוב אבק|Vacuum
לשטוף רצפה|Mop the floor
לנגב אבק|Dust
לנקות שירותים|Clean the toilet
לנקות מקלחת|Clean the shower
לנקות כיור|Clean the sink
לנקות את הכיריים|Clean the stove
לנקות את המקרר|Clean the fridge
לזרוק אוכל שפג|Toss expired food
לבדוק מה חסר במקרר|Check what the fridge needs
להכין רשימת קניות|Write a shopping list
לעשות קניות|Go shopping
להזמין משלוח מהסופר|Order groceries
לקנות נייר טואלט|Buy toilet paper
לקנות סבון|Buy soap
לקנות אבקת כביסה|Buy detergent
לקנות שקיות זבל|Buy trash bags
לקנות קפה|Buy coffee
לקנות פירות וירקות|Buy fruit and veg
לקנות אוכל לחיה|Buy pet food
לבשל לשבוע|Cook for the week
להכניס שאריות למקרר|Put leftovers away
להפשיר מהמקפיא|Take it out of the freezer
לכבות את התנור|Turn off the oven
לכבות את המגהץ|Unplug the iron
לכבות את הדוד|Turn off the water heater
להדליק את הדוד|Turn on the water heater
לנקות מסנן מזגן|Clean the AC filter
לנקות מסנן מייבש|Empty the dryer filter
להחליף נורה|Change the bulb
להחליף סוללות|Change the batteries
לבדוק גלאי עשן|Test the smoke alarm
לתקן את הברז המטפטף|Fix the dripping tap
להזמין טכנאי|Call a technician
לשלם חשמל|Pay the electricity
לשלם מים|Pay the water bill
לשלם ארנונה|Pay property tax
לשלם ועד בית|Pay the building fee
לשלם שכר דירה|Pay the rent
לשלם אינטרנט|Pay for internet
לבדוק ביטוח דירה|Check home insurance
לקרוא מונים|Read the meters
להשקות עציצים|Water the plants
לדשן את הגינה|Feed the garden
לגזום|Prune
לנקות את המרפסת|Sweep the balcony
לנקות חלונות|Clean the windows
לסגור תריסים|Close the shutters
לנעול את הדלת|Lock the door
לאסוף דואר מהתיבה|Empty the mailbox
לאסוף חבילה מהדואר|Collect your parcel
להחזיר מוצר לחנות|Return an item
לשלוח לתיקון|Drop it off for repair
לאסוף מהניקוי היבש|Pick up the dry cleaning
לתת בגדים לצדקה|Donate old clothes
לזרוק משהו אחד מיותר|Throw out one useless thing
לסדר מגירה אחת|Tidy one drawer
לסדר את הכניסה|Tidy the entrance
עשר דקות סידור|A ten-minute tidy
להחזיר דברים למקום|Put things back
לסדר את המיטה|Make the bed
לאוורר את הבית|Air out the house
לרוקן את פח האמבטיה|Empty the bathroom bin
להאכיל את החתול|Feed the cat
לנקות ארגז חול|Clean the litter box
להוציא את הכלב|Walk the dog
לקחת לווטרינר|Take the pet to the vet
לנקות את האקווריום|Clean the tank
לשטוף את הרכב|Wash the car
לבדוק אוויר בגלגלים|Check tire pressure
לבדוק שמן ומים ברכב|Check oil and water
לקחת את הרכב לטסט|Take the car for its test
לחדש ביטוח רכב|Renew car insurance
לחדש רישיון רכב|Renew the car license
לבדוק אם יש דוח לשלם|Check for fines to pay
לשמור קבלה ואחריות|Keep the receipt and warranty
לסדר ניירת|Sort the paperwork
לגבות מסמכים|Back up documents
להכין את הבית לאורחים|Ready the home for guests
לקנות נרות לשבת|Buy candles for Shabbat
להדליק נרות בזמן|Light candles on time
להפעיל שעון שבת|Set the Shabbat timer
להביא עזרה לניקיון גדול|Get help for the big clean
לשאול את השכנים אם צריך משהו|Ask the neighbors if they need anything
לשבת וליהנות מבית נקי|Sit and enjoy the clean home
לבדוק שהחלונות סגורים לפני גשם|Close windows before rain`,
love:`
היום יש לך וייב מושלם|Your vibe is perfect today
החיוך שלך עושה סדר ביום|Your smile fixes the day
כל הכבוד על הדברים הקטנים שאף אחד לא רואה|Well done on the things nobody sees
הגעת עד לפה וזה לא מובן מאליו|You made it this far, that’s big
יש לך לב ענק|You have a huge heart
מה שנעשה היום מספיק|What got done today is enough
האנשים שלך ממש אוהבים אותך|Your people really love you
היום הזה עוד יכול להפתיע לטובה|Today can still surprise you
הביטחון הזה מתאים לך|That confidence suits you
מגיעה לך מדליה על להחזיק מעמד|You deserve a medal for hanging in
העולם נחמד יותר איתך|The world is nicer with you
יש לך טעם מעולה|You have great taste
אתם עושים את זה יותר טוב ממה שנדמה|You’re doing better than you think
מותר להיות גאים בעצמך|Be proud of yourself
זה בסדר לא להיות בסדר|It’s okay to not be okay
נעים להכיר אותך|It’s good knowing you
יש לך אנרגיה טובה|You bring good energy
הצחוק שלך מדבק|Your laugh is contagious
אפשר לסמוך עליך, וזה נדיר|You’re reliable, that’s rare
יש לך ראש טוב|You have a good head
הרעיונות שלך שווים זהב|Your ideas are gold
עבדת קשה ורואים|You worked hard and it shows
ההתקדמות שלך אמיתית|Your progress is real
גם צעד קטן נחשב|A small step counts
מחר יום חדש|Tomorrow is a fresh start
יש בך יותר כוח ממה שנדמה לך|You’re stronger than you think
האומץ שלך מעורר השראה|Your courage is inspiring
כיף שיש אותך|Glad you exist
עשית לי את היום|You made my day
אין עוד כמוך, בדקתי|There’s only one you, I checked
יש לך קסם|You’ve got magic
נראה לך טוב היום|Looking good today
הלבוש הזה יושב בול|That outfit works
הסגנון שלך חזק|Your style is strong
ההקשבה שלך שווה הרבה|Your listening means a lot
טוב לדבר איתך|Talking with you helps
יש לך סבלנות של מלאכים|You have the patience of a saint
ההומור שלך מציל ימים|Your humor saves days
הנדיבות שלך לא נעלמת|Your generosity gets noticed
יש לך חוש צדק|You have a sense of fairness
הסקרנות שלך יפה|Your curiosity is lovely
ניסית, וזה כבר משהו|You tried, that matters
טעות אחת לא מוחקת את כל הטוב|One mistake doesn’t erase the good
אפשר להתחיל מחדש בכל שעה|You can restart at any hour
יש לך זכות לנוח|You’ve earned a rest
אתם חשובים יותר מהרשימה|You matter more than the list
ליווית אנשים בלי לשים לב|You’ve carried people without noticing
מישהו חושב עליך עכשיו|Someone is thinking of you now
שולחים לך חיבוק גדול|A big hug for you
הכול יסתדר, צעד צעד|It’ll work out, step by step
יש לך עיניים טובות|You have kind eyes
הנוכחות שלך מרגיעה|Your presence is calming
יש לך מתנה לגרום לאנשים להרגיש בבית|You make people feel at home
עשית משהו קשה ולא ויתרת|You did a hard thing and stayed
אפשר להאט, אף אחד לא רודף|Slow down, nothing is chasing you
הדרך שלך טובה גם אם היא אחרת|Your way is good even if different
ממשיכים, בקצב שלך|Keep going, at your pace
היום מגיע לך משהו טעים|You deserve something tasty
היום מגיע לך פינוק|Treat yourself today
את הקרדיט הזה לקחת, הוא שלך|Take the credit, it’s yours
יש לך לב של זהב|Heart of gold
הדאגה שלך לאחרים מורגשת|Your care is felt
אנשים זוכרים איך גרמת להם להרגיש|People remember how you made them feel
יש לך יצירתיות משוגעת|Your creativity is wild
ההתמדה שלך מרשימה|Your persistence is impressive
בחרת נכון להמשיך|Going on was the right call
כבר עברת דברים קשים יותר|You’ve been through harder
זה יום טוב להאמין בעצמך|A good day to believe in yourself
יש לך ניצוץ|You have a spark
אתם אור קטן ביום אפור|A little light on a grey day
כל הכבוד שקמת הבוקר|Well done for getting up
גם יום בינוני הוא יום שעברת|An average day is still a day done
אפשר לבקש עזרה וזה כוח|Asking for help is strength
יש לך מקום בעולם|You belong here
טוב שלא ויתרת על עצמך|Good that you didn’t give up on you
המאמץ שלך לא הולך לאיבוד|Your effort isn’t wasted
עוד תסתכלו אחורה בגאווה|You’ll look back with pride
יש לך טוב לתת|You have good to give
היום היית בסדר גמור|You were just fine today
לא צריך להיות מושלמים כדי להיות אהובים|No need to be perfect to be loved
יש לך לב אמיץ|You have a brave heart
החלומות שלך לא גדולים מדי|Your dreams aren’t too big
אתם שווים את הזמן שלך|You’re worth your own time
ראיתי, שמתי לב, כל הכבוד|I saw, I noticed, well done
בלעדיך זה לא אותו דבר|It’s not the same without you
יש לך חום שמורגש|Your warmth shows
זכית, ואף אחד לא יודע כמה עבדת|You earned it, more than anyone knows
נשמה טובה, זה מה שאתם|A good soul, that’s you
כיף להיות בצד שלך|Great to be on your side
היום שלך להאיר|Your day to shine
אפשר לחייך, עברת עוד שעה|Smile, another hour done
יש לך חוכמה שקטה|You have quiet wisdom
מה שקשה היום יהיה סיפור מחר|Today’s hard is tomorrow’s story
אתם בדרך הנכונה|You’re on the right track
יש סיבה לחייך, ואתם אחת מהן|You’re one reason to smile
תודה שאתם כאלה|Thanks for being you
היה שווה להכיר אותך|Worth knowing you
ממש, אבל ממש, כל הכבוד|Really, truly, well done
אוהבים אותך, בלי תנאים|Loved, no conditions
את היום הזה עשית יפה|You did today nicely`,
fun:`
בדיקת דופק: עוד חיים? מעולה|Pulse check: alive? Great
המקרר לא ישתנה אם תפתחו שוב|The fridge won’t change if you reopen it
זמן לריקוד טיפשי|Time for a silly dance
לעשות פרצוף מצחיק למראה|Make a face at the mirror
לדבר בחרוזים דקה שלמה|Speak in rhyme for a minute
היום מותר גרביים לא תואמות|Mismatched socks are allowed
החתול שופט אותך. כרגיל|The cat is judging you, as usual
תזכורת לא חשובה בעליל|A completely unimportant reminder
סתם בדקתי שהטלפון עובד|Just checking the phone works
יש לך הודעה. זו אני|You have a message. It’s me
לאכול עוגייה בשביל המדע|Eat a cookie for science
לא לשלוח הודעה לאקס|Do not text the ex
לשתול קקטוס, הוא לא יתלונן|Get a cactus, it won’t complain
לדבר עם עציץ|Talk to a plant
לשיר במקלחת בלי בושה|Sing in the shower, no shame
לעשות כאילו אתם בסרט|Act like you’re in a movie
ללכת כמו פינגווין שלושה צעדים|Three penguin steps
לומר מילה מוזרה בקול|Say a weird word out loud
להמציא שם לשואב האבק|Name your vacuum
לנצח את הגרב האבוד|Find the lost sock
לבדוק אם המפתחות ביד לפני שמחפשים|Check your hand before hunting keys
המשקפיים על הראש|The glasses are on your head
לא, לא צריך עוד טאב|No, you don’t need another tab
הסדרה תחכה. כנראה|The show can wait. Probably
עוד חמש דקות זה שקר ידוע|Five more minutes is a known lie
להעמיד פנים שעובדים|Look busy
לחייך כאילו יש סוד|Smile like you know a secret
לכתוב ״שלום״ על אדים בחלון|Write hi on a foggy window
לצלם את השמיים, הם התאמצו|Photograph the sky, it tried
לספור עננים|Count clouds
לדמיין שהמדרגות הן הר|Pretend the stairs are a mountain
זמן לאתגר: בלי טלפון שלוש דקות|Challenge: three minutes without your phone
לנסות להזיז את האוזניים|Try wiggling your ears
ללקק את המרפק. סתם, לא|Lick your elbow. Kidding
מי שקורא את זה חייב חיוך|Whoever reads this owes a smile
זו לא התראה, זה חיבוק מוסווה|Not an alert, a disguised hug
אזהרה: רמת חמידות גבוהה|Warning: cuteness level high
המערכת מזהה מחסור בגלידה|System detects low ice cream
נדרש עדכון: תנומה|Update required: nap
סוללה חברתית 3 אחוז|Social battery at 3 percent
להטעין את עצמך, לא רק את הטלפון|Charge yourself, not just the phone
היום הוא יום בינלאומי של כלום|It’s international nothing day
המלצה מדעית: פיצה|Scientific advice: pizza
לחשוב על פינגווין. עכשיו|Think of a penguin. Now
כבר לא חושבים על פינגווין?|Stopped thinking of the penguin?
לנסות לא לפהק|Try not to yawn
פיהקת, נכון?|You yawned, didn’t you?
לבדוק כמה זמן אפשר בלי למצמץ|How long can you not blink
לכתוב שיר על הכיור|Write a poem about the sink
להעניק לעצמך תואר מלכותי|Give yourself a royal title
להכריז על הספה כמדינה עצמאית|Declare the sofa a nation
לנהל ישיבה עם הכלב|Hold a meeting with the dog
לבקש חוות דעת מהדג|Ask the fish for advice
היונים מתכננות משהו|The pigeons are plotting
המדפסת מריחה פחד|The printer smells fear
הוויי פיי מתגעגע אליך|The wifi misses you
השלט נמצא בין הכריות|The remote is in the cushions
להפוך כרית לצד הקר|Flip to the cold side of the pillow
לפתוח שקית בלי רעש. בהצלחה|Open a snack quietly. Good luck
לאכול את הפרוסה האחרונה בטקס|Eat the last slice ceremonially
לספר בדיחת קרש|Tell a terrible joke
לצחוק מהבדיחה של עצמך|Laugh at your own joke
לשלוח אימוג׳י בלי הסבר|Send an unexplained emoji
לענות רק בשירים לשעה|Answer only in lyrics for an hour
לקרוא לקפה בשמו המלא|Call coffee by its full name
להתייחס ליום שני כאל שמועה|Treat Monday as a rumor
לבדוק אם זה כבר חמישי|Check if it’s Thursday yet
עדיין לא סופ״ש. סליחה|Still not the weekend. Sorry
סופ״ש! להתנהג בהתאם|Weekend! Act accordingly
לקפוץ פעם אחת בלי סיבה|Jump once for no reason
להגיד ״טה דה״ אחרי משימה|Say ta-da after a task
למחוא לעצמך כפיים|Applaud yourself
להצדיע למכונת הכביסה|Salute the washing machine
לתת לצמח שם משפחה|Give the plant a surname
לדמיין את הבוס בפיג׳מה|Picture the boss in pajamas
לכתוב רשימה של דברים עגולים|List round things
למצוא צורה בענן|Find a shape in a cloud
להמציא ריקוד ניצחון|Invent a victory dance
להגיד ״מעניין״ בטון של פרופסור|Say interesting like a professor
ללבוש משהו שמשמח|Wear something cheerful
לקנות מדבקה. כן, בגיל הזה|Buy a sticker. Yes, at this age
לשחק אבן נייר ומספריים עם עצמך|Play rock paper scissors alone
לבדוק אם יש גלידה. לבדוק שוב|Check for ice cream. Check again
להזמין את עצמך לדייט|Take yourself on a date
לבנות מגדל מדברים על השולחן|Stack things on the desk
לקפל מטוס נייר|Fold a paper plane
לצייר שפם על פתק|Draw a mustache on a note
להדביק עיניים מקושקשות על המקרר|Googly eyes on the fridge
לשאול ״ומה אם?״ על משהו מטופש|Ask a silly what-if
להחליט מה כוח העל שלך להיום|Choose today’s superpower
להיות נחמדים לזר אחד|Be nice to one stranger
לשמוע שיר מהילדות|Play a childhood song
לנסות אוכל עם היד השנייה|Eat with your other hand
להתגנב למטבח כמו נינג׳ה|Sneak to the kitchen like a ninja
המשימה: לא לעשות כלום בסטייל|Mission: do nothing with style
זה הכול. באמת. ביי|That’s all. Really. Bye
עדיין פה? חמוד|Still here? Cute
ההתראה הזאת הסתיימה בהצלחה|This alert completed successfully
לבדוק אם הכיסא עדיין מסתובב|Check the chair still spins
להגיד לילה טוב למקרר|Say good night to the fridge`};
