# BookScope Frontend

A Next.js React application for exploring products from World of Books.

## Features

- ✅ Browse navigation headings and categories
- ✅ Product grid with pagination
- ✅ Product detail pages with reviews and ratings
- ✅ Responsive design (desktop & mobile)
- ✅ WCAG AA accessibility compliance
- ✅ Client-side browsing history
- ✅ Skeleton loading states
- ✅ Dark mode support

## Setup

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env.local` file:

```
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

For production:

```
NEXT_PUBLIC_API_URL=https://your-api-domain.com/api
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm run start
```

## Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Home page
│   │   └── globals.css      # Global styles
│   ├── components/
│   │   ├── NavigationList.tsx
│   │   ├── ProductGrid.tsx
│   │   └── Skeleton.tsx
│   └── lib/
│       └── fetcher.ts       # SWR fetcher
├── package.json
├── next.config.js
├── tsconfig.json
└── tailwind.config.js
```

## Technologies

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Data Fetching**: SWR
- **HTTP Client**: Fetch API

## Testing

```bash
npm run test
npm run test:watch
```

## Deployment

### Vercel (Recommended)

```bash
vercel deploy
```

### Other Platforms

Build and deploy the `dist` output folder.

## Contributing

Please ensure code follows the linting rules:

```bash
npm run lint
```

## License

MIT
