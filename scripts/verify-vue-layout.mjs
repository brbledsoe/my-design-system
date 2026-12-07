import assert from 'node:assert/strict'

async function requirePage(page) {
  await page.locator('#app > :first-child').waitFor()
  const uncovered = await page.locator('#app :not(script):not(style)').evaluateAll(elements =>
    elements.filter(el => !el.children.length && !el.closest('.mds-page')).map(el => el.outerHTML.slice(0, 80)))
  assert.deepEqual(uncovered, [], `Every screen element at ${page.url()} needs a surrounding Page`)
}

export async function verifyLayout(page, origin, htmlFiles) {
  // The pilot mounts standalone Vue screens into #app. Static catalog pages
  // can mount isolated examples into a different element (the Box reference).
  for (const file of htmlFiles) {
    await page.goto(`${origin}/${file}`)
    if (await page.locator('#app').count()) await requirePage(page)
  }

  const resize = width => page.setViewportSize({ width, height: 900 })
  const open = async (id, width) => {
    await resize(width)
    await page.goto(`${origin}/layout.html?preview=${id}`)
    await requirePage(page)
  }
  const boxes = (selector = '.mds-row > *') => page.locator(selector).evaluateAll(elements =>
    elements.map(el => el.getBoundingClientRect().toJSON()))
  const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1, `Expected ${actual} ≈ ${expected}`)

  await page.goto(origin)
  await page.getByRole('link', { name: 'UiBase', exact: true }).click()
  await page.getByRole('link', { name: 'Field wrapping' }).click()
  await page.getByRole('button', { name: '600px' }).click()
  await page.frameLocator('iframe').getByLabel('Email').fill('reader@example.org')
  assert.equal(await page.locator('iframe').evaluate(frame => frame.contentWindow.innerWidth), 600)
  assert.ok(await page.locator('details[open] code').first().textContent().then(source => source.includes('<ProfileField col')))

  await open('surface', 1280)
  const stack = page.getByRole('heading', { name: 'Release notes' }).locator('..')
  assert.deepEqual(await stack.evaluate(el => [getComputedStyle(el).flexDirection, getComputedStyle(el).gap]), ['column', '8px'])
  const insets = await page.locator('.mds-bordered > .mds-stack').evaluateAll(sections =>
    sections.map(section => getComputedStyle(section).paddingInlineStart))
  assert.deepEqual(insets, ['24px', '0px', '24px'])
  const follow = page.getByRole('button', { name: 'Follow updates' })
  await page.keyboard.press('Tab')
  assert.ok(await follow.evaluate(el => el.matches(':focus-visible') && getComputedStyle(el).outlineStyle !== 'none'))
  await page.keyboard.press('Space')
  assert.equal(await follow.getAttribute('aria-pressed'), 'true')

  await open('edit', 1440)
  const [capped] = await boxes('.mds-page')
  near(capped.width, 1152)
  near(capped.x, (1440 - capped.width) / 2)
  await resize(767)
  let [first, last] = await boxes('.mds-col')
  assert.ok(first.bottom < last.top)
  await resize(768)
  ;[first, last] = await boxes('.mds-col')
  near(first.top, last.top)
  near(first.width, last.width)
  await page.getByLabel('First name').fill('Rae')
  await page.getByRole('button', { name: 'Save profile' }).click()
  assert.equal(await page.getByRole('status').textContent(), 'Saved Rae Ellis')

  await open('board', 1440)
  const [board] = await boxes('.mds-page')
  near(board.width, 1440)
  const [heading] = await boxes('h2')
  const lanes = await boxes()
  near(heading.x, 32)
  near(lanes[0].x, heading.x)
  near(lanes[2].right, board.right - 32)
  await open('edge', 1440)
  const [plan] = await boxes('.plan')
  near(plan.x, 0)
  near(plan.width, 1440)

  await open('wrap', 1000)
  let [a, b, email, save] = await boxes()
  near(a.width, b.width)
  near(b.width, email.width)
  near(email.bottom, save.bottom)
  await resize(600)
  ;[a, b, email, save] = await boxes()
  near(a.width, b.width)
  assert.ok(email.top > a.bottom)
  near(email.bottom, save.bottom)
  await resize(200)
  ;[a, b, email, save] = await boxes()
  assert.ok(b.top > a.bottom && email.top > b.bottom && save.top > email.bottom)
  for (const input of await boxes('input')) near(input.width, 168)
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))

  await open('sizing', 768)
  const [fixed, action, remaining] = await boxes()
  near(fixed.width, (704 + 8) * 8 / 12 - 8)
  near(remaining.width, 704 - action.width - 8)
  await page.getByLabel('Action label').fill('Search all archived projects now')
  const [field, longAction, flexible, secondAction] = await boxes()
  near(field.width, fixed.width)
  assert.ok(longAction.top > field.bottom)
  near(flexible.bottom, secondAction.bottom)
  assert.ok(flexible.width < remaining.width)

  await open('panel', 768)
  let [primary, secondary] = await boxes()
  near(primary.width, secondary.width)
  const slider = page.getByRole('slider')
  await slider.focus()
  await page.keyboard.press('Home')
  // 630px is below the container threshold while the viewport stays at md.
  for (let i = 0; i < 43; i++) await page.keyboard.press('ArrowRight')
  ;[primary, secondary] = await boxes()
  near(primary.width, (630 + 8) * 8 / 12 - 8)
  near(primary.right + 8, secondary.left)
  await resize(390)
  ;[primary, secondary] = await boxes()
  assert.ok(secondary.top > primary.bottom)
  console.log('Verified all seven layout examples, Page coverage, aliases, intrinsic wrapping and container sizing')
}
