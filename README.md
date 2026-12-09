# @peakzi/components

Shared React 18+ and TypeScript UI components for Peakzi websites, with CSS design tokens and light/dark themes.

Browse the [Storybook](https://peakzi-storybook.s3.us-east-1.amazonaws.com/index.html) for component examples and controls. See [public exports](src/index.ts) and component TypeScript definitions for the full API.

## Installation

The package is published to GitHub Packages. Configure the scope in your consuming app's `.npmrc` and authenticate with package-read access:

```ini
@peakzi:registry=https://npm.pkg.github.com
```

```bash
npm install @peakzi/components
```

For a local checkout, use `npm install file:../peakzi-shared-components` after building this library.

## Quick start

Load Urbanist, Inter and JetBrains Mono in your app's HTML (or self-host them):

```html
<link
  href="https://fonts.googleapis.com/css2?family=Urbanist:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
  rel="stylesheet"
/>
```

Import the stylesheet once at the application root:

```tsx
import '@peakzi/components/styles'
import { Button, Card, CardBody } from '@peakzi/components'

export function Example() {
  return (
    <Card>
      <CardBody>Welcome to Peakzi.</CardBody>
      <Button href="/dashboard">View dashboard</Button>
    </Card>
  )
}
```

Set `data-theme="light"` or `data-theme="dark"` on `<html>`. Changing the attribute switches themes; native headings, paragraphs, links and code receive shared typography. Use `href` for navigation actions.

## Theming

Use CSS variables for custom styles:

```css
.panel {
  background: var(--surface-1);
  color: var(--fg-1);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  font-family: var(--font-body);
}
```

See [foundation tokens](src/styles/_foundations.scss), [dark theme overrides](src/styles/_dark.scss) and [typography classes](src/styles/_typography.scss) for the complete reference.

## Imports, charts and maps

Most components and their prop types support both root and component imports:

```tsx
import { Button } from '@peakzi/components'
import type { ButtonProps } from '@peakzi/components'
// Alternatively: import { Button } from '@peakzi/components/Button'
```

Charts and maps require **subpath imports** and optional peer dependencies. Install only what your app uses:

| Feature | Install |
|---|---|
| Charts | `npm install highcharts@^11.4.8 highcharts-react-official@^3.2.1` |
| Maps (React 19 required) | `npm install leaflet@^1.9.4 react-leaflet@^5` |
| Service-area map, in addition to map dependencies | `npm install leaflet.markercluster@^1.5.3 @react-leaflet/core@^3` |

```tsx
import { ColumnChart } from '@peakzi/components/ColumnChart'
import { GeoMap, MapMarker } from '@peakzi/components/GeoMap'
import { BusinessSiteAreasMap } from '@peakzi/components/BusinessSiteAreasMap'
```

Other chart subpaths: `TimeSeriesChart`, `PieChart`, `TreeMapChart`, `GaugeChart`, `PyramidChart` and `RadialGauge`.

Keep the shared stylesheet imported: it supplies chart theme tokens and Leaflet/map CSS. `GeoMap` fits the viewport to `points`; render markers through its children. `BusinessSiteAreasMap` supports opt-in mobile clustering with `clusterOnMobile`. Confirm Highcharts licensing before production use.

## Business website integrations

The host app owns backend requests, business URLs, API data mapping and analytics.

### Contact forms

`BusinessSiteContactForm` and `BusinessSiteContactDialog` share [form props and types](src/components/BusinessSiteContactForm/helpers/types.ts).

- Provide `onSubmit` for your backend and a business-specific `consentText` when consent is visible. Consent starts unchecked.
- Use `fields` to configure `visible` and `required` for `fullName`, `phone`, `email`, `address`, `description` and `consent`. By default, name, phone, address and consent are required; email and description are optional. Compact layouts hide email unless explicitly enabled.
- Hidden fields skip validation and submit empty strings (or `false` for consent). Optional non-empty fields still receive format checks; your backend must accept the configured fields.
- Enable local file selection with `attachments={{}}`: defaults are 5 images (10 MB each) and 1 video (50 MB). Set `allowQuote: true` inside `attachments` for one PDF (10 MB by default); counts and size limits are configurable. `initialSource` is deprecated and ignored.
- Files are local previews only: they are never uploaded or included in `onSubmit` values. Use `attachments.onFilesChange` for a consumer-owned upload adapter. `attachments.showPreviewNotice: false` hides the explanation.
- Set `attachmentMode="first-step"` to show attachments before contact details; the default is `inline`. The description uses its configured field rules on the first step.
- Use `appearance={{ inheritTheme: true }}` to inherit the host's semantic font, surface, foreground, border, status and radius tokens. This takes precedence over explicit appearance fonts, colors and radius.
- Set `actionPlacement="footer"` in a height-constrained host to keep Next/Submit visible while content scrolls. The default is `inline`.

### CTAs, icons and footer links

- `BusinessSiteCta` accepts host-owned copy and action destinations. Layouts are `service-desk` (default), `direct-line` and `invitation`; see [CTA props](src/components/BusinessSiteCta/BusinessSiteCta.tsx).
- Use `Icon` with a registered `name`, optional `color` and `size`. Icons default to black and are decorative; label their containing link/button or supply an accessible title. See the [registry](src/components/Icon/registry.ts) and [artwork provenance](assets/icon-artwork/README.md).
- `BusinessSiteFooter.socialLinks` accepts `{ id, label, href, iconName }` entries. It shows valid HTTP(S) profiles in new tabs with accessible labels. See [footer types](src/components/BusinessSiteFooter/helpers/types.ts).

## Development

Use Node.js 24, matching CI.

```bash
npm ci
npm run dev
```

Storybook runs at [localhost:6006](http://localhost:6006) with interactive controls, theme switching and accessibility checks.

| Command | Purpose |
|---|---|
| `npm test` | Run tests |
| `npm run test:watch` | Watch tests |
| `npm run test:coverage` | Check test coverage |
| `npm run typecheck` | Check TypeScript |
| `npm run lint` | Lint with zero warnings |
| `npm run build` | Build the library into `dist/` |
| `npm run build-storybook` | Build Storybook |

## Releases

Releases are automated. For changes to shipped files, bump the version in your PR and check it against `origin/main`:

```bash
npm version patch --no-git-tag-version
npm run check:version
```

Choose `minor` or `major` instead of `patch` when appropriate. [CI](.github/workflows/ci.yml) runs typecheck, lint, coverage, package and Storybook builds, and enforces version bumps for shipped changes.

After a merge to `main`, the [release workflow](.github/workflows/release.yml) verifies, publishes to GitHub Packages, creates the version tag/GitHub Release and deploys Storybook. Do not run `npm publish` or push `v*` tags manually. `dist/` is generated and gitignored.
