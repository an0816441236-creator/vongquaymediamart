from pathlib import Path
import re, asyncio,sys
from playwright.async_api import async_playwright
base = Path.cwd()
folder = base / 'test-results'
folder.mkdir(exist_ok=True)
prizes=['2.000.000 ₫','3.000.000 ₫','1 chỉ vàng']
mode=sys.argv[1] if len(sys.argv)>1 else ''
def url(n):
    name='vong-quay-68MiAr'+str(n)
    return (mode+'/'+name) if mode else (base/(name+'.html')).as_uri()
async def check(ctx,n):
    page=await ctx.new_page()
    page.set_default_timeout(5000)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)[:100]))
    await page.goto(url(n))
    play=page.locator('.play')
    await play.wait_for()
    assert page.url.endswith('/vong-quay-68MiAr'+str(n)),page.url
    await page.evaluate('document.fonts.ready')
    assert not await page.locator('.review,.hint').count()
    assert await play.is_enabled()
    if n==1:
        await page.screenshot(path=folder/'wheel-start.png')
        await page.screenshot(path=folder/'wheel-small.png',scale='css')
    await play.click()
    await page.wait_for_timeout(670)
    assert await play.is_disabled()
    assert await page.locator('.rim').get_attribute('data-phase')=='spinning'
    v=await page.locator('.rim-bulb').evaluate_all('els=>els.map(el=>+getComputedStyle(el).opacity)')
    assert len(v)==48 and min(v)<0.15 and max(v)>0.9,v
    await page.wait_for_timeout(300)
    w=await page.locator('.rim-bulb').evaluate_all('els=>els.map(el=>+getComputedStyle(el).opacity)')
    assert v!=w
    dlg=page.locator('dialog')
    await dlg.wait_for(timeout=12000)
    await page.wait_for_timeout(900)
    assert not errors,errors
    assert await page.locator('.rim').get_attribute('data-phase')=='idle'
    assert await page.locator('#award strong').inner_text()==prizes[n-1]
    end=2160+[144,288,0][n-1]
    assert await page.locator('[data-disc]').get_attribute('transform')==f'rotate({end} 240 252)'
    assert await play.is_disabled() and (await play.text_content()).strip()=='Hết lượt quay'
    assert await dlg.locator('button').all_text_contents()==['Đóng','Nhận thưởng']
    assert await page.locator('.reward-code').count()==0
    await page.screenshot(path=folder/f'popup{n}.png',scale='css')
    await dlg.screenshot(path=folder/f'result{n}.png')
    await page.locator('.primary').click()
    code=await page.locator('.reward-code').inner_text()
    assert re.fullmatch('[A-Z0-9]{3}-[A-Z0-9]{8}',code)
    await page.wait_for_timeout(300)
    await dlg.screenshot(path=folder/f'code{n}.png')
    await page.locator('.close').click()
    await page.screenshot(path=folder/f'used{n}.png',scale='css')
    await page.locator('.review').click()
    assert await dlg.is_visible() and await page.locator('.reward-code').count()==0
    await page.locator('.primary').click()
    assert await page.locator('.reward-code').inner_text()==code
    await page.keyboard.press('Escape')
    await page.reload()
    await play.wait_for()
    assert await play.is_disabled() and (await play.text_content()).strip()=='Hết lượt quay'
    assert await page.locator('[data-disc]').get_attribute('transform')==f'rotate({end-2160} 240 252)'
    await page.locator('.review').click()
    await page.locator('.primary').click()
    assert await page.locator('.reward-code').inner_text()==code
    if n==3:
        await page.set_viewport_size(dict(width=320,height=568))
        await page.screenshot(path=folder/'code-small.png',scale='css')
    assert not errors,errors
    print(n,mode or 'offline','OK',end,'degrees',min(v),max(v),'reload OK')
    await page.close()
    return code
async def concurrency(b):
    ctx=await b.new_context(offline=not mode)
    pages=[await ctx.new_page() for _ in range(2)]
    await asyncio.gather(*(p.goto(url(2)) for p in pages))
    await asyncio.gather(*(p.locator('.play').evaluate('el=>el.click()') for p in pages))
    await asyncio.sleep(0.6)
    states=[await p.locator('.rim').get_attribute('data-phase') for p in pages]
    print('shared tabs',states)
    assert states.count('spinning')==1
    for p in pages:
        await p.reload()
        await p.locator('.review').wait_for(timeout=3500)
        assert await p.locator('.play').is_disabled()
    print('interrupt and reload OK')
    await ctx.close()
async def test():
 async with async_playwright() as p:
    b=await p.chromium.launch()
    ctx=await b.new_context(viewport=dict(width=390,height=844),device_scale_factor=2,offline=not mode)
    codes=await asyncio.gather(*[check(ctx,n) for n in (1,2,3)])
    assert len(set(codes))==3
    await ctx.close()
    await concurrency(b)
    await b.close()
asyncio.run(test())

