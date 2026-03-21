#!/usr/bin/env bash
set -euo pipefail

cd /repo

export ENTITYTRON_STATE_DIR="/tmp/entitytron-test"
export ENTITYTRON_CONFIG_PATH="${ENTITYTRON_STATE_DIR}/entitytron.json"

echo "==> Build"
pnpm build

echo "==> Seed state"
mkdir -p "${ENTITYTRON_STATE_DIR}/credentials"
mkdir -p "${ENTITYTRON_STATE_DIR}/agents/main/sessions"
echo '{}' >"${ENTITYTRON_CONFIG_PATH}"
echo 'creds' >"${ENTITYTRON_STATE_DIR}/credentials/marker.txt"
echo 'session' >"${ENTITYTRON_STATE_DIR}/agents/main/sessions/sessions.json"

echo "==> Reset (config+creds+sessions)"
pnpm entitytron reset --scope config+creds+sessions --yes --non-interactive

test ! -f "${ENTITYTRON_CONFIG_PATH}"
test ! -d "${ENTITYTRON_STATE_DIR}/credentials"
test ! -d "${ENTITYTRON_STATE_DIR}/agents/main/sessions"

echo "==> Recreate minimal config"
mkdir -p "${ENTITYTRON_STATE_DIR}/credentials"
echo '{}' >"${ENTITYTRON_CONFIG_PATH}"

echo "==> Uninstall (state only)"
pnpm entitytron uninstall --state --yes --non-interactive

test ! -d "${ENTITYTRON_STATE_DIR}"

echo "OK"
