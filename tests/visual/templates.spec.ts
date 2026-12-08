import { test, expect } from '@playwright/test';

// One page per template; ES/PT strings are longer, so mobile runs all 3 languages.
const TEMPLATES: Record<string, string> = {
  home: '/{l}/',
  ferry: '/{l}/caminha-ferry-status/',
  stage: '/{l}/caminho-da-costa/caminha-a-guarda/',
  town: '/{l}/destino/a-guarda/',
  logistics: '/{l}/logistica/xacobeo-2027/',
  hub: '/{l}/caminho-da-costa/',
  planner: '/{l}/planner/',
  whereToStay: '/{l}/coastal-camino/where-to-stay/',
};
const RUNS = [
  { name: 'mobile', width: 390, langs: ['en', 'es', 'pt'] },
  { name: 'desktop', width: 1280, langs: ['en'] },
];

for (const run of RUNS) {
  for (const lang of run.langs) {
    for (const [tpl, pattern] of Object.entries(TEMPLATES)) {
      test(`${tpl} ${lang} ${run.name}`, async ({ page }) => {
        await page.addInitScript(() => localStorage.setItem('cookie-consent', 'denied'));
        await page.setViewportSize({ width: run.width, height: 1200 });
        await page.goto(pattern.replace('{l}', lang), { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow, 'horizontal overflow (px)').toBeLessThanOrEqual(0);
        await expect(page).toHaveScreenshot(`${tpl}-${lang}-${run.name}.png`);
      });
    }
  }
}
