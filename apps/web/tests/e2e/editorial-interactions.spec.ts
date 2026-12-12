import { test, expect } from '@playwright/test';

for (const { width, columns } of [{width:1440,columns:3},{width:768,columns:2},{width:390,columns:1}]) {
  test(`restore services/work grids and slide only the process at ${width}px`, async ({page}) => {
    await page.setViewportSize({width,height:900});
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.goto('/');
    for (const selector of ['#services .services-grid','#work .work-grid']) {
      const grid = page.locator(selector);
      await expect(grid.locator('article')).toHaveCount(6);
      expect(await grid.evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(columns);
      expect(await grid.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBeTruthy();
    }
    await expect(page.locator('.dil-slider')).toHaveCount(0);
    const deck = page.locator('.process-slides');
    const track = page.getByRole('region',{name:'How we work slides'});
    const timeline = page.getByRole('list',{name:'Project delivery steps'});
    const previous = page.getByRole('link',{name:'Previous process step'});
    const next = page.getByRole('link',{name:'Next process step'});
    await expect(track.locator('article')).toHaveCount(4);
    await expect(deck.locator('.process-slide-number')).toHaveCount(0);
    await expect(deck.locator('.process-node svg')).toHaveCount(4);
    await expect(deck.getByRole('button',{name:'Play process slides'})).toBeDisabled();
    await expect(deck.locator('.process-slide-status')).toHaveText('Discover');
    expect(await deck.innerText()).not.toMatch(/\b0[1-4]\b/);
    await expect(deck).toHaveAttribute('data-active-step','1');
    await expect(previous).toHaveAttribute('aria-disabled','true');
    await next.click();
    await expect(deck).toHaveAttribute('data-active-step','2');
    await expect(timeline.getByRole('link',{name:'Design',exact:true})).toHaveAttribute('aria-current','step');
    await timeline.getByRole('link',{name:'Build & validate',exact:true}).click();
    await expect(deck).toHaveAttribute('data-active-step','3');
    await track.focus();
    await page.keyboard.press('End');
    await expect(deck).toHaveAttribute('data-active-step','4');
    await expect(next).toHaveAttribute('aria-disabled','true');
    await previous.click();
    await expect(deck).toHaveAttribute('data-active-step','3');
    await track.focus();
    await page.keyboard.press('Home');
    await expect(deck).toHaveAttribute('data-active-step','1');
    // A native horizontal scroll (as used by touch and trackpad) updates the timeline.
    await track.evaluate(el => el.scrollTo({left:el.clientWidth*2,behavior:'instant'}));
    await expect(deck).toHaveAttribute('data-active-step','3');
    await expect(timeline.getByRole('link',{name:'Build & validate',exact:true})).toHaveAttribute('aria-current','step');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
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

test('no-JS process links retain access to all steps and original project links',async({browser,baseURL})=>{
  const context=await browser.newContext({baseURL,javaScriptEnabled:false,viewport:{width:390,height:844}});
  try{
    const page=await context.newPage();
    await page.goto('/');
    const track=page.getByRole('region',{name:'How we work slides'});
    await expect(track.locator('article')).toHaveCount(4);
    await page.getByRole('list',{name:'Project delivery steps'}).getByRole('link',{name:'Launch & improve',exact:true}).click();
    await expect(page).toHaveURL(/#process-slide-4$/);
    await expect.poll(()=>track.evaluate(el=>el.scrollLeft)).toBeGreaterThan(0);
    await expect(page.getByRole('link',{name:'Visit project: MODRAN'})).toHaveAttribute('href','https://soulbound-flare.vercel.app/');
  }finally{await context.close();}
});

test('process autoplay advances, loops and pauses during interaction', async ({page}) => {
  test.setTimeout(65_000);
  await page.setViewportSize({width:1440,height:900});
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('/');
  const deck=page.locator('.process-slides');
  await expect(deck).toHaveAttribute('data-autoplay','paused');
  await deck.scrollIntoViewIfNeeded();
  await page.mouse.move(0,0);
  await expect(deck).toHaveAttribute('data-autoplay','playing');
  for (const step of ['2','3','4','1']) {
    await expect(deck).toHaveAttribute('data-active-step',step,{timeout:9000});
  }
  await deck.hover();
  await expect(deck).toHaveAttribute('data-autoplay','paused');
  await deck.getByRole('button',{name:'Pause process slides'}).click();
  await page.mouse.move(0,0);
  await page.evaluate(() => { if (document.activeElement instanceof HTMLElement) document.activeElement.blur(); });
  await expect(deck.getByRole('button',{name:'Play process slides'})).toBeVisible();
  await expect(deck).toHaveAttribute('data-autoplay','paused');
  await deck.getByRole('button',{name:'Play process slides'}).click();
  await page.mouse.move(0,0);
  await page.evaluate(() => { if (document.activeElement instanceof HTMLElement) document.activeElement.blur(); });
  await deck.scrollIntoViewIfNeeded();
  await expect(deck).toHaveAttribute('data-autoplay','playing');
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(deck).toHaveAttribute('data-autoplay','paused');
  await expect(deck.getByRole('button',{name:'Play process slides'})).toBeDisabled();
});

for (const width of [390,768,1440]) {
  test(`footer retains real links and fits both themes at ${width}px`,async({page})=>{
    await page.setViewportSize({width,height:900});
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.goto('/');
    const footer=page.locator('.dil-footer');
    await expect(footer.getByRole('heading',{name:'Build what comes next.'})).toBeVisible();
    await expect(footer.getByRole('link',{name:'Start a project'})).toHaveAttribute('href','#contact');
    const socials=footer.getByRole('group',{name:'Social links'});
    for(const [name,href] of [['LinkedIn','https://in.linkedin.com/company/devinnovations-india'],['GitHub','https://github.com/DevInnovationsLabs'],['Instagram','https://www.instagram.com/dev_innovations_labs/']] as const){
      const link=socials.getByRole('link',{name,exact:true});
      await expect(link).toHaveAttribute('href',href);
      await expect(link.locator('svg').first()).toBeVisible();
    }
    await expect(footer.getByRole('link',{name:'Verify a certificate'})).toHaveAttribute('href','/verify');
    await expect(footer.getByRole('link',{name:'Website data-use notice'})).toHaveAttribute('href','/legal/privacy');
    await expect(footer.getByRole('link',{name:'BeerMug privacy policy'})).toHaveAttribute('href','/privacy-policy');
    await expect(footer.getByRole('link',{name:'BeerMug terms'})).toHaveAttribute('href','/terms');
    for(const theme of ['dark','light']){
      if(theme==='light') await page.getByRole('button',{name:'Light mode'}).click();
      await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
      expect(await footer.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBeTruthy();
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
    }
  });
}
