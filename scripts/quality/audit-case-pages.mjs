#!/usr/bin/env node
// Run in the repository: node scripts/quality/audit-case-pages.mjs [--base URL] [--canonical URL] [--concurrency 1..3]
// stdout is one JSON value. 0 = passed, 1 = discrepancies or network errors, 2 = invalid options/setup.
// No page scripts run. No forms are submitted and no external source websites are contacted.
import { createRequire } from 'node:module'
import { parseArgs } from 'node:util'
import { setTimeout as delay } from 'node:timers/promises'
import { JSDOM } from 'jsdom'

const loadProject = createRequire(import.meta.url)
const PROD = 'https://studyinchinaatlas.com'
const output = object => process.stdout.write(JSON.stringify(object) + '\n')
function safeOrigin(value) {
  const u = new URL(value)
  const local = u.protocol === 'http:' && ['127.0.0.1','localhost'].includes(u.hostname)
  const atlas = u.protocol === 'https:' && !u.port && (u.origin === PROD || /^studyinchina(?:-[a-z0-9-]+)?\.vercel\.app$/.test(u.hostname))
  if (!(local || atlas) || u.username || u.password || u.search || u.hash || u.pathname !== '/') throw Error('Unsupported site origin')
  return u.origin
}
const normal = value => String(value ?? '').normalize('NFC').replace(/\s+/gu,' ').trim()
const nodes = (root,selector) => [...(root?.querySelectorAll(selector) || [])]
const sameSet = (actual, expected) => actual.length === expected.length && new Set(actual).size === actual.length && expected.every(x=>actual.includes(x))
function flattenJsonLd(obj) {
  if (Array.isArray(obj)) return obj.flatMap(flattenJsonLd)
  if (!obj || typeof obj !== 'object') return []
  return obj['@graph'] ? [obj,...flattenJsonLd(obj['@graph'])] : [obj]
}
function checkRobots(text, paths, canonical, check) {
  const groups = []
  let group, hasSitemap = false
  for (const line of text.split(/\r?\n/)) {
    const match = line.split('#')[0].trim().match(/^([a-z-]+)\s*:\s*(.*)$/i)
    if (!match) continue
    const key = match[1].toLowerCase(), value = match[2].trim()
    if (key === 'sitemap' && value === canonical+'/sitemap.xml') hasSitemap = true
    if (key === 'user-agent') {
      if (!group || group.rules.length) { group={agents:[],rules:[]}; groups.push(group) }
      group.agents.push(value.toLowerCase())
    } else if (group && ['allow','disallow'].includes(key) && value) {
      const pattern = value.replace(/\$$/,'').split('*').map(x=>x.replace(/[\\^$.|?+()[\]{}]/g,'\\$&')).join('.*')
      group.rules.push({allow:key==='allow', len:value.replace(/[*$]/g,'').length, re:new RegExp('^'+pattern+(value.endsWith('$')?'$':''))})
    }
  }
  check(hasSitemap,'sitemap-reference')
  for (const bot of ['*','Googlebot','Bingbot','Yandex','OAI-SearchBot','ChatGPT-User','GPTBot','PerplexityBot','Claude-SearchBot','ClaudeBot','Applebot-Extended']) {
    const matching = groups.filter(g=>g.agents.includes(bot.toLowerCase()))
    const rules = matching.flatMap(g=>g.rules).sort((a,b)=>b.len-a.len || Number(b.allow)-Number(a.allow))
    check(matching.length>0 && paths.every(path=>rules.find(r=>r.re.test(path))?.allow!==false),'access:'+bot)
  }
}
async function main() {
  const {values} = parseArgs({options:{base:{type:'string'}, canonical:{type:'string'},concurrency:{type:'string'}}})
  const base = safeOrigin(values.base || PROD)
  const canonical = safeOrigin(values.canonical || PROD)
  const limit = Number(values.concurrency ?? 3)
  if (!Number.isInteger(limit) || limit<1 || limit>3) throw Error('Concurrency must be 1, 2 or 3')
  process.env.NEXT_PUBLIC_SITE_URL = canonical
  loadProject('tsx/cjs')
  const {caseCopy} = loadProject('../../src/i18n/application-cases.ts')
  const {currentCases,caseMatchHref,caseSitemapPaths,caseDigest} = loadProject('../../src/lib/cases/discovery.ts')
  const {getTodayDate} = loadProject('../../src/lib/data/freshness.ts')
  const date = getTodayDate(), items = currentCases(date), languages=['en','zh','ru']
  const absolute = path => new URL(path,canonical).href
  const paths = caseSitemapPaths(date)
  const pages = languages.flatMap(lang=>paths.map(({path,lastModified})=>({
    lang, path:'/'+lang+'/'+path, item:items.find(i=>path==='cases/'+i.slug), lastModified
  })))
  const errors=[]
  const expectedCount = (items.length + 1) * languages.length
  if (!items.length || pages.length !== expectedCount || new Set(pages.map(p=>p.path)).size !== expectedCount) {
    errors.push('missing-or-duplicate-case-pages')
  }
  const alternates = path => languages.map(lang=>[lang,absolute('/'+lang+path.slice(3))])
  function checkPage(html, job, check) {
    const {path,lang,item}=job, copy=caseCopy[lang], url=absolute(path)
    // Next may stream metadata into the body. Inspect actual elements, never RSC script payloads.
    const dom = new JSDOM(html,{url})
    try {
      const doc=dom.window.document, root=doc.querySelector('main#main-content') || doc.querySelector('main')
      const title=item ? item.title[lang] : copy.heading
      const description=item ? item.answer[lang] : copy.subtitle
      const h1=nodes(root,'h1')
      check(doc.documentElement.lang===lang,'html-language')
      check(h1.length===1 && normal(h1[0].textContent)===normal(title),'h1')
      check(nodes(doc,'title').some(n=>normal(n.textContent).startsWith(normal(item?item.searchTitle[lang]:copy.meta))&&normal(n.textContent).length<70),'title')
      check(nodes(doc,'meta[name="description"]').some(n=>normal(n.content)===normal(item?item.searchDescription[lang]:description)&&n.content.length>=25&&n.content.length<=160),'description')
      check(!nodes(doc,'meta[name="robots"],meta[name="googlebot"]').some(n=>/\b(?:none|noindex|nofollow)\b/i.test(n.content)),'meta-robots')
      const canonicalNodes=nodes(doc,'link[rel="canonical"]')
      check(canonicalNodes.length===1 && canonicalNodes[0].getAttribute('href')===url,'canonical')
      const links=nodes(doc,'link[rel="alternate"][hreflang]')
      const translations=alternates(path)
      check(links.length===4 && [...translations,['x-default',translations[0][1]]].every(([lang,href])=>
        links.some(n=>n.getAttribute('hreflang')===lang && n.getAttribute('href')===href)),'hreflang')
      const structured=nodes(doc,'script[type="application/ld+json"]').flatMap(n=>{
        try { return flattenJsonLd(JSON.parse(n.textContent)) } catch { check(false,'invalid-json-ld'); return [] }
      })
      const entries=structured.filter(v=>v['@type']===(item?'Article':'CollectionPage'))
      const entity=entries[0]
      check(entries.length===1 && entity['@context']==='https://schema.org' && entity.url===url &&
        entity.inLanguage===lang && normal(entity.description)===normal(description),'json-ld-main')
      check(structured.some(v=>v['@type']==='BreadcrumbList' && v.itemListElement?.at(-1)?.item===url),'json-ld-breadcrumbs')
      // Ignore non-visible JSON, CSS, hydration scripts, and templates when checking the body.
      for(const n of nodes(root,'script,style,template,noscript,[hidden]')) n.remove()
      if (!item) {
        const list=entity?.mainEntity?.itemListElement ?? []
        check(entity?.name===title && entity.mainEntity?.['@type']==='ItemList' && entity.mainEntity.numberOfItems===items.length &&
          list.length===items.length && items.every((i,k)=>list[k]?.url===url+'/'+i.slug && list[k].name===i.title[lang] && list[k].position===k+1),'json-ld-list')
        const cards=nodes(root,'a[data-topic]')
        check(cards.length===items.length && items.every(i=>cards.some(a=>a.href===url+'/'+i.slug && normal(a.querySelector('h2')?.textContent)===normal(i.title[lang]) &&
          normal(a.textContent).includes(normal(i.profile[lang])))),'case-cards')
        check(normal(root?.textContent).includes(normal(copy.subtitle)),'body')
        return
      }
      const article=root?.querySelector('article[data-case-slug]')
      const body=normal(article?.textContent)
      check(article?.dataset.caseSlug===item.slug && article.dataset.topic===item.topic,'article')
      check([description,copy.sample,item.profile[lang],item.caution[lang],...item.nextSteps.map(s=>s[lang])].every(t=>body.includes(normal(t))),'body')
      check(article?.querySelector('time')?.getAttribute('datetime')===item.reviewed,'review-date')
      const facts=nodes(article,'dl dd').filter(dd=>dd.querySelector('a[data-growth-event="source_open"]'))
      check(facts.length===item.facts.length && item.facts.every((f,i)=>normal(facts[i]?.textContent).includes(normal(f.value[lang])) &&
        normal(facts[i]?.textContent).includes(normal(f.detail[lang])) && facts[i]?.querySelector('a[data-growth-event="source_open"]')?.getAttribute('href')===item.sources[f.source].url),'fact-attribution')
      const sources=nodes(article,'ol a[data-growth-event="source_open"]')
      check(sources.length===item.sources.length && item.sources.every(s=>/^https:\/\//.test(s.url) &&
        sources.some(a=>a.getAttribute('href')===s.url && normal(a.textContent).includes(normal(s.title[lang])))),'source-links')
      check(entity?.headline===title && entity.mainEntityOfPage===url && entity.dateModified===item.reviewed,'json-ld-article')
      const citations=entity?.citation || []
      check(citations.length===item.sources.length && item.sources.every(s=>citations.some(c=>c.url===s.url && c.name===s.title[lang])),'json-ld-citations')
      const match=nodes(article,'a[data-growth-event="case_match_click"]')
      const expected=absolute(caseMatchHref(item,lang))
      check(match.length===(item.budget ? 2 : 1) && match.every(link=>link.href===expected) && new URL(expected).searchParams.get('case')===item.slug &&
        new URL(expected).hash==='#match-filters','ai-match')
    } finally {dom.window.close()}
  }
  function checkDiscovery(text,path,check) {
    if (path==='/robots.txt') return checkRobots(text,pages.map(p=>p.path),canonical,check)
    if (path==='/sitemap.xml') {
      // Only parse the case entries of this potentially very large XML index.
      const records = text.match(/<url(?:\s[^>]*)?>[\s\S]*?<\/url>/gi) || []
      const rows = records.filter(row=>/<loc>[^<]+\/(?:en|zh|ru)\/cases(?:\/[^<]*)?<\/loc>/i.test(row))
      const xml = '<urlset xmlns:xhtml="http://www.w3.org/1999/xhtml">'+rows.join('')+'</urlset>'
      const dom = new JSDOM(xml,{contentType:'application/xml'})
      try {
        const entries=nodes(dom.window.document,'url')
        check(/<urlset\b/.test(text) && /<\/urlset>\s*$/.test(text),'xml')
        check(sameSet(entries.map(n=>n.querySelector('loc')?.textContent),pages.map(p=>absolute(p.path))),'case-url-set')
        for (const p of pages) {
          const entry=entries.find(n=>n.querySelector('loc')?.textContent===absolute(p.path))
          if (!entry) {check(false,'missing:'+p.path);continue}
          check(entry.querySelector('lastmod')?.textContent?.slice(0,10)===p.lastModified,'lastmod:'+p.path)
          const links=nodes(entry,'[hreflang]')
          check(alternates(p.path).every(([l,url])=>links.some(n=>n.getAttribute('hreflang')===l && n.getAttribute('href')===url)),'languages:'+p.path)
        }
      } finally {dom.window.close()}
    } else {
      const full=path==='/llms-full.txt'
      const body=normal(text)
      check(caseDigest(date,full).filter(Boolean).every(line=>body.includes(normal(line))),'case-digest')
      for (const p of pages) if (!p.item || p.lang==='en') check(text.includes('('+absolute(p.path)+')'),'missing:'+p.path)
      if (full) check(items.every(i=>i.sources.every(s=>text.includes('('+s.url+')'))),'source-links')
    }
  }
  const jobs = [...pages,...['/sitemap.xml','/robots.txt','/llms.txt','/llms-full.txt'].map(path=>({path}))]
  const results = Array(jobs.length)
  let index=0
  async function visit(job) {
    const path=job.path, fail=new Set()
    const check=(ok,reason)=>{if(!ok)fail.add(reason)}
    let status=0
    for(let attempt=0;attempt<2;attempt++) {
      let text, response
      try {
        response=await fetch(base+path,{method:'GET',redirect:'manual',signal:AbortSignal.timeout(20000),
          headers:{'user-agent':'StudyInChinaAtlas-ReleaseQA/1.0','accept':job.lang?'text/html':'*/*'}})
        status=response.status
        if(attempt===0 && [502,503,504].includes(status) && !response.headers.has('retry-after')) {
          await response.body?.cancel()
          await delay(900)
          continue
        }
        if(status!==200){await response.body?.cancel();check(false,'http-'+status);break}
        text=await response.text()
      } catch(e) {
        if (!attempt) {await delay(900);continue}
        fail.add('network:'+(e.cause?.code || e.name))
        break
      }
      try {
        const type=response.headers.get('content-type') || ''
        check((job.lang?/text\/html/i:path==='/sitemap.xml'?/xml/i:path==='/robots.txt'?/text\/plain/i:/text\/(?:markdown|plain)/i).test(type),'content-type')
        if (job.lang) {
          check(!/\b(?:noindex|none|nofollow)\b/i.test(response.headers.get('x-robots-tag')||''),'x-robots-tag')
          checkPage(text,job,check)
        } else checkDiscovery(text,path,check)
      } catch(e) {fail.add('parse:'+e.name+':'+e.message.slice(0,95))}
      break
    }
    return {path,status,fail:[...fail]}
  }
  await Promise.all(Array.from({length:limit},async()=>{
    while(index<jobs.length){
      const i=index++
      results[i]=await visit(jobs[i])
      await delay(120)
    }
  }))
  const failed=results.filter(x=>x.fail.length)
  const ok=!failed.length && !errors.length
  const counts=group=>({passed:group.filter(x=>!x.fail.length).length,total:group.length})
  const html=results.slice(0,pages.length)
  const checkCount=key=>html.filter((r,i)=>pages[i].item && r.status===200 && !r.fail.some(x=>key.includes(x)||x.startsWith('parse:')||x.startsWith('network:'))).length
  output({ok,checkedAt:new Date().toISOString(),date,base,canonical,concurrency:limit,
    pages:counts(html),byLanguage:Object.fromEntries(languages.map(lang=>[lang,counts(html.filter((r,i)=>pages[i].lang===lang))])),
    statuses:results.reduce((m,r)=>{m[r.status]=(m[r.status]||0)+1;return m},{}),
    articles:{expected:pages.filter(p=>p.item).length,sources:checkCount(['fact-attribution','source-links','json-ld-citations']),matchLinks:checkCount(['ai-match'])},
    discovery:Object.fromEntries(results.slice(pages.length).map(r=>[r.path,r.fail.length?'failed':'passed'])),
    errors,failed})
  if(!ok)process.exitCode=1
}
main().catch(error=>{output({ok:false,setup:error.message.slice(0,300)});process.exitCode=2})
