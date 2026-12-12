import { test, expect } from '@playwright/test';

for (const {width, visible} of [{width:1440,visible:3},{width:768,visible:2},{width:390,visible:1}]) {
  test(`both carousels paginate correctly at ${width}px`, async ({ page }) => {
    await page.setViewportSize({width,height:900});
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.goto('/');
    for (const label of ['services','projects']) {
      const slider = page.getByRole('region',{name:`${label} slider`});
      const controls = page.getByRole('group',{name:`${label} pages`});
      const next = page.getByRole('button',{name:`Next ${label}`});
      const previous = page.getByRole('button',{name:`Previous ${label}`});
      const pages = Math.ceil(6/visible);
      await expect(slider.locator('article')).toHaveCount(6);
      await expect(controls.getByRole('button')).toHaveCount(pages);
      await expect(previous).toHaveAttribute('aria-disabled','true');
      await next.click();
      await expect(controls.getByRole('button',{name:`Go to ${label} page 2`})).toHaveAttribute('aria-current','true');
      expect(await slider.evaluate(el=>el.scrollLeft)).toBeGreaterThan(0);
      await slider.focus();
      await page.keyboard.press('End');
      await expect(next).toHaveAttribute('aria-disabled','true');
      await expect(controls.getByRole('button',{name:`Go to ${label} page ${pages}`})).toHaveAttribute('aria-current','true');
      await previous.click();
      await expect(next).toHaveAttribute('aria-disabled','false');
      await controls.getByRole('button',{name:`Go to ${label} page 1`}).click();
      await expect(previous).toHaveAttribute('aria-disabled','true');
      await expect.poll(()=>slider.evaluate(el=>el.scrollLeft)).toBeLessThanOrEqual(1);
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
    await page.getByRole('link',{name:'Discuss Web development',exact:true}).click();
    await expect(page).toHaveURL(/#contact$/);
  });
}

test('desktop cursor follows real mouse, expands over links and preserves native interaction',async ({page})=>{
  await page.setViewportSize({width:1440,height:900});
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('/');
  const cursor=page.locator('.dil-cursor');
  const link=page.locator('.hero-actions').getByRole('link',{name:'Start a project'});
  await link.hover();
  await expect(cursor).toHaveAttribute('data-visible','true');
  await expect(cursor).toHaveAttribute('data-interactive','true');
  await expect(cursor).toHaveCSS('pointer-events','none');
  const box=await link.boundingBox();
  expect(box).not.toBeNull();
  if(box){
    const x=box.x+box.width/2,y=box.y+box.height/2;
    await page.mouse.move(x,y);
    await expect.poll(()=>cursor.evaluate((el,{x,y})=>{
      const bounds=el.getBoundingClientRect();
      return Math.abs(bounds.x-x)+Math.abs(bounds.y-y);
    },{x,y})).toBeLessThan(2);
  }
  await link.focus();
  await page.keyboard.press('Tab');
  await expect(cursor).toHaveAttribute('data-visible','false');
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.mouse.move(400,250);
  await expect(cursor).toBeHidden();
});

test('remaining section animations trigger only when visible',async({page})=>{
  await page.setViewportSize({width:1440,height:900});
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('/');
  for(const selector of ['.product-art','.process-list li:first-child','.principles li:first-child','.hiring-area:first-child','#contact .form-heading','.footer-grid > div:first-child']){
    const target=page.locator(selector);
    await target.scrollIntoViewIfNeeded();
    await expect(target).toHaveAttribute('data-dil-entered','true');
  }
});

test('no-JS sliders retain all cards, native scrolling and direct links',async({browser,baseURL})=>{
  const context=await browser.newContext({baseURL,javaScriptEnabled:false,viewport:{width:390,height:844}});
  try{
    const page=await context.newPage();
    await page.goto('/');
    const slider=page.getByRole('region',{name:'projects slider'});
    await expect(slider.locator('article')).toHaveCount(6);
    expect(await slider.evaluate(el=>el.scrollWidth>el.clientWidth)).toBeTruthy();
    await expect(page.getByRole('button',{name:'Next projects'})).toBeHidden();
    await expect(page.getByRole('link',{name:'Visit project: MODRAN'})).toHaveAttribute('href','https://soulbound-flare.vercel.app/');
  }finally{await context.close();}
});
