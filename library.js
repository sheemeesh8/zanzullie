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
// The other characters he can take on. Without a pick he stays the funny one.
const ZANS={funny:ZAN,
warm:[
[5,12,"בוקר טוב. לאט לאט, אין לאן למהר."],
[8,24,"רק רציתי להגיד שאני פה."],
[8,24,"אני מאמין בך, גם ביום כזה."],
[8,24,"לנשום רגע. זה בסדר לעצור."],
[9,22,"כוס מים, בשביל הגוף שסוחב אותך כל היום."],
[12,17,"לאכול משהו טוב. מגיע לך."],
[14,24,"כל מה שעשית היום נחשב."],
[18,29,"היה יום. אפשר להוריד הילוך."],
[21,29,"לילה טוב בקרוב. המסך יחכה למחר."]],
coach:[
[5,12,"קמים. היום לא יעשה את עצמו."],
[8,24,"בלי תירוצים. דבר אחד, עכשיו."],
[8,24,"הטלפון יסתדר בלעדיך. לחזור לעניינים."],
[9,22,"מים. עכשיו, לא אחר כך."],
[9,22,"לקום מהכיסא. עשר כפיפות ברכיים."],
[8,24,"יציבה. גב ישר, כתפיים אחורה."],
[14,24,"עוד חצי שעה של ריכוז. אפשר לעשות את זה."],
[18,29,"לסגור את היום: מה נשאר לפתוח?"],
[22,29,"למיטה. שינה היא חלק מהאימון."]],
calm:[
[5,12,"בוקר. לנשום פעם אחת לפני הכול."],
[8,24,"שאיפה ארוכה, נשיפה ארוכה יותר."],
[8,24,"להקשיב רגע למה שיש מסביב."],
[8,24,"להרפות את הלסת ואת הכתפיים."],
[9,22,"כוס מים, לאט."],
[9,21,"להסתכל החוצה, בלי לחפש כלום."],
[12,20,"דבר אחד בכל פעם."],
[18,29,"מה היה נעים היום?"],
[21,29,"להנמיך את האורות. ואת הקצב."]],
};
const zanSet=v=>ZANS[v]||ZAN;
const zanN=m=>m<=1?2:m==2?4:7;
// His moments on one date, in minutes after midnight. Same sums as Zan.java.
const zanAt=(z,d)=>Array.from({length:zanN(z.much)},(_,i)=>{const x=((d.getFullYear()*372+d.getMonth()*31+d.getDate())*7919+i*104729+z.seed)%100003,r=x*48271%2147483647%1000/1000,a=z.wake+25,w=(z.sleep-20-a)/zanN(z.much);return Math.floor(a+w*(i+.1+r*.8))});
const zanTimes=(z,now)=>[-1,0,1,2].flatMap(k=>{const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+k);return zanAt(z,d).map(m=>new Date(d.getFullYear(),d.getMonth(),d.getDate(),0,m))});
const zanSuits=(t,l)=>{const h=t.getHours(),n=h<5?h+24:h,day=new Date(t-(h<5?864e5:0)).getDay();return n>=l[0]&&n<l[1]&&(l[3]==null||l[3]==day)};
let zanLast=[];
const zanLine=(t,set=zanSet(typeof S!='undefined'&&S.zan&&S.zan.vibe))=>{const fit=set.filter(l=>zanSuits(t,l)).map(l=>$t(l[2])),f=fit.filter(s=>!zanLast.includes(s)),p=f.length?f:fit.length?fit:set.slice(1,4).map(l=>$t(l[2])),s=p[Math.floor(Math.random()*p.length)];zanLast=[...zanLast,s].slice(-10);return s};
// Ready notifications by category, one a line: Hebrew|English.
const NOTES={romance:`תגיד ״אני אוהב אותך״ בלי סיבה|Say “I love you” for no reason
תשלח הודעת בוקר טוב מתוקה|Send a sweet good morning
תשאל איך היה היום, ותקשיב|Ask about their day and listen
תביא פרחים בלי אירוע|Bring flowers, no occasion
חיבוק ארוך כשנכנסים הביתה|A long hug at the door
תכין להם קפה במיטה|Coffee in bed for them
תשאיר פתק אהבה על המראה|Leave a love note on the mirror
תקבע דייט לשבוע הזה|Set a date this week
תחזיק ידיים בהליכה|Hold hands on the walk
תגיד תודה על משהו קטן|Say thanks for a small thing
תספר להם מה אתם אוהבים בהם|Tell them what you love in them
תניח את הטלפון ותסתכל בעיניים|Phone down, eyes up
תשלח שיר שמזכיר אותם|Send a song that reminds you of them
תיזכר בדייט הראשון|Remember the first date
תחדש תמונה משותפת|Take a new photo together
תזמין את האוכל שהם אוהבים|Order their favorite food
תקנה את החטיף שלהם|Get their favorite snack
תפנק בעיסוי כתפיים|A shoulder rub
תפתיע בארוחת ערב|Surprise them with dinner
תשטוף כלים במקומם|Do their dishes
תמלא דלק ברכב שלהם|Fill up their car
תשאל מה יקל עליהם היום|Ask what would ease their day
תתקשר רק כדי לשמוע קול|Call just to hear them
תשלח ״חושב עליך״|Send “thinking of you”
תחמיא על איך שהם נראים|Compliment how they look
תחמיא על משהו שעשו|Praise something they did
תתנצל ראשונים|Apologize first
תסלח על השטות הקטנה|Let the small thing go
תדבר על זה בנחת, לא בהודעה|Talk calmly, not by text
אל תלך לישון בכעס|Don’t sleep angry
תתכנן סופ״ש זוגי|Plan a weekend for two
תראה שקיעה ביחד|Watch a sunset together
תצא להליכת ערב|An evening walk for two
תבשל ביחד משהו חדש|Cook something new together
תבחר סרט, והם מחליטים|Movie night, they choose
תשחק משחק לשניים|Play a game for two
תרקוד במטבח|Dance in the kitchen
תשאל שאלה שלא שאלתם אף פעם|Ask a question you never asked
תדבר על חלומות|Talk about dreams
תתכנן את החופשה הבאה|Plan the next trip
תזכיר את יום השנה|Remember the anniversary
תתחיל לחשוב על מתנה|Start thinking about a gift
תרשום רעיון למתנה כשאומרים|Note gift ideas when you hear them
תגיע בזמן לדייט|Be on time for the date
תתלבש יפה גם בבית|Dress up, even at home
תשים את הבושם שהם אוהבים|Wear the scent they like
נשיקה לפני שיוצאים|A kiss before leaving
נשיקת לילה טוב|A goodnight kiss
תשאל אם אכלו|Ask if they’ve eaten
תאחל בהצלחה לפני יום גדול|Wish luck before a big day
תשאל איך הלך|Ask how it went
תחגוג הצלחה קטנה שלהם|Celebrate their small win
תגיד ״אני גאה בך״|Say “I’m proud of you”
תגיד ״אני איתך״|Say “I’m with you”
תיתן להם זמן לעצמם|Give them time alone
תיקח את הילדים, שינוחו|Take the kids, let them rest
תשקה את הצמח שלהם|Water their plant
תטעין להם את הטלפון|Charge their phone for them
תכין להם סנדוויץ׳|Make them a sandwich
תשלח תמונה ישנה ומצחיקה|Send an old funny photo
תכתוב מכתב קצר ביד|Write a short letter by hand
תחביא שוקולד בתיק|Hide chocolate in their bag
תדליק נרות לארוחה|Candles at dinner
תכין פלייליסט משותף|Make a shared playlist
תקרא ביחד לפני השינה|Read together at bedtime
תדבר עשר דקות בלי מסכים|Ten minutes, no screens
תשאל מה חסר להם לאחרונה|Ask what they’ve been missing
תזמין את ההורים שלהם|Invite their parents
תהיה נחמדים לחברים שלהם|Be nice to their friends
תזכור את מה שהם שונאים|Remember what they hate
תשים להם שמיכה כשנרדמו|Cover them when they doze off
תיתן להם את החתיכה האחרונה|Give them the last bite
תחמם את הצד שלהם במיטה|Warm their side of the bed
תפתח להם את הדלת|Hold the door for them
תשלח מם שרק הם יבינו|Send a meme only they get
תגיד ״התגעגעתי״|Say “I missed you”
תמציא כינוי חדש|Invent a new pet name
תתחיל מסורת קטנה שלכם|Start a little tradition
ארוחת בוקר ארוכה בשבת|A long weekend breakfast
פיקניק בסלון|A living room picnic
תבקר במקום שבו נפגשתם|Visit where you met
תצחק ביחד על משהו|Laugh about something together
תגיד מה עשה לכם טוב היום|Share the best part of your day
תבקש עזרה במקום לכעוס|Ask for help instead of fuming
תשמע עד הסוף בלי לתקן|Hear it out without fixing
תבדוק מה שלום הלב שלך|Check on your own heart
תפנק גם את עצמך|Treat yourself too
תאזור אומץ ותשלח הודעה|Be brave, text them
תציע קפה למישהו שמוצא חן|Invite your crush for coffee
תחייך אליהם|Smile at them
תענה בלי משחקים|Reply, no games
תגיד מה מרגישים|Say how you feel
תבדוק שזה טוב גם לך|Make sure it’s good for you too
תיתן צ׳אנס לדייט שני|Give date two a chance
תאהב בקטן, כל יום|Love in small ways, daily
תחזיק מעמד, אתם צוות|You’re a team, hang in there
תנשום לפני שעונים|Breathe before answering
חיבוק. עכשיו|Hug. Now
תשלח לב. רק לב|Send a heart, just a heart
תגיד להם שהם הבית שלך|Tell them they’re home`,
money:`תציץ בחשבון הבנק|Peek at your bank account|תציצי בחשבון הבנק
תשלם את חשבון החשמל|Pay the electricity bill|תשלמי את חשבון החשמל
תשלם את חשבון המים|Pay the water bill|תשלמי את חשבון המים
תשלם ארנונה|Pay property tax|תשלמי ארנונה
תעביר שכר דירה|Send the rent|תעבירי שכר דירה
תשלם לוועד הבית|Pay the building fee|תשלמי לוועד הבית
תבדוק את חיובי האשראי|Check card charges|תבדקי את חיובי האשראי
תבטל מנוי שלא משתמשים בו|Cancel an unused subscription|תבטלי מנוי שלא משתמשים בו
תפריש משהו לחיסכון|Put something into savings|תפרישי משהו לחיסכון
אל תקנה הלילה, תחשוב עד מחר|Sleep on that purchase|אל תקני הלילה, תחשבי עד מחר
תרשום את ההוצאות של היום|Log today’s spending|תרשמי את ההוצאות של היום
תקבע תקציב לשבוע|Set a weekly budget|תקבעי תקציב לשבוע
תקבע תקציב לחודש|Set a monthly budget|תקבעי תקציב לחודש
תבדוק אם יש מינוס|Check for overdraft|תבדקי אם יש מינוס
תחזיר כסף לחבר|Pay a friend back|תחזירי כסף לחבר
תבקש בחזרה את ההלוואה, בעדינות|Ask for the loan back, gently|תבקשי בחזרה את ההלוואה, בעדינות
תעביר את החלק שלך בארוחה|Send your share of dinner|תעבירי את החלק שלך בארוחה
תשמור את הקבלה|Keep the receipt|תשמרי את הקבלה
תחזיר מוצר לפני שנגמר הזמן|Return it before the deadline|תחזירי מוצר לפני שנגמר הזמן
תממש שובר לפני שפג|Use the voucher before it expires|תממשי שובר לפני שפג
תבדוק תוקף כרטיס אשראי|Check card expiry|תבדקי תוקף כרטיס אשראי
תחליף סיסמה לבנק|Change your bank password|תחליפי סיסמה לבנק
אל תלחץ על קישורים מה״בנק״|Don’t click “bank” links|אל תלחצי על קישורים מה״בנק״
תשווה מחירים לפני שקונים|Compare prices first|תשווי מחירים לפני שקונים
תביא אוכל מהבית|Bring lunch from home|תביאי אוכל מהבית
תכין קפה בבית היום|Home coffee today|תכיני קפה בבית היום
תתמקח, מותר|Haggle, it’s allowed|תתמקחי, מותר
תבדוק כפל ביטוחים|Check for duplicate insurance|תבדקי כפל ביטוחים
תחדש ביטוח רכב|Renew car insurance|תחדשי ביטוח רכב
תבדוק ביטוח דירה|Check home insurance|תבדקי ביטוח דירה
תשלם את הדוח לפני הריבית|Pay the fine before interest|תשלמי את הדוח לפני הריבית
תבדוק תלוש משכורת|Read your payslip|תבדקי תלוש משכורת
תשמור מסמכים למס|File tax papers|תשמרי מסמכים למס
תבדוק החזר מס|Check for a tax refund|תבדקי החזר מס
תבדוק את הפנסיה|Look at your pension|תבדקי את הפנסיה
תבדוק דמי ניהול|Check management fees|תבדקי דמי ניהול
תשאל על העלאה בשכר|Ask about a raise|תשאלי על העלאה בשכר
תשלח חשבונית ללקוח|Invoice the client|תשלחי חשבונית ללקוח
תגבה תשלום שמתעכב|Chase the late payment|תגבי תשלום שמתעכב
תשלם למעשר או לתרומה|Make a donation|תשלמי למעשר או לתרומה
תקנה מתנה בלי להגזים|A gift, within budget|תקני מתנה בלי להגזים
תכניס מטבעות לקופה|Coins into the jar|תכניסי מטבעות לקופה
יום בלי הוצאות|A no-spend day
תשווה חבילת סלולר|Compare phone plans|תשווי חבילת סלולר
תשווה ספק אינטרנט|Compare internet providers|תשווי ספק אינטרנט
תמכור משהו שלא בשימוש|Sell something unused|תמכרי משהו שלא בשימוש
תבדוק כמה יצא על משלוחים|Check delivery spending|תבדקי כמה יצא על משלוחים
תבשל במקום להזמין|Cook instead of ordering|תבשלי במקום להזמין
תבדוק הוראות קבע|Review standing orders|תבדקי הוראות קבע
תעדכן את טבלת ההוצאות|Update the spreadsheet|תעדכני את טבלת ההוצאות
תדבר על כסף בבית, בנחת|A calm money talk at home
תלמד את הילדים לחסוך|Teach the kids to save
תיתן דמי כיס|Give pocket money
תוציא מזומן|Get some cash
תבדוק מתי נכנסת המשכורת|Check payday
תשמור כרית לחירום|Build an emergency fund
תבדוק ריבית על ההלוואה|Check your loan rate
תפרע תשלום לפני הקנס|Pay before the penalty
תסגור חוב קטן|Clear a small debt
אל תקנה כי זה במבצע|A sale isn’t a reason
תבדוק מה כבר יש בבית|Check what you already own
תכין רשימה לפני קנייה|List before you shop
תאכל לפני הסופר|Eat before the supermarket
תביא שקיות|Bring bags
תשתמש בנקודות המועדון|Use your loyalty points
תבדוק הנחות לסטודנטים|Ask for a student discount
תגיש קבלות להחזר|Claim your expenses
תתבע החזר מקופת חולים|Claim the medical refund
תבדוק חיוב כפול|Look for double charges
תעדכן אמצעי תשלום|Update the payment method
תזמין כרטיסים מראש|Book tickets early
תחסוך לחופשה|Save for the trip
תקרא את האותיות הקטנות|Read the fine print
אל תחתום בלחץ|Don’t sign under pressure
תתייעץ לפני השקעה|Get advice before investing
אל תשקיע לפי טיפ מהקבוצה|No group chat stock tips
תבדוק את מצב החיסכון|Check your savings
תקבע יעד חיסכון|Set a savings goal
תפרגן לעצמך על חיסכון|Cheer your saving
תכבה אורות, זה כסף|Lights off, it’s money
תכבה את הדוד|Switch off the boiler
תכוון מזגן ל־25|AC at a sensible temperature
תתקן ברז מטפטף|Fix the dripping tap
תשתה מים מהברז|Drink tap water
תשאל חבר לפני שקונים כלי|Borrow before you buy
תבדוק יד שנייה|Try second hand
תתקן במקום להחליף|Repair, don’t replace
תבדוק אחריות לפני תיקון|Check the warranty first
תשמור תעודות אחריות|File warranty cards
תשלם חניה באפליקציה|Pay for parking
תעצור את החניה באפליקציה|Stop the parking meter
תטען רב־קו|Top up the travel card
תבדוק יתרה בכרטיס מתנה|Check the gift card balance
תגדיר התראה על חיוב גדול|Alert on large charges
תסדר את הארנק|Tidy your wallet
תוודא שהצ׳ק לא חוזר|Make sure the check clears
תפקיד את הצ׳ק|Deposit the check
תשאל: צריך או רוצה?|Ask: need or want?
כסף זה לא הכול, אבל לבדוק|Money isn’t everything, still check
תבדוק את יתרת הביט והאפליקציות|Check your payment app balances`,
sleep:`תתחיל להתארגן לשינה|Start winding down|תתחילי להתארגן לשינה
תניח את הטלפון|Put the phone down|תניחי את הטלפון
תטעין את הטלפון מחוץ לחדר|Charge the phone outside the room|תטעיני את הטלפון מחוץ לחדר
תעמעם אורות בבית|Dim the lights|תעמעמי אורות בבית
תצחצח שיניים|Brush your teeth|תצחצחי שיניים
תשטוף פנים|Wash your face|תשטפי פנים
מקלחת חמה לפני השינה|A warm shower before bed
תלבש פיג׳מה|Get into pajamas|תלבשי פיג׳מה
תאוורר את החדר|Air the bedroom|תאווררי את החדר
תכוון את המזגן לנעים|Set a comfy temperature|תכווני את המזגן לנעים
תחליף מצעים|Change the sheets|תחליפי מצעים
תסדר את המיטה|Make the bed|תסדרי את המיטה
תתלה כביסה לפני השינה|Hang the laundry before bed|תתלי כביסה לפני השינה
תכוון שעון מעורר|Set the alarm|תכווני שעון מעורר
תבטל את השעון של שבת|Turn off the weekend alarm|תבטלי את השעון של שבת
תכין בגדים למחר|Lay out tomorrow’s clothes|תכיני בגדים למחר
תכין את התיק למחר|Pack tomorrow’s bag|תכיני את התיק למחר
תרשום מה יש מחר|Note tomorrow’s plans|תרשמי מה יש מחר
תפרוק את הראש לדף|Unload your head on paper|תפרקי את הראש לדף
תכתוב שלושה דברים טובים|Write three good things|תכתבי שלושה דברים טובים
תקרא כמה עמודים|Read a few pages|תקראי כמה עמודים
תשים מוזיקה שקטה|Play quiet music|תשימי מוזיקה שקטה
תנשום 4, 7, 8|Breathe four, seven, eight|תנשמי 4, 7, 8
מתיחות עדינות במיטה|Gentle stretches in bed
תרפה את הכתפיים|Drop your shoulders|תרפי את הכתפיים
תרפה את הלסת|Unclench your jaw|תרפי את הלסת
בלי קפה אחרי ארבע|No coffee after four
בלי ארוחה כבדה עכשיו|No heavy meal now
כוס תה צמחים|A cup of herbal tea
לא יותר מדי מים עכשיו|Easy on water now
תלך לשירותים לפני המיטה|Bathroom before bed|תלכי לשירותים לפני המיטה
אל תיקח עבודה למיטה|No work in bed|אל תיקחי עבודה למיטה
אל תענה על מיילים עכשיו|No emails now|אל תעני על מיילים עכשיו
אל תפתח חדשות לפני השינה|No news before bed|אל תפתחי חדשות לפני השינה
עוד פרק אחד? לא|One more episode? No
תסגור את המסך|Close the screen|תסגרי את המסך
תפעיל מצב שינה בטלפון|Turn on sleep mode|תפעילי מצב שינה בטלפון
תשתיק קבוצות ללילה|Mute groups for the night|תשתיקי קבוצות ללילה
תנעל את הדלת|Lock the door|תנעלי את הדלת
תבדוק שהגז סגור|Check the gas|תבדקי שהגז סגור
תכבה אורות בסלון|Lights off in the living room|תכבי אורות בסלון
תסגור תריסים|Close the blinds|תסגרי תריסים
תשים מים ליד המיטה|Water by the bed|תשימי מים ליד המיטה
תיקח את התרופה של הלילה|Take the night meds|תיקחי את התרופה של הלילה
תשים קרם ידיים|Hand cream on|תשימי קרם ידיים
תשים אטמי אוזניים|Earplugs in|תשימי אטמי אוזניים
מסכת שינה, איפה היא|Find the sleep mask
תכבה את האור. עכשיו|Lights out. Now|תכבי את האור. עכשיו
תלך לישון בזמן|Bedtime, on time|תלכי לישון בזמן
שבע שעות זה המינימום|Aim for seven hours
מחר יום ארוך, לישון|Long day tomorrow, sleep
אם לא נרדמים, לקום לרגע|Can’t sleep? Get up briefly
אל תסתכל בשעון|Stop watching the clock
תספור לאחור ממאה|Count down from a hundred
תדמיין מקום שקט|Picture a quiet place
תגיד לילה טוב|Say goodnight
תנשק את הילדים לילה טוב|Kiss the kids goodnight
סיפור לפני השינה|Bedtime story
תתעורר בלי נודניק|Up without snoozing
תפתח תריסים בבוקר|Open the blinds
אור שמש בבוקר|Morning sunlight
כוס מים כשקמים|Water on waking
לא טלפון בדקות הראשונות|No phone first thing
תמתח את הגוף בבוקר|Stretch on waking
תקום באותה שעה גם בסופ״ש|Same wake time, weekends too
תנומה של עשרים דקות, לא יותר|Nap twenty minutes, no more
אל תישן אחרי חמש|No late naps
תצא קצת לאוויר ביום|Get outside today
תזוז היום, תישן טוב בלילה|Move today, sleep tonight
תוריד קפאין השבוע|Less caffeine this week
בלי אלכוהול לפני השינה|No nightcap
תחליף כרית ישנה|Replace the old pillow
תכבס את ציפת הכרית|Wash the pillowcase
תסדר את השידה|Tidy the nightstand
תוציא מסכים מהחדר|Screens out of the bedroom
המיטה היא לשינה, לא לגלילה|Bed is for sleep, not scrolling
תפסיק לגלול|Stop scrolling
הדאגה תחכה לבוקר|The worry can wait till morning
היום נגמר, מספיק|The day is done, enough
תסלח לעצמך על היום|Forgive yourself for today
תחבק את הכרית|Hug the pillow
גרביים אם קר ברגליים|Socks for cold feet
תכין קפה למחר|Prep tomorrow’s coffee
תוציא אוכל מהמקפיא למחר|Defrost for tomorrow
תטעין את השעון|Charge your watch
תטעין אוזניות|Charge the earbuds
תבדוק שהרכב נעול|Check the car is locked
תוריד את הזבל לפני השינה|Trash out before bed
עשר דקות סדר ודי|Ten minutes tidy, then stop
תקבע שעת שינה קבועה|Pick a fixed bedtime
תתחיל חצי שעה מוקדם יותר|Start half an hour earlier
תגיד לא ליציאה, תנוח|Skip going out, rest
שינה היא לא בזבוז זמן|Sleep isn’t wasted time
עיניים כבדות? זה הזמן|Heavy eyes? It’s time
הספה זו לא מיטה|The sofa isn’t a bed
תעבור מהספה למיטה|Move from sofa to bed
תעצום עיניים|Close your eyes
לילה טוב. באמת|Goodnight. Really
חלומות מתוקים|Sweet dreams
תוריד את הבהירות של המסך|Turn screen brightness down`,
pets:`תאכיל את הכלב|Feed the dog
תאכיל את החתול|Feed the cat
תמלא קערת מים|Fill the water bowl
תשטוף את קערת האוכל|Wash the food bowl
תשטוף את קערת המים|Wash the water bowl
טיול בוקר עם הכלב|Morning dog walk
טיול צהריים עם הכלב|Midday dog walk
טיול ערב עם הכלב|Evening dog walk
טיול אחרון לפני השינה|Last walk before bed
תיקח שקיות לטיול|Take poop bags
תקנה שקיות|Buy poop bags
תנקה את ארגז החול|Scoop the litter box
תחליף חול|Change the litter
תקנה חול לחתול|Buy cat litter
תקנה אוכל לחיה|Buy pet food
תבדוק כמה אוכל נשאר|Check the food supply
חטיף קטן, מגיע להם|A small treat, earned
אל תגזים בחטיפים|Easy on the treats
תשקול את החיה|Weigh your pet
תקבע תור לווטרינר|Book the vet
תור לווטרינר היום|Vet visit today
חיסון שנתי|Yearly vaccine
חיסון כלבת|Rabies shot
טיפול נגד פרעושים|Flea treatment
טיפול נגד קרציות|Tick treatment
כדור נגד תולעים|Deworming pill
תיתן תרופה לחיה|Give the pet meds
תבדוק קרציות אחרי הטיול|Check for ticks after the walk
תבדוק כפות אחרי הטיול|Check paws after the walk
אספלט חם, לבדוק ביד|Hot pavement, test it
אל תשאיר חיה ברכב|Never leave a pet in the car
תביא מים לטיול|Bring water on walks
תברש את הפרווה|Brush the coat
מקלחת לכלב|Bath for the dog
תגזור ציפורניים|Trim the nails
תצחצח להם שיניים|Brush their teeth
תנקה אוזניים בעדינות|Clean ears gently
תספר את הכלב|Grooming appointment
תכבס את המיטה שלהם|Wash their bed
תשטוף את הצעצועים|Wash their toys
צעצוע חדש, למה לא|A new toy, why not
עשר דקות משחק|Ten minutes of play
תזרוק כדור|Throw the ball
תלמד פקודה חדשה|Teach a new trick
תתרגל ״שב״|Practice “sit”
תפרגן על התנהגות טובה|Praise good behavior
ליטוף ארוך|A long petting session
תשב איתם על הרצפה|Sit on the floor with them
תדבר אליהם, הם אוהבים|Chat with them
תצלם אותם|Take their picture
תשלח תמונה של החיה|Send a pet photo
יום הולדת לחיה|Pet birthday
תחדש רישיון לכלב|Renew the dog license
תעדכן פרטי שבב|Update the chip details
תבדוק תג על הקולר|Check the collar tag
תבדוק שהקולר לא לוחץ|Check the collar fit
תחליף רצועה קרועה|Replace the worn leash
תסגור את השער|Close the gate
תסגור חלונות בפני החתול|Secure windows for the cat
אל תשאיר שוקולד בהישג|Keep chocolate out of reach
תרחיק צמחים רעילים|Move toxic plants away
תכין להם פינה שקטה לזיקוקים|A quiet spot for fireworks
תבדוק אם משעמם להם|Are they bored?
תשאיר צעצוע לפני שיוצאים|Leave a toy when you go
תמצא פנסיון לחופשה|Find pet boarding
תבקש משכן להאכיל|Ask a neighbor to feed them
תשאיר הוראות לשומר|Leave sitter instructions
תאכיל את הדגים|Feed the fish
תחליף מים באקווריום|Change the tank water
תבדוק טמפרטורה באקווריום|Check the tank temperature
תנקה את הפילטר|Clean the filter
תנקה את כלוב הציפור|Clean the bird cage
זרעים טריים לציפור|Fresh seed for the bird
ירק טרי לארנב|Fresh greens for the rabbit
חציר לארנב|Hay for the rabbit
תנקה את כלוב האוגר|Clean the hamster cage
תיתן להם זמן מחוץ לכלוב|Time out of the cage
תשאב פרווה מהספה|Vacuum the fur
תנקה סימני כפות|Wipe the paw prints
תבדוק שהם שותים מספיק|Are they drinking enough?
תשים לב לשינוי בתיאבון|Watch for appetite changes
תקנה מגרדת לחתול|Get a scratching post
תיתן לחתול ארגז קרטון|Give the cat a box
תתחמם להם פינה בחורף|A warm corner in winter
צל ומים בקיץ|Shade and water in summer
תבדוק ביטוח לחיה|Look into pet insurance
תשמור קבלות מהווטרינר|Keep vet receipts
תעדכן את פנקס החיסונים|Update the vaccine booklet
תיתן לשכנים לדעת שיש חיה בבית|Tell neighbors there’s a pet
טיול ארוך בשבת|A long weekend walk
גינת כלבים היום|Dog park today
תפגוש את החברים מהגינה|Meet the park friends
תריח את העולם, אל תמשוך|Let them sniff
אל תאכיל משולחן|No table scraps
סבלנות, הם לומדים|Patience, they’re learning
תאמץ, אל תקנה|Adopt, don’t shop
תשים אוכל לחתולי הרחוב|Food for street cats
מים לציפורים בחוץ|Water for the birds
תגיד להם שהם טובים|Tell them they’re good
חיבוק לחיה, אם היא מסכימה|A pet hug, if they agree`,
travel:`תבדוק תוקף דרכון|Check passport expiry
תחדש דרכון|Renew the passport
תבדוק אם צריך ויזה|Do you need a visa?
תזמין טיסה|Book the flight
תזמין מלון|Book the hotel
תשכיר רכב|Rent a car
ביטוח נסיעות|Travel insurance
צ׳ק־אין לטיסה|Check in for the flight
תשמור כרטיס עלייה למטוס|Save the boarding pass
תבדוק שעת טיסה|Check the flight time
תבדוק טרמינל|Check the terminal
תצא לשדה בזמן|Leave for the airport on time
תזמין מונית לשדה|Book a cab to the airport
תבדוק משקל מזוודה|Weigh the suitcase
תארוז מזוודה|Pack the suitcase
תארוז מטען|Pack the charger
מתאם לחשמל|Pack a plug adapter
מטען נייד בתיק יד|Power bank in hand luggage
תארוז תרופות|Pack your meds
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
תוריד סדרה מראש|Download a show
תוריד מפה לאופליין|Download an offline map
תצלם את הדרכון|Photograph your passport
תשמור אישורים במייל|Save the confirmations
תודיע לאשראי על נסיעה|Tell your card company
תחליף מטבע|Exchange some money
תפעיל חבילת גלישה|Get a data plan
תשלח לבית את המסלול|Share your itinerary
תשקה צמחים לפני שיוצאים|Water plants before leaving
תרוקן את המקרר|Empty the fridge
תוריד זבל לפני הנסיעה|Take the trash out before you go
תסגור מים|Shut the water
תכבה דוד|Boiler off
תסגור חלונות|Close the windows
תנעל פעמיים|Lock twice
מפתח לשכן|Leave a key with a neighbor
תסדר שמירה על החיה|Arrange pet care
תעצור משלוחים|Pause deliveries
תשובה אוטומטית במייל|Set an out of office
תישן לפני טיסה|Sleep before the flight
תשתה מים בטיסה|Drink water on board
תקום להתמתח בטיסה|Stretch mid-flight
תכוון שעון ליעד|Set the local time
תכתוב ״נחתנו״|Text “we landed”
תאסוף מזוודות|Collect the bags
תבדוק שלא שכחתם בחדר|Check the room before leaving
תבדוק את הכספת במלון|Empty the hotel safe
שעת צ׳ק־אאוט|Checkout time
תצלם את הרכב השכור|Photograph the rental car
תמלא דלק לפני החזרה|Refuel before returning it
תבדוק שמן ומים לפני הדרך|Check oil and water
תבדוק אוויר בגלגלים|Check tire pressure
תתדלק לפני הכביש הארוך|Fill up before the long drive
רישיון נהיגה בארנק|License in your wallet
הפסקה מנהיגה כל שעתיים|Break every two hours
חגורות לכולם|Seatbelts, everyone
תבדוק עומסים|Check traffic
נשנושים לדרך|Road snacks
פלייליסט לדרך|A road playlist
בקבוקי מים לרכב|Water bottles in the car
תבדוק מזג אוויר ביעד|Check the weather there
תזמין כרטיסים לאטרקציה|Book attraction tickets
תזמין מקום למסעדה|Reserve a table
תלמד ״תודה״ בשפה שלהם|Learn “thank you” there
תכבד מנהגים מקומיים|Respect local customs
תטעם משהו מקומי|Taste something local
תשמור על התיק|Watch your bag
אל תשים הכול בארנק אחד|Split your cash
תצלם, ואז להניח את הטלפון|One photo, then look around
תשלח גלויה|Send a postcard
תקנה מזכרת קטנה|A small souvenir
תשמור מקום במזוודה|Leave room in the bag
תשמור קבלות למכס|Keep receipts for customs
תגבה תמונות|Back up the photos
תכתוב מה היה היום|Jot down today
תתכנן טיול לשבת|Plan a day trip
מסלול בטבע|A nature trail
תצא מוקדם, לפני החום|Start early, beat the heat
שלושה ליטר מים לטיול|Plenty of water for the hike
תבדוק אזהרת שיטפונות|Check flood warnings
תגיד למישהו לאן הולכים|Tell someone your route
תיקח את הזבל איתכם|Carry out your trash
תארוז מחצלת|Pack a picnic mat
תביא קפה לשטח|Coffee kit for the outdoors
פנס לקמפינג|Flashlight for camping
תבדוק את האוהל|Check the tent
תפרוק מזוודה, היום|Unpack today
תכבס אחרי הטיול|Holiday laundry
תחזיר את המתאם למגירה|Put the adapter away
תתחיל לחסוך לבא|Save for the next one
תחלום על היעד הבא|Dream up the next trip`,
adult:`בא לי עליך. תחזור הביתה|I want you. Come home|בא לי עלייך. תחזרי הביתה
הלילה המיטה לא רק לשינה|Tonight the bed isn’t just for sleeping
תתגלח. רק ליתר ביטחון|Shave. Just in case|תתגלחי. רק ליתר ביטחון
תלבש את התחתונים הטובים|Wear the good underwear|תלבשי את התחתונים הטובים
זה לא ערב לפיג׳מה עם חורים|Not a holey pajamas night
תקנה נרות. אתה יודע למה|Buy candles. You know why|תקני נרות. את יודעת למה
תכבה את הטלוויזיה, יש תוכנית טובה יותר|TV off, there’s a better plan|תכבי את הטלוויזיה, יש תוכנית טובה יותר
מישהו פה נראה טוב מדי היום|Someone looks too good today|מישהי פה נראית טוב מדי היום
החולצה הזאת מחמיאה. להוריד אחר כך|That shirt suits you. Lose it later
יש לך נשיקה בהמתנה|You have a kiss on hold|יש לך נשיקה בהמתנה
תנשק כמו שמתכוונים|Kiss like you mean it|תנשקי כמו שמתכוונים
נשיקה של יותר משש שניות|A kiss longer than six seconds
תשלח הודעה שתגרום להסמיק|Send a text that makes them blush|תשלחי הודעה שתגרום להסמיק
אל תשלח את זה לקבוצה המשפחתית|Do not send that to the family group|אל תשלחי את זה לקבוצה המשפחתית
תבדוק פעמיים למי ההודעה הולכת|Check twice who you’re texting|תבדקי פעמיים למי ההודעה הולכת
תנעל את הדלת. ליתר ביטחון|Lock the door. To be safe|תנעלי את הדלת. ליתר ביטחון
הילדים ישנים. חלון הזדמנויות|Kids asleep. Window of opportunity
דייט בלי טלפונים, והמשך בהתאם|Phone-free date, then see
תזמין אוכל, יש דברים חשובים יותר|Order in, there are better things to do|תזמיני אוכל, יש דברים חשובים יותר
עיסוי. בלי שעון|A massage. No clock
שמן לעיסוי, להוסיף לרשימה|Add massage oil to the list
מקלחת לשניים, לחסוך במים|Shower for two, save water
תחליף מצעים. יש להם ציפיות|Fresh sheets. They have expectations|תחליפי מצעים. יש להם ציפיות
זה הסימן להתחיל את הפלרטוט|Your cue to start flirting
תיתן מבט אחד ארוך מדי|Hold that look too long|תתני מבט אחד ארוך מדי
תבשם את הצוואר|Perfume on the neck|תבשמי את הצוואר
השפתון האדום מחכה|The red lipstick is waiting
היום הולכים על סקסי|Going for sexy today
המראה אמרה וואו. להאמין לה|The mirror said wow. Believe it|המראה אמרה וואו. להאמין לה
תמונה יפה, רק למי שמותר|A nice photo, only for the right eyes
אל תשמור את זה בענן המשפחתי|Keep that out of the family cloud|אל תשמרי את זה בענן המשפחתי
מוזיקה של לילה, ווליום נמוך|Late-night music, volume low
תעמעם אורות|Dim the lights|תעמעמי אורות
תגיד מה בא לך. בלי לנחש|Say what you want. No guessing|תגידי מה בא לך. בלי לנחש
תשאל מה בא להם. ותקשיב|Ask what they want. Listen|תשאלי מה בא להם. ותקשיבי
כן זה כן. ושואלים|Yes means yes. So ask
תביא הגנה. תמיד|Bring protection. Always|תביאי הגנה. תמיד
תבדוק תוקף של קונדומים|Check the condom expiry date|תבדקי תוקף של קונדומים
תקבע בדיקה תקופתית, זה סקסי|Book your checkup, that’s sexy|תקבעי בדיקה תקופתית, זה סקסי
תשתה כוס יין בנחת|A slow glass of wine|תשתי כוס יין בנחת
בירה קרה, הרווחת|A cold beer, you earned it
על כל כוס, כוס מים|A water for every drink
אל תנהג אחרי ששתית. מונית|Had a drink? Take a cab|אל תנהגי אחרי ששתית. מונית
תקבע נהג תורן|Pick a designated driver|תקבעי נהג תורן
אל תכתוב לאקס אחרי שתי כוסות|No texting the ex after two glasses|אל תכתבי לאקס אחרי שתי כוסות
תחביא את הטלפון מעצמך הלילה|Hide your phone from yourself tonight|תחביאי את הטלפון מעצמך הלילה
תאכל לפני ששותים|Eat before you drink|תאכלי לפני ששותים
מים ואקמול ליד המיטה, לליתר ביטחון|Water by the bed, just in case
ההנגאובר של מחר מוסר ד״ש|Tomorrow’s hangover says hi
סבבה, עוד אחד. אחרון באמת|One more. Really the last
תצא לבר, תתלבש בהתאם|Bar night, dress the part
תרקוד כאילו אף אחד לא מצלם|Dance like nobody’s filming
אל תשלם לכולם בשתיים בלילה|Don’t buy everyone rounds at 2am
תגיע הביתה בשלום ותעדכן|Get home safe and text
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
תענה לדייט, הוא מחכה|Reply to your date, they’re waiting
אל תפתח ב״היי״. תתאמץ|Don’t open with “hey”. Try
תבחר תמונת פרופיל מהעשור הזה|Pick a profile photo from this decade
תספר לחבר טוב איפה הדייט|Tell a friend where the date is
דייט ראשון: מקום ציבורי|First date: somewhere public
צחצוח שיניים, אולי יתנשקו|Brush up, there might be kissing
מסטיק בכיס|Gum in your pocket
מגיע לך פלירטוט קטן|You deserve a little flirting
תחמיא למשהו שלא רואים בתמונות|Compliment something photos miss
תשאיר פתק חצוף בכיס|Slip a cheeky note in their pocket
תשלח אימוג׳י חציל ותתנהג כאילו כלום|Send an eggplant, act innocent
תשלח אימוג׳י אפרסק בלי הסבר|Send a peach, no explanation
הערב: אסור לדבר על עבודה|Tonight: no work talk
הערב: אתם, ספה, בלי מכנסיים|Tonight: you, sofa, no pants
יום בלי חזייה נשמע מצוין|A no-bra day sounds great
מכנסיים זה המלצה בלבד|Pants are only a suggestion
תסגור וילונות לפני שמסתובבים ככה|Curtains, before strolling like that
השכנים שומעים. להגביר מוזיקה|Neighbors can hear. Music up
בוקר טוב, סקסי|Good morning, sexy
לילה טוב. או שלא|Good night. Or not
תלך לישון מוקדם. אל תישן|Early to bed. Not to sleep
תתגעגע בקול|Miss them out loud
״אני בדרך״ עם קריצה|“On my way”, with a wink
תביא משהו מתוק. חוץ ממך|Bring something sweet. Besides you
קצפת. לא לעוגה|Whipped cream. Not for cake
תותים ושוקולד, תעשו את החשבון|Strawberries and chocolate, you figure it out
תתכנן סופ״ש בלי ילדים|Plan a kid-free weekend
תזמין חדר במלון, סתם ככה|Book a hotel room, just because
תשחק אמת או חובה|Play truth or dare
תספר פנטזיה קטנה|Share a little fantasy
תזכיר להם כמה הם מושכים|Tell them how hot they are
כאב ראש? לנוח זה בסדר גמור|Headache? Resting is totally fine
תגיד לא זה גם סקסי|Saying no is fine too`,
daily:`
תקום מהמיטה. כן, עכשיו|Get out of bed. Yes, now
תסדר את המיטה|Make the bed
תפתח חלון|Open a window
תשתה כוס מים ראשונה|First glass of water
תאכל ארוחת בוקר|Eat breakfast
תצחצח שיניים|Brush your teeth
תשטוף פנים|Wash your face
תתלבש למזג האוויר|Dress for the weather
תבדוק מה מזג האוויר|Check the weather
תיקח מפתחות|Take your keys
תיקח ארנק|Take your wallet
תיקח טלפון|Take your phone
תיקח מטען|Take a charger
תיקח אוזניות|Take your headphones
תיקח בקבוק מים|Take a water bottle
תיקח משקפי שמש|Take your sunglasses
תיקח מטרייה|Take an umbrella
תבדוק שהגז כבוי|Check the gas is off
תבדוק שהדלת נעולה|Check the door is locked
תכבה את האורות|Turn off the lights
תכבה את המזגן|Turn off the AC
תסגור חלונות לפני שיוצאים|Close the windows before leaving
תצא בזמן|Leave on time
עוד עשר דקות יוצאים|Leaving in ten minutes
תבדוק את היומן של היום|Check today’s calendar
תבחר משימה אחת חשובה|Pick one important task
תענה להודעה שמחכה|Answer the waiting message
תחזיר שיחה|Return that call
תטעין את הטלפון|Charge your phone
תטעין את השעון|Charge your watch
תטעין את האוזניות|Charge your headphones
תגבה את התמונות|Back up your photos
תמחק תמונות מיותרות|Delete the extra photos
תפנה את ההתראות|Clear your notifications
תבדוק את חשבון הבנק|Check your bank account
תשלם את החשבון|Pay that bill
תחדש את המנוי לתחבורה|Renew your transit pass
תמלא דלק|Fill up the tank
תבדוק איפה החנית|Note where you parked
תחנה כחוק|Park where it is allowed
תאסוף את החבילה|Pick up the package
תקנה בדרך הביתה|Shop on the way home
תביא חלב|Get milk
תביא לחם|Get bread
תביא ביצים|Get eggs
תיקח תיק לקניות|Bring a shopping bag
תפשיר משהו לערב|Defrost something for tonight
תכין אוכל למחר|Prepare food for tomorrow
תכין בגדים למחר|Lay out tomorrow’s clothes
תכין את התיק למחר|Pack tomorrow’s bag
תכוון שעון מעורר|Set the alarm
תניח את הטלפון|Put the phone down
תלך לישון בזמן|Go to bed on time
עוד סרטון אחד זה אף פעם לא אחד|One more video is never one
תכתוב שלושה דברים טובים מהיום|Write three good things from today
תתכנן את מחר בשלוש שורות|Plan tomorrow in three lines
תיקח הפסקה|Take a break
תנשום עמוק שלוש פעמים|Three deep breaths
תתמתח|Stretch
תצא לאוויר|Step outside
תסתכל רחוק מהמסך|Look away from the screen
תפנה את השולחן|Clear the table
תזרוק את הזבל בדרך|Take the trash on your way
תוריד משהו אחד מהרשימה|Cross one thing off the list
תעשה עכשיו את מה שלוקח שתי דקות|Do the two-minute thing now
תפסיק לדחות את זה|Stop putting it off
תקרא עשרה עמודים|Read ten pages
תקשיב לשיר אהוב|Play a favorite song
תחייך לאדם הראשון היום|Smile at the first person today
תגיד תודה למישהו|Thank someone
תבדוק דואר|Check the mail
תענה למייל אחד|Answer one email
תבטל מנוי שלא בשימוש|Cancel an unused subscription
תעדכן את הטלפון|Update your phone
תחליף סיסמה ישנה|Change an old password
תבדוק תוקף של כרטיס|Check a card’s expiry date
תבדוק תוקף של דרכון|Check your passport’s expiry
תקבע את התור שנדחה|Book the appointment you postponed
תאשר הגעה|RSVP
תקנה מתנה בזמן|Buy the gift in time
תחזיר את מה ששאלת|Return what you borrowed
תביא את מה שהבטחת|Bring what you promised
תרשום את הרעיון לפני שיברח|Write the idea down before it escapes
תבדוק שיש כסף בתחבורה|Check your travel card balance
תיקח תעודה מזהה|Take your ID
תנקה את המשקפיים|Clean your glasses
תנקה את מסך הטלפון|Wipe your phone screen
תרוקן את הכיסים לפני כביסה|Empty pockets before laundry
תשקה את העציץ|Water the plant
תיתן אוכל לחיית המחמד|Feed the pet
תוציא את הכלב|Walk the dog
תשים קרם הגנה|Put on sunscreen
תיקח סוודר|Take a sweater
תארוז משהו לנשנש|Pack a snack
תבדוק את זמני האוטובוס|Check the bus times
תשלח את המיקום כשמגיעים|Share your location on arrival
תכתוב שהגעת|Say you got there
תוריד את הנעליים ותנוח|Shoes off and rest
תסכם את היום בחיוך|End the day with a smile
תסגור את היום על ירוק|Close the day well`,
family:`
תתקשר לאמא|Call mom
תתקשר לאבא|Call dad
תתקשר לסבתא|Call grandma
תתקשר לסבא|Call grandpa
תשלח תמונה להורים|Send your parents a photo
תשאל איך עבר היום|Ask how their day went
תגיד שאוהבים|Say I love you
תחבק מישהו בבית|Hug someone at home
תקבע ארוחה משפחתית|Plan a family meal
תבוא בזמן לארוחת שישי|Be on time for Friday dinner
תביא משהו לארוחה|Bring something to dinner
תעזור לערוך שולחן|Help set the table
תפנה את הצלחת|Clear your plate
תדיח כלים בלי שיבקשו|Do the dishes unasked
תוציא זבל לפני שמזכירים|Take out the trash before being told
תברך על יום ההולדת|Send birthday wishes
תקנה מתנה למשפחה|Buy a family gift
תבדוק מתי ימי ההולדת הקרובים|Check upcoming birthdays
תשאל אם צריך משהו מהסופר|Ask if they need anything from the store
תסיע כשמבקשים|Give the ride
תאסוף את הילדים|Pick up the kids
תביא את הילדים בזמן|Drop the kids off on time
תבדוק שיעורי בית עם הילדים|Check homework with the kids
תקרא סיפור לפני השינה|Read a bedtime story
תשחק רבע שעה בלי טלפון|Play fifteen minutes, no phone
תכין כריך לבית הספר|Make the school sandwich
תארוז בקבוק מים לילד|Pack the kid’s water
תחתום על האישור|Sign the school form
תשלם על החוג|Pay for the class
תבוא לאסיפת הורים|Go to the parents’ meeting
תשאל את אחותך מה נשמע|Check in with your sister
תשאל את אחיך מה נשמע|Check in with your brother
תציק לאחים קצת|Bother your siblings a little
תחזיר את המטען של אחותך|Return your sister’s charger
אל תאכל את השארית של מישהו|Leave that leftover alone
תשאל את הדודה מה שלומה|Ask how your aunt is
תשלח ד״ש לבני הדודים|Say hi to the cousins
תתאם ביקור אצל סבתא|Arrange a visit to grandma
תביא פרחים הביתה|Bring flowers home
תכין קפה למישהו|Make someone a coffee
תגיד תודה על האוכל|Say thanks for the meal
תתנצל ראשון|Apologize first
תוותר על הוויכוח הקטן|Let the small argument go
תקשיב בלי לתקן|Listen without fixing
תשאל מה היה הכי כיף היום|Ask what the best part was
תקבע ערב משחקים|Plan a game night
תבחר סרט לכולם|Pick a movie for everyone
תצא לטיול משפחתי|Go on a family walk
תצלם תמונה של כולם|Take a photo of everyone
תדפיס תמונה להורים|Print a photo for your parents
תבקש מתכון מסבתא|Ask grandma for a recipe
תשמע סיפור מסבא|Hear a story from grandpa
תעזור להורים עם הטלפון|Help your parents with their phone
תזכיר להורים תרופה|Remind your parents about medicine
תלווה לתור לרופא|Go along to the doctor
תשאל אם ישנו טוב|Ask if they slept well
תשאיר פתק על המקרר|Leave a note on the fridge
תשלח לב בלי סיבה|Send a heart for no reason
תודיע שחוזרים מאוחר|Say you’ll be late
תודיע שהגעת בשלום|Say you arrived safely
תענה להורים, גם קצר|Reply to your parents, even briefly
אל תשאיר את ההורים על וי כחול|Don’t leave your parents on read
תצטרף לקבוצה המשפחתית לרגע|Drop into the family group
תשאל מי צריך עזרה|Ask who needs help
תקפל כביסה ביחד|Fold laundry together
תבשל ביחד|Cook together
תלמד את הילד משהו קטן|Teach your kid something small
תשבח את הילד על מאמץ|Praise your kid’s effort
תיתן מחמאה לבן או בת הזוג|Compliment your partner
תקבע זמן רק לשניכם|Set time for just you two
תזכור את יום הנישואין|Remember your anniversary
תביא את מה שביקשו|Bring what they asked for
תטפל בחיית המחמד ביחד|Care for the pet together
תשאל את ההורים איך הבריאות|Ask your parents about their health
תזמין את ההורים אליך|Invite your parents over
תעזור לסבתא בקניות|Help grandma shop
תתקן משהו בבית ההורים|Fix something at your parents’
תשלח לאמא שיר|Send mom a song
תשלח לאבא בדיחה|Send dad a joke
תתאם את החג|Plan the holiday
תשאל מה להביא לחג|Ask what to bring for the holiday
תתקשר לפני שבת|Call before Shabbat
תבקש עזרה כשצריך|Ask for help when you need it
תספר להם משהו טוב שקרה|Tell them something good
תשאל את הילדים מי החבר החדש|Ask the kids about new friends
תשאיר את הטלפון מחוץ לשולחן|No phones at the table
תגיד בוקר טוב לכולם|Say good morning to everyone
תגיד לילה טוב|Say good night
תאסוף את הדואר להורים|Get your parents’ mail
תדאג למתנה ליום האם|Sort out Mother’s Day
תדאג למתנה ליום האב|Sort out Father’s Day
תבדוק מה עם הקרוב שלא שמעת ממנו|Check on a quiet relative
תזכיר מי אוסף היום|Remind who does pickup today
תחליט מה אוכלים בערב|Decide what’s for dinner
תחזיר קופסאות לאמא|Return mom’s containers
תביא ממתק קטן|Bring a small treat
תפרגן לאח על משהו|Cheer your sibling on
תשאל את אבא על העבודה|Ask dad about work
תשאל את אמא על עצמה|Ask mom about herself
תבלה שעה בלי לו״ז|Spend an unplanned hour together`,
friends:`
מה קורה איתך?|How are you doing?
מזמן לא דיברנו, מתי קפה?|It’s been a while, coffee?
יש תוכניות לסופ״ש?|Any weekend plans?
בא לך להיפגש היום?|Want to meet today?
בא לך להיפגש השבוע?|Free to meet this week?
תקבע תאריך, לא רק ״חייבים״|Set a date, not just “we should”
תפתח קבוצה ותסגור תוכנית|Open a group and make a plan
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
תשלח לחבר מם|Send a friend a meme
תענה להודעה שענית לה רק בראש|Answer the message you answered in your head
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
תשתה מים, זו פקודה חברית|Drink water, friendly order
תגיע בזמן, בפעם הזאת|Be on time, this once
אני מאחר בעשר דקות|Running ten minutes late
יצאתי|On my way
איפה אתם?|Where are you all?
שומרים לך מקום|Saving you a seat
תביא את הדבר ששכחת|Bring the thing you forgot
תחזיר לי את הספר|Give me back my book
תחזיר לי את המטען|Give me back my charger
תעביר את הכסף על אתמול|Send the money for yesterday
מי משלם הפעם?|Who’s paying this time?
מזל טוב!|Happy birthday!
מחר יום הולדת של מישהו, לא לשכוח|Someone’s birthday tomorrow, don’t forget
תתחלק במתנה?|Split a gift?
תאשר הגעה לאירוע|Confirm you’re coming
מה לובשים?|What are we wearing?
מי אוסף את מי?|Who’s picking up who?
אל תבטל ברגע האחרון|No last-minute cancelling
מתאמנים ביחד?|Train together?
ריצה בבוקר?|Morning run?
לומדים ביחד?|Study together?
קפה של בוקר?|Morning coffee?
צהריים ביחד?|Lunch together?
תתקשר אליי כשאפשר|Call me when you can
יש לי חדשות|I’ve got news
צריך עצה ממך|I need your advice
אני פה אם צריך|I’m here if you need
רוצה לדבר על זה?|Want to talk about it?
איך אתה מרגיש היום?|How are you feeling today?
שולח חיבוק|Sending a hug
עבר היום הקשה?|Did the hard day pass?
גאה בך|Proud of you
סיפרת לי שתעשה את זה, נו?|You said you’d do it, so?
תקום! אני כבר ער|Get up! I’m already up
תישן, מחר נדבר|Sleep, talk tomorrow
לילה טוב, ותכבה את המסך|Good night, screen off
בוקר טוב, חבר|Good morning, friend
שבוע טוב!|Have a good week!
שבת שלום|Shabbat shalom
חג שמח!|Happy holiday!
תשלח את התמונות מאתמול|Send yesterday’s photos
תמחק את התמונה הזאת, בבקשה|Please delete that photo
זוכר את הפעם ההיא?|Remember that time?
בא לך לבשל משהו ביחד?|Cook something together?
יש מקום חדש שחייבים לנסות|A new place we have to try
הופעה בחודש הבא, קונים?|Show next month, buying?
תתכנן חופשה|Plan a trip
תבדוק מי פנוי בחמישי|Check who’s free Thursday
מתי באים לבקר?|When are you visiting?
עזרה בהובלה? בתמורה לפיצה|Help me move? Pizza included
תשאיר לי חתיכה|Save me a piece
אל תספר, אבל...|Don’t tell, but…
ניצחתי, לתעד|I won, write it down
נקמה במשחק, מתי?|Rematch, when?
עדכון קטן: אני בסדר|Small update: I’m fine
תגיד כשהגעת הביתה|Text me when you’re home
תנהג בזהירות|Drive safe
תתלבש חם|Dress warm
תיקח הפסקה מהעבודה|Take a break from work
תצא לאוויר, זה חינם|Go outside, it’s free
מה למדת היום?|What did you learn today?
דבר טוב אחד מהיום, לשתף|Share one good thing
בא לי לצחוק, ספר משהו|I need a laugh, tell me something
תכיר לי את החבר החדש|Introduce me to the new friend
תקבע את המפגש הבא לפני שהולכים|Book the next hangout before leaving
אין כמוך|There’s no one like you
תגיד שכיף איתך|Say you love their company`,
study:`
תפתח את הספר. רק לפתוח|Open the book. Just open it
תלמד 25 דקות ברצף|Study 25 minutes straight
הפסקה של חמש דקות|Five-minute break
תשים את הטלפון בחדר אחר|Put the phone in another room
תבחר נושא אחד להיום|Pick one topic for today
תסכם את ההרצאה|Summarize the lecture
תעבור על הסיכום מאתמול|Review yesterday’s notes
תפתור שלוש שאלות|Solve three questions
תפתור מבחן משנה שעברה|Do last year’s exam
תסמן מה לא ברור|Mark what’s unclear
תשאל את המרצה|Ask the lecturer
תשלח מייל למתרגל|Email the tutor
תגיש את התרגיל|Submit the assignment
תבדוק מה תאריך ההגשה|Check the due date
תתחיל את העבודה היום|Start the paper today
תכתוב פסקה אחת|Write one paragraph
תכתוב את הפתיחה|Write the introduction
תכתוב את המסקנות|Write the conclusion
תגיה לפני הגשה|Proofread before submitting
תבדוק את המקורות|Check your sources
תשמור גיבוי לקובץ|Back up the file
תדפיס את מה שצריך|Print what you need
תביא מחשבון|Bring a calculator
תביא תעודה למבחן|Bring ID to the exam
תגיע מוקדם למבחן|Arrive early for the exam
תישן טוב לפני המבחן|Sleep well before the exam
תאכל לפני המבחן|Eat before the exam
תקרא את כל השאלות לפני שמתחילים|Read all questions first
תחלק את הזמן במבחן|Pace yourself in the exam
תבדוק תשובות לפני שמגישים|Check answers before handing in
תלמד עשר מילים חדשות|Learn ten new words
תתרגל שפה רבע שעה|Practice a language for 15 minutes
תחזור על כרטיסיות|Review your flashcards
תכין כרטיסיות|Make flashcards
תסביר את החומר בקול|Explain it out loud
תלמד מישהו את הנושא|Teach someone the topic
תצפה בהרצאה שפספסת|Watch the lecture you missed
תשלים סיכום מחבר|Get notes from a friend
תקרא את המאמר|Read the article
תקרא עשרה עמודים מהחומר|Read ten pages of material
תסדר את שולחן הלימוד|Tidy your desk
תכין בקבוק מים לפני|Water on the desk first
תסגור טאבים מיותרים|Close extra tabs
תכבה התראות בזמן לימוד|Mute notifications while studying
תשמיע מוזיקה שקטה|Put on quiet music
תתכנן את שבוע הלימודים|Plan the study week
תפרק את המשימה לשלבים|Break the task into steps
תתחיל מהקשה|Start with the hardest
תסיים משהו קטן קודם|Finish something small first
תרשום מה הספקת|Write down what you got done
תפרגן לעצמך על שעה של לימוד|Credit yourself for an hour of study
תירשם לקורס|Register for the course
תבדוק את מערכת השעות|Check the timetable
תשלם שכר לימוד|Pay tuition
תחזיר ספר לספרייה|Return the library book
תאריך השאלה|Renew the loan
תזמין חדר לימוד|Book a study room
תקבע לימוד עם חבר|Set a study session with a friend
תצטרף לקבוצת הלימוד|Join the study group
תשתף את הסיכום שלך|Share your summary
תגיע לשיעור בזמן|Be on time for class
תביא את המחברת|Bring your notebook
תטעין את המחשב|Charge the laptop
תשב זקוף|Sit up straight
תסתכל החוצה לדקה|Look outside for a minute
תקום ותתמתח בין פרקים|Stretch between chapters
אל תדחה למחר|Don’t push it to tomorrow
רק עמוד אחד, ואז נראה|Just one page, then see
ציון אחד לא מגדיר אותך|One grade doesn’t define you
גם חצי שעה נחשבת|Half an hour counts too
מחר תודה לעצמך|Tomorrow you’ll thank yourself
תבדוק את הציון|Check your grade
תערער אם צריך|Appeal if you need to
תעבור על הטעויות|Go over the mistakes
תשמור חומר בתיקייה מסודרת|File your material
תיתן שם ברור לקבצים|Name your files clearly
תבדוק את אתר הקורס|Check the course site
תקרא את ההנחיות שוב|Reread the instructions
תשאל בפורום|Ask on the forum
תתחיל להתכונן שבוע לפני|Start preparing a week ahead
תעשה מפת מושגים|Draw a mind map
תשנן את הנוסחאות|Memorize the formulas
תכין דף נוסחאות|Make a formula sheet
תתרגל את המצגת|Rehearse the presentation
תכין את השקפים|Make the slides
תתזמן את המצגת|Time your talk
תבדוק שהמצגת נפתחת|Check the slides open
תדבר לאט בהצגה|Speak slowly when presenting
תקרא ספר לא מהחומר|Read something just for you
תלמד משהו חדש היום|Learn one new thing today
תשמע פודקאסט לימודי|Play an educational podcast
תתרגל הקלדה|Practice typing
תתרגל נגינה|Practice your instrument
תכתוב את מה שלמדת בשלוש שורות|Write what you learned in three lines
תקבע מטרה לסמסטר|Set a goal for the term
תבדוק מלגות|Look for scholarships
תפגוש יועץ לימודים|See an academic advisor
תסגור את המחשב בשעה קבועה|Shut the laptop at a set time
תישן, המוח מסדר בלילה|Sleep, the brain files things at night
תסגור את המחברת ותגיד כל הכבוד|Close the notebook, well done`,
work:`
תבדוק את היומן|Check the calendar
תבחר שלוש משימות להיום|Pick three tasks for today
תתחיל מהמשימה הגדולה|Start with the big task
תענה למיילים דחופים|Answer urgent emails
תסגור את המייל לשעה|Close email for an hour
תיכנס לפגישה בזמן|Join the meeting on time
עוד חמש דקות פגישה|Meeting in five minutes
תכין נקודות לפגישה|Prepare points for the meeting
תשלח סיכום פגישה|Send the meeting summary
תקבע פגישת המשך|Book the follow-up
תבטל פגישה מיותרת|Cancel a needless meeting
תדליק מצלמה|Turn the camera on
תשתיק את המיקרופון|Mute your mic
תעדכן את הסטטוס|Update your status
תשלח את הדוח|Send the report
תשלח את הצעת המחיר|Send the quote
תשלח חשבונית|Send the invoice
תבדוק תשלום שלא הגיע|Chase the missing payment
תמלא שעות|Fill in your hours
תגיש החזר הוצאות|File your expenses
תבקש חופשה|Request time off
תבדוק תלוש משכורת|Check your payslip
תעקוב אחרי הלקוח|Follow up with the client
תתקשר ללקוח|Call the client
תודה ללקוח|Thank the client
תענה לשאלה של הצוות|Answer the team’s question
תעדכן את המנהל|Update your manager
תבקש משוב|Ask for feedback
תיתן משוב טוב|Give good feedback
תפרגן לעמית|Praise a colleague
תביא קפה לעמית|Bring a colleague coffee
תאכל צהריים, לא מול המסך|Lunch away from the screen
הפסקת קפה|Coffee break
תקום מהכיסא|Get up from the chair
תשתה מים בעבודה|Drink water at work
תתמתח ליד השולחן|Stretch at your desk
תוריד כתפיים|Drop your shoulders
תסתכל רחוק עשרים שניות|Look far for twenty seconds
תשמור את הקובץ|Save the file
תגבה את העבודה|Back up your work
תעדכן את רשימת המשימות|Update the task list
תסגור משימה פתוחה|Close an open task
תעביר משימה למי שמתאים|Delegate a task
תגיד לא בנימוס|Say no, politely
תשאל לפני שמנחשים|Ask before guessing
תכתוב מה תקוע|Write down what’s blocked
תבקש עזרה|Ask for help
תבדוק דדליין|Check the deadline
תתחיל את המצגת|Start the deck
תבדוק שגיאות לפני שליחה|Proofread before sending
תצרף את הקובץ לפני ששולחים|Attach the file before sending
תבדוק את הנמענים|Check the recipients
אל תענה בכעס|Don’t reply angry
תחכה שעה לפני המייל הזה|Wait an hour before that email
תסדר את שולחן העבודה|Tidy your work desk
תסגור טאבים|Close tabs
תנקה את תיבת הדואר|Clear the inbox
תתכנן את מחר|Plan tomorrow
תתכנן את השבוע|Plan the week
תסכם את השבוע|Wrap up the week
תרשום הישג מהיום|Note today’s win
תעדכן קורות חיים|Update your CV
תלמד כלי חדש|Learn a new tool
תקרא משהו מקצועי|Read something professional
תשלח הודעה לאיש קשר ישן|Message an old contact
תתכונן לשיחה השנתית|Prepare for the review
תבקש העלאה|Ask for that raise
תגיע בזמן לעבודה|Get to work on time
תיקח תג כניסה|Take your entry badge
תיקח מחשב נייד|Take your laptop
תיקח מטען למחשב|Take the laptop charger
תזמין ציוד שחסר|Order missing supplies
תבדוק את הקופה|Check the register
תספור מלאי|Count the stock
תזמין סחורה|Order stock
תפתח את המשמרת|Open the shift
תסגור את המשמרת|Close the shift
תבדוק את סידור העבודה|Check the shift schedule
תמסור משמרת מסודרת|Hand over the shift properly
תחליף משמרת עם מישהו|Swap a shift
תביא מדים נקיים|Bring a clean uniform
תנעל בסוף היום|Lock up at the end
תכבה את המחשב|Shut down the computer
תסיים לעבוד בזמן|Finish on time
תשתיק התראות עבודה בערב|Mute work alerts tonight
אל תבדוק מייל במיטה|No email in bed
העבודה תחכה גם מחר|Work will still be there tomorrow
עשית מספיק היום|You did enough today
תצא להפסקה אמיתית|Take a real break
תאחל בוקר טוב לצוות|Wish the team good morning
תברך עמית ביום הולדת|Wish a colleague happy birthday
תקבל את העובד החדש|Welcome the new person
תתאם אירוע צוות|Plan a team event
תתרום למתנה משותפת|Chip in for the group gift
תחזיר את הציוד ששאלת|Return borrowed equipment
תבדוק שהמדפסת לא תפוסה|Collect your printout
תחגוג סיום פרויקט|Celebrate finishing the project
תנשום לפני השיחה הבאה|Breathe before the next call
תתעד את ההחלטות|Write down the decisions
תגיד תודה לצוות|Thank the team`,
fit:`
תלבש בגדי ספורט. זה חצי מהדרך|Put on gym clothes, halfway there|תלבשי בגדי ספורט. זה חצי מהדרך
תלך לאימון|Go to the workout|תלכי לאימון
תכין תיק אימון|Pack the gym bag|תכיני תיק אימון
תיקח מגבת|Take a towel|תיקחי מגבת
תיקח בקבוק לאימון|Bring water to the gym|תיקחי בקבוק לאימון
חימום לפני הכול|Warm up first
מתיחות אחרי האימון|Stretch after training
תלך עשר דקות|Walk for ten minutes|תלכי עשר דקות
תלך אלפיים צעדים עכשיו|Two thousand steps now|תלכי אלפיים צעדים עכשיו
תסגור את יעד הצעדים|Close your step goal|תסגרי את יעד הצעדים
תעלה במדרגות|Take the stairs|תעלי במדרגות
תרד תחנה קודם|Get off a stop early|תרדי תחנה קודם
עשרים סקוואטים|Twenty squats
עשר שכיבות סמיכה|Ten push-ups
פלאנק של חצי דקה|Thirty-second plank
שלושים כפיפות בטן|Thirty crunches
עשרים מכרעים|Twenty lunges
חמישים קפיצות כוכב|Fifty jumping jacks
תקפוץ בחבל שלוש דקות|Skip rope for three minutes|תקפצי בחבל שלוש דקות
תתלה על מתח|Hang from the bar|תתלי על מתח
גשר ישבן, חמש עשרה פעמים|Fifteen glute bridges
עשר חזרות ואז נדבר|Ten reps, then we talk
סט אחד זה יותר מאפס|One set beats none
תרוץ שני קילומטר|Run two kilometers|תרוצי שני קילומטר
תרוץ בקצב של שיחה|Run at a chatting pace|תרוצי בקצב של שיחה
תצא לרכיבה|Go for a ride|תצאי לרכיבה
תלך לשחות|Go for a swim|תלכי לשחות
שיעור יוגה|Yoga class
שיעור פילאטיס|Pilates class
תרקוד שיר שלם|Dance a whole song|תרקדי שיר שלם
אימון רגליים, לא לדלג|Leg day, no skipping
אימון גב|Back day
אימון חזה|Chest day
אימון כתפיים|Shoulder day
אימון ידיים|Arm day
אימון ליבה|Core day
יום מנוחה, בלי אשמה|Rest day, guilt free
תירשם לשיעור|Book the class|תירשמי לשיעור
תחדש מנוי לחדר כושר|Renew the gym pass|תחדשי מנוי לחדר כושר
תתעד את המשקלים|Log your weights|תתעדי את המשקלים
תוסיף קצת משקל היום|Add a little weight today|תוסיפי קצת משקל היום
תקפיד על טכניקה|Form first|תקפידי על טכניקה
תנשום בזמן המאמץ|Breathe through the effort|תנשמי בזמן המאמץ
תנוח דקה בין סטים|Rest a minute between sets|תנוחי דקה בין סטים
תחזיר משקולות למקום|Rack your weights|תחזירי משקולות למקום
תנגב את המכשיר|Wipe the machine|תנגבי את המכשיר
תאכל חלבון אחרי האימון|Protein after training|תאכלי חלבון אחרי האימון
תאכל משהו שעה לפני|Eat an hour before|תאכלי משהו שעה לפני
תשתה תוך כדי אימון|Sip while you train|תשתי תוך כדי אימון
מקלחת אחרי האימון|Shower after training
תכבס את בגדי הספורט|Wash your gym clothes
תאוורר את הנעליים|Air your shoes
תחליף נעלי ריצה שחוקות|Replace worn running shoes
תטעין אוזניות לאימון|Charge headphones for the gym
תכין פלייליסט|Make a workout playlist
תקבע אימון עם חבר|Book a workout with a friend
תשלח לחבר: מתאמנים?|Ask a friend to train
אימון בוקר לפני שהיום תופס|Train before the day grabs you
אימון ערב, גם קצר|Evening workout, even short
עשר דקות נחשבות|Ten minutes count
לא חייבים להיות מושלמים, רק להגיע|No need to be perfect, just show up
תתאמן גם בלי חשק|Train even without the mood
הספה תחכה|The sofa will wait
תתחיל, החשק יגיע|Start, the mood follows
מתיחת צוואר|Neck stretch
סיבובי כתפיים|Shoulder rolls
מתיחת ירך|Hip stretch
מתיחת תאומים|Calf stretch
מתיחת גב תחתון|Lower back stretch
תעמוד על רגל אחת לדקה|Stand on one leg for a minute
תתרגל שיווי משקל|Practice balance
חמש דקות ניידות|Five minutes of mobility
תתגלגל על רולר|Foam roll
תלך בזמן שיחת טלפון|Walk while on the phone
הליכה אחרי ארוחת צהריים|A walk after lunch
הליכה אחרי ארוחת ערב|A walk after dinner
טיול בטבע בסופ״ש|A weekend hike
משחק כדור עם חברים|A ball game with friends
תנסה ספורט חדש|Try a new sport
תקבע יעד לחודש|Set a goal for the month
תבדוק כמה התקדמת|Check your progress
תצלם תמונת התקדמות|Take a progress photo
תשווה רק לעצמך|Compare only with yourself
תפרגן לגוף על מה שעשה|Thank your body
תישן טוב, השריר גדל בלילה|Sleep, muscles grow at night
אל תתאמן על כאב|Don’t train through pain
תקשיב לגוף היום|Listen to your body today
תתחיל בעדינות אחרי הפסקה|Ease back in after a break
תוסיף אימון השבוע|Add one workout this week
שלושה אימונים השבוע|Three workouts this week
תסיים את השבוע חזק|Finish the week strong
תביא גומיות התנגדות|Bring resistance bands
תפרוס מזרן|Roll out the mat
חמש דקות בטן|Five minutes of abs
ספרינט קצר|A short sprint
תלך לאט זה גם ללכת|Slow walking is still walking
תקום, תזוז, תחזור|Up, move, back
עוד חזרה אחת|One more rep
כל הכבוד שהתאמנת|Well done for training
תקום בחיוך לאימון הבא|Look forward to the next one`,
body:`
כוס מים עכשיו|A glass of water now
קפה לא נחשב כמים|Coffee doesn’t count as water
תמלא את הבקבוק|Refill your bottle|תמלאי את הבקבוק
תאכל משהו אמיתי|Eat something real|תאכלי משהו אמיתי
אל תדלג על צהריים|Don’t skip lunch|אל תדלגי על צהריים
תאכל פרי|Eat a fruit|תאכלי פרי
תאכל ירק|Eat a vegetable|תאכלי ירק
נשנוש בריא|A healthy snack
תאכל לאט|Eat slowly|תאכלי לאט
תפסיק לאכול כששבעים|Stop when full|תפסיקי לאכול כששבעים
פחות מלח היום|Less salt today
פחות סוכר היום|Less sugar today
קפה אחרון לפני ארבע|Last coffee before four
תיקח ויטמין|Take your vitamin|תיקחי ויטמין
תיקח תרופה|Take your medicine|תיקחי תרופה
תיקח גלולה|Take your pill|תיקחי גלולה
תיקח ברזל עם משהו חומצי|Take iron with something sour|תיקחי ברזל עם משהו חומצי
תחדש מרשם|Renew the prescription|תחדשי מרשם
תאסוף תרופות מבית המרקחת|Pick up your medicine|תאספי תרופות מבית המרקחת
תקבע תור לרופא משפחה|Book a doctor’s visit|תקבעי תור לרופא משפחה
תקבע תור לשיננית|Book a dental cleaning|תקבעי תור לשיננית
תקבע בדיקת עיניים|Book an eye test|תקבעי בדיקת עיניים
תקבע בדיקות דם|Book blood tests|תקבעי בדיקות דם
תבדוק תוצאות בדיקה|Check your test results|תבדקי תוצאות בדיקה
תלך לתור היום|Appointment today|תלכי לתור היום
תביא כרטיס קופה|Bring your health card|תביאי כרטיס קופה
תרשום שאלות לרופא|Write questions for the doctor|תרשמי שאלות לרופא
תשים קרם הגנה|Apply sunscreen|תשימי קרם הגנה
תחדש קרם הגנה|Reapply sunscreen|תחדשי קרם הגנה
תמרח קרם לחות|Moisturize|תמרחי קרם לחות
שפתון לחות|Lip balm
תשטוף ידיים|Wash your hands|תשטפי ידיים
תצחצח שיניים לפני שינה|Brush before bed|תצחצחי שיניים לפני שינה
חוט דנטלי|Floss
תחליף מברשת שיניים|Replace your toothbrush|תחליפי מברשת שיניים
תוריד איפור לפני שינה|Remove makeup before bed|תורידי איפור לפני שינה
תגזור ציפורניים|Trim your nails|תגזרי ציפורניים
תקבע תספורת|Book a haircut|תקבעי תספורת
תתקלח|Take a shower|תתקלחי
תישן שבע שעות לפחות|At least seven hours of sleep|תישני שבע שעות לפחות
תתחיל להתארגן לשינה|Start winding down|תתחילי להתארגן לשינה
תוריד אור מסך|Dim the screen|תורידי אור מסך
בלי טלפון במיטה|No phone in bed
תאוורר את החדר לפני שינה|Air the room before sleep|תאווררי את החדר לפני שינה
תקום בלי נודניק|Up without snoozing|תקומי בלי נודניק
תשב זקוף|Sit up straight|תשבי זקוף
תוריד כתפיים מהאוזניים|Shoulders down|תורידי כתפיים מהאוזניים
תשחרר את הלסת|Relax your jaw|תשחררי את הלסת
תמצמץ, העיניים יבשות|Blink, your eyes are dry|תמצמצי, העיניים יבשות
תסתכל לאופק|Look at the horizon|תסתכלי לאופק
תנשום: ארבע פנימה, ארבע החוצה|Breathe: four in, four out
דקה של שקט|A minute of quiet
מדיטציה קצרה|A short meditation
תצא לשמש לרבע שעה|Fifteen minutes of sun
תצא לאוויר צח|Get fresh air
תקום כל שעה|Stand up every hour
תיגש לשירותים, אל תתאפק|Go to the bathroom, don’t hold it
תתלבש חם|Dress warmly
תיקח טישו|Take tissues
תשתה משהו חם|Drink something warm
תנוח אם חולים|Rest if you’re sick
תמדוד חום|Check your temperature
תבדוק לחץ דם|Check blood pressure
תבדוק סוכר|Check your sugar
תיקח משאף|Take your inhaler
תיקח תרופה לאלרגיה|Take your allergy medicine
תחליף עדשות|Change your lenses
תוציא עדשות לפני שינה|Take lenses out before bed
תנקה אוזניות|Clean your earbuds
תנמיך ווליום|Lower the volume
תעקוב אחרי המחזור|Track your cycle
תתרום דם כשאפשר|Donate blood if you can
בדיקה עצמית חודשית|Monthly self-check
תחדש חיסון|Check your vaccines
תכין ארוחות לשבוע|Meal prep for the week
תשתה תה צמחים בערב|Herbal tea tonight
ארוחת ערב מוקדמת|An early dinner
תשתף מישהו איך אתם מרגישים|Tell someone how you feel
תבקש עזרה כשכבד|Ask for help when it’s heavy
תיקח נשימה לפני תגובה|Breathe before reacting
תכתוב מה מציק|Write what’s bothering you
תעשה משהו שעושה טוב|Do something that feels good
תגיד לעצמך מילה טובה|Say something kind to yourself
לא חייבים להספיק הכול|You needn’t do it all
מותר לנוח|Rest is allowed
תשמע שיר שמרגיע|Play a calming song
תתפנק באמבטיה|Enjoy a bath
תרים רגליים לכמה דקות|Put your feet up
תעסה את הצוואר|Massage your neck
תמתח את פרקי הידיים|Stretch your wrists
תבדוק תנוחה מול המחשב|Check your desk posture
תתאים את גובה המסך|Raise your screen
תיקח הפסקה מהרשתות|A break from social media
תחייך, זה עוזר|Smile, it helps
תצחק ממשהו היום|Laugh at something today
תשתה עוד כוס, בטוח|One more glass, really
תאכל ארוחת ערב בנחת|A calm dinner
תתפנה לעצמך לרבע שעה|Fifteen minutes just for you
הגוף ביקש מים, לענות לו|Your body asked for water, answer it
בדיקה: מתי שתית לאחרונה?|When did you last drink?`,
home:`
תוציא זבל|Take out the trash
תוציא מיחזור|Take out the recycling
תחזיר בקבוקים|Return the bottles
תדיח כלים|Do the dishes
תפעיל מדיח|Run the dishwasher
תרוקן מדיח|Empty the dishwasher
תפעיל כביסה|Start the laundry
תוציא את הכביסה מהמכונה|Move the wet laundry
תתלה כביסה|Hang the laundry
תוריד כביסה|Take in the laundry
תקפל כביסה|Fold the laundry
תסדר את הארון|Sort the closet
תחליף מצעים|Change the sheets
תחליף מגבות|Change the towels
תשאב אבק|Vacuum
תשטוף רצפה|Mop the floor
תנגב אבק|Dust
תנקה שירותים|Clean the toilet
תנקה מקלחת|Clean the shower
תנקה כיור|Clean the sink
תנקה את הכיריים|Clean the stove
תנקה את המקרר|Clean the fridge
תזרוק אוכל שפג|Toss expired food
תבדוק מה חסר במקרר|Check what the fridge needs
תכין רשימת קניות|Write a shopping list
תעשה קניות|Go shopping
תזמין משלוח מהסופר|Order groceries
תקנה נייר טואלט|Buy toilet paper
תקנה סבון|Buy soap
תקנה אבקת כביסה|Buy detergent
תקנה שקיות זבל|Buy trash bags
תקנה קפה|Buy coffee
תקנה פירות וירקות|Buy fruit and veg
תקנה אוכל לחיה|Buy pet food
תבשל לשבוע|Cook for the week
תכניס שאריות למקרר|Put leftovers away
תפשיר מהמקפיא|Take it out of the freezer
תכבה את התנור|Turn off the oven
תכבה את המגהץ|Unplug the iron
תכבה את הדוד|Turn off the water heater
תדליק את הדוד|Turn on the water heater
תנקה מסנן מזגן|Clean the AC filter
תנקה מסנן מייבש|Empty the dryer filter
תחליף נורה|Change the bulb
תחליף סוללות|Change the batteries
תבדוק גלאי עשן|Test the smoke alarm
תתקן את הברז המטפטף|Fix the dripping tap
תזמין טכנאי|Call a technician
תשלם חשמל|Pay the electricity
תשלם מים|Pay the water bill
תשלם ארנונה|Pay property tax
תשלם ועד בית|Pay the building fee
תשלם שכר דירה|Pay the rent
תשלם אינטרנט|Pay for internet
תבדוק ביטוח דירה|Check home insurance
תקרא מונים|Read the meters
תשקה עציצים|Water the plants
תדשן את הגינה|Feed the garden
תגזום|Prune
תנקה את המרפסת|Sweep the balcony
תנקה חלונות|Clean the windows
תסגור תריסים|Close the shutters
תנעל את הדלת|Lock the door
תאסוף דואר מהתיבה|Empty the mailbox
תאסוף חבילה מהדואר|Collect your parcel
תחזיר מוצר לחנות|Return an item
תשלח לתיקון|Drop it off for repair
תאסוף מהניקוי היבש|Pick up the dry cleaning
תיתן בגדים לצדקה|Donate old clothes
תזרוק משהו אחד מיותר|Throw out one useless thing
תסדר מגירה אחת|Tidy one drawer
תסדר את הכניסה|Tidy the entrance
עשר דקות סידור|A ten-minute tidy
תחזיר דברים למקום|Put things back
תסדר את המיטה|Make the bed
תאוורר את הבית|Air out the house
תרוקן את פח האמבטיה|Empty the bathroom bin
תאכיל את החתול|Feed the cat
תנקה ארגז חול|Clean the litter box
תוציא את הכלב|Walk the dog
תיקח לווטרינר|Take the pet to the vet
תנקה את האקווריום|Clean the tank
תשטוף את הרכב|Wash the car
תבדוק אוויר בגלגלים|Check tire pressure
תבדוק שמן ומים ברכב|Check oil and water
תיקח את הרכב לטסט|Take the car for its test
תחדש ביטוח רכב|Renew car insurance
תחדש רישיון רכב|Renew the car license
תבדוק אם יש דוח לשלם|Check for fines to pay
תשמור קבלה ואחריות|Keep the receipt and warranty
תסדר ניירת|Sort the paperwork
תגבה מסמכים|Back up documents
תכין את הבית לאורחים|Ready the home for guests
תקנה נרות לשבת|Buy candles for Shabbat
תדליק נרות בזמן|Light candles on time
תפעיל שעון שבת|Set the Shabbat timer
תביא עזרה לניקיון גדול|Get help for the big clean
תשאל את השכנים אם צריך משהו|Ask the neighbors if they need anything
תשב ותיהנה מבית נקי|Sit and enjoy the clean home
תבדוק שהחלונות סגורים לפני גשם|Close windows before rain`,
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
תעשה פרצוף מצחיק למראה|Make a face at the mirror
תדבר בחרוזים דקה שלמה|Speak in rhyme for a minute
היום מותר גרביים לא תואמות|Mismatched socks are allowed
החתול שופט אותך. כרגיל|The cat is judging you, as usual
תזכורת לא חשובה בעליל|A completely unimportant reminder
סתם בדקתי שהטלפון עובד|Just checking the phone works
יש לך הודעה. זו אני|You have a message. It’s me
תאכל עוגייה בשביל המדע|Eat a cookie for science
אל תשלח הודעה לאקס|Do not text the ex
תשתול קקטוס, הוא לא יתלונן|Get a cactus, it won’t complain
תדבר עם עציץ|Talk to a plant
תשיר במקלחת בלי בושה|Sing in the shower, no shame
תעשה כאילו אתם בסרט|Act like you’re in a movie
תלך כמו פינגווין שלושה צעדים|Three penguin steps
תגיד מילה מוזרה בקול|Say a weird word out loud
תמציא שם לשואב האבק|Name your vacuum
תנצח את הגרב האבוד|Find the lost sock
תבדוק אם המפתחות ביד לפני שמחפשים|Check your hand before hunting keys
המשקפיים על הראש|The glasses are on your head
לא, לא צריך עוד טאב|No, you don’t need another tab
הסדרה תחכה. כנראה|The show can wait. Probably
עוד חמש דקות זה שקר ידוע|Five more minutes is a known lie
תעמיד פנים שעובדים|Look busy
תחייך כאילו יש סוד|Smile like you know a secret
תכתוב ״שלום״ על אדים בחלון|Write hi on a foggy window
תצלם את השמיים, הם התאמצו|Photograph the sky, it tried
תספור עננים|Count clouds
תדמיין שהמדרגות הן הר|Pretend the stairs are a mountain
זמן לאתגר: בלי טלפון שלוש דקות|Challenge: three minutes without your phone
תנסה להזיז את האוזניים|Try wiggling your ears
תלקק את המרפק. סתם, לא|Lick your elbow. Kidding
מי שקורא את זה חייב חיוך|Whoever reads this owes a smile
זו לא התראה, זה חיבוק מוסווה|Not an alert, a disguised hug
אזהרה: רמת חמידות גבוהה|Warning: cuteness level high
המערכת מזהה מחסור בגלידה|System detects low ice cream
נדרש עדכון: תנומה|Update required: nap
סוללה חברתית 3 אחוז|Social battery at 3 percent
תטעין את עצמך, לא רק את הטלפון|Charge yourself, not just the phone
היום הוא יום בינלאומי של כלום|It’s international nothing day
המלצה מדעית: פיצה|Scientific advice: pizza
תחשוב על פינגווין. עכשיו|Think of a penguin. Now
כבר לא חושבים על פינגווין?|Stopped thinking of the penguin?
תנסה לא לפהק|Try not to yawn
פיהקת, נכון?|You yawned, didn’t you?
תבדוק כמה זמן אפשר בלי למצמץ|How long can you not blink
תכתוב שיר על הכיור|Write a poem about the sink
תעניק לעצמך תואר מלכותי|Give yourself a royal title
תכריז על הספה כמדינה עצמאית|Declare the sofa a nation
תנהל ישיבה עם הכלב|Hold a meeting with the dog
תבקש חוות דעת מהדג|Ask the fish for advice
היונים מתכננות משהו|The pigeons are plotting
המדפסת מריחה פחד|The printer smells fear
הוויי פיי מתגעגע אליך|The wifi misses you
השלט נמצא בין הכריות|The remote is in the cushions
תהפוך כרית לצד הקר|Flip to the cold side of the pillow
תפתח שקית בלי רעש. בהצלחה|Open a snack quietly. Good luck
תאכל את הפרוסה האחרונה בטקס|Eat the last slice ceremonially
תספר בדיחת קרש|Tell a terrible joke
תצחק מהבדיחה של עצמך|Laugh at your own joke
תשלח אימוג׳י בלי הסבר|Send an unexplained emoji
תענה רק בשירים לשעה|Answer only in lyrics for an hour
תקרא לקפה בשמו המלא|Call coffee by its full name
תתייחס ליום שני כאל שמועה|Treat Monday as a rumor
תבדוק אם זה כבר חמישי|Check if it’s Thursday yet
עדיין לא סופ״ש. סליחה|Still not the weekend. Sorry
סופ״ש! להתנהג בהתאם|Weekend! Act accordingly
תקפוץ פעם אחת בלי סיבה|Jump once for no reason
תגיד ״טה דה״ אחרי משימה|Say ta-da after a task
תמחא לעצמך כפיים|Applaud yourself
תצדיע למכונת הכביסה|Salute the washing machine
תיתן לצמח שם משפחה|Give the plant a surname
תדמיין את הבוס בפיג׳מה|Picture the boss in pajamas
תכתוב רשימה של דברים עגולים|List round things
תמצא צורה בענן|Find a shape in a cloud
תמציא ריקוד ניצחון|Invent a victory dance
תגיד ״מעניין״ בטון של פרופסור|Say interesting like a professor
תלבש משהו שמשמח|Wear something cheerful
תקנה מדבקה. כן, בגיל הזה|Buy a sticker. Yes, at this age
תשחק אבן נייר ומספריים עם עצמך|Play rock paper scissors alone
תבדוק אם יש גלידה. תבדוק שוב|Check for ice cream. Check again
תזמין את עצמך לדייט|Take yourself on a date
תבנה מגדל מדברים על השולחן|Stack things on the desk
תקפל מטוס נייר|Fold a paper plane
תצייר שפם על פתק|Draw a mustache on a note
תדביק עיניים מקושקשות על המקרר|Googly eyes on the fridge
תשאל ״ומה אם?״ על משהו מטופש|Ask a silly what-if
תחליט מה כוח העל שלך להיום|Choose today’s superpower
תהיה נחמדים לזר אחד|Be nice to one stranger
תשמע שיר מהילדות|Play a childhood song
תנסה אוכל עם היד השנייה|Eat with your other hand
תתגנב למטבח כמו נינג׳ה|Sneak to the kitchen like a ninja
המשימה: לא לעשות כלום בסטייל|Mission: do nothing with style
זה הכול. באמת. ביי|That’s all. Really. Bye
עדיין פה? חמוד|Still here? Cute
ההתראה הזאת הסתיימה בהצלחה|This alert completed successfully
תבדוק אם הכיסא עדיין מסתובב|Check the chair still spins
תגיד לילה טוב למקרר|Say good night to the fridge`};
