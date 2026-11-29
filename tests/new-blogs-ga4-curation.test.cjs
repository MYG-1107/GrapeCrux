const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const sitemap = read('sitemap.xml');
const hub = read('blogs/index.html');
const slugs = [
  'agentic-ai-in-production-governance-evaluations-and-human-oversight',
  'small-language-models-vs-large-models-cost-latency-and-privacy',
  'graphrag-knowledge-graphs-enterprise-ai-retrieval',
  'ai-ready-data-quality-lineage-and-governance-checklist',
  'data-contracts-schema-evolution-and-reliable-data-products',
  'cloud-finops-for-ai-workloads-cost-observability-and-capacity',
  'confidential-computing-protecting-data-during-processing',
  'securing-ai-agents-prompt-injection-tool-permissions-and-secrets',
  'ransomware-resilience-immutable-backups-identity-and-recovery-drills',
  'real-time-streaming-data-architecture-event-time-late-events-and-quality'
];
assert.equal((hub.match(/class="article-card(?:\s|")/g) || []).length, 8, 'Blog hub should show only eight curated article cards');
for (const slug of slugs) {
  const url = 'https://grapecrux.com/blogs/' + slug + '/';
  const page = read('blogs/' + slug + '/index.html');
  assert.ok(!hub.includes('/blogs/' + slug + '/'), slug + ' should remain unfeatured on the blog hub');
  assert.ok(sitemap.includes('<loc>' + url + '</loc>'), slug + ' must remain in sitemap for discovery');
  assert.ok(page.includes('rel="canonical"') && page.includes(url), slug + ' must have the correct canonical');
  assert.ok(page.includes('name="description"') && page.includes('name="keywords"'), slug + ' must have SEO metadata');
  assert.ok(page.includes('application/ld+json') && page.includes('"@type":"BlogPosting"'), slug + ' must have BlogPosting schema');
  assert.ok(page.includes("gtag('config','G-QXMRMGJEP2'"), slug + ' must include the existing GA4 measurement ID');
  assert.ok(page.includes('googletagmanager.com/gtag/js?id=G-QXMRMGJEP2'), slug + ' must load the Google tag');
  assert.ok(page.includes('id="site-header"') && page.includes('id="site-footer"'), slug + ' must include shared header/footer mount points');
  assert.ok(page.includes('src="../../assets/js/main.js"'), slug + ' must load the shared header/footer behaviour');
  assert.ok(!/name=["']robots["'][^>]+noindex/i.test(page), slug + ' must remain indexable');
}

const promptSlugs = ["context-engineering-llms-context-windows-memory-retrieval","llm-prompt-caching-reduce-token-cost-latency","promptops-version-test-deploy-production-prompts","llm-as-a-judge-ai-evaluation-human-calibration","multimodal-prompt-engineering-images-audio-video","automatic-prompt-optimization-dspy-evaluation-driven-tuning","llm-tool-calling-function-calling-reliable-ai-integrations","prompt-chaining-multi-step-llm-workflows-validation","how-to-prompt-reasoning-models-clear-goals-constraints","text-to-sql-llm-prompting-schema-validation-security"];
assert.ok(hub.includes('href="/blogs/archive/?category=Prompt%20Engineering"'), 'Blog hub should link to the Prompt Engineering archive filter');
for (const slug of promptSlugs) {
  const url = 'https://grapecrux.com/blogs/' + slug + '/';
  const page = read('blogs/' + slug + '/index.html');
  assert.ok(!hub.includes('/blogs/' + slug + '/'), slug + ' should remain unfeatured on the curated hub');
  assert.ok(sitemap.includes('<loc>' + url + '</loc>'), slug + ' must be listed in sitemap');
  assert.ok(page.includes('rel="canonical" href="' + url + '"'), slug + ' canonical URL mismatch');
  assert.ok(page.includes('name="description"') && page.includes('name="keywords"'), slug + ' SEO meta tags missing');
  assert.ok(page.includes('name="robots" content="index,follow'), slug + ' must remain indexable');
  assert.ok(page.includes('property="og:image:width" content="1200"') && page.includes('property="og:image:height" content="630"'), slug + ' Open Graph image dimensions missing');
  assert.ok(page.includes('application/ld+json') && page.includes('"@type":"BlogPosting"'), slug + ' BlogPosting schema missing');
  assert.ok(page.includes("gtag('config','G-QXMRMGJEP2'"), slug + ' GA4 config missing');
  assert.ok(page.includes('googletagmanager.com/gtag/js?id=G-QXMRMGJEP2'), slug + ' GA4 loader missing');
  assert.ok(page.includes('id="site-header"') && page.includes('id="site-footer"'), slug + ' shared header/footer mounts missing');
  assert.ok(page.includes('src="../../assets/js/main.js"') && page.includes('src="../../assets/js/config.js"'), slug + ' shared scripts missing');
  assert.ok((page.match(/<h2>/g) || []).length >= 7, slug + ' must contain structured sections');
  assert.ok((page.match(/<p>/g) || []).length >= 8, slug + ' must contain substantial explanatory content');
  assert.ok(page.includes('Further reading') && page.includes('Start with a project assessment'), slug + ' must include sources and a project path');
}
assert.equal((read('blogs/archive/index.html').match(/class="article-card blog-archive-item"/g) || []).length, 138, 'Expanded archive should contain 138 cards');

console.log('New blog QA passed: 20 standalone articles across the existing and new batches, curated hub remains at 8 cards, sitemap + SEO/schema + GA4 + shared header/footer verified.');
