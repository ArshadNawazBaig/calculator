#!/bin/sh
export MALLOC_ARENA_MAX=2
export NEXT_TELEMETRY_DISABLED=1
exec node --max-old-space-size=192 --optimize-for-size node_modules/next/dist/bin/next start --hostname 0.0.0.0
