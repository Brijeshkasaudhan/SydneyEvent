const puppeteer = require('puppeteer');
const Event = require('../models/Event');

async function scrapeSydney() {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto('https://www.sydney.com/events'); // Example source [cite: 8]

  const events = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('.event-card')).map(el => ({
      title: el.querySelector('h2')?.innerText,
      originalURL: el.querySelector('a')?.href,
      dateTime: el.querySelector('.date')?.innerText,
    }));
  });

  const now = new Date();
  for (let ev of events) {
    const existing = await Event.findOne({ originalURL: ev.originalURL });
    if (!existing) {
      await Event.create({ ...ev, status: 'new', lastScrapedAt: now }); [cite: 25]
    } else if (existing.dateTime !== ev.dateTime) {
      await Event.updateOne({ _id: existing._id }, { ...ev, status: 'updated', lastScrapedAt: now }); [cite: 26]
    } else {
      await Event.updateOne({ _id: existing._id }, { lastScrapedAt: now });
    }
  }
  // Mark events not found in this scrape as inactive [cite: 27]
  await Event.updateMany({ lastScrapedAt: { $lt: now } }, { status: 'inactive' }); 
  await browser.close();
}