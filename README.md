# FreeOps Tool Website

FreeOps is an open-source community building practical tools for everyone. This website showcases our projects and contributors, with automated data sync from GitHub.

## Quick start

1. Install dependencies

   ```sh
   npm install

   ```sh
2. Development

   ```sh
   npm run dev

   ```sh
3. Build

   ```sh
   npm run build
   ```

## Configuration

- Set your GitHub org via env:
  - Local: add to `.env.local` (see below) or `export ORG=your-org && export GITHUB_TOKEN=ghp_xxx`
  - GitHub Actions: set `GITHUB_TOKEN` secret (default provided) and optional `GITHUB_ORG` repo/organization variable.
- Repositories with the `opensource` or `open-source` topic appear automatically. Set `TOPIC` to a comma-separated list of topics to use a different filter.

### Local `.env.local`

Create `.env.local` (git-ignored) with:

```sh
ORG=your-org
TOPIC=opensource,open-source
GITHUB_TOKEN=ghp_xxx
```

## Syncing data

- Run locally:

  ```sh
  ORG=your-org TOPIC=opensource,open-source GITHUB_TOKEN=ghp_xxx npm run fetch:data

  ```sh
- This writes JSON under `public/data`, which the UI consumes.

## Automation

- The workflow `.github/workflows/sync.yml` runs nightly and on manual dispatch to:
  - Fetch repos with either the `opensource` or `open-source` topic
  - Aggregate contributors
  - Push updated JSON when changed, triggering the connected Netlify deployment
