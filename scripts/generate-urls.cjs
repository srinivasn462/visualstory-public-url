#!/usr/bin/env node
/** Build urls.json and urls.md from data/public-search-paths.json */
const fs = require('fs');
const path = require('path');

const ORIGIN = 'https://myvisualstory.com';
const root = path.resolve(__dirname, '..');
const paths = JSON.parse(fs.readFileSync(path.join(root, 'data/public-search-paths.json'), 'utf8'));

const CATEGORY_RULES = [
  [/^\//, (p) => {
    if (p === '/') return 'Product';
    if (p.startsWith('/free-') && p.endsWith('-tools')) return 'Free tool hubs';
    if (/^\/(india|malaysia|singapore|usa|uk|canada|australia|uae|germany|japan|switzerland|saudi-arabia)$/.test(p)) return 'Geo landing pages';
    if (/dxf|ifc|kml|takeoff|construction|earthwork|stormwater|manning|sight-|rational-method|plot-far|gpx-to-dxf|cut-and-fill|time-of-concentration|stopping-sight/.test(p)) return 'Construction & CAD';
    if (/xrechnung|camt|mt940|bai2|epc-qr|swiss-qr|edi-|edifact|pain001/.test(p)) return 'E-invoicing & banking';
    if (/ai-|chatgpt-|llm-/.test(p)) return 'AI tools';
    if (/pdf|pptx|redact|booklet|preflight|accessibility/.test(p)) return 'PDF & presentation tools';
    if (/image|heic|webp|jpg|png|svg|crop-|rotate-image|exif|4k-|resize-|favicon|qr-code/.test(p)) return 'Image & branding tools';
    if (/json|csv|xml|soap|base64|url-encoder|uuid|password|text-|slug|sha256|word-counter/.test(p)) return 'Developer tools';
    if (/loan|mortgage|compound|savings|retirement|inflation|emi|gst|sip|fd|income-tax|vat|discount|tip-|profit|break-even|roi|cagr|budget|hourly|safe-note|startup|tam-|dcf|npv|rental|house-flip|landed-cost|employee-cost|ltv-cac|solar|heat-loss|electricity/.test(p)) return 'Calculators';
    if (/pricing|signup|about|contact|privacy|terms|security|festival|christmas|card-for|marketing|civil-plans/.test(p)) return 'Product pages';
    return 'Free tools';
  }],
];

function categoryFor(p) {
  for (const [re, fn] of CATEGORY_RULES) {
    if (re.test(p)) return fn(p);
  }
  return 'Other';
}

function labelFromPath(p) {
  if (p === '/') return 'Home';
  const slug = p.replace(/^\//, '').replace(/-online(-free)?$/, '').replace(/-/g, ' ');
  return slug.replace(/\b\w/g, (c) => c.toUpperCase());
}

const entries = paths.map((p) => ({
  path: p,
  url: p === '/' ? `${ORIGIN}/` : `${ORIGIN}${p}`,
  label: labelFromPath(p),
  category: categoryFor(p),
}));

const catalog = {
  origin: ORIGIN,
  repository: 'https://github.com/srinivasn462/visualstory-public-url',
  updated: new Date().toISOString().slice(0, 10),
  count: entries.length,
  featured: {
    dxfToPdf: `${ORIGIN}/dxf-to-pdf-converter-online`,
    ifcViewer: `${ORIGIN}/ifc-viewer-online`,
    xrechnungViewer: `${ORIGIN}/xrechnung-zugferd-viewer-online`,
    dxfViewer: `${ORIGIN}/free-dxf-viewer-online`,
    freeToolsHub: `${ORIGIN}/free-online-tools`,
    constructionHub: `${ORIGIN}/free-construction-cad-tools`,
    einvoiceHub: `${ORIGIN}/free-e-invoice-banking-tools`,
  },
  urls: entries,
};

fs.writeFileSync(path.join(root, 'urls.json'), `${JSON.stringify(catalog, null, 2)}\n`);

const byCat = entries.reduce((acc, e) => {
  (acc[e.category] ||= []).push(e);
  return acc;
}, {});

let md = `# Visual Story public URLs\n\n`;
md += `Canonical site: **${ORIGIN}**\n\n`;
md += `Machine-readable catalog: [\`urls.json\`](./urls.json) (${entries.length} paths, updated ${catalog.updated}).\n\n`;
md += `## Featured browser tools (use with \`samples/\`)\n\n`;
md += `| Tool | URL |\n|------|-----|\n`;
md += `| DXF → PDF | ${catalog.featured.dxfToPdf} |\n`;
md += `| DXF viewer | ${catalog.featured.dxfViewer} |\n`;
md += `| IFC viewer | ${catalog.featured.ifcViewer} |\n`;
md += `| XRechnung / ZUGFeRD viewer | ${catalog.featured.xrechnungViewer} |\n`;
md += `| Construction & CAD hub | ${catalog.featured.constructionHub} |\n`;
md += `| E-invoice & banking hub | ${catalog.featured.einvoiceHub} |\n`;
md += `| All free tools | ${catalog.featured.freeToolsHub} |\n\n`;

for (const cat of Object.keys(byCat).sort()) {
  md += `## ${cat}\n\n`;
  for (const e of byCat[cat]) {
    md += `- [${e.label}](${e.url}) \`${e.path}\`\n`;
  }
  md += '\n';
}

fs.writeFileSync(path.join(root, 'urls.md'), md);
console.log(`Wrote urls.json and urls.md (${entries.length} URLs).`);