import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.route('https://d8j0ntlcm91z4.cloudfront.net/**',route => route.abort());
  await page.route('https://images.higgs.ai/**',route => route.abort());
});

test('motion control pauses all decorative sources and restores static artwork',async ({page})=>{
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('/');
  await expect(page.locator('.velvet-home')).toHaveAttribute('data-velvet-motion','on');
  await expect(page.locator('.velvet-marquee-track')).toHaveCSS('animation-name','velvet-marquee');
  await page.getByRole('button',{name:'Pause motion'}).click();
  await expect(page.locator('.velvet-home')).toHaveAttribute('data-velvet-motion','off');
  await expect(page.locator('video[data-velvet-video][src]')).toHaveCount(0);
  await expect(page.locator('.velvet-marquee-track')).toHaveCSS('animation-name','none');
  await page.getByRole('button',{name:'Play motion'}).click();
  await expect(page.locator('.velvet-home')).toHaveAttribute('data-velvet-motion','on');
});

for(const width of [390,768,1440]){
  test(`static accessible layout at ${width}px`,async({page})=>{
    await page.setViewportSize({width,height:900});
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.goto('/');
    await expect(page.locator('main > section')).toHaveCount(8);
    await expect(page.locator('video[data-velvet-video]')).toHaveCount(4);
    await expect(page.locator('video[data-velvet-video][src]')).toHaveCount(0);
    await expect(page.locator('.velvet-marquee-track')).toHaveCSS('animation-name','none');
    const card=page.locator('.velvet-card').first();
    await card.getByRole('link').focus();
    await expect(card).toHaveCSS('background-color','rgb(248, 236, 158)');
    await expect(page.locator('#contact form')).toBeVisible();
    await expect(page.locator('#hiring form')).toBeVisible();
    await expect(page.locator('head meta[name="google-adsense-account"]')).toHaveAttribute('content','ca-pub-5438517061877572');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
  });
}

test('without JavaScript the page remains readable and no videos load',async({browser,baseURL})=>{
  const context=await browser.newContext({baseURL,javaScriptEnabled:false});
  try{
    const page=await context.newPage();
    await page.route('https://images.higgs.ai/**',route=>route.abort());
    await page.goto('/');
    await expect(page.locator('.velvet-copy h1')).toBeVisible();
    await expect(page.locator('.velvet-card')).toHaveCount(6);
    await expect(page.locator('video[data-velvet-video][src]')).toHaveCount(0);
  }finally{await context.close();}
});
