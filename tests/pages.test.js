import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'

const sitemap = readFileSync('dist/sitemap.xml', 'utf8')
for (const file of readdirSync('src/articles').filter(name => name.endsWith('.md'))) {
  test(`Page générée pour ${file}`, () => {
    const slug = file.slice(0, -3)
    const url = `https://alexandrerobin.fr/article/${slug}`
    const html = readFileSync(`dist/article/${slug}/index.html`, 'utf8')
    assert.equal(html.match(/<title>/g)?.length, 1)
    assert.doesNotMatch(html, /<title>undefined/)
    assert.match(html, /<meta property="og:title" content="[^"]+"/)
    assert.ok(html.includes(`rel="canonical" href="${url}"`))
    assert.ok(sitemap.includes(`<loc>${url}</loc>`))
    const assets = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+\.(?:js|css))"/g)]
    assert.ok(assets.length >= 2)
    for (const [, path] of assets) assert.ok(readFileSync('dist' + path).length)
  })
}

test('Public navigation and feed only expose active collections', () => {
  for (const route of ['insights', 'about']) {
    assert.ok(readFileSync('dist/' + route + '/index.html', 'utf8').includes('rel="canonical" href="https://alexandrerobin.fr/' + route + '/"'))
  }
  const feed = readFileSync('dist/feed.xml', 'utf8')
  assert.match(feed, /<guid>https:\/\/alexandrerobin.fr\/article\/HRbot<\/guid>/)
  for (const collection of ['lab', 'work']) {
    if (!existsSync('src/' + collection) || !readdirSync('src/' + collection).some(file => file.endsWith('.md'))) {
      assert.equal(existsSync('dist/' + collection), false)
      assert.ok(!sitemap.includes('/' + collection + '/'))
    }
  }
})

test('Obsidian rejects a draft before reading or copying embedded assets', async () => {
  const { runInNewContext } = await import('node:vm')
  const { createRequire } = await import('node:module')
  const require = createRequire(import.meta.url)
  class TFile {}
  const notices = []
  const obsidian = {
    TFile, Plugin: class {}, Notice: class { constructor(message) { notices.push(message) } },
    getFrontMatterInfo: () => ({ frontmatter: 'status: draft' }),
    parseYaml: () => ({ status: 'draft' })
  }
  const module = { exports: {} }
  runInNewContext(readFileSync('obsidian/site-import/main.js', 'utf8'), {
    module, require: name => name === 'obsidian' ? obsidian : require(name)
  })
  const note = Object.assign(new TFile(), { extension: 'md', path: 'Posts/private.md' })
  const plugin = new module.exports()
  plugin.app = { vault: { read: async () => 'private draft ![[private.png]]' } }
  let command
  plugin.addCommand = value => { command = value }
  plugin.onload()
  await command.editorCallback(null, { save: async () => {}, file: note })
  assert.deepEqual(notices, ['Seules les notes published sont exportées.'])
})
