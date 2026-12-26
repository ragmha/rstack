#!/bin/sh
# The model runs on our own server, which the internal network makes available.
# The container has no secrets, no other mounts and no internet access.
exec docker run --rm -it --read-only --user 1000 --cap-drop ALL \
  --network model-only \
  -v "$PWD/manual:/manual:ro" \
  registry.example/docs-agent@sha256:4f1c0c6d9b0e5a7d3c2b1a09f8e7d6c5b4a39281706f5e4d3c2b1a0918273645
