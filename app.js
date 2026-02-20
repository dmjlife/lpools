const endpoint = "https://api.thegraph.com/subgraphs/name/uniswap/uniswap-v3";

const form = document.getElementById("pool-form");
const poolInput = document.getElementById("pool-id");
const statusEl = document.getElementById("status");
const statsEl = document.getElementById("stats");
const poolNameEl = document.getElementById("pool-name");

const fields = {
  tvl: document.getElementById("total-value-locked"),
  liquidity: document.getElementById("liquidity"),
  volume: document.getElementById("volume"),
  fees: document.getElementById("fees"),
  token0Price: document.getElementById("token0-price"),
  token1Price: document.getElementById("token1-price"),
};

const poolQuery = `
query PoolStats($poolId: ID!) {
  pool(id: $poolId) {
    id
    feeTier
    liquidity
    volumeUSD
    feesUSD
    totalValueLockedUSD
    token0Price
    token1Price
    token0 { symbol }
    token1 { symbol }
  }
}
`;

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const poolId = poolInput.value.trim().toLowerCase();

  statusEl.textContent = "Loading pool stats...";
  statsEl.classList.add("hidden");

  try {
    const pool = await fetchPool(poolId);

    if (!pool) {
      statusEl.textContent = "Pool not found. Check the address and try again.";
      return;
    }

    poolNameEl.textContent = `${pool.token0.symbol}/${pool.token1.symbol} (fee ${Number(pool.feeTier) / 10000}%)`;
    fields.tvl.textContent = formatUsd(pool.totalValueLockedUSD);
    fields.liquidity.textContent = Number(pool.liquidity).toLocaleString();
    fields.volume.textContent = formatUsd(pool.volumeUSD);
    fields.fees.textContent = formatUsd(pool.feesUSD);
    fields.token0Price.textContent = `${Number(pool.token0Price).toFixed(6)} ${pool.token1.symbol}`;
    fields.token1Price.textContent = `${Number(pool.token1Price).toFixed(6)} ${pool.token0.symbol}`;

    statsEl.classList.remove("hidden");
    statusEl.textContent = `Loaded ${pool.id}`;
  } catch (error) {
    statusEl.textContent = `Failed to load data: ${error.message}`;
  }
});

async function fetchPool(poolId) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: poolQuery, variables: { poolId } }),
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const payload = await response.json();

  if (payload.errors?.length) {
    throw new Error(payload.errors[0].message);
  }

  return payload.data?.pool;
}

function formatUsd(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(Number(value));
}

form.dispatchEvent(new Event("submit"));
