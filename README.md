# visualstory-public-url

Public catalog of [**Visual Story**](https://myvisualstory.com) URLs, plus **sample DXF / IFC / XRechnung** files for testing our free browser tools.

No server is required — open a tool link, drop a sample file, and processing runs **locally in your browser**.

## Featured free tools

| Tool | URL | Sample file |
|------|-----|-------------|
| **DXF → PDF** | https://myvisualstory.com/dxf-to-pdf-converter-online | [`samples/dxf/sample-2bhk-floor-plan.dxf`](samples/dxf/sample-2bhk-floor-plan.dxf) |
| **DXF viewer** | https://myvisualstory.com/free-dxf-viewer-online | same DXF |
| **IFC viewer** | https://myvisualstory.com/ifc-viewer-online | [`samples/ifc/sample-wall-and-slab.ifc`](samples/ifc/sample-wall-and-slab.ifc) |
| **XRechnung / ZUGFeRD** | https://myvisualstory.com/xrechnung-zugferd-viewer-online | [`samples/xrechnung/sample-xrechnung-3.0.xml`](samples/xrechnung/sample-xrechnung-3.0.xml) |

**Hubs:** [Construction & CAD](https://myvisualstory.com/free-construction-cad-tools) · [E-invoice & banking](https://myvisualstory.com/free-e-invoice-banking-tools) · [All free tools](https://myvisualstory.com/free-online-tools)

## Full URL catalog

- [`urls.json`](urls.json) — every public path with categories (for integrations, sitemaps, docs).
- [`urls.md`](urls.md) — human-readable listing.

Regenerate after updating paths:

```bash
node scripts/generate-urls.cjs
```

Path source of truth: [`data/public-search-paths.json`](data/public-search-paths.json) (keep in sync with [Visual Story `publicSearchPaths.json`](https://github.com/srinivasn462/VisualStory/blob/main/src/config/publicSearchPaths.json) in the main product repo).

## Product site

Visual Story Studio — AI presentations, brochures, civil plans, and 100+ free browser tools:

- **Home:** https://myvisualstory.com/
- **Pricing:** https://myvisualstory.com/pricing
- **Civil plans:** https://myvisualstory.com/civil-plans
- **Marketing collateral:** https://myvisualstory.com/marketing-collateral

## Sample data disclaimer

Samples use **fictitious** company names, addresses, tax IDs, and bank details for testing only.

## Awesome lists

See [`docs/AWESOME_LISTS.md`](docs/AWESOME_LISTS.md) for suggested one-liners and PR text for awesome-cad, awesome-bim, awesome-selfhosted, and awesome-einvoicing lists.

## License

Sample files and this catalog are [MIT](LICENSE). Visual Story product, branding, and hosted app remain © Visual Story — this repo only links to public URLs.