# Jones Automation 🚀

אוטומציה לאתר test.netlify.app באמצעות Playwright

## תיאור הפרויקט
סקריפט אוטומציה שממלא טופס יצירת קשר, מתעד את התהליך בצילומי מסך ומאמת הגעה לדף התודה.

## מבנה הפרויקט

jones-automation/

├── automation.js    # הקוד הראשי

├── config.js        # הגדרות ונתונים

├── README.md        # תיעוד הפרויקט

├── screenshot-before.png  # צילום לפני הלחיצה

└── screenshot-after.png   # צילום אחרי הלחיצה

## דרישות מקדימות
- Node.js גרסה 18 ומעלה
- npm

## התקנה
```bash
npm install
npx playwright install chromium
```

## הרצה
```bash
node automation.js
```

## תהליך האוטומציה
1. פתיחת האתר
2. מילוי שדות הטופס (שם, אימייל, טלפון, חברה, אתר)
3. שינוי מספר עובדים ל־51-500
4. צילום מסך לפני הלחיצה
5. לחיצה על כפתור "Request a call back"
6. צילום מסך אחרי הלחיצה
7. אימות הגעה לדף התודה

## טיפול בשגיאות
- במקרה של שגיאה, הסקריפט מצלם screenshot אוטומטית ושומר אותו בשם
`screenshot-error.png`
- כל השגיאות מודפסות ל־console עם הודעה ברורה