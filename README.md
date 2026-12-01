# Company Enrichment API - Domain to Tech, DNS & Contacts

Enrich B2B company domains with firmographics, tech stack, DNS & email provider, ATS career platform, social links, and public contacts. Fast plain HTTP, zero browser overhead, MCP and n8n ready.

**[Run it on Apify Store](https://apify.com/kamerozkan/company-enrichment-api)**: no servers, no proxies to manage, results as JSON, CSV or Excel, or straight into your app through the API.

## Why use it

- Runs in the cloud on [Apify](https://apify.com/kamerozkan/company-enrichment-api); start it from the browser, the API, a schedule, or tools like Make, n8n and Zapier.
- Pay only for results. The current price and plan discounts are always on the [Store page](https://apify.com/kamerozkan/company-enrichment-api).
- Cap the cost of any run with the maximum cost per run setting.

## Quick start

1. Open the [Actor page](https://apify.com/kamerozkan/company-enrichment-api) and click **Try for free**.
2. Paste an input like the one below and click **Start**.
3. Download the dataset or read it over the API.

```json
{
  "domains": [
    "linear.app",
    "posthog.com",
    "vercel.com"
  ],
  "includeContactPages": true,
  "includeDnsIntel": true,
  "maxDomains": 10,
  "concurrency": 5
}
```

## Use it from code

Python ([examples/python_example.py](examples/python_example.py)), Node.js ([examples/node_example.js](examples/node_example.js)) and cURL ([examples/curl.sh](examples/curl.sh)) examples are in the `examples` folder. All of them need an [Apify API token](https://console.apify.com/settings/integrations).

## Use in n8n & Make

- **n8n:** Import [integrations/n8n-workflow.json](integrations/n8n-workflow.json) directly into your n8n workspace, set your `APIFY_TOKEN` environment variable (or Bearer token header), and click **Execute Workflow**.
- **Make / Zapier:** Call the Apify **Run an Actor** module with Actor ID `kamerozkan/company-enrichment-api` and the JSON input above, or POST to `https://api.apify.com/v2/acts/kamerozkan~company-enrichment-api/run-sync-get-dataset-items`.

## Use with AI Agents (Apify MCP)

This Actor works with Claude Desktop, Cursor, Windsurf and any MCP-compatible AI agent through the official [Apify MCP Server](https://mcp.apify.com). Copy [integrations/mcp-config.json](integrations/mcp-config.json) into your MCP client configuration and replace `YOUR_APIFY_TOKEN` with your token.

## Sample output

Real rows from a recent run, with any contact details masked. Full sample: [sample-output.json](sample-output.json).

```json
[
  {
    "domain": "stripe.com",
    "input": "stripe.com",
    "websiteUrl": "https://stripe.com/",
    "httpStatus": 200,
    "reachable": true,
    "companyName": "Stripe",
    "tagline": "Stripe powers online and in-person payment processing and financial solutions for businesses of all sizes.",
    "logoUrl": "https://images.stripeassets.com/fzn2n1nzq965/1hgcBNd12BfT9VLgbId7By/01d91920114b124fb4cf6d448f9f06eb/favicon.svg",
    "language": "en",
    "industry": null,
    "foundedYear": null,
    "location": null,
    "socialLinks": {
      "linkedin": "https://www.linkedin.com/company/stripe",
      "twitter": "https://twitter.com/stripe",
      "github": "https://github.com/stripe",
      "youtube": "https://youtube.com/@stripe",
      "facebook": "https://www.facebook.com/StripeHQ",
      "instagram": "https://www.instagram.com/stripehq",
      "crunchbase": "https://www.crunchbase.com/organization/stripe"
    },
    "emails": [
      "contact@example.com"
    ],
    "phones": [],
    "techStack": [
      "Atlassian",
      "Contentful",
      "Next.js",
      "Stripe"
    ],
    "techCategories": {
      "framework": [
        "Next.js"
      ],
      "cms": [
        "Contentful"
      ],
      "payments": [
        "Stripe"
      ]
    },
    "emailProvider": "Google Workspace",
    "dnsProvider": "AWS Route 53",
    "securitySignals": {
      "hasHttps": true,
      "hasSpf": true,
      "hasDmarc": true,
      "verifiedTools": [
        "Apple",
        "Atlassian",
        "DocuSign",
        "Google Search Console",
        "Linear",
        "Meta Business",
        "Microsoft 365",
        "OpenAI",
        "Stripe"
      ]
    },
    "atsPlatform": null,
    "careersUrl": "https://stripe.com/careers",
    "isHiring": true,
    "contactPagesChecked": [],
    "enrichedAt": "2026-12-01T15:15:42Z"
  }
]
```

## Support

Found a problem or need a field? Open an issue on the [Actor's Issues tab](https://apify.com/kamerozkan/company-enrichment-api/issues) and include your run link.

---
This repository holds usage examples and sample data. The Actor itself runs on Apify.
