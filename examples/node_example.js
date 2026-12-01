// Run company-enrichment-api on Apify and print the results. npm install apify-client
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const input = {
  "domains": [
    "linear.app",
    "posthog.com",
    "vercel.com"
  ],
  "includeContactPages": true,
  "includeDnsIntel": true,
  "maxDomains": 10,
  "concurrency": 5
};
const run = await client.actor('kamerozkan/company-enrichment-api').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(items);
