# Blogs Feed

blog feed aggregator fe.

## Features

## Development

```bash
# Install dependencies
npm install

# Run dev server (automatically aggregates data first)
npm run dev

# Build for production
npm run build

# Manually run aggregator
npm run aggregate
```

## How it works

1. The `aggregator/` module scans all scraper directories
2. Parses dates using Day.js (flexible date parsing)
3. Generates `public/data.json` with all blog entries
4. React frontend fetches and displays the data

## Architecture

```
aggregator/          # Data aggregation module (runs at dev/build time)
  ├── index.ts       # Main aggregation logic
  ├── date-parser.ts # Date parsing with Day.js
  └── types.ts       # Shared types

src/
  ├── components/
  │   ├── FeedTabs.tsx   # Tab switcher and feed container
  │   └── BlogItem.tsx   # Individual blog entry
  └── types/
      └── blog.ts        # Frontend types

public/
  └── data.json      # Generated (gitignored)
```
