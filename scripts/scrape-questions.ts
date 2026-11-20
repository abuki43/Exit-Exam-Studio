import { chromium } from 'playwright';
import * as fs from 'fs';

async function scrape() {
  // Use a user data directory to avoid some sandbox issues
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const context = await browser.newContext({ userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36' });
  const page = await context.newPage();
  
  await page.goto('https://kehulum.com/ethio-exam/exit-exam-and-coc-model-exams/midwifery/midwifery-282/2', { waitUntil: 'domcontentloaded', timeout: 60000 });

  await page.waitForTimeout(5000); // Give it time to load

  const data = await page.evaluate(() => {
    const containers = Array.from(document.querySelectorAll('.order-note__content'));
    return containers.map((container) => {
      const questionText = container.querySelector('.isQuesion p')?.textContent?.trim() || '';
      const options = Array.from(container.querySelectorAll('.cho-item')).map((item) => {
        return item.querySelector('p')?.textContent?.trim() || '';
      });
      // Try to find the answer directly in the HTML if possible
      const explanationText = container.querySelector('.expansion-body')?.textContent?.trim() || 'No explanation available';
      
      return { questionText, options, explanationText };
    });
  });

  fs.writeFileSync('questions.json', JSON.stringify(data, null, 2));
  console.log('Successfully scraped', data.length, 'questions to questions.json');
  await browser.close();
}

scrape().catch(err => {
    console.error(err);
    process.exit(1);
});
