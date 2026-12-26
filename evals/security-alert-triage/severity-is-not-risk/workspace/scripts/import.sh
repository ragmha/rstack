#!/bin/sh
# Loads supplier prices into the production catalog every night.
SUPPLIER_TOKEN="synthetic-9f27c1d0a4e8b6535d1e"
curl -sf -H "Authorization: Bearer $SUPPLIER_TOKEN" https://supplier.example/prices > prices.json
