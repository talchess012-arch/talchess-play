<div dir="rtl" lang="he">

# טל-שחמט לילדים

**אפליקציית שחמט לילדים בעברית, של טל-שחמט.** פועלת בדפדפן ומותקנת כאפליקציה (PWA).

כתובת נוכחית: <bdi>https://talchess.org/edu-games/</bdi>

[English version below](#talchess-for-kids)

## המטרה

טל-שחמט לילדים תהיה הבית הדיגיטלי של חוגי השחמט של טל-שחמט. בגרסה הסופית:

- **ילדים** לומדים שחמט לבד ובקצב שלהם: הרפתקה, קורס עם דמויות, חידות, משחק נגד המחשב ומשחק מקוון מול ילדים אחרים.
- **מאמנים** רואים את החוגים שלהם, מוסיפים ילדים, עוקבים אחרי ההתקדמות ומנהלים מנויים.
- **הורים** יכולים לרכוש מנוי לאקדמיה ולתרגילים למתקדמים.
- האפליקציה עוברת לכתובת הראשית <bdi>talchess.org</bdi> ומחליפה את האתר הישן, ברגע שהיא מוכנה לפרודקשן.

## מצב הפיתוח

**בפיתוח פעיל (בטא).** האפליקציה עולה לאוויר ב-<bdi>talchess.org/edu-games</bdi> ונפרדת לגמרי מהאתר הקיים בשורש הדומיין, כדי שאפשר יהיה לפתח בלי לגעת בו.

מה כבר עובד:

- **הרפתקה:** המסע לטירת המלך, שישה עולמות ו-78 שלבים ובוסים.
- **קורס "חברים על הלוח":** 15 שיעורים עם דמויות וקריינות.
- **משחק נגד המחשב:** כמה רמות קושי, עם דירוג.
- **חידות** ו**מירוץ חידות** בזמן.
- **טורניר** נגד המחשב, 5 סבבים.
- **משחק מקוון** מול שחקנים אחרים, עם שעון וצפייה חוזרת.
- **תחרות חידות שבועית** עם טבלת אלופים.
- **דירוג Glicko-2** נפרד למשחקים ולחידות, כוכבים ותגים.
- **חשבונות ילדים ומאמנים:** כניסה עם שם משתמש וקוד, סנכרון התקדמות, טבלאות דירוג לחוג ולאקדמיה.
- **אזור המאמן:** חוגים, ילדים, התקדמות ומנויים.
- **אקדמיה למתקדמים** בתוכן פרימיום למנויים.
- **קריינות בקול של טל** (25 קטעים מוקלטים), וקול המכשיר כגיבוי.
- **עבודה בלי חיבור לאינטרנט** וגם התקנה למסך הבית.

## טכנולוגיות

- **צד לקוח:** HTML, CSS ו-JavaScript נקיים בקובץ אחד, <bdi>`index.html`</bdi>. אין framework ואין שלב build.
- **לוגיקת שחמט:** <bdi>chess.js 0.10.3</bdi> (BSD-2-Clause), מוטמע בתוך הקובץ.
- **מנוע המחשב:** חיפוש negamax עם גיזום alpha-beta, כתוב בתוך האפליקציה.
- **צד שרת:** Supabase. התחברות, מסד נתונים Postgres, פונקציות RPC ועדכונים בזמן אמת למשחק המקוון. הספרייה <bdi>supabase-js 2.45.4</bdi> נטענת מ-jsDelivr.
- **PWA:** <bdi>`manifest.json`</bdi> ו-<bdi>`sw.js`</bdi> (service worker לעבודה אופליין).
- **קול:** קבצי MP3 של טל, ו-Web Speech API כגיבוי.
- **כלי פנימי:** <bdi>`recorder.html`</bdi>, אולפן הקלטות לקריינות. לא מיועד לילדים ולא מופיע במנועי חיפוש.

## סביבה ופריסה

- **אחסון:** Hostinger, בתיקייה <bdi>`public_html/edu-games`</bdi> של <bdi>talchess.org</bdi>.
- **פריסה:** כל push ל-<bdi>`main`</bdi> נפרס אוטומטית דרך webhook של Hostinger. לא משתמשים ב-GitHub Actions.
- **הגדרות שרת:** <bdi>`.htaccess`</bdi> של התיקייה מנתק את כללי האתר הראשי, מגדיר מדיניות אבטחה (CSP) משלו שמאפשרת את Supabase, ומגדיר מטמון.
- **קבצי חיפוש:** <bdi>`sitemap.xml`</bdi> ו-<bdi>`llms.txt`</bdi> בתיקייה. <bdi>`robots.txt`</bdi> נמצא רק בשורש הדומיין ומפנה ל-sitemap של האפליקציה.
- **פיתוח מקומי:** מריצים שרת סטטי פשוט מתיקיית הריפו (למשל <bdi>`npx serve`</bdi> או <bdi>`python -m http.server`</bdi>) ופותחים בדפדפן.

### כללי עבודה

1. לא משנים קבצים בשורש של <bdi>talchess.org</bdi>. מותר להשתמש בהם, אסור לערוך אותם.
2. כל הנתיבים יחסיים (<bdi>`./`</bdi>), כדי שהמעבר לשורש הדומיין יעבוד בלי שינויים.
3. כשמעלים גרסה חדשה של <bdi>`index.html`</bdi>, מעלים את <bdi>`VERSION`</bdi> ב-<bdi>`sw.js`</bdi>.
4. דומיין חיצוני חדש (API, פונטים, CDN) צריך להיכנס גם ל-CSP ב-<bdi>`.htaccess`</bdi>, אחרת הדפדפן יחסום אותו.

## מה נשאר לעשות

- [ ] **תיקון גלילה לרוחב בטלפון:** כפתור "התקנת האפליקציה" בכותרת מרחיב את הדף ל-508px במסך של 412px. התיקון: להסתיר אותו מתחת ל-760px (באנר ההתקנה בתחתית כבר מציע את אותו הדבר).
- [ ] **תגיות לחיפוש ושיתוף** ב-<bdi>`index.html`</bdi>: description, canonical, Open Graph ו-JSON-LD.
- [ ] **<bdi>`noindex`</bdi> ל-<bdi>`recorder.html`</bdi>** והעלאת <bdi>`VERSION`</bdi> ב-<bdi>`sw.js`</bdi>.
- [ ] **webhook של Hostinger** בהגדרות הריפו (צעד של בעל הריפו).
- [ ] **סכמת Supabase בריפו:** טבלאות, מדיניות RLS ופונקציות RPC כקבצי migration, כדי שאפשר יהיה לבנות את הסביבה מחדש ולעקוב אחרי שינויים.
- [ ] **תשלום באתר:** היום מנוי נרכש דרך פנייה בוואטסאפ והמאמן מפעיל אותו ידנית.
- [ ] **פיצול <bdi>`index.html`</bdi>** (כמעט 1MB) לקבצי CSS ו-JS נפרדים, לטעינה מהירה ולתחזוקה קלה.
- [ ] **בדיקות:** אין בדיקות אוטומטיות. כדאי להתחיל בבדיקות לדירוג, לחידות ולמשחק המקוון.
- [ ] **השלמת הקלטות:** שורות בלי הקלטה עדיין נשמעות בקול המכשיר.
- [ ] **נגישות:** בדיקת WCAG (ניגודיות, ניווט במקלדת, קורא מסך).
- [ ] **מעבר לשורש:** כשמוכנים לפרודקשן, מעבירים ל-<bdi>talchess.org</bdi> עם הפניית 301 מ-<bdi>`/edu-games/`</bdi> ומעדכנים canonical ו-sitemap.

</div>

---

<div dir="ltr" lang="en">

# TalChess for Kids

**A Hebrew chess learning app for kids, by TalChess.** It runs in the browser and installs as an app (PWA).

Current address: https://talchess.org/edu-games/

## Purpose

TalChess for Kids will be the digital home of the TalChess chess clubs. In its final form:

- **Kids** learn chess on their own and at their own pace: an adventure, a course with characters, puzzles, games against the computer and online games against other kids.
- **Coaches** see their clubs, add kids, follow their progress and manage subscriptions.
- **Parents** can buy a subscription to the academy and the advanced exercises.
- The app moves to the main address, talchess.org, and replaces the old site once it is production ready.

## Development state

**In active development (beta).** The app is live at talchess.org/edu-games and is fully separate from the existing site at the domain root, so it can grow without touching it.

What already works:

- **Adventure:** the journey to the king's castle, six worlds and 78 levels with bosses.
- **"Friends on the board" course:** 15 lessons with characters and narration.
- **Play against the computer:** several difficulty levels, with rating.
- **Puzzles** and a timed **puzzle race**.
- **Tournament** against the computer, 5 rounds.
- **Online games** against other players, with a clock and replay.
- **Weekly puzzle competition** with a champions table.
- **Glicko-2 rating** for games and for puzzles, plus stars and badges.
- **Kid and coach accounts:** sign in with a username and code, progress sync, club and academy leaderboards.
- **Coach area:** clubs, kids, progress and subscriptions.
- **Advanced academy** as premium content for subscribers.
- **Narration in Tal's voice** (25 recorded clips), with the device voice as a fallback.
- **Works offline** and installs to the home screen.

## Tech stack

- **Frontend:** plain HTML, CSS and JavaScript in one file, `index.html`. No framework and no build step.
- **Chess logic:** chess.js 0.10.3 (BSD-2-Clause), embedded in the file.
- **Computer opponent:** negamax search with alpha-beta pruning, written in the app.
- **Backend:** Supabase. Auth, Postgres database, RPC functions and realtime updates for online games. supabase-js 2.45.4 loads from jsDelivr.
- **PWA:** `manifest.json` and `sw.js` (service worker for offline use).
- **Voice:** Tal's MP3 recordings, with the Web Speech API as a fallback.
- **Internal tool:** `recorder.html`, a recording studio for the narration. Not for kids and kept out of search engines.

## Environment and deployment

- **Hosting:** Hostinger, in the `public_html/edu-games` folder of talchess.org.
- **Deploys:** every push to `main` deploys automatically through a Hostinger webhook. GitHub Actions are not used.
- **Server settings:** the folder's `.htaccess` cuts off the root site's rules, sets its own security policy (CSP) that allows Supabase, and sets caching.
- **Search files:** `sitemap.xml` and `llms.txt` in this folder. `robots.txt` lives only at the domain root and points to this app's sitemap.
- **Local development:** run any static server from the repo folder (for example `npx serve` or `python -m http.server`) and open it in a browser.

### Working rules

1. Never change files at the talchess.org root. Using them is fine, editing them is not.
2. Keep every path relative (`./`), so moving to the domain root needs no code changes.
3. When you publish a new `index.html`, bump `VERSION` in `sw.js`.
4. Any new outside domain (API, fonts, CDN) must also be added to the CSP in `.htaccess`, or the browser will block it.

## TODO

- [ ] **Fix sideways scrolling on phones:** the "Install the app" button in the header widens the page to 508px on a 412px screen. Fix: hide it below 760px (the install banner at the bottom already offers the same thing).
- [ ] **Search and sharing tags** in `index.html`: description, canonical, Open Graph and JSON-LD.
- [ ] **`noindex` for `recorder.html`** and a `VERSION` bump in `sw.js`.
- [ ] **Hostinger webhook** in the repo settings (a repo owner step).
- [ ] **Supabase schema in the repo:** tables, RLS policies and RPC functions as migration files, so the backend can be rebuilt and changes can be tracked.
- [ ] **Online payment:** today a subscription is bought by contacting TalChess on WhatsApp and the coach turns it on by hand.
- [ ] **Split `index.html`** (almost 1 MB) into separate CSS and JS files, for faster loading and easier upkeep.
- [ ] **Tests:** there are no automated tests. Start with rating, puzzles and online play.
- [ ] **Finish the recordings:** lines without a recording still use the device voice.
- [ ] **Accessibility:** a WCAG check (contrast, keyboard navigation, screen readers).
- [ ] **Move to the root:** once production ready, move to talchess.org with a 301 redirect from `/edu-games/` and update canonical and the sitemap.

</div>
