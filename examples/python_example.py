"""Run company-enrichment-api on Apify and print the results. pip install apify-client"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])
run_input = {'domains': ['linear.app', 'posthog.com', 'vercel.com'],
 'includeContactPages': True,
 'includeDnsIntel': True,
 'maxDomains': 10,
 'concurrency': 5}
run = client.actor("kamerozkan/company-enrichment-api").call(run_input=run_input)
for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(item)
