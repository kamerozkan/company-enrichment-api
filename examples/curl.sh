#!/usr/bin/env bash
# Run company-enrichment-api synchronously and get the dataset items back. Needs APIFY_TOKEN.
curl -s -X POST "https://api.apify.com/v2/acts/kamerozkan~company-enrichment-api/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"domains": ["linear.app", "posthog.com", "vercel.com"], "includeContactPages": true, "includeDnsIntel": true, "maxDomains": 10, "concurrency": 5}'
