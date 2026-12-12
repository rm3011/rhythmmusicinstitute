# Rhythm Music Institute

Next.js App Router website for Rhythm Music Institute.

## Requirements

- Node.js 20.9 or later
- npm

## Local Development

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Production Build

```bash
npm run lint
npm run build
npm run start
```

The production server listens on port 3000 by default. Set `PORT` if the hosting platform requires another port.

## Deployment Configuration

The site can build and run without YouTube credentials. To load live channel videos, define these server-side environment variables in the hosting provider:

- `YOUTUBE_API_KEY`
- `YOUTUBE_CHANNEL_ID`

For local development, put them in `.env.local`. Do not expose the API key with a `NEXT_PUBLIC_` prefix or commit its value. Without these variables the video API returns an empty list and the performances section uses its fallback state.

Deploy using the provider's standard Next.js runtime so the `/api/youtube-videos` route can execute on the server.
