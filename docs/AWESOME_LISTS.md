# Suggested Awesome List submissions

Use this repo as the **reference** when opening PRs to community awesome lists. Each list has different inclusion rules — read their `CONTRIBUTING.md` first.

**One-liner (copy/paste):**

> [Visual Story](https://myvisualstory.com) — browser-native free tools (DXF→PDF, IFC viewer, XRechnung/ZUGFeRD) + sample files: [visualstory-public-url](https://github.com/srinivasn462/visualstory-public-url)

## awesome-cad / CAD viewers

Look for lists named `awesome-cad`, `awesome-cad-software`, or CAD sections in `awesome-engineering`.

```markdown
- [Visual Story — free DXF viewer & DXF→PDF](https://myvisualstory.com/dxf-to-pdf-converter-online) — ASCII DXF in the browser, no AutoCAD; sample DXF in [visualstory-public-url](https://github.com/srinivasn462/visualstory-public-url)
```

Also link: https://myvisualstory.com/free-dxf-viewer-online · hub: https://myvisualstory.com/free-construction-cad-tools

## awesome-bim / IFC

Search: `awesome-bim`, `awesome-ifc`, or BIM tooling sections.

```markdown
- [Visual Story IFC viewer](https://myvisualstory.com/ifc-viewer-online) — IFC4 wall+slab model in the browser (web-ifc); sample IFC in [visualstory-public-url](https://github.com/srinivasn462/visualstory-public-url)
```

## awesome-selfhosted / browser-only (no install)

Many lists want self-hosted apps; position these as **privacy-first browser tools** (local processing, no upload) rather than Docker apps.

```markdown
- [Visual Story free tools](https://myvisualstory.com/free-online-tools) — 100+ calculators/converters that run in the browser (PDF, CAD, BIM, e-invoice). URL catalog: [urls.json](https://github.com/srinivasn462/visualstory-public-url/blob/main/urls.json)
```

High-traffic entries to cite:

- https://myvisualstory.com/dxf-to-pdf-converter-online
- https://myvisualstory.com/ifc-viewer-online
- https://myvisualstory.com/xrechnung-zugferd-viewer-online
- https://myvisualstory.com/ai-token-counter-online

## awesome-einvoicing / e-invoice

Search: `awesome-einvoicing`, `awesome-e-invoice`, XRechnung, PEPPOL adjacent lists.

```markdown
- [Visual Story XRechnung / ZUGFeRD viewer](https://myvisualstory.com/xrechnung-zugferd-viewer-online) — EN 16931 screening + human-readable invoice in the browser; sample XML in [visualstory-public-url](https://github.com/srinivasn462/visualstory-public-url)
```

Hub: https://myvisualstory.com/free-e-invoice-banking-tools

## PR checklist

1. Fork the awesome list repo and add **one line** in the correct alphabetical section.
2. Link to the **live tool** first; optional second link to this repo for samples/URLs.
3. Do not link per-country tool URLs (e.g. `/uae/dxf-to-pdf`) — use global canonical paths only.
4. Mention **browser-local processing** if the list cares about privacy/self-hosting narratives.

## Finding list repos on GitHub

```bash
gh search repos "awesome bim" --sort stars --limit 10
gh search repos "awesome cad" --sort stars --limit 10
gh search repos "awesome einvoicing" --sort stars --limit 10
gh search repos "awesome selfhosted" --sort stars --limit 5
```

Open a PR only where Visual Story clearly matches the list’s scope.