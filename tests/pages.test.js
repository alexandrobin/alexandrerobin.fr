import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'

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
