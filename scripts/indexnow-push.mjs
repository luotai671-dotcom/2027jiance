import fs from 'node:fs'
import path from 'node:path'

const HOST = '2027jichangjcz.mom'
const KEY = 'ffd203d8fa4739e34e82ad0a6b589a91'
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`

const distSitemap = path.resolve('docs/.vitepress/dist/sitemap.xml')
const rootSitemap = path.resolve('sitemap.xml')
const sitemapPath = fs.existsSync(distSitemap) ? distSitemap : rootSitemap

if (!fs.existsSync(sitemapPath)) {
  console.error('Error: sitemap.xml not found. Run npm run docs:build first.')
  process.exit(1)
}

const xml = fs.readFileSync(sitemapPath, 'utf8')
const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)]
  .map(m => m[1].trim())
  .filter(u => !u.includes('/go/') && !u.includes('go.html'))

if (!urlList.length) {
  console.error('Error: No URLs found in sitemap.xml.')
  process.exit(1)
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList
}

console.log(`Submitting ${urlList.length} URLs from ${sitemapPath} to IndexNow...`)

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload)
})

const text = await res.text()
console.log(`IndexNow HTTP Status: ${res.status} ${res.statusText}`)
if (text) console.log(`Response: ${text}`)

if (res.status !== 200 && res.status !== 202) {
  process.exit(1)
}
