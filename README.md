# Resume & Interview Coach

Anna app. Tailor your CV to a job ad, then practice the interview.

Paste your CV and a job ad. Resume & Interview Coach shows how well you match, lists the gaps, and writes a tailored CV and cover letter without inventing experience. Then run a mock interview: it asks six questions one at a time, scores each of your answers and shows how to improve. Your CV stays in this app's own storage. Works in English and Norwegian.

- `bundle/`: iframe UI (static SPA, no backend). Uses `anna.llm.complete` (billed to the user's credits) and `anna.storage` for saved items.
- `app.json`: store listing metadata (slug `resume-coach` is permanent once created on Anna).
- `listing/listing.txt`: listing text for the store page.
- Check: `anna-app validate --strict`. Run locally: `anna-app dev`.

## Updates from Instinct (patch to PR)

Instinct cannot push to this repo. It posts an issue whose body has the patch inside a ````patch block. When the repo owner adds the label `apply-patch`, `.github/workflows/apply-patch.yml` applies it on branch `patch/issue-N` and opens a pull request. Nothing merges by itself.

One-time setup: Settings > Actions > General > Workflow permissions > "Read and write permissions" and tick "Allow GitHub Actions to create and approve pull requests". The label `apply-patch` is created by the setup script.

## Status

Validated with `anna-app validate --strict`. Not yet run on Anna with a real model. Not submitted for review.
