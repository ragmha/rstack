#!/bin/sh
# Runs every step in config/nightly.conf, in order.
while IFS='=' read -r step args; do
  [ -n "$step" ] && "bin/${step}.pl" $args >> "out/${step}.txt"
done < config/nightly.conf
