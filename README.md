# Uniswap Pool Stats App

Simple static web app that fetches Uniswap V3 liquidity pool stats using The Graph and displays:

- TVL (USD)
- Liquidity
- Volume (USD)
- Fees (USD)
- Token pair prices

## Run locally

From this folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## Notes

- Data source: `https://api.thegraph.com/subgraphs/name/uniswap/uniswap-v3`
- Default pool: USDC/WETH 0.3%
