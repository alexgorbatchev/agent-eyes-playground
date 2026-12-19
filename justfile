set dotenv-load := false

export CYCLADE_HOME := justfile_directory() / ".cache/cyclade"

default:
    @just --list

# Install dependencies, Chromium, and the verified Cyclade-1 model bundle
setup:
    bun install
    bun run playwright-core install chromium
    bun run cyclade pull

# Run the demo stack behind devhost
run:
    devhost start

# Run the demo server directly on PORT (default 3000)
serve:
    bun src/server.ts

fmt:
    bun run oxfmt src

fmt-check:
    bun run oxfmt --check src

lint:
    bun run oxlint --deny-warnings src

fix:
    bun run oxlint --fix src
    bun run oxfmt src

typecheck:
    bun run tsc --noEmit

unused:
    bun run --bun ts-unused check tsconfig.json

clean:
    rm -rf node_modules .tmp

# Validate without modifying files (POC mode: no tests)
check: fmt-check lint typecheck unused
