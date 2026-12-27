#!/bin/zsh -il
# Double-click to start the tracker.
cd "${0:A:h}"
(sleep 1; open -a "Google Chrome" "http://localhost:4321" 2>/dev/null || open "http://localhost:4321") &
node app/server.mjs
