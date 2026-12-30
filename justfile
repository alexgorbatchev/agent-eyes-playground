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

# Browse the components in Storybook
storybook:
    bun --bun run storybook dev --port 6006

fmt:
    bun fmt --no-script --config oxfmt.config.ts .

fmt-check:
    bun fmt --no-script --config oxfmt.config.ts --check .

lint:
    bun lint --no-script --config oxlint.config.ts --deny-warnings .

fix:
    bun lint --no-script --config oxlint.config.ts --fix .
    bun fmt --no-script --config oxfmt.config.ts .

typecheck:
    bun check --no-script

unused:
    bun run --bun ts-unused check tsconfig.json

# Photograph the interface again for the glossary, all entries or the given codes
glossary *codes:
    node glossary/refresh.mjs {{ codes }}

# Check that glossary entries, captures and media agree
glossary-check:
    node glossary/refresh.mjs --offline

# Record what the model sees on the made-up shop page that the glossary shows
glossary-record:
    bun glossary/demo/record.ts

clean:
    rm -rf node_modules .tmp

# Validate without modifying files (POC mode: no tests)
check: fmt-check lint typecheck unused glossary-check
