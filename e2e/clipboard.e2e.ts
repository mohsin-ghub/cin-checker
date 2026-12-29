import { expect, type Page } from '@playwright/test'
import { test } from './browser'

// Headless Chromium provides an isolated clipboard. No synthetic paste events.
test.use({ permissions: ['clipboard-read', 'clipboard-write'] })
const redo = process.platform === 'win32' ? 'Control+y' : 'ControlOrMeta+Shift+z'

async function paste(page: Page, text: string) {
  await page.evaluate(value => navigator.clipboard.writeText(value), text)
  await page.keyboard.press('ControlOrMeta+v')
}

for (const mobile of [false, true]) {
  test.describe(mobile ? 'mobile emulation' : 'desktop', () => {
    test.use({ isMobile: mobile, hasTouch: mobile, viewport: mobile
      ? { width: 390, height: 844 } : { width: 1280, height: 720 } })

    test('copy writes only the identifier and keeps the action in place', async ({ page }) => {
      await page.goto('/')
      for (const id of ['L85110KA1981PLC013115', 'ABC-0002']) {
        await page.getByRole('textbox').fill(' ' + id.toLowerCase() + ' ')
        await page.getByRole('button', { name: 'Check identifiers' }).click()
        const button = page.getByRole('table').getByRole('button')
        await button.scrollIntoViewIfNeeded()
        const width = await button.evaluate(el => el.getBoundingClientRect().width)
        if (mobile) await button.tap()
        else await button.click()
        await expect(button).toHaveAccessibleName(/Copied/)
        expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(id)
        expect(await button.evaluate(el => el.getBoundingClientRect().width)).toBe(width)
      }
    })

    test('native paste preserves selection, newlines and undo history', async ({ page }) => {
      await page.goto('/')
      const field = page.getByRole('textbox')
      await field.focus()
      await paste(page, 'AB')
      await field.press('Home')
      await paste(page, '1')
      await field.press('End')
      await paste(page, '2')
      await field.press('ArrowLeft')
      await paste(page, 'X\r\nY')
      await expect(field).toHaveValue('1ABX\nY2')
      const cursor = () => field.evaluate(el => (el as HTMLTextAreaElement).selectionStart)
      expect(await cursor()).toBe(6)
      await field.press('Shift+ArrowLeft')
      await paste(page, 'ZZ')
      await expect(field).toHaveValue('1ABX\nZZ2')
      expect(await cursor()).toBe(7)
      await field.press('ControlOrMeta+a')
      const batch = 'AAA-0001\n'.repeat(10000)
      await paste(page, batch)
      expect(await cursor()).toBe(batch.length)
      await field.press('ControlOrMeta+z')
      expect((await field.inputValue()).length).toBe(8)
      await expect(field).toHaveValue('1ABX\nZZ2')
      await field.press(redo)
      expect((await field.inputValue()) === batch).toBe(true)
    })
  })
}

test('redo of an intentional deletion leaves the field empty', async ({ page }) => {
  await page.goto('/')
  const field = page.getByRole('textbox')
  await field.focus()
  await paste(page, 'AAA-1234')
  await field.press('ControlOrMeta+a')
  await field.press('Backspace')
  await field.press('ControlOrMeta+z')
  await expect(field).toHaveValue('AAA-1234')
  await field.press(redo)
  await expect(field).toHaveValue('')
})

test('10,000 mixed entries have complete, ordered pages and accurate totals', async ({ page }) => {
  test.setTimeout(120000)
  await page.goto('/')
  const lines = Array.from({ length: 10000 }, (_, i) => {
    const digits = String(i).padStart(4, '0')
    const prefix = ['AAA-', 'AAA', 'U12345ZZ2020PTC00', 'U12345MH2020PLC00'][i % 4]!
    return prefix + digits
  })
  await page.getByRole('textbox').focus()
  await paste(page, lines.join('\n'))
  await page.getByRole('button', { name: 'Check identifiers' }).click()
  await expect(page.getByRole('status')).toHaveText('10000 checked. 5000 valid, 2500 invalid, 2500 need review, 0 duplicates.')
  const next = page.getByRole('button', { name: 'Next' })
  for (let start = 0; start < lines.length; start += 25) {
    if (start) await next.press('Enter')
    await expect(page.locator('bdi')).toHaveText(lines.slice(start, start + 25))
  }
  await expect(next).toBeDisabled()
  await expect(page.getByRole('rowheader').last()).toHaveText('Line 10000')
})
