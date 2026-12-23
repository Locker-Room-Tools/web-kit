#!/usr/bin/env bash
set -euo pipefail

[[ "$TAG" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]] || { echo "Expected vX.Y.Z"; exit 1; }
[[ "$(git rev-parse "refs/tags/$TAG^{commit}")" == "$(git rev-parse HEAD)" ]] || { echo "Tag does not match HEAD"; exit 1; }
[[ "$(git rev-parse origin/main)" == "$(git rev-parse HEAD)" ]] || { echo "Expected current main"; exit 1; }

node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import pkg from './package.json' with { type: 'json' };
import lock from './package-lock.json' with { type: 'json' };

assert.equal(pkg.name, '@locker-room-tools/web-kit');
assert.equal(pkg.private, undefined, 'Remove private on the approved release branch');
assert.notEqual(pkg.version, '0.0.0');
assert.equal('v' + pkg.version, process.env.TAG);
assert.equal(lock.version, pkg.version);
assert.equal(lock.packages[''].version, pkg.version);
JS
