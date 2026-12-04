# Hommik private translation worker

The optional FastAPI worker translates public RSS titles/summaries using installed Argos OpenNMT packages and CTranslate2 on CPU. The Node backend owns caching, provider failover and the public contract. Original articles are never overwritten. There is no fixture fallback, arbitrary URL fetching, LLM or request-time model installation.

Python 3.11+ is required. Create a separate virtual environment here, install `requirements-models.txt`, set a random `TRANSLATION_SERVICE_TOKEN` of at least32 characters, and point `ARGOS_PACKAGES_DIR` at an installed-package directory. Keep this service on a private interface/network. Set the same token and `TRANSLATION_LOCAL_URL=http://127.0.0.1:8020` in the backend. Run from this directory:

```sh
python -m venv .venv
# Activate the environment using your platform's standard command.
python -m pip install -r requirements-models.txt
python -m uvicorn hommik_translation.app:app --app-dir src --host 127.0.0.1 --port 8020 --limit-concurrency 16 --timeout-keep-alive 5 --no-access-log
```

All endpoints require `Authorization: Bearer <TRANSLATION_SERVICE_TOKEN>`. `GET /health` reports installed source/target pairs and a missing-model reason. `POST /translate` accepts the strict JSON protocol in CONTRACT.md v20 and `tests/fixtures/protocol.json`. The fixture is a test example, never a production response. Missing models/library return503; a busy inference slot returns429 with Retry-After. Requests have a256KiB body cap, at most40 texts/40,000 total characters, and one inference thread. An HTTP timeout keeps that slot occupied until the actual inference completes. Restart the process if a native inference hangs permanently; queued work cannot multiply native workers. Uvicorn limits concurrent requests to16.

Install models as an explicit operator maintenance step after freeing storage and checking each package's notices. The verified official index is https://github.com/argosopentech/argospm-index. The four1.9 packages en→et, en→ru, et→en and ru→en total approximately634MiB compressed, plus unpacking/runtime dependencies. Installing only en→et is sufficient for that pair; translating et↔ru additionally uses the installed English pivot packages and can lose nuance. Do not mount an untrusted package directory or install arbitrary user uploads. Retain the package metadata, licence notices and deployment hashes. Restart after replacing weights in place; newly added/removed package metadata is discovered within60seconds.

The adapter reads Argos package metadata/tokenizers and calls CTranslate2 directly. The SDK's1.11 `NONE` sentence mode is declared but unsupported in its translation implementation, and other modes may fetch sentence models. Hommik uses a small local punctuation/newline splitter instead. It retains decimal numbers, bounds input tokens, uses int8 CPU inference and limits thread counts to1..8. Abbreviations and the English pivot are known quality limitations; translated output always carries a machine-translation notice. CPU/runtime/package compatibility and quality require actual installed-model acceptance.

`TRANSLATION_INFERENCE_TIMEOUT_SECONDS` defaults7 (0.01..60); backend requests are independently bounded and reserve time for the optional local fallback. `ARGOS_INTER_THREADS` defaults1 and `ARGOS_INTRA_THREADS`2. The worker forces the local provider/debug configuration even if ambient Argos settings request a remote service. `Dockerfile` installs runtime dependencies but includes no model weights. Run its image on a private Docker network with a read-only model volume and a writable private home, injecting the token as a secret. No public host port is required for a containerized backend.

For protocol/adapter tests without heavy weights, install `requirements-dev.txt` in a separate environment and run:

```sh
python -m pytest -q
python -m ruff check src tests
python -m ruff format --check src tests
```

Tests inject an engine only through the application factory; the production entry point always constructs the real installed-package adapter. After storage recovery, the separate Python3.12 environment installed the declared dependencies (pip check passed) and four reviewed1.9 packages. Native direct/pivot inference and the Node provider’s authenticated HTTP call passed; default tests20 passed/1 intentional native skip, explicit installed-model tests21 passed, Ruff check/format passed. No runtime source, public contract or model fixture changed. See models.lock.json and ../backend/verification/argos-native-acceptance.json. The Docker CLI is absent, so no image/build/container acceptance is claimed. Native acceptance does not activate the main backend: start the private worker and configure the existing URL/token only after reviewing the recorded commercial-use gaps. No account, payment or hosted-provider request was needed.

Installed-model acceptance is explicit and never downloads anything:

```sh
RUN_NATIVE_TRANSLATION_TESTS=1 python -m pytest -q
```

In PowerShell, set $env:RUN_NATIVE_TRANSLATION_TESTS='1' for that test process. ARGOS_PACKAGES_DIR may override the local models directory. Missing packages fail this opt-in test; normal CI skips it. The test constructs the real adapter, blocks external DNS/connect/download calls and exercises all four supported direct/pivot directions plus authentication. It is a functional smoke test with self-authored text, not a human quality benchmark.

| Pair    | Path          | Desktop request ms |
| ------- | ------------- | -----------------: |
| en → et | direct        |                687 |
| en → ru | direct        |                735 |
| et → ru | English pivot |                578 |
| ru → et | English pivot |                500 |

The Node provider used the real private HTTP worker and returned Estonian output in492ms; unauthenticated health returned401. Repeat inference was served from memory in under1ms on this desktop. These are small-sample desktop measurements, not Raspberry Pi latency promises. The owned acceptance worker stopped cleanly; no main .env or production flag was changed.

Each archive’s README stays with the installed package. It references mixed OPUS training corpora, including share-alike and research-only corpus wording, but no separate weight redistribution licence. Do not equate the index/software MIT/CC0 notice with a resolved commercial weight grant; the exact scope remains an owner rights review. Retain all bundled notices and attribution if deployment is later approved.
