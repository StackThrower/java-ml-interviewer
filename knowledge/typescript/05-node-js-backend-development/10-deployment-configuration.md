# Node.js Backend Development: Configuration, building and deployment

## Configuration
Read configuration from environment variables (twelve-factor), validate them at startup with a schema (zod, envalid), and fail fast with a clear message when something is missing. Node 20.6+ supports `--env-file=.env` for local development; never commit real secrets. In production, inject secrets from a secret manager.

## Building TypeScript
Options: `tsc` to emit JavaScript, a bundler (esbuild, tsup, Rollup) to produce a single file with tree shaking, or running TypeScript directly (`tsx` in development; Node's native type stripping for erasable syntax). Always type-check separately in CI. Emit source maps and run with `--enable-source-maps` for readable stack traces.

## Docker
```dockerfile
FROM node:22-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:22-slim
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
USER node
CMD ["node", "dist/server.js"]
```
Copy package files first to cache the dependency layer, use multi-stage builds, run as a non-root user, and run `node` directly as PID 1 (or use `--init`/tini) so signals like SIGTERM reach the process. `npm start` wrappers may not forward signals.

## NODE_ENV
`NODE_ENV=production` enables optimizations in many libraries (Express view caching, less verbose errors) and skips dev dependencies in some installs.

## Process management and scaling
In Kubernetes or ECS, run one process per container and scale replicas; set CPU and memory limits, `--max-old-space-size` below the memory limit, readiness and liveness probes, and graceful shutdown on SIGTERM. On VMs, PM2 or systemd restart crashed processes. For serverless (AWS Lambda), keep cold starts low (small bundles, lazy imports) and initialize clients outside the handler for reuse.

## Release safety
Rolling or blue-green deployments, backward-compatible migrations, feature flags, monitoring after deploy, and fast rollback.

## Interview questions
- Why might SIGTERM not reach your Node app in Docker?
- How do you validate configuration at startup?
- What belongs in a production Node Dockerfile?
