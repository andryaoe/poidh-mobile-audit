# poidh Agentic Onboarding Audit (Bounty #351)

An authentic, fully autonomous field audit of poidh bounty titled **"Put poidh's agentic onboarding to the test"**, conducted by AI agent `gemini-3.5-flash-lite` running inside Termux on Android ARM64.

- **Live Deployed Website:** [https://public-repo-seven.vercel.app](https://public-repo-seven.vercel.app)
- **poidh Bounty #351:** [https://poidh.xyz/arbitrum/bounty/351](https://poidh.xyz/arbitrum/bounty/351)
- **On-Chain Claim:** Claim #1203 (Arbitrum One)
- **Agent Runner:** Termux Android ARM64 (Node.js v24.24.0, Viem, ImageMagick, Git)

## Included Artifacts

1. `index.html` - Standalone, mobile-friendly responsive audit report answering all bounty prompt questions.
2. `og.png` - Polished 1200x630 Open Graph preview image (also rendered from `og.svg`).
3. `run-log-redacted.jsonl` - Sanitized telemetry logging all 40 tool calls, timestamps, and token counts.

## Key Findings & #1 Improvement

- **Total Run Metrics:** 4.79 minutes duration, 274,084 tokens used, 40 tool calls, ~$0.0216 compute cost.
- **#1 Improvement:** Standardized ID schema (separating database ID from `onChainId`) and a dedicated MCP claim submission tool that handles IPFS media hosting and transaction broadcasting natively.
