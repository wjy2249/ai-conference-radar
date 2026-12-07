import {chromium} from 'playwright';
import fs from 'node:fs';
const systemChrome=process.env.CHROME_PATH||'/opt/google/chrome/chrome';
const browser=await chromium.launch({...(fs.existsSync(systemChrome)?{executablePath:systemChrome}:{}),headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
try {
 const page=await browser.newPage();
 await page.goto(new URL('../public/guide.html',import.meta.url).href,{waitUntil:'networkidle'});
 await page.pdf({path:new URL('../public/conferences.pdf',import.meta.url).pathname,format:'A4',printBackground:true});
 console.log('Generated PDF guide.');
} finally {await browser.close();}
