# **App Name**: SmartAid UPI

## Core Features:

- Passkey Wallets with CDP Wallet: Enable users (donors, NGOs, beneficiaries) to create passkey wallets using CDP Wallet, supporting account abstraction flows and optional gas sponsorship via a paymaster tool.
- Fiat-to-USDC Conversion via Coinbase Onramp: Integrate Coinbase Onramp to allow donors to purchase USDC directly on Base and send it to the campaign escrow address, facilitating smooth fiat rails.
- Commerce Checkout with Receipt NFTs: Implement Coinbase Commerce for donors who prefer card/UPI payments. Automatically create "receipt NFT" or update the off-chain receipt, then sweep funds to escrow when webhook triggers.
- Automated Disbursements via CDP x402 Agent: Deploy a CDP x402 agent that reads compiled rule JSON, monitors oracles, and automatically calls `Escrow.releaseTranche(campaignId, trancheId)` when conditions are met tool.
- Campaign Creation with Rule Builder: Provide a UI for campaign creation with a visual rule builder that compiles natural language rules into JSON for on-chain condition sets.
- Transparency Dashboards via Subgraph: Index events on the Base network using a subgraph to power public transparency dashboards with charts and a public JSON API.
- Quick Donate via Farcaster Frame: Implement a Farcaster Frame endpoint that allows donors to quickly donate by opening Coinbase Onramp.

## Style Guidelines:

- Primary color: A muted blue (#6699CC) evoking trust and stability, aligning with the serious nature of aid and crisis response.
- Background color: Very light desaturated blue (#F0F8FF), complementing the primary color and creating a clean, trustworthy interface.
- Accent color: A warm yellow (#FFC107) to highlight important CTAs, such as the donate button, providing a sense of urgency and action.
- Body font: 'PT Sans' (sans-serif) for body text, combining a modern look with a little warmth or personality; also used for headlines, as only a single font is recommended.
- Code font: 'Source Code Pro' for displaying code snippets.
- Use simple, clear icons representing different aid categories (e.g., food, shelter, medical) for easy navigation.
- A clean, well-organized layout with clear sections for campaign details, donation options, and transparency dashboards.