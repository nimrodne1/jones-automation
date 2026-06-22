const { chromium } = require('playwright');
const config = require('./config');

async function runAutomation() {
  console.log('🚀 מתחיל אוטומציה...');
  
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  try {
    // פתיחת האתר
    console.log('🌐 נכנס לאתר...');
    await page.goto(config.url);
    await page.waitForLoadState('networkidle');

    // מילוי השדות
    console.log('✍️ ממלא את הטופס...');
    await page.fill('input[name="name"]', config.formData.name);
    await page.fill('input[name="email"]', config.formData.email);
    await page.fill('input[name="phone"]', config.formData.phone);
    await page.fill('input[name="company"]', config.formData.company);
    await page.fill('input[name="website"]', config.formData.website);

    // בונוס - שינוי מספר עובדים
    console.log('👥 משנה מספר עובדים...');
    await page.selectOption('select[name="number_of_employees"]', '51-500');

    // צילום לפני לחיצה
    console.log('📸 מצלם screenshot לפני לחיצה...');
    await page.screenshot({ path: config.screenshots.beforeClick, fullPage: true });

    // לחיצה על הכפתור
    console.log('🖱️ לוחץ על הכפתור...');
    await page.click('button:has-text("Request a call back")');

    // המתנה לדף תודה
    await page.waitForLoadState('networkidle');

    // צילום אחרי לחיצה
    console.log('📸 מצלם screenshot אחרי לחיצה...');
    await page.screenshot({ path: config.screenshots.afterClick, fullPage: true });

    // בדיקה שהגענו לדף תודה
    const pageContent = await page.content();
    if (pageContent.includes('Thank') || pageContent.includes('thank')) {
      console.log('✅ הגענו לדף התודה בהצלחה!');
    } else {
      console.log('⚠️ לא בטוח שהגענו לדף התודה, בודק...');
    }

  } catch (error) {
    console.error('❌ שגיאה:', error.message);
    await page.screenshot({ path: 'screenshot-error.png', fullPage: true });
  } finally {
    await browser.close();
    console.log('🏁 האוטומציה הסתיימה!');
  }
}

runAutomation();