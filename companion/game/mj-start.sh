#!/bin/sh
# The original game keeps the foreground process, arguments and standard streams.
[ "$#" -gt 0 ] || exit 1
case $0 in
  */*) base=${0%/*} ;;
  *) base=. ;;
esac
status="$base/MistriaJournal.status.json"
reader="$base/mj-reader.py"
game_pid=$$
(
  # Do all optional setup off the game's launch path.
  [ -f "$status" ] && [ ! -L "$status" ] && [ -w "$status" ] || exit 0
  stage() { printf '{"stage":"%s"}' "$1" > "$status"; }
  if [ ! -f "$reader" ] || [ ! -r "$reader" ] || [ -L "$reader" ]; then
    stage 'Reader missing'
    exit 0
  fi
  if ! command -v python3 >/dev/null 2>&1; then
    stage 'No Python 3'
    exit 0
  fi
  stage 'Starting Python' || exit 0
  exec python3 -I -B "$reader" "$game_pid"
) </dev/null >/dev/null 2>&1 &
exec "$@"
