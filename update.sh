#!/usr/bin/env bash
# Puts the newest build of a branch on the gh-pages branch, which GitHub Pages serves.
#   ./update.sh [branch, default site-merge]
# Needs a clone that can push. Changes no branch but gh-pages. Vercel does not build gh-pages.
set -euo pipefail
branch="${1:-site-merge}"
here="$(cd "$(dirname "$0")" && pwd)"
work="$(mktemp -d)"
cd "$here"
url="$(git remote get-url origin)"
git clone -q --depth 1 --branch "$branch" "$url" "$work/site"
commit="$(git -C "$work/site" rev-parse --short HEAD)"
(cd "$work/site" && npm ci --no-audit --no-fund --silent && npm run build --silent > "$work/build.log" 2>&1) || { tail -30 "$work/build.log"; exit 1; }
node "$here/github-copy.mjs" "$work/site/dist" "$work/copy"
cd "$work/copy"
git init -q -b gh-pages
git add -A
git -c user.name="${GIT_NAME:-Claude}" -c user.email="${GIT_EMAIL:-noreply@anthropic.com}" commit -q -m "Test copy of $branch at $commit"
git push -q --force "$url" gh-pages
echo "gh-pages now holds $branch at $commit"
