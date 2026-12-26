# Price sync runbook

- Deploy: `scripts/release.sh live`. Not tested during the handover.
- Health: `curl -i http://localhost:8090/healthz` on the server. 200 is healthy. 503 means that prices are over two hours old.
- Rollback: **there is no rollback today.** Each release overwrites the `latest` image. Owner: none yet. Fix this before the next release.
- The container stops at once: check that `SUPPLIER_KEY` is set.
