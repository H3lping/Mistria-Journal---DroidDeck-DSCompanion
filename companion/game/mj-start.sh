#!/bin/sh
# Run from Steam's game working directory, preserving the original launch command.
[ "$#" -gt 0 ] || exit 1
cdpath=$(dirname "$0")
status="$cdpath/MistriaJournal.status.json"
if [ -f "$status" ] && [ ! -L "$status" ]; then
  if command -v python3 >/dev/null 2>&1; then
    printf '{"stage":"Starting Python"}' > "$status"
    python3 -I -B "$cdpath/mj-reader.py" "$$" </dev/null &
  else
    printf '{"stage":"No Python 3"}' > "$status"
  fi
fi
exec "$@"
