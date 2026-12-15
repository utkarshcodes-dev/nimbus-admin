# Nimbus Admin

**Live demo → [https://utkarshcodes-dev.github.io/nimbus-admin/](https://utkarshcodes-dev.github.io/nimbus-admin/)**

Nimbus Admin is a customised React 19 + Tailwind CSS v4 admin dashboard. It's **built on the open-source [TailAdmin React](https://github.com/TailAdmin/free-react-tailwind-admin-dashboard) template (MIT licence)** and was extended by [Utkarsh Singh](https://utkarshcodes.dev).

![Nimbus Admin orders](docs/preview.png)

## What I added and changed
| Area | Change |
| --- | --- |
| **Orders manager** (new `/orders` page) | Status tabs with counts, search across ID, customer, city and product, sortable columns, pagination, select-page and bulk "advance status", CSV export, live KPIs (revenue, AOV, waiting to ship, cancellation rate), and an order drawer with an item breakdown, a status timeline and actions. |
| **Global search** | The template's header search box was decorative. It now works: `Ctrl/⌘+K` focuses it, and results cover every sidebar page plus orders, with keyboard navigation and deep links (`/orders?id=…`). |
| **Brand** | A new teal design-token palette, the Nimbus logo set and favicon, recoloured charts, and a neutral demo user. |
| **Deployment** | Served from a sub-path (`base` + router `basename`), every asset URL made base-aware, a GitHub Pages SPA deep-link fallback (`404.html`), and a GitHub Actions deploy workflow. |
| **Translations** | Sidebar labels for the new page in English, Spanish, German and Arabic. |

## Run locally
```bash
npm ci
npm run dev
```

## Credits & licence
- The original template is © 2023 TailAdmin and released under the MIT licence; see [LICENSE.md](LICENSE.md).
- My modifications are also released under MIT.
