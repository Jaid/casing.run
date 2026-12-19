import type {LaunchOptions, Page} from 'puppeteer-core'

import {expect, test} from 'bun:test'

import {launch} from 'puppeteer-core'
import {preview} from 'vite'

import {casings} from '#src/lib/casings.ts'

import manifest from '../package.json' with {type: 'json'}

const input = 'input:not([readonly])'
const results = (page: Page) => page.$$eval('input[readonly]', fields => Object.fromEntries(fields.map(field => {
  const name = field.labels?.[0]?.textContent.trim()
  if (!name) {
    throw new Error('Missing casing label.')
  }
  return [name, field.value]
})))
const backgroundFor = async (page: Page, value: 'dark' | 'light') => {
  await page.emulateMediaFeatures([{
    name: 'prefers-color-scheme',
    value,
  }])
  return page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor)
}
const checkProduction = async (options: LaunchOptions) => {
  await using browser = await launch(options)
  const page = await browser.newPage()
  const server = await preview({
    configFile: false,
    preview: {
      host: '127.0.0.1',
      port: 0,
    },
  })
  try {
    const url = server.resolvedUrls?.local[0]
    if (!url) {
      throw new Error('Vite did not provide a local preview URL.')
    }
    await page.goto(url)
    expect(await page.title()).toBe(manifest.displayName)
    await page.locator(input).fill('someURL')
    expect(await results(page)).toMatchObject({
      snake_case: 'some_url',
      'Title Case': 'Some Url',
    })
    await page.$eval(input, field => field.select())
    await page.keyboard.press('Backspace')
    expect(await results(page)).toEqual(Object.fromEntries(casings.map(({name}) => [name, ''])))
    // Puppeteer emulates media features over CDP, which Firefox doesn’t provide.
    if (options.browser !== 'firefox') {
      const dark = await backgroundFor(page, 'dark')
      expect(await backgroundFor(page, 'light')).not.toBe(dark)
    }
    await page.waitForFunction(() => navigator.serviceWorker.controller !== null)
  } finally {
    await server.close()
  }
  // An unvisited path rules out a cached HTML response from the browser.
  const offlineUrl = new URL('/offline', page.url())
  await page.goto(offlineUrl.href)
  await page.locator(input).fill('offline mode')
  expect(await results(page)).toMatchObject({camelCase: 'offlineMode'})
}
const chromePath = Bun.env.CHROME_PATH
test('Chrome converts text online and offline', () => checkProduction(chromePath ? {executablePath: chromePath} : {channel: 'chrome'}), 45_000)
const firefoxPath = Bun.env.FIREFOX_PATH ?? Bun.which('firefox')
if (firefoxPath) {
  test('Firefox converts text online and offline', () => checkProduction({
    browser: 'firefox',
    executablePath: firefoxPath,
  }), 45_000)
}
