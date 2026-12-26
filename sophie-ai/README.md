# Sophie live AI

The free AI behind the demo at brightlume.agency/demo. It runs on Cloudflare's free plan with Workers AI, so there is no API key.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/sagarsaikollaai-alt/brightlume-v1/tree/main/sophie-ai)

After it deploys, copy its address (it ends in `workers.dev`) into `LIVE` in `demo/index.html`.

- What Sophie knows and how she talks: `demo/brain.js`. Run `node make-prompts.js` in `demo` after a change.
- Only brightlume.agency can use it. If the free daily allowance runs out, the demo goes back to its prepared answers until the next day.
