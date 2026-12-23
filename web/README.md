# Mangata & Gallo

Responsive jewelry portfolio concept using the Next.js App Router, React, TypeScript and Tailwind CSS. Includes a filterable collection, native product dialog and local favorites. No payments, accounts or backend. Product names, prices and brand story are illustrative. The wordmark comes from the original project. The jewelry photography is AI-generated.

## Windows PowerShell
Open this folder in VS Code. With Node.js 24 LTS installed, run:

    npm.cmd ci
    npm.cmd run dev

Open the local address printed in the terminal. Stop the server with Ctrl+C.

## Editing the site
- app/page.tsx — products, navigation, favorites and dialog
- app/layout.tsx — page title and metadata
- app/globals.css — layout, colors, typography and responsive rules
- public/mg — original logo and the four photo quadrants in one image

## Production check
    npm.cmd run build
    npm.cmd start
