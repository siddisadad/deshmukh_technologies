# Deshmukh Technologies

Company site and services API built with Node.js and Express.

## Requirements

- Node.js 20+ (the repo is developed and tested against Node 22)

## Getting started

```bash
npm install     # install dependencies
npm run dev     # start the dev server with live reload on http://localhost:3000
```

For a plain (non-watch) run:

```bash
npm start
```

## Testing

```bash
npm test        # runs the Node.js built-in test runner
```

## API

| Method | Path                  | Description                        |
| ------ | --------------------- | ---------------------------------- |
| GET    | `/api/health`         | Service health and uptime          |
| GET    | `/api/services`       | List all services                  |
| GET    | `/api/services/:id`   | Fetch a single service by id       |

The landing page is served from `public/` and loads the service catalog live
from `/api/services`.

## Project layout

```
public/            Static landing page (HTML/CSS/JS)
src/app.js         Express app factory (routes + static hosting)
src/server.js      HTTP server entrypoint
src/data/          In-memory service catalog
test/              API tests (node:test)
.cursor/           Cloud Agent environment configuration
```
