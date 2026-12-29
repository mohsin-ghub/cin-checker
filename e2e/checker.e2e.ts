import { expect, type Page } from '@playwright/test'
import { test } from './browser'
import { AxeBuilder } from '@axe-core/playwright'

const cin = 'L17110MH1973PLC019786'
const llp = 'AAA-1234'
const mixed = [cin, llp, 'u72900ka2020ptc123456', 'AAA1234', 'X12A45ZZ0000XYZ12B456',
  'U12345ZZ2020PTC123456', '123456789012345678901']
const input = (page: Page) => page.getByRole('textbox', { name: 'Enter identifiers' })
const check = (page: Page) => page.getByRole('button', { name: 'Check identifiers' })
const rows = (page: Page) => page.getByRole('table').locator('tbody')

async function submit(page: Page, value: string) {
  await input(page).fill(value)
  await check(page).click()
}

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await expect(input(page)).toBeVisible()
})

test('empty submission, sample, editing and clear', async ({ page }) => {
  await expect(page.getByRole('table')).toHaveCount(0)
  for (const text of ['', '  \t\n ']) {
    await submit(page, text)
    await expect(page.getByRole('alert')).toContainText('Enter at least one')
    await expect(input(page)).toBeFocused()
    await expect(input(page)).toHaveAccessibleDescription(/Enter at least one/)
  }
  await page.getByRole('button', { name: 'Try sample' }).click()
  await expect(page.getByText('Try sample')).toHaveCount(0)
  await check(page).click()
  await expect(page.getByRole('status')).toContainText('5 checked. 3 valid, 1 invalid, 1 need review.')
  await input(page).fill(cin)
  await expect(page.getByRole('table')).toHaveCount(0)
  await expect(page.getByRole('alert')).toHaveCount(0)
  await check(page).click()
  await expect(rows(page)).toHaveCount(1)
  await expect(rows(page)).toContainText('Maharashtra')
  await page.getByRole('button', { name: 'Clear' }).click()
  await expect(input(page)).toHaveValue('')
  await expect(input(page)).toBeFocused()
  await expect(page.getByRole('status')).toBeEmpty()
})

test('independent seven-line acceptance batch', async ({ page }) => {
  await submit(page, mixed.join('\n'))
  await expect(page.getByRole('status')).toHaveText('7 checked. 3 valid, 3 invalid, 1 need review.')
  await expect(page.locator('.counts span')).toHaveText(['7 Total checked', '3 Valid', '3 Invalid', '1 Needs review'])
  await expect(rows(page)).toHaveCount(7)
  const expected = [
    ['Valid format', 'Company', 'Listed', 'Maharashtra', '1973', 'Public limited company'],
    ['Valid format', 'LLP', 'State and year aren’t encoded', 'don’t apply'],
    ['Valid format', 'Company', 'Unlisted', 'Karnataka', '2020', 'Private limited company'],
    ['Invalid format', 'Missing LLPIN hyphen', 'Expected AAA-1234'],
    ['Invalid format', 'Position 1', 'Industry code', 'year cannot be 0000', 'Registration number', '"ZZ"', '"XYZ"'],
    ['Format valid — needs review', 'ZZ', 'Unrecognised jurisdiction', '2020', 'Private limited company'],
    ['Invalid format', 'Unknown', 'Expected a 21-character CIN'],
  ]
  for (const [index, fields] of expected.entries()) {
    const row = rows(page).nth(index)
    await expect(row.getByRole('rowheader')).toHaveText('Line ' + (index + 1))
    await expect(row.locator('bdi')).toHaveText(mixed[index]!.toUpperCase())
    for (const field of fields) await expect(row).toContainText(field)
  }
  await expect(rows(page).nth(1)).not.toContainText(/Maharashtra|1973|Listed/)
  await expect(rows(page).nth(4).locator('p')).toHaveCount(6)
})

test('keyboard flow, blank lines, duplicate order and repeated checks', async ({ page }) => {
  await page.keyboard.press('Tab')
  await expect(page.getByText('Try sample')).toBeFocused()
  await page.keyboard.press('Tab')
  const field = input(page)
  await expect(field).toBeFocused()
  await expect(field).toHaveCSS('outline-style', 'solid')
  await field.fill('\t aaa-1234 \t')
  await field.press('End')
  await field.press('Enter')
  await field.press('Enter')
  await field.pressSequentially(llp)
  for (const shortcut of ['Control+Enter', 'Meta+Enter']) {
    await field.press('Space')
    await expect(page.getByRole('table')).toHaveCount(0)
    await field.press(shortcut)
    await expect(page.getByRole('rowheader')).toHaveText(['Line 1', 'Line 3'])
    await expect(page.locator('bdi')).toHaveText([llp, llp])
  }
  await field.press('Tab')
  await expect(check(page)).toBeFocused()
})

test('private text stays local and inert', async ({ page }) => {
  expect(await page.evaluate(() => performance.getEntriesByType('resource')
    .every(entry => new URL(entry.name).origin === location.origin))).toBe(true)
  const requests: string[] = []
  const logs: string[] = []
  page.on('request', req => requests.push(req.url()))
  page.on('console', msg => logs.push(msg.text()))
  const text = '<img src=x onerror="alert(1)">'
  await submit(page, [text, llp, cin].join('\n'))
  await expect(rows(page).first().locator('bdi')).toHaveText(text)
  await expect(page.locator('img')).toHaveCount(0)
  await expect(page).toHaveURL('/')
  expect(await page.evaluate(() => [localStorage.length, sessionStorage.length, document.cookie])).toEqual([0, 0, ''])
  expect(requests).toEqual([])
  expect(logs.join('')).not.toMatch(/AAA-1234|L17110|onerror/)
  await page.reload()
  await expect(input(page)).toHaveValue('')
})

test('long input can be inspected and collapsed with the keyboard', async ({ page }) => {
  await submit(page, 'X'.repeat(100000) + '\n' + llp)
  await expect(rows(page)).toHaveCount(2)
  await expect(rows(page).first()).toContainText('too long')
  const toggle = page.getByText('Full input', { exact: true })
  await toggle.focus()
  await toggle.press('Enter')
  await expect(page.locator('pre')).toBeVisible()
  expect(await page.locator('pre').evaluate(el => el.textContent?.length)).toBe(100000)
  await toggle.press('Space')
  await expect(page.locator('pre')).toHaveCount(0)
  await expect(rows(page).last()).toContainText('Valid format')
})

test('page boundaries and fresh checks start at line one', async ({ page }) => {
  const next = page.getByRole('button', { name: 'Next' })
  const previous = page.getByRole('button', { name: 'Previous' })
  for (const count of [0, 1, 24, 25, 26, 49, 50, 51]) {
    const ids = Array.from({ length: count }, (_, i) => 'AAA-' + String(i).padStart(4, '0'))
    await submit(page, ids.join('\n'))
    await expect(page.getByRole('navigation')).toHaveCount(count > 25 ? 1 : 0)
    await expect(rows(page)).toHaveCount(Math.min(count, 25))
    if (count > 25) await expect(previous).toBeDisabled()
    for (let offset = 0; offset < count; offset += 25) {
      if (offset) {
        await next.click()
        await expect(page.getByRole('heading', { name: 'Results' })).toBeFocused()
      }
      await expect(page.locator('bdi')).toHaveText(ids.slice(offset, offset + 25))
    }
    if (count > 25) {
      await expect(next).toBeDisabled()
      await previous.click()
      await expect(next).toBeEnabled()
    }
  }
  await check(page).click()
  await expect(page.getByRole('rowheader').first()).toHaveText('Line 1')
})

test('responsive layouts and accessible controls', async ({ page }) => {
  await expect(input(page)).toHaveCSS('resize', 'vertical')
  await submit(page, [...mixed, 'U12345DD2020FLC123456', 'X'.repeat(100), ...Array(18).fill(llp)].join('\n'))
  for (const [width, height] of [[320,568],[375,667],[390,844],[414,896],[844,390],[768,1024],
    [1024,768],[1280,720],[1366,768],[1440,900],[1920,1080],[365,700],[366,700],[760,800],
    [761,800],[1100,800],[1101,800]] as const) {
    await page.setViewportSize({ width, height })
    const problems = await page.evaluate(() => {
      const elements = document.querySelectorAll<HTMLElement>('button, .badge, .identifier, .messages p, nav, .counts, summary')
      return Array.from(elements).filter(el => {
        const rect = el.getBoundingClientRect()
        return rect.right > innerWidth + 1 || rect.left < -1 || el.scrollWidth > el.clientWidth + 1 ||
          (el.matches('button') && rect.height < 44)
      }).map(el => el.tagName)
    })
    expect(problems, String(width)).toEqual([])
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await expect(page.getByRole('columnheader')).toHaveCount(8)
    await expect(page.locator('table')).toHaveCSS('display', width <= 1100 ? 'block' : 'table')
  }
})

test('WCAG A and AA automated checks on desktop and mobile', async ({ page }) => {
  for (const width of [1280, 375]) {
    await page.setViewportSize({ width, height: 800 })
    await page.getByRole('button', { name: 'Clear' }).click()
    for (const value of [null, '', mixed.join('\n')]) {
      if (value !== null) await submit(page, value)
      const audit = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze()
      expect(audit.violations.map(v => [v.id, v.nodes.map(n => n.target)])).toEqual([])
    }
  }
})

const profileCin = 'L85110KA1981PLC013115'

test('guide works before checking and retains keyboard focus and shared meanings', async ({ page }) => {
  const first = page.getByRole('tab', { name: 'CIN' })
  const second = page.getByRole('tab', { name: 'LLPIN' })
  const panel = page.getByRole('tabpanel')
  await expect(panel).toHaveAccessibleName('CIN')
  await expect(panel.locator('li code')).toHaveText(['L','85110','KA','1981','PLC','013115'])
  await expect(panel).toContainText('Public limited company')
  await first.press('ArrowRight')
  await expect(second).toBeFocused()
  await expect(second).toHaveCSS('outline-style', 'solid')
  await expect(panel).toHaveAccessibleName('LLPIN')
  await expect(panel.locator('li code')).toHaveText(['AAA','-','1234'])
  await second.press('ArrowLeft')
  await expect(first).toBeFocused()
  await first.press('End')
  await expect(second).toHaveAttribute('aria-selected', 'true')
  await second.press('Home')
  await first.press('Tab')
  await expect(panel).toBeFocused()
})

test('single profiles copy only the normalized value and announce failure safely', async ({ page }) => {
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true,
    value: { writeText: async (text: string) => { document.title = text } } }))
  for (const [id, kind, action] of [[profileCin, 'Company', 'CIN'], ['BCD-0001', 'LLP', 'LLPIN']] as const) {
    await submit(page, ' ' + id.toLowerCase() + ' ')
    await expect(page.getByRole('heading', { name: kind + ' details' })).toBeVisible()
    await expect(rows(page)).toContainText('Registration status unverified')
    await expect(rows(page)).not.toContainText('Active')
    const button = rows(page).getByRole('button')
    await expect(button).toHaveAccessibleName(new RegExp('Copy ' + action))
    await button.press('Enter')
    await expect(button).toHaveText(/Copied/)
    await expect(page).toHaveTitle(id)
    await expect(button).toHaveText(/Copy /)
  }
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }))
  await rows(page).getByRole('button').click()
  await expect(rows(page)).toContainText('copy manually')
  await expect(rows(page)).not.toContainText('Copied')
  await expect(rows(page).locator('bdi')).toHaveText('BCD-0001')
  await input(page).fill('AAA1234')
  await expect(page.getByRole('heading', { name: 'LLP details' })).toHaveCount(0)
  await check(page).click()
  await expect(rows(page).getByRole('button')).toHaveCount(0)
})

test('independent expansion and copy feedback on duplicate rows', async ({ page }) => {
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', {
    value: { writeText: async () => {} } }))
  await submit(page, [cin, cin, llp, profileCin].join('\n'))
  const view = page.getByRole('button', { name: /View details/ })
  await expect(view).toHaveCount(4)
  await view.first().press('Space')
  await view.last().click()
  await expect(page.getByRole('heading', { name: 'Company details' })).toHaveCount(2)
  await rows(page).nth(1).getByRole('button', { name: /Copy CIN/ }).click()
  await expect(page.getByRole('button', { name: /Copied/ })).toHaveCount(1)
  await expect(rows(page).first()).not.toContainText('Copied')
  await page.getByRole('button', { name: /Hide details/ }).first().click()
  await expect(rows(page).first()).not.toContainText('Registration number')
  await expect(rows(page).last()).toContainText('013115')
  await view.nth(2).click()
  await expect(rows(page).nth(2)).toContainText('Numeric sequence')
  await page.getByRole('button', { name: 'Clear' }).click()
  await expect(page.getByRole('tabpanel')).toBeVisible()
})

test('profile and tab layouts fit mobile, landscape and desktop', async ({ page }) => {
  await submit(page, 'U00001DD2000NPL000001')
  for (const [width, height] of [[320,568],[360,640],[375,667],[390,844],[412,915],[430,932],
    [480,800],[481,800],[568,320],[768,1024],[1024,768],[1100,768],[1101,768],[1280,720],
    [1366,768],[1440,900],[1920,1080]] as const) {
    await page.setViewportSize({ width, height })
    for (const name of ['LLPIN', 'CIN']) {
      await page.getByRole('tab', { name }).click()
      await expect(page.getByRole('tabpanel')).toHaveAccessibleName(name)
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth &&
        [...document.querySelectorAll('button, dd, li, h3, .idBar')].every(el =>
          el.scrollWidth <= el.clientWidth + 1)), String(width)).toBe(true)
    }
  }
})

test('accessible single and expanded profiles with clipboard denial', async ({ page }) => {
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', {
    value: { writeText: async () => { throw new Error('Denied') } } }))
  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 750 })
    await submit(page, width === 320 ? profileCin : cin + '\n' + llp)
    if (width !== 320) await page.getByRole('button', { name: /View details/ }).last().click()
    await page.getByRole('tab', { name: 'LLPIN' }).click()
    await page.getByRole('button', { name: /Copy CIN/ }).click()
    await expect(page.getByText(/Copy failed/)).toBeVisible()
    const audit = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze()
    expect(audit.violations.map(v => [v.id, v.nodes.map(n => n.target)])).toEqual([])
  }
})
