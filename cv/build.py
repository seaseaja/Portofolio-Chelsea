"""Render cv/cv.html to public/cv-chelsea-arlyn.pdf with Playwright (Chromium)."""
import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parent.parent

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()
        await page.goto((ROOT / 'cv' / 'cv.html').as_uri())
        await page.pdf(path=str(ROOT / 'public' / 'cv-chelsea-arlyn.pdf'), format='A4', print_background=True, prefer_css_page_size=True)
        await browser.close()

asyncio.run(main())
