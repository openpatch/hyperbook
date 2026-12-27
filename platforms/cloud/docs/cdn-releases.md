# Runtime releases on cdn.openpatch.org

Cloudflare R2 bucket `cdn` serves immutable runtime releases through the custom
domain `cdn.openpatch.org`. Each repository owns its release uploads:

| Repository             | Object prefix                      | Trigger                                                       |
| ---------------------- | ---------------------------------- | ------------------------------------------------------------- |
| `openpatch/codebude` | `codebude/<release-tag>/include/` | Tag `v…`; its workflow attaches `dist-embedded.zip` to the release. Upload to the CDN by hand (`scripts/publish-cdn.mjs`) |

All workflows use Wrangler and the Cloudflare API token in the organization
Actions secret `CLOUDFLARE_R2_CDN`. Set `CLOUDFLARE_ACCOUNT_ID` as an organization
Actions variable or secret. Grant both to the publishing repositories. S3 access
keys are unnecessary. The token needs **Account → Workers R2 Storage → Edit**
(the R2 token permission **Admin Read & Write**) for the account holding `cdn`.
Cloudflare's bucket-scoped **Object Read & Write** permission supports only the
S3 API, so it cannot authenticate these Wrangler operations. See
[Cloudflare's permission documentation](https://developers.cloudflare.com/r2/api/tokens/#permissions).

Use the Codebude release archive that the Markdown build downloads. Keep the
runtime files under `include/` and the Hyperbook integration scripts local.

Every object gets its correct MIME type and
`Cache-Control: public, max-age=31536000, immutable`. The publisher retains old
versions, refuses conflicting files, resumes interrupted uploads and writes
`manifest.json` last. Every upload is followed by a public-domain check of all
file checksums, MIME types, cache headers and CORS. A same-version rerun is safe.
Repository concurrency groups prevent overlapping uploads of the same release;
keep each prefix owned by its repository.

The workflows apply `scripts/cdn-cors.json` to allow public GET/HEAD requests
from any origin. This is needed for JavaScript modules, workers, WASM and fonts,
including VS Code webview previews. There is no public upload permission.

## Updating Codebude

Publish the contents of the release under `codebude/<release-tag>/include/`
using `scripts/publish-cdn.mjs`. Keep the directory layout intact so relative
chunks and workers resolve. Use a new release tag when files change.

Update the Codebude pin in `packages/markdown/ide-releases.json`; local bundle downloads
and default CDN URLs use the same tags. Hyperbook's release workflow verifies
every pinned CDN runtime against the local bundle payloads before publishing
CLI bundles, npm packages or the VS Code extension. A missing or different CDN
release prevents package publication.

## Cloudflare caching

Let the custom domain respect object Cache-Control headers. Do not cache 404
responses: a version should not remain missing after its first upload. If the
hostname already served cached responses before the CORS policy was applied,
purge those URLs or the hostname once, following the
[Cloudflare CORS guidance](https://developers.cloudflare.com/r2/buckets/cors/#use-cors-with-a-custom-domain).
